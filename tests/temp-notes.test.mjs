import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const html = readFileSync(new URL("../apps/temp-notes/index.html", import.meta.url), "utf8");
const script = html.match(/<script>([\s\S]*)<\/script>/)?.[1];

assert.ok(script, "Scratchpad should include inline JavaScript");
assert.match(html, /data-view="md"/, "the header should offer a Markdown view");
assert.match(html, /data-view="raw"/, "the header should offer a Raw view");

const stubElement = {
  addEventListener() {},
  setAttribute() {},
  appendChild() {},
  querySelector() { return null; },
  querySelectorAll() { return []; },
  classList: { add() {}, remove() {}, contains() { return false; } },
  focus() {},
  textContent: "",
  innerHTML: "",
  value: "",
};
const store = new Map();
const sandbox = {
  document: {
    getElementById: () => Object.create(stubElement),
    createElement: () => Object.create(stubElement),
    querySelectorAll: () => [],
    addEventListener() {},
  },
  localStorage: {
    getItem: (key) => store.get(key) ?? null,
    setItem: (key, value) => store.set(key, String(value)),
    removeItem: (key) => store.delete(key),
  },
  Date,
  Math,
  clearTimeout() {},
  setTimeout() {},
  setInterval() {},
};
vm.createContext(sandbox);
vm.runInContext(script, sandbox);

const md = sandbox.renderMarkdown;
assert.equal(typeof md, "function", "renderMarkdown should be available for testing");

const table = md([
  "| Name | Qty | Note |",
  "|:-----|----:|:----:|",
  "| Apple | 3 | **ripe** |",
  "| Pear | 1 |",
].join("\n"));
assert.match(table, /<table>/, "a Markdown table should render as a table");
assert.match(table, /<th>Name<\/th><th style="text-align:right">Qty<\/th><th style="text-align:center">Note<\/th>/, "column alignment should be respected");
assert.match(table, /<td>Apple<\/td><td style="text-align:right">3<\/td><td style="text-align:center"><strong>ripe<\/strong><\/td>/, "cells should render inline Markdown");
assert.match(table, /<td>Pear<\/td><td style="text-align:right">1<\/td><td style="text-align:center"><\/td>/, "short rows should be padded to the header width");

assert.equal(md("# Title"), "<h1>Title</h1>");
assert.equal(md("line one\nline two"), "<p>line one<br>line two</p>", "single line breaks should be kept");
assert.equal(md("- a\n- b\n  - c"), "<ul><li>a</li><li>b<ul><li>c</li></ul></li></ul>", "lists should nest by indentation");
assert.match(md("1. one\n2. two"), /^<ol><li>one<\/li><li>two<\/li><\/ol>$/);
assert.match(md("- [x] done\n- [ ] todo"), /<li class="task"><input type="checkbox" disabled checked>done<\/li>/, "task lists should render checkboxes");
assert.equal(md("```\n<b>raw</b>\n```"), '<pre class="md-code"><code>&lt;b&gt;raw&lt;/b&gt;</code></pre>', "code blocks should be escaped verbatim");
assert.equal(md("> quoted"), "<blockquote><p>quoted</p></blockquote>");
assert.equal(md("use `a|b` here"), "<p>use <code>a|b</code> here</p>");
assert.match(md("[site](https://example.com)"), /<a href="https:\/\/example.com" target="_blank" rel="noopener noreferrer">site<\/a>/);

assert.doesNotMatch(md("<img src=x onerror=alert(1)>"), /<img/, "raw HTML should be escaped");
assert.doesNotMatch(md("[x](javascript:alert(1))"), /href=/, "unsafe link schemes should not become links");
assert.equal(md("snake_case_name and 2*3*4"), "<p>snake_case_name and 2*3*4</p>", "ordinary text should not be mangled");

assert.equal(sandbox.noteTitle("\n## Shopping list\n- milk"), "Shopping list", "note titles should drop heading markers");

console.log("temp-notes tests passed");

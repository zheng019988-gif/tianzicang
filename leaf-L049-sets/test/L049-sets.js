// L049-sets: `&`, `|`, intersection, union (DESIGN.md "Builtins").

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { rego } from '../src/index.js';

const bound = (text, value) =>
  `[{"bindings":{"x":${value}},"expressions":[{"text":${JSON.stringify(text)},"value":true}]}]`;

test('the infix pair intersect and unite two sets', () => {
  assert.equal(rego({ query: 'x := {1, 2} & {2, 3}' }), bound('x := {1, 2} & {2, 3}', '[2]'));
  assert.equal(rego({ query: 'x := {1} | {2}' }), bound('x := {1} | {2}', '[1,2]'));
  assert.equal(rego({ query: 'x := {{1}} & {{1}, {2}}' }), bound('x := {{1}} & {{1}, {2}}', '[[1]]'));
});

test('intersection and union fold a set of sets, the empty fold is empty', () => {
  assert.equal(rego({ query: 'x := intersection({{1, 2}, {2}})' }), bound('x := intersection({{1, 2}, {2}})', '[2]'));
  assert.equal(rego({ query: 'x := intersection(set())' }), bound('x := intersection(set())', '[]'));
  assert.equal(rego({ query: 'x := union({{1}, {2, 3}})' }), bound('x := union({{1}, {2, 3}})', '[1,2,3]'));
  assert.equal(rego({ query: 'x := union(set())' }), bound('x := union(set())', '[]'));
});

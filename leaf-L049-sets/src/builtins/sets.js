// L049-sets: `&`, `|`, intersection, union. Its row is in DESIGN.md "Leaves".
//
// OPA's set builtins (topdown/builtins.go: builtinSetIntersection, builtinSetUnion, and the infix
// operators `&`/`|` registered as `and`/`or`): the infix pair take two sets and answer their
// intersection or union; intersection/union take one set of sets and fold it, the empty set of sets
// answering the empty set. Elements are the same when their values are equal, which RegoSet.has and
// setOf already decide by keyOf, so each builtin here is a filter or a flatten over values().

import { operandElementError, operandOf } from '../core/operands.js';
import { defineBuiltin } from '../core/registry.js';
import { EMPTY_SET, isSet, setOf } from '../core/value.js';

function setOperand(name, pos, value) {
  return operandOf(name, pos, value, 'set');
}

function setsOperand(name, value) {
  const outer = setOperand(name, 1, value);
  for (const inner of outer.values()) {
    if (!isSet(inner)) throw operandElementError(name, 1, outer, inner, 'set');
  }
  return outer.values();
}

function intersect(a, b) {
  const [small, large] = a.size <= b.size ? [a, b] : [b, a];
  return setOf(small.values().filter((v) => large.has(v)));
}

function unite(a, b) {
  return setOf([...a.values(), ...b.values()]);
}

defineBuiltin('and', {
  fn: ([a, b]) => intersect(setOperand('and', 1, a), setOperand('and', 2, b)),
});

defineBuiltin('or', {
  fn: ([a, b]) => unite(setOperand('or', 1, a), setOperand('or', 2, b)),
});

defineBuiltin('intersection', {
  fn: ([a]) => {
    const sets = setsOperand('intersection', a);
    return sets.length === 0 ? EMPTY_SET : sets.reduce(intersect);
  },
});

defineBuiltin('union', {
  fn: ([a]) => setOf(setsOperand('union', a).flatMap((s) => s.values())),
});

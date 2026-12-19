# L049-sets

`&` (`and`) and `|` (`or`) intersect and unite two sets; `intersection` and `union` fold a set of
sets, the empty set of sets answering the empty set. Elements match by value equality (`keyOf`), so
the implementation in `src/builtins/sets.js` is a filter over the smaller operand for intersection
and a flatten for union, registering the four names with `defineBuiltin`. Operand types are the
catalogue's (`(set[any], set[any]) => set[any]`, `(set[set[any]]) => set[any]`); the module also
checks them with `operandOf`/`operandElementError` so a direct call fails in OPA's words.

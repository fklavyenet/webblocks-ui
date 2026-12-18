# Feedback control compatibility fixtures

`feedback-legacy-button.css` and `feedback-legacy-alert.css` are exact source
copies from WebBlocks UI 2.48.2, commit
`8aec922` (the unchanged baseline for this feature). Keep them frozen: do not
regenerate them from current component source when extending the new family.

The browser regression replaces only these two primitives in the current CSS
build order to create a baseline frame. Current and baseline frames share the
same foundations, accents, presets, other primitives and legacy HTML. Comparing
computed colors, geometry, states, sizes and close/icon anatomy detects changes
to the original six button variants and four semantic alerts. New opt-in
classes are tested separately against the real source and built distribution.

The fixture CSS remains under the repository's MIT license.

# Alert and button family validation

These opt-in APIs ship in v2.49.0. Consumer pins are updated separately.

## Reproduce

Build from the repository root:

```sh
bash packages/webblocks/build.sh
bash packages/webblocks/scripts/validate-css-compaction.sh
```

Serve the repository over loopback HTTP. Use a PHP-capable server for the
existing native multipart test (PHP is needed only by that synthetic endpoint,
not by the UI runtime or build):

```sh
php -S 127.0.0.1:8777 -t .
```

In new tabs of the existing Chrome session, open:

- `/packages/webblocks/tests/feedback-controls.html`
- `/packages/webblocks/tests/notification-colors.html`
- `/packages/webblocks/tests/css-compaction.html`
- `/packages/webblocks/tests/action-feedback.html?bundle=source`
- `/packages/webblocks/tests/action-feedback.html?bundle=dist`
- `/docs/feedback-controls.html` (also `docs/de/` and `docs/tr/`)

Each test page exposes its result visibly. The new family test checks both
source and dist. Its frozen original-v2 fixture comparison is explained in
`fixtures/README.md`. Theme queries are switched through test-only CSSOM;
the browser and operating system preferences are not changed. Pseudo-state
counterparts preserve selector specificity and never ship in runtime CSS.

## Coverage

- Four button appearances by six tones, normal/hover/pressed/focus states,
  native/ARIA disabled controls, processing spinner and full-contrast palette.
- Light, dark and automatic modes under both system preferences; default
  plus all eight accents and all five presets. Primary tracks the active accent.
- Text/title/link contrast of at least 4.5:1; alert icons and keyboard focus
  rings of at least 3:1. These measurements cover the tested UI surfaces,
  not custom photographs or consumer color overrides.
- Every independent icon/title/close combination; real shipped icons, 18px
  size, 12px logical gap, neutral soft-alert ink and first-line centering
  within 0.1 CSS px. No icon leaves no unused column. Long messages wrap at
  320px and 800px, LTR/RTL, including 20px text.
- Computed original button and alert styles, sizes, hover/pressed/focus,
  disabled/busy states and group geometry against the frozen 2.48.2 baseline.
- Every new appearance/tone combination through the existing action-feedback
  begin/repeat/submit-payload/idempotent-cleanup lifecycle and alert dismissal.
- Existing notification, native form payload and CSS formatting regressions.

The live reference also allows manual light/dark checks, native Tab focus,
Enter activation and alert dismissal. Keep color/icon optional and keep
localized visible labels and accessible control names in consuming apps.
No runtime JavaScript, icon registry, global semantic tokens or consumer
installation is changed by this addition.

## Verified on 2026-12-18

In the operator's existing Chrome session:

| Check | Result |
| --- | --- |
| New family, source/dist + original-v2 compatibility | 246,718 checks, 0 failures |
| Existing notification colors | 1,920 checks, 0 failures |
| Existing action feedback, source JavaScript | 109 checks, 0 failures |
| Existing action feedback, dist JavaScript | 109 checks, 0 failures |
| CSS browser parsing/source-dist equality and geometry | 2,267 checks, 0 failures |

Minimum measured text contrast was **4.57:1** and alert icon contrast **4.97:1**
on the tested surfaces. Neutral soft-alert paragraph/title/link colors were
checked against their component ink property, not merely for passing contrast.
Native Tab focus and Enter dismissal were also checked in the live reference.
The shell build, CSS compaction validation, AI manifest checksums, frozen
baseline byte equality, localized example links/icons and `git diff --check`
passed. Runtime JavaScript and the icon registry/assets are unchanged apart from version banners.
Other browsers and downstream applications were not exercised in this phase.

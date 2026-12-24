<!--
How to keep this file: product-office Process P-9 § 6.
-->

# Status

Last update: 2026-12-24

## Phase
Build: Phase 2, whose spec ([`docs/SPEC.md`](https://github.com/factoincognito/what-mushroom-is-this/blob/main/docs/SPEC.md) 3.9) Adam approved on 2026-11-09 20:49 ([#47](https://github.com/factoincognito/what-mushroom-is-this/pull/47)); the items are in [`docs/BACKLOG.md`](https://github.com/factoincognito/what-mushroom-is-this/blob/main/docs/BACKLOG.md). Phase 1 passed Adam's test session on 2026-11-09.

## Current focus
The next build on Adam's phone, version 0.2.1. Its code is on `main` and has run on no phone: the share target ([PBI-2.21](https://github.com/factoincognito/what-mushroom-is-this/blob/def769e3fdec2aacc53909ca87e96c99fa4d1fec/docs/BACKLOG.md?plain=1#L208)), the version history ([PBI-2.24](https://github.com/factoincognito/what-mushroom-is-this/blob/def769e3fdec2aacc53909ca87e96c99fa4d1fec/docs/BACKLOG.md?plain=1#L222)), the strip before the metadata check ([PBI-2.22](https://github.com/factoincognito/what-mushroom-is-this/blob/def769e3fdec2aacc53909ca87e96c99fa4d1fec/docs/BACKLOG.md?plain=1#L209)), the screens kept clear of the system bars ([PBI-2.20](https://github.com/factoincognito/what-mushroom-is-this/blob/def769e3fdec2aacc53909ca87e96c99fa4d1fec/docs/BACKLOG.md?plain=1#L207)) and the rest of what [`CHANGELOG.md`](https://github.com/factoincognito/what-mushroom-is-this/blob/main/CHANGELOG.md) lists under 0.2.1. The build on his phone is 0.2.0 ([`eea2393`](https://github.com/factoincognito/what-mushroom-is-this/commit/eea2393e1e4e93631905b2cadd208ca9a75b20b4), tag `v0.2.0`), which has none of it.

## Next step
- Adam: his Phase 2 test session ([PBI-2.11](https://github.com/factoincognito/what-mushroom-is-this/blob/def769e3fdec2aacc53909ca87e96c99fa4d1fec/docs/BACKLOG.md?plain=1#L158)) on the 0.2.0 build, which he installed over the Phase 1 build on 2026-11-16. The database migrations are one-way: a Phase 1 build cannot read the Phase 2 build's database (schema version 3).
- Adam, before the build of 0.2.1: the English and the Swedish of the earlier lines of the three entries of the version history and of its screen's four texts ([PBI-2.24](https://github.com/factoincognito/what-mushroom-is-this/blob/def769e3fdec2aacc53909ca87e96c99fa4d1fec/docs/BACKLOG.md?plain=1#L222)). He names the speaker who checks the Italian; the build does not wait for it.
- Then Adam builds from a clean detached checkout of the merge commit Clead names: `git fetch origin`; `git checkout --detach <sha>`; `git status --short` empty; `npm ci`; `npx eas-cli build --platform android --profile preview`; install over the 0.2.0 build; `git tag` the version on that commit and push the tag; `git checkout main`. The share target changes the Android manifest, so this is a native build and the 0.2.0 install is replaced, not patched. Clead gives him the exact steps when he asks.
- After the install Adam checks on the phone what the entries list: [PBI-2.20](https://github.com/factoincognito/what-mushroom-is-this/blob/def769e3fdec2aacc53909ca87e96c99fa4d1fec/docs/BACKLOG.md?plain=1#L207), [PBI-2.21](https://github.com/factoincognito/what-mushroom-is-this/blob/def769e3fdec2aacc53909ca87e96c99fa4d1fec/docs/BACKLOG.md?plain=1#L208), [PBI-2.22](https://github.com/factoincognito/what-mushroom-is-this/blob/def769e3fdec2aacc53909ca87e96c99fa4d1fec/docs/BACKLOG.md?plain=1#L209) and [PBI-2.24](https://github.com/factoincognito/what-mushroom-is-this/blob/def769e3fdec2aacc53909ca87e96c99fa4d1fec/docs/BACKLOG.md?plain=1#L222). What only the phone can show stays unknown until then (Known unknowns 2, 16 and 17 of the specification).
- Clead: the rest of [PBI-2.14](https://github.com/factoincognito/what-mushroom-is-this/blob/def769e3fdec2aacc53909ca87e96c99fa4d1fec/docs/BACKLOG.md?plain=1#L211) and [PBI-2.16](https://github.com/factoincognito/what-mushroom-is-this/blob/def769e3fdec2aacc53909ca87e96c99fa4d1fec/docs/BACKLOG.md?plain=1#L168) needs a phone, a decision or a line in the specification; no EAS builds. [PBI-2.25](https://github.com/factoincognito/what-mushroom-is-this/blob/def769e3fdec2aacc53909ca87e96c99fa4d1fec/docs/BACKLOG.md?plain=1#L223) needs none of them. Two loose ends of the reviews of 2026-11-16, neither of them blocking: the failure screen does not say why the strip passed a JPEG on unchanged, since a stored reason needs a line in the specification first; and `ON_PHONE` in the share code accepts `file://`.

## Blockers
None.

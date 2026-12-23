# Changelog

## [1.8.2](https://github.com/chrischall/skylight-mcp/compare/v1.8.1...v1.8.2) (2026-12-23)


### Bug Fixes

* **deps:** bump @chrischall/mcp-utils to 3.17.1 ([#305](https://github.com/chrischall/skylight-mcp/issues/305)) ([e605a94](https://github.com/chrischall/skylight-mcp/commit/e605a94a320f47f60c6a470d72bd033cea0f0a89))
* **deps:** bump the MCP SDK to 2.6.0 ([#307](https://github.com/chrischall/skylight-mcp/issues/307)) ([939ec8e](https://github.com/chrischall/skylight-mcp/commit/939ec8ec916894ed13e8d71e64ca4448df45c773))

## [1.8.1](https://github.com/chrischall/skylight-mcp/compare/v1.8.0...v1.8.1) (2026-12-19)


### Bug Fixes

* adopt mcp-utils 3.13 shared kit (brief view, mint hints, bridge port) ([#297](https://github.com/chrischall/skylight-mcp/issues/297)) ([6a86182](https://github.com/chrischall/skylight-mcp/commit/6a861829ef8daac17e4efaa4d3c36f8b3f4afba2))
* **deps:** bump @chrischall/mcp-utils ([#289](https://github.com/chrischall/skylight-mcp/issues/289)) ([a310a41](https://github.com/chrischall/skylight-mcp/commit/a310a41c1876baa9474dd5c8e4707f61fc901712))
* **deps:** bump @chrischall/mcp-utils from 3.13.2 to 3.14.0 in the production-dependencies group ([#303](https://github.com/chrischall/skylight-mcp/issues/303)) ([8565cb4](https://github.com/chrischall/skylight-mcp/commit/8565cb4fc1b9666f77880d8d3475e04eceb63092))
* **deps:** bump cross-spawn ([#294](https://github.com/chrischall/skylight-mcp/issues/294)) ([aab79ef](https://github.com/chrischall/skylight-mcp/commit/aab79ef3e054e8884118bd518b86b2f2ccb1f271))
* **deps:** bump mcp-utils to 3.13.1 and address 3.13 kit review follow-ups ([#299](https://github.com/chrischall/skylight-mcp/issues/299)) ([5187a8e](https://github.com/chrischall/skylight-mcp/commit/5187a8e1c467a014f50f1e52eee73f5a9281746e))
* **deps:** bump the production-dependencies group across 1 directory with 2 updates ([#301](https://github.com/chrischall/skylight-mcp/issues/301)) ([76f0e6e](https://github.com/chrischall/skylight-mcp/commit/76f0e6ebf43e26fd0b443373dd24d3a978138a2f))

## [1.8.0](https://github.com/chrischall/skylight-mcp/compare/v1.7.1...v1.8.0) (2026-11-20)


### Features

* **chores:** support up_for_grabs in skylight_create_chore (thanks @dawnington) ([#286](https://github.com/chrischall/skylight-mcp/issues/286)) ([23e16a6](https://github.com/chrischall/skylight-mcp/commit/23e16a6c7be8290d94c19bb46d24f4c1e7c86c6e))


### Bug Fixes

* **chores:** include up-for-grabs chores in skylight_list_chores (thanks @dawnington) ([#287](https://github.com/chrischall/skylight-mcp/issues/287)) ([a10cd6a](https://github.com/chrischall/skylight-mcp/commit/a10cd6a4b0ac163b9bb87f91a2e1c299746be044))

## [1.7.1](https://github.com/chrischall/skylight-mcp/compare/v1.7.0...v1.7.1) (2026-11-15)


### Bug Fixes

* **events:** include the last day of a list_events date range ([#283](https://github.com/chrischall/skylight-mcp/issues/283)) ([bca92aa](https://github.com/chrischall/skylight-mcp/commit/bca92aa2c042e492f344ec33a8eb74bfabb93b54)), closes [#282](https://github.com/chrischall/skylight-mcp/issues/282)


### Documentation

* **events:** calendar_id also works with Apple iCloud calendars ([#284](https://github.com/chrischall/skylight-mcp/issues/284)) ([3c30e54](https://github.com/chrischall/skylight-mcp/commit/3c30e540e128095b17ecf0a3c24500feff53b465))

## [1.7.0](https://github.com/chrischall/skylight-mcp/compare/v1.6.2...v1.7.0) (2026-11-15)


### Features

* **events:** create events on a synced Google calendar with calendar_id (thanks @rterakedis) ([#281](https://github.com/chrischall/skylight-mcp/issues/281)) ([7117da8](https://github.com/chrischall/skylight-mcp/commit/7117da88d0d1c7802e64f87cd050d4dd6f9ccce7))


### Bug Fixes

* **deps:** bump dotenv ([#279](https://github.com/chrischall/skylight-mcp/issues/279)) ([80fcda2](https://github.com/chrischall/skylight-mcp/commit/80fcda2a48a300b613736a6bebb15753a06fe8db))

## [1.6.2](https://github.com/chrischall/skylight-mcp/compare/v1.6.1...v1.6.2) (2026-11-11)


### Bug Fixes

* **auth:** finish logins that Skylight pauses for an emailed code ([#277](https://github.com/chrischall/skylight-mcp/issues/277)) ([31ce275](https://github.com/chrischall/skylight-mcp/commit/31ce275e10ed929fd18d7d224cd25d6fe5b89cfa)), closes [#276](https://github.com/chrischall/skylight-mcp/issues/276)

## [1.6.1](https://github.com/chrischall/skylight-mcp/compare/v1.6.0...v1.6.1) (2026-11-09)


### Bug Fixes

* **rewards:** show which family member each reward belongs to (thanks @rterakedis) ([#274](https://github.com/chrischall/skylight-mcp/issues/274)) ([1fa7ff4](https://github.com/chrischall/skylight-mcp/commit/1fa7ff4672af9e57b9dad9babbacabfd06e6f7aa))

## [1.6.0](https://github.com/chrischall/skylight-mcp/compare/v1.5.0...v1.6.0) (2026-11-07)


### Features

* **photos:** upload photos from hosted sessions via upload slots or inline base64 ([#269](https://github.com/chrischall/skylight-mcp/issues/269)) ([0f3056f](https://github.com/chrischall/skylight-mcp/commit/0f3056ffaf6e028b684fa6056efb3a318e00afdf))


### Bug Fixes

* **deps:** upgrade @chrischall/mcp-utils to 3.7.2 so uploads carry only the file's bytes ([#273](https://github.com/chrischall/skylight-mcp/issues/273)) ([aebae07](https://github.com/chrischall/skylight-mcp/commit/aebae07c20d6909c75c4cbdc4087754bf5a8fc9e))

## [1.5.0](https://github.com/chrischall/skylight-mcp/compare/v1.4.8...v1.5.0) (2026-11-04)


### Features

* context-group hints ([#266](https://github.com/chrischall/skylight-mcp/issues/266)) ([4478730](https://github.com/chrischall/skylight-mcp/commit/447873096922b93aadcd789e9f6d12208861f83a))


### Bug Fixes

* **brief:** align the brief view with the fleet contract ([#268](https://github.com/chrischall/skylight-mcp/issues/268)) ([510ec10](https://github.com/chrischall/skylight-mcp/commit/510ec10a3e4a398ba24fe86ab00d77a22c6b876b))

## [1.4.8](https://github.com/chrischall/skylight-mcp/compare/v1.4.7...v1.4.8) (2026-11-02)


### Bug Fixes

* **deps:** bump dotenv ([#259](https://github.com/chrischall/skylight-mcp/issues/259)) ([fa7d047](https://github.com/chrischall/skylight-mcp/commit/fa7d04725e5b346694d36dc5a0505e7f297feefe))
* **events:** show which family member each event belongs to, and make get_event work ([#264](https://github.com/chrischall/skylight-mcp/issues/264)) ([27620c1](https://github.com/chrischall/skylight-mcp/commit/27620c1eb8b55266f4b9cfab9a1663e80d79490e)), closes [#262](https://github.com/chrischall/skylight-mcp/issues/262)
* **meals:** edit and delete one-time meals without apply_to ([#263](https://github.com/chrischall/skylight-mcp/issues/263)) ([7347c9c](https://github.com/chrischall/skylight-mcp/commit/7347c9c856b016b741de2c9c91e3252b59266f15)), closes [#261](https://github.com/chrischall/skylight-mcp/issues/261)


### Documentation

* **meals:** record that recurring meals require apply_to ([#265](https://github.com/chrischall/skylight-mcp/issues/265)) ([cba213b](https://github.com/chrischall/skylight-mcp/commit/cba213b6a4ab8dc46b261af3db4d50d388fccbd1))

## [1.4.7](https://github.com/chrischall/skylight-mcp/compare/v1.4.6...v1.4.7) (2026-10-29)


### Bug Fixes

* **deps:** bump the production-dependencies group with 2 updates ([#255](https://github.com/chrischall/skylight-mcp/issues/255)) ([355b2b0](https://github.com/chrischall/skylight-mcp/commit/355b2b0ee5864c92d3f7c9cdab0a0c0bc7e7e446))
* **deps:** require @chrischall/mcp-utils 3.4.0 ([#257](https://github.com/chrischall/skylight-mcp/issues/257)) ([cc87d6d](https://github.com/chrischall/skylight-mcp/commit/cc87d6d1488936bb6c62ea6535aa9047c74f29c6))
* **deps:** require the MCP SDK ^2.4.0 that mcp-utils 3.4.0 peer-requires ([#258](https://github.com/chrischall/skylight-mcp/issues/258)) ([0373a98](https://github.com/chrischall/skylight-mcp/commit/0373a984c8f08d08ede03b05d3ca9cae93619f5f))

## [1.4.6](https://github.com/chrischall/skylight-mcp/compare/v1.4.5...v1.4.6) (2026-10-20)


### Refactor

* **auth:** validate the cached token with the shared isBearerTokens ([#253](https://github.com/chrischall/skylight-mcp/issues/253)) ([26e52f2](https://github.com/chrischall/skylight-mcp/commit/26e52f28f9eb9fd7036adbe153e754109caa8f5e))


### Documentation

* **mint:** add sample prompts for the public catalog ([#251](https://github.com/chrischall/skylight-mcp/issues/251)) ([4ab4502](https://github.com/chrischall/skylight-mcp/commit/4ab4502c69506623fed84e09cc18b0550180fcda))

## [1.4.5](https://github.com/chrischall/skylight-mcp/compare/v1.4.4...v1.4.5) (2026-10-17)


### Refactor

* **calendars:** scrub the Apple password with mcp-utils redactValues ([#248](https://github.com/chrischall/skylight-mcp/issues/248)) ([06ec1c5](https://github.com/chrischall/skylight-mcp/commit/06ec1c5403f6dac4f463dd07ecd3266af598d5e5))

## [1.4.4](https://github.com/chrischall/skylight-mcp/compare/v1.4.3...v1.4.4) (2026-10-17)


### Bug Fixes

* **deps:** bump dotenv ([#245](https://github.com/chrischall/skylight-mcp/issues/245)) ([087ec6d](https://github.com/chrischall/skylight-mcp/commit/087ec6db354477904f066fcd4f93d4273cd08f3c))

## [1.4.3](https://github.com/chrischall/skylight-mcp/compare/v1.4.2...v1.4.3) (2026-10-16)


### Bug Fixes

* **events:** confirm before e-mailing event invitations; gate delete_list; read the paged message feed ([#241](https://github.com/chrischall/skylight-mcp/issues/241)) ([5147196](https://github.com/chrischall/skylight-mcp/commit/5147196f2583d735ea05d4e22c01d643739dccd8))

## [1.4.2](https://github.com/chrischall/skylight-mcp/compare/v1.4.1...v1.4.2) (2026-10-10)


### Bug Fixes

* **deps:** bump the production-dependencies group with 2 updates ([#238](https://github.com/chrischall/skylight-mcp/issues/238)) ([d3be711](https://github.com/chrischall/skylight-mcp/commit/d3be71112241d2aec4d0804593fc698b996e756b))


### Documentation

* make AGENTS.md a symlink to CLAUDE.md ([#240](https://github.com/chrischall/skylight-mcp/issues/240)) ([9133aac](https://github.com/chrischall/skylight-mcp/commit/9133aac1be3c71d93da1f6cc4863cfd03a5b3466))

## [1.4.1](https://github.com/chrischall/skylight-mcp/compare/v1.4.0...v1.4.1) (2026-10-09)


### Bug Fixes

* annotate tools truthfully and sync manifests with the served tools ([#235](https://github.com/chrischall/skylight-mcp/issues/235)) ([827d58e](https://github.com/chrischall/skylight-mcp/commit/827d58e942e088dd929e95f65e7363dab3768581))
* **deps:** update @chrischall/mcp-utils to 3.0.0 ([#234](https://github.com/chrischall/skylight-mcp/issues/234)) ([d9caadd](https://github.com/chrischall/skylight-mcp/commit/d9caadd1612b7b95a0d6b97207a5fb030b3f67bb))
* **hosting:** stop admitting ourskylight.com in the egress allow list ([#233](https://github.com/chrischall/skylight-mcp/issues/233)) ([5a7f60a](https://github.com/chrischall/skylight-mcp/commit/5a7f60a36f5d986f9301a8237b02a49770f5421f))
* resolve low-severity audit findings ([#231](https://github.com/chrischall/skylight-mcp/issues/231)) ([cb1c5d4](https://github.com/chrischall/skylight-mcp/commit/cb1c5d47d2e1ba705db9fa61773c2617fa1822f4))

## [1.4.0](https://github.com/chrischall/skylight-mcp/compare/v1.3.2...v1.4.0) (2026-10-07)


### Features

* **deps:** support MCP_CONFIRM_ELICITATION=off for clients that never show confirmation prompts ([#227](https://github.com/chrischall/skylight-mcp/issues/227)) ([3320fff](https://github.com/chrischall/skylight-mcp/commit/3320fff645375c593275357c18db7927333d1998))


### Bug Fixes

* **deps:** bump source-map-js ([#229](https://github.com/chrischall/skylight-mcp/issues/229)) ([4ebf6aa](https://github.com/chrischall/skylight-mcp/commit/4ebf6aa09c6daf1bb76bdfb72da00366fd2a632d))


### Documentation

* document MCP_CONFIRM_ELICITATION ([#230](https://github.com/chrischall/skylight-mcp/issues/230)) ([9a3bbb8](https://github.com/chrischall/skylight-mcp/commit/9a3bbb8664b4772bc6ff21d2fc6fc7ab79ef491b))

## [1.3.2](https://github.com/chrischall/skylight-mcp/compare/v1.3.1...v1.3.2) (2026-10-05)


### Bug Fixes

* **deps:** require @chrischall/mcp-utils 2.14.0 and MCP SDK 2.3.0 ([#225](https://github.com/chrischall/skylight-mcp/issues/225)) ([ad79571](https://github.com/chrischall/skylight-mcp/commit/ad79571256a0a45489d5b3cebbc844ffcb1ca88a))

## [1.3.1](https://github.com/chrischall/skylight-mcp/compare/v1.3.0...v1.3.1) (2026-10-03)


### Bug Fixes

* **deps:** adopt @chrischall/mcp-utils 2.12.0 upload guard and confirmWrite ([#219](https://github.com/chrischall/skylight-mcp/issues/219)) ([7589625](https://github.com/chrischall/skylight-mcp/commit/75896254af1c8a324afb94f0027dee277792eb9f))
* **deps:** bump @chrischall/mcp-utils to 2.13.0 ([#224](https://github.com/chrischall/skylight-mcp/issues/224)) ([578421c](https://github.com/chrischall/skylight-mcp/commit/578421cab0340332800b1e12288cf7b2c2409f8a))
* **deps:** bump dotenv ([#223](https://github.com/chrischall/skylight-mcp/issues/223)) ([60de3a4](https://github.com/chrischall/skylight-mcp/commit/60de3a435f65786ef940d6511644e72558e28d5c))
* **deps:** bump dotenv in the production-dependencies group ([#212](https://github.com/chrischall/skylight-mcp/issues/212)) ([0bffc52](https://github.com/chrischall/skylight-mcp/commit/0bffc5249267a53e1965d571b212c98d25d2ba86))
* keep credentials and report edge_blocked on CDN/WAF blocks (mcp-utils 2.10.0) ([#217](https://github.com/chrischall/skylight-mcp/issues/217)) ([f5dfa36](https://github.com/chrischall/skylight-mcp/commit/f5dfa3615dbee71533a7fe5f0ce0e781bfc257aa))
* keep write approvals valid across a hosted restart (mcp-utils 2.11.0) ([#218](https://github.com/chrischall/skylight-mcp/issues/218)) ([3ab8047](https://github.com/chrischall/skylight-mcp/commit/3ab80474beb640d4376256f341974095c8e82d84))
* recognise a CDN/WAF block on the login POSTs (session, code exchange) as edge_blocked ([#216](https://github.com/chrischall/skylight-mcp/issues/216)) ([5994f75](https://github.com/chrischall/skylight-mcp/commit/5994f755860f4c1e8faf3c9ee312cf95a5348eb9)), closes [#215](https://github.com/chrischall/skylight-mcp/issues/215)
* report CDN/WAF blocks as edge_blocked, not a rejected credential (mcp-utils 2.9.0) ([#214](https://github.com/chrischall/skylight-mcp/issues/214)) ([251aeb1](https://github.com/chrischall/skylight-mcp/commit/251aeb1ef46828add35505f01645b5f7467ba407))


### Documentation

* drop the self-arming instruction from CLAUDE.md ([#220](https://github.com/chrischall/skylight-mcp/issues/220)) ([6671df7](https://github.com/chrischall/skylight-mcp/commit/6671df78d94e77ac4066fe1acbcc32c4156a78b2))

## [1.3.0](https://github.com/chrischall/skylight-mcp/compare/v1.2.0...v1.3.0) (2026-09-25)


### Features

* **auth:** export login and refresh as skylight-mcp/auth ([#210](https://github.com/chrischall/skylight-mcp/issues/210)) ([bbff2f1](https://github.com/chrischall/skylight-mcp/commit/bbff2f1ed7f61699ac2fb606db2998f8b8c1b03d))
* **uploads:** confine upload paths to SKYLIGHT_UPLOAD_DIR when set ([#207](https://github.com/chrischall/skylight-mcp/issues/207)) ([bd4d81a](https://github.com/chrischall/skylight-mcp/commit/bd4d81a928d835651f7dde499d1bab78bf691014))


### Bug Fixes

* **deps:** bump dotenv in the production-majors group ([#204](https://github.com/chrischall/skylight-mcp/issues/204)) ([5bcc595](https://github.com/chrischall/skylight-mcp/commit/5bcc595b869c847401200e4d9b06c443f0864960))
* **server.json:** declare SKYLIGHT_UPLOAD_DIR for registry installs ([#211](https://github.com/chrischall/skylight-mcp/issues/211)) ([4655fcc](https://github.com/chrischall/skylight-mcp/commit/4655fcc3c566a17a64831692d1950c6e316616a9)), closes [#208](https://github.com/chrischall/skylight-mcp/issues/208)
* **tools:** confirm-gate access revocation, bulk deletes and Apple calendar linking ([#206](https://github.com/chrischall/skylight-mcp/issues/206)) ([7e10a5b](https://github.com/chrischall/skylight-mcp/commit/7e10a5bb8c12005dbd4e012cb96e0c83d2761cf6))

## [1.2.0](https://github.com/chrischall/skylight-mcp/compare/v1.1.3...v1.2.0) (2026-09-24)


### Features

* confirm writes with a preview token instead of confirm: true ([#199](https://github.com/chrischall/skylight-mcp/issues/199)) ([7e6e043](https://github.com/chrischall/skylight-mcp/commit/7e6e0430a547413d3d47b6ee16679d8fc1c134ed))

## [1.1.3](https://github.com/chrischall/skylight-mcp/compare/v1.1.2...v1.1.3) (2026-09-23)


### Bug Fixes

* **security:** encode path ids, gate frame access grants, vet upload files, warn on lost rotated refresh token ([#197](https://github.com/chrischall/skylight-mcp/issues/197)) ([788237f](https://github.com/chrischall/skylight-mcp/commit/788237f185718bbe5bc73c4cf346c8d2919276a4))

## [1.1.2](https://github.com/chrischall/skylight-mcp/compare/v1.1.1...v1.1.2) (2026-09-23)


### Bug Fixes

* **deps:** require zod ^4.6.5 to match @chrischall/mcp-utils 2.4.0 ([#196](https://github.com/chrischall/skylight-mcp/issues/196)) ([d6b2640](https://github.com/chrischall/skylight-mcp/commit/d6b2640ebce6ffc8f7bb590cd42e70b9a76cd2dd))
* **deps:** upgrade @chrischall/mcp-utils to 2.4.0 and @fetchproxy/* to 3.2.0 ([#194](https://github.com/chrischall/skylight-mcp/issues/194)) ([4a5686d](https://github.com/chrischall/skylight-mcp/commit/4a5686d717e5816d1c9ae67aca77c9fac7b374e3))

## [1.1.1](https://github.com/chrischall/skylight-mcp/compare/v1.1.0...v1.1.1) (2026-09-21)


### Bug Fixes

* **tools:** derive destructiveHint from the HTTP verb ([#190](https://github.com/chrischall/skylight-mcp/issues/190)) ([1d1e998](https://github.com/chrischall/skylight-mcp/commit/1d1e998eb65722c763aa08e0533c0fa8b9d134e4))

## [1.1.0](https://github.com/chrischall/skylight-mcp/compare/v1.0.1...v1.1.0) (2026-09-19)


### Features

* **deps:** take mcp-utils 1.0.0 ([#187](https://github.com/chrischall/skylight-mcp/issues/187)) ([4be9003](https://github.com/chrischall/skylight-mcp/commit/4be9003ffa110bce7bf0054d19c4e07f6ee19a01))

## [1.0.1](https://github.com/chrischall/skylight-mcp/compare/v1.0.0...v1.0.1) (2026-09-19)


### Bug Fixes

* **mcp:** serve modern stdio discovery through the SDK v2 entry point (thanks @bschrib) ([#182](https://github.com/chrischall/skylight-mcp/issues/182)) ([31f0249](https://github.com/chrischall/skylight-mcp/commit/31f02499964426d27c4b4d8d95e6ce1d28cc2d7c))

## [1.0.0](https://github.com/chrischall/skylight-mcp/compare/v0.10.2...v1.0.0) (2026-09-19)


### ⚠ BREAKING CHANGES

* **mcp:** migrate server to SDK v2 ([#178](https://github.com/chrischall/skylight-mcp/issues/178))

### Features

* **mcp:** migrate server to SDK v2 ([#178](https://github.com/chrischall/skylight-mcp/issues/178)) ([23d41b1](https://github.com/chrischall/skylight-mcp/commit/23d41b13a61670ceaf1895cf22485e436ec64f9e))

## [0.10.2](https://github.com/chrischall/skylight-mcp/compare/v0.10.1...v0.10.2) (2026-09-18)


### Bug Fixes

* **auth:** resolve relative OAuth redirects and restrict cookie destinations ([be2534e](https://github.com/chrischall/skylight-mcp/commit/be2534eebb4ea0eddec023b3377dc20479199cc3))

## [0.10.1](https://github.com/chrischall/skylight-mcp/compare/v0.10.0...v0.10.1) (2026-09-10)


### Bug Fixes

* **deps:** @chrischall/mcp-utils 0.26.1 ([#172](https://github.com/chrischall/skylight-mcp/issues/172)) ([30ceab5](https://github.com/chrischall/skylight-mcp/commit/30ceab5f842da7feb178539c65d09bc5e14b290b))
* **deps:** bump hono from 4.13.0 to 4.13.7 ([#170](https://github.com/chrischall/skylight-mcp/issues/170)) ([29d28c3](https://github.com/chrischall/skylight-mcp/commit/29d28c33b57f9b5185135917ddcbe3dea6642a0e))
* **deps:** declare the peer floors mcp-utils 0.26.1 requires ([#173](https://github.com/chrischall/skylight-mcp/issues/173)) ([6398914](https://github.com/chrischall/skylight-mcp/commit/6398914f4916bef714acb2c15ecf24fa1ea862d7))

## [0.10.0](https://github.com/chrischall/skylight-mcp/compare/v0.9.1...v0.10.0) (2026-09-04)


### Features

* **tools:** minify every response — no formatting whitespace on any payload ([#158](https://github.com/chrischall/skylight-mcp/issues/158)) ([dc274b8](https://github.com/chrischall/skylight-mcp/commit/dc274b807e09cbd7084450f30a17dd54867a509d))


### Refactor

* **tools:** migrate all 113 tools to registerTool with read/write annotations ([#161](https://github.com/chrischall/skylight-mcp/issues/161)) ([763e1fc](https://github.com/chrischall/skylight-mcp/commit/763e1fc9f10106e32c10a43a4550a750fb1febce))

## [0.9.1](https://github.com/chrischall/skylight-mcp/compare/v0.9.0...v0.9.1) (2026-09-01)


### Bug Fixes

* **chores:** inline category_id assignee into skylight_list_chores output (thanks @Weetermachine) ([#148](https://github.com/chrischall/skylight-mcp/issues/148)) ([d663d4f](https://github.com/chrischall/skylight-mcp/commit/d663d4f2bd42ef8b87da7b0ddc42c5383986c82e))


### Documentation

* **health:** list skylight_healthcheck in manifest.json and the tool docs ([#145](https://github.com/chrischall/skylight-mcp/issues/145)) ([f7b8303](https://github.com/chrischall/skylight-mcp/commit/f7b8303e46488e2409177d0aa0fc0355d5c396cb))
* **mint:** declare SKYLIGHT_BASE_URL in mint.yaml ([#149](https://github.com/chrischall/skylight-mcp/issues/149)) ([a7080bc](https://github.com/chrischall/skylight-mcp/commit/a7080bcfb8baf3fab262cdad860e59acdc7e45ca))
* **server:** declare SKYLIGHT_BASE_URL in server.json too ([#151](https://github.com/chrischall/skylight-mcp/issues/151)) ([2f5baaf](https://github.com/chrischall/skylight-mcp/commit/2f5baaf6daa4e38822c78e8ac8fa29a89eb959c0)), closes [#150](https://github.com/chrischall/skylight-mcp/issues/150)

## [0.9.0](https://github.com/chrischall/skylight-mcp/compare/v0.8.2...v0.9.0) (2026-09-01)


### Features

* **health:** add skylight_healthcheck ([#143](https://github.com/chrischall/skylight-mcp/issues/143)) ([0f88f85](https://github.com/chrischall/skylight-mcp/commit/0f88f851504e43696b044dfdd518d023f4b5e2a9))

## [0.8.2](https://github.com/chrischall/skylight-mcp/compare/v0.8.1...v0.8.2) (2026-09-01)


### Bug Fixes

* **auth:** send S256 PKCE on the authorization-code login ([#141](https://github.com/chrischall/skylight-mcp/issues/141)) ([de6909f](https://github.com/chrischall/skylight-mcp/commit/de6909f52d8b36bfd55d29c5602667e2d0161761)), reported by [@isaaclfeldman](https://github.com/isaaclfeldman)

## [0.8.1](https://github.com/chrischall/skylight-mcp/compare/v0.8.0...v0.8.1) (2026-08-31)


### Documentation

* **skill:** document the confirm gate on recurrence-scoped writes ([#134](https://github.com/chrischall/skylight-mcp/issues/134)) ([65ef437](https://github.com/chrischall/skylight-mcp/commit/65ef43780150ba04de9b6e8730c42bf86929b324))
* **skill:** fix the gate table, and hold it to the schemas ([#137](https://github.com/chrischall/skylight-mcp/issues/137)) ([6086fc9](https://github.com/chrischall/skylight-mcp/commit/6086fc933feb7e3d366f3dfa491eeb071d898fad)), closes [#136](https://github.com/chrischall/skylight-mcp/issues/136)

## [0.8.0](https://github.com/chrischall/skylight-mcp/compare/v0.7.1...v0.8.0) (2026-08-30)


### Features

* **meals:** add update/delete for meal sittings via instance routes (thanks @iamlich3n) ([#107](https://github.com/chrischall/skylight-mcp/issues/107)) ([800cbfd](https://github.com/chrischall/skylight-mcp/commit/800cbfd0491abbd9bb278fd5a1aa3f085901c04f))

## [0.7.1](https://github.com/chrischall/skylight-mcp/compare/v0.7.0...v0.7.1) (2026-08-28)


### Bug Fixes

* **egress:** declare every host the server dials in mint.yaml ([#127](https://github.com/chrischall/skylight-mcp/issues/127)) ([a2f3aa6](https://github.com/chrischall/skylight-mcp/commit/a2f3aa66066277d2cbeff557a1d2a6ab8e10ae21))

## [0.7.0](https://github.com/chrischall/skylight-mcp/compare/v0.6.0...v0.7.0) (2026-08-28)


### Features

* **auth:** accept a supplied refresh token via SKYLIGHT_REFRESH_TOKEN ([#121](https://github.com/chrischall/skylight-mcp/issues/121)) ([659a19f](https://github.com/chrischall/skylight-mcp/commit/659a19f63817a1c5b77e879962eb748f9dd4a426))
* bind the token cache to its credentials and report failed writes ([#117](https://github.com/chrischall/skylight-mcp/issues/117)) ([ee9def7](https://github.com/chrischall/skylight-mcp/commit/ee9def72ccfcebf0a906605e0097cd4c52f7455e))
* cache the OAuth token pair so a restart skips the login ([#113](https://github.com/chrischall/skylight-mcp/issues/113)) ([505c034](https://github.com/chrischall/skylight-mcp/commit/505c0341cffa467c3e8480155dd4b4b5765349f8))


### Documentation

* list the cache env vars in server.json and .env.example ([#123](https://github.com/chrischall/skylight-mcp/issues/123)) ([b6746b7](https://github.com/chrischall/skylight-mcp/commit/b6746b7f8bc10d57bd65bc332d506d1838cfd0c2))
* say which description the registry's 100-char cap applies to ([#125](https://github.com/chrischall/skylight-mcp/issues/125)) ([445d586](https://github.com/chrischall/skylight-mcp/commit/445d5865fc9edb7100e62b4c56ca067fc925ab85))

## [0.6.0](https://github.com/chrischall/skylight-mcp/compare/v0.5.0...v0.6.0) (2026-08-10)


### Features

* **meals:** add skylight_list_meals to read the planned meal plan ([#87](https://github.com/chrischall/skylight-mcp/issues/87)) ([d7b7e16](https://github.com/chrischall/skylight-mcp/commit/d7b7e16fcaa45327ab0e44859cc2a578fae138cd))

## [0.5.0](https://github.com/chrischall/skylight-mcp/compare/v0.4.6...v0.5.0) (2026-08-09)


### Features

* **messages:** copy photos and messages to other frames ([#98](https://github.com/chrischall/skylight-mcp/issues/98)) ([34f579f](https://github.com/chrischall/skylight-mcp/commit/34f579fa508d9318953f10ae375cb089a6cf7073)), closes [#12](https://github.com/chrischall/skylight-mcp/issues/12)


### Bug Fixes

* **auth:** find the CSRF token in any markup shape, and say why when it can't ([#95](https://github.com/chrischall/skylight-mcp/issues/95)) ([dac3833](https://github.com/chrischall/skylight-mcp/commit/dac3833f2f7835e58cf4061e3e7f4a2bf37cdd19)), closes [#96](https://github.com/chrischall/skylight-mcp/issues/96)

## [0.4.6](https://github.com/chrischall/skylight-mcp/compare/v0.4.5...v0.4.6) (2026-07-19)


### Documentation

* replace duplicated fleet policy with a pointer ([#78](https://github.com/chrischall/skylight-mcp/issues/78)) ([e4d45b7](https://github.com/chrischall/skylight-mcp/commit/e4d45b7f2506c21c6ab9538fccc417b755f8af2d))

## [0.4.5](https://github.com/chrischall/skylight-mcp/compare/v0.4.4...v0.4.5) (2026-07-13)


### Bug Fixes

* **plugin:** move SKILL.md into skills/ directory so plugin skills load ([#75](https://github.com/chrischall/skylight-mcp/issues/75)) ([bd8721c](https://github.com/chrischall/skylight-mcp/commit/bd8721c35c6a28984ed083bc686a0714d196125e))

## [0.4.4](https://github.com/chrischall/skylight-mcp/compare/v0.4.3...v0.4.4) (2026-07-07)


### Bug Fixes

* bump @chrischall/mcp-utils to 0.12.0 ([#69](https://github.com/chrischall/skylight-mcp/issues/69)) ([6e3501a](https://github.com/chrischall/skylight-mcp/commit/6e3501a2eb088788ac37d45f64e54fb8eecc3be7))
* confirm-gate Skylight local-file uploads ([#65](https://github.com/chrischall/skylight-mcp/issues/65)) ([10174ea](https://github.com/chrischall/skylight-mcp/commit/10174ea87cb749a7457794886319e1cbfeab000a))
* include member id in skylight_set_member_avatar dry-run preview ([#68](https://github.com/chrischall/skylight-mcp/issues/68)) ([4b4d681](https://github.com/chrischall/skylight-mcp/commit/4b4d6815ebf294b1cae231540958b4ec115575d7))
* **security:** redact credential material in S3 error bodies ([#63](https://github.com/chrischall/skylight-mcp/issues/63)) ([c6ced4b](https://github.com/chrischall/skylight-mcp/commit/c6ced4b9d0813ac450c09b81a9d9dcc43375849a))


### Refactor

* adopt mcp-utils pruneUndefined ([#67](https://github.com/chrischall/skylight-mcp/issues/67)) ([c9efe71](https://github.com/chrischall/skylight-mcp/commit/c9efe71034a8dff3624b7995f34c49d30963f8d6))


### Documentation

* document first-party dependency-bump label exception ([#71](https://github.com/chrischall/skylight-mcp/issues/71)) ([04d752a](https://github.com/chrischall/skylight-mcp/commit/04d752af9297078fa882d142fabf99c42592d368))

## [0.4.3](https://github.com/chrischall/skylight-mcp/compare/v0.4.2...v0.4.3) (2026-06-15)


### Documentation

* fix stale auth/layout details and add auto-review follow-up convention ([#53](https://github.com/chrischall/skylight-mcp/issues/53)) ([a54625f](https://github.com/chrischall/skylight-mcp/commit/a54625f884a098b7a48e55a1962f8416274ea758))
* require Conventional Commit PR titles for release-please ([#51](https://github.com/chrischall/skylight-mcp/issues/51)) ([7fa2bf2](https://github.com/chrischall/skylight-mcp/commit/7fa2bf2597eeb81db68db1bc5849351f11a78588))

## [0.4.2](https://github.com/chrischall/skylight-mcp/compare/v0.4.1...v0.4.2) (2026-06-13)


### Bug Fixes

* bot PRs bypass the CI gate unconditionally ([#46](https://github.com/chrischall/skylight-mcp/issues/46)) ([42cb0b4](https://github.com/chrischall/skylight-mcp/commit/42cb0b43c01aec1e0d53be1059e0570e25ac0998))


### Documentation

* add MIT LICENSE file and README badges ([#43](https://github.com/chrischall/skylight-mcp/issues/43)) ([d63e452](https://github.com/chrischall/skylight-mcp/commit/d63e4522fc5f8e4ee50b7cd5e026f4062172151d))

## [0.4.1](https://github.com/chrischall/skylight-mcp/compare/v0.4.0...v0.4.1) (2026-06-10)


### Bug Fixes

* retry transient login failures, single-flight first login, add request timeout ([#38](https://github.com/chrischall/skylight-mcp/issues/38)) ([a2df459](https://github.com/chrischall/skylight-mcp/commit/a2df459d166da48404411180423240f4404fabba))


### Refactor

* adopt CookieSessionManager for lazy login + config-error caching ([#41](https://github.com/chrischall/skylight-mcp/issues/41)) ([4e95a53](https://github.com/chrischall/skylight-mcp/commit/4e95a530b9d64f0970725c7da672cd5818847b0c))
* adopt createOAuth2Refresher and stateful CookieJar from mcp-utils 0.7.0 ([#40](https://github.com/chrischall/skylight-mcp/issues/40)) ([abdc462](https://github.com/chrischall/skylight-mcp/commit/abdc46251744832f7091804e4a6f56912987c406))
* drop isExpired stub now that mcp-utils 0.9.0 makes it optional ([#42](https://github.com/chrischall/skylight-mcp/issues/42)) ([bcace28](https://github.com/chrischall/skylight-mcp/commit/bcace2877f7573d3a7653789d70a0da897a4e9a9))

## [0.4.0](https://github.com/chrischall/skylight-mcp/compare/v0.3.0...v0.4.0) (2026-06-02)


### Features

* 0.4.0 — recurring chores, routines, AI auto-creation, meals/rewards/album fixes (mobile-app surface) ([#24](https://github.com/chrischall/skylight-mcp/issues/24)) ([7847f57](https://github.com/chrischall/skylight-mcp/commit/7847f5778955b86f8b9f9e18a6263e7f271fa904))
* create_category + list_avatars ([#10](https://github.com/chrischall/skylight-mcp/issues/10)) ([#26](https://github.com/chrischall/skylight-mcp/issues/26)) ([d318067](https://github.com/chrischall/skylight-mcp/commit/d318067371ffb2fef30d77aba637b06e2863753f))
* custom-photo member avatars via multipart upload ([#10](https://github.com/chrischall/skylight-mcp/issues/10)) ([#30](https://github.com/chrischall/skylight-mcp/issues/30)) ([51825f3](https://github.com/chrischall/skylight-mcp/commit/51825f34ffab1ae0dd93a69e58091eee9cc6ac3f))
* list_auto_creation_intents + list_auto_creation_items ([#15](https://github.com/chrischall/skylight-mcp/issues/15)) ([#27](https://github.com/chrischall/skylight-mcp/issues/27)) ([0c80bc4](https://github.com/chrischall/skylight-mcp/commit/0c80bc4889866e916b3a28ae13bf84bda483895d))
* photo/video upload to the frame ([#12](https://github.com/chrischall/skylight-mcp/issues/12)) ([#28](https://github.com/chrischall/skylight-mcp/issues/28)) ([5252f15](https://github.com/chrischall/skylight-mcp/commit/5252f159a66edf1406c3bfe75ba9ab564a204a38))


### Bug Fixes

* per-instance chore completion ([#13](https://github.com/chrischall/skylight-mcp/issues/13)) ([#29](https://github.com/chrischall/skylight-mcp/issues/29)) ([fdd66ff](https://github.com/chrischall/skylight-mcp/commit/fdd66ffc1422f069a909863b80642496d49dce6c))


### Performance

* stream avatar upload from disk instead of buffering it ([#32](https://github.com/chrischall/skylight-mcp/issues/32)) ([bf2cbea](https://github.com/chrischall/skylight-mcp/commit/bf2cbea13c9f1b2e9897136bd470577fe68e4e63))


### Refactor

* adopt mcp-utils 0.4.0 fileBlob for the avatar upload + enforce coverage ([#34](https://github.com/chrischall/skylight-mcp/issues/34)) ([21e990c](https://github.com/chrischall/skylight-mcp/commit/21e990cfed9ef98ce2699cd1c2e4e42379f7de06))
* SkylightClient onto shared createApiClient + TokenManager ([#31](https://github.com/chrischall/skylight-mcp/issues/31)) ([a6861e8](https://github.com/chrischall/skylight-mcp/commit/a6861e86fe97d7b9e07ed0c12595152b5758d8e9))

## [0.3.0](https://github.com/chrischall/skylight-mcp/compare/v0.2.2...v0.3.0) (2026-06-01)


### Features

* expand to 86 tools — rewards, chores, meal writes, frame/calendar settings, albums/messages, member management + polish ([#20](https://github.com/chrischall/skylight-mcp/issues/20)) ([22fd03c](https://github.com/chrischall/skylight-mcp/commit/22fd03c035cecf40ac1e87bc2eceb0bb7b6c945b))
* expand tool surface to 37 (meals, tasks, messages, calendars, reward points) + fix update verbs & list writes ([#7](https://github.com/chrischall/skylight-mcp/issues/7)) ([b0463ae](https://github.com/chrischall/skylight-mcp/commit/b0463ae6a828af333655bcef77a52dbdcb3a6952))

## [0.2.2](https://github.com/chrischall/skylight-mcp/compare/v0.2.1...v0.2.2) (2026-05-30)


### Bug Fixes

* add .mcpbignore to shrink the .mcpb bundle ([#5](https://github.com/chrischall/skylight-mcp/issues/5)) ([076e89c](https://github.com/chrischall/skylight-mcp/commit/076e89c18cccffd1e1a7a99398aaaf8777a4e5b7))

## [0.2.1](https://github.com/chrischall/skylight-mcp/compare/v0.2.0...v0.2.1) (2026-05-30)


### Bug Fixes

* add SKILL.md so release publish packaging succeeds ([#3](https://github.com/chrischall/skylight-mcp/issues/3)) ([bac61fd](https://github.com/chrischall/skylight-mcp/commit/bac61fd75d3ce0af46a2289836a4f7848d1c0120))

## [0.2.0](https://github.com/chrischall/skylight-mcp/compare/v0.1.0...v0.2.0) (2026-05-30)


### Features

* Skylight Calendar MCP (events, chores, lists) ([#1](https://github.com/chrischall/skylight-mcp/issues/1)) ([25846c6](https://github.com/chrischall/skylight-mcp/commit/25846c6ae0058ff7e60e57f447b8d50fe4c6793e))


### Documentation

* skylight-mcp design spec (v0.1.0) ([ae4d5d6](https://github.com/chrischall/skylight-mcp/commit/ae4d5d6536f7f61268112ad1cc4aaad05324093b))
* skylight-mcp implementation plan ([5eeb0c4](https://github.com/chrischall/skylight-mcp/commit/5eeb0c437a2504bbd5bf1319cf53226b47bf5ad0))

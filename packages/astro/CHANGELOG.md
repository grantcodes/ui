# Changelog

## [5.0.0](https://github.com/grantcodes/ui/compare/astro-v4.0.0...astro-v5.0.0) (2026-12-16)


### ⚠ BREAKING CHANGES

* **ui:** grantcodes-pagination no longer reads `previous`/`next`. Write `<grantcodes-button slot="previous"><a href rel="prev">` and `<grantcodes-button slot="next"><a href rel="next">` children instead.
* **astro:** Hero and the section blocks, and their schemas, take
* **astro:** importing UI component classes as Astro components, and client:* directives on them, are no longer supported; write the tags and register them with a page script. The @grantcodes/astro/server, /client, /hydration-support and /elena-shim entries, the injected component prop typings and the lit peer dependency are removed.
* **astro:** Post markup no longer contains grantcodes-post-* elements or declarative shadow DOM; style it through the grantcodes-post classes.
* **astro:** these blocks and their schemas take heading instead of title and a center boolean instead of align; Newsletter's buttonLabel is now button.
* **ui:** dialog wraps your own <dialog> and drops dismissible (write a command="close" button); dropdown-item is gone (menu items are buttons and links in slot="menu"); popover content goes in a slot="panel" element; tooltip's label and description props become a slot="tooltip" element and kind="label|description". The DropdownItem React wrapper is removed.
* **astro:** the accordion block renders native details/summary (text content becomes a paragraph) and is no longer hydrated.
* **astro:** the cta block takes heading, text, actions and center instead of title, primaryAction, secondaryAction and align.
* **ui, astro:** `tone` is now `variant` on section blocks and Hero.
* **style-dictionary:** the todomap JS export `GRefTypographyFontFamilyQuicksand` is now `GRefTypographyFontFamilyAllo`, and todomap text renders in Allo.
* **astro:** the Cta block and `ctaBlock` schema no longer have `eyebrow`, and Cta defaults to start alignment instead of centre.
* **ui:** Sidebar drops `collapsed`, `collapsible`, `position`, `width`, the built-in toggle buttons, desktop collapsing and the `toggle` event. Only the `header`, `content` and `footer` slots render, so unslotted children must move to `slot="content"`. Width and breakpoint are configured with `--sidebar-width` and `--sidebar-breakpoint` instead of attributes.

### Features

* **astro:** add a background shape option to the hero block ([c65674d](https://github.com/grantcodes/ui/commit/c65674d45634c523abb969bf2873503068973da7))
* **astro:** add mf2 Post renderers at @grantcodes/astro/post ([8f144bf](https://github.com/grantcodes/ui/commit/8f144bf2b525f4beb41fad68efd8f5cf26de0270))
* **astro:** block align and tone props, hero image in the media slot ([eaecfe7](https://github.com/grantcodes/ui/commit/eaecfe7010cc8924b05cdf8c9d38b762f6685d68))
* **astro:** drop the Lit renderer, hydration support and generated typings ([5a02032](https://github.com/grantcodes/ui/commit/5a020326558c0a77b5367c35981507563c705f9f))
* **astro:** EntryHeader renders its default slot as the header meta line ([73162c1](https://github.com/grantcodes/ui/commit/73162c16dfedc259c8af9b1ee03f416bd1872014))
* **astro:** export the block schemas on their own as @grantcodes/astro/schemas ([b5e1620](https://github.com/grantcodes/ui/commit/b5e162062586c9de40e056128a6745c0536e7048))
* **astro:** load component scripts automatically with the ui() autoloader ([c5729ee](https://github.com/grantcodes/ui/commit/c5729eea2fe18fbd587721202f2593495e0befad))
* **astro:** load light-DOM component styles on every page ([b0fba2a](https://github.com/grantcodes/ui/commit/b0fba2aa049fdf505408fef2002e2dab69a2a5fb))
* **astro:** preview block pages in Sveltia CMS ([0fe420a](https://github.com/grantcodes/ui/commit/0fe420aaaaacf76d4ce2e266796b10e0210740f5))
* **astro:** server-render Elena blocks with @elenajs/ssr ([a15e43d](https://github.com/grantcodes/ui/commit/a15e43d67b8fc5083f00a85e29053815b915d76d))
* **astro:** server-render the section blocks through Elena SSR ([981a40c](https://github.com/grantcodes/ui/commit/981a40cd0c8fc333750ebc9d3fba172dad42c443))
* **astro:** write the light-DOM container, accordion and nav links as plain tags ([fff273a](https://github.com/grantcodes/ui/commit/fff273ab71c3232b6547b1f96e29c1cacb7bcf28))
* **astro:** write the media-text block as composite markup ([e4ed9a6](https://github.com/grantcodes/ui/commit/e4ed9a61d56901733f2f0a857cdb24cd589fcab2))
* **astro:** write the post renderer as plain markup in grantcodes-post ([5e00339](https://github.com/grantcodes/ui/commit/5e00339a0f3ca593b1a80812e5eda57f4adc0159))
* **astro:** write the section blocks as markup and take align ([3d90c71](https://github.com/grantcodes/ui/commit/3d90c71ce3682d7f866d860f5978ee73580b35fe))
* autoload component scripts in Astro ([649c20b](https://github.com/grantcodes/ui/commit/649c20bbc347f921afd9684d17349d86688df3cc))
* EntryHeader meta line; fix empty content and header author u-url ([a5aa635](https://github.com/grantcodes/ui/commit/a5aa635488ac69a105083fc24dd385fad91501dd))
* mf2 post components and renderers ([1785c21](https://github.com/grantcodes/ui/commit/1785c219ba02e853e91c0831bb22161efe3060f3))
* **skills:** add installable design-system consumer skill ([5308028](https://github.com/grantcodes/ui/commit/5308028e767917fc3f37a3561c87ad221e012481))
* **skills:** add installable design-system consumer skill ([927013b](https://github.com/grantcodes/ui/commit/927013baf6f6f284fe274e5aafd5e6859efa1c7e))
* **style-dictionary:** todomap Allo at roundness 65, body 500 and headings 800 ([d57c699](https://github.com/grantcodes/ui/commit/d57c6995e08e0cad51ee14e90e57e997d67eb982))
* **style-dictionary:** todomap uses Allo at roundness 75 ([f2c976a](https://github.com/grantcodes/ui/commit/f2c976a30eea4d61bf0687de012696a1f3fcd756))
* **ui, astro:** rename the section and hero `tone` option to `variant` ([9c21d11](https://github.com/grantcodes/ui/commit/9c21d11fa638f40749677407ae57094023397c68))
* **ui, style-dictionary:** hr divider, generated Blob and animatable topography ([11ef9ce](https://github.com/grantcodes/ui/commit/11ef9cefb3061451c4f8275d6548a11a7d76e634))
* **ui:** add an anchored popover ([#193](https://github.com/grantcodes/ui/issues/193)) ([099f435](https://github.com/grantcodes/ui/commit/099f435c5927bd393c2f8ffa3bd549b9e45c072c))
* **ui:** add chat components and @grantcodes/ui/chat ([c79386f](https://github.com/grantcodes/ui/commit/c79386f4c61aa95a0ec0e5e587a3bf0165eed233))
* **ui:** add chat components and @grantcodes/ui/chat ([7746af3](https://github.com/grantcodes/ui/commit/7746af3e6257acf6048e7c67f04922dddfeac1b3)), closes [#172](https://github.com/grantcodes/ui/issues/172)
* **ui:** add hideAuthor post option ([df7a40c](https://github.com/grantcodes/ui/commit/df7a40ce3a6c76f12a2cc107207fe28ed63dfddf))
* **ui:** add hideAuthor post option ([a4c2d4e](https://github.com/grantcodes/ui/commit/a4c2d4e677a9fd5c154193ad9b30c8840e3158b8))
* **ui:** add inherit colour to button ([1133073](https://github.com/grantcodes/ui/commit/1133073cea08beb768b3dd4af99001f91f4ca2cb))
* **ui:** add list component and base table, dl and kbd styles ([48a0231](https://github.com/grantcodes/ui/commit/48a0231d8afce82a2bf6c29197f924307158b640))
* **ui:** add list component and base table, dl and kbd styles ([5d0e210](https://github.com/grantcodes/ui/commit/5d0e210686e6059bc1dc71e81fa029460ea09357))
* **ui:** animate overlay enter and exit ([f1025a4](https://github.com/grantcodes/ui/commit/f1025a4335741b09765634978499c744289d9c4b))
* **ui:** badge size option ([c9a0679](https://github.com/grantcodes/ui/commit/c9a067956537ff2a471b0b9d08ec5f26cd283f52))
* **ui:** button implicit submission, dropdown trigger sync, block buttons ([68e482a](https://github.com/grantcodes/ui/commit/68e482a3b2a17843dd2754d530af7b7b7cbd18b1))
* **ui:** button implicit submission, dropdown trigger sync, block buttons ([8abaa90](https://github.com/grantcodes/ui/commit/8abaa90cf751b0a342dad061c2e207a84f5c9dea))
* **ui:** declare button size, color and variant as properties ([d48eb61](https://github.com/grantcodes/ui/commit/d48eb6113065c97726be47de55ce1fc7ddbc10ec))
* **ui:** dialog toggle event, inline size and fullscreen ([02bfff7](https://github.com/grantcodes/ui/commit/02bfff7f012cb32cf52142296db91a5370e6afd0))
* **ui:** dialog toggle event, inline size and fullscreen ([c9f65d8](https://github.com/grantcodes/ui/commit/c9f65d8da38e2e7d759300eb232e13878703c195))
* **ui:** divider, crop and shape signature components ([cd4fef3](https://github.com/grantcodes/ui/commit/cd4fef389090697b105fbf9d1197943be3e62930))
* **ui:** extend button group layouts and accessible grouping ([47204ae](https://github.com/grantcodes/ui/commit/47204aed45a4c8c88f7a3ebf16a98037986d6e99))
* **ui:** primary app bar colour and round buttons ([babc56c](https://github.com/grantcodes/ui/commit/babc56cb58ceff3cef40661680b49bce6ed1999f))
* **ui:** primary app bar, round buttons; fix dialog scroll and select arrow ([466ebbd](https://github.com/grantcodes/ui/commit/466ebbd95fc5544e03a19c6ca372e6352f06f4eb))
* **ui:** rebuild dialog, dropdown, popover and tooltip on native platform features ([83a9db2](https://github.com/grantcodes/ui/commit/83a9db278ad94088ca09ab43e00ae42e0452552a))
* **ui:** render grantcodes-map with MapLibre, add cooperative gestures and markers ([69ee837](https://github.com/grantcodes/ui/commit/69ee83753c2d04c76f14eeed76875960e7962e35))
* **ui:** render grantcodes-map with MapLibre, add cooperative gestures and markers ([1285290](https://github.com/grantcodes/ui/commit/128529035509f3e932e131c3327f0fb3a6ce091d))
* **ui:** replace Sidebar with a responsive drawer and add SidebarToggle ([#200](https://github.com/grantcodes/ui/issues/200)) ([0b8a3f0](https://github.com/grantcodes/ui/commit/0b8a3f0c1e2cb6cc7ec8d657b1225fdeeb6dd85c))
* **ui:** share animated menu toggle between app bar and sidebar ([#214](https://github.com/grantcodes/ui/issues/214)) ([9e900d7](https://github.com/grantcodes/ui/commit/9e900d7b964a355c5bb00282475e6e678940564b))
* **ui:** size icon buttons automatically from their content ([d900c6e](https://github.com/grantcodes/ui/commit/d900c6ebf09d5eb684f36e5a927b9d3fc5159930))
* **ui:** support target and rel on Button links ([7d0355e](https://github.com/grantcodes/ui/commit/7d0355e6c4f05895827d343d3f555baeb1ca76d5))
* **ui:** support target and rel on Button links ([e771b7c](https://github.com/grantcodes/ui/commit/e771b7cc256ef703d9050f1c5ebae4474f5f7c84))
* **ui:** write pagination links as region-marked children ([0536938](https://github.com/grantcodes/ui/commit/053693887792c51646d0655697c76320b770ea60))


### Bug Fixes

* **astro:** accept numeric font-weight tokens in theme definitions ([732c681](https://github.com/grantcodes/ui/commit/732c681c96e89beee8569b87dee695f7938850f9))
* **astro:** accept numeric font-weight tokens in theme definitions ([f709671](https://github.com/grantcodes/ui/commit/f7096714978ac2926c5506abceb23f1e249dddb1))
* **astro:** correct OG image rendering ([b39cb6b](https://github.com/grantcodes/ui/commit/b39cb6bc25340a7713091b30c29b1328544906c0))
* **astro:** forward gallery and hero block content ([3990307](https://github.com/grantcodes/ui/commit/39903073a1e9a36906de6ac6f03af7582da35d12))
* **astro:** hero block passes media and background children through ([831b9b0](https://github.com/grantcodes/ui/commit/831b9b01bd6998242fc39007ce1d8188f4626940))
* **astro:** include source files in published package ([7d8c507](https://github.com/grantcodes/ui/commit/7d8c507dceedd224ccd899051a817fe22c681f38))
* **astro:** keep h-entry on Post when a page with scoped styles renders it ([22838fd](https://github.com/grantcodes/ui/commit/22838fd9ea1ec7f2863c41a066f4d94a7836c437))
* **astro:** keep internal dependencies linked across releases ([0cd8cf8](https://github.com/grantcodes/ui/commit/0cd8cf8c405529df8cfe037fec27cf5b52b76ec4))
* **astro:** keep internal dependencies linked across releases ([416a924](https://github.com/grantcodes/ui/commit/416a924208da197a76630d4d8b03245fd7a725be))
* **astro:** keep the p-name of named responses and photo posts ([19bfc81](https://github.com/grantcodes/ui/commit/19bfc81f0f917dffd3ebf677f633e488a4fb5337))
* **astro:** load hydration support for server-rendered elements on non-island pages ([0300b63](https://github.com/grantcodes/ui/commit/0300b639abdf654186d4afd3e1c6543f23f49dce))
* **astro:** load hydration support for server-rendered elements on non-island pages ([8f671d4](https://github.com/grantcodes/ui/commit/8f671d45f1c53b71591ef8c45bef5dd863eacc88))
* **astro:** render cards and footers as plain tags with a Lit-safe server shim ([625ff94](https://github.com/grantcodes/ui/commit/625ff943b0a60a804f072b2ca3daaab0a5bc3486))
* **astro:** render the countdown block as a plain tag and server-render shape, split-bar and code-preview ([eca4266](https://github.com/grantcodes/ui/commit/eca42669daecc99f72104c5f8d1a14e265988ebc))
* **astro:** render the map block as a plain tag that holds its height ([5648d44](https://github.com/grantcodes/ui/commit/5648d44ca69c46ca487ab57652c734910f0bce33))
* **astro:** server-render avatar and post buttons through Elena SSR ([521634c](https://github.com/grantcodes/ui/commit/521634cbc4a8a2655f6897c02e48cb7ede22fbff))
* **astro:** show the Post footer in server-rendered HTML and keep face u-urls ([91e0b03](https://github.com/grantcodes/ui/commit/91e0b03983ffd9033e3d940547260c491a0b78ff))
* **astro:** stop server-rendering lowercase custom-element tags ([5b581c9](https://github.com/grantcodes/ui/commit/5b581c954379ebd3b42adcc1a723e4263264774d))
* **astro:** stop server-rendering lowercase custom-element tags ([d90f84e](https://github.com/grantcodes/ui/commit/d90f84e0751272e9f465f0243fac57d770f75eee))
* **astro:** union shared prop types in global IntrinsicAttributes ([49ccc40](https://github.com/grantcodes/ui/commit/49ccc40e410793f4f72c17a2016e1c2a665d195f))
* **astro:** union shared prop types in global IntrinsicAttributes ([469982e](https://github.com/grantcodes/ui/commit/469982e06dfb0662311922aec91591ffff89f1f5)), closes [#231](https://github.com/grantcodes/ui/issues/231)
* **astro:** write buttons as native controls inside grantcodes-button ([247af98](https://github.com/grantcodes/ui/commit/247af980d467d1d1147749e715fb1cf633f11ee5))
* **astro:** write gallery and post media as light-DOM galleries ([8e4dd1b](https://github.com/grantcodes/ui/commit/8e4dd1bf0d2c3516e51210c3c1cefc59439dc5b2))
* keep p-name on named responses and photo posts ([a26a5c2](https://github.com/grantcodes/ui/commit/a26a5c2bea9f38960272ec675b59ff445bd85055))
* post renderer footer without hydration, face u-urls, post-type discovery ([33b99ed](https://github.com/grantcodes/ui/commit/33b99ed6e945a4cc6d6eca805d1e14ec423af2f9))
* **ui:** cap media width in the reset and render grantcodes-dialog under SSR ([f0392c0](https://github.com/grantcodes/ui/commit/f0392c0affb8f46c2d921dd43c1da5d3d953cbb9))
* **ui:** forward ARIA state from grantcodes-button host to its native control ([a3a02b2](https://github.com/grantcodes/ui/commit/a3a02b25c0b55784e626d823e093ddd8315fbb17))
* **ui:** forward ARIA state from grantcodes-button host to its native control ([73a44ce](https://github.com/grantcodes/ui/commit/73a44ceb00108ce5a4ae5778731d75016bc57b16))
* **ui:** improve CEM publishing and component tooling ([a182641](https://github.com/grantcodes/ui/commit/a1826418dd5be5e301d4bb4a8f63d16e59014d90))
* **ui:** let list items open links in new tabs and take focus ([a85bf3d](https://github.com/grantcodes/ui/commit/a85bf3df319a4a1fa5aea999cc0e93f759f6cf7e))
* **ui:** let list items open links in new tabs and take focus ([6e5ee31](https://github.com/grantcodes/ui/commit/6e5ee3150381dae33de2afc314ad6793711be41e))
* **ui:** page chrome shares content edges and nothing scrolls sideways on phones ([cc7dedd](https://github.com/grantcodes/ui/commit/cc7dedd240b7c061dcfb535000d4075ef26b79e9))
* **ui:** publish usable component manifests and verify browser interactions ([d02a2d7](https://github.com/grantcodes/ui/commit/d02a2d73b228bf26ac2dbbc4750174c6fb89653a))
* **ui:** restore native newsletter submission ([#195](https://github.com/grantcodes/ui/issues/195)) ([5f14383](https://github.com/grantcodes/ui/commit/5f14383b8bba80c6966a679588c1a9446a5d8673))
* **ui:** show avatar initials when the image fails to load ([9e844c0](https://github.com/grantcodes/ui/commit/9e844c04c0b2194fe09c9d98a612816ca523b848))
* **ui:** show avatar initials when the image fails to load ([4e295c2](https://github.com/grantcodes/ui/commit/4e295c20510d115e7be0b93f22a325c329585fbc))

## [4.0.0](https://github.com/grantcodes/ui/compare/astro-v3.0.0...astro-v4.0.0) (2026-12-16)


### ⚠ BREAKING CHANGES

* **ui:** grantcodes-pagination no longer reads `previous`/`next`. Write `<grantcodes-button slot="previous"><a href rel="prev">` and `<grantcodes-button slot="next"><a href rel="next">` children instead.

### Features

* **ui:** write pagination links as region-marked children ([0536938](https://github.com/grantcodes/ui/commit/053693887792c51646d0655697c76320b770ea60))

## [3.0.0](https://github.com/grantcodes/ui/compare/astro-v2.0.0...astro-v3.0.0) (2026-12-16)


### ⚠ BREAKING CHANGES

* **astro:** Hero and the section blocks, and their schemas, take
* **astro:** importing UI component classes as Astro components, and client:* directives on them, are no longer supported; write the tags and register them with a page script. The @grantcodes/astro/server, /client, /hydration-support and /elena-shim entries, the injected component prop typings and the lit peer dependency are removed.
* **astro:** Post markup no longer contains grantcodes-post-* elements or declarative shadow DOM; style it through the grantcodes-post classes.
* **astro:** these blocks and their schemas take heading instead of title and a center boolean instead of align; Newsletter's buttonLabel is now button.
* **ui:** dialog wraps your own <dialog> and drops dismissible (write a command="close" button); dropdown-item is gone (menu items are buttons and links in slot="menu"); popover content goes in a slot="panel" element; tooltip's label and description props become a slot="tooltip" element and kind="label|description". The DropdownItem React wrapper is removed.
* **astro:** the accordion block renders native details/summary (text content becomes a paragraph) and is no longer hydrated.
* **astro:** the cta block takes heading, text, actions and center instead of title, primaryAction, secondaryAction and align.
* **ui, astro:** `tone` is now `variant` on section blocks and Hero.
* **style-dictionary:** the todomap JS export `GRefTypographyFontFamilyQuicksand` is now `GRefTypographyFontFamilyAllo`, and todomap text renders in Allo.
* **astro:** the Cta block and `ctaBlock` schema no longer have `eyebrow`, and Cta defaults to start alignment instead of centre.
* **ui:** Sidebar drops `collapsed`, `collapsible`, `position`, `width`, the built-in toggle buttons, desktop collapsing and the `toggle` event. Only the `header`, `content` and `footer` slots render, so unslotted children must move to `slot="content"`. Width and breakpoint are configured with `--sidebar-width` and `--sidebar-breakpoint` instead of attributes.

### Features

* **astro:** add a background shape option to the hero block ([c65674d](https://github.com/grantcodes/ui/commit/c65674d45634c523abb969bf2873503068973da7))
* **astro:** add mf2 Post renderers at @grantcodes/astro/post ([8f144bf](https://github.com/grantcodes/ui/commit/8f144bf2b525f4beb41fad68efd8f5cf26de0270))
* **astro:** block align and tone props, hero image in the media slot ([eaecfe7](https://github.com/grantcodes/ui/commit/eaecfe7010cc8924b05cdf8c9d38b762f6685d68))
* **astro:** drop the Lit renderer, hydration support and generated typings ([5a02032](https://github.com/grantcodes/ui/commit/5a020326558c0a77b5367c35981507563c705f9f))
* **astro:** EntryHeader renders its default slot as the header meta line ([73162c1](https://github.com/grantcodes/ui/commit/73162c16dfedc259c8af9b1ee03f416bd1872014))
* **astro:** export the block schemas on their own as @grantcodes/astro/schemas ([b5e1620](https://github.com/grantcodes/ui/commit/b5e162062586c9de40e056128a6745c0536e7048))
* **astro:** load component scripts automatically with the ui() autoloader ([c5729ee](https://github.com/grantcodes/ui/commit/c5729eea2fe18fbd587721202f2593495e0befad))
* **astro:** load light-DOM component styles on every page ([b0fba2a](https://github.com/grantcodes/ui/commit/b0fba2aa049fdf505408fef2002e2dab69a2a5fb))
* **astro:** preview block pages in Sveltia CMS ([0fe420a](https://github.com/grantcodes/ui/commit/0fe420aaaaacf76d4ce2e266796b10e0210740f5))
* **astro:** server-render Elena blocks with @elenajs/ssr ([a15e43d](https://github.com/grantcodes/ui/commit/a15e43d67b8fc5083f00a85e29053815b915d76d))
* **astro:** server-render the section blocks through Elena SSR ([981a40c](https://github.com/grantcodes/ui/commit/981a40cd0c8fc333750ebc9d3fba172dad42c443))
* **astro:** write the light-DOM container, accordion and nav links as plain tags ([fff273a](https://github.com/grantcodes/ui/commit/fff273ab71c3232b6547b1f96e29c1cacb7bcf28))
* **astro:** write the media-text block as composite markup ([e4ed9a6](https://github.com/grantcodes/ui/commit/e4ed9a61d56901733f2f0a857cdb24cd589fcab2))
* **astro:** write the post renderer as plain markup in grantcodes-post ([5e00339](https://github.com/grantcodes/ui/commit/5e00339a0f3ca593b1a80812e5eda57f4adc0159))
* **astro:** write the section blocks as markup and take align ([3d90c71](https://github.com/grantcodes/ui/commit/3d90c71ce3682d7f866d860f5978ee73580b35fe))
* autoload component scripts in Astro ([649c20b](https://github.com/grantcodes/ui/commit/649c20bbc347f921afd9684d17349d86688df3cc))
* EntryHeader meta line; fix empty content and header author u-url ([a5aa635](https://github.com/grantcodes/ui/commit/a5aa635488ac69a105083fc24dd385fad91501dd))
* mf2 post components and renderers ([1785c21](https://github.com/grantcodes/ui/commit/1785c219ba02e853e91c0831bb22161efe3060f3))
* **skills:** add installable design-system consumer skill ([5308028](https://github.com/grantcodes/ui/commit/5308028e767917fc3f37a3561c87ad221e012481))
* **skills:** add installable design-system consumer skill ([927013b](https://github.com/grantcodes/ui/commit/927013baf6f6f284fe274e5aafd5e6859efa1c7e))
* **style-dictionary:** todomap Allo at roundness 65, body 500 and headings 800 ([d57c699](https://github.com/grantcodes/ui/commit/d57c6995e08e0cad51ee14e90e57e997d67eb982))
* **style-dictionary:** todomap uses Allo at roundness 75 ([f2c976a](https://github.com/grantcodes/ui/commit/f2c976a30eea4d61bf0687de012696a1f3fcd756))
* **ui, astro:** rename the section and hero `tone` option to `variant` ([9c21d11](https://github.com/grantcodes/ui/commit/9c21d11fa638f40749677407ae57094023397c68))
* **ui, style-dictionary:** hr divider, generated Blob and animatable topography ([11ef9ce](https://github.com/grantcodes/ui/commit/11ef9cefb3061451c4f8275d6548a11a7d76e634))
* **ui:** add an anchored popover ([#193](https://github.com/grantcodes/ui/issues/193)) ([099f435](https://github.com/grantcodes/ui/commit/099f435c5927bd393c2f8ffa3bd549b9e45c072c))
* **ui:** add chat components and @grantcodes/ui/chat ([c79386f](https://github.com/grantcodes/ui/commit/c79386f4c61aa95a0ec0e5e587a3bf0165eed233))
* **ui:** add chat components and @grantcodes/ui/chat ([7746af3](https://github.com/grantcodes/ui/commit/7746af3e6257acf6048e7c67f04922dddfeac1b3)), closes [#172](https://github.com/grantcodes/ui/issues/172)
* **ui:** add hideAuthor post option ([df7a40c](https://github.com/grantcodes/ui/commit/df7a40ce3a6c76f12a2cc107207fe28ed63dfddf))
* **ui:** add hideAuthor post option ([a4c2d4e](https://github.com/grantcodes/ui/commit/a4c2d4e677a9fd5c154193ad9b30c8840e3158b8))
* **ui:** add inherit colour to button ([1133073](https://github.com/grantcodes/ui/commit/1133073cea08beb768b3dd4af99001f91f4ca2cb))
* **ui:** add list component and base table, dl and kbd styles ([48a0231](https://github.com/grantcodes/ui/commit/48a0231d8afce82a2bf6c29197f924307158b640))
* **ui:** add list component and base table, dl and kbd styles ([5d0e210](https://github.com/grantcodes/ui/commit/5d0e210686e6059bc1dc71e81fa029460ea09357))
* **ui:** animate overlay enter and exit ([f1025a4](https://github.com/grantcodes/ui/commit/f1025a4335741b09765634978499c744289d9c4b))
* **ui:** badge size option ([c9a0679](https://github.com/grantcodes/ui/commit/c9a067956537ff2a471b0b9d08ec5f26cd283f52))
* **ui:** button implicit submission, dropdown trigger sync, block buttons ([68e482a](https://github.com/grantcodes/ui/commit/68e482a3b2a17843dd2754d530af7b7b7cbd18b1))
* **ui:** button implicit submission, dropdown trigger sync, block buttons ([8abaa90](https://github.com/grantcodes/ui/commit/8abaa90cf751b0a342dad061c2e207a84f5c9dea))
* **ui:** declare button size, color and variant as properties ([d48eb61](https://github.com/grantcodes/ui/commit/d48eb6113065c97726be47de55ce1fc7ddbc10ec))
* **ui:** dialog toggle event, inline size and fullscreen ([02bfff7](https://github.com/grantcodes/ui/commit/02bfff7f012cb32cf52142296db91a5370e6afd0))
* **ui:** dialog toggle event, inline size and fullscreen ([c9f65d8](https://github.com/grantcodes/ui/commit/c9f65d8da38e2e7d759300eb232e13878703c195))
* **ui:** divider, crop and shape signature components ([cd4fef3](https://github.com/grantcodes/ui/commit/cd4fef389090697b105fbf9d1197943be3e62930))
* **ui:** extend button group layouts and accessible grouping ([47204ae](https://github.com/grantcodes/ui/commit/47204aed45a4c8c88f7a3ebf16a98037986d6e99))
* **ui:** primary app bar colour and round buttons ([babc56c](https://github.com/grantcodes/ui/commit/babc56cb58ceff3cef40661680b49bce6ed1999f))
* **ui:** primary app bar, round buttons; fix dialog scroll and select arrow ([466ebbd](https://github.com/grantcodes/ui/commit/466ebbd95fc5544e03a19c6ca372e6352f06f4eb))
* **ui:** rebuild dialog, dropdown, popover and tooltip on native platform features ([83a9db2](https://github.com/grantcodes/ui/commit/83a9db278ad94088ca09ab43e00ae42e0452552a))
* **ui:** render grantcodes-map with MapLibre, add cooperative gestures and markers ([69ee837](https://github.com/grantcodes/ui/commit/69ee83753c2d04c76f14eeed76875960e7962e35))
* **ui:** render grantcodes-map with MapLibre, add cooperative gestures and markers ([1285290](https://github.com/grantcodes/ui/commit/128529035509f3e932e131c3327f0fb3a6ce091d))
* **ui:** replace Sidebar with a responsive drawer and add SidebarToggle ([#200](https://github.com/grantcodes/ui/issues/200)) ([0b8a3f0](https://github.com/grantcodes/ui/commit/0b8a3f0c1e2cb6cc7ec8d657b1225fdeeb6dd85c))
* **ui:** share animated menu toggle between app bar and sidebar ([#214](https://github.com/grantcodes/ui/issues/214)) ([9e900d7](https://github.com/grantcodes/ui/commit/9e900d7b964a355c5bb00282475e6e678940564b))
* **ui:** size icon buttons automatically from their content ([d900c6e](https://github.com/grantcodes/ui/commit/d900c6ebf09d5eb684f36e5a927b9d3fc5159930))
* **ui:** support target and rel on Button links ([7d0355e](https://github.com/grantcodes/ui/commit/7d0355e6c4f05895827d343d3f555baeb1ca76d5))
* **ui:** support target and rel on Button links ([e771b7c](https://github.com/grantcodes/ui/commit/e771b7cc256ef703d9050f1c5ebae4474f5f7c84))


### Bug Fixes

* **astro:** accept numeric font-weight tokens in theme definitions ([732c681](https://github.com/grantcodes/ui/commit/732c681c96e89beee8569b87dee695f7938850f9))
* **astro:** accept numeric font-weight tokens in theme definitions ([f709671](https://github.com/grantcodes/ui/commit/f7096714978ac2926c5506abceb23f1e249dddb1))
* **astro:** correct OG image rendering ([b39cb6b](https://github.com/grantcodes/ui/commit/b39cb6bc25340a7713091b30c29b1328544906c0))
* **astro:** forward gallery and hero block content ([3990307](https://github.com/grantcodes/ui/commit/39903073a1e9a36906de6ac6f03af7582da35d12))
* **astro:** hero block passes media and background children through ([831b9b0](https://github.com/grantcodes/ui/commit/831b9b01bd6998242fc39007ce1d8188f4626940))
* **astro:** include source files in published package ([7d8c507](https://github.com/grantcodes/ui/commit/7d8c507dceedd224ccd899051a817fe22c681f38))
* **astro:** keep h-entry on Post when a page with scoped styles renders it ([22838fd](https://github.com/grantcodes/ui/commit/22838fd9ea1ec7f2863c41a066f4d94a7836c437))
* **astro:** keep internal dependencies linked across releases ([0cd8cf8](https://github.com/grantcodes/ui/commit/0cd8cf8c405529df8cfe037fec27cf5b52b76ec4))
* **astro:** keep internal dependencies linked across releases ([416a924](https://github.com/grantcodes/ui/commit/416a924208da197a76630d4d8b03245fd7a725be))
* **astro:** keep the p-name of named responses and photo posts ([19bfc81](https://github.com/grantcodes/ui/commit/19bfc81f0f917dffd3ebf677f633e488a4fb5337))
* **astro:** load hydration support for server-rendered elements on non-island pages ([0300b63](https://github.com/grantcodes/ui/commit/0300b639abdf654186d4afd3e1c6543f23f49dce))
* **astro:** load hydration support for server-rendered elements on non-island pages ([8f671d4](https://github.com/grantcodes/ui/commit/8f671d45f1c53b71591ef8c45bef5dd863eacc88))
* **astro:** render cards and footers as plain tags with a Lit-safe server shim ([625ff94](https://github.com/grantcodes/ui/commit/625ff943b0a60a804f072b2ca3daaab0a5bc3486))
* **astro:** render the countdown block as a plain tag and server-render shape, split-bar and code-preview ([eca4266](https://github.com/grantcodes/ui/commit/eca42669daecc99f72104c5f8d1a14e265988ebc))
* **astro:** render the map block as a plain tag that holds its height ([5648d44](https://github.com/grantcodes/ui/commit/5648d44ca69c46ca487ab57652c734910f0bce33))
* **astro:** server-render avatar and post buttons through Elena SSR ([521634c](https://github.com/grantcodes/ui/commit/521634cbc4a8a2655f6897c02e48cb7ede22fbff))
* **astro:** show the Post footer in server-rendered HTML and keep face u-urls ([91e0b03](https://github.com/grantcodes/ui/commit/91e0b03983ffd9033e3d940547260c491a0b78ff))
* **astro:** stop server-rendering lowercase custom-element tags ([5b581c9](https://github.com/grantcodes/ui/commit/5b581c954379ebd3b42adcc1a723e4263264774d))
* **astro:** stop server-rendering lowercase custom-element tags ([d90f84e](https://github.com/grantcodes/ui/commit/d90f84e0751272e9f465f0243fac57d770f75eee))
* **astro:** union shared prop types in global IntrinsicAttributes ([49ccc40](https://github.com/grantcodes/ui/commit/49ccc40e410793f4f72c17a2016e1c2a665d195f))
* **astro:** union shared prop types in global IntrinsicAttributes ([469982e](https://github.com/grantcodes/ui/commit/469982e06dfb0662311922aec91591ffff89f1f5)), closes [#231](https://github.com/grantcodes/ui/issues/231)
* **astro:** write buttons as native controls inside grantcodes-button ([247af98](https://github.com/grantcodes/ui/commit/247af980d467d1d1147749e715fb1cf633f11ee5))
* **astro:** write gallery and post media as light-DOM galleries ([8e4dd1b](https://github.com/grantcodes/ui/commit/8e4dd1bf0d2c3516e51210c3c1cefc59439dc5b2))
* keep p-name on named responses and photo posts ([a26a5c2](https://github.com/grantcodes/ui/commit/a26a5c2bea9f38960272ec675b59ff445bd85055))
* post renderer footer without hydration, face u-urls, post-type discovery ([33b99ed](https://github.com/grantcodes/ui/commit/33b99ed6e945a4cc6d6eca805d1e14ec423af2f9))
* **ui:** cap media width in the reset and render grantcodes-dialog under SSR ([f0392c0](https://github.com/grantcodes/ui/commit/f0392c0affb8f46c2d921dd43c1da5d3d953cbb9))
* **ui:** forward ARIA state from grantcodes-button host to its native control ([a3a02b2](https://github.com/grantcodes/ui/commit/a3a02b25c0b55784e626d823e093ddd8315fbb17))
* **ui:** forward ARIA state from grantcodes-button host to its native control ([73a44ce](https://github.com/grantcodes/ui/commit/73a44ceb00108ce5a4ae5778731d75016bc57b16))
* **ui:** improve CEM publishing and component tooling ([a182641](https://github.com/grantcodes/ui/commit/a1826418dd5be5e301d4bb4a8f63d16e59014d90))
* **ui:** let list items open links in new tabs and take focus ([a85bf3d](https://github.com/grantcodes/ui/commit/a85bf3df319a4a1fa5aea999cc0e93f759f6cf7e))
* **ui:** let list items open links in new tabs and take focus ([6e5ee31](https://github.com/grantcodes/ui/commit/6e5ee3150381dae33de2afc314ad6793711be41e))
* **ui:** page chrome shares content edges and nothing scrolls sideways on phones ([cc7dedd](https://github.com/grantcodes/ui/commit/cc7dedd240b7c061dcfb535000d4075ef26b79e9))
* **ui:** publish usable component manifests and verify browser interactions ([d02a2d7](https://github.com/grantcodes/ui/commit/d02a2d73b228bf26ac2dbbc4750174c6fb89653a))
* **ui:** restore native newsletter submission ([#195](https://github.com/grantcodes/ui/issues/195)) ([5f14383](https://github.com/grantcodes/ui/commit/5f14383b8bba80c6966a679588c1a9446a5d8673))
* **ui:** show avatar initials when the image fails to load ([9e844c0](https://github.com/grantcodes/ui/commit/9e844c04c0b2194fe09c9d98a612816ca523b848))
* **ui:** show avatar initials when the image fails to load ([4e295c2](https://github.com/grantcodes/ui/commit/4e295c20510d115e7be0b93f22a325c329585fbc))

## [2.0.0](https://github.com/grantcodes/ui/compare/astro-v1.13.0...astro-v2.0.0) (2026-12-15)


### ⚠ BREAKING CHANGES

* **astro:** Hero and the section blocks, and their schemas, take
* **astro:** importing UI component classes as Astro components, and client:* directives on them, are no longer supported; write the tags and register them with a page script. The @grantcodes/astro/server, /client, /hydration-support and /elena-shim entries, the injected component prop typings and the lit peer dependency are removed.
* **astro:** Post markup no longer contains grantcodes-post-* elements or declarative shadow DOM; style it through the grantcodes-post classes.
* **astro:** these blocks and their schemas take heading instead of title and a center boolean instead of align; Newsletter's buttonLabel is now button.
* **ui:** dialog wraps your own <dialog> and drops dismissible (write a command="close" button); dropdown-item is gone (menu items are buttons and links in slot="menu"); popover content goes in a slot="panel" element; tooltip's label and description props become a slot="tooltip" element and kind="label|description". The DropdownItem React wrapper is removed.
* **astro:** the accordion block renders native details/summary (text content becomes a paragraph) and is no longer hydrated.
* **astro:** the cta block takes heading, text, actions and center instead of title, primaryAction, secondaryAction and align.
* **ui, astro:** `tone` is now `variant` on section blocks and Hero.
* **style-dictionary:** the todomap JS export `GRefTypographyFontFamilyQuicksand` is now `GRefTypographyFontFamilyAllo`, and todomap text renders in Allo.
* **astro:** the Cta block and `ctaBlock` schema no longer have `eyebrow`, and Cta defaults to start alignment instead of centre.

### Features

* **astro:** add a background shape option to the hero block ([c65674d](https://github.com/grantcodes/ui/commit/c65674d45634c523abb969bf2873503068973da7))
* **astro:** block align and tone props, hero image in the media slot ([eaecfe7](https://github.com/grantcodes/ui/commit/eaecfe7010cc8924b05cdf8c9d38b762f6685d68))
* **astro:** drop the Lit renderer, hydration support and generated typings ([5a02032](https://github.com/grantcodes/ui/commit/5a020326558c0a77b5367c35981507563c705f9f))
* **astro:** export the block schemas on their own as @grantcodes/astro/schemas ([b5e1620](https://github.com/grantcodes/ui/commit/b5e162062586c9de40e056128a6745c0536e7048))
* **astro:** load component scripts automatically with the ui() autoloader ([c5729ee](https://github.com/grantcodes/ui/commit/c5729eea2fe18fbd587721202f2593495e0befad))
* **astro:** load light-DOM component styles on every page ([b0fba2a](https://github.com/grantcodes/ui/commit/b0fba2aa049fdf505408fef2002e2dab69a2a5fb))
* **astro:** preview block pages in Sveltia CMS ([0fe420a](https://github.com/grantcodes/ui/commit/0fe420aaaaacf76d4ce2e266796b10e0210740f5))
* **astro:** server-render Elena blocks with @elenajs/ssr ([a15e43d](https://github.com/grantcodes/ui/commit/a15e43d67b8fc5083f00a85e29053815b915d76d))
* **astro:** server-render the section blocks through Elena SSR ([981a40c](https://github.com/grantcodes/ui/commit/981a40cd0c8fc333750ebc9d3fba172dad42c443))
* **astro:** write the light-DOM container, accordion and nav links as plain tags ([fff273a](https://github.com/grantcodes/ui/commit/fff273ab71c3232b6547b1f96e29c1cacb7bcf28))
* **astro:** write the media-text block as composite markup ([e4ed9a6](https://github.com/grantcodes/ui/commit/e4ed9a61d56901733f2f0a857cdb24cd589fcab2))
* **astro:** write the post renderer as plain markup in grantcodes-post ([5e00339](https://github.com/grantcodes/ui/commit/5e00339a0f3ca593b1a80812e5eda57f4adc0159))
* **astro:** write the section blocks as markup and take align ([3d90c71](https://github.com/grantcodes/ui/commit/3d90c71ce3682d7f866d860f5978ee73580b35fe))
* autoload component scripts in Astro ([649c20b](https://github.com/grantcodes/ui/commit/649c20bbc347f921afd9684d17349d86688df3cc))
* **style-dictionary:** todomap Allo at roundness 65, body 500 and headings 800 ([d57c699](https://github.com/grantcodes/ui/commit/d57c6995e08e0cad51ee14e90e57e997d67eb982))
* **style-dictionary:** todomap uses Allo at roundness 75 ([f2c976a](https://github.com/grantcodes/ui/commit/f2c976a30eea4d61bf0687de012696a1f3fcd756))
* **ui, astro:** rename the section and hero `tone` option to `variant` ([9c21d11](https://github.com/grantcodes/ui/commit/9c21d11fa638f40749677407ae57094023397c68))
* **ui, style-dictionary:** hr divider, generated Blob and animatable topography ([11ef9ce](https://github.com/grantcodes/ui/commit/11ef9cefb3061451c4f8275d6548a11a7d76e634))
* **ui:** divider, crop and shape signature components ([cd4fef3](https://github.com/grantcodes/ui/commit/cd4fef389090697b105fbf9d1197943be3e62930))
* **ui:** rebuild dialog, dropdown, popover and tooltip on native platform features ([83a9db2](https://github.com/grantcodes/ui/commit/83a9db278ad94088ca09ab43e00ae42e0452552a))


### Bug Fixes

* **astro:** accept numeric font-weight tokens in theme definitions ([732c681](https://github.com/grantcodes/ui/commit/732c681c96e89beee8569b87dee695f7938850f9))
* **astro:** accept numeric font-weight tokens in theme definitions ([f709671](https://github.com/grantcodes/ui/commit/f7096714978ac2926c5506abceb23f1e249dddb1))
* **astro:** hero block passes media and background children through ([831b9b0](https://github.com/grantcodes/ui/commit/831b9b01bd6998242fc39007ce1d8188f4626940))
* **astro:** keep h-entry on Post when a page with scoped styles renders it ([22838fd](https://github.com/grantcodes/ui/commit/22838fd9ea1ec7f2863c41a066f4d94a7836c437))
* **astro:** render cards and footers as plain tags with a Lit-safe server shim ([625ff94](https://github.com/grantcodes/ui/commit/625ff943b0a60a804f072b2ca3daaab0a5bc3486))
* **astro:** render the countdown block as a plain tag and server-render shape, split-bar and code-preview ([eca4266](https://github.com/grantcodes/ui/commit/eca42669daecc99f72104c5f8d1a14e265988ebc))
* **astro:** render the map block as a plain tag that holds its height ([5648d44](https://github.com/grantcodes/ui/commit/5648d44ca69c46ca487ab57652c734910f0bce33))
* **astro:** server-render avatar and post buttons through Elena SSR ([521634c](https://github.com/grantcodes/ui/commit/521634cbc4a8a2655f6897c02e48cb7ede22fbff))
* **astro:** write buttons as native controls inside grantcodes-button ([247af98](https://github.com/grantcodes/ui/commit/247af980d467d1d1147749e715fb1cf633f11ee5))
* **astro:** write gallery and post media as light-DOM galleries ([8e4dd1b](https://github.com/grantcodes/ui/commit/8e4dd1bf0d2c3516e51210c3c1cefc59439dc5b2))
* **ui:** page chrome shares content edges and nothing scrolls sideways on phones ([cc7dedd](https://github.com/grantcodes/ui/commit/cc7dedd240b7c061dcfb535000d4075ef26b79e9))

## [1.13.0](https://github.com/grantcodes/ui/compare/astro-v1.12.0...astro-v1.13.0) (2026-12-11)


### Features

* **ui:** support target and rel on Button links ([7d0355e](https://github.com/grantcodes/ui/commit/7d0355e6c4f05895827d343d3f555baeb1ca76d5))
* **ui:** support target and rel on Button links ([e771b7c](https://github.com/grantcodes/ui/commit/e771b7cc256ef703d9050f1c5ebae4474f5f7c84))

## [1.12.0](https://github.com/grantcodes/ui/compare/astro-v1.11.0...astro-v1.12.0) (2026-12-09)


### Features

* **ui:** badge size option ([c9a0679](https://github.com/grantcodes/ui/commit/c9a067956537ff2a471b0b9d08ec5f26cd283f52))

## [1.11.0](https://github.com/grantcodes/ui/compare/astro-v1.10.0...astro-v1.11.0) (2026-12-09)


### Features

* **ui:** primary app bar colour and round buttons ([babc56c](https://github.com/grantcodes/ui/commit/babc56cb58ceff3cef40661680b49bce6ed1999f))
* **ui:** primary app bar, round buttons; fix dialog scroll and select arrow ([466ebbd](https://github.com/grantcodes/ui/commit/466ebbd95fc5544e03a19c6ca372e6352f06f4eb))

## [1.10.0](https://github.com/grantcodes/ui/compare/astro-v1.9.0...astro-v1.10.0) (2026-12-09)


### Features

* **ui:** button implicit submission, dropdown trigger sync, block buttons ([68e482a](https://github.com/grantcodes/ui/commit/68e482a3b2a17843dd2754d530af7b7b7cbd18b1))
* **ui:** button implicit submission, dropdown trigger sync, block buttons ([8abaa90](https://github.com/grantcodes/ui/commit/8abaa90cf751b0a342dad061c2e207a84f5c9dea))

## [1.9.0](https://github.com/grantcodes/ui/compare/astro-v1.8.0...astro-v1.9.0) (2026-12-06)


### Features

* **ui:** render grantcodes-map with MapLibre, add cooperative gestures and markers ([69ee837](https://github.com/grantcodes/ui/commit/69ee83753c2d04c76f14eeed76875960e7962e35))
* **ui:** render grantcodes-map with MapLibre, add cooperative gestures and markers ([1285290](https://github.com/grantcodes/ui/commit/128529035509f3e932e131c3327f0fb3a6ce091d))

## [1.8.0](https://github.com/grantcodes/ui/compare/astro-v1.7.1...astro-v1.8.0) (2026-12-01)


### Features

* **ui:** add chat components and @grantcodes/ui/chat ([c79386f](https://github.com/grantcodes/ui/commit/c79386f4c61aa95a0ec0e5e587a3bf0165eed233))
* **ui:** add chat components and @grantcodes/ui/chat ([7746af3](https://github.com/grantcodes/ui/commit/7746af3e6257acf6048e7c67f04922dddfeac1b3)), closes [#172](https://github.com/grantcodes/ui/issues/172)

## [1.7.1](https://github.com/grantcodes/ui/compare/astro-v1.7.0...astro-v1.7.1) (2026-11-30)


### Bug Fixes

* **ui:** let list items open links in new tabs and take focus ([a85bf3d](https://github.com/grantcodes/ui/commit/a85bf3df319a4a1fa5aea999cc0e93f759f6cf7e))
* **ui:** let list items open links in new tabs and take focus ([6e5ee31](https://github.com/grantcodes/ui/commit/6e5ee3150381dae33de2afc314ad6793711be41e))

## [1.7.0](https://github.com/grantcodes/ui/compare/astro-v1.6.1...astro-v1.7.0) (2026-11-30)


### Features

* **ui:** add list component and base table, dl and kbd styles ([48a0231](https://github.com/grantcodes/ui/commit/48a0231d8afce82a2bf6c29197f924307158b640))
* **ui:** add list component and base table, dl and kbd styles ([5d0e210](https://github.com/grantcodes/ui/commit/5d0e210686e6059bc1dc71e81fa029460ea09357))

## [1.6.1](https://github.com/grantcodes/ui/compare/astro-v1.6.0...astro-v1.6.1) (2026-11-30)


### Bug Fixes

* **astro:** load hydration support for server-rendered elements on non-island pages ([0300b63](https://github.com/grantcodes/ui/commit/0300b639abdf654186d4afd3e1c6543f23f49dce))
* **astro:** load hydration support for server-rendered elements on non-island pages ([8f671d4](https://github.com/grantcodes/ui/commit/8f671d45f1c53b71591ef8c45bef5dd863eacc88))

## [1.6.0](https://github.com/grantcodes/ui/compare/astro-v1.5.0...astro-v1.6.0) (2026-11-29)


### Features

* **astro:** EntryHeader renders its default slot as the header meta line ([73162c1](https://github.com/grantcodes/ui/commit/73162c16dfedc259c8af9b1ee03f416bd1872014))
* EntryHeader meta line; fix empty content and header author u-url ([a5aa635](https://github.com/grantcodes/ui/commit/a5aa635488ac69a105083fc24dd385fad91501dd))

## [1.5.0](https://github.com/grantcodes/ui/compare/astro-v1.4.2...astro-v1.5.0) (2026-11-28)


### Features

* **ui:** add hideAuthor post option ([df7a40c](https://github.com/grantcodes/ui/commit/df7a40ce3a6c76f12a2cc107207fe28ed63dfddf))
* **ui:** add hideAuthor post option ([a4c2d4e](https://github.com/grantcodes/ui/commit/a4c2d4e677a9fd5c154193ad9b30c8840e3158b8))

## [1.4.2](https://github.com/grantcodes/ui/compare/astro-v1.4.1...astro-v1.4.2) (2026-11-27)


### Bug Fixes

* **astro:** keep the p-name of named responses and photo posts ([19bfc81](https://github.com/grantcodes/ui/commit/19bfc81f0f917dffd3ebf677f633e488a4fb5337))
* keep p-name on named responses and photo posts ([a26a5c2](https://github.com/grantcodes/ui/commit/a26a5c2bea9f38960272ec675b59ff445bd85055))

## [1.4.1](https://github.com/grantcodes/ui/compare/astro-v1.4.0...astro-v1.4.1) (2026-11-27)


### Bug Fixes

* **astro:** show the Post footer in server-rendered HTML and keep face u-urls ([91e0b03](https://github.com/grantcodes/ui/commit/91e0b03983ffd9033e3d940547260c491a0b78ff))
* post renderer footer without hydration, face u-urls, post-type discovery ([33b99ed](https://github.com/grantcodes/ui/commit/33b99ed6e945a4cc6d6eca805d1e14ec423af2f9))

## [1.4.0](https://github.com/grantcodes/ui/compare/astro-v1.3.4...astro-v1.4.0) (2026-11-27)


### Features

* **astro:** add mf2 Post renderers at @grantcodes/astro/post ([8f144bf](https://github.com/grantcodes/ui/commit/8f144bf2b525f4beb41fad68efd8f5cf26de0270))
* mf2 post components and renderers ([1785c21](https://github.com/grantcodes/ui/commit/1785c219ba02e853e91c0831bb22161efe3060f3))


### Bug Fixes

* **ui:** forward ARIA state from grantcodes-button host to its native control ([a3a02b2](https://github.com/grantcodes/ui/commit/a3a02b25c0b55784e626d823e093ddd8315fbb17))
* **ui:** forward ARIA state from grantcodes-button host to its native control ([73a44ce](https://github.com/grantcodes/ui/commit/73a44ceb00108ce5a4ae5778731d75016bc57b16))

## [1.3.4](https://github.com/grantcodes/ui/compare/astro-v1.3.3...astro-v1.3.4) (2026-11-19)


### Bug Fixes

* **ui:** show avatar initials when the image fails to load ([9e844c0](https://github.com/grantcodes/ui/commit/9e844c04c0b2194fe09c9d98a612816ca523b848))
* **ui:** show avatar initials when the image fails to load ([4e295c2](https://github.com/grantcodes/ui/commit/4e295c20510d115e7be0b93f22a325c329585fbc))

## [1.3.3](https://github.com/grantcodes/ui/compare/astro-v1.3.2...astro-v1.3.3) (2026-11-18)


### Bug Fixes

* **ui:** cap media width in the reset and render grantcodes-dialog under SSR ([f0392c0](https://github.com/grantcodes/ui/commit/f0392c0affb8f46c2d921dd43c1da5d3d953cbb9))

## [1.3.2](https://github.com/grantcodes/ui/compare/astro-v1.3.1...astro-v1.3.2) (2026-11-17)


### Bug Fixes

* **astro:** union shared prop types in global IntrinsicAttributes ([49ccc40](https://github.com/grantcodes/ui/commit/49ccc40e410793f4f72c17a2016e1c2a665d195f))
* **astro:** union shared prop types in global IntrinsicAttributes ([469982e](https://github.com/grantcodes/ui/commit/469982e06dfb0662311922aec91591ffff89f1f5)), closes [#231](https://github.com/grantcodes/ui/issues/231)

## [1.3.1](https://github.com/grantcodes/ui/compare/astro-v1.3.0...astro-v1.3.1) (2026-11-16)


### Bug Fixes

* **astro:** stop server-rendering lowercase custom-element tags ([5b581c9](https://github.com/grantcodes/ui/commit/5b581c954379ebd3b42adcc1a723e4263264774d))
* **astro:** stop server-rendering lowercase custom-element tags ([d90f84e](https://github.com/grantcodes/ui/commit/d90f84e0751272e9f465f0243fac57d770f75eee))

## [1.3.0](https://github.com/grantcodes/ui/compare/astro-v1.2.0...astro-v1.3.0) (2026-11-09)


### Features

* **ui:** add inherit colour to button ([1133073](https://github.com/grantcodes/ui/commit/1133073cea08beb768b3dd4af99001f91f4ca2cb))
* **ui:** animate overlay enter and exit ([f1025a4](https://github.com/grantcodes/ui/commit/f1025a4335741b09765634978499c744289d9c4b))

## [1.2.0](https://github.com/grantcodes/ui/compare/astro-v1.1.0...astro-v1.2.0) (2026-11-08)


### Features

* **ui:** dialog toggle event, inline size and fullscreen ([02bfff7](https://github.com/grantcodes/ui/commit/02bfff7f012cb32cf52142296db91a5370e6afd0))
* **ui:** dialog toggle event, inline size and fullscreen ([c9f65d8](https://github.com/grantcodes/ui/commit/c9f65d8da38e2e7d759300eb232e13878703c195))

## [1.1.0](https://github.com/grantcodes/ui/compare/astro-v1.0.1...astro-v1.1.0) (2026-10-27)


### Features

* **ui:** share animated menu toggle between app bar and sidebar ([#214](https://github.com/grantcodes/ui/issues/214)) ([9e900d7](https://github.com/grantcodes/ui/commit/9e900d7b964a355c5bb00282475e6e678940564b))


### Bug Fixes

* **ui:** improve CEM publishing and component tooling ([a182641](https://github.com/grantcodes/ui/commit/a1826418dd5be5e301d4bb4a8f63d16e59014d90))
* **ui:** publish usable component manifests and verify browser interactions ([d02a2d7](https://github.com/grantcodes/ui/commit/d02a2d73b228bf26ac2dbbc4750174c6fb89653a))

## [1.0.1](https://github.com/grantcodes/ui/compare/astro-v1.0.0...astro-v1.0.1) (2026-10-25)


### Bug Fixes

* **astro:** keep internal dependencies linked across releases ([0cd8cf8](https://github.com/grantcodes/ui/commit/0cd8cf8c405529df8cfe037fec27cf5b52b76ec4))
* **astro:** keep internal dependencies linked across releases ([416a924](https://github.com/grantcodes/ui/commit/416a924208da197a76630d4d8b03245fd7a725be))

## [1.0.0](https://github.com/grantcodes/ui/compare/astro-v0.3.0...astro-v1.0.0) (2026-10-25)


### ⚠ BREAKING CHANGES

* **ui:** Sidebar drops `collapsed`, `collapsible`, `position`, `width`, the built-in toggle buttons, desktop collapsing and the `toggle` event. Only the `header`, `content` and `footer` slots render, so unslotted children must move to `slot="content"`. Width and breakpoint are configured with `--sidebar-width` and `--sidebar-breakpoint` instead of attributes.

### Features

* **skills:** add installable design-system consumer skill ([5308028](https://github.com/grantcodes/ui/commit/5308028e767917fc3f37a3561c87ad221e012481))
* **skills:** add installable design-system consumer skill ([927013b](https://github.com/grantcodes/ui/commit/927013baf6f6f284fe274e5aafd5e6859efa1c7e))
* **ui:** declare button size, color and variant as properties ([d48eb61](https://github.com/grantcodes/ui/commit/d48eb6113065c97726be47de55ce1fc7ddbc10ec))
* **ui:** extend button group layouts and accessible grouping ([47204ae](https://github.com/grantcodes/ui/commit/47204aed45a4c8c88f7a3ebf16a98037986d6e99))
* **ui:** replace Sidebar with a responsive drawer and add SidebarToggle ([#200](https://github.com/grantcodes/ui/issues/200)) ([0b8a3f0](https://github.com/grantcodes/ui/commit/0b8a3f0c1e2cb6cc7ec8d657b1225fdeeb6dd85c))
* **ui:** size icon buttons automatically from their content ([d900c6e](https://github.com/grantcodes/ui/commit/d900c6ebf09d5eb684f36e5a927b9d3fc5159930))

## [0.3.0](https://github.com/grantcodes/ui/compare/astro-v0.2.10...astro-v0.3.0) (2026-10-21)


### Features

* **ui:** add an anchored popover ([#193](https://github.com/grantcodes/ui/issues/193)) ([099f435](https://github.com/grantcodes/ui/commit/099f435c5927bd393c2f8ffa3bd549b9e45c072c))


### Bug Fixes

* **astro:** forward gallery and hero block content ([3990307](https://github.com/grantcodes/ui/commit/39903073a1e9a36906de6ac6f03af7582da35d12))
* **ui:** restore native newsletter submission ([#195](https://github.com/grantcodes/ui/issues/195)) ([5f14383](https://github.com/grantcodes/ui/commit/5f14383b8bba80c6966a679588c1a9446a5d8673))

## [0.2.10](https://github.com/grantcodes/ui/compare/astro-v0.2.9...astro-v0.2.10) (2026-09-27)


### Bug Fixes

* **astro:** correct OG image rendering ([b39cb6b](https://github.com/grantcodes/ui/commit/b39cb6bc25340a7713091b30c29b1328544906c0))
* **astro:** include source files in published package ([7d8c507](https://github.com/grantcodes/ui/commit/7d8c507dceedd224ccd899051a817fe22c681f38))

## [0.2.9](https://github.com/grantcodes/ui/compare/astro-v0.2.8...astro-v0.2.9) (2026-07-22)


### Bug Fixes

* **astro:** normalize generated CEM member names ([4f054ce](https://github.com/grantcodes/ui/commit/4f054ce32b5aabf4b3f1eeb37b7f3f14171b834b))

## [0.2.8](https://github.com/grantcodes/ui/compare/astro-v0.2.7...astro-v0.2.8) (2026-07-22)


### Bug Fixes

* **astro:** support Lit SSR 4 render results ([66c0786](https://github.com/grantcodes/ui/commit/66c0786a48d358d4a631c30713e886ef6e091475))

## [0.2.7](https://github.com/grantcodes/ui/compare/astro-v0.2.6...astro-v0.2.7) (2026-06-18)


### Bug Fixes

* **astro:** generate CEM-based constructor typings ([ed0d074](https://github.com/grantcodes/ui/commit/ed0d074c7c24d717971d3a0c674f22ac3278f3a7))

## [0.2.6](https://github.com/grantcodes/ui/compare/astro-v0.2.5...astro-v0.2.6) (2026-06-09)


### Bug Fixes

* adjust app bar layer and clickable cards ([7ff8635](https://github.com/grantcodes/ui/commit/7ff8635e947dfe0621c5a44d5cbb0195817b6507))

## [0.2.5](https://github.com/grantcodes/ui/compare/astro-v0.2.4...astro-v0.2.5) (2026-06-07)


### Bug Fixes

* **astro:** tighten block card and prop handling ([5463c64](https://github.com/grantcodes/ui/commit/5463c6447c808ccc57de1bd0bb42a4f50496bfa3))

## [0.2.4](https://github.com/grantcodes/ui/compare/astro-v0.2.3...astro-v0.2.4) (2026-06-07)


### Bug Fixes

* align package metadata for trusted publishing ([5ae9181](https://github.com/grantcodes/ui/commit/5ae9181da289c6fdfae3a2aa23c88601256b003d))

## [0.2.3](https://github.com/grantcodes/ui/compare/astro-v0.2.2...astro-v0.2.3) (2026-06-07)


### Bug Fixes

* refresh package readmes ([8c4c1e5](https://github.com/grantcodes/ui/commit/8c4c1e5c795ed38321a9bb5fe5537e34926769ef))

## [0.2.2](https://github.com/grantcodes/ui/compare/astro-v0.2.1...astro-v0.2.2) (2026-05-30)


### Bug Fixes

* **astro:** update style-dictionary token imports ([86e7ccf](https://github.com/grantcodes/ui/commit/86e7ccfbbb31f7ace185d6d510907ea6bcf9074d))

## [0.2.1](https://github.com/grantcodes/ui/compare/astro-v0.2.0...astro-v0.2.1) (2026-05-14)


### Bug Fixes

* **og-images:** align Grantina web fonts and OG generation ([2b5e19f](https://github.com/grantcodes/ui/commit/2b5e19f1dd90156b8c6038095e7f2c7c0ee89696))

## [0.2.0](https://github.com/grantcodes/ui/compare/astro-v0.1.0...astro-v0.2.0) (2026-05-12)


### Features

* **36-01:** add style contract migration troubleshooting ([a6a0c31](https://github.com/grantcodes/ui/commit/a6a0c31734c64970960e864acd8c3f31191a3532))
* **36-01:** upgrade migration config guidance ([023a511](https://github.com/grantcodes/ui/commit/023a5114b7fec2e1e0d3634d4eea853149028cff))
* **36-02:** add README client directive matrix ([0b23ab7](https://github.com/grantcodes/ui/commit/0b23ab7baf95b864ff3310714e24c25ace0c5b5c))
* **36-02:** add README style decision tree ([3aa02b4](https://github.com/grantcodes/ui/commit/3aa02b457360c706e9937b235e6b167fd6c7c282))
* **37-01:** add SSR constructor diagnostics ([75b91b2](https://github.com/grantcodes/ui/commit/75b91b20b25b7ef5c814371fc116b7ab76064451))

## [0.1.0](https://github.com/grantcodes/ui/compare/astro-v0.0.1...astro-v0.1.0) (2026-05-08)


### Features

* **28-01:** create directory skeleton and placeholder source files ([8d6a839](https://github.com/grantcodes/ui/commit/8d6a8396da40a053f7720e8ff6889c745c509206))
* **28-01:** scaffold @grantcodes/astro package.json and tsconfig.json ([423602c](https://github.com/grantcodes/ui/commit/423602c4470effaad378eecc3eab683007d50cef))
* **29-01:** create Astro server entrypoint ([05f37c1](https://github.com/grantcodes/ui/commit/05f37c1d88df5cbe90c56e32b5bc722af5248d4c))
* **29-01:** implement isolated Lit SSR adapter ([0796c1f](https://github.com/grantcodes/ui/commit/0796c1f79daa4b042be9cc02325fa93c7a6cb429))
* **29-01:** implement server DOM shim ([56b3c8f](https://github.com/grantcodes/ui/commit/56b3c8f7665dbe9334e5d1f45381aa7e661e22c1))
* **29-02:** implement client-side shims and hydration entrypoint ([719adf6](https://github.com/grantcodes/ui/commit/719adf6a5cd0b7d2a4da1f5c0087330fddb83433))
* **29-02:** implement Vite config absorption and integration entrypoint ([b77fc49](https://github.com/grantcodes/ui/commit/b77fc49c66d4e2c00cf108fafd5d216f0df17417))
* **29-03:** add subpath exports to package.json ([70bc50e](https://github.com/grantcodes/ui/commit/70bc50e0d629526a3fba3fbe834c507e530a7d29))
* **29-03:** create blocks re-export module ([197f2eb](https://github.com/grantcodes/ui/commit/197f2eb1e2af274249d36b4e457c459e7fd2bec4))
* **30-04:** remove standalone astro-blocks, fold into integration ([d681a32](https://github.com/grantcodes/ui/commit/d681a322074b0e136166462098f7983a0618beb0))
* **33-01:** port OG image module with option resolver ([5c2e82c](https://github.com/grantcodes/ui/commit/5c2e82cb4de644073db06eab61b53e18af818e46))
* **33-01:** wire ogImages into unified ui integration hooks ([f49bc37](https://github.com/grantcodes/ui/commit/f49bc37db6076729f386bd8d57eeda8d3f7692d1))
* **34-01:** unify ui theme and bundled og defaults ([90f5f9f](https://github.com/grantcodes/ui/commit/90f5f9f8afff67269dae42c78165836ef0073413))


### Bug Fixes

* **30-02:** resolve server shim import path and TypeScript syntax ([272e3be](https://github.com/grantcodes/ui/commit/272e3bec61f893b98d09f53049766f798c9191de))
* **31-02:** align Astro docs and SSR behavior with modern browsers ([2f679f6](https://github.com/grantcodes/ui/commit/2f679f657fd65adb9594764585c3481531347107))

# [1.0.0-alpha.13](https://github.com/chrisEff/invoicetify/compare/v1.0.0-alpha.12...v1.0.0-alpha.13) (2026-12-30)

### Bug Fixes

* add a gap between the service period date fields ([3dfc31e](https://github.com/chrisEff/invoicetify/commit/3dfc31ee30f8e804eaf4c18580779b47eab2d04c))
* make text inputs more compact ([fd906d7](https://github.com/chrisEff/invoicetify/commit/fd906d781c6d83c5471977b214e82695209c5a6f))
* size the preview section to the PDF instead of the rows it spans ([ee1a46a](https://github.com/chrisEff/invoicetify/commit/ee1a46a42b9d7aade4d0f6cfbbb4e74b83cdf8cc))
* size the recipient and details sections to their content ([1836b78](https://github.com/chrisEff/invoicetify/commit/1836b78fae6fe4a129ee0e531eda9bbdb6d67801))

### Features

* localize demo recipients and line items ([59a7e0a](https://github.com/chrisEff/invoicetify/commit/59a7e0a46007f312d7ff88adcea509b794d9107a))
* show section titles in a notch of the section outline ([12e8852](https://github.com/chrisEff/invoicetify/commit/12e88520318f6b3a9cf8f98007a6daa04d04eeac))

# [1.0.0-alpha.12](https://github.com/chrisEff/invoicetify/compare/v1.0.0-alpha.11...v1.0.0-alpha.12) (2026-12-29)

### Bug Fixes

* **deps:** update vulnerable transitive dependencies ([3c163bb](https://github.com/chrisEff/invoicetify/commit/3c163bb763abb95048a8057497fc8564c533bc75))
* show JPEG letterhead images in the preview and PDF ([b3091b4](https://github.com/chrisEff/invoicetify/commit/b3091b4dfb4f51aa8d01e5f89d5c0900116a3e27))
* wait for the letterhead image copy before reloading it ([47c0c11](https://github.com/chrisEff/invoicetify/commit/47c0c11dfd6e696d7b08adcfd927b1b7f544225d))

### Features

* move line items up and down ([1335aba](https://github.com/chrisEff/invoicetify/commit/1335aba3ee3167edf0e37bdd8beefc4afb7502f5))
* show a live preview of the invoice ([e6bc1b9](https://github.com/chrisEff/invoicetify/commit/e6bc1b9e9bc190967361e64ba841e1b3dbfd0e50)), references [diegomura/react-pdf#2978](https://github.com/diegomura/react-pdf/issues/2978)

# [1.0.0-alpha.11](https://github.com/chrisEff/invoicetify/compare/v1.0.0-alpha.10...v1.0.0-alpha.11) (2026-12-28)

### Bug Fixes

* show "-" instead of "NaN" for line items without VAT ([f333f04](https://github.com/chrisEff/invoicetify/commit/f333f04896325a2bbba06d6b59747708b9845c65))

### Features

* show recipient, details and line items in one view ([01a1a27](https://github.com/chrisEff/invoicetify/commit/01a1a275a4afda591f4c4c02b8e74763aa378fa0))

# [1.0.0-alpha.10](https://github.com/chrisEff/invoicetify/compare/v1.0.0-alpha.9...v1.0.0-alpha.10) (2026-12-27)

### Bug Fixes

* update webpack to 5.114.4 to fix blank window in packaged app ([0123758](https://github.com/chrisEff/invoicetify/commit/01237582a1b1288a1ab597abf9666f899ba1622d))

# [1.0.0-alpha.9](https://github.com/chrisEff/invoicetify/compare/v1.0.0-alpha.8...v1.0.0-alpha.9) (2026-12-27)

### Bug Fixes

* don't print "Invalid Date" when no date is set ([6b4660c](https://github.com/chrisEff/invoicetify/commit/6b4660cfe9ded5e05f62fb5cf402432274d1cbbc))
* translate the VAT line on the invoice ([35c40be](https://github.com/chrisEff/invoicetify/commit/35c40bef9590a01837d45b524d3509648e7b8166))

# [1.0.0-alpha.8](https://github.com/chrisEff/invoicetify/compare/v1.0.0-alpha.7...v1.0.0-alpha.8) (2026-12-26)

### Bug Fixes

* round line amounts to cents so totals add up ([0a229b1](https://github.com/chrisEff/invoicetify/commit/0a229b1c9aa474487c897d18d7e08feeea2fcfdb))

# [1.0.0-alpha.7](https://github.com/chrisEff/invoicetify/compare/v1.0.0-alpha.6...v1.0.0-alpha.7) (2026-12-19)

### Bug Fixes

* restore sandboxed preload on Electron 45 ([8e14f6e](https://github.com/chrisEff/invoicetify/commit/8e14f6e56ce4f18b4480d297d2bc9d21ca85e9e7))

# [1.0.0-alpha.6](https://github.com/chrisEff/invoicetify/compare/v1.0.0-alpha.5...v1.0.0-alpha.6) (2026-01-23)


### Features

* add separate autofill buttons for each tab ([94c2787](https://github.com/chrisEff/invoicetify/commit/94c2787221d86184f234248d9b86ef6fcc572a18))

# [1.0.0-alpha.5](https://github.com/chrisEff/invoicetify/compare/v1.0.0-alpha.4...v1.0.0-alpha.5) (2025-11-17)


### Bug Fixes

* don't show service period in delivery notes ([3bf7460](https://github.com/chrisEff/invoicetify/commit/3bf7460711dcfc5a3b2c440fd55c019eb6b2b882))
* fix faulty tax calculation ([2af4c47](https://github.com/chrisEff/invoicetify/commit/2af4c478cef05ec95238245f435657b13ff1cc1f))

# [1.0.0-alpha.4](https://github.com/chrisEff/invoicetify/compare/v1.0.0-alpha.3...v1.0.0-alpha.4) (2025-10-29)


### Features

* add order number ([eb284fb](https://github.com/chrisEff/invoicetify/commit/eb284fb52ae3fedf9287f0c23c367fed8247f4cb))

# [1.0.0-alpha.3](https://github.com/chrisEff/invoicetify/compare/v1.0.0-alpha.2...v1.0.0-alpha.3) (2025-10-07)


### Bug Fixes

* adjust column widths in output to avoid overlapping ([772b99f](https://github.com/chrisEff/invoicetify/commit/772b99ffed976136d3c560c3bb03e1040cd910f4))
* avoid extraneous space before company name ([d348986](https://github.com/chrisEff/invoicetify/commit/d348986b2f2e8f11d41d0944c45a601459ad226f))
* make sure to display total with only 2 decimal digits ([13bbcef](https://github.com/chrisEff/invoicetify/commit/13bbcef1318ba234a380e8e9f1bf26bafffb3715))


### Features

* add basic VAT support ([9411b3c](https://github.com/chrisEff/invoicetify/commit/9411b3c5f4df472bbf553b4ba251b980b0a98dd7))
* add invoice number to filename when exporting PDF ([5c9e9e3](https://github.com/chrisEff/invoicetify/commit/5c9e9e3f5f230021edbeda5ff76d007510805128))
* allow switching document type from "invoice" to "deliveryNote" ([11b41aa](https://github.com/chrisEff/invoicetify/commit/11b41aa0138effcb81700552b18c7ec20b56374f))
* better demo data ([b6453ac](https://github.com/chrisEff/invoicetify/commit/b6453acf183a7137e3d12ff6ddb8d70b77de1169))
* better demo data ([266631b](https://github.com/chrisEff/invoicetify/commit/266631b330c98c4f04ea116671d22e62a40d5859))
* save invoice data in localstorage so it doesn't get lost on reloads/restarts ([482a83f](https://github.com/chrisEff/invoicetify/commit/482a83f8fcf906b6284818b35659c607aca0dcda))

# [1.0.0-alpha.2](https://github.com/chrisEff/invoicetify/compare/v1.0.0-alpha.1...v1.0.0-alpha.2) (2025-02-18)


### Bug Fixes

* add workaround for crash when removing item from array ([29b7797](https://github.com/chrisEff/invoicetify/commit/29b7797fb5b40edd455ff07b54af01a7b2ba1f0c))
* format dates correctly ([16a8149](https://github.com/chrisEff/invoicetify/commit/16a8149726898360282897507726a8602a4bac31))
* parse padding as float, not int ([249a62c](https://github.com/chrisEff/invoicetify/commit/249a62c3f53329b779695a8575fd8cb416710ab8))


### Features

* add contact details ([9e09b29](https://github.com/chrisEff/invoicetify/commit/9e09b293dc203ae2d77ec45dc930000c26818135))
* add dark mode support ([209d515](https://github.com/chrisEff/invoicetify/commit/209d5159549c3462c4e165592e148a63a2433640))
* add header images ([edc4b8b](https://github.com/chrisEff/invoicetify/commit/edc4b8bc9f29c42db252ea8874ecfe3b58833145))
* add hidden trigger for dev mode + remember in store ([769cf0e](https://github.com/chrisEff/invoicetify/commit/769cf0e906e709c61c84e7664cdf4f2ca4978f64))
* make font family configurable ([68eec50](https://github.com/chrisEff/invoicetify/commit/68eec5024f5228a53201a4bcdde9c7db9a8ff37b))
* make footer sections movable ([1ca3b33](https://github.com/chrisEff/invoicetify/commit/1ca3b3316a25f9c622f95d7d4f2d8c1c36b13763))
* make page margins configurable ([32ee2ee](https://github.com/chrisEff/invoicetify/commit/32ee2ee7afebef42b79adf6d01fc6e07694630bf))
* split settings into three separate tabs ([73a7410](https://github.com/chrisEff/invoicetify/commit/73a7410d36d661ef164253717e05fb4d2ce9f636))

# 1.0.0-alpha.1 (2025-01-22)


### Features

* first draft ([c40135c](https://github.com/chrisEff/invoicetify/commit/c40135c951a114f2aacc7601fd4e0c7e54aecbc8))
* first draft of settings dialog ([266139c](https://github.com/chrisEff/invoicetify/commit/266139c3159b7300be06ebaacb51e2ae1dd5ec63))
* implement first draft of PDF output ([47fc2fe](https://github.com/chrisEff/invoicetify/commit/47fc2fe9521a43a49b07ac814444eb82b58a1e40))
* implement service period ([4b84201](https://github.com/chrisEff/invoicetify/commit/4b84201fcf44af598a707d3ba8f4926ef0b70651))
* introduce TranslationsContext to ensure that language is instantly updated when switched in settings ([702235f](https://github.com/chrisEff/invoicetify/commit/702235f6d15f1c3a0f82021e98a02e56616b6229))
* make settings dialog look a little nicer ([086089d](https://github.com/chrisEff/invoicetify/commit/086089d478ecc6070457fecd9b0c45282ca580bf))
* make static invoice content (like sender address, introductory + closing text, etc.) configurable in settings ([a0d0bfe](https://github.com/chrisEff/invoicetify/commit/a0d0bfec679375bcc66cb334048c84d45babce35))
* rebuild UI with Material UI ([2a8350e](https://github.com/chrisEff/invoicetify/commit/2a8350e281a3296be8e92cc8887d399739ae3f95))
* save window size + position ([d24da45](https://github.com/chrisEff/invoicetify/commit/d24da45f126b31e724adda529795f825c6ac8519))
* turn PDF link into button + move up ([ff5d06d](https://github.com/chrisEff/invoicetify/commit/ff5d06dd06dc52577a0330ea478883b95ca5c008))

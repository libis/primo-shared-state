# Changelog

## 2026.12.1 — 2026-12-08

**December 2026 release**, regenerated from the December NDE extract (`main.2ae9c88ecdd2772d` / `src_bootstrap_ts.895b2235dd79f957`). It was indexed with `npm run index-state` (36 slices) and diffed file by file against the 2026.11.2 extract (`src_bootstrap_ts.26904088c4c344a3`).

`StoreModule.forRoot` gains one feature reducer, `home-page-showcase`, so `AppState` grows from 32 to **33** keys. No slice was renamed or removed. All 49 exported type strings and their payloads still match the host byte-for-byte. No action was added or removed, so the exported set stays at **49**. Nothing was removed, so there are no breaking changes.

### Added

- **`store.model.ts`**:
  - New opaque stub `HomePageShowcaseState` on `AppState['home-page-showcase']`. The host shape is `{ showcaseItems: Doc[]; showcaseStatus: LoadingStatus }`; no service targets it yet.
  - `UserState.mfaPreferenceSaveStatus: LoadingStatus` (declared in `user.model.ts`).
- **`user.model.ts`** — `UserSettings.mfaEnabled?: string` (`'true'` / `'false'`), the patron's multi-factor-authentication opt-in.
- **`view-config.model.ts`** — new `MfaPrimoMode` type (`'none' | 'suggest' | 'force'`) and `SystemConfiguration.mfa_primo?: string`.
- **`search.model.ts`**:
  - `SearchParams.fromDate?: string`, the lower date bound for saved-search alerts (`yyyyMMddHHmmss`).
  - `Doc.rapidoRefetched?: boolean`. The host sets it once it has re-fetched a record with `rapido=true`.
  - `ElectronicService.displayExternalViewer?: boolean`. Such services are treated as non-CDL and kept out of the embedded viewer.
- **`account.model.ts`**:
  - `DepositItem` gained `abstract`, `accessrightsid` and `dcfields`.
  - `MappedDepositItem` gained `statusCode: string` and `canEdit: boolean`.
- **`UserStateService`** — `selectMfaPreferenceSaveStatus$()` / `mfaPreferenceSaveStatusSignal()` / `getMfaPreferenceSaveStatus()` (default `'pending'`). They mirror the host's new `selectMfaPreferenceSaveStatus`.
- **`ViewConfigStateService`** — `selectMfaPrimoMode$()` / `mfaPrimoModeSignal()` / `getMfaPrimoMode()` (default `'none'`). They mirror the host's new `selectMfaPrimoMode`, which normalises `mfa_primo`. The facade picks up both groups automatically (`primo.user`, `primo.config`).

### Changed

- **Host-side changes with no package impact, recorded for reference:**
  - Full display now re-fetches a PC/CDI record taken from the brief results with `rapido=true` when it lacks `rapidosourcerecordid`. The new `isRapidoRefetch` prop on `loadFullDisplaySuccessAction` and the new `rapidoRefetchCancelledAction` drive this. Neither is exported.
  - Delivery: a PC-delivery that arrives before any delivery entity now upserts it (rapido customers only). Digital-service detection moved to a shared `isDigitalService()` helper, and the electronic-service de-duplication moved from the selector into the reducer.
  - Full-display tags load only when `enable_nde_tags` is on. The tags list no longer reloads on every JWT load.
  - The resource-type filter bar no longer sets `mode: 'resourceTypeFilterBar'` on the search params. After every search success, the host now always re-derives the resource-type filter from the `pfilter` URL parameter.
  - The favourites list keeps the requested labels, search term and sort in the store as soon as they are requested. The "select all on page" count now ignores deleted records.
  - `selectRapidoFormCustomizationVisibleByKey` now also requires `target === 'Yes'`. Blank-request service links carry `lang`.
  - `ngrs.model.ts` added print-only global-index prefixes. That model is not part of this package.
- **Not mirrored, deliberately:**
  - The parameterised delivery selectors `selectServiceMode(recordId)` and `selectDigitalAuxiliaryMode(recordId)`. The `Delivery` slice is still an opaque stub. Both fields are already public on `DocDelivery`.
  - The new `selectCollectionsTree` export, and the removal of `selectCurrentCollectionHierarchyTree`. The `collectionDiscovery` slice is an opaque stub.

### Changed — safety gate

- **New exclusions documented** in `shared-actions.ts` (each verified against the December extract):
  - `saveMfaPreferenceAction`: its effect persists the patron's MFA opt-in over HTTP. It is an authentication setting, so it falls under the auth-flow rule.
  - `onEditClickSearchSummery`: reducer-only, but it clears the server-authoritative `searchResultsMetaData.nlsSearchObject`.
  - `rapidoRefetchCancelledAction`: host-internal full-display lifecycle marker.
  - The `[Home Page Showcase]` group. `fetchHomePageShowcaseAction` fires HTTP. Its success action carries a server-authoritative `Doc[]`, and its failed action is a terminal marker. `clearHomePageShowcaseAction` blanks host-owned data that the host re-fetches itself.
- **New model exclusions** in `account.model.ts`: `DepositFormField`, `DepositFormInfo` and `DepositProfileRaw` (the deposit submission form, a mutation path), and `AmazonInfo` (signed S3 upload credentials). `DepositsData` omits the host's matching `depositprofiles` and `amazoninfo` fields.

### API symmetry

- Audited the six selector services. All **101 selector groups** (99 existing plus 2 new) expose the full Observable / Signal / Promise triple. No gaps needed backfilling.

### Store model

- `AppState` now has 33 keys: seven fully typed slices and 26 opaque stubs (`home-page-showcase` added). `UserState` gained `mfaPreferenceSaveStatus`. No field was renamed or removed.

### Documentation

- **README.md**:
  - Pack/install version strings bumped to `2026.12.1`, and the opaque-slice count updated to 26.
  - Rows added for the new methods in the `UserStateService` and `ViewConfigStateService` tables, and for the new fields in `UserState`, `UserSettings`, `SearchParams`, `Doc`, `ElectronicService`, `SystemConfiguration` (with a new `MfaPrimoMode` subsection), `MappedDepositItem` and `DepositItem`.
  - The account-types exclusion note now lists the deposit-form and S3 interfaces.
  - The safety section's auth-flow paragraph and the `UserStateService` notes explain why the MFA opt-in has no dispatch helper.
- **EXAMPLES.md**:
  - New section *Multi-Factor Authentication State (new in 2026.12.1)*.
  - The deposits example's `drafts()` now filters on `statusCode === 'DRAFT'` instead of guessing from `statusColor`.

## 2026.11.2 — 2026-11-18

**November 2026 production release.** It promotes the 2026.11.1 prerelease after the production host upgrade. The package was re-checked against a fresh extract of the upgraded host (`main.d6d3c6a2caa4266a` / `src_bootstrap_ts.26904088c4c344a3`). It was re-indexed with `npm run index-state` (35 slices) and diffed file by file against the prerelease's source extract (`src_bootstrap_ts.4f4c6a07ec7dbda0`).

The bootstrap chunk changed in 19 files. The `main` chunk, every reducer, `app.module.ts` and every file under `app/models/` are byte-identical. `AppState` stays at 32 keys, and the exported action set stays at **49** with every type string unchanged.

### Added

- **`ViewConfigStateService`** — `selectIsTagsMainMenuLinkEnabled$()` / `isTagsMainMenuLinkEnabledSignal()` / `isTagsMainMenuLinkEnabled()` (all `boolean`, default `false`). They mirror the host's new `selectIsTagsMainMenuLinkEnabled`, which is true when the current vid's `MainMenuTileInterface` has a `mainview` entry labelled `tags` (case-insensitive). The host now shows full-display tags only when this is true **and** `enable_nde_tags` is on. The facade `primo.config` picks these methods up automatically.

### Changed

- **Host-side changes with no package impact, recorded for reference:**
  - `startDatabaseSearchAction` and `startDatabaseCategoriesSearchAction` gained an optional `facet?: string[]` prop. Their effects forward it as `qInclude`, and the database deep-link effect now passes URL facets (such as `facet_frbrgroupid`) through. Neither action is exported: both start host HTTP search chains (and clear atoz / category state). No change to the exclusion.
  - Full-display record fetches from a database-search context now fall back to the view's default scope instead of `jsearch_*`. Full-display URLs built by the host also keep the current full-display route variant.
  - Record availability now treats every full-display route variant as full display, not only `fulldisplay`.
  - Featured-results card clicks no longer mark the scope as changed, so the search bar no longer auto-submits a search.
  - The `exl-captcha` listener moved from `AppLayoutComponent` to `AppComponent`.
  - Request forms now pre-fill `owner` from the form defaults; request-type sorting skips empty items; the filter exclude button stops click propagation (a Firefox fix); the Alma D viewer passes `showXywh: true`.

### API symmetry

- Audited all seven services. All **99 selector groups** (98 existing plus 1 new) expose the full Observable / Signal / Promise triple. No gaps needed backfilling.

### Store model

- `AppState` is unchanged at 32 keys. Seven slices are fully typed and 25 are opaque stubs. No slice field was added, renamed or removed.

### Documentation

- **README.md**:
  - Pack/install version strings bumped to `2026.11.2`.
  - The `ViewConfigStateService` Observables / Signals / Snapshots tables gained the tags main-menu link rows.
- **EXAMPLES.md** — new subsection *Matching the host's tags gate (new in 2026.11.2)* under *Reading View Configuration*.

## 2026.11.1 — 2026-10-19

**November 2026 prerelease**, cut ahead of the release month from the November NDE extract (`main.86fdc700121a45a5` / `src_bootstrap_ts.4f4c6a07ec7dbda0`), as was done for 2026.10.1. It was indexed with `npm run index-state` (35 slices) and diffed file by file against the October extract (`src_bootstrap_ts.2ddf78233771ee99`).

`StoreModule.forRoot` is unchanged: 31 feature reducers plus `router`, 32 `AppState` keys, and no slice added, renamed or removed. The only `app.module.ts` change is a new host-only `CaptchaInterceptor`. All 49 previously exported type strings still exist byte-for-byte. One action was removed after explicit user confirmation, and one was added, so the exported set stays at **49**.

### Added

- **`shared-actions.ts` — `toggleShowResearchAssistantSuggestionAction`** (`[Search] Update show Research Assistant Suggestion toggle`, `{ mode: boolean }`). It is reducer-only: no host effect listens to it. The host's own "dismiss" button dispatches it with `false`, and the `searchAction` reducer re-arms it to `true` when `q` changes.
- **`shared-actions.ts` — `FilterGroupValue.filterType?: FilterType`.** The host's multi-select reducer and `applyMultiSelectFilters$` effect now accept excludes (`facet_<group>,exclude,<value>`) and drop the opposite-polarity entry for the same value. The prop is optional and defaults to include, so existing callers are unaffected.
- **`store.model.ts`**:
  - `SearchState.showResearchAssistantSuggestion: boolean`.
  - `AccountState` gained `depositsCounter`, `depositsList: MappedDepositItem[]`, `depositsOffset`, `depositsBulk` and `depositsListCounter`, plus `depositsStatus`. `depositsStatus` is typed `string`, as the host declares it, because the host writes upper-case `"PENDING"` / `"LOADING"` / `"SUCCESS"` / `"FAILURE"` literals rather than `LoadingStatus` values.
- **`account.model.ts`** — the new "My Deposits" section:
  - `MappedDepositItem` (display state).
  - `DepositItem`, `DepositFile`, `DepositNote`, `DepositsData` and `DepositsResponse` (the raw ILS response).
  - `accountViewModel.depositsCounter`.
  - `PageType` gains `'deposits'`.
- **`search.model.ts`**:
  - `ElectronicService` gained the Controlled Digital Lending session fields `ndeCdlMode`, `ndeCdlMessage`, `ndeCdlSessionActive`, `ndeCdlAvailableStatus`, `ndeCdlRemainingTime`, `triggerTimer`, `timerExpiresAt`, `showTimer` and `waitingListPosition`, all optional.
  - New `CdlType` type plus the `SHORT_TERM` / `LONG_TERM` / `NO_CDL` constants, mirrored from the host's `cdl-dialog.component.ts`.
- **`view-config.model.ts`** — `ViewConfigData.enableSingleLogout: boolean`; `SystemConfiguration.rapido_offer_by_resource_type_enabled: boolean`.
- **`SearchStateService`**:
  - `selectShowResearchAssistantSuggestion$()` / `showResearchAssistantSuggestionSignal()` / `isShowResearchAssistantSuggestion()`. These mirror the host's derived `selectShowResearchAssistantSuggestion`: the flag AND `displayRA` AND NOT `researchMode`.
  - New dispatch helper `setShowResearchAssistantSuggestion(b)`.
- **`AccountStateService`** (read-only) — six new selector groups, each with all three variants: `DepositsCounter`, `DepositsList`, `DepositsStatus`, `DepositsOffset`, `DepositsBulk` and `DepositsListCounter`. The Observable / Signal / Promise names follow the existing pattern, e.g. `selectDepositsList$()` / `depositsListSignal()` / `getDepositsList()`.
- **`ViewConfigStateService`** — `selectEnableSingleLogout$()` / `enableSingleLogoutSignal()` / `isEnableSingleLogout()`, mirroring the host's new `selectEnableSingleLogout`.

### Changed

- **`resetJwtAction` host behaviour (JSDoc updated; no type change).** In the November host, `startResetUserSettingsAfterLogOut$` skips `resetUserSettingsAction` when `resetJwtSuccess` carries a `url`. As a result, `logout(reason, url)` no longer resets user settings or navigates to `/home` before the redirect. Without `url`, nothing changes.
- **Host-side changes with no package impact, recorded for reference:**
  - `selectQuickFilters` no longer substitutes hard-coded journal quick filters on journal search.
  - Brief location items now read four `item.brief.N` mapping rows instead of three.
  - The favourites label filter supports a `$$unlabeled$$` pseudo-label, and labels are sorted.
  - `ngrs.model.ts` changed `PICKUP_MEMBER` and added resource-type fields. That model is not part of this package.
- **Not mirrored, deliberately:**
  - The host's new parameterised `selectIsFilterExcludedByFilterGroupAndValue`. `FilterStateService` exposes no parameterised selectors (its include counterpart was never mirrored either). Remotes can derive it from `excludedFilter` / `multiSelectedFilter`.
  - `selectHasUnlabeledFavorites`. The `favorites` slice is still an opaque stub.

### Changed — safety gate

- **New exclusions documented** (each verified against the November extract):
  - Deposits: `startGetAccountDepositsList` (HTTP); `doneGetAccountDepositsList` and `doneSortDepositsPage` (server-authoritative payloads); `sortDepositAction` and `startSortDepositsPage` (host sort chain); `updateDepositsStatus`, `updateDepositsOffset` and `resetDepositsList` (host-owned paging and status for an ILS-backed list, consistent with the other account sections).
  - Every new `[CDL]` action. They either call CDL HTTP endpoints or write server-authoritative CDL session state into `Delivery` entities.
  - `reloadFullDisplayState` and `setFullDisplayLoadedLanguage` (host-internal full-display reload orchestration).
- Compared the effect listeners of every exported action between the October and November extracts. Only `loadUserSettingsSuccessAction` gained one (see below).

### ⚠️ Breaking removals (confirmed by user before applying)

- **`loadUserSettingsSuccessAction`** (`[User-Settings] save user settings`) is no longer exported. The November host's new full-display effect `reloadFullDisplayOnLoginOrLanguageChange$` listens to it. On a full-display or openurl route, it dispatches `reloadFullDisplayState` / `loadServicePageDataAction`, which clears the record's `Search`, `Delivery` and `full-display` state and re-fetches it over HTTP. That makes it a success action feeding an HTTP effect. (It already fed the preferred-language sync in `user.effects`, and was exported "with caveat".)
  - **Affected code:** any remote that imports `loadUserSettingsSuccessAction`. No service method wraps it. The `UserSettings` model and every `UserStateService` settings selector are unchanged. To react when settings load, listen passively with `this.actions$.pipe(ofType('[User-Settings] save user settings'))`. Never dispatch it.

### API symmetry

- Audited all seven services. All **98 selector groups** (90 existing plus 8 new) expose the full Observable / Signal / Promise triple. No gaps needed backfilling.

### Store model

- `AppState` is unchanged at 32 keys. Seven slices are fully typed and 25 are opaque stubs. `Search` and `account` gained fields (see *Added*). No consumed-slice field was removed or renamed.

### Documentation

- **README.md**:
  - Pack/install version strings bumped to `2026.11.1`.
  - The `AccountStateService` tables gained the six deposits groups. `SearchStateService` gained the RA-suggestion rows and `setShowResearchAssistantSuggestion(b)`. `ViewConfigStateService` gained the single-logout rows.
  - `loadUserSettingsSuccessAction` was removed from the *User actions* table, and the "Not all success actions are safe" note now explains the removal. `toggleShowResearchAssistantSuggestionAction` was added to the *Search UI actions* table and to the pure UI-state writes list.
  - The `FilterGroupValue` table gained `filterType`, and the dispatch-helper snippet shows an exclude.
  - Model sections: `accountViewModel.depositsCounter`; `PageType` `'deposits'`; new `MappedDepositItem` and `DepositItem` / `DepositsResponse` sections; the `ElectronicService` CDL fields and `CdlType`; `ViewConfigData.enableSingleLogout`; and a `SystemConfiguration` 2026.11.1 table.
  - The `UserStateService` `logout()` note now describes the `url` behaviour change.
- **EXAMPLES.md**:
  - The custom-filters snippet imports `FilterType` and shows a multi-select exclude.
  - New section *Research Assistant Suggestion and Account Deposits (new in 2026.11.1)*.

## 2026.10.2 — 2026-10-05

**October 2026 production release.** It promotes the 2026.10.1 prerelease after the production host upgrade. The package was re-checked against a fresh extract of the upgraded host, taken on 2026-10-05 (`main.3b86c5b9b6835dff` / `src_bootstrap_ts.2ddf78233771ee99`).

The production host is **byte-identical** to the build 2026.10.1 was generated from. The webpack content hashes are the same, and a recursive diff of both the decompiled tree and the raw `www` bundle against the September 27 prerelease extract shows no differences. As a result, the state index (32 `AppState` keys, 31 feature reducers plus `router`) is unchanged.

### Added

- Nothing. The API surface is identical to 2026.10.1.

### Changed

- Nothing in `src/`. The exported action set (49), the seven state services, every model, and `store.model.ts` are carried over unchanged.

### ⚠️ Breaking removals

- None.

### API symmetry

- No changes to `src/state/`. The 90 selector groups audited in 2026.10.1 still expose the full Observable / Signal / Promise triple.

### Documentation

- **README.md**: pack/install version strings bumped to `2026.10.2`. The *(new in 2026.10.1)* annotations are kept, because that is where those APIs first appeared.

## 2026.10.1 — 2026-09-27

**October 2026 prerelease**, cut ahead of the release month from the October NDE extract (`src_bootstrap_ts.2ddf78233771ee99`), indexed with `npm run index-state` (35 slice directories scanned; 31 register a reducer in `StoreModule.forRoot`, plus `router` from `@ngrx/router-store` — 32 `AppState` keys).

All 48 previously exported action creators still exist in the host with byte-identical type strings. One gained a host-only optional prop (see *Changed — safety gate*). **No breaking removals.** One exported constant is now deprecated because the host dropped it (see *Deprecated*).

### Added

- **`store.model.ts` — new `tags` slice** added to `AppState` as an opaque `TagsState = Record<string, unknown>` stub. The host registers a new `tags` reducer (`tags`, `status`, `searchResults`, `searchStatus`); no service targets it. Opaque-stub count goes from 24 to 25.
- **`store.model.ts` — `SearchState`** gained `isOffsetLimitNotificationVisible: boolean` (the host's "requested page is beyond the backend's max offset" notice) and `researchMode: boolean` (the "Research mode" tab of the resource-type bar).
- **`search.model.ts`** — new `NlsSearchObject` interface (`originalUserQuery`, `booleanQuery`, `primoQuery`, `qInclude`, `qExclude`, `multiFacets`); `SearchData.nlsSearchObject?: NlsSearchObject`; `SearchData.displayRA?: boolean`; `SearchParams.classify?: boolean`; `FullDisplayQueryParams.hideTopNavigation?: boolean`.
- **`user.model.ts` — `DecodedJwt.authenticationSystem?: string`.** The host declares it as required. It is **optional here** so that remotes building a `DecodedJwt` literal for `setDecodedJwt()` keep compiling.
- **`view-config.model.ts`** — `SystemConfiguration.enable_embedded_research_assistant: boolean`; `ViewOrgLevel['network-zone-id']?: number`.
- **`analytics.model.ts`** — `EventsNames.TAGS_ACTIONS` (`'Tags Actions'`).
- **`shared-actions.ts` — `updateResearchModeSelectedAction`** (`[Search] Update ResearchMode tab selected`, `{ mode: boolean }`). It is reducer-only: no host effect listens to it. The exported set grows from 48 to 49.
- **`SearchStateService`** — four new selectors, each with all three variants:
  - `selectIsOffsetLimitNotificationVisible$()` / `isOffsetLimitNotificationVisibleSignal()` / `isOffsetLimitNotificationVisible()` (read-only)
  - `selectResearchMode$()` / `researchModeSignal()` / `isResearchMode()`
  - `selectDisplayRA$()` / `displayRASignal()` / `isDisplayRA()` (read-only)
  - `selectNlsSearchObject$()` / `nlsSearchObjectSignal()` / `getNlsSearchObject()` (read-only)

  There is also one new dispatch helper, `setResearchMode(b)`.
- **`UserStateService`** — `selectAuthenticationSystem$()` / `authenticationSystemSignal()` / `getAuthenticationSystem()`, mirroring the host's `selectAuthenticationSystem`.

### Deprecated

- **`SUPPORTED_ELECTRONIC_TYPES_FOR_DIGITAL_VIEWER`** (`search.model.ts`) is now `@deprecated`. The host no longer defines or uses it anywhere in the October extract. The user confirmed keeping it exported for now rather than removing it, so existing imports still compile. It will be removed in a future release.

### Changed — safety gate

- **`searchAction` payload intentionally left narrower than the host's.** The host added `isOffsetLimitNotificationVisible?: boolean` to `[Search] Load search`. Only the host sets it, from `createSearchWithLastViewedOffset$`, and its new `showOrHideOffsetLimitNotification$` effect uses it to show or clear the offset-limit notice. A remote-initiated search omits it, which is exactly what makes the host clear a stale notice. The package's `searchAction` therefore does not accept it, and a `@ts-expect-error` probe confirms this.
- **New exclusions documented**, each verified against this extract:
  - `showOffsetLimitNotification` / `hideOffsetLimitNotification` — these are reducer-only, but the flag mirrors a server-side condition and host effects reconcile it on every `searchAction`.
  - `searchCanceledAction` — a host search-service marker after a limit-offset error.
  - `loadTagsAction` / `searchTagsAction` — the `loadTags$` / `searchTags$` effects fire HTTP. Their success, failure, and clear actions are terminal steps of host-owned lookups with server-authoritative payloads.
- Re-checked every exported action against the October effect graph. `searchAction` now has one more listener (`showOrHideOffsetLimitNotification$`, which reads state and emits a UI-flag action with no HTTP). Its existing classification as a command the remote legitimately issues is unchanged. No other exported action gained a listener.

### API symmetry

- Audited all seven services. All **90 selector groups** (85 existing plus 5 new) expose the full Observable / Signal / Promise triple. No gaps needed backfilling.

### Store model

- `AppState` re-verified against `app.module.ts`'s `StoreModule.forRoot` map. It has 31 feature reducers (new: `tags`) plus `router`, for 32 keys. `deep-link`, `open-url`, `snippets`, and `meta-reducers` still register no reducer and remain omitted.
- Seven slices are fully typed and 25 are opaque stubs. No slice was renamed or removed.
- **Not changed, deliberately:** as in earlier releases, the curated simplifications of host view-config types (`UIComponents` index signature, `FacetSort`, `TabScopesMap`, `LocationsTileInterface.rta: string`, and so on) and the optional `UserSettings` fields are kept. The host still declares the raw shapes.

### Documentation

- **README.md**:
  - Pack/install version strings bumped to `2026.10.1`.
  - The `UserStateService` and `SearchStateService` Observables / Signals / Snapshots tables gained rows for all new selectors, and `setResearchMode(b)` was added to the Search dispatch helpers.
  - Model tables gained `DecodedJwt.authenticationSystem` (with the optionality note), `SearchParams.classify`, `SearchData.nlsSearchObject` / `displayRA`, a new `NlsSearchObject` section, `FullDisplayQueryParams.hideTopNavigation`, `SystemConfiguration.enable_embedded_research_assistant`, and `ViewOrgLevel['network-zone-id']`.
  - `EventsNames` count updated from 61 to 62 (`TAGS_ACTIONS`).
  - `updateResearchModeSelectedAction` added to the Search UI actions table and the exported-actions list. The action count went from 48 to 49, and the opaque-stub count from 24 to 25.
  - A footnote on `searchAction` explains the unmirrored host prop, and `SUPPORTED_ELECTRONIC_TYPES_FOR_DIGITAL_VIEWER` is marked deprecated.
- **EXAMPLES.md** — new section, "Research Mode and Natural-Language Queries", using `nlsSearchObjectSignal()`, `displayRASignal()`, `researchModeSignal()`, `isOffsetLimitNotificationVisibleSignal()`, and `setResearchMode()`.
- **Verification** — every symbol imported from `@libis/primo-shared-state` across README and EXAMPLES (43 distinct) was resolved against the built `dist/index.d.ts`. The only unresolved name is the intentional `deliverySuccessAction` counter-example. The new EXAMPLES section and a probe exercising every new API were compiled clean under `strict`.

## 2026.9.1 — 2026-08-26

**September 2026 prerelease**, cut ahead of the release month from the September NDE extract (`src_bootstrap_ts.38bd85b2a495ac0b`), indexed with `npm run index-state` (34 slice directories scanned; 30 register a reducer in `StoreModule.forRoot`, plus `router` from `@ngrx/router-store` — 31 `AppState` keys).

No action drift and **no breaking removals**: all 48 exported action creators still exist in the host with byte-identical type strings and matching payload shapes. One exported model field had its **type corrected** — see the note under `### Changed`.

### Added

- **`search.model.ts` — `Doc.otherInstDelivery?: DocDelivery`.** Delivery data held by another institution, populated on deep-search results.
- **`search.model.ts` — `Context` enum gained `v2v`, `SearchWebhook`, `WorldCat`, `Ebsco`.** Note that code which switches exhaustively over `Context` (a `switch` with a `never` default, or a lookup map keyed by `Context`) now needs arms for these four members.
- **`store.model.ts` — `SearchState.lastViewedOffset?: number`.** The host writes it on `searchSuccessAction` from `searchParams.offset` and reads it back when restoring the results page after a full-display record. Read-only: no exported action writes it.
- **`SearchStateService`** — `lastViewedOffset` selector, all three variants: `selectLastViewedOffset$()` / `lastViewedOffsetSignal()` / `getLastViewedOffset()`. No dispatch helper, by design — the field is host-owned.
- **`account.model.ts` — `fromNetworkMember?: boolean`** added to `RequestItem`, `FineItem`, `LoanItem`, `MappedRequestItem`, and `MappedFineItem`. Set by the host on consortium items that came from another member institution. It is *absent* rather than `false` on the patron's own items, so test it for truthiness.
- **`account.model.ts` — `CrossNetworkFines`** interface (`fine?: FineItem[]`, `finesTotalSum?: number`).
- **`view-config.model.ts`** — `AdvancedSearchConfigurationOperators.dateRangeOptions: AdvancedSearchConfigurationValue`; `AttributesMap.displayCollectionsTree: boolean`; `MappingTables['Resource Sharing Account Allowance to Purpose']: MappingTable[]`.

### Changed

- **⚠️ `CrossNetworkData.fines` type corrected** from `CounterListOfActions` (`{ action: CounterAction[] }`) to the new `CrossNetworkFines` (`{ fine?, finesTotalSum? }`). The old type **never matched the host** — `account.model.ts` in the NDE source has always declared this section as `{ fine?, finesTotalSum? }` — so any remote reading `crossNetworkData.fines.action` was reading `undefined` at runtime. This is the same class of correction as `SearchParams.searchTerm` in 2026.8.1: it converts a silent runtime `undefined` into a compile error.

  **Affected code:** anything reading `CrossNetworkData.fines.action`. **Migration:** read `.fines.fine` (the `FineItem[]`) and `.fines.finesTotalSum`. Nothing was removed — `CounterListOfActions` and `CounterAction` are still exported and unchanged; only this one field's type changed.
- **`view-config.model.ts` — `MappingTables['Prima Direct Login To Other Institutions']`** narrowed from `any[]` to `MappingTable[]`, matching the host. Existing reads keep compiling; field access on its rows is now type-checked. The key keeps the host's `Prima` spelling (not `Primo`) because that is the literal runtime key.

### Changed — safety gate

- **Exported set unchanged at 48.** Every exported type string was re-verified byte-for-byte against the September extract, and every exported action was re-checked against the host's effect graph for newly-attached HTTP effects. None appeared.
- **New exclusions documented**, each verified against this extract:
  - `barcodeSearchAction` / `barcodeSearchSuccessAction` / `barcodeSearchNoResultsAction` — a new barcode-search group. The trigger calls `barcodeSearchService.searchByBarcode()` over HTTP; the success action carries a server-authoritative `Doc` and its downstream effects navigate to full display and fire analytics; the no-results action drives host router navigation.
  - `searchWithLastViewedOffsetAction` — pairs with the new `lastViewedOffset` field; its effect re-dispatches `searchAction`, running a fresh HTTP search.
  - `handleDeepLinkForFiltersNoResultsFoundAction`, `initializeIsFiltersOpenFromStorage` — host-internal bootstrap effects.
  - `loadViewConfigFailedAction` — terminal marker for a host-owned config load; `viewConfig` is server-authoritative and read-only for remotes.
  - `requestSearch`, `searchWithUserSettingsAction`, `backFromFrbrVersionsSearchAction`, `updateBackToFullDisplayFromFrbrAction`, `loadNextItemsFromFullDisplayAction`, `loadPrevItemsFromFullDisplayAction`, `searchAndAppendLoadMoreAction`, `searchAndAppendSuccessAction` — all trigger HTTP search effects.
  - `getSearchAnalyticsPayloadAction`, `sendDisplayFullRecordAnalytics` — analytics side-effects.

### API symmetry

- Audited every selector in all seven services: **all 85 selector groups expose the full Observable / Signal / Promise triple.** The one new selector this release (`lastViewedOffset`) shipped with all three variants in the same pass. No gaps were found to backfill.

### Store model

- `AppState` re-verified against `app.module.ts`'s `StoreModule.forRoot<AppState>({...})` map: 30 feature reducers plus `router`, matching the package's 31 keys exactly. The indexer additionally reports `deep-link`, `open-url`, `snippets`, and `meta-reducers` as slice directories; none of them registers a reducer (they hold only actions/effects/selectors, and `meta-reducers` holds a clear-state meta-reducer), so `AppState` correctly omits all four.
- Seven slices remain fully typed; 24 remain opaque `Record<string, unknown>` stubs. No slice was added, renamed, or removed.
- **Not added, deliberately:** `ScopesContextMap` and `SearchWithinJournalConfig` are declared in the host's `view-config.model.ts` but have zero references anywhere in the host source — dead declarations, not part of any config payload. `SearchHeaderConfig` is a UI component input contract (`Signal<string>` fields and an `onSubmit` callback, consumed via `input.required<SearchHeaderConfig>()`); it falls outside this package's state-only boundary and belongs to a future `primo-shared-ui`.

### Documentation

- **README.md** — install/pack version strings bumped to `2026.9.1`; `SearchStateService` Observables / Signals / Snapshots tables each gained a `lastViewedOffset` row; `Doc` table gained `otherInstDelivery`; `Context` enum table gained the four new members with a note about exhaustive switches; new `fromNetworkMember` and `CrossNetworkFines` sections under the account models, the latter carrying the migration note; `MappingTables` section documents the new table and the `any[]` → `MappingTable[]` correction; new `AttributesMap` and `AdvancedSearchConfigurationOperators` subsections.
- **README.md — corrected a non-compiling snippet.** The `EventsNames` example called `EventsNames.SearchExecuted`, which has never existed: members are `SCREAMING_SNAKE_CASE`. Corrected to `EventsNames.SEARCH`, with a note that member names are screaming-snake and the *values* are the host's human-readable strings. The stale "~57 event names" count is now 61, and "~30 page name identifiers" is now 32 — both verified against `analytics.model.ts`.
- **EXAMPLES.md — corrected the same class of error in the "Using Analytics Constants" snippet**, which invented `EventsNames.SearchExecuted`, `EventsNames.FullDisplayView`, `SearchTypes.Simple`, and `PageNames.FullDisplay`. Replaced with the real `EventsNames.SEARCH`, `EventsNames.DISPLAY_FULL_RECORD`, `SearchTypes.FACETSEARCH`, and `PageNames['fulldisplay']` (bracket access — `PageNames` is keyed by the host's quoted lowercase route identifiers).
- **EXAMPLES.md** — two new sections: "Cross-Network Activity Labels", filtering the loans list on `fromNetworkMember` (and noting the list signals are `T[] | undefined` until the host's account effect resolves); and "Restoring the Results Page After Full Display", deriving a page number from `lastViewedOffsetSignal()` and `pageSizeSignal()`.
- **Verification** — every symbol imported from `@libis/primo-shared-state` across all README and EXAMPLES code blocks (42 distinct symbols) was compiled against `dist/index.d.ts`; the only unresolved name is `deliverySuccessAction`, which is *intentional* — it appears in the safety-gate section as a counter-example of an import that must fail. Every API-shaped method call and every `EventsNames` / `PageNames` / `SearchTypes` member access in the docs was checked against the built declarations. Both new EXAMPLES sections were extracted and compiled clean under `strict`, as was a probe exercising all new APIs plus a `@ts-expect-error` asserting `CrossNetworkData.fines.action` no longer type-checks.

## 2026.8.1 — 2026-08-13

Regenerated from the August 2026 NDE extract (`src_bootstrap_ts.b7377ab519c2c158`), indexed with `npm run index-state` (34 slice directories scanned; 31 of them register a reducer with `StoreModule.forRoot`).

No action drift: all 48 exported action creators still exist in the host with byte-identical type strings and matching payload shapes.

### Added

- **New model file `src/models/featured-results.model.ts`** — `FeaturedResultItem`, `FeaturedResultsData`, `FEATURED_RESULTS_MIN_ITEMS`. Backs the host's new `featured-results` slice. `featuedResultsItems` is spelled that way on purpose: the typo comes from the backend JSON and is preserved verbatim in the host model.
- **`store.model.ts`** — new host slice `featured-results` added to `AppState` as a **fully-typed** `FeaturedResultsState` (not a stub), since its payload type is already public via `SearchData.featuredResultJson`. Opaque-stub count is unchanged at 24.
- **`store.model.ts` — `AccountState`** gained `blocksList: BlockMessage[]` and `blocksStatus: LoadingStatus`.
- **`account.model.ts`** — new `BlockMessage` interface (`ilsinstitutioncode`, `ilsinstitutionname`, `text`, `type`); `MappedFineItem.ilsinstitutioncode?: string` (set for cross-network fines); `accountViewModel.isBlocksBadgeIndication: boolean | undefined`.
- **`search.model.ts`** — `SearchData.featuredResultJson?: FeaturedResultsData`; `Adaptor.PrimoVeDeepSearch` (the host's spelling) added alongside the existing `PrimoVEDeepSearch`, which is retained as a `@deprecated` casing alias with an identical value so existing code keeps compiling.
- **`view-config.model.ts`** — `ViewConfigData.landingPageShowcaseQueryUrl?: string`; `Customization.loadLandingPage?: boolean`; `SystemConfiguration` gained `use_participating_items_for_non_rapido_requests`, `include_library_hours_booking_request`, `open_locations_filterBy_by_default`, `calendar_week_start: number`, `hide_update_login_credentials_external_users`; `Mainview.ariaLabel$?` / `toolTip$?` (`Observable<string>`, optional here because the host attaches them at runtime rather than reading them from the config JSON).
- **`analytics.model.ts`** — `EventsNames` gained `BLOCKS_PAGE_ACTIONS`, `FEATURED_RESULTS_BAR`, `RESULTS_PER_PAGE_CHANGED`.
- **`user.model.ts`** — `UserSettings` gained explicit optional declarations for `advanced_mode`, `beacon022`, `pr_discipline`, `pr_enabled`, `pr_recentness`, `smsnumber`, `patronsDefaultSort`. These were always reachable through the index signature; naming them gets autocomplete and type-checking. Nothing was removed.
- **`filter.model.ts`** — `PreviousSearchQuery` interface extracted from the inline shape of `FilterState.previousSearchQuery` (same fields) so selectors can return it by name.
- **`AccountStateService`** — `blocksList` and `blocksStatus` selectors, all three variants each: `selectBlocksList$()` / `blocksListSignal()` / `getBlocksList()` and `selectBlocksStatus$()` / `blocksStatusSignal()` / `getBlocksStatus()`.

### Changed — API symmetry

An audit found four fields a remote could **write** through an exported action or dispatch helper but could not **read** back, plus three exported actions with no typed dispatch wrapper. Filled in the same pass; all additions ship the full Observable / Signal / Promise triple.

- **`SearchStateService`** — new selectors `isSavedSearch` (write path existed via `setIsSavedSearch()`), `presentNotification` (via `setPresentNotificationAction`), plus `filterFacets` and `filterStatus` over the nested `Search.filter` object. New dispatch helpers: `setPresentNotification(b)`, `setExpandMyResultsValue(b)`, `setSearchInFullTextValue(b)`. The last two dispatch the *value changed* actions (state write only), as opposed to the existing `toggleExpandMyResults(b)` / `toggleSearchInFullText(b)`, which dispatch the *pressed* actions and cause the host to run a fresh search.
- **`UserStateService`** — new selectors `logoutReason` (write path existed via `resetLogoutReason()`), `loginFromState` (via `setLoginFromState()`), `status`, and `userSettingsStatus`. New dispatch helper `logout(reason, url?)` wrapping the already-exported `resetJwtAction`.
- **`FilterStateService`** — new selectors `status` and `previousSearchQuery`. New dispatch helpers `removeIncludeFilter()`, `removeExcludeFilter()`, `includeFilterFromHyperTextLinking()`, wrapping `removeIncludeFilterAction`, `removeExcludeFilterAction`, and `applyIncludeFilterForHyperTextLikingAction` — all three were already exported but had no typed wrapper.

### Changed — safety gate

- **`shared-actions.ts` exclusion list expanded** to name every unexported action in the `Search`, `filters`, `user`, and `featured-results` slices, so the gate is auditable rather than implicit. No action was added to or removed from the export set — it remains 48.
- **`patronDefaultSortUpdateAction` exclusion rationale corrected.** The previous note claimed a downstream effect in `search.effects.ts` saves the sort preference over HTTP. That has the direction backwards: no effect listens to this action; `search.effects.ts` *emits* it after `userSettingsService.saveSelectedPatronDefaultSort()` has already succeeded. It stays excluded for a different reason — dispatching it writes `userSettings.patronsDefaultSort` into the store **without** persisting server-side, desyncing the store from the ILS.
- **New exclusions documented** (all verified against the August extract): `setNewFilterStateAction`, `handleDeepLinkForFiltersAction`, `handleDeepLinkForResourceTypeFilterAction`, `resourceStatusUpdateAction`, `loadFeaturedResultsAction`, `clearFeaturedResultsAction`, `saveSearchHistorySuccessAction`, `displayFullRecordAnalyticsSuccess`/`Failure`, `loadJwtFailedAction`, `saveLoggedJwtAction`, `loadLoggedUserJwtAction`, `loadUserSettingsFailedAction`, `loadPreferLanguageSuccessAction`, `restoreLanguageToInterfaceLanguage`, `removeSearchHistoryInSessionStorageSuccessAction`.

### ⚠️ Breaking removals (confirmed by user before applying)

- **`SearchParams.searchTerm?: string`** — removed. This field was **never** part of the host's `SearchParams`; it was added package-side in 2026.3.1 and the host has always ignored it, so any remote setting it was already silently broken at runtime — the search that ran did not use the value. Removing it converts that silent no-op into a compile error.

  **Affected code:** any remote that reads or writes `searchParams.searchTerm`. **Migration:** put the query in `q`; to record a term in the user's search history, call `SearchStateService.saveCurrentSearchTerm(term)` (dispatches `saveCurrentSearchTermAction`), which is what the host actually reads.

  Nothing else was removed. `Adaptor.PrimoVEDeepSearch` was **not** removed despite the host using different casing — the correctly-cased member was added beside it.

### Tooling (not shipped in the tarball)

- **`.github/workflows/release.yml`** — pushing a `YYYY.M.N` tag now builds, packs, and publishes a GitHub Release with the tarball attached and this file's matching `## <version>` section as the release notes. Three gates run before anything is built: strict tag-format check, `package.json` version must equal the tag, and `package-lock.json` version must equal the tag. Missing release notes are a warning with a fallback body, not a failure. No npm-registry publish — none has ever been configured for this package, and the documented deployment path is the tarball.
- **`package-lock.json` version synced to `2026.8.1`.** It was still on `2026.6.1`, which would have made `npm ci` fail outright in CI. Regenerations must now run `npm install --package-lock-only` after bumping `package.json`; the workflow enforces this.

### Documentation

- **README.md** — new "Cutting a release" section under Versioning documenting the tag format, the three files that must agree on the version, and the tarball-not-registry distribution model; `UserStateService`, `SearchStateService`, `FilterStateService`, and `AccountStateService` reference tables updated for every new selector and dispatch helper (Observables / Signals / Snapshots tables each); new "Featured-results types", "`PreviousSearchQuery`", "`BlockMessage`", and "Other view-config fields added in 2026.8.1" sections; `SearchParams` table row for `searchTerm` removed and replaced with a migration note; `SearchData` gained a `featuredResultJson` row; `Adaptor` table documents both enum members and which to prefer; `SystemConfiguration` gained a "Fields added in 2026.8.1" table; `UserSettings` table gained the seven newly-named fields with a note that they were always reachable via the index signature; `accountViewModel` gained `isBlocksBadgeIndication`; `MappedFineItem` note for `ilsinstitutioncode`; `EventsNames` count corrected 54 → 57; typed-store prose corrected from "Six slices are fully typed" to seven (adding `featured-results`); "What's inside" models row updated; install/pack version strings bumped to `2026.8.1`.
- **EXAMPLES.md** — two new sections: "Patron Block Messages", showing `blocksListSignal()` / `blocksStatusSignal()` with the host's own per-institution grouping and the status check that distinguishes "no blocks" from "not loaded yet"; and "Featured Results Bar", reading `featuredResultJson` off the search metadata and gating on `FEATURED_RESULTS_MIN_ITEMS`.
- **Verification** — every symbol imported in README.md and EXAMPLES.md code blocks was checked to exist in `dist/index.d.ts`, and every documented `*StateService` method call was checked against the built type declarations. A probe file exercising all new APIs (plus a `@ts-expect-error` asserting `SearchParams.searchTerm` is gone) compiles clean under `strict`.

## 2026.6.1 — 2026-06-10

Regenerated from the June 2026 NDE extract (`src_bootstrap_ts.ffc1345247cad134`).

### Added

- **`PrimoStateService` facade** (`src/state/primo-state.service.ts`) — the new single entry point for the package. Inject once and reach every domain: `primo.search`, `primo.filters`, `primo.user`, `primo.config`, `primo.entity`, `primo.account`. Each domain property is the corresponding `*StateService` root singleton, so the existing per-service API applies verbatim. The six individual services are now marked `@deprecated` for direct injection (they remain exported and fully functional; removal will come in a later regeneration after a migration window).
- **New filter actions:** `quickFilterAction` (`[Quick Filters] Quick Filter Clicked`), `addQuickFilterAction` (`[Quick Filters] Add Quick Filter`), `removeQuickFilterAction` (`[Quick Filters] Remove Quick Filter`) — quick-filter commands; host effects run the filtered search. `applyIncludeFilterForHyperTextLikingAction` (`[Hyper text linking facet] Include Filter`) — reducer-only include-filter write.
- **New search actions:** `updateLastSearchTermsAction` (`[Search] Upsert Last Search Term`), `updateFullDisplayRecordYouCameFromAction` (`[Search] Update record you came from`) — pure reducer writes, no host effect listens.
- **`FilterStateService`** — new dispatch helpers `toggleQuickFilter(code)`, `addQuickFilter(code)`, `removeQuickFilter(code)`.
- **`SearchStateService`** — new selectors (all three variants each, API symmetry): `selectLastSearchTerms$()` / `lastSearchTermsSignal()` / `getLastSearchTerms()`, `selectFullDisplayRecordYouCameFrom$()` / `fullDisplayRecordYouCameFromSignal()` / `getFullDisplayRecordYouCameFrom()`, `selectIsResourceRecommenderExpanded$()` / `isResourceRecommenderExpandedSignal()` / `isResourceRecommenderExpanded()`; new dispatch helpers `addLastSearchTerm(s)`, `setFullDisplayRecordYouCameFrom(s)`, `setIsResourceRecommenderExpanded(b)`.
- **Search model** — `ElectronicService.collapse?: boolean`, `ElectronicService.shouldDisplayInDigitalViewer?: boolean`; `Search` (pnx search section) `crsid: string[]`, `cdparentid: string[]`; new "More From the Same" types: `CourseInfo`, `CollectionRecordData`, `RelatedCourse`, `RelatedCollection`, `MORE_FROM_THE_SAME_TYPE`, `MoreFromTheSameType`.
- **View-config model** — `ViewConfigData.is_ip_allow_to_login?: boolean`; `SystemConfiguration.rapido_hide_blank_ill_from_link_menu: boolean`; `MappingTables['Authority Search Operators']: MappingTable[]`.
- **Analytics model** — `EventsNames.MORE_FROM_THE_SAME: 'More From the Same'`.
- **`store.model.ts`** — new host slice `more-from-the-same` added to `AppState` as an opaque `MoreFromTheSameState` stub.

### Changed

- **`clearAllFiltersAction` payload** gained optional `isSideBarFilters?: boolean` and `isQuickFilters?: boolean` (the host uses them only to tag the analytics event with the clear's origin). `FilterStateService.clearAllFilters(searchParams?, isSideBarFilters?, isQuickFilters?)` updated accordingly — backwards-compatible.
- **`filtersSuccessAction` JSDoc/README corrected** — the host's `updateFilterStateForNewSearch$` effect does listen to it, but performs pure state derivation (no HTTP); the action remains exported.
- Host behaviour note (no package change): `loadViewConfigSuccessAction` is now only emitted when `viewConfig.IsViewNdeEnabled` is true; otherwise the host dispatches `loadViewConfigFailedAction`.
- Host's search-header interface gained `searchOperator` support; not applicable here — this package deliberately ships `SearchHeaderType` as a plain string union (the host interface carries Angular `Signal` UI fields, out of the state-only scope).

### ⚠️ Breaking removals (confirmed by user before applying)

- **`SearchState.isOffsetLimitExceeded` and the three `SearchStateService` methods** `selectIsOffsetLimitExceeded$()`, `isOffsetLimitExceededSignal()`, `isOffsetLimitExceeded()` — the host removed the field and `offsetLimitExceededAction` entirely (the offset-cap error path was dropped from `search.effects.ts`). The selector was already dead (always `false`) against the June host.
- **`ElectronicService.supported?: boolean`** — field removed from the host model (superseded by `collapse?` / `shouldDisplayInDigitalViewer?`).
- **`resetUserSettingsSuccessAction`** — safety correction, not host drift: the host effect `restoreLanguageToInterfaceLanguage$` listens to it and **navigates to `/home` and resets the interface language**. The previous JSDoc ("no downstream effects") was wrong; per the safety gate the action may not be exported. Listen passively via `ofType('[User-Settings] reset user settings success')` if you need to react to it.

### Documentation

- **README.md** — new "The facade: PrimoStateService" usage section and facade entry at the top of the API reference; "What's inside" table updated (facade row, deprecation note, action count corrected from the stale "37" to 48); `SearchStateService` / `FilterStateService` reference tables updated for the additions and removals above; action catalog tables updated (quick filters, hypertext include, last-search-terms, record-you-came-from; `clearAllFiltersAction` payload; `resetUserSettingsSuccessAction` row removed with an explanatory note in the safety section); `ElectronicService`, `Search` (pnx), `ViewConfigData`, `SystemConfiguration`, `MappingTables`, `EventsNames` model tables updated; new "More From the Same" types documented; opaque-slice count 23 → 24; install/pack version strings bumped to `2026.6.1`.
- **EXAMPLES.md** — new leading example showing the facade as the recommended injection point, with a note that the existing per-service examples still compile unchanged.

## 2026.5.3 — 2026-05-06

### Added

- **`SearchState.isOffsetLimitExceeded: boolean`** (`store.model.ts`) — new field set by the host when a search request exceeds the pagination offset cap. Previously missing from the exported interface.
- **`FilterState.resourceTypeFilterStatus: LoadingStatus`** (`filter.model.ts`) — new field tracking the load status of the resource-type filter bar. Previously missing from the exported interface.
- **`SearchStateService`** — three new selectors for `isOffsetLimitExceeded`:
  - `selectIsOffsetLimitExceeded$()` → `Observable<boolean>`
  - `isOffsetLimitExceededSignal()` → `Signal<boolean>` (initial `false`)
  - `isOffsetLimitExceeded()` → `Promise<boolean>`
- **`FilterStateService`** — three new selectors for `resourceTypeFilterStatus`:
  - `selectResourceTypeFilterStatus$()` → `Observable<LoadingStatus>`
  - `resourceTypeFilterStatusSignal()` → `Signal<LoadingStatus>` (initial `'pending'`)
  - `getResourceTypeFilterStatus()` → `Promise<LoadingStatus>`

### Changed

- **`resourceTypeFilterSelectedAction` — added required `index: number` prop** — the host effect uses `index` to focus the selected resource-type button for accessibility. Existing callers that dispatched without `index` must add it; pass `0` if the button position is not known. `FilterStateService.selectResourceType(model, index?)` defaults `index` to `0` — the typed dispatch helper is backwards-compatible.
- **`TopBarSelectedFilter.filterType`** typed as `FilterType?` (was `string?`) — aligns with the source model's use of the `FilterType` enum.

### ⚠️ Breaking change (no removal — payload addition)

- **`resourceTypeFilterSelectedAction`**: the `index: number` prop is now required in the TypeScript type. Any remote code that dispatches this action directly (not via `FilterStateService.selectResourceType()`) must pass `index`.

### Documentation

- README.md: `SearchStateService` Observables/Signals/Snapshots tables — added `isOffsetLimitExceeded` rows; `FilterStateService` tables — added `resourceTypeFilterStatus` rows and updated `selectResourceType` signature to `selectResourceType(model, index?)`; `FilterState` fields table — added `resourceTypeFilterStatus` row; `TopBarSelectedFilter.filterType` corrected to `FilterType?`; `resourceTypeFilterSelectedAction` props updated; version tarball references bumped to `2026.5.3`.
- EXAMPLES.md: `selectResourceType` call updated to pass `index`.

## 2026.5.2 -- prerelease

### Added

- **`src/models/store.model.ts`** — new file exporting `AppState` (the root NgRx store shape) plus slice state interfaces keyed by each reducer's exact feature-key string. Six slices consumed by the services in this package (`Search`, `user`, `filters`, `account`, `viewConfig`, `linked-data-entity`) are fully typed; the remaining 23 slices are declared as opaque `Record<string, unknown>` so `AppState` stays complete without pulling host-internal field types into the public API.
- **`AppState` re-exported from the package barrel** (`src/index.ts`) so consumer remotes can write their own typed selectors.

### Changed

- **`StateHelper` selector methods are now generic over `AppState`.** `select$`, `selectOnce`, and `selectSignal` signatures changed from `selector: any` to `selector: (state: AppState) => T`. The internal `Store` is cast to `Store<AppState>` so `store.select(selector)` type-checks.
- **All six state services retyped** (`search-state`, `user-state`, `filter-state`, `account-state`, `view-config-state`, `entity-state`). Every `(state: any) => state.Foo?.bar` selector callback now reads `(state: AppState) => state.Foo?.bar` and is fully type-checked at compile time — a typo in a feature-key string or a renamed field is now a `tsc` error instead of a silent runtime `undefined`.
- `AccountState` status fields (`loansStatus`, `requestsStatus`, `finesStatus`, `savedSearchesStatus`, `searchHistoryStatus`) are typed as `LoadingStatus` (not `string`) so service selectors returning `Observable<LoadingStatus | undefined>` type-check correctly.
- `package.json` — added `@ngrx/entity ^19.0.0` as a peer dependency (already transitively required — now declared explicitly because `SearchState extends EntityState<Doc>` is part of the public surface).

### Documentation

- README.md — new "Typed store access" subsection noting that `AppState` is exported and selector callbacks are fully typed.

## 2026.5.1 -- prerelease

### Added

- **Analytics model — new `EventsNames` keys:** `TOPIC_OVERVIEW` (`'Topic Overview'`), `LEGANTO_COURSE_INFO` (`'Leganto Course Info'`), `EXPORT_ALL` (`'Export All'`)
- **Search model — new `SearchData.facetsCacheKey?: number`** — host uses this to skip re-fetching facets when the cache is still valid
- **Search model — new `ElectronicService.displayInEmbedViewer?: boolean`** — indicates the service can be shown in the embedded viewer
- **Search model — new `SearchWithinJournalContext` interface** — `{ recordId: string; recordTitle: string }` used for journal search context
- **View-config model — new `SystemConfiguration` fields:** `expand_results_toggles_visible: boolean`, `export_all_for_user_email_only: boolean`
- **View-config model — new `MappingTables` entry:** `'Resource Sharing Additional Information': MappingTable[]`
- **View-config model — new `ResultFullTileInterface.authorityitemview: Resultitemview[]`**
- **Account model — new `PageType` type alias:** `'loans' | 'requests' | 'fines' | 'searchHistory' | 'savedSearches'`
- **`loadFiltersAction` — added optional `facetsCacheKey?: number` prop** — allows callers to pass the cache key to the host's filter effect
- **`FilterStateService.loadFilters()` — added optional `facetsCacheKey?: number` parameter**

### Changed

- `shared-actions.ts` header comment extended to document three new excluded actions: `triggerExportAllSendEmail` (downstream HTTP email effect), `patronDefaultSortUpdateAction` (downstream sort-save HTTP effect), `selectAllResourceTypeFilterAction` (downstream search-trigger effect)

### Documentation

- README.md: `EventsNames` count updated to ~53; `SearchData` table — added `facetsCacheKey` row; `ElectronicService` table — added `displayInEmbedViewer` row; `SystemConfiguration` section — added `expand_results_toggles_visible` and `export_all_for_user_email_only` fields table; `MappingTables` section — noted new `'Resource Sharing Additional Information'` entry; added `SearchWithinJournalContext` interface block; added `PageType` type block; `loadFiltersAction` props updated with `facetsCacheKey?`; `FilterStateService` dispatch helpers updated `loadFilters(params, facetsCacheKey?)`; version tarball references bumped to `2026.5.1`

## 2026.4.1 — 2026-04-15

### Added

- **Search model — new `SearchParams` fields:** `conVoc`, `authorityQuery`, `originatingSystem`, `originatingSystemId`
- **Search model — new `Info.controlledVocabulary`** of new interface `ControlledVocabulary { errorMessages: string[] }`
- **Search model — new `Doc.registerUser`** (string flag)
- **Search model — new `Control` fields:** `originatingSystem`, `originatingSystemId`
- **Search model — new `DocDelivery.titleRequestableAtItemLevel`**
- **Search model — new `ElectronicService` fields:** `serviceNotAvailable`, `serviceNotAvailableReason`, `researchFileList`, `researchLinksList`
- **Search model — new interfaces:** `EsploroResearchFile`, `EsploroResearchLink` (Esploro research-output records attached to electronic services)
- **Search model — new `FullDisplayQueryParams.authfulldisplay` and `FullDisplayParams.authfulldisplay`**
- **User model — new `DecodedJwt` fields:** `selfRegistered: boolean`, `restrictedUser: boolean`
- **Entity model — new `AutoCompleteBaseEntity.score?: number`**
- **View-config model — new `ViewConfigData.patron_default_sort: boolean`**
- **View-config model — new `ViewConfigData.searchWithinJournalConfig`** of new interface `SearchWithinJournal { tab?, scope?, summonUrl? }`
- **View-config model — new `SystemConfiguration` fields:** `enable_search_inside_journal: boolean`, `display_register_button_by_restricted_user_groups: boolean`, `primo_loan_list_sorting: string`
- **New filter actions:** `removeIncludeFilterAction` (`[Filter Group Dropdown] Remove Include Filter`), `removeExcludeFilterAction` (`[Filter Group Dropdown] Remove Exclude Filter`)
- **New search UI action:** `setIsResourceRecommenderExpandedAction` (`[search] Set Is Resource Recommender Expanded ` — trailing space)
- **`EntityStateService` — new flat-field selectors:** `selectEntityId$`, `selectEntity$`, `selectWikiData$`, `selectWikiDataStatus$`, `selectRelatedDocsStatus$`, `selectRelatedEntitiesStatus$` plus Signal and Promise equivalents where applicable
- **API symmetry — every selector now has all three variants (Observable / Signal / Promise).** Added missing Signals and Promises across every state service so remotes can pick the shape that fits the call site:
  - `UserStateService`: `getUserState`, `getDecodedJwt`, `getUserName`, `getUserGroup`
  - `SearchStateService`: `docByIdSignal(id)` + Promises `getSearchMetaData`, `getSearchStatus`, `getTotalResults`, `getPageSize`, `isLoading`, `getSearchNotificationMsg`, `getPcAvailabilityToggleValue`, `getSearchInFullTextToggleValue`, `isSnackBarOpen`, `getDisplaySummary`, `isReportAProblemOpen`, `getCurrentSearchTerm`, `getSelectedSortBy`
  - `FilterStateService`: Promises `getFilterState`, `getResourceTypeFilter`, `isFiltersOpen`, `isRememberAll`
  - `ViewConfigStateService`: Signals `primoViewSignal`, `tilesSignal`, `institutionNameSignal` + Promises `getStatus`, `getPrimoView`, `getScopes`, `getTabs`, `getTiles`, `getNdeAddons`, `getInstitutionName`, `getInterfaceLanguage`
  - `EntityStateService`: Signals `wikiDataStatusSignal`, `relatedDocsStatusSignal`, `relatedEntitiesStatusSignal` + Promises `getWikiData`, `getWikiDataStatus`, `getRelatedDocsStatus`, `getRelatedEntitiesStatus`
  - `AccountStateService`: Signals `loansStatusSignal`, `requestsStatusSignal`, `finesStatusSignal` + Promises `getBlocksCounter`, `getFavoritesCounter`, `getLoansList`, `getRequestsList`, `getFinesList`, `getSearchHistoryList`, `getInstitutionsList`, `getLoansStatus`, `getRequestsStatus`, `getFinesStatus`

### Changed

- **`Doc.pnx.links.unpaywalllink`** renamed to **`linkunpaywall`** to match the host's current field name
- **`EntityStateService` rewritten to use the correct feature key** `state['linked-data-entity']` (was previously `state.linkedDataEntity` — latent bug since 2026.3.1)
- `EntityStateService.selectRelatedEntities$()` now returns `RelatedEntitiesMultiLangDataList[]` (host flattened state — entities are multi-language; remotes compose a language projection themselves)

### ⚠️ Breaking removals (confirmed by user before applying)

- **Removed `fetchUnpaywallLinksAction`** — the host no longer loads Unpaywall links asynchronously. The URL is now read inline from `Doc.pnx.links.linkunpaywall`.
- **Removed `Doc.unpaywallStatus`** — no async load happens, so there is no status to track.
- **Removed `EntityStateService.selectEntityViewModel$()`, `entityViewModelSignal()`, and `getEntityViewModel()`** — the host's linked-data-entity state was flattened; the composite `entityViewModel` field no longer exists as raw state. Remotes that need a language-mapped projection must compose it themselves from `selectEntity$`/`selectRelatedEntities$`/`selectWikiData$` using their own language selector.

### Documentation

- **README.md:** `EntityStateService` tables rewritten to reflect the new flat API; stale `entityViewModel` fields removed from `Quick start` snippets; SearchParams table updated with 4 new fields; Doc table shows `linkunpaywall` rename and removal of `unpaywallStatus`; Control table updated with `originatingSystem`/`originatingSystemId`; DecodedJwt updated with `selfRegistered`/`restrictedUser`; new `ControlledVocabulary`, `EsploroResearchFile`, `EsploroResearchLink`, `SearchWithinJournal` interfaces documented; ViewConfigData / SystemConfiguration additions documented; `EntityViewModel` / `BasicEntityData` / `EntityDetails` / `RelatedDocList` / `RelatedEntitiesMultiLangDataList` tables corrected to match the actual source shapes (previous entries had fabricated field names); Filter and Search UI actions tables updated with the three new actions; install-command version strings bumped to `2026.4.1`.
- **EXAMPLES.md:** Entity card example rewritten to use the new flat API and multi-language `EntityMultiLangData` shape, showing how to pick a language via `ViewConfigService.interfaceLanguageSignal()`.
- **README.md — API reference tables** for every `*StateService` updated to list the new Signal and Promise methods added by the symmetry pass.

## 2026.3.1 — 2026-03-24

### Added

- **New model: `analytics.model.ts`** — `EventsNames`, `PageNames`, `SearchTypes` const maps for consistent analytics tracking across remotes
- **New model: `entity.model.ts`** — `EntityType`, `EntityViewModel`, `EntityDetails`, `EntityThumbnail`, `BasicEntityData`, `EntityMultiLangData`, `RelatedDocList`, `RelatedEntitiesList`, linked-data API response types, AutoComplete entity models
- **New model: `view-config.model.ts`** — `ViewConfigData`, `SystemConfiguration` (140+ properties), `MappingTables` (50+ tables), `PrimoView`, `Scope`, `Tiles`, `FeatureFlags`, `NdeAddonData`, `SavedSearchInterface`, `AtozLanguage`, `SearchHeaderType`, and all supporting sub-interfaces
- **New model: `account.model.ts`** (partial) — `Counters`, `MenuOption`, `accountViewModel`, `LoanItem`, `FineItem`, `RequestItem`, `MappedRequestItem`, `MappedFineItem`, `FavoriteItem`, `MappedInstItem`, `SearchHistoryItem`, `CrossNetworkResponse` (excluded: `RequestOptions`, `NestedRequestOptions`, `PersonalDetailsInfo`)
- **New service: `ViewConfigStateService`** — read-only selectors for config, systemConfiguration, mappingTables, scopes, tabs, featureFlags, ndeAddons, institutionCode, vid, interfaceLanguage (Observable + Signal + Promise APIs)
- **New service: `EntityStateService`** — read-only selectors for entity view model, status, related docs, related entities (Observable + Signal + Promise APIs)
- **New service: `AccountStateService`** — read-only selectors for counters, loans, requests, fines, saved searches, search history, institutions (Observable + Signal + Promise APIs)
- **New filter actions:** `IncludeFilterButtonClickedAction`, `ExcludeFilterButtonClickedAction`, `applyMultiSelectFiltersAction`, `clearAllFiltersAction`, `resourceTypeFilterSelectedAction`, `setIsFiltersOpenAction`, `rememberAllChangeValueAction`
- **New search UI actions:** `setDisplaySummaryAction`, `setIsSnackBarOpenAction`, `setIsReportAProblemOpenAction`, `setPresentNotificationAction`, `pcAvailabilityToggleChanged`, `changePcAvailabilityToggleValue`, `searchInFullTextToggleChanged`, `changeSearchInFullTextToggleValue`
- **New `FilterGroupValue` interface** — exported from `shared-actions.ts` for multi-select filter dispatch
- **FilterStateService:** 7 new typed dispatch helpers — `includeFilter()`, `excludeFilter()`, `applyMultiSelectFilters()`, `clearAllFilters()`, `selectResourceType()`, `setFiltersOpen()`, `setRememberAll()`
- **SearchStateService:** 8 new Observable selectors, 8 new Signal selectors, 6 new typed dispatch helpers — `setDisplaySummary()`, `setIsSnackBarOpen()`, `setIsReportAProblemOpen()`, `toggleExpandMyResults()`, `toggleSearchInFullText()`, `saveCurrentSearchTerm()`

### Changed

- `SearchParams`: added optional `searchTerm` field
- `shared-actions.ts`: JSDoc safety comments added to all 37 exported action creators
- `shared-actions.ts`: added header comment block listing all intentionally excluded (unsafe) actions
- Version scheme changed from semver (`1.0.0`) to `YYYY.M.regenerateCount` (`2026.3.1`)

## 1.0.0

Initial release with Search, Filter, and User state slices.

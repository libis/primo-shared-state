import {LoadingStatus, LogoutReason} from "./state.const";

export const GUEST = 'GUEST';

export interface DecodedJwt {
  userName: string,
  displayName: string,
  userGroup: string,
  onCampus: boolean,
  signedIn: boolean,
  authenticationProfile: string,
  user: string,
  selfRegistered: boolean,
  restrictedUser: boolean,
  /**
   * Authentication system the session was established with (e.g. `SAML`, `CAS`,
   * `SOCIAL_VIA_ALMA`, `DEFAULT_EXT`). Required in the host's declaration; optional here so
   * remotes that build a `DecodedJwt` literal for `setDecodedJwt` keep compiling.
   */
  authenticationSystem?: string
}

/**
 * Server-persisted user preferences, mirrored into the `user` slice.
 *
 * Every field is optional because the host only populates the keys the ILS
 * actually returned; the index signature keeps forward compatibility with
 * settings this package does not yet name.
 */
export interface UserSettings {
  resultsBulkSize?: string;
  language?: string;
  saveSearchHistory?: string;
  useSearchHistory?: string;
  autoExtendMySession?: string;
  allowSavingMyResearchAssistanceSearchHistory?: string;
  email?: string;
  advanced_mode?: string;
  beacon022?: string;
  pr_discipline?: string;
  pr_enabled?: string;
  pr_recentness?: string;
  smsnumber?: string;
  /**
   * The patron's saved default sort. Written server-side by the host when the
   * `patrons_default_sort_nde` feature flag is on — read only; see the
   * `patronDefaultSortUpdateAction` exclusion note in `shared-actions.ts`.
   */
  patronsDefaultSort?: string;
  /**
   * Whether the patron opted in to multi-factor authentication (`'true'` / `'false'`),
   * new in 2026.12.1. Only meaningful when the view's MFA mode is `'suggest'` or
   * `'force'`. Read only: the host persists it server-side, and the action that writes it
   * (`saveMfaPreferenceAction`) is not exported; see `shared-actions.ts`.
   */
  mfaEnabled?: string;
  [key: string]: string | undefined;
}

export interface UserState {
  jwt: string | undefined,
  decodedJwt: DecodedJwt | undefined,
  status: LoadingStatus,
  isLoggedIn: boolean,
  loginFromState: string | undefined,
  userSettings: UserSettings | undefined;
  userSettingsStatus: LoadingStatus,
  /**
   * Status of the patron's last MFA-preference save (new in 2026.12.1). The host sets it
   * to `success` as soon as the toggle is written to the store, and back to `pending`
   * when user settings are (re)loaded or reset.
   */
  mfaPreferenceSaveStatus: LoadingStatus,
  logoutReason: LogoutReason | undefined
}

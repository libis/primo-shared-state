import {LoadingStatus} from "./state.const";
import {SafeHtml} from "@angular/platform-browser";
import {FilterType} from "./filter.model";
import {FeaturedResultsData} from "./featured-results.model";

export type stringBoolean= "N" | "Y";

export interface SearchParams {
  q: string,
  scope: string,
  skipDelivery?: stringBoolean,
  offset?: number,
  limit?: number,
  sort?: string,
  inst?: string,
  refEntryActive?: boolean,
  disableCache?: boolean,
  newspapersActive?: boolean,
  qInclude?: string[],
  qExclude?: string[],
  multiFacets?: string[],
  isRapido?: boolean,
  pfilter?: string,
  explain?: string,
  tab?: string,
  originalNLSquery?: string,
  isNLS?: boolean,
  mode?: string,
  isCDSearch?: boolean,
  pcAvailability?: boolean,
  searchInFulltextUserSelection?: boolean,
  newspapersSearch?:boolean,
  citationTrailFilterByAvailability? : boolean,
  isRAsearch?: boolean,
  isNaturalLanguageSearch?: boolean,
  featuredNewspapersIssnList?:string,
  journals?: string,
  databases?: string,
  entityName?: string,
  lang?:string,
  browseField?: string,
  fn?: string,
  searchWord?: string,
  browseParams?: string,
  isRelatedItems?: boolean,
  analyticAction?: string,
  conVoc?: boolean,
  authorityQuery?: string,        // Used for Authority search
  originatingSystem?: string,     // Used for Authority search
  originatingSystemId?: string,   // Used for Authority search
  /** Set by the host's search bar on a user-submitted query to request natural-language classification of the query. */
  classify?: boolean,
  /**
   * Lower bound on record date for saved-search alerts, format `yyyyMMddHHmmss`
   * (new in 2026.12.1). Set by the host when it runs a saved-search alert query.
   */
  fromDate?: string,
}

export interface SearchParamsWithStrParams   extends Omit<SearchParams, 'qInclude' | 'qExclude' | 'multiFacets'> {
  qInclude?: string;
  qExclude?: string;
  multiFacets?: string;
}

export type SearchMetaData = Omit<SearchData, 'docs'>;

export interface SearchData {
  beaconO22:  string;
  info:       Info;
  highlights: Highlights;
  docs:       Doc[];
  facets?:    Facet[];
  facetsCacheKey?: number;
  timelog:    Timelog;
  did_u_mean?:  string;
  expandedSearchAfterZeroResults?: boolean;
  /** Featured-results payload; present only when the scope has a featured-results bar configured. */
  featuredResultJson?: FeaturedResultsData;
  /** Natural-language-search interpretation of the query; present only when the backend classified the query as natural language. */
  nlsSearchObject?: NlsSearchObject;
  /** Whether the host should offer the embedded Research Assistant for this result set. */
  displayRA?: boolean;
}

export interface FullDisplayQueryParams {
  docid: string;
  context?: Context;
  adaptor?: Adaptor;
  isFrbr?: boolean;
  search_scope?: string;
  isHighlightedRecord?: boolean;
  tab?: string;
  vid?: string;
  state?: string;
  lang?: string;
  newspapersSearch?:boolean;
  authfulldisplay?: boolean;
  hideTopNavigation?: boolean;
}

export interface FullDisplayParams {
  docid: string;
  context?: Context;
  adaptor?: Adaptor;
  isFrbr?: boolean;
  scope?: string;
  isHighlightedRecord?: boolean;
  authfulldisplay?: boolean;
}

export interface Doc {
  context:   Context;
  adaptor:   Adaptor;
  "@id":     string;
  pnx:       Pnx;
  extras?:   Extras;
  enrichment?: Enrichment;
  thumbnailForCD?: ThumbnailForCD;
  delivery?: DocDelivery;
  expired?: boolean;
  /**
   * `true` once the host has re-fetched this record with `rapido=true` to pick up
   * `pnx.control.rapidosourcerecordid` (new in 2026.12.1), even when the re-fetch
   * found no source record id. Stops the host re-fetching it on every full-display open.
   */
  rapidoRefetched?: boolean;
  origRecordId?: string;
  registerUser?: string;          // indicator to show the register button
  otherInstDelivery?: DocDelivery; // deep-search: delivery data from another institution
}

export enum Adaptor {
  LocalSearchEngine = "Local Search Engine",
  PrimoCentral = "Primo Central",
  /** Host spelling (`search.model.ts` in the decompiled source). Prefer this member. */
  PrimoVeDeepSearch = "Primo VE Deep Search",
  /** @deprecated Casing alias kept for source compatibility — identical value to {@link Adaptor.PrimoVeDeepSearch}. */
  PrimoVEDeepSearch = "Primo VE Deep Search",
  EbscoLocal = "EbscoLocal",
  WorldCatLocal = 'WorldCatLocal',
  SummonLocal = 'SummonLocal',
  SearchWebhook = 'SearchWebhook',
  WebHook = 'WEBHOOK',
}

export enum Context {
  L = "L",
  PC = "PC",
  SP = "SP",
  U = "U",
  NP = "NP",
  v2v = "v2v",
  SearchWebhook = "SearchWebhook",
  WorldCat = "WorldCat",
  Ebsco = "Ebsco"
}

export interface ThumbnailForCD {
  link?: DeliveryLink[];
  hasD?: boolean;
}

export interface IEDeliveryRecord {
  recId: string;
  sharedDigitalCandidates: string[] | null;
}

export interface MergedDelivery {
  docDelivery: DocDelivery;
  recordId: string;
}

/**
 * @deprecated No longer defined or used by the Primo host (removed in the
 * October 2026 NDE extract). Kept so existing imports keep compiling; it will
 * be removed in a future release. Do not rely on it tracking host behaviour.
 */
export const SUPPORTED_ELECTRONIC_TYPES_FOR_DIGITAL_VIEWER = ["jpg", "tif", "tiff", "gif", "png", "pdf", "jp2","jpeg"];

export interface EsploroResearchFile {
  pid: string;
  fileName: string;
  size: string;
  format: string;
  fileType?: string;
  fileSupplemental?: boolean;
  description?: string;
  haveAccessRight: boolean;
  licenseName?: string;
  licenseUrl?: string;
  accessRightStatement?: string;
  accessRightDeniedNote?: string;
  embargoExpiryDate?: string;
}

export interface EsploroResearchLink {
  linkPid?: string;
  linkTitle?: string;
  linkURL: string;
  linkType?: string;
  linkSupplemental?: boolean;
  linkDescription?: string;
  linkLicenseName?: string;
  linkLicenseURL?: string;
  linkRights?: string;
  displayInViewer?: boolean;
}

export interface ElectronicService {
  adaptorid: string
  ilsApiId: string
  serviceUrl: string
  licenceExist: string
  packageName: string
  availiability: string
  authNote: string
  publicNote: string
  hasAccess: boolean
  serviceType: string
  registrationRequired: boolean
  numberOfFiles: number
  cdlItemAvailable: boolean
  cdl: boolean
  parsedAvailability: string[]
  licenceUrl: string
  relatedTitle: string;
  serviceDescription?: string;
  deniedNote?: string;
  fileType?: string;
  firstFileSize?: string;
  representationEntityType? : string
  contextServiceId? : string
  publicAccessModel?: string
  representationViewerServiceCode?: string
  displayInEmbedViewer?: boolean;
  /**
   * The representation opens in an external viewer (new in 2026.12.1). The host then
   * treats the service as non-CDL and never shows it in the embedded digital viewer.
   */
  displayExternalViewer?: boolean;
  fromNetwork?: boolean;
  filteredByAfGroups?: string;
  serviceNotAvailable?: string;
  serviceNotAvailableReason?: string;
  researchFileList?: EsploroResearchFile[];
  researchLinksList?: EsploroResearchLink[];
  collapse?: boolean;
  shouldDisplayInDigitalViewer?: boolean;
  /*
   * Controlled Digital Lending (CDL) session fields (new in 2026.11.1).
   * Written by the host's Delivery reducer when the patron starts, ends or
   * waits for a CDL viewing session on this service. Read-only for remotes.
   */
  ndeCdlMode?: CdlType;
  ndeCdlMessage?: string;
  ndeCdlSessionActive?: boolean;
  ndeCdlAvailableStatus?: string;
  /** Remaining CDL loan time as returned by the server (seconds, as a string). */
  ndeCdlRemainingTime?: string;
  triggerTimer?: boolean;
  /** Epoch milliseconds at which the active CDL session expires. */
  timerExpiresAt?: number;
  showTimer?: boolean;
  waitingListPosition?: string;
}

/**
 * Controlled Digital Lending (CDL) loan modes (new in 2026.11.1). Mirrors the
 * host's `CdlType` from `cdl-dialog.component.ts`.
 */
export const SHORT_TERM: "SHORT_TERM" = 'SHORT_TERM';
export const LONG_TERM: "LONG_TERM" = 'LONG_TERM';
export const NO_CDL: "NO_CDL" = 'NO_CDL';
export type CdlType = typeof SHORT_TERM | typeof LONG_TERM | typeof NO_CDL;

export interface AdditionalElectronicService {
  OpenURL: ElectronicService[]
  LinktorsrcOA: ElectronicService[]
  LinktorsrcNonOA: ElectronicService[]
  RelatedServices: ElectronicService[]
}

export interface DocDelivery {
  link?:                   DeliveryLink[];
  deliveryCategory:        string[];
  availability:            string[];
  availabilityLinks?:      string[];
  availabilityLinksUrl?:   string[];
  displayLocation:         boolean;
  additionalLocations:     boolean;
  physicalItemTextCodes:   string;
  feDisplayOtherLocations: boolean;
  displayedAvailability:   string;
  holding?:                Location[];
  almaOpenurl:             string;
  electronicServices?:     ElectronicService[];
  additionalElectronicServices?: AdditionalElectronicService
  recordInstitutionCode:   string;
  sharedDigitalCandidates: string[];
  hasD?:                   boolean;
  digitalAuxiliaryMode?:   boolean;
  bestlocation?:           Location;
  serviceMode?:            string[];
  consolidatedCoverage?:   string;
  isFilteredHoldings?:     boolean;
  physicalServiceId?:      string;
  recordOwner?:            string;
  GetIt1: GetIt1[];
  hideResourceSharing: boolean;
  almaInstitutionsList?: AlmaInstitutionsList[];
  filteredByGroupServices?: GroupServices[];
  hasFilteredServices?: string;
  electronicContextObjectId?: string;
  mayAlsoBeFoundAt?: MayAlsoBeFoundAtItem[];
  titleRequestableAtItemLevel?: boolean;
}

export interface AlmaInstitutionsList {
  availabilityStatus: string;
  envURL: string;
  getitLink: getitLink[];
  instCode: string;
  instId: string;
  instName: string;
}

export interface GroupServices{
  unitName: string;
  unitType: string;
  services: ElectronicService[];
  serviceStatus?: LoadingStatus;
}

export interface getitLink {
  linkRecordId: string;
  displayText: string;
}

export interface Location {
  organization:      string;
  libraryCode:       string;
  mainLocation:       string;
  subLocation:       string;
  callNumber:        string;
  availabilityStatus: string;
  ilsApiId?:          string;
  isValidUser?:       boolean;
  subLocationCode:   string;
  matchForHoldings?:  MatchForHolding[];
  holdId:            string;
  holKey:            string;
  stackMapUrl?:       string;
  relatedTitle?:      string;
  uniqId: string;
}

export interface MatchForHolding {
  matchOn:        string;
  holdingRecord:  string;
}

export interface Extras {
  citationTrails: CitationTrails;
  timesCited:     TimesCited;
}

export interface DeliveryLink {
  displayLabel?: string;
  linkType?: string;
  linkURL?: string;
  '@id'?: string;
  publicNote?: string
}

export interface CitationTrails {
  citing:  string[];
  citedby: string[];
}

export interface TimesCited {
  scopus?:     Scopus;
  wos?:        WebOfScience;
}

export interface  Scopus {
  citedRedId?:    string;
  extensionVal?:  string;
}

export interface WebOfScience {
  citedRedId?:    string;
  extensionVal?:  string;
  wosFinalLink?:  string;
}

export interface Pnx {
  display:   { [key: string]: string[] };
  control:   Control;
  addata:    { [key: string]: string[] };
  sort:      Sort;
  facets:    { [key: string]: string[] };
  links?:    Links;
  search?:  Search;
  delivery?: PnxDelivery;
}

export interface Control {
  sourcerecordid:   string[];
  recordid:         string[];
  sourceid:         string[] | string;
  originalsourceid: string[];
  gtiid?:           string[];
  sourcesystem:     Sourcesystem[];
  sourceformat:     Sourceformat[];
  score:            Array<number | string>;
  isDedup?:         boolean;
  save_score?:      number[];
  recordtype?:      string[];
  sourcetype?:      string[];
  pqid?:            string[];
  addsrcrecordid?:  string[];
  jstorid?:         string[];
  galeid?:          string[];
  attribute?:       string[];
  rapidosourcerecordid? : string[];
  networklinkedrecordid? : string[];
  colldiscovery?:   string[];
  originatingSystem?: string;
  originatingSystemId?: string;
}

export interface Search {
  recordid: string [];
  issn: string[];
  isbn: string[];
  title: string[];
  creatorcontrib: string[];
  crsid: string[];
  cdparentid: string[];
}

export enum Sourceformat {
  Marc21 = "MARC21",
  XML = "XML",
  ESPLORO = 'ESPLORO'
}

export enum Sourcesystem {
  Ils = "ILS",
  Other = "Other",
}

export interface PnxDelivery {
  fulltext:    string[];
  delcategory: string[];
  availabilityLinkUrl: string;
}

export interface Links {
  openurl:               string[];
  linktorsrc?:           string[];
  thumbnail:             string[];
  linktohtml:            string[];
  openurlfulltext:       string[];
  linktopdf?:            string[];
  docinsights?:          string[];
  backlink?:             string[];
  linktorsrcadditional?: string[];
  openurladditional?:    string[];
  linkunpaywall?:        string[];
}

export interface GetItLinks {
  '@id': string,
  adaptorid: string,
  displayText: string | null,
  getItTabText: string,
  ilsApiId: string,
  inst4opac: string,
  isLinktoOnline: boolean,
  link: string
}

export interface GetIt1 {
  category: string,
  links: GetItLinks[]
}

export interface RecordMainDetailsIfc {
  pnx: Pnx;
}

export interface Sort {
  title:        string[];
  author?:      string[];
  creationdate: string[];
}

export interface  Facets {
  beaconO22: string;
  facets:    Facet[];
}

export interface Facet {
  name:   string;
  values: FacetValue[];
}

export interface FacetValue {
  value: string;
  count: number;
  mergedLabel?:string[];
  deiData?: DeiData;
}

export interface DeiData {
  isDei?: boolean;
  deiNote?: SafeHtml;
}

export interface Highlights {
  general:        string[];
  creator:        string[];
  contributor:    string[];
  subject:        string[];
  title:          string[];
  addtitle:       string[];
  alttitle:       string[];
  vertitle:       string[];
  termsUnion:     string[];
  snippet:        string[];
}

export interface Info {
  totalResultsLocal: number;
  totalResultsPC:    number;
  total:             number;
  first:             number;
  last:              number;
  explain:           Explain;
  browseGap?:        number;
  hasMoreResults?:   boolean;
  controlledVocabulary?: ControlledVocabulary;
}

export interface ControlledVocabulary {
  errorMessages: string[];
}

export interface Explain {
  errorMessages : string[];
}

export interface Timelog {
  BUILD_RESULTS_RETRIVE_FROM_DB:                 string;
  CALL_SOLR_GET_IDS_LIST:                        string;
  RETRIVE_FROM_DB_COURSE_INFO:                   string;
  RETRIVE_FROM_DB_RECORDS:                       string;
  RETRIVE_FROM_DB_RELATIONS:                     string;
  PRIMA_LOCAL_INFO_FACETS_BUILD_DOCS_HIGHLIGHTS: string;
  PRIMA_LOCAL_SEARCH_TOTAL:                      string;
  PC_SEARCH_CALL_TIME:                           string;
  PC_BUILD_JSON_AND_HIGLIGHTS:                   string;
  PC_SEARCH_TIME_TOTAL:                          string;
  BUILD_BLEND_AND_CACHE_RESULTS:                 number;
  BUILD_COMBINED_RESULTS_MAP:                    number;
  COMBINED_SEARCH_TIME:                          number;
  PROCESS_COMBINED_RESULTS:                      number;
  FEATURED_SEARCH_TIME:                          number;
}

/**
 * Natural-language-search interpretation returned in `SearchData.nlsSearchObject`
 * when the backend classifies the user's query as natural language. Read-only:
 * produced server-side.
 */
export interface NlsSearchObject {
  originalUserQuery: string;
  booleanQuery: string;
  primoQuery: string;
  qInclude: string[];
  qExclude: string[];
  multiFacets: string[];
}

export interface Enrichment {
  virtualBrowseObject:    VirtualBrowseObject;
  bibVirtualBrowseObject: VirtualBrowseObject;
}

export interface VirtualBrowseObject {
  isVirtualBrowseEnabled: boolean;
  callNumber:             string;
  callNumberBrowseField:  string;
}

export type IgnoreMapSimpleString = {
  [key: string]: string;
}

export type IgnoreMapSimpleBoolean = {
  [key: string]: boolean;
}

export type IgnoreMapMulti = {
  [key: string]: number | string | string[] | undefined | null;
}

export enum CitationType {
  CITING = 'citing',
  CITEDBY = 'citedby'
}

export interface CitationTrailsTile {
  recordId: string;
  title:   string;
  author: string;
  type: string;
  frbrgroupid: string;
  seed_id: string;
}

export interface SeedsInfo {
  citationType: string,
  creator: string[],
  frbrGroupId: string,
  pnxId: string,
  title: string
}

export interface MayAlsoBeFoundAtItem {
  code: string;
  displayLabel: string;
  additionalLabel: string;
  linkType: string;
  linkURL: string;
  computedDisplayLabel: string;
  computedDisplayWords: string[];
}

export interface TopBarSelectedFilter {
  value: string;
  filterType?: FilterType;
  mergedLabel?: string[] | undefined;
}

export interface SearchWithinJournalContext {
  recordId: string;
  recordTitle: string;
}

export interface CourseInfo {
  fullCrsinfo: string;
  courseId?: string;
  courseCodeAndSection?: string;
  courseName?: string;
  publicationStatus?: string;
  courseInst?: string;
}

export interface CollectionRecordData {
  type?: string;
  collectionId?: string;
  institution?: string;
}

export interface RelatedCourse {
  name: string;
  link?: string;
  isLinkable: boolean;
}

export interface RelatedCollection {
  name: string;
  id: string;
}

export const MORE_FROM_THE_SAME_TYPE = {
  COURSE: 'course',
  COLLECTION: 'collection'
} as const;

export type MoreFromTheSameType =
  typeof MORE_FROM_THE_SAME_TYPE[keyof typeof MORE_FROM_THE_SAME_TYPE];

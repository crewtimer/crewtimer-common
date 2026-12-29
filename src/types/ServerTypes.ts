import { Entry } from './Entry';
import { KeyMap } from './KeyMap';

import { RMStation, RMConfigSummary } from './RMTypes';
export type RaceType = 'Sprint' | 'Head' | 'Info' | 'Pursuit';
export type ConfigSource = 'Local' | 'CrewTimer.com';

export interface PenaltyInfo {
  PenaltyCode: string;
  PenaltyComment: string;
  PenaltyLocation: string;
  PenaltyLocationCode: string;
  PenaltyQuantity: string;
  PenaltyTime: string;
}
export type LapStatus = 'TxPend' | 'TxActive' | 'Fail' | 'OK';

export interface DocAttachment {
  croppedImage: string;
  description: string;
  initialImage: string;
  name: string;
  State?: 'Deleted' | 'OK';
  Status?: LapStatus;
  uri: string;
  uuid: string;
}
export interface Lap extends Entry {
  Battery?: number;
  Docs?: DocAttachment[];
  Duplicate?: boolean;
  index?: number;
  keyid: string;
  PenaltyCode?: string;
  PenaltyComment?: string;
  PenaltyLocation?: string;
  PenaltyLocationCode?: string;
  PenaltyQuantity?: string;
  PenaltySeverity?: string;
  PenaltyTime?: string;
  Reporter?: string;
  SequenceNum?: number;
  Splits?: number;
  State?: 'Deleted' | string; // fixme - add other options
  stationType?: string;
  Status?: LapStatus;
  Time?: string; // Time the button was pressed
  Timestamp?: number; // Time of arrival on the server
  uuid: string;
}

export interface TxLapItem {
  data: Lap;
  op: 'store-lap';
  uuid: string;
}

export interface StopwatchConfig {
  clockTime: string;
  stopwatchTime: string;
  useStopwatchTimes: boolean;
}

/** An action which can be recorded at a tracking or penalty station */
export interface ActionConfig {
  description: string;
  trackingCd: string;
  /** Default quantity.  0 or undefined hides the quantity field on tracking stations. */
  defaultQty?: number;
  defaultSeverity?: number;
  time?: string;
  /** Omit the quantity when entering this code */
  hideQuantity?: boolean;
  /** Omit the location when entering this code */
  hideLocation?: boolean;
}

export interface ActionLocation {
  description: string;
  locationCd: string;
}

export interface TrackingStation {
  name: string;
  description?: string;
  trackingCd?: string;
  isNumeric?: boolean;
  defaultQty?: number;
  /** Codes offered by the station, the first is the default.  When present, used instead of the single code above. */
  codes?: ActionConfig[];
  locations?: ActionLocation[];
}

/** The exact codes and locations to offer when entering a penalty, to be used as is */
export interface PenaltyConfig {
  codes: ActionConfig[];
  locations?: ActionLocation[];
}

/** Public regatta settings */
export interface RegattaInfo {
  ClearTS: number;
  CombinedRaces?: string;
  CsvTimestamp?: string;
  CustomCodes?: string;
  DataSource?: string;
  Date: string;
  DayList: string[];
  Finished?: boolean;
  FlightRaces?: string[][];
  HandicapMultiplier?: string;
  HandicapType: string;
  HandicapNormalized: boolean;
  InfoText?: string;
  LiveConfig?: KeyMap;
  LogoURL?: string;
  Name: string;
  NtpServers?: string[];
  NumDays: string;
  PenaltyLocations?: string;
  /** When present, used instead of CustomCodes and PenaltyLocations. */
  PenaltyConfig?: PenaltyConfig;
  PointsEngine: string;
  PursuitGroupInterval?: number;
  RMConfig?: RMConfigSummary;
  RMPublishDisable: boolean;
  RaceType: RaceType;
  ResultWaypoints: string;
  ResultsPendOfficial?: boolean;
  ResultsPending?: boolean;
  Source: 'Local' | 'CrewTimer.com';
  Stations: RMStation[];
  Stopwatch?: StopwatchConfig;
  Title: string;
  Titles?: KeyMap<string>;
  TrackingStations?: TrackingStation[];
  Waypoints: string;
  FeeType?: string; // Fee | Test | NoFee
}

/** Private regatta settings
 * Stored as /regatta/<regatta>/settings/config
 */
export interface RegattaConfig extends RegattaInfo {
  DocUrl: string;
  MobileKey: string;
  MobilePins?: [{ pin: string; stationType: string }];
  CloudKey: string;
  Owner: string;
}

export interface QRCodeInfo {
  mobilePin: string;
  name: string;
  props: string; // base64 json object
  url: string;
  uuid: string;
}

export interface TimeSystem {
  [waypoint: string]: string /* alternate*/;
}
export interface TimeSystems {
  events: KeyMap<TimeSystem>;
  system: TimeSystem;
}

export interface ReloadResult {
  date: string; // ISO Date formatted
  status: string;
}

export interface ResultSummary {
  Date: string;
  FeeType: string;
  InfoText: string;
  Name: string;
  NumDays: string;
  NumEntries: number;
  Public: boolean;
  Title: string;
}

export interface AdminSummary extends ResultSummary {
  Owner: string;
  RaceType: string;
  Admins: string;
  Payment?: {
    invoiceId: string;
    updateTime: string;
  };
}

export interface DBSettings {
  config: RegattaConfig;
  entries: string; // copy of csv spreadsheet config

  timeSystems?: TimeSystems;
  qrcodes?: KeyMap<QRCodeInfo>;
}

/** This represents data stored as /regatta/<mobileID>/ */
export interface DBRegatta {
  lapdata: Lap[];
  lapdataTS?: number;
  settings: DBSettings;
  Payment?: {
    invoiceId: string;
    updateTime: string;
  };
}

/** Base regatta data plus some cooked fields used when calculating results */
export interface RegattaData extends DBRegatta {
  /** List of events for mobile results calculations. */
  eventList?: KeyMap[];
  timeSystems?: TimeSystems;
}

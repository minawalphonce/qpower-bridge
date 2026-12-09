export type StationStatus = 'available' | 'charging' | 'offline' | 'faulted';
export type ConnectorType = 'CCS2' | 'CHAdeMO' | 'Type2' | 'CCS1';
export type OcppVersion = '1.6' | '2.0.1';

export interface Connector {
  id: string;
  type: ConnectorType;
  maxKw: number;
  status: StationStatus;
  currentKw?: number;
  sessionId?: string;
}

export interface Station {
  id: string;
  name: string;
  address: string;
  city: string;
  country: string;
  lat: number;
  lng: number;
  connectors: Connector[];
  ocppVersion: OcppVersion;
  lastSeen: string;
}

export interface Session {
  id: string;
  stationId: string;
  connectorId: string;
  startTime: string;
  endTime?: string;
  energyKwh: number;
  cost: number;
  currency: string;
  rfidToken?: string;
  status: 'active' | 'completed' | 'stopped';
}

export interface Tariff {
  id: string;
  name: string;
  currency: string;
  pricePerKwh: number;
  pricePerMin?: number;
  idleFeePerMin?: number;
  validFrom: string;
  validTo?: string;
}

export interface RfidToken {
  id: string;
  uid: string;
  label: string;
  groupId?: string;
  active: boolean;
  createdAt: string;
}

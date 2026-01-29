export interface ExtractedData {
  dateTime: string;
  url: string;
  method: string;
  body: string;
}

export interface TraceLogData {
  log?: {
    url?: string;
    method?: string;
    body?: string;
  };
}

export interface TraceItem {
  data?: TraceLogData;
}

export interface HitSource {
  'sensedia.trace'?: string;
  'http.url'?: string;
  'http.method'?: string;
  '@timestamp'?: string;
  'sensedia.received_on_date'?: string;
  'date_received'?: string;
}

export interface Hit {
  _source: HitSource;
}

export interface JsonInput {
  hits?: {
    hits?: Hit[];
  };
}

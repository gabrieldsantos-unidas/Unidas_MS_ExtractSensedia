import { ExtractedData, JsonInput, TraceItem } from './types';

function formatDateTime(isoString: string): string {
  try {
    const date = new Date(isoString);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');

    return `${day}/${month}/${year} ${hours}:${minutes}:${seconds}`;
  } catch (e) {
    return isoString;
  }
}

export function parseJsonAndExtractData(jsonData: JsonInput): ExtractedData[] {
  const results: ExtractedData[] = [];

  if (!jsonData.hits?.hits) {
    return results;
  }

  for (const hit of jsonData.hits.hits) {
    const source = hit._source;

    let url = '';
    let method = '';
    let body = '';
    let dateTime = '';

    if (source['@timestamp']) {
      dateTime = formatDateTime(source['@timestamp']);
    } else if (source['sensedia.received_on_date']) {
      dateTime = formatDateTime(source['sensedia.received_on_date']);
    } else if (source['date_received']) {
      dateTime = formatDateTime(source['date_received']);
    }

    if (source['sensedia.trace']) {
      try {
        const traceArray: TraceItem[] = JSON.parse(source['sensedia.trace']);

        for (const traceItem of traceArray) {
          if (traceItem.data?.log) {
            const log = traceItem.data.log;
            if (log.url) url = log.url;
            if (log.method) method = log.method;
            if (log.body) body = log.body;

            if (url && method && body) {
              break;
            }
          }
        }
      } catch (e) {
        console.error('Error parsing sensedia.trace:', e);
      }
    }

    if (!url && source['http.url']) {
      url = source['http.url'];
    }
    if (!method && source['http.method']) {
      method = source['http.method'];
    }

    results.push({
      dateTime: dateTime || 'N/A',
      url: url || 'N/A',
      method: method || 'N/A',
      body: body || 'N/A'
    });
  }

  return results;
}

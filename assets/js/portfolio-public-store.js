/* Public, read-only Firestore query. The administrator SDK is loaded only in admin. */
import { firebaseConfig, firebaseConfigReady } from './firebase-config.js';

function decode(value) {
  if (!value || typeof value !== 'object') return null;
  if ('nullValue' in value) return null;
  if ('booleanValue' in value) return value.booleanValue === true;
  if ('stringValue' in value) return value.stringValue;
  if ('integerValue' in value) return Number(value.integerValue);
  if ('doubleValue' in value) return Number(value.doubleValue);
  if ('timestampValue' in value) return value.timestampValue;
  if ('arrayValue' in value) return (value.arrayValue.values || []).map(decode);
  if ('mapValue' in value) return decodeFields(value.mapValue.fields);
  return null;
}

function decodeFields(fields = {}) {
  return Object.fromEntries(Object.entries(fields).filter(([key]) => !['__proto__', 'constructor', 'prototype'].includes(key)).map(([key, value]) => [key, decode(value)]));
}

export async function loadPublishedRecords({ signal } = {}) {
  if (!firebaseConfigReady) throw new Error('공개 목록 연결 설정을 확인하지 못했습니다.');
  const endpoint = 'https://firestore.googleapis.com/v1/projects/' + encodeURIComponent(firebaseConfig.projectId) + '/databases/(default)/documents:runQuery?key=' + encodeURIComponent(firebaseConfig.apiKey);
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    cache: 'no-store',
    signal,
    body: JSON.stringify({
      structuredQuery: {
        from: [{ collectionId: 'portfolios' }],
        where: { fieldFilter: { field: { fieldPath: 'published' }, op: 'EQUAL', value: { booleanValue: true } } }
      }
    })
  });
  if (!response.ok) throw new Error('공개 목록에 연결하지 못했습니다. (' + response.status + ')');
  const rows = await response.json();
  if (!Array.isArray(rows) || rows.some(row => row?.error)) throw new Error('공개 목록 응답을 확인하지 못했습니다.');
  return rows.filter(row => row?.document?.name).map(row => ({
    ...decodeFields(row.document.fields),
    docId: row.document.name.split('/').pop()
  })).filter(record => record.published === true && ['work', 'visibility'].includes(record.recordType));
}

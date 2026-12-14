/* Portfolio publishing uses the existing administrator account and Firebase rules. */
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut
} from 'https://www.gstatic.com/firebasejs/12.16.0/firebase-auth.js';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  where,
  writeBatch
} from 'https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js';
import {
  getDownloadURL,
  ref as storageRef,
  uploadBytesResumable
} from 'https://www.gstatic.com/firebasejs/12.16.0/firebase-storage.js';
import { auth, db, storage, firebaseConfigReady, firebaseInitError } from './firebase-client.js';

export { auth };

const ADMIN_EMAIL = 'info@9works.kr';
const COLLECTION = 'portfolios';
const MAX_IMAGE_BYTES = 20 * 1024 * 1024;
const MAX_DOCUMENT_BYTES = 900 * 1024;
const PRIMARY_CATEGORIES = new Set([
  'branding', 'localbranding', 'package', 'detailpage', 'website',
  'system', 'content', 'editorial', 'ir', 'event', 'instagram'
]);
const IMAGE_TYPES = Object.freeze({
  'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/gif': 'gif'
});
const TEXT_FIELDS = Object.freeze({
  title: 200, client: 200, year: 60, subtitle: 600, scope: 1500,
  sidebarOverview: 2000, sidebarExecution: 2000,
  lead: 5000, summary: 18000, notice: 3000
});

function failure(code, message) {
  const error = new Error(message);
  error.code = 'portfolio/' + code;
  return error;
}

function requireConnection(needsStorage = false) {
  if (!firebaseConfigReady || firebaseInitError || !auth || !db || (needsStorage && !storage)) {
    throw failure('unavailable', '관리자 서비스에 연결할 수 없습니다. 잠시 후 다시 시도해 주세요.');
  }
}

export function isPortfolioAdmin(user = auth?.currentUser) {
  return Boolean(user && typeof user.email === 'string' && user.email.trim().toLowerCase() === ADMIN_EMAIL);
}

function requireAdmin(needsStorage = false) {
  requireConnection(needsStorage);
  if (!isPortfolioAdmin(auth.currentUser)) {
    throw failure('permission-denied', '포트폴리오를 관리하려면 기존 관리자 계정으로 로그인해 주세요.');
  }
}

function requireWriteAccess(needsStorage = false) {
  requireAdmin(needsStorage);
  if (globalThis.navigator?.onLine === false) {
    throw failure('offline', '인터넷 연결이 끊어져 저장을 시작하지 않았습니다. 연결 후 다시 시도해 주세요.');
  }
}

function workId(value) {
  const id = typeof value === 'string' ? value.trim() : '';
  if (!/^[a-z0-9][a-z0-9_-]{0,159}$/i.test(id)) {
    throw failure('invalid-id', '프로젝트 ID는 영문, 숫자, 하이픈, 밑줄로 160자 이내로 입력해 주세요.');
  }
  return id;
}

function text(value, name, limit, allowNumber = false) {
  if (value == null) return '';
  if (allowNumber && typeof value === 'number' && Number.isFinite(value)) value = String(value);
  if (typeof value !== 'string') throw failure('invalid-field', name + ' 항목은 텍스트로 입력해 주세요.');
  const result = value.replace(/\r\n?/g, '\n').replace(/\u0000/g, '').trim();
  if (result.length > limit) throw failure('field-too-long', name + ' 항목은 ' + limit + '자 이내로 입력해 주세요.');
  return result;
}

function safeUrl(value, name, allowHttp = false) {
  const result = text(value, name, 4096);
  if (!result) return '';
  if (/[\u0000-\u0020\u007f\\]/.test(result)) throw failure('invalid-url', name + ' 주소를 확인해 주세요.');
  const relative = result.startsWith('/') && !result.startsWith('//');
  if (!relative && !(allowHttp ? /^https?:\/\//i : /^https:\/\//i).test(result)) {
    throw failure('invalid-url', name + '에는 HTTPS 주소 또는 /로 시작하는 사이트 경로를 입력해 주세요.');
  }
  try {
    const parsed = new URL(result, 'https://9works.kr');
    if (parsed.username || parsed.password || !(allowHttp ? /^https?:$/ : /^https:$/).test(parsed.protocol)) throw new Error();
  } catch (_) {
    throw failure('invalid-url', name + ' 주소를 확인해 주세요.');
  }
  return result;
}

function stringArray(value, name, maxItems, maxLength, isFilter = false) {
  if (value == null) return [];
  if (!Array.isArray(value) || value.length > maxItems) {
    throw failure('invalid-field', name + ' 항목은 ' + maxItems + '개 이하의 목록이어야 합니다.');
  }
  const result = [];
  value.forEach(item => {
    const entry = text(item, name, maxLength);
    if (!entry) return;
    if (isFilter && !/^[a-z][a-z0-9_-]*$/.test(entry)) throw failure('invalid-category', '분류 키를 확인해 주세요.');
    if (!result.includes(entry)) result.push(entry);
  });
  return result;
}

function boolean(value, name) {
  if (value == null) return false;
  if (typeof value !== 'boolean') throw failure('invalid-field', name + ' 항목의 값을 확인해 주세요.');
  return value;
}

function imageRecords(value, name = '상세 이미지') {
  if (value == null) return [];
  if (!Array.isArray(value) || value.length > 200) throw failure('invalid-images', name + '는 200개 이하로 등록해 주세요.');
  return value.filter(item => item != null && item !== '').map(item => {
    const source = typeof item === 'string' ? item : item && typeof item === 'object' && !Array.isArray(item) ? item.src || item.url : null;
    const src = safeUrl(source, name);
    if (!src) throw failure('invalid-images', name + ' 주소를 확인해 주세요.');
    return { src, alt: typeof item === 'string' ? '' : text(item.alt, '이미지 설명', 500) };
  });
}

// Retain authored case sections as plain data. No executable or private helper fields are stored.
function plainData(value, depth = 0) {
  if (depth > 12) throw failure('invalid-sections', '상세 구성의 단계가 너무 많습니다.');
  if (value === undefined) return undefined;
  if (value === null || typeof value === 'boolean') return value;
  if (typeof value === 'string') {
    if (value.length > 30000) throw failure('field-too-long', '상세 구성의 텍스트가 너무 깁니다.');
    return value.replace(/\u0000/g, '');
  }
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (Array.isArray(value)) {
    if (value.length > 300) throw failure('invalid-sections', '상세 구성의 목록이 너무 깁니다.');
    return value.map(item => plainData(item, depth + 1)).filter(item => item !== undefined);
  }
  if (typeof value !== 'object') throw failure('invalid-sections', '상세 구성은 텍스트와 이미지 정보로 입력해 주세요.');
  const prototype = Object.getPrototypeOf(value);
  if (prototype !== null && Object.getPrototypeOf(prototype) !== null) throw failure('invalid-sections', '상세 구성의 형식을 확인해 주세요.');
  const result = {};
  const entries = Object.entries(value);
  if (entries.length > 80) throw failure('invalid-sections', '상세 구성의 항목이 너무 많습니다.');
  entries.forEach(([key, item]) => {
    if (key.startsWith('_') || ['constructor', 'prototype'].includes(key)) return;
    if (key.length > 100) throw failure('invalid-sections', '상세 구성의 항목 이름이 너무 깁니다.');
    const clean = plainData(item, depth + 1);
    if (clean !== undefined) result[key] = clean;
  });
  return result;
}

function sanitizeWork(value, forPublication = false) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw failure('invalid-work', '프로젝트 정보를 확인해 주세요.');
  const result = { id: workId(value.id) };
  Object.entries(TEXT_FIELDS).forEach(([key, limit]) => { result[key] = text(value[key], key, limit, key === 'year'); });
  result.primaryCategory = text(value.primaryCategory, '대표 분류', 60);
  if (result.primaryCategory && !PRIMARY_CATEGORIES.has(result.primaryCategory)) throw failure('invalid-category', '대표 분류를 다시 선택해 주세요.');
  result.filters = stringArray(value.filters, '분류', 30, 60, true);
  if (result.primaryCategory && !result.filters.includes(result.primaryCategory)) result.filters.unshift(result.primaryCategory);
  result.thumbnail = safeUrl(value.thumbnail, '대표 이미지');
  result.images = imageRecords(value.images);
  result.liveUrl = safeUrl(value.liveUrl, '사이트', true);
  result.keywords = stringArray(value.keywords, '검색어', 50, 100);
  result.featured = boolean(value.featured, '주요 포트폴리오');
  result.homeFeatured = boolean(value.homeFeatured, '메인 노출');
  result.preserveLegacyContent = boolean(value.preserveLegacyContent, '기존 상세 유지');
  result.sortOrder = value.sortOrder == null ? 1000 : value.sortOrder;
  if (typeof result.sortOrder !== 'number' || !Number.isFinite(result.sortOrder) || Math.abs(result.sortOrder) > 1000000) {
    throw failure('invalid-order', '정렬 순서는 -1000000부터 1000000 사이의 숫자로 입력해 주세요.');
  }
  if (value.sections !== undefined) {
    if (!Array.isArray(value.sections) || value.sections.length > 100) throw failure('invalid-sections', '상세 구성은 100개 이하의 섹션으로 입력해 주세요.');
    result.sections = plainData(value.sections);
    result.sections.forEach(section => {
      if (!section || typeof section !== 'object' || Array.isArray(section)) throw failure('invalid-sections', '상세 섹션의 형식을 확인해 주세요.');
      if (section.images !== undefined) section.images = imageRecords(section.images, '섹션 이미지');
    });
  }
  if (forPublication && (!result.title || !result.primaryCategory || !result.thumbnail)) {
    throw failure('required-field', '게시하려면 프로젝트명, 대표 분류, 대표 이미지를 입력해 주세요.');
  }
  if (new TextEncoder().encode(JSON.stringify(result)).length > MAX_DOCUMENT_BYTES) throw failure('document-too-large', '프로젝트 정보가 너무 큽니다. 이미지 파일은 업로드한 주소로 등록해 주세요.');
  return result;
}

function reference(type, id) {
  return doc(db, COLLECTION, type + '--' + id);
}

async function priorCreation(ref) {
  const previous = await getDoc(ref);
  return previous.exists() ? previous.data().createdAt || serverTimestamp() : serverTimestamp();
}

export async function login(email, password) {
  requireConnection();
  const account = typeof email === 'string' ? email.trim().toLowerCase() : '';
  if (account !== ADMIN_EMAIL) throw failure('permission-denied', '기존 관리자 계정으로 로그인해 주세요.');
  if (typeof password !== 'string' || !password) throw failure('missing-password', '비밀번호를 입력해 주세요.');
  const credential = await signInWithEmailAndPassword(auth, account, password);
  if (!isPortfolioAdmin(credential.user)) {
    await signOut(auth);
    throw failure('permission-denied', '관리자 권한을 확인할 수 없습니다.');
  }
  return credential.user;
}

export async function logout() {
  requireConnection();
  await signOut(auth);
}

export function watchAuth(callback) {
  requireConnection();
  if (typeof callback !== 'function') throw new TypeError('watchAuth requires a callback');
  return onAuthStateChanged(auth, user => callback(user), error => callback(null, error));
}

export async function loadAdminRecords() {
  requireAdmin();
  const snapshot = await getDocs(collection(db, COLLECTION));
  requireAdmin();
  return snapshot.docs.map(item => ({ ...item.data(), docId: item.id }));
}

export async function loadPublishedRecords() {
  requireConnection();
  const snapshot = await getDocs(query(collection(db, COLLECTION), where('published', '==', true)));
  return snapshot.docs.map(item => ({ ...item.data(), docId: item.id }));
}

export async function saveDraft(work) {
  requireWriteAccess();
  const clean = sanitizeWork(work);
  const ref = reference('draft', clean.id);
  const createdAt = await priorCreation(ref);
  requireWriteAccess();
  const batch = writeBatch(db);
  batch.set(ref, { ...clean, recordType: 'draft', draftStatus: 'draft', published: false, createdAt, updatedAt: serverTimestamp() });
  await batch.commit();
  return { ...clean, published: false };
}

async function setPublication(work, published) {
  requireWriteAccess();
  const clean = sanitizeWork(work, published);
  const workRef = reference('work', clean.id);
  const draftRef = reference('draft', clean.id);
  const visibilityRef = reference('visibility', clean.id);
  const [workCreatedAt, draftCreatedAt] = await Promise.all([priorCreation(workRef), priorCreation(draftRef)]);
  requireWriteAccess();
  const batch = writeBatch(db);
  batch.set(workRef, { ...clean, recordType: 'work', published, createdAt: workCreatedAt, updatedAt: serverTimestamp() });
  batch.set(draftRef, { ...clean, recordType: 'draft', draftStatus: published ? 'synced' : 'draft', published: false, createdAt: draftCreatedAt, updatedAt: serverTimestamp() });
  // This public document contains no draft text or images. It can hide a legacy static fallback.
  batch.set(visibilityRef, { recordType: 'visibility', published: true, workId: clean.id, hidden: !published, updatedAt: serverTimestamp() });
  await batch.commit();
  return { ...clean, published };
}

export const publishWork = work => setPublication(work, true);
export const unpublishWork = work => setPublication(work, false);

function uniqueFileId() {
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();
  if (!globalThis.crypto?.getRandomValues) throw failure('upload-unavailable', '이 브라우저에서는 파일을 업로드할 수 없습니다. 최신 브라우저로 다시 시도해 주세요.');
  return Array.from(globalThis.crypto.getRandomValues(new Uint8Array(16)), byte => byte.toString(16).padStart(2, '0')).join('');
}

async function validateImage(file) {
  if (!file || typeof file !== 'object' || typeof file.slice !== 'function' || typeof file.arrayBuffer !== 'function') {
    throw failure('invalid-file', '업로드할 이미지 파일을 선택해 주세요.');
  }
  const extension = IMAGE_TYPES[file.type];
  if (!extension || /\.svgz?$/i.test(String(file.name || ''))) throw failure('invalid-image-type', 'JPG, PNG, WebP, GIF 이미지만 업로드할 수 있습니다.');
  if (!Number.isFinite(file.size) || file.size <= 0 || file.size >= MAX_IMAGE_BYTES) throw failure('image-too-large', '이미지는 0바이트보다 크고 20MB보다 작아야 합니다.');
  const bytes = new Uint8Array(await file.slice(0, 16).arrayBuffer());
  const ascii = (start, end) => String.fromCharCode(...bytes.slice(start, end));
  const matches = file.type === 'image/png' ? [137, 80, 78, 71, 13, 10, 26, 10].every((byte, index) => bytes[index] === byte)
    : file.type === 'image/jpeg' ? bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255
    : file.type === 'image/gif' ? ['GIF87a', 'GIF89a'].includes(ascii(0, 6))
    : ascii(0, 4) === 'RIFF' && ascii(8, 12) === 'WEBP';
  if (!matches) throw failure('invalid-image-content', '이미지의 실제 형식과 파일 정보가 일치하지 않습니다. 원본 이미지로 다시 시도해 주세요.');
  return extension;
}

export async function uploadPortfolioImage(file, id, onProgress) {
  requireWriteAccess(true);
  const projectId = workId(id);
  const extension = await validateImage(file);
  requireWriteAccess(true);
  const path = 'public/portfolio/' + projectId + '/' + uniqueFileId() + '.' + extension;
  const name = String(file.name || 'image.' + extension).replace(/[\u0000-\u001f\u007f/\\]/g, '').slice(0, 240);
  const report = value => { if (typeof onProgress === 'function') { try { onProgress(value); } catch (_) { /* The upload continues if a UI progress callback fails. */ } } };
  report(0);
  const task = uploadBytesResumable(storageRef(storage, path), file, {
    contentType: file.type,
    cacheControl: 'public,max-age=31536000,immutable',
    customMetadata: { workId: projectId }
  });
  return new Promise((resolve, reject) => {
    let settled = false;
    let unwatch = () => {};
    const finish = (error, result) => {
      if (settled) return;
      settled = true;
      unwatch();
      if (error) reject(error); else resolve(result);
    };
    unwatch = onAuthStateChanged(auth, user => {
      if (!isPortfolioAdmin(user) && !settled) {
        task.cancel();
        finish(failure('permission-denied', '관리자 로그인이 종료되어 업로드를 중단했습니다.'));
      }
    });
    task.on('state_changed', snapshot => {
      if (!settled) report(snapshot.totalBytes ? Math.round(snapshot.bytesTransferred / snapshot.totalBytes * 100) : 0);
    }, error => finish(error), async () => {
      try {
        requireAdmin(true);
        const url = await getDownloadURL(task.snapshot.ref);
        report(100);
        finish(null, { url, path, name });
      } catch (error) { finish(error); }
    });
  });
}

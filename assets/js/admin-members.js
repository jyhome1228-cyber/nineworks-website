import { onAuthStateChanged } from 'https://www.gstatic.com/firebasejs/12.16.0/firebase-auth.js';
import {
  collection,
  deleteField,
  doc,
  onSnapshot,
  serverTimestamp,
  updateDoc
} from 'https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js';
import { auth, db, firebaseConfigReady, firebaseInitError } from './firebase-client.js';

const ADMIN_EMAIL = 'info@9works.kr';
const ROLE_LABELS = { client: 'CLIENT', creator: 'CREATOR', partner: 'PARTNER' };
const STATUS_LABELS = { active: 'ACTIVE', pending: 'PENDING', approved: 'APPROVED', blocked: 'BLOCKED' };

let memberCache = [];
let clientCache = [];
let activeRole = 'all';
let activeStatus = 'all';
let searchTerm = '';
let unsubscribeMembers = null;
let unsubscribeClients = null;

const escapeHTML = (value = '') => String(value)
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&#039;');

const normalizeRole = (role) => ['client', 'creator', 'partner'].includes(role) ? role : 'creator';
const normalizeStatus = (status, role = 'creator') => {
  if (['active', 'pending', 'approved', 'blocked'].includes(status)) return status;
  return role === 'partner' ? 'pending' : 'active';
};

const asDate = (value) => {
  if (!value) return null;
  if (typeof value.toDate === 'function') return value.toDate();
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
};

const formatDateTime = (value) => {
  const date = asDate(value);
  if (!date) return '-';
  return new Intl.DateTimeFormat('ko-KR', {
    timeZone: 'Asia/Seoul', year: '2-digit', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hour12: false
  }).format(date);
};

const memberSort = (a, b) => {
  const aTime = asDate(a.createdAt)?.getTime() || 0;
  const bTime = asDate(b.createdAt)?.getTime() || 0;
  return bTime - aTime;
};

const clientLabel = (client) => {
  const company = client.company || client.companyName || client.brand || client.clientName || client.name || '이름 없음';
  const contact = client.contactName || client.manager || client.ownerName || '';
  return contact ? `${company} · ${contact}` : company;
};

const safeWebsite = (value = '') => {
  const raw = String(value || '').trim();
  if (!/^https?:\/\//i.test(raw)) return '';
  return raw;
};

const statusOptions = (member) => {
  const role = normalizeRole(member.role);
  const current = normalizeStatus(member.status, role);
  const allowed = role === 'partner'
    ? [['pending', 'PENDING / 승인 대기'], ['approved', 'APPROVED / 승인'], ['blocked', 'BLOCKED / 차단']]
    : [['active', 'ACTIVE / 정상'], ['blocked', 'BLOCKED / 차단']];
  if (!allowed.some(([value]) => value === current)) allowed.unshift([current, STATUS_LABELS[current] || current.toUpperCase()]);
  return allowed.map(([value, label]) => `<option value="${value}"${current === value ? ' selected' : ''}>${label}</option>`).join('');
};

const clientOptions = (selectedId = '') => {
  const rows = clientCache
    .slice()
    .sort((a, b) => clientLabel(a).localeCompare(clientLabel(b), 'ko'))
    .map((client) => `<option value="${escapeHTML(client.id)}"${client.id === selectedId ? ' selected' : ''}>${escapeHTML(clientLabel(client))}</option>`);
  return [`<option value=""${selectedId ? '' : ' selected'}>미연결</option>`, ...rows].join('');
};

const memberSubline = (member) => {
  const role = normalizeRole(member.role);
  if (role === 'creator') return member.creatorType ? String(member.creatorType).toUpperCase() : 'CREATOR';
  if (role === 'partner') return member.partnerCategory ? String(member.partnerCategory).toUpperCase() : 'PARTNER';
  return '클라이언트';
};

const memberDetailHTML = (member) => {
  const role = normalizeRole(member.role);
  const website = safeWebsite(member.website);
  const base = `
    <div class="admin-member-detail-grid">
      <div><span>MEMBER ID</span><strong>${escapeHTML(member.id)}</strong></div>
      <div><span>PHONE</span><strong>${escapeHTML(member.phone || '-')}</strong></div>
      <div><span>ORGANIZATION</span><strong>${escapeHTML(member.organization || '-')}</strong></div>
      <div><span>JOINED</span><strong>${escapeHTML(formatDateTime(member.createdAt))}</strong></div>
    </div>`;

  if (role === 'client') return base;

  if (role === 'partner') {
    return `${base}
      <div class="admin-member-extra"><span>PARTNER CATEGORY</span><strong>${escapeHTML(member.partnerCategory || '-')}</strong>${website ? `<a href="${escapeHTML(website)}" target="_blank" rel="noopener">WEBSITE / PORTFOLIO ↗</a>` : '<em>등록된 웹사이트 없음</em>'}</div>`;
  }

  return `${base}<div class="admin-member-extra"><span>CREATOR TYPE</span><strong>${escapeHTML(member.creatorType || '-')}</strong><em>Student / Designer / Planner / Developer / Other</em></div>`;
};

const memberRowHTML = (member) => {
  const role = normalizeRole(member.role);
  const status = normalizeStatus(member.status, role);
  const organization = member.organization || '소속 미입력';
  return `<article class="admin-member-row" data-member-id="${escapeHTML(member.id)}">
    <div class="admin-member-row__top">
      <div class="admin-member-row__identity"><strong>${escapeHTML(member.name || '이름 미입력')}</strong><span>${escapeHTML(member.email || '-')}</span></div>
      <div class="admin-member-row__role"><span class="admin-member-badge admin-member-badge--${role}">${ROLE_LABELS[role]}</span><small>${escapeHTML(memberSubline(member))}</small></div>
      <div class="admin-member-row__org"><strong>${escapeHTML(organization)}</strong><span>${escapeHTML(member.phone || '-')}</span></div>
      <div class="admin-member-row__date"><span>JOINED</span><strong>${escapeHTML(formatDateTime(member.createdAt))}</strong></div>
      <select class="admin-member-status admin-member-status--${status}" data-member-status="${escapeHTML(member.id)}" aria-label="회원 상태">${statusOptions(member)}</select>
    </div>
    <details><summary>회원 상세</summary>${memberDetailHTML(member)}</details>
  </article>`;
};

const counts = () => memberCache.reduce((result, member) => {
  const role = normalizeRole(member.role);
  const status = normalizeStatus(member.status, role);
  result.total += 1;
  result[role] += 1;
  if (status === 'pending') result.pending += 1;
  return result;
}, { total: 0, client: 0, creator: 0, partner: 0, pending: 0 });

const filteredMembers = () => memberCache.filter((member) => {
  const role = normalizeRole(member.role);
  const status = normalizeStatus(member.status, role);
  if (activeRole !== 'all' && role !== activeRole) return false;
  if (activeStatus !== 'all' && status !== activeStatus) return false;
  if (!searchTerm) return true;
  const haystack = [
    member.name, member.email, member.organization, member.phone, member.creatorType,
    member.partnerCategory, member.website, member.role, member.status, member.clientId
  ].join(' ').toLowerCase();
  return haystack.includes(searchTerm);
});

const syncFilterButtons = () => {
  document.querySelectorAll('[data-member-role-filter]').forEach((button) => button.classList.toggle('is-active', button.dataset.memberRoleFilter === activeRole));
  document.querySelectorAll('[data-member-status-filter]').forEach((button) => button.classList.toggle('is-active', button.dataset.memberStatusFilter === activeStatus));
};

const renderMembers = () => {
  const summary = counts();
  Object.entries(summary).forEach(([key, value]) => {
    const node = document.querySelector(`[data-member-stat="${key}"]`);
    if (node) node.textContent = String(value);
  });

  syncFilterButtons();
  const items = filteredMembers();
  const total = document.querySelector('[data-member-filter-total]');
  const list = document.querySelector('[data-member-list]');
  if (total) total.textContent = `${items.length} MEMBERS`;
  if (!list) return;
  list.innerHTML = items.length
    ? items.map(memberRowHTML).join('')
    : '<div class="admin-empty-live">조건에 맞는 회원이 없습니다.</div>';
};

const renderLoadError = (message) => {
  const list = document.querySelector('[data-member-list]');
  if (list) list.innerHTML = `<div class="admin-empty-live">${escapeHTML(message)}</div>`;
};

const stopStreams = () => {
  if (unsubscribeMembers) unsubscribeMembers();
  if (unsubscribeClients) unsubscribeClients();
  unsubscribeMembers = null;
  unsubscribeClients = null;
  memberCache = [];
  clientCache = [];
  renderMembers();
};

const startStreams = () => {
  if (unsubscribeMembers || !db) return;
  unsubscribeMembers = onSnapshot(collection(db, 'members'), (snapshot) => {
    memberCache = snapshot.docs.map((item) => ({ id: item.id, ...item.data() })).sort(memberSort);
    magazineMembersReady=true;renderMembers();renderMagazine();
  }, (error) => {
    magazineMembersReady=false;renderMagazine();console.error('[NINEWORKS Admin Members] member stream failed', error);
    renderLoadError('회원 데이터를 불러오지 못했습니다. Firebase Rules 배포 상태를 확인해 주세요.');
  });


};

const setMemberStatus = async (memberId, status, select) => {
  if (!db || !memberId) return;
  select.disabled = true;
  try {
    await updateDoc(doc(db, 'members', memberId), { status, updatedAt: serverTimestamp() });
  } catch (error) {
    console.error('[NINEWORKS Admin Members] status update failed', error);
    window.alert('회원 상태 변경에 실패했습니다. Firebase Rules를 확인해 주세요.');
  } finally {
    select.disabled = false;
  }
};

const setClientLink = async (memberId, clientId, select) => {
  if (!db || !memberId) return;
  select.disabled = true;
  try {
    const patch = clientId
      ? { clientId, clientLinkedAt: serverTimestamp(), updatedAt: serverTimestamp() }
      : { clientId: deleteField(), clientLinkedAt: deleteField(), updatedAt: serverTimestamp() };
    await updateDoc(doc(db, 'members', memberId), patch);
  } catch (error) {
    console.error('[NINEWORKS Admin Members] client link update failed', error);
    window.alert('클라이언트 연결 변경에 실패했습니다.');
  } finally {
    select.disabled = false;
  }
};

const bindControls = () => {
  document.addEventListener('click', (event) => {
    const roleButton = event.target.closest('[data-member-role-filter]');
    if (roleButton) {
      activeRole = roleButton.dataset.memberRoleFilter || 'all';
      renderMembers();
      return;
    }

    const statusButton = event.target.closest('[data-member-status-filter]');
    if (statusButton) {
      activeStatus = statusButton.dataset.memberStatusFilter || 'all';
      renderMembers();
      return;
    }

    const summaryButton = event.target.closest('[data-member-summary]');
    if (summaryButton) {
      const value = summaryButton.dataset.memberSummary || 'all';
      if (value === 'pending') {
        activeRole = 'partner';
        activeStatus = 'pending';
      } else {
        activeRole = ['client', 'creator', 'partner'].includes(value) ? value : 'all';
        activeStatus = 'all';
      }
      document.querySelector('[data-admin-tab="members"]')?.click();
      renderMembers();
    }
  });

  document.querySelector('[data-member-search]')?.addEventListener('input', (event) => {
    searchTerm = String(event.target.value || '').trim().toLowerCase();
    renderMembers();
  });

  document.addEventListener('change', (event) => {
    const statusSelect = event.target.closest('[data-member-status]');
    if (statusSelect) {
      setMemberStatus(statusSelect.dataset.memberStatus, statusSelect.value, statusSelect);
      return;
    }
    const clientSelect = event.target.closest('[data-member-client-link]');
    if (clientSelect) setClientLink(clientSelect.dataset.memberClientLink, clientSelect.value, clientSelect);
  });
};

let magazineUnsub=null,magazineRows=[],magazineReady=false,magazineMembersReady=false;
const eligibleMagazine=()=>magazineRows.filter(x=>x.state==='subscribed'&&x.consentVersion==='monthly-magazine-v1'&&x.email&&memberCache.some(m=>m.id===x.uid&&String(m.email).toLowerCase()===String(x.email).toLowerCase()&&m.status!=='blocked'));
const magazineRequests=()=>magazineRows.filter(x=>x.state==='requested'&&x.consentVersion==='monthly-magazine-v1'&&x.email&&x.uid===x.docId).sort((a,b)=>(asDate(b.updatedAt)?.getTime()||0)-(asDate(a.updatedAt)?.getTime()||0));
function drawMagazineRequests(node,rows){
 if(!node)return;
 node.replaceChildren();
 if(!magazineReady){node.textContent='구독 신청 정보를 불러오는 중이거나 연결하지 못했습니다.';return;}
 if(!rows.length){node.textContent='접수된 구독 신청이 없습니다.';return;}
 for(const row of rows){
  const member=memberCache.find(m=>m.id===row.uid&&String(m.email||'').toLowerCase()===String(row.email).toLowerCase());
  const item=document.createElement('article');item.className='nw-magazine-request';
  const identity=document.createElement('div'),name=document.createElement('strong'),email=document.createElement('span');
  name.textContent=member?.name||'회원';email.textContent=row.email;identity.append(name,email);
  const date=document.createElement('time');date.textContent=formatDateTime(row.updatedAt);const dateValue=asDate(row.updatedAt);if(dateValue)date.dateTime=dateValue.toISOString();
  const status=document.createElement('span');status.className='nw-magazine-request-status';status.textContent=member?.status==='blocked'?'이용 제한 회원':'신청 접수';
  item.append(identity,date,status);node.append(item);
 }
}
function renderMagazine(){
 const count=document.querySelector('[data-magazine-count]'),button=document.querySelector('[data-magazine-export]');
 const dashboard=document.querySelector('[data-magazine-dashboard-count]'),nav=document.querySelector('[data-magazine-nav-count]');
 if(!count||!button)return;
 const active=eligibleMagazine(),pending=magazineRequests();
 const ready=magazineReady&&magazineMembersReady;
 count.textContent=magazineReady?'구독 신청 '+pending.length+'명 · 기존 인증 구독자 '+(ready?active.length+'명':'확인 중'):'구독 정보를 불러오지 못했거나 연결 중입니다.';
 if(magazineReady&&String(auth?.currentUser?.email||'').toLowerCase()===ADMIN_EMAIL)window.NW_ADMIN_MAGAZINE_COUNTS={pending:pending.length};else delete window.NW_ADMIN_MAGAZINE_COUNTS;window.dispatchEvent(new Event('nw-admin-magazine-metrics'));
 if(dashboard)dashboard.textContent=magazineReady?'구독 신청 '+pending.length+'명':'구독 신청 확인 중';
 if(nav){nav.hidden=!magazineReady||!pending.length;nav.textContent=String(pending.length);}
 button.disabled=!ready||!active.length;
 drawMagazineRequests(document.querySelector('[data-magazine-list]'),pending);
 drawMagazineRequests(document.querySelector('[data-magazine-recent]'),pending.slice(0,5));
}
function startMagazine(){
 if(magazineUnsub)return;
 magazineUnsub=onSnapshot(collection(db,'magazineSubscriptions'),snap=>{magazineRows=snap.docs.map(x=>({...x.data(),docId:x.id}));magazineReady=true;renderMagazine()},()=>{magazineRows=[];magazineReady=false;renderMagazine()});
}
function stopMagazine(){magazineUnsub?.();magazineUnsub=null;magazineReady=false;magazineMembersReady=false;magazineRows=[];renderMagazine();}
document.querySelector('[data-magazine-export]')?.addEventListener('click',()=>{
 if(!magazineReady||!magazineMembersReady||String(auth?.currentUser?.email||'').toLowerCase()!==ADMIN_EMAIL)return;
 const active=eligibleMagazine();
 const cell=v=>'"'+String(v??'').replace(/^([\s]*[=+@-])/,"'$1").replace(/"/g,'""')+'"';
 const lines=[['이메일','수신 동의 변경일'],...active.map(x=>[x.email,x.updatedAt?.toDate?.().toISOString()||''])];
 const url=URL.createObjectURL(new Blob(['\uFEFF'+lines.map(row=>row.map(cell).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}));
 const link=document.createElement('a');link.href=url;link.download='nineworks-magazine-subscribers.csv';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
});

bindControls();

if (!firebaseConfigReady || firebaseInitError || !auth || !db) {
  renderLoadError('Firebase 연결 설정을 확인해 주세요.');
} else {
  onAuthStateChanged(auth, (user) => {
    const isAdmin = String(user?.email || '').toLowerCase() === ADMIN_EMAIL;
    if (isAdmin) {startStreams();startMagazine();}
    else {stopStreams();stopMagazine();}
  });
}

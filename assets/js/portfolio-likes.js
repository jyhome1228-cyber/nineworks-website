export const LIKE_KEY='nw.portfolio.likes.v1';
const validId=id=>typeof id==='string'&&/^[a-z0-9][a-z0-9_-]{0,159}$/.test(id);
function read(){try{const x=JSON.parse(localStorage.getItem(LIKE_KEY)||'{}');return x&&typeof x==='object'&&!Array.isArray(x)?x:{}}catch{return {}}}
function safeLink(url){try{const u=new URL(url,location.origin);return u.origin===location.origin&&/^\/(portfolio(?:-detail)?\.html)$/.test(u.pathname)?u.pathname+u.search+u.hash:''}catch{return ''}}
function safeImage(url){try{const u=new URL(url,location.origin);return ['http:','https:'].includes(u.protocol)&&url?u.href:''}catch{return ''}}
export function likeState(id){return validId(id)&&Object.prototype.hasOwnProperty.call(read(),id)?read()[id]?.active===true:null}
export function likedWorks(){return Object.values(read()).filter(p=>p&&p.active===true&&validId(p.id)&&safeLink(p.url)).map(p=>({...p,url:safeLink(p.url),image:safeImage(p.image)})).sort((a,b)=>b.at-a.at)}
export function setLiked(item,active){if(!validId(item.id))throw Error('Invalid project');const data=read(),old=data[item.id]||{};const url=safeLink(item.url||old.url)||'/portfolio-detail.html?work='+encodeURIComponent(item.id);data[item.id]={id:item.id,title:String(item.title||old.title||item.id),image:safeImage(item.image||old.image),url,active:!!active,at:active?Date.now():old.at||0};localStorage.setItem(LIKE_KEY,JSON.stringify(data));window.dispatchEvent(new CustomEvent('nw:likes',{detail:{id:item.id}}))}

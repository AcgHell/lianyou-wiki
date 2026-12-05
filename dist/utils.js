export const STORAGE_KEY='renyou-wiki-personal-v1';
export function escapeHTML(value){return String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
export function normalized(s){return String(s??'').toLowerCase().replace(/[\s\u3000，。！？、“”‘’·：:；;（）()【】\[\]]/g,'');}
export function queryTerms(q,aliases=[]){
 const n=normalized(q);if(!n)return[];
 const spaces=String(q).trim().split(/\s+/).map(normalized).filter(Boolean);if(spaces.length>1)return spaces;
 const candidates=[...aliases,'生日','积分','余额','未闭账','两条命','两次死亡','性格','习惯','能力','喜好','初次登场','上低音号','萨克斯','全国赛'].filter(x=>x&&n.includes(normalized(x))).sort((a,b)=>b.length-a.length);
 for(const a of candidates){const k=normalized(a);if(k.length>=2&&n.includes(k)&&n!==k){const rest=n.replace(k,'');if(rest)return[k,rest];}}
 return[n];
}
export function matchesQuery(hay,q,aliases=[]){const n=normalized(hay);const exact=normalized(q);return!exact||n.includes(exact)||queryTerms(q,aliases).every(x=>n.includes(x));}
export function validPersonal(raw,allowedKeys=null){
 if(!raw||typeof raw!=='object'||Array.isArray(raw)||raw.schemaVersion!==1)throw new Error('这不是恋游百科的个人记录备份。');
 function rows(input){if(!Array.isArray(input))return[];return input.slice(0,2000).filter(x=>x&&typeof x.key==='string'&&x.key.length<180&&typeof x.href==='string'&&/^#\/[a-z]+(?:\/[A-Za-z0-9_-]+)?(?:\?[^<>"\\]*)?$/.test(x.href)&&typeof x.title==='string'&&x.title.length<=250&&(!allowedKeys||allowedKeys.has(x.key))).map(x=>({key:x.key,title:x.title,href:x.href,type:String(x.type||'词条').slice(0,30),at:typeof x.at==='string'?x.at:''}));}
 return{schemaVersion:1,bookmarks:rows(raw.bookmarks),recent:rows(raw.recent).slice(0,50),settings:{theme:raw.settings?.theme==='dark'?'dark':'light',fontSize:[16,18,20,22].includes(Number(raw.settings?.fontSize))?Number(raw.settings.fontSize):18},updatedAt:String(raw.updatedAt||'')};
}
export function defaultPersonal(){return{schemaVersion:1,bookmarks:[],recent:[],settings:{theme:'light',fontSize:18},updatedAt:''};}

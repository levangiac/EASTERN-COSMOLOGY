/**
 * Sinh docs/thap-duc/BAN-DUYET.html: bản đọc duyệt phần luận 64 quẻ, mở thẳng bằng trình duyệt.
 * Gồm bốn đoạn luận, Vì sao, sáu hào, căn cứ (chữ Hán, nghĩa Việt, tên nguồn), lời gợi ý, và các câu giảng cũ đã đổi so với commit 082d033 (trước đợt hiệu đính).
 * Chạy: npx tsx scripts/ban-duyet.ts
 */
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { HAN } from '../src/kinh/han';
import { LUAN_SAU, NHAN_GOI_Y, nguonCua, type DoanSau } from '../src/kinh/luan-sau';
import { DUC_VIET } from '../src/kinh/thap-duc';
import { VIET, type VietText } from '../src/kinh/viet';

const thu = mkdtempSync(join(tmpdir(), 'viet-cu-'));
let CU: VietText[];
try {
  const tep = join(thu, 'viet.ts');
  writeFileSync(tep, execFileSync('git', ['show', '082d033:src/kinh/viet.ts']));
  CU = ((await import(pathToFileURL(tep).href)) as { VIET: VietText[] }).VIET;
} finally { rmSync(thu, { recursive: true, force: true }); }

const ten = [...readFileSync(new URL('../src/kinh/viet.ts', import.meta.url), 'utf8').matchAll(/^ {2}\{ \/\/ (\d+) (.+)$/gm)].map((m) => m[2].trim());
if (ten.length !== 64) throw new Error(`Tên quẻ: ${ten.length}/64`);
const MUC = { cotLoi: 'Cốt lõi', tuong: 'Tượng', thoi: 'Thời', hao: 'Sáu hào' } as const;

const du = HAN.map((h, i) => {
  const n = i + 1, s = LUAN_SAU[n], l = DUC_VIET[n].luan, v = VIET[i], cu = CU[i];
  const can = (d: DoanSau) => d.can.map((c) => [nguonCua(n, c.han), c.han, c.viet]);
  const doi: string[][] = [];
  const so = (t: string, a?: string, b?: string) => { if (a !== b) doi.push([t, a ?? '', b ?? '']); };
  so('Ý chính', cu.y, v.y); so('Lời quẻ', cu.que, v.que); so('Đại tượng', cu.tuong, v.tuong);
  v.hao.forEach((x, k) => so(`Hào ${k + 1}`, cu.hao[k], x)); so('Dụng', cu.dung, v.dung);
  return {
    n, ten: ten[i], han: h.han, que: v.que,
    luan: (Object.keys(MUC) as (keyof typeof MUC)[]).map((k) => ({ t: MUC[k], v: l[k].v, can: l[k].can.map((c, j) => [nguonCua(n, c), c, s.nghia[k][j]]) })),
    viSao: { v: s.viSao.v, can: can(s.viSao) },
    hao: s.hao.map((x, k) => ({ t: `Hào ${k + 1}`, loi: v.hao[k], v: x.v, can: can(x) })),
    dung: s.dung && { t: 'Cả sáu hào cùng biến', loi: v.dung, v: s.dung.v, can: can(s.dung) },
    goiY: s.goiY, doi,
  };
});

const html = `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Bản duyệt luận 64 quẻ</title><style>
:root{color-scheme:light dark;--n:light-dark(#faf8f3,#191816);--c:light-dark(#24211c,#ece7dc);--m:light-dark(#6b6459,#a59d8f);--v:light-dark(#ddd6c8,#3a3732);--d:light-dark(#8a3324,#e0917f)}
*{box-sizing:border-box}body{margin:0;background:var(--n);color:var(--c);font:17px/1.65 Georgia,"Times New Roman",serif}
header{position:sticky;top:0;background:var(--n);border-bottom:1px solid var(--v);padding:10px 16px;display:flex;gap:8px;flex-wrap:wrap;align-items:center;z-index:1}
select,button,textarea{font:inherit;font-size:15px;color:inherit;background:transparent;border:1px solid var(--v);border-radius:6px;padding:6px 10px}select{max-width:100%}option{background:var(--n)}
main{max-width:720px;margin:auto;padding:16px 16px 80px}h1{font-size:28px;margin:12px 0 4px}h2{font-size:20px;margin:32px 0 8px;color:var(--d)}h3{font-size:17px;margin:22px 0 2px}p{margin:4px 0 8px}
.m{color:var(--m)}.nho{font-size:15px}details{margin:0 0 8px;font-size:15px}summary{cursor:pointer;color:var(--m)}ul{margin:6px 0;padding-left:18px}li{margin-bottom:8px}
.g{border:1px solid var(--v);border-radius:8px;padding:12px 16px;margin-top:32px}textarea{width:100%;min-height:80px;margin-top:8px}label{display:block;margin-top:8px}
</style></head><body><header><button id="t">Trước</button><select id="s" aria-label="Chọn quẻ"></select><button id="k">Sau</button><button id="c">Chép ghi chú</button><span id="d" class="m nho" role="status"></span></header><main id="m"></main>
<script type="application/json" id="du">${JSON.stringify(du).replace(/</g, '\\u003c')}</script><script>
const D=JSON.parse(document.getElementById('du').textContent),$=i=>document.getElementById(i),M=$('m');
const G=JSON.parse(localStorage.getItem('duyet-luan')||'{}'),luu=()=>{localStorage.setItem('duyet-luan',JSON.stringify(G));dem()};
const e=(t,x,c)=>{const o=document.createElement(t);if(x)o.textContent=x;if(c)o.className=c;return o};
const dem=()=>{$('d').textContent='Đã duyệt '+Object.values(G).filter(x=>x.ok).length+'/64'};
const can=a=>{const d=e('details');d.append(e('summary','Căn cứ ('+a.length+')'));const u=e('ul');for(const [ng,h,v] of a){const l=e('li');const b=e('span',h);b.lang='zh-Hant';l.append(e('span',ng+': ','m'),b,e('br'),v);u.append(l)}d.append(u);return d};
D.forEach(q=>{const o=e('option',q.n+'. '+q.ten);o.value=q.n;$('s').append(o)});
function ve(){const n=Math.min(64,Math.max(1,+location.hash.slice(1)||1)),q=D[n-1];$('s').value=n;M.replaceChildren();
 M.append(e('h1',q.n+'. '+q.ten+' '+q.han),e('p',q.que,'m'));
 M.append(e('h2','Luận theo Thập Dực'));for(const x of q.luan)M.append(e('h3',x.t),e('p',x.v),can(x.can));
 M.append(e('h2','Vì sao'),e('p',q.viSao.v),can(q.viSao.can));
 M.append(e('h2','Từng hào'));for(const x of [...q.hao,...(q.dung?[q.dung]:[])])M.append(e('h3',x.t),e('p',x.loi,'m nho'),e('p',x.v),can(x.can));
 const g=e('div','','g');g.append(e('div',${JSON.stringify(NHAN_GOI_Y)},'m nho'),e('p',q.goiY));M.append(g);
 if(q.doi.length){M.append(e('h2','Câu giảng cũ đã đổi'));for(const [t,a,b] of q.doi)M.append(e('h3',t),e('p','Cũ: '+a,'m nho'),e('p','Mới: '+b,'nho'))}
 const r=G[n]??={ok:false,ghi:''};M.append(e('h2','Ý kiến của bạn'));const l=e('label'),i=e('input');i.type='checkbox';i.checked=r.ok;i.onchange=()=>{r.ok=i.checked;luu()};l.append(i,' Duyệt quẻ này');
 const w=e('textarea');w.setAttribute('aria-label','Ghi chú');w.placeholder='Câu nào cần sửa';w.value=r.ghi;w.oninput=()=>{r.ghi=w.value;luu()};M.append(l,w);scrollTo(0,0);$('t').disabled=n===1;$('k').disabled=n===64}
const di=n=>{location.hash=n};$('s').onchange=()=>di($('s').value);$('t').onclick=()=>di(+$('s').value-1);$('k').onclick=()=>di(+$('s').value+1);
$('c').onclick=async()=>{const x=D.filter(q=>G[q.n]?.ghi.trim()).map(q=>'Quẻ '+q.n+' '+q.ten+': '+G[q.n].ghi.trim()).join('\\n');if(!x){$('d').textContent='Chưa có ghi chú';return}try{await navigator.clipboard.writeText(x);$('d').textContent='Đã chép'}catch{prompt('Chép đoạn này:',x)}};
onhashchange=ve;ve();dem();
</script></body></html>
`;
writeFileSync('docs/thap-duc/BAN-DUYET.html', html);
console.log(`docs/thap-duc/BAN-DUYET.html: 64 quẻ, ${du.reduce((a, q) => a + q.doi.length, 0)} câu giảng cũ đã đổi, ${Math.round(html.length / 1024)} nghìn ký tự`);

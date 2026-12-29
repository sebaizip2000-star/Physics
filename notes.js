// Turns the plain-text notes in topics/ into pages. The format, by example:
//   learn:  "## id | menu name | 1.1, 1.2" starts a section, "# Title", "### Subheading", "- bullet", "1. step", "| table | row |",
//           "@name args" draws a diagram or animation, "!!! Title" ... "!!!" is an orange exam box, "M. point" is a marking point,
//           "~ " in front of a line, or "~~~" around several, marks it as extra (hidden by "Essentials only").
//   ^{14}_{6}C stacks the mass number over the atomic number.
//   Symbols: V_1 and Cu^2+ make subscripts and superscripts, _{..} and ^{..} for longer ones. **bold**.
const TOPICS={};
const EXAMS='https://qualifications.pearson.com/content/dam/pdf/International-GCSE/Physics/2017/Exam-materials/4ph1-';
const SERIES={'23':['20230824','June 2023'],'24':['20240822','June 2024'],'24n':['20250123','November 2024'],'25':['20250821','June 2025'],'25n':['20260122','November 2025']};
// "@src m2p24 r1pr25": m = mark scheme, r = examiner report, then the paper and the year.
const srcLink=s=>{const [,k,p,y]=s.match(/^([mr])(\dpr?)(\d\dn?)$/),[d,n]=SERIES[y];return `<a href="${EXAMS}${p}-${k==='m'?'rms':'pef'}-${d}.pdf">${k==='m'?'mark scheme':'examiner report'}, ${n} (${p.toUpperCase()})</a>`;};
const chem=s=>s.replace(/\^\{([^}]+)\}_\{([^}]+)\}/g,'<span class="nu"><span>$1</span><span>$2</span></span>').replace(/\^\{(.+?)\}/g,'<sup>$1</sup>').replace(/_\{(.+?)\}/g,'<sub>$1</sub>').replace(/\^(\d*[+−-])/g,(m,x)=>`<sup>${x.replace('-','−')}</sup>`).replace(/_(\d+)/g,'<sub>$1</sub>');
const inline=s=>chem(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\[([^\]]+)\]\((.+?)\)/g,'<a href="$2">$1</a>');
const DIAGRAM={}; // name -> function(args, text block) returning HTML
function blocks(src){
 const L=src.split('\n'); let out='', i=0, list=null;
 const close=()=>{ if(list){ out+=`</${list==='ms'?'ol':list}>`; list=null; } };
 const item=(k,t)=>{ if(list!==k){ close(); out+=k==='ms'?'<ol class="ms">':`<${k}>`; list=k; } const x=t.startsWith('~ '); out+=`<li${x?' class="extra"':''}>${inline(x?t.slice(2):t)}</li>`; };
 for(;i<L.length;i++){ let s=L[i].trim(), m; if(!s){ close(); continue; }
  if(m=s.match(/^- (.*)/)){ item('ul',m[1]); continue; } if(m=s.match(/^\d+\. (.*)/)){ item('ol',m[1]); continue; } if(m=s.match(/^M\. (.*)/)){ item('ms',m[1]); continue; }
  close();
  const until=end=>{ const b=[]; for(i++;i<L.length&&L[i].trim()!==end;i++) b.push(L[i]); return b.join('\n'); };
  if(s==='~~~'){ out+=`<div class="extra">${blocks(until('~~~'))}</div>`; continue; }
  if(m=s.match(/^!!! (.*)/)){ out+=`<aside class="exam"><h4>${inline(m[1])}</h4>${blocks(until('!!!'))}</aside>`; continue; }
  let x=''; if(s.startsWith('~ ')){ x=' class="extra"'; s=s.slice(2); }
  if(m=s.match(/^(#{1,4}) (.*)/)){ const n=[0,2,2,3,5][m[1].length]; out+=`<h${n}${x}>${inline(m[2])}</h${n}>`; continue; }
  if(m=s.match(/^@src (.*)/)){ out+=`<p class="src">Based on: ${m[1].split(/\s+/).map(srcLink).join(', ')}</p>`; continue; }
  if(m=s.match(/^@(\w+) ?(.*)/)){ let args=m[2], body=''; if(args.endsWith('<<')){ args=args.slice(0,-2).trim(); body=until('>>'); } const d=DIAGRAM[m[1]]; if(!d) throw Error('No diagram '+m[1]); out+=x?`<div${x}>${d(args,body)}</div>`:d(args,body); continue; }
  if(s.startsWith('|')){ const R=[]; for(;i<L.length&&L[i].trim().startsWith('|');i++) R.push(L[i].trim().replace(/^\||\|$/g,'').split('|').map(c=>c.trim())); i--;
   const row=(r,t)=>{const y=r[0].startsWith('~ ');return `<tr${y?' class="extra"':''}>${r.map((c,j)=>`<${t}>${inline(j||!y?c:c.slice(2))}</${t}>`).join('')}</tr>`;};
   out+=`<div class="scroll"><table${R[0].length>2?' class="stack"':''}><thead>${row(R[0],'th')}</thead><tbody>${R.slice(1).map(r=>row(r,'td')).join('')}</tbody></table></div>`; continue; }
  out+=`<p${x}>${inline(s)}</p>`;
 }
 close(); return out;
}
function topic(id,t){
 const cut=(s,re)=>s.trim().split(re).filter(x=>x.trim());
 const sections=cut(t.learn,/^## /m).map(s=>{const n=s.indexOf('\n'),[sid,nav,spec]=s.slice(0,n).split('|').map(x=>x.trim());return {id:sid,nav,spec:spec.split(/,\s*/).filter(Boolean),html:blocks(s.slice(n+1))};});
 const recap=cut(t.recap,/^# /m).map(s=>{const [h,...r]=s.trim().split('\n');return [inline(h),[],r.filter(x=>x.trim()).map(x=>inline(x.trim().replace(/^- /,'')))];});
 const quiz=cut(t.quiz,/^\? /m).map(s=>{const L=s.trim().split('\n').map(x=>x.trim()),[q,sp]=L[0].split(/ @(?=[\d.]+P?$)/);const g=c=>L.filter(x=>x.startsWith(c+' ')).map(x=>inline(x.slice(2)));const o=[...g('='),...g('-')];if(!sp||o.length<3||g('=').length!==1||!g('>').length||new Set(o).size!==o.length)throw Error(id+' quiz: '+q);return [inline(q),o,g('>').join(' '),sp];});
 const exam=cut(t.exam,/^# /m).map(s=>{const L=s.trim().split('\n').map(x=>x.trim()).filter(Boolean),[title,spec]=L[0].split(' @'),e={title:inline(title),spec,intro:'',parts:[]};let p=null;
  for(const x of L.slice(1)){ if(x.startsWith('(q) ')){p=[inline(x.slice(4)),'',[],''];e.parts.push(p);} else if(!p) e.intro+=x+'\n'; else if(x.startsWith('(a) ')) p[1]=inline(x.slice(4)); else if(x.startsWith('- ')) p[2].push(inline(x.slice(2))); else if(x.startsWith('> ')) p[3]=inline(x.slice(2)); else throw Error(id+' exam: '+x); }
  e.intro=blocks(e.intro); if(!spec||!e.parts.length||e.parts.some(p=>!p[1]||!p[2].length)) throw Error(id+' exam: '+title); return e; });
 TOPICS[id]={paper:t.paper||'',lead:t.lead,sections,recap,quiz,exam};
}

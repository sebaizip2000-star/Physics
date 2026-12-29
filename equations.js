// Every equation on the sheet Pearson prints with the exam, plus the rules that are not on it.
// The notes draw an equation with "@eq id". The Equations window (bottom of this file) shows them all.
// EQ[id]: {s: section, p2: Paper 2 only, w: words, f: {symbol to find: formula}, u: units}. {a|b} draws a fraction.
const EQ={
 speed:{s:1,w:'average speed = distance moved ÷ time taken',f:{v:'v = {s|t}',s:'s = v × t',t:'t = {s|v}'},u:'v in m/s, s (distance) in m, t in s'},
 accel:{s:1,w:'acceleration = change in velocity ÷ time taken',f:{a:'a = {v − u|t}',v:'v = u + a × t',u:'u = v − a × t',t:'t = {v − u|a}'},u:'a in m/s², v (final) and u (initial) in m/s, t in s'},
 suvat:{s:1,w:'(final speed)² = (initial speed)² + (2 × acceleration × distance moved)',f:{'v²':'v² = u² + (2 × a × s)','u²':'u² = v² − (2 × a × s)',a:'a = {v² − u²|2 × s}',s:'s = {v² − u²|2 × a}'},u:'v and u in m/s, a in m/s², s in m'},
 fma:{s:1,w:'force = mass × acceleration',f:{F:'F = m × a',m:'m = {F|a}',a:'a = {F|m}'},u:'F in N, m in kg, a in m/s²'},
 weight:{s:1,w:'weight = mass × gravitational field strength',f:{W:'W = m × g',m:'m = {W|g}',g:'g = {W|m}'},u:'W in N, m in kg, g in N/kg'},
 mom:{s:1,p2:1,w:'momentum = mass × velocity',f:{p:'p = m × v',m:'m = {p|v}',v:'v = {p|m}'},u:'p in kg m/s, m in kg, v in m/s'},
 impulse:{s:1,p2:1,w:'force = change in momentum ÷ time taken',f:{F:'F = {mv − mu|t}',t:'t = {mv − mu|F}','mv − mu':'mv − mu = F × t'},u:'F in N, momentum in kg m/s, t in s'},
 moment:{s:1,p2:1,w:'moment = force × perpendicular distance from the pivot',f:{moment:'moment = F × d',F:'F = {moment|d}',d:'d = {moment|F}'},u:'moment in N m, F in N, d in m (or N cm if d is in cm)'},
 piv:{s:2,w:'power = current × voltage',f:{P:'P = I × V',I:'I = {P|V}',V:'V = {P|I}'},u:'P in W, I in A, V in V'},
 eivt:{s:2,w:'energy transferred = current × voltage × time',f:{E:'E = I × V × t',I:'I = {E|V × t}',V:'V = {E|I × t}',t:'t = {E|I × V}'},u:'E in J, I in A, V in V, t in s'},
 ohm:{s:2,w:'voltage = current × resistance',f:{V:'V = I × R',I:'I = {V|R}',R:'R = {V|I}'},u:'V in V, I in A, R in Ω'},
 charge:{s:2,w:'charge = current × time',f:{Q:'Q = I × t',I:'I = {Q|t}',t:'t = {Q|I}'},u:'Q in C, I in A, t in s'},
 eqv:{s:2,w:'energy transferred = charge × voltage',f:{E:'E = Q × V',Q:'Q = {E|V}',V:'V = {E|Q}'},u:'E in J, Q in C, V in V'},
 wave:{s:3,w:'wave speed = frequency × wavelength',f:{v:'v = f × λ',f:'f = {v|λ}','λ':'λ = {v|f}'},u:'v in m/s, f in Hz, λ in m'},
 period:{s:3,w:'frequency = 1 ÷ time period',f:{f:'f = {1|T}',T:'T = {1|f}'},u:'f in Hz, T in s'},
 snell:{s:3,w:'refractive index = sin(angle of incidence) ÷ sin(angle of refraction)',f:{n:'n = {sin i|sin r}','sin i':'sin i = n × sin r','sin r':'sin r = {sin i|n}'},u:'i and r in degrees, n has no unit'},
 critical:{s:3,w:'sin(critical angle) = 1 ÷ refractive index',f:{'sin c':'sin c = {1|n}',n:'n = {1|sin c}'},u:'c in degrees, n has no unit'},
 eff:{s:4,w:'efficiency = useful energy output ÷ total energy output × 100%',f:{efficiency:'efficiency = {useful|total} × 100%',useful:'useful = {efficiency × total|100}',total:'total = {useful × 100|efficiency}'},u:'both energies in J (or both powers in W)'},
 work:{s:4,w:'work done = force × distance moved in the direction of the force',f:{W:'W = F × d',F:'F = {W|d}',d:'d = {W|F}'},u:'W in J, F in N, d in m'},
 gpe:{s:4,w:'gravitational potential energy = mass × gravitational field strength × height',f:{GPE:'GPE = m × g × h',m:'m = {GPE|g × h}',h:'h = {GPE|m × g}'},u:'GPE in J, m in kg, g in N/kg, h in m'},
 ke:{s:4,w:'kinetic energy = ½ × mass × speed²',f:{KE:'KE = ½ × m × v²',m:'m = {2 × KE|v²}','v²':'v² = {2 × KE|m}'},u:'KE in J, m in kg, v in m/s'},
 power:{s:4,w:'power = work done ÷ time taken',f:{P:'P = {W|t}',W:'W = P × t',t:'t = {W|P}'},u:'P in W, W (work done) in J, t in s'},
 density:{s:5,w:'density = mass ÷ volume',f:{'ρ':'ρ = {m|V}',m:'m = ρ × V',V:'V = {m|ρ}'},u:'ρ in kg/m³, m in kg, V in m³ (or g/cm³ with g and cm³)'},
 pressure:{s:5,w:'pressure = force ÷ area',f:{p:'p = {F|A}',F:'F = p × A',A:'A = {F|p}'},u:'p in Pa, F in N, A in m²'},
 depth:{s:5,w:'pressure difference = height × density × gravitational field strength',f:{p:'p = h × ρ × g',h:'h = {p|ρ × g}','ρ':'ρ = {p|h × g}'},u:'p in Pa, h in m, ρ in kg/m³, g in N/kg'},
 gaspt:{s:5,w:'pressure ÷ Kelvin temperature is constant (fixed volume)',f:{'':'{p_{1}|T_{1}} = {p_{2}|T_{2}}','p₂':'p_{2} = {p_{1} × T_{2}|T_{1}}','T₂':'T_{2} = {p_{2} × T_{1}|p_{1}}'},u:'both p in the same unit, T in K only'},
 gaspv:{s:5,w:'pressure × volume is constant (fixed temperature)',f:{'':'p_{1} × V_{1} = p_{2} × V_{2}','p₂':'p_{2} = {p_{1} × V_{1}|V_{2}}','V₂':'V_{2} = {p_{1} × V_{1}|p_{2}}'},u:'both p in the same unit, both V in the same unit'},
 shc:{s:5,p2:1,w:'change in thermal energy = mass × specific heat capacity × change in temperature',f:{'ΔQ':'ΔQ = m × c × ΔT',m:'m = {ΔQ|c × ΔT}',c:'c = {ΔQ|m × ΔT}','ΔT':'ΔT = {ΔQ|m × c}'},u:'ΔQ in J, m in kg, c in J/(kg °C), ΔT in °C'},
 turns:{s:6,p2:1,w:'input voltage ÷ output voltage = primary turns ÷ secondary turns',f:{'':'{V_{p}|V_{s}} = {n_{p}|n_{s}}','Vₛ':'V_{s} = {V_{p} × n_{s}|n_{p}}','nₛ':'n_{s} = {V_{s} × n_{p}|V_{p}}'},u:'V in V, n is a number of turns'},
 trpower:{s:6,p2:1,w:'input power = output power (a transformer that is 100% efficient)',f:{'':'V_{p} × I_{p} = V_{s} × I_{s}','Iₛ':'I_{s} = {V_{p} × I_{p}|V_{s}}','Vₛ':'V_{s} = {V_{p} × I_{p}|I_{s}}'},u:'V in V, I in A'},
 orbit:{s:8,w:'orbital speed = 2 × π × orbital radius ÷ time period',f:{v:'v = {2 × π × r|T}',r:'r = {v × T|2 × π}',T:'T = {2 × π × r|v}'},u:'v in m/s, r in m, T in s (or km/s with km)'},
 redshift:{s:8,p2:1,w:'change in wavelength ÷ reference wavelength = speed of galaxy ÷ speed of light',f:{'':'{λ − λ_{0}|λ_{0}} = {v|c}',v:'v = {λ − λ_{0}|λ_{0}} × c','λ − λ₀':'λ − λ_{0} = {v|c} × λ_{0}'},u:'both wavelengths in the same unit, v in m/s, c = 3.0 × 10⁸ m/s'}
};
const eqf=s=>chem(s.replace(/\{([^{}|]*(?:_\{\w\}[^{}|]*)*)\|((?:[^{}]|_\{\w\})*)\}/g,'<span class="fr"><span>$1</span><span>$2</span></span>'));
const eqMain=e=>eqf(Object.values(e.f)[0]);
DIAGRAM.eq=a=>a.split(' ').map(k=>{const e=EQ[k];if(!e)throw Error('No equation '+k);return `<div class="eqbox"><p class="f">${eqMain(e)}</p><p>${e.w}</p><p class="u">${e.u}</p>${e.p2?'<small class="p2">Paper 2 only</small>':''}</div>`;}).join('');

// Rules the sheet leaves out: [section, rule, note].
const KNOW=[
 [1,'stopping distance = thinking distance + braking distance',''],
 [1,'gradient of a distance–time graph = speed',''],
 [1,'gradient of a velocity–time graph = acceleration',''],
 [1,'area under a velocity–time graph = distance travelled',''],
 [1,'extension = new length − original length',''],
 [1,'total momentum before = total momentum after','Paper 2 only'],
 [1,'total clockwise moment = total anticlockwise moment, when balanced','Paper 2 only'],
 [2,'Series: same current everywhere, and the voltages add up to the supply voltage',''],
 [2,'Parallel: same voltage across each branch, and the branch currents add up',''],
 [3,'angle of incidence = angle of reflection',''],
 [4,'work done = energy transferred',''],
 [4,'total energy = useful energy + wasted energy',''],
 [5,'temperature in K = temperature in °C + 273',''],
 [5,'total pressure in a liquid = atmospheric pressure + h × ρ × g',''],
 [5,'volume of a block = length × width × height',''],
 [7,'corrected count rate = measured count rate − background count rate','']
];
const UNITS=[['Force, weight','F, W','newton','N'],['Mass','m','kilogram','kg'],['Distance, height, extension','s, d, h','metre','m'],['Speed, velocity','v, u','metre per second','m/s'],['Acceleration','a','metre per second squared','m/s²'],['Gravitational field strength','g','newton per kilogram','N/kg'],['Momentum','p','kilogram metre per second','kg m/s'],['Moment','','newton metre','N m'],['Energy, work done','E, W','joule','J'],['Power','P','watt','W'],['Current','I','ampere (amp)','A'],['Charge','Q','coulomb','C'],['Voltage','V','volt','V'],['Resistance','R','ohm','Ω'],['Frequency','f','hertz','Hz'],['Wavelength','λ','metre','m'],['Time, time period','t, T','second','s'],['Density','ρ','kilogram per cubic metre','kg/m³'],['Pressure','p','pascal (1 N/m²)','Pa'],['Temperature','T','kelvin or degree Celsius','K, °C'],['Specific heat capacity','c','joule per kilogram degree Celsius','J/(kg °C)'],['Activity','','becquerel (1 decay per second)','Bq']];
const PREFIX=[['giga (G)','× 1 000 000 000','2 GHz = 2 × 10⁹ Hz'],['mega (M)','× 1 000 000','5 MW = 5 × 10⁶ W'],['kilo (k)','× 1000','3 kJ = 3000 J'],['centi (c)','÷ 100','20 cm = 0.20 m'],['milli (m)','÷ 1000','40 mA = 0.040 A'],['micro (μ)','÷ 1 000 000','7 μs = 7 × 10⁻⁶ s'],['nano (n)','÷ 1 000 000 000','600 nm = 6 × 10⁻⁷ m'],['gram','÷ 1000 for kg','250 g = 0.250 kg'],['minute','× 60 for s','5 min = 300 s'],['hour','× 3600 for s','2 h = 7200 s'],['cm²','÷ 10 000 for m²','50 cm² = 0.0050 m²'],['cm³','÷ 1 000 000 for m³','200 cm³ = 0.00020 m³'],['g/cm³','× 1000 for kg/m³','2.7 g/cm³ = 2700 kg/m³']];

// ---- The window, opened from the button that stays in the top right corner. It opens once the page has loaded SYM (diagrams.js).
addEventListener('DOMContentLoaded',()=>{
const d=document.createElement('dialog'); d.id='pt'; d.setAttribute('aria-labelledby','pt-h');
const TABS=[['on','On the exam sheet'],['off','Not on the sheet'],['units','Units'],['syms','Circuit symbols']];
d.innerHTML=`<header><h2 id="pt-h">Equations</h2><input id="pt-q" type="search" placeholder="Find, e.g. density" aria-label="Find an equation, unit or symbol" autocomplete="off" spellcheck="false"><button id="pt-x" aria-label="Close the equations" title="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5L19 19M19 5L5 19"/></svg></button></header>
<div class="eqw"><div class="pick" id="eq-t" role="group" aria-label="What to show">${TABS.map(([k,t])=>`<button data-k="${k}">${t}</button>`).join('')}</div><div id="eq-b"></div></div>`;
const bar=document.createElement('div'); bar.id='ptbar'; bar.innerHTML='<div><button id="pt-open" aria-haspopup="dialog" aria-label="Equations" title="Equations"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9H11M3 15H11M15 6L21 12M21 6L15 12M14 15H22M18 18V21"/></svg><span>Equations</span></button></div>';
document.body.append(bar,d);
const $=s=>d.querySelector(s), open=bar.querySelector('button'), esc=t=>t.replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';'); let tab='on', q='', from=null; const pickd={};
const hit=(...t)=>!q||t.join(' ').toLowerCase().includes(q);
const none=()=>`<p>Nothing here matches “${esc(q)}”. Try another tab.</p>`;
const card=([k,e])=>{const ks=Object.keys(e.f), on=pickd[k]??ks[0]; return `<div class="eqc" data-sec="${e.s}" data-e="${k}"><p class="w">${e.w}${e.p2?' <small class="p2">Paper 2 only</small>':''}</p><p class="f">${eqf(e.f[on])}</p><div class="fnd"><span>Find</span>${ks.filter(x=>x).map(x=>`<button data-f="${x}" aria-pressed="${x===on}">${x}</button>`).join('')}</div><p class="u">${chem(e.u)}</p></div>`;};
const draw=()=>{
 d.querySelectorAll('#eq-t button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===tab)); let h='';
 if(tab==='on'){ h=SPEC.map(S=>{const c=Object.entries(EQ).filter(([k,e])=>e.s===S.n&&hit(e.w,Object.values(e.f)[0],e.u));return c.length?`<h3>${S.name}</h3><div class="eqs">${c.map(card).join('')}</div>`:'';}).join(''); h=(q?'':'<p>Pearson prints these with every paper up to and including the 2027 exams, so you do not need to memorise them. You do need to choose the right one, rearrange it and know the units. Press a letter to make it the subject.</p>')+(h||none()); }
 else if(tab==='off'){ h=SPEC.map(S=>{const c=KNOW.filter(k=>k[0]===S.n&&hit(k[1]));return c.length?`<h3>${S.name}</h3><ul>${c.map(k=>`<li>${k[1]}${k[2]?` <small class="p2">${k[2]}</small>`:''}</li>`).join('')}</ul>`:'';}).join(''); h=(q?'':'<p>The exam does not print these rules. Learn them.</p>')+(h||none()); }
 else if(tab==='units'){ const u=UNITS.filter(r=>hit(...r)), p=PREFIX.filter(r=>hit(...r)); h=(u.length?`<table><thead><tr><th>Quantity</th><th>Symbol</th><th>Unit</th></tr></thead><tbody>${u.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td><b>${r[3]}</b> ${r[2]}</td></tr>`).join('')}</tbody></table>`:'')+(p.length?`<h3>Converting units</h3><table><thead><tr><th>From</th><th>Do this</th><th>Example</th></tr></thead><tbody>${p.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`:'')||none(); }
 else { const s=Object.entries(SYM).filter(([k,x])=>hit(x[0])); h=s.length?`<div class="syms">${s.map(([k,x])=>`<figure><svg viewBox="0 0 120 80" class="dg kit" role="img" aria-label="Symbol for ${x[0]}"><g transform="translate(60 40)">${x[1]}</g></svg><figcaption>${x[0]}</figcaption></figure>`).join('')}</div>`:none(); }
 $('#eq-b').innerHTML=h; };
$('#eq-t').onclick=e=>{const b=e.target.closest('button');if(b){tab=b.dataset.k;draw();$('.eqw').scrollTop=0;}};
$('#eq-b').onclick=e=>{const b=e.target.closest('[data-f]');if(!b)return;const c=b.closest('.eqc'),k=c.dataset.e;pickd[k]=pickd[k]===b.dataset.f?undefined:b.dataset.f;c.outerHTML=card([k,EQ[k]]);d.querySelector(`[data-e="${k}"] [data-f="${b.dataset.f}"]`)?.focus({preventScroll:true});};
$('#pt-q').oninput=e=>{q=e.target.value.trim().toLowerCase();draw();}; draw();
// Opening and closing never moves the page underneath, and hands the keyboard back to whatever had it.
open.addEventListener('pointerdown',()=>{ from=document.activeElement; });
open.onclick=()=>{ const f=document.activeElement; if(f!==open) from=f; d.showModal(); if(matchMedia('(pointer:coarse)').matches) $('#pt-x').focus(); else { $('#pt-q').focus(); $('#pt-q').select(); } };
$('#pt-x').onclick=()=>d.close(); d.addEventListener('mousedown',e=>{ if(e.target===d) d.close(); });
d.addEventListener('close',()=>{ (from&&from!==document.body&&from.isConnected?from:open).focus({preventScroll:true}); from=null; });
addEventListener('hashchange',()=>{ if(d.open) d.close(); });
});

// Decorative drawings for the page headers. ART.home, and ART[1] to ART[8] for the eight spec sections.
const ART=(()=>{
 const P=(d,c='l')=>`<path d="${d}" class="${c}"/>`, C=(x,y,r,c='l')=>`<circle cx="${x}" cy="${y}" r="${r}" class="${c}"/>`, at=(x,y,b,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${b}</g>`;
 const wave=(w,A,n)=>{let p='';for(let i=0;i<=60;i++)p+=(i?'L':'M')+(-w/2+w*i/60).toFixed(1)+' '+(-A*Math.sin(i/60*n*6.283)).toFixed(1);return p;};
 const newton=P('M-80 -52H80','t')+[-34,-12,10,32].map(x=>P(`M${x} -52V24`)+C(x,35,11,'a')).join('')+P('M54 -52L88 14')+C(93,24,11,'b')+P('M56 40Q74 38 82 34','d');
 const circuit=P('M-10 -48H-84V48H-46M46 48H84V-48H10M-14 48H14')+P('M-10 -66V-30','t')+P('M10 -58V-38','t')+[-30,30].map(x=>C(x,48,16,'a')+P(`M${x-11} 37l22 22M${x+11} 37l-22 22`)).join('');
 const waves=P(wave(180,34,2.5),'t')+P(wave(180,16,5),'x')+P('M-90 0H90','d');
 const energy=P('M-88 -34H-20V34H-88l12 -34z','b')+P('M-20 -34H50V-46L80 -20L50 6V-6H-20z','a')+P('M-20 -4H8A34 34 0 0 1 42 30V44H54L30 68L6 44H18V34Q18 34 -20 34z');
 const J=[[-60,-30],[-22,-44],[18,-20],[56,-40],[-44,12],[2,22],[44,20],[68,-4],[-74,40],[-20,48],[26,52]];
 const gas=P('M-90 -62H90V66H-90z')+J.map(([x,y],i)=>C(x,y,8,i%3?'a':'b')+P(`M${x-13} ${y+(i%2?9:-9)}l-9 ${i%2?6:-6}`)).join('');
 const magnet=P('M-46 -14H0V14H-46z','a')+P('M0 -14H46V14H0z','b')+[26,44,62].map(r=>P(`M-46 -${r/6}C-${58+r} -${r+8} ${58+r} -${r+8} 46 -${r/6}M-46 ${r/6}C-${58+r} ${r+8} ${58+r} ${r+8} 46 ${r/6}`)).join('');
 const nucleus=[0,60,120].map(a=>`<g transform="rotate(${a})"><ellipse rx="70" ry="25" class="l"/>${C(a===60?-70:70,0,6,'a')}</g>`).join('')+C(-6,-4,8,'b')+C(7,-4,8,'a')+C(0,8,8,'b');
 const saturn=C(0,0,30,'a')+`<ellipse rx="62" ry="15" class="t" transform="rotate(-18)"/>`+[[-80,-48],[70,-56],[84,36],[-66,54],[-30,-62],[30,58]].map(([x,y])=>P(`M${x-6} ${y}h12M${x} ${y-6}v12`,'x')).join('');
 const svg=(w,h,b,c='')=>`<svg viewBox="0 0 ${w} ${h}" class="art ${c}" aria-hidden="true" focusable="false">${b}</svg>`, one=b=>svg(200,150,at(100,75,b));
 return {home:svg(560,250,at(92,92,saturn)+at(250,72,waves,.8)+at(440,82,magnet,.95)+at(170,196,circuit,.6)+at(330,186,nucleus,.75)+at(476,200,newton,.6),'big'),1:one(newton),2:one(circuit),3:one(waves),4:one(energy),5:one(gas),6:one(magnet),7:one(nucleus),8:one(saturn)};
})();

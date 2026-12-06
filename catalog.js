(()=>{"use strict";
const rows=window.TEL3_TASKS||[], titles=["První Maxwellova rovnice",...rows.map(r=>r[1])], main=document.querySelector("main");if(!main)return;
const url=n=>n===1?"priklady.html":"priklady.html?test=1-1&uloha="+n;
let n=Number(new URLSearchParams(location.search).get("uloha")||1);if(!Number.isInteger(n)||n<1||n>titles.length)n=1;
const nav=document.createElement("section");nav.className="exercise-picker";nav.setAttribute("aria-label","Databáze příkladů");
nav.innerHTML='<h2>Databáze testových příkladů</h2><div class="picker-grid"><label>Zdrojový test<select id="test-select"><option>Test TEL3-1-1.doc (8 úloh)</option></select></label><label>Vyhledat úlohu<input id="exercise-search" type="search" placeholder="Např. koaxiální kabel"></label><label>Číslo a název úlohy<select id="exercise-select"></select></label></div><div class="picker-actions"><a id="prev-ex">← Předchozí</a><strong id="counter"></strong><a id="next-ex">Další →</a></div>';
main.prepend(nav);
const sel=nav.querySelector("#exercise-select"),search=nav.querySelector("#exercise-search"),prev=nav.querySelector("#prev-ex"),next=nav.querySelector("#next-ex");
function fill(){let q=search.value.toLocaleLowerCase("cs").normalize("NFD").replace(/\p{Diacritic}/gu,"");sel.replaceChildren();let matches=titles.map((t,i)=>({t,i:i+1})).filter(({t,i})=>(i+" "+t).toLocaleLowerCase("cs").normalize("NFD").replace(/\p{Diacritic}/gu,"").includes(q));if(!matches.length){let o=new Option("Žádná odpovídající úloha","");o.disabled=true;sel.add(o);return}if(!matches.some(x=>x.i===n)){let o=new Option("Vyber nalezenou úlohu","");o.disabled=true;sel.add(o)}matches.forEach(({t,i})=>sel.add(new Option(i+". "+t,String(i))));sel.value=matches.some(x=>x.i===n)?String(n):"";}
fill();search.addEventListener("input",fill);sel.addEventListener("change",()=>{if(sel.value)location.href=url(Number(sel.value))});
nav.querySelector("#counter").textContent=n+" / "+titles.length;
for(const [el,target] of [[prev,n-1],[next,n+1]]){if(target>=1&&target<=titles.length)el.href=url(target);else el.setAttribute("aria-disabled","true")}
if(n===1)return;
const row=rows.find(r=>r[0]===n);if(!row)return;
const [,title,task,points,intuition,eq,step,result,units,links,check]=row;
for(const child of [...main.children])if(child!==nav)child.remove();
document.title="TEL3 – Úloha "+n+" · "+title;
const el=(tag,cls,txt)=>{const a=document.createElement(tag);if(cls)a.className=cls;if(txt!==undefined)a.textContent=txt;return a};
const append=(p,...cs)=>p.append(...cs);
const formula=(v)=>el("div","equation","\\["+v+"\\]");
function detail(title,body){let d=el("details");append(d,el("summary",null,title),...body);return d}
const h=el("header");append(h,el("p","eyebrow","Počítané příklady / Test TEL3-1-1 / Úloha "+n),el("h1",null,title),el("p","lead",intuition));main.append(h);
const src=el("section","source");append(src,el("h2",null,"Originální zadání · "+(points==="neuvedeno"?"body neuvedeny":points+" b.")),el("blockquote",null,task),el("p",null,"Test TEL3-1-1.doc · strana "+(n<=5?1:2)+" · úloha "+n));main.append(src);
const ln=el("nav","lesson-nav");for(const [id,t] of [["myslenka","Princip"],["laborator","Laboratoř"],["postup","Odvození"],["veliciny","Veličiny"],["procviceni","Procvičit"]]){const a=el("a",null,t);a.href="#"+id;ln.append(a)}main.append(ln);
const idea=el("section");idea.id="myslenka";append(idea,el("p","eyebrow","Co po nás chtějí"),el("h2",null,"Fyzikální představa"),el("p",null,intuition),detail("Kterou Maxwellovu rovnici použijeme a proč?",[el("p",null,links),formula(eq)]));main.append(idea);
const lab=el("section");lab.id="laborator";append(lab,el("p","eyebrow","Interaktivní laboratoř"),el("h2",null,"Vyzkoušej změnit hodnoty"));
const panel=el("div","two lab"),draw=el("div"),controls=el("div","controls"),svg=document.createElementNS("http://www.w3.org/2000/svg","svg");svg.setAttribute("viewBox","0 0 360 260");svg.setAttribute("role","img");svg.setAttribute("aria-label","Výukový nákres");draw.append(svg);panel.append(draw,controls);lab.append(panel);main.append(lab);
const val={};const mu0=4*Math.PI*1e-7;
const num=(v,d=3)=>Number(v.toFixed(d)).toLocaleString("cs-CZ");
function range(key,label,min,max,step,v){const l=el("label",null,label+" "),o=el("output"),i=el("input");i.type="range";i.min=min;i.max=max;i.step=step;i.value=v;val[key]=v;o.textContent=num(v);l.append(o);controls.append(l,i);i.addEventListener("input",()=>{val[key]=Number(i.value);o.textContent=num(val[key]);render()});}
const resultBox=el("div","readout");let curve=[[1,105],[1.2,180],[1.5,245],[1.6,260],[1.7,270],[1.8,275]];
if(n===2){range("ni","Magnetomotorické napětí NI [A]",0,1000,10,500);range("rm","Magnetický odpor [kA/Wb]",10,1000,10,100)}
if(n===3){range("a","Poloměr žíly a [cm]",.2,1.5,.1,1);range("b","Poloměr pláště b [cm]",1.6,4,.1,1.8);range("ep","Pevnost [kV/cm]",10,80,5,40);range("k","Bezpečnostní koeficient",1,3,.1,1.5)}
if(n===4){range("gap","Mezera [mm]",0,5,.1,2);range("mur","Relativní permeabilita",100,3000,100,1000);range("flux","Tok [µWb]",10,200,10,100)}
if(n===5){range("r","Poloha r/R",0,3,.05,.5);range("q","Náboj Q [nC]",-10,10,1,5)}
if(n===6){range("i","Řádek magnetizační tabulky",0,5,1,3);range("l","Délka dráhy [m]",.1,1,.01,.31);range("turns","Závity N",100,2000,100,1000)}
if(n===7){range("turns","Počet závitů",10,200,10,50);range("r","Odpor sloupku [kA/Wb]",10,200,10,50)}
if(n===8){range("i","Proud [A]",-20,20,1,10);range("a","Poloviční vzdálenost a [cm]",1,10,.5,5)}
controls.append(resultBox);const reset=el("button",null,"Obnovit hodnoty");reset.type="button";reset.onclick=()=>location.reload();controls.append(reset);
const text=(x,y,t)=>'<text x="'+x+'" y="'+y+'" fill="currentColor" font-size="12">'+t+'</text>';
const line=(x,y,X,Y,c="#d97706",arrow=true)=>'<line x1="'+x+'" y1="'+y+'" x2="'+X+'" y2="'+Y+'" stroke="'+c+'" stroke-width="2.5" '+(arrow?'marker-end="url(#arr)"':'')+'/>';
const circ=(x,y,r,fill="none",stroke="#168b8c",w=2)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'"/>';
function render(){let g='',out='';
if(n===2||n===4||n===6){let gap=n===4?val.gap:0;g=circ(170,130,80,"none","#879ba5",30);if(gap>0)g+='<path d="M248 113L248 147" stroke="var(--surface)" stroke-width="'+(8+gap*5)+'"/>'+text(264,133,"δ");for(let y=80;y<=180;y+=12)g+=line(70,y,106,y-8,"#d97706",false);g+=line(135,45,190,45,"#168b8c")+text(150,28,"Φ")+text(26,66,"NI");if(n===2)out="Φ = "+num(val.ni/(val.rm*1000)*1000,4)+" mWb";if(n===4)out="I = "+num(val.flux*1e-6/(50*mu0*2e-4)*((2*Math.PI*.025-val.gap/1000)/val.mur+val.gap/1000))+" A";if(n===6){let [b,h]=curve[val.i];out="B = "+num(b)+" T · H = "+h+" A/m · I = "+num(h*val.l/val.turns*1000)+" mA";g+=text(118,135,"B = "+num(b)+" T");}}
if(n===3||n===5){let R=95,r=n===3?R*val.a/val.b:42;g=circ(145,125,R,"#91c7db55","#64748b",3)+circ(145,125,r,"#b77738","#a16207",2);if(n===5)g=circ(145,125,r,"#b77738","#a16207",2);for(let j=0;j<12;j++){let a=j*Math.PI/6,outer=n===3?R-5:100,inner=r+4;if(n===5&&val.q===0)continue;let xy=[145+inner*Math.cos(a),125+inner*Math.sin(a),145+outer*Math.cos(a),125+outer*Math.sin(a)];if(n===5&&val.q<0)xy=[xy[2],xy[3],xy[0],xy[1]];g+=line(...xy)}if(n===3){out="Umax = "+num(val.ep/val.k*val.a*Math.log(val.b/val.a))+" kV";g+=text(260,42,"plášť b")+text(145,127,"a")}else{g+=circ(145+42*val.r,125,4,"#e11d48","#e11d48",1)+text(145+42*val.r,145,"r");let E=val.r<1?0:val.q*1e-9/(2*Math.PI*8.8541878128e-12*1*.01*Math.max(val.r,1));out="Eᵣ = "+num(E)+" V/m"+(val.r===1?" (vnější limit)":"");} }
if(n===7){g='<rect x="45" y="40" width="270" height="180" rx="8" fill="none" stroke="#879ba5" stroke-width="20"/><path d="M180 40V220" stroke="#879ba5" stroke-width="23"/>';for(let y=75;y<200;y+=15)g+=line(160,y,200,y,"#d97706",false);g+=line(180,190,180,65,"#168b8c")+line(65,65,65,195,"#168b8c")+line(295,65,295,195,"#168b8c")+text(197,110,"Φ₂")+text(17,130,"Φ₁")+text(308,130,"Φ₃");out="L = "+num(val.turns**2/(1.5*val.r*1000)*1000)+" mH"}
if(n===8){let a=val.a,sign=Math.sign(val.i),x=180,y=68;g+=line(20,170,340,170,"#64748b")+line(180,240,180,20,"#64748b");g+=circ(80,170,13,"var(--soft)")+circ(280,170,13,"var(--soft)")+text(75,174,sign<0?"×":"•")+text(275,174,sign<0?"•":"×")+text(180,57,"A")+text(55,195,"−a")+text(280,195,"+a");if(sign){g+=line(x,y,x-45*sign,y-45*sign,"#d97706")+line(x,y,x+45*sign,y-45*sign,"#d97706")+line(x,y,x,y-65*sign,"#168b8c")}out="Hᵧ = "+num(val.i/(2*Math.PI*a/100))+" A/m"}
svg.innerHTML='<defs><marker id="arr" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="context-stroke"/></marker></defs>'+g;resultBox.textContent=out;}
render();if(n===5)draw.append(el("p","caption","Model: R = 1 cm, l = 1 m, okolí vzduch; nákres je schematický."));else if(n===4)draw.append(el("p","caption","Model: N = 50, S = 2 cm², rₛ = 2,5 cm."));else if(n===7)draw.append(el("p","caption","Horní a dolní jho: zanedbatelný magnetický odpor. Laboratorní hodnoty jsou ilustrativní."));
if(n===6){const t=el("table");t.innerHTML="<thead><tr><th>B [T]</th><th>H [A/m]</th></tr></thead><tbody>"+[...curve].reverse().map(([b,h])=>"<tr><td>"+num(b)+"</td><td>"+h+"</td></tr>").join("")+"</tbody>";const wrap=el("div","table-scroll");wrap.append(t);src.append(wrap)}
const solution=el("section");solution.id="postup";append(solution,el("p","eyebrow","Řešení krok za krokem"),el("h2",null,"Od rovnice k výsledku"),detail("1. Výchozí zákon a vztahy",[formula(eq),el("p",null,links)]),detail("2. Úprava a dosazení",[el("p",null,step)]),detail("3. Výsledek k testu",[formula(result),el("p",null,n===5?"Pro A i B uvnitř: E = 0.": "Zkontroluj předpoklady a jednotky.") ]));main.append(solution);
const symbols=el("section");symbols.id="veliciny";append(symbols,el("h2",null,"Veličiny a jednotky"),detail("Rozklikni seznam veličin",[el("p",null,units)]));main.append(symbols);
const practice=el("section");practice.id="procviceni";append(practice,el("h2",null,"Kontrolní otázka a souvislosti"),detail("Co si z příkladu zapamatovat?",[el("p",null,check)]));const cross=el("p",null,"Související lekce: ");for(const k of (n===3||n===5?[3,5]:[1,2,4,6,7,8]).filter(k=>k!==n)){const a=el("a",null,k+". "+titles[k-1]);a.href=url(k);cross.append(a,document.createTextNode(" · "))}practice.append(cross);main.append(practice);
const foot=el("footer",null,"Zadání: Test TEL3-1-1.doc. Výklad a schematické nákresy jsou doplněné výukové materiály. Modely předpokládají idealizované geometrie.");main.append(foot);
})();
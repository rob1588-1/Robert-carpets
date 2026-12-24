// ---------- CRINK: utilidades comunes de las tomas 3D (16:9): rótulos, banderas, render ----------
const V3=(x,y,z)=>new THREE.Vector3(x,y,z);
function proj(p,cam){const v=p.clone().project(cam);return [(v.x+1)/2*W,(1-v.y)/2*H,v.z<1];}
const CI={pek:[39.9,116.4],teh:[35.7,51.4],mos:[55.75,37.6],pyo:[39.03,125.75],was:[38.9,-77.04],isr:[31.6,34.9],ars:[20.5,63]};
const X=(k,z)=>WM.xy(CI[k][0],CI[k][1],z);
const CAPS=[['cn','pek',0xff3b30],['ru','mos',0x4da3ff],['ir','teh',0x2ecc71],['kp','pyo',0xffd21a]];
const LO=k=>WM.L[k].material;
function topL(a,b,e,y){if(e<=0)return '';y=y||150;const o=clamp(e/.2,0,1),k=1+.1*(1-eo(clamp(e/.3,0,1)));return `<g opacity="${o}" transform="translate(960,${y}) scale(${k})"><text text-anchor="middle" font-family="Oswald" font-weight="700" font-size="96" fill="#ffd21a" stroke="#000" stroke-width="2" filter="url(#sh)" letter-spacing="2">${a}</text>`+(b?`<text y="66" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="48" fill="#fff" filter="url(#sh)" letter-spacing="3">${b}</text>`:'')+'</g>';}
function flagC(code,x,y,r,e){if(e<=0)return '';const o=clamp(e/.25,0,1),k=.6+.4*eo(clamp(e/.35,0,1));let f='';const R2=2*r;
 if(code=='us'){for(let i=0;i<13;i++)f+=`<rect x="${-r}" y="${-r+i*R2/13}" width="${R2}" height="${R2/13+1}" fill="${i%2?'#fff':'#b22234'}"/>`;f+=`<rect x="${-r}" y="${-r}" width="${r*.95}" height="${r*14/13}" fill="#3c3b6e"/>`;}
 if(code=='cn'){f=`<rect x="${-r}" y="${-r}" width="${R2}" height="${R2}" fill="#de2910"/><text x="${-r*.35}" y="${-r*.05}" font-size="${r*.9}" fill="#ffde00" text-anchor="middle">★</text>`;}
 if(code=='ru'){f=`<rect x="${-r}" y="${-r}" width="${R2}" height="${R2/3}" fill="#fff"/><rect x="${-r}" y="${-r/3}" width="${R2}" height="${R2/3}" fill="#0039a6"/><rect x="${-r}" y="${r/3}" width="${R2}" height="${R2/3}" fill="#d52b1e"/>`;}
 if(code=='ir'){f=`<rect x="${-r}" y="${-r}" width="${R2}" height="${R2/3}" fill="#239f40"/><rect x="${-r}" y="${-r/3}" width="${R2}" height="${R2/3}" fill="#fff"/><rect x="${-r}" y="${r/3}" width="${R2}" height="${R2/3}" fill="#da0000"/><circle r="${r*.18}" fill="none" stroke="#da0000" stroke-width="${r*.06}"/>`;}
 if(code=='kp'){f=`<rect x="${-r}" y="${-r}" width="${R2}" height="${R2}" fill="#024fa2"/><rect x="${-r}" y="${-r*.66}" width="${R2}" height="${r*1.32}" fill="#fff"/><rect x="${-r}" y="${-r*.6}" width="${R2}" height="${r*1.2}" fill="#ed1c27"/><circle cx="${-r*.3}" r="${r*.4}" fill="#fff"/><text x="${-r*.3}" y="${r*.2}" font-size="${r*.6}" fill="#ed1c27" text-anchor="middle">★</text>`;}
 if(code=='il'){f=`<rect x="${-r}" y="${-r}" width="${R2}" height="${R2}" fill="#fff"/><rect x="${-r}" y="${-r*.72}" width="${R2}" height="${r*.24}" fill="#0038b8"/><rect x="${-r}" y="${r*.48}" width="${R2}" height="${r*.24}" fill="#0038b8"/><path d="M0,${-r*.36} L${r*.31},${r*.18} L${-r*.31},${r*.18} Z M0,${r*.36} L${r*.31},${-r*.18} L${-r*.31},${-r*.18} Z" fill="none" stroke="#0038b8" stroke-width="${r*.07}"/>`;}
 return `<g transform="translate(${x},${y}) scale(${k})" opacity="${o}"><clipPath id="fc${code}${x|0}${y|0}"><circle r="${r}"/></clipPath><g clip-path="url(#fc${code}${x|0}${y|0})">${f}</g><circle r="${r}" fill="none" stroke="#fff" stroke-width="5"/></g>`;}
function tag(p,txt,e,sz,col,dy){if(e<=0)return '';const [x,y,ok]=proj(p,WM.cam);if(!ok)return '';const o=clamp(e/.25,0,1);return `<text x="${x}" y="${y+(dy||0)}" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="${sz||46}" fill="${col||'#fff'}" opacity="${o}" stroke="#000" stroke-width="1.5" filter="url(#sh)" letter-spacing="2">${txt}</text>`;}
function counter(n,e,d){return Math.round(n*eo(clamp(e/(d||1.2),0,1))).toString().replace(/\B(?=(\d{3})+(?!\d))/g,'.');}
function stamp(txt,x,y,e,col,rot,fs){if(e<=0)return '';const k=1+1.2*(1-eo(clamp(e/.25,0,1)));const w=txt.length*fs*.62+60;return `<g transform="translate(${x},${y}) rotate(${rot||-8}) scale(${k})" opacity="${clamp(e/.12,0,1)}"><rect x="${-w/2}" y="${-fs*.8}" width="${w}" height="${fs*1.5}" rx="10" fill="#000" fill-opacity=".45" stroke="${col}" stroke-width="9"/><text y="${fs*.36}" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="${fs}" fill="${col}" letter-spacing="4">${txt}</text></g>`;}
const DEFS=`<defs><filter id="sh" x="-20%" y="-50%" width="140%" height="200%"><feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="#000" flood-opacity=".9"/></filter></defs>`;
const ov=document.getElementById('ov');
function shotAt(t){const i=Math.min(SHOTS.length-1,CUTS.filter(c=>t>=c).length-1);return [i,t-CUTS[i]];}
function render(t){const [i,lt]=shotAt(t);const NS=3;
 for(let k=0;k<NS;k++){const tt=Math.max(0,lt-k*(1/60)/NS);const passes=SHOTS[i](tt);WM.sync();R.setClearColor(0x000000,1);R.clear();passes.forEach((p,j)=>{if(j>0)R.clearDepth();R.render(p[0],p[1]);});AX.globalAlpha=1/(k+1);AX.drawImage(R.domElement,0,0);}
 AX.globalAlpha=1;let o=DEFS;o+=labels(i,lt);ov.innerHTML=o;}
window.render=render;
(function wait(){if(pend>0||!document.fonts){setTimeout(wait,50);return;}document.fonts.load('600 64px Oswald').then(()=>document.fonts.ready).then(()=>{render(0);window.READY=true;});})();

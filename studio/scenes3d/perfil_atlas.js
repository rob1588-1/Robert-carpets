// foto de perfil del canal en inglés: node scenes3d/perfil_atlas.js -> portadas/ATLAS_perfil.png (1600x1600, pensada para recorte circular)
const {chromium}=require('playwright');const fs=require('fs');const im=f=>'data:image/jpeg;base64,'+fs.readFileSync(f).toString('base64');
const C=800,pt=(r,a)=>{const t=a*Math.PI/180;return [C+r*Math.sin(t),C-r*Math.cos(t)];};
let tk='';for(let a=0;a<360;a+=5){const big=a%90==0,mid=a%30==0;const [x,y]=pt(722,a),[u,v]=pt(big?640:mid?668:694,a);tk+=`<path d="M${x},${y}L${u},${v}" stroke="${big?'#ffd873':'#c9a24a'}" stroke-width="${big?22:mid?12:6}" stroke-linecap="round" opacity="${big?1:mid?.95:.7}"/>`;}
const html=`<body style="margin:0;background:#050b16"><svg width="1600" height="1600" xmlns="http://www.w3.org/2000/svg"><defs>
<radialGradient id="v" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#0a2a55" stop-opacity=".25"/><stop offset=".62" stop-color="#071a38" stop-opacity=".35"/><stop offset="1" stop-color="#030812" stop-opacity=".93"/></radialGradient>
<linearGradient id="l" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#fff3c4"/><stop offset=".55" stop-color="#ffc93c"/><stop offset="1" stop-color="#f0a818"/></linearGradient>
<linearGradient id="d" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#d98d0c"/><stop offset="1" stop-color="#8a4f04"/></linearGradient>
<linearGradient id="r" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#ffe9a6"/><stop offset=".5" stop-color="#b98522"/><stop offset="1" stop-color="#ffdf8a"/></linearGradient>
<filter id="s" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="26" stdDeviation="30" flood-color="#000" flood-opacity=".85"/></filter>
<filter id="g" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="60"/></filter></defs>
<image href="${im(process.argv[2]||'assets/crc_ancho_night.jpg')}" x="${process.argv[3]||-500}" y="${process.argv[4]||-300}" width="${process.argv[5]||2800}" style="filter:brightness(1.9) contrast(1.15) saturate(1.2)"/>
<rect width="1600" height="1600" fill="url(#v)"/><circle cx="800" cy="800" r="752" fill="none" stroke="url(#r)" stroke-width="26"/>${tk}
<path d="M800,300L1180,1215L800,1030L420,1215Z" fill="#ffb92e" opacity=".55" filter="url(#g)"/>
<g filter="url(#s)"><path d="M800,290L800,1035L410,1225Z" fill="url(#l)"/><path d="M800,290L1190,1225L800,1035Z" fill="url(#d)"/><path d="M800,290L1190,1225L800,1035L410,1225Z" fill="none" stroke="#fff6d8" stroke-width="9" stroke-linejoin="round" opacity=".85"/></g></svg>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1600,height:1600}});await p.setContent(html);await p.waitForTimeout(600);await p.screenshot({path:'portadas/ATLAS_perfil.png'});await b.close();})();

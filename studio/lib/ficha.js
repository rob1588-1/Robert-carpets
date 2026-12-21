// ===== Ficha de misil (estilo del Short "los 5 misiles"): misil vertical realista + nombre + datos linea por linea + cifra grande
// misil de perfil, vertical. x = centro, yb = base (toberas), h = altura total en px
function missileSide(x,yb,h,o={}){const id=uid('msd');const w=h*(o.wr||.09),col=o.col||'#d8dcdf',dk=o.dark||'#5b6066';
 const nose=h*(o.nose||.16),st=o.stages||[.36,.68];const top=yb-h;
 let g=`<defs><linearGradient id="${id}" x1="0" x2="1"><stop offset="0" stop-color="${dk}"/><stop offset=".22" stop-color="${col}"/><stop offset=".42" stop-color="#fff" stop-opacity=".9"/><stop offset=".6" stop-color="${col}"/><stop offset="1" stop-color="${dk}"/></linearGradient>
 <linearGradient id="${id}n" x1="0" x2="1"><stop offset="0" stop-color="#2a2d31"/><stop offset=".45" stop-color="#8b9096"/><stop offset="1" stop-color="#1d1f22"/></linearGradient></defs>`;
 // sombra suave
 g+=`<ellipse cx="${x+w*.4}" cy="${yb+6}" rx="${w*1.3}" ry="${w*.22}" fill="#000" opacity=".45" filter="url(#bl6)"/>`;
 // tobera y faldon
 g+=`<path d="M${x-w*.36} ${yb} L${x-w*.46} ${yb+w*.35} L${x+w*.46} ${yb+w*.35} L${x+w*.36} ${yb}Z" fill="url(#${id}n)"/>`;
 g+=`<path d="M${x-w*.5} ${yb} L${x-w*.55} ${yb-w*.4} L${x-w*.5} ${yb-w*.9} L${x+w*.5} ${yb-w*.9} L${x+w*.55} ${yb-w*.4} L${x+w*.5} ${yb}Z" fill="url(#${id})" stroke="#222" stroke-width="1"/>`;
 // cuerpo
 const by=top+nose;g+=`<rect x="${x-w/2}" y="${by}" width="${w}" height="${yb-w*.9-by}" fill="url(#${id})" stroke="#222" stroke-width="1"/>`;
 // ojiva (punta)
 const nc=o.noseCol?`url(#${id}n)`:`url(#${id})`;
 g+=`<path d="M${x-w/2} ${by} C${x-w/2} ${by-nose*.55} ${x-w*.12} ${top+nose*.08} ${x} ${top} C${x+w*.12} ${top+nose*.08} ${x+w/2} ${by-nose*.55} ${x+w/2} ${by}Z" fill="${nc}" stroke="#222" stroke-width="1"/>`;
 // separacion de etapas y detalles
 st.forEach(f=>{const yy=yb-(yb-by)*f;g+=`<rect x="${x-w/2}" y="${yy-2}" width="${w}" height="4" fill="#1c1e21" opacity=".85"/><rect x="${x-w/2}" y="${yy+2}" width="${w}" height="1.5" fill="#fff" opacity=".35"/>`;});
 g+=`<rect x="${x-w/2}" y="${by+h*.02}" width="${w}" height="3" fill="#1c1e21" opacity=".7"/>`;
 g+=`<line x1="${x+w*.28}" y1="${by+h*.05}" x2="${x+w*.28}" y2="${yb-w*1.2}" stroke="#000" stroke-opacity=".25" stroke-width="2"/>`;
 // nombre pintado a lo largo del cuerpo
 if(o.label){const ly=(by+yb)/2+h*.06;g+=`<text transform="translate(${x+w*.18},${ly}) rotate(-90)" text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="${w*.42}" letter-spacing="${w*.05}" fill="${o.labelCol||'#20242a'}" opacity=".85">${o.label}</text>`;}
 // bandera pequeña pintada
 if(o.flag){const fw=w*.5,fh=fw*.66,fy=yb-(yb-by)*.18;g+=`<svg x="${x-fw/2}" y="${fy}" width="${fw}" height="${fh}" viewBox="0 0 ${fw*3} ${fh*3}" preserveAspectRatio="none">${FL[o.flag](fw*3,fh*3)}</svg><rect x="${x-fw/2}" y="${fy}" width="${fw}" height="${fh}" fill="none" stroke="#000" stroke-opacity=".4"/>`;}
 return g;}
// linea de dato: etiqueta pequeña + valor grande
function fichaRow(x,y,lab,val,e){if(e<=0)return '';const a=clamp(e/.3,0,1);return `<g opacity="${a}" transform="translate(${(1-ease(a))*40},0)"><text x="${x}" y="${y}" font-family="Montserrat" font-weight="800" font-size="24" letter-spacing="3" fill="#c8d2de" stroke="#000" stroke-width="4" paint-order="stroke">${lab}</text><text x="${x}" y="${y+50}" font-family="Montserrat" font-weight="900" font-size="46" fill="#fff" stroke="#000" stroke-width="6" paint-order="stroke">${val}</text></g>`;}
// cifra grande abajo al centro (texto + subtitulo)
function bigFig(txt,sub,e,col='#ffd60a'){if(e<=0)return '';const k=back(clamp(e/.35,0,1));return `<g transform="translate(960,985) scale(${k})" opacity="${clamp(e/.15,0,1)}"><text text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="92" fill="${col}" stroke="#000" stroke-width="12" paint-order="stroke">${txt}</text>${sub?`<text y="50" text-anchor="middle" font-family="Montserrat" font-weight="800" font-size="28" letter-spacing="4" fill="#fff" stroke="#000" stroke-width="6" paint-order="stroke">${sub}</text>`:''}</g>`;}
// escena completa de ficha. cfg: {K, fill:(z)=>svg (pais relleno, en coords de mundo), names:(S)=>svg, flag, country, name, ms:{...opciones missileSide}, rows:[[lab,val,t]], big:[txt,sub,t], col}
function fichaScene(cfg){setScene(t=>{const c=cam(cfg.K,t);const S=ll=>scr(c,ll);const z=c.z;
 let g=`<g transform="${camT(c)}">${baseMap(z)}${bordersW(z)}${cfg.fill(t,z)}</g>`;
 g+=`<rect width="1920" height="1080" fill="#000" opacity=".28"/>`;
 if(cfg.names)g+=cfg.names(S,t);
 // misil sube desde abajo
 const em=ease(clamp((t-.3)/1.1,0,1));const H=cfg.ms.h||820;const mx=cfg.mx||520;
 g+=`<g transform="translate(0,${(1-em)*1100})">${missileSide(mx,170+H,H,cfg.ms)}</g>`;
 // cabecera: bandera + pais + nombre
 const X=mx+140;const eh=t-.9;
 if(eh>0){const a=clamp(eh/.3,0,1);g+=flagCirc(X+40,250,36,cfg.flag,eh)+`<g opacity="${a}"><text x="${X+96}" y="262" font-family="Montserrat" font-weight="900" font-size="34" letter-spacing="4" fill="#fff" stroke="#000" stroke-width="5" paint-order="stroke">${cfg.country}</text></g>`;}
 const en=t-1.3;if(en>0)g+=`<g transform="translate(${X},360) scale(${back(clamp(en/.35,0,1))})" opacity="${clamp(en/.15,0,1)}"><text font-family="Montserrat" font-weight="900" font-size="88" fill="${cfg.col||'#ffd60a'}" stroke="#000" stroke-width="10" paint-order="stroke">${cfg.name}</text></g>`;
 cfg.rows.forEach(([l,v,t0],i)=>g+=fichaRow(X,430+i*108,l,v,t-t0));
 if(cfg.big){const [a,b,t0]=cfg.big;g+=`<g opacity="${1}">${bigFig(a,b,t-t0,cfg.bigCol)}</g>`;}
 g+=vignette();g+=`<rect width="1920" height="1080" fill="#000" opacity="${1-clamp(t/.35,0,1)}"/>`;return g;});}

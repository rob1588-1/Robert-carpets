// PARTE 1: Pangea (≈21,5 s sin voz; luego se re-cronometra a la voz)
const CUTS=[0,4.6,7.6,11.6,16.0,21.6];
const ALL=['NA','SA','AF','EA','IN','AU','AQ','GL','AR','MG'],NORTH=['NA','EA','GL'],SOUTH=['SA','AF','IN','AU','AQ','AR','MG'];
function RIFT(t){const a=GP(-72,40,101,t),b=GP(-9,30,714,t);return [(a[0]+b[0])/2,(a[1]+b[1])/2-4];}
const SH=[
 // 0: hoy → hace 200 Ma; se camina de Brasil a África
 lt=>{const tt=200*ease(E(lt,.3,3.0));return {t:tt,cam:camL([-20,-6,100],[-12,-6,84],ease(lt/4.6)),flags:[['br','br',.45*E(lt,.2,.6)],['ao','ao',.45*E(lt,.2,.6)]],borders:.3}},
 // 1: Pangea entera
 lt=>({t:200,cam:camL([-12,-6,84],[8,0,150],ease(lt/2.2)),neon:[ALL,.55+.35*Math.sin(lt*4),'#fff2b0'],borders:.2}),
 // 2: Laurasia (norte)
 lt=>({t:200,cam:camL([8,0,150],[8,32,125],ease(lt/2)),neon:[NORTH,E(lt,.2,.6),'#7fd0ff'],dim:(g)=>NORTH.includes(g)?1:lr(1,.55,E(lt,.2,.6)),borders:.2}),
 // 3: Gondwana (sur)
 lt=>({t:200,cam:camL([8,32,125],[12,-30,150],ease(lt/2)),neon:[SOUTH,E(lt,.2,.6),'#7dff8f'],dim:(g)=>SOUTH.includes(g)?1:lr(1,.55,E(lt,.2,.6)),borders:.2}),
 // 4: no explotó: el calor la estira y se abren grietas con lava
 lt=>{const tt=lr(200,191,E(lt,.6,5));return {t:tt,cam:camL([18,-28,120],RIFT(tt).concat(72),ease(lt/2.4)),cracks:[[['NA'],[-82,-52,24,50],E(lt,1.4,1.2)*(.85+.15*Math.sin(lt*9)),5],[['AF'],[-18,-4,8,37],E(lt,1.4,1.2)*(.85+.15*Math.sin(lt*9)),5],[['SA'],[-52,-34,-40,2],E(lt,2.6,1.2)*.8,4],[['AF'],[5,16,-35,5],E(lt,2.6,1.2)*.8,4]],borders:.15}}];
function labels(i,lt,o){let s='';const L=(n,e,sz,col,dy)=>{const p=LL(n);s+=lab(p[0],p[1]+(dy||0),n,e,sz,col);};
 if(i==0){s+=lt<2.3?hookT([['HACE',80,'#fff'],['200',250,'#ffd21a'],['MILLONES DE AÑOS',96,'#fff']],lt+.3,250):hookT([['DE BRASIL',120,'#fff'],['A ÁFRICA',120,'#ffd21a'],['CAMINANDO',84,'#fff']],lt-2.3,250);s+=maChip(o.t,lt-.3);
  const b=LL('BRASIL'),a=LL('ANGOLA');s+=lab(b[0]-60,b[1]+56,'BRASIL',lt-.4,64,'#fff');s+=lab(a[0]+70,a[1]+56,'ÁFRICA',lt-.4,64,'#fff');s+=flagC(b[0]-60,b[1]-40,40,'br',lt-.5)+flagC(a[0]+70,a[1]-40,40,'ao',lt-.5);
  s+=steps([b[0]-60,b[1]],[a[0]+70,a[1]],E(lt,3.3,1.2),lt-3.3);if(lt>3.6)s+=chip(1500,'SIN MOJARSE LOS PIES',lt-3.6,'#fff');}
 if(i==1){s+=hookT([['PANGEA',190,'#ffd21a'],['TODOS LOS CONTINENTES EN UNO',54,'#fff']],lt-.1,260);s+=maChip(200,1);s+=oceans(lt-1);}
 if(i==2||i==3)s+=maChip(200,1)+oceans(1);
 if(i==2){s+=topL('LAURASIA','EL NORTE',lt-.1,'#7fd0ff');L('NORTEAMÉRICA',lt-.6,40);L('EUROPA',lt-1.1,40);L('ASIA',lt-1.6,46);L('GROENLANDIA',lt-1.1,30);}
 if(i==3){s+=topL('GONDWANA','EL SUR',lt-.1,'#7dff8f');L('SUDAMÉRICA',lt-.5,50);L('ÁFRICA',lt-.9,58);L('INDIA',lt-1.3,48);L('ANTÁRTIDA',lt-1.8,52,'#fff',-120);L('AUSTRALIA',lt-2.3,46);}
 if(i==4){s+=topL(lt<2?'NO EXPLOTÓ':'SE ESTIRÓ',lt<2?'':'HASTA ROMPERSE',lt<2?lt-.1:lt-2,lt<2?'#fff':'#ff8a3a');
  const n=LL('MARRUECOS'),w=PT(-80,40,101);const cx=(n[0]+PT(-72,40,101)[0])/2,cy=(n[1]+PT(-72,40,101)[1])/2;s+=pulse(cx,cy+40,lt,'#ff5a1a',220*E(lt,.3,.4));
  s+=arrow([cx-60,cy+40],[cx-280,cy+40],E(lt,1.0,.8),'#fff',9)+arrow([cx+60,cy+40],[cx+280,cy+40],E(lt,1.0,.8),'#fff',9);
  s+=lab(w[0]-60,w[1]-60,'NORTEAMÉRICA',lt-.4,40)+lab(n[0]+90,n[1]+60,'ÁFRICA',lt-.4,44);
  if(lt>2.4)s+=chip(1480,'GRIETAS LLENAS DE LAVA',lt-2.4,'#ff8a3a');s+=maChip(o.t,1);}
 return s;}
function render(t){const [i,lt]=shotAt(t);const o=SH[i](lt);prep(o);o.svg=labels(i,lt,o);draw(o);}

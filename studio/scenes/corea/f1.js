// COREA f1: ficha del Hwasong-19 (estilo del Short de los 5 misiles) (9 s)
const D=9;
fichaScene({K:[[0,117,39.8,1.3],[9,117.5,39.8,1.38]],flag:'kp',country:'COREA DEL NORTE',name:'HWASONG-19',
 fill:(t,z)=>kpHL(ease(clamp(t/1.2,0,1)),1,.4),
 ms:{h:880,wr:.09,col:'#5b6343',dark:'#22261a',label:'HWASONG-19',labelCol:'#e8e4cc',flag:'kp',noseCol:1,stages:[.4,.7]},
 rows:[['ALCANCE','+15.000 KM',2.2],['LONGITUD','≈ 28 METROS',3.0],['COMBUSTIBLE','SÓLIDO',3.8],['ÚLTIMA PRUEBA','2024',4.6]],
 big:['+15.000 KM','TODO EE. UU. A SU ALCANCE',6.2]});
whenReady(['assets/world_day.jpg','assets/kr_day.jpg']);

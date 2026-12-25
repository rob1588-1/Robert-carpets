// EE. UU. f1: ficha del Minuteman III (estilo del Short de los 5 misiles) (9 s)
const D=9;
fichaScene({K:[[0,-96,40,.62],[9,-95,40,.66]],flag:'us',country:'ESTADOS UNIDOS',name:'MINUTEMAN III',
 fill:(t,z)=>traceS(USS,'#3d8bff',ease(clamp(t/1.2,0,1)),1,.32),
 ms:{h:800,wr:.085,col:'#e4e7ea',dark:'#7d848c',label:'UNITED STATES',labelCol:'#1b2a4a',flag:'us',noseCol:1,stages:[.36,.64]},
 rows:[['EN SERVICIO','DESDE 1970',2.2],['LONGITUD','18 METROS',3.0],['COMBUSTIBLE','SÓLIDO',3.8],['ALCANCE','13.000 KM',4.6]],
 big:['24.000 KM/H','DE VELOCIDAD',6.2]});
whenReady(['assets/world_day.jpg','assets/na_day.jpg']);

// RUSIA f1: ficha del Sarmat (estilo del Short de los 5 misiles) (9 s)
const D=9;
fichaScene({K:[[0,72,60,.3],[9,74,60,.32]],flag:'ru',country:'RUSIA',name:'SARMAT',
 fill:(t,z)=>{const a=ease(clamp(t/1.2,0,1));return `<path d="${RUP}" fill="#ff4d6d" fill-opacity="${.32*a}" stroke="#ff4d6d" stroke-width="3" stroke-opacity="${a}" vector-effect="non-scaling-stroke"/>`;},
 ms:{h:860,wr:.105,col:'#6f7a66',dark:'#2c3329',label:'SARMAT',labelCol:'#e9ecef',flag:'ru',noseCol:1,stages:[.34,.6]},
 rows:[['EN OCCIDENTE','"SATÁN II"',2.2],['PESO','+200 TONELADAS',3.0],['ALCANCE','18.000 KM',3.8],['OJIVAS','10 O MÁS',4.6]],
 big:['18.000 KM','DE ALCANCE',6.2]});
whenReady(['assets/world_day.jpg','assets/rw_day.jpg']);

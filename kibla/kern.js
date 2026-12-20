/* Rechenkern der Kibla-App: Richtung und Entfernung zur Kaaba, Missweisung, Sonnenstand.
   Alles läuft auf dem Gerät, ohne Netz. */
(function(root){
"use strict";
const R=Math.PI/180,KAABA={lat:21.422487,lon:39.826206};
const n360=x=>((x%360)+360)%360;
const diff=(a,b)=>{const d=n360(a-b);return d>180?d-360:d}; // kürzester Weg von b nach a, -180..180

/* Großkreis: Anfangskurs zur Kaaba, in Grad von geografisch Nord */
function qibla(lat,lon){
 const a=lat*R,b=KAABA.lat*R,d=(KAABA.lon-lon)*R;
 return n360(Math.atan2(Math.sin(d)*Math.cos(b),Math.cos(a)*Math.sin(b)-Math.sin(a)*Math.cos(b)*Math.cos(d))/R);
}
function distance(a1,o1,a2=KAABA.lat,o2=KAABA.lon){
 const s=Math.sin((a2-a1)*R/2),t=Math.sin((o2-o1)*R/2),h=s*s+Math.cos(a1*R)*Math.cos(a2*R)*t*t;
 return 12742.0176*Math.asin(Math.min(1,Math.sqrt(h)));
}

/* World Magnetic Model 2025 (NOAA/BGS, gültig 2025 bis 2030). Zeilen [g,h,dg,dh], n=1..12, m=0..n */
const WMM=[[-29351.8,0.0,12.0,0.0],[-1410.8,4545.4,9.7,-21.5],[-2556.6,0.0,-11.6,0.0],[2951.1,-3133.6,-5.2,-27.7],[1649.3,-815.1,-8.0,-12.1],[1361.0,0.0,-1.3,0.0],[-2404.1,-56.6,-4.2,4.0],[1243.8,237.5,0.4,-0.3],[453.6,-549.5,-15.6,-4.1],[895.0,0.0,-1.6,0.0],[799.5,278.6,-2.4,-1.1],[55.7,-133.9,-6.0,4.1],[-281.1,212.0,5.6,1.6],[12.1,-375.6,-7.0,-4.4],[-233.2,0.0,0.6,0.0],[368.9,45.4,1.4,-0.5],[187.2,220.2,0.0,2.2],[-138.7,-122.9,0.6,0.4],[-142.0,43.0,2.2,1.7],[20.9,106.1,0.9,1.9],[64.4,0.0,-0.2,0.0],[63.8,-18.4,-0.4,0.3],[76.9,16.8,0.9,-1.6],[-115.7,48.8,1.2,-0.4],[-40.9,-59.8,-0.9,0.9],[14.9,10.9,0.3,0.7],[-60.7,72.7,0.9,0.9],[79.5,0.0,-0.0,0.0],[-77.0,-48.9,-0.1,0.6],[-8.8,-14.4,-0.1,0.5],[59.3,-1.0,0.5,-0.8],[15.8,23.4,-0.1,0.0],[2.5,-7.4,-0.8,-1.0],[-11.1,-25.1,-0.8,0.6],[14.2,-2.3,0.8,-0.2],[23.2,0.0,-0.1,0.0],[10.8,7.1,0.2,-0.2],[-17.5,-12.6,0.0,0.5],[2.0,11.4,0.5,-0.4],[-21.7,-9.7,-0.1,0.4],[16.9,12.7,0.3,-0.5],[15.0,0.7,0.2,-0.6],[-16.8,-5.2,-0.0,0.3],[0.9,3.9,0.2,0.2],[4.6,0.0,-0.0,0.0],[7.8,-24.8,-0.1,-0.3],[3.0,12.2,0.1,0.3],[-0.2,8.3,0.3,-0.3],[-2.5,-3.3,-0.3,0.3],[-13.1,-5.2,0.0,0.2],[2.4,7.2,0.3,-0.1],[8.6,-0.6,-0.1,-0.2],[-8.7,0.8,0.1,0.4],[-12.9,10.0,-0.1,0.1],[-1.3,0.0,0.1,0.0],[-6.4,3.3,0.0,0.0],[0.2,0.0,0.1,-0.0],[2.0,2.4,0.1,-0.2],[-1.0,5.3,-0.0,0.1],[-0.6,-9.1,-0.3,-0.1],[-0.9,0.4,0.0,0.1],[1.5,-4.2,-0.1,0.0],[0.9,-3.8,-0.1,-0.1],[-2.7,0.9,-0.0,0.2],[-3.9,-9.1,-0.0,-0.0],[2.9,0.0,0.0,0.0],[-1.5,0.0,-0.0,-0.0],[-2.5,2.9,0.0,0.1],[2.4,-0.6,0.0,-0.0],[-0.6,0.2,0.0,0.1],[-0.1,0.5,-0.1,-0.0],[-0.6,-0.3,0.0,-0.0],[-0.1,-1.2,-0.0,0.1],[1.1,-1.7,-0.1,-0.0],[-1.0,-2.9,-0.1,0.0],[-0.2,-1.8,-0.1,0.0],[2.6,-2.3,-0.1,0.0],[-2.0,0.0,0.0,0.0],[-0.2,-1.3,0.0,-0.0],[0.3,0.7,-0.0,0.0],[1.2,1.0,-0.0,-0.1],[-1.3,-1.4,-0.0,0.1],[0.6,-0.0,-0.0,-0.0],[0.6,0.6,0.1,-0.0],[0.5,-0.1,-0.0,-0.0],[-0.1,0.8,0.0,0.0],[-0.4,0.1,0.0,-0.0],[-0.2,-1.0,-0.1,-0.0],[-1.3,0.1,-0.0,0.0],[-0.7,0.2,-0.1,-0.1]];
/* Missweisung in Grad, Ost positiv: geografisch = magnetisch + Missweisung */
function declination(lat,lon,date=new Date()){
 const y=date.getUTCFullYear(),yr=y+(date-Date.UTC(y,0,1))/(Date.UTC(y+1,0,1)-Date.UTC(y,0,1));
 const dt=Math.max(0,Math.min(5,yr-2025)),A=6378.137,B=6356.7523142;
 const f=Math.max(-89.99,Math.min(89.99,lat))*R,l=lon*R,N=A*A/Math.hypot(A*Math.cos(f),B*Math.sin(f));
 const p=N*Math.cos(f),z=N*B*B/(A*A)*Math.sin(f),r=Math.hypot(p,z),c=z/r,s=p/r,psi=Math.atan2(z,p)-f;
 const P=[[1]],D=[[0]];let X=0,Y=0,Z=0,i=0;
 for(let n=1;n<=12;n++){
  P[n]=[];D[n]=[];
  for(let m=0;m<=n;m++){
   if(m===n){const k=n===1?1:Math.sqrt((2*n-1)/(2*n));
    P[n][n]=k*s*P[n-1][n-1];D[n][n]=k*(s*D[n-1][n-1]+c*P[n-1][n-1]);
   }else{const q=Math.sqrt(n*n-m*m),k=n>1&&m<=n-2?Math.sqrt((n-1)*(n-1)-m*m):0,P2=k?P[n-2][m]:0,D2=k?D[n-2][m]:0;
    P[n][m]=((2*n-1)*c*P[n-1][m]-k*P2)/q;D[n][m]=((2*n-1)*(c*D[n-1][m]-s*P[n-1][m])-k*D2)/q}
   const w=WMM[i++],g=w[0]+dt*w[2],h=w[1]+dt*w[3],cm=Math.cos(m*l),sm=Math.sin(m*l),e=Math.pow(6371.2/r,n+2);
   X+=e*(g*cm+h*sm)*D[n][m];Y+=e*m*(g*sm-h*cm)*P[n][m]/s;Z-=e*(n+1)*(g*cm+h*sm)*P[n][m];
  }
 }
 return Math.atan2(Y,X*Math.cos(psi)-Z*Math.sin(psi))/R;
}

/* Sonnenstand nach der NOAA-Näherung: Azimut von geografisch Nord und Höhe, in Grad */
function sun(lat,lon,date=new Date()){
 const T=(date/864e5+2440587.5-2451545)/36525;
 const L=n360(280.46646+T*(36000.76983+T*.0003032)),M=(357.52911+T*(35999.05029-.0001537*T))*R,e=.016708634-T*.000042037;
 const C=Math.sin(M)*(1.914602-T*.004817)+Math.sin(2*M)*.019993+Math.sin(3*M)*.000289;
 const om=(125.04-1934.136*T)*R,la=(L+C-.00569-.00478*Math.sin(om))*R,ep=(23.4392911-.0130042*T+.00256*Math.cos(om))*R;
 const de=Math.asin(Math.sin(ep)*Math.sin(la)),y=Math.tan(ep/2)**2,L2=2*L*R;
 const eq=4/R*(y*Math.sin(L2)-2*e*Math.sin(M)+4*e*y*Math.sin(M)*Math.cos(L2)-.5*y*y*Math.sin(2*L2)-1.25*e*e*Math.sin(2*M));
 const H=(n360((date/6e4%1440+eq+4*lon)/4)-180)*R,f=lat*R;
 const alt=Math.asin(Math.sin(f)*Math.sin(de)+Math.cos(f)*Math.cos(de)*Math.cos(H));
 const az=n360(Math.atan2(Math.sin(H),Math.cos(H)*Math.sin(f)-Math.tan(de)*Math.cos(f))/R+180);
 return{az,alt:alt/R};
}
root.Kern={KAABA,n360,diff,qibla,distance,declination,sun};
})(typeof module==="object"?module.exports:window);

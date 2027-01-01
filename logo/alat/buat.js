// dijalankan di halaman: LOGO('a'|'b') menghasilkan teks SVG
window.LOGO=v=>{
 const T=(t,x,y,fs,w,isi,tepi,st,dalam,n)=>{let o='';for(let i=n;i>0;i-=2)o+=`<text x="${x+i*.35}" y="${y+i}" font-size="${fs}" textLength="${w}" fill="${dalam}" stroke="${dalam}" stroke-width="${st}" stroke-linejoin="round">${t}</text>`;return o+`<text x="${x}" y="${y}" font-size="${fs}" textLength="${w}" fill="${isi}" ${tepi?`stroke="${tepi}" stroke-width="${st}" paint-order="stroke" stroke-linejoin="round"`:''}>${t}</text>`};
 const garis=(x,y,w,c)=>[0,1,2].map(i=>`<path d="M${x+i*34} ${y+i*27}h${w-i*52}l-4 15h${-(w-i*52)}z" fill="${c}"/>`).join('');
 const f=`font-family="RubikL" font-weight="900" font-style="italic"`;
 const tinta=`<filter id="tk" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="3" seed="8"/><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 -9 6.6"/><feComposite in="SourceGraphic" operator="in"/></filter>`;
 if(v==='a')return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 640" ${f}><defs>${tinta}</defs><g transform="rotate(-5 500 320)">
  <rect x="62" y="74" width="880" height="428" rx="40" fill="#6d110c"/><rect x="50" y="56" width="880" height="428" rx="40" fill="#dc2b1f"/>
  <rect x="70" y="76" width="840" height="388" rx="26" fill="none" stroke="#fff3d6" stroke-width="11" filter="url(#tk)"/>
  ${T('SANGAT',104,254,196,760,'#fff3d6',0,0,'#7f150e',12)}${T('SEGERA',104,432,196,760,'#fff3d6',0,0,'#7f150e',12)}
  ${garis(150,486,250,'#ffc928')}<path d="M424 462h470l-26 118H398z" fill="#3a1408" transform="translate(8 12)"/><path d="M424 462h470l-26 118H398z" fill="#ffc928"/>${T('RACING',440,560,108,404,'#2a1a10',0,0,'#2a1a10',0)}</g></svg>`;
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 640" ${f}><defs>${tinta}</defs><g transform="rotate(-4 500 320)">
  ${T('SANGAT',60,226,226,860,'#ffc928','#2a1a10',20,'#7c2a12',22)}${T('SEGERA',60,424,226,860,'#ffc928','#2a1a10',20,'#7c2a12',22)}
  ${garis(120,500,280,'#fff3d6')}<g transform="rotate(-3 660 530)"><rect x="418" y="462" width="500" height="134" rx="18" fill="#fff3d6"/><g filter="url(#tk)"><rect x="431" y="475" width="474" height="108" rx="11" fill="none" stroke="#cf2418" stroke-width="9"/>${T('RACING',462,564,102,408,'#cf2418',0,0,'#cf2418',0)}</g></g></g></svg>`};

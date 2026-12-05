const $=s=>document.querySelector(s);
const card=(icon,title,desc,src)=>`<article class="card glass reveal">${src?`<img class="card-photo" src="${src}" alt="${title}" loading="lazy">`:`<div class="ic">${icon}</div>`}<h3>${title}</h3><p>${desc}</p></article>`;
const fill=(id,items)=>{const el=$(id);if(el)el.innerHTML=items.map(x=>card(...x)).join('')};
fill('#kom',[
['','MikroTik dan Routing','Mempelajari fungsi router serta dasar konfigurasi jaringan. Materi dapat mencakup pengaturan alamat IP, pembagian koneksi, manajemen bandwidth, hotspot, dan firewall agar siswa memahami bagaimana lalu lintas data diatur.','images/foto-praktik-mikrotik.webp'],
['','Linux dan Administrasi Server','Mengenal sistem operasi Linux melalui penggunaan terminal dan perintah dasar. Siswa mempelajari konsep layanan server, pengelolaan akun, konfigurasi jaringan, serta pemeliharaan sistem agar layanan dapat berjalan dengan baik.','images/foto-server-lokal.webp'],
['','Fiber Optic dan Splicing','Mengenal kabel serat optik sebagai media penghantar data berkecepatan tinggi. Pembelajaran mencakup bagian kabel, konektor, alat kerja, prosedur penanganan, serta pengenalan proses penyambungan dan pemeriksaan jaringan fiber optik.','images/foto-praktik-fiber-optik.webp'],
['','Virtualisasi dan Cloud','Memahami konsep mesin virtual yang memungkinkan beberapa sistem berjalan pada satu perangkat fisik. Siswa dapat mengenal fungsi hypervisor, pengelolaan sumber daya, serta penggunaan lingkungan virtual untuk latihan sistem dan server.','images/foto-server-lokal.webp'],
['','Internet of Things (IoT)','Mengenal hubungan antara perangkat, sensor, mikrokontroler, dan jaringan internet. Melalui contoh rangkaian sederhana, siswa mempelajari bagaimana data sensor dibaca, dikirim, dan ditampilkan untuk mendukung sistem pemantauan.','images/foto-iot-praktik-siswa.webp'],
['','Jaringan LAN dan WLAN','Mempelajari cara menghubungkan komputer dan perangkat lain melalui jaringan kabel maupun nirkabel. Materi meliputi topologi, pengalamatan IP, switch, access point, pengujian koneksi, dan penanganan gangguan jaringan.','images/foto-instalasi-jaringan-hotspot.webp'],
['','Praktik Industri dan Kunjungan','Kegiatan kunjungan atau praktik industri membantu siswa mengenal lingkungan kerja dan penerapan teknologi di lapangan. Siswa dapat mengamati prosedur kerja, peralatan, komunikasi tim, serta standar keselamatan di lingkungan industri.','images/foto-praktik-industri-kunjungan.webp'],
['','Perakitan dan Troubleshooting Hardware','Mengenal komponen komputer seperti motherboard, prosesor, memori, penyimpanan, dan catu daya. Siswa mempelajari prosedur perakitan, pemeriksaan fungsi, perawatan, serta langkah awal mengidentifikasi masalah perangkat keras.','images/foto-infrastruktur-hardware.webp']
]);
fill('#fas',[
['','Komputer Praktik','Komputer digunakan untuk latihan instalasi sistem operasi, pengolahan konfigurasi, simulasi jaringan, dan pengujian aplikasi. Perangkat ini juga menjadi sarana untuk mengembangkan keterampilan penggunaan sistem komputer secara bertahap.','images/foto-praktik-komputer.webp'],
['','Router dan Access Point','Router menghubungkan jaringan yang berbeda dan membantu mengatur lalu lintas data. Access point menyediakan koneksi nirkabel bagi perangkat, sehingga keduanya menjadi media belajar untuk memahami jaringan kabel dan Wi-Fi.','images/foto-instalasi-jaringan-hotspot.webp'],
['','Switch Jaringan','Switch menghubungkan beberapa perangkat dalam satu jaringan lokal. Melalui pengenalan perangkat ini, siswa mempelajari port jaringan, koneksi antarkomputer, serta konsep dasar pengelolaan lalu lintas data.','images/foto-praktik-mikrotik.webp'],
['','Kabel UTP dan Fiber Optik','Kabel UTP umum digunakan pada jaringan lokal, sedangkan fiber optik mengirimkan data menggunakan cahaya. Siswa mengenal karakteristik kedua media, konektor, cara pemasangan, dan penggunaannya.','images/foto-praktik-fiber-optik.webp'],
['','Peralatan Instalasi','Tang crimping, konektor RJ45, LAN tester, dan alat pendukung lain digunakan untuk mengenal proses pembuatan serta pemeriksaan kabel jaringan. Penggunaan alat harus mengikuti prosedur dan keselamatan kerja.','images/foto-infrastruktur-hardware.webp'],
['','Perangkat Server','Server menyediakan layanan dan sumber daya bagi komputer lain dalam jaringan. Pengenalan perangkat server membantu siswa memahami fungsi penyimpanan, sistem operasi server, dan layanan jaringan.','images/foto-server-lokal.webp'],
['','Perangkat Praktik Elektronika','Komponen dan perangkat elektronika digunakan untuk mengenal rangkaian sederhana serta konsep sensor dan mikrokontroler. Kegiatan ini menjadi pengantar untuk memahami penerapan Internet of Things.','images/foto-iot-praktik-siswa.webp']
]);
fill('#pro',[
['','Rancangan Jaringan dan Hotspot','Siswa dapat menyusun rancangan jaringan untuk ruang atau area tertentu, menentukan kebutuhan perangkat, membuat skema koneksi, dan mempelajari pengaturan akses Wi-Fi. Proyek ini melatih perencanaan, konfigurasi, serta pengujian konektivitas.','images/foto-instalasi-jaringan-hotspot.webp'],
['','Simulasi Server Lokal','Melalui lingkungan latihan, siswa dapat mempelajari cara menyiapkan server lokal dan mengenal layanan berbasis jaringan. Materi dapat meliputi instalasi sistem operasi server, pengaturan alamat IP, pengelolaan pengguna, dan pengujian layanan.','images/foto-server-lokal.webp'],
['','Pemantauan Suhu Berbasis IoT','Contoh proyek IoT menggabungkan sensor, mikrokontroler, dan koneksi jaringan untuk membaca kondisi lingkungan. Data yang diperoleh dapat ditampilkan pada perangkat pemantau sebagai latihan pengiriman dan penyajian informasi.','images/foto-monitoring-iot.webp']
]);
fill('#kar',[
['🧑‍💻','IT Support','Membantu pengguna menangani kendala komputer, aplikasi, dan koneksi jaringan. Pekerjaan ini membutuhkan kemampuan komunikasi, pemeriksaan masalah secara terstruktur, serta pemahaman dasar perangkat keras dan perangkat lunak.'],
['🖧','Teknisi Jaringan','Melakukan pemasangan, pemeriksaan, dan perawatan jaringan komputer. Tugasnya dapat mencakup penarikan kabel, pemasangan perangkat, pengujian koneksi, dan penanganan gangguan jaringan.','images/foto-instalasi-jaringan-hotspot.webp'],
['⚙️','Administrator Jaringan','Mengelola konfigurasi serta memantau kinerja jaringan di sebuah organisasi. Bidang ini membutuhkan pemahaman pengalamatan IP, perangkat jaringan, keamanan, dan dokumentasi konfigurasi.'],
['🗄️','System Administrator','Membantu mengelola sistem operasi dan server agar layanan teknologi informasi berjalan stabil. Pekerjaan ini berkaitan dengan akun pengguna, penyimpanan, pembaruan sistem, pencadangan, dan pemantauan layanan.'],
['🛠️','Teknisi Komputer','Memeriksa, merawat, dan memperbaiki perangkat komputer. Kemampuan yang dibutuhkan antara lain mengenali komponen, melakukan perakitan, menguji perangkat, dan menganalisis gejala kerusakan.'],
['📶','Network Engineer','Terlibat dalam perencanaan, pengembangan, dan evaluasi infrastruktur jaringan. Pekerjaan ini memerlukan pemahaman topologi, kapasitas jaringan, perangkat, keamanan, serta dokumentasi teknis.'],
['🔐','Analis Keamanan TI','Membantu mengidentifikasi risiko dan menjaga keamanan sistem serta jaringan. Bidang ini memerlukan dasar jaringan, pemahaman keamanan informasi, ketelitian, dan pembelajaran berkelanjutan.'],
['🌍','Web dan Layanan Digital','Dengan keterampilan tambahan, lulusan dapat mengembangkan kemampuan pada pengelolaan website, hosting, dan layanan digital. Bidang ini memerlukan pembelajaran lanjutan mengenai pemrograman dan pengelolaan aplikasi.']
]);

const photo=(title,src)=>`<button data-t="${title}" aria-label="Perbesar: ${title}"><span class="photo-panel" style="background-image:url('${src}')" role="img" aria-label="${title}"></span><b>${title}</b></button>`;
const makeGallery=(id,items)=>{const el=$(id);if(el)el.innerHTML=items.map(([t,s])=>photo(t,s)).join('')};
makeGallery('#keg',[
['Praktik komputer di laboratorium','images/foto-praktik-komputer.webp'],
['Praktik konfigurasi MikroTik','images/foto-praktik-mikrotik.webp'],
['Pengenalan fiber optik','images/foto-praktik-fiber-optik.webp'],
['Kegiatan praktik perangkat','images/foto-infrastruktur-hardware.webp'],
['Kegiatan pembelajaran IoT','images/foto-iot-praktik-siswa.webp'],
['Kunjungan industri','images/foto-kunjungan-industri.webp']
]);
makeGallery('#gal',[
['Praktik jaringan dan perangkat','images/foto-praktik-mikrotik.webp'],
['Praktik fiber optik','images/foto-praktik-fiber-optik.webp'],
['Kegiatan siswa di laboratorium','images/foto-siswa-smk-1.png'],
['Pembelajaran komputer','images/foto-siswa-smk-2.png'],
['Pengenalan perangkat server','images/foto-server-lokal.webp'],
['Pemasangan jaringan nirkabel','images/foto-instalasi-jaringan-hotspot.webp'],
['Praktik industri','images/foto-praktik-industri-kunjungan.webp'],
['Kegiatan monitoring perangkat','images/foto-monitoring-iot.webp']
]);
const lb=$('#lb'),close=()=>lb.classList.remove('on');
document.addEventListener('click',e=>{
 const b=e.target.closest('.gal button');
 if(b){const p=b.querySelector('.photo-panel');$('#lbimg').style.backgroundImage=p.style.backgroundImage;$('#lbcap').textContent=b.dataset.t;lb.classList.add('on');$('#x').focus()}
 else if(e.target===lb||e.target.id==='x')close();
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
$('#burger').onclick=()=>{const open=$('#links').classList.toggle('open');$('#burger').setAttribute('aria-expanded',open)};
$('#links').onclick=e=>{if(e.target.closest('a'))$('#links').classList.remove('open')};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
(()=>{const pg=document.createElement('div');pg.id='prog';const gl=document.createElement('div');gl.id='glow';document.body.append(pg,gl);
addEventListener('scroll',()=>{const h=document.documentElement;pg.style.width=(h.scrollTop/Math.max(1,h.scrollHeight-h.clientHeight)*100)+'%'},{passive:true});
document.addEventListener('pointermove',e=>{gl.style.left=e.clientX+'px';gl.style.top=e.clientY+'px';const c=e.target.closest&&e.target.closest('.card');if(!c)return;const r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')});
const ls=[...document.querySelectorAll('.links a')];
const nio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)ls.forEach(a=>a.classList.toggle('act',a.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
document.querySelectorAll('section[id]').forEach(s=>nio.observe(s));
})();
(()=>{const bn=document.querySelector('.banner'),tr=document.createElement('div');tr.className='track';[...bn.children].forEach(d=>tr.appendChild(d));bn.appendChild(tr);[...tr.children].forEach(d=>tr.appendChild(d.cloneNode(true)));
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;let x=0,last=performance.now();
function mv(t){const dt=Math.min(t-last,60);last=t;const half=tr.scrollWidth/2;x=(x+dt*.025)%half;tr.style.transform=`translateX(${-x}px)`;requestAnimationFrame(mv)}requestAnimationFrame(mv)})();
const cv=$('#net'),cx=cv.getContext('2d');let W,H,P=[];
function size(){W=cv.width=cv.offsetWidth;H=cv.height=cv.offsetHeight;P=Array.from({length:Math.min(65,Math.floor(W/18))},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35}))}
size();addEventListener('resize',size);const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
(function draw(){cx.clearRect(0,0,W,H);P.forEach((p,i)=>{if(!still){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1}
cx.fillStyle='rgba(34,211,238,.8)';cx.beginPath();cx.arc(p.x,p.y,1.6,0,7);cx.fill();
for(let j=i+1;j<P.length;j++){const q=P[j],d=Math.hypot(p.x-q.x,p.y-q.y);if(d<130){cx.strokeStyle=`rgba(80,150,255,${.25*(1-d/130)})`;cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(q.x,q.y);cx.stroke()}}});requestAnimationFrame(draw)})();
const lines=['tkj@muhiyo:~$ whoami','Teknik Komputer dan Jaringan','','tkj@muhiyo:~$ skills','Networking • Linux • Server • IoT • Fiber Optic','','tkj@muhiyo:~$ status','READY TO BUILD THE FUTURE'];
let li=0,ci=0,out='';const T=$('#typed');
function type(){if(!T||li>=lines.length)return;const l=lines[li];if(still){T.textContent=lines.join('\n');return}
if(ci<l.length){T.textContent=out+l.slice(0,++ci);setTimeout(type,l[0]==='$'?42:14)}else{out+=l+'\n';li++;ci=0;setTimeout(type,320)}}type();

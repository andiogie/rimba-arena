const H0=(n,hp,atk,rg,a,b,u)=>({n,hp,atk,rg,s:[a,b,u]});
let HERO=[H0('Bara',750,48,60,['tembak',90,5],['lompat',80,6],['area',260,18]),
H0('Gatra',950,35,60,['perisai',180,9],['lompat',60,7],['area',200,18]),
H0('Tirta',620,35,150,['tembak',80,5],['sembuh',100,8],['sembuh',280,22]),
H0('Sekar',580,48,190,['tembak',110,5],['lompat',40,7],['area',250,18]),
H0('Wulan',540,40,170,['tembak',130,5],['perisai',120,10],['area',320,20])];
let milikku=[];try{milikku=JSON.parse(localStorage.getItem('hero'))||[]}catch(e){}
const gambar=h=>{if(h.img&&!h.el){h.el=new Image;h.el.src=h.badan||h.img}};
const rupa=(baju,rambut,belakang,depan,senjata,wanita)=>'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="128" viewBox="0 0 96 128"><g stroke="#1b1b24" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><g fill="${rambut}">${belakang}</g><path fill="#3b3550" d="M36 92h10v30H32zM50 92h10l4 30H50z"/><path fill="${baju}" d="${wanita?'M36 56h24l-3 18 13 28H26l13-28z':'M28 56h40l-7 42H35z'}"/><g id="a"><path fill="none" stroke="#c98a62" stroke-width="8" d="M32 62L22 84M64 62l10 18"/></g><circle fill="#e8ad80" cx="48" cy="36" r="20"/><g fill="${rambut}">${depan}</g><path d="M45 39v3M58 39v3M48 48q5 3 9 0"/><g id="a">${senjata}</g></g></svg>`);
[rupa('#c43d2f','#241a18','','<path d="M27 34Q24 8 50 12l8-6 2 10q12 4 9 20-12-14-42-2z"/><path fill="#f2c14e" d="M29 26h39v6H29z"/>','<path fill="#d9dee6" d="M72 82l8-54 12 8-12 48z"/><path d="M68 80l18 6"/>'),
rupa('#6f7f8c','#4a3526','','<path d="M26 34q0-24 22-24t22 24l-8-8H34z"/><path d="M34 46q14 20 30 0l-4 14H40z"/>','<path fill="#8aa6b8" d="M62 62l28 4-3 28-13 12-12-16z"/><path stroke="#f2c14e" d="M76 72v24"/>'),
rupa('#e9efe2','#1f3a4a','','<path d="M27 36Q22 10 48 11t23 23q-20-4-28-14-4 12-16 16z"/>','<path stroke="#8b5a2b" stroke-width="5" d="M78 44v70"/><circle fill="#6ff0c0" cx="78" cy="40" r="9"/>'),
rupa('#2f8f5b','#2a1712','<path d="M30 22Q6 40 14 74q14-4 20-30z"/>','<path d="M27 36Q24 10 48 12q24 0 22 26-8-16-20-18-6 12-23 16z"/><circle fill="#ff8fa3" cx="34" cy="18" r="5"/>','<path fill="none" stroke="#8b5a2b" stroke-width="5" d="M74 48q28 32 0 64"/><path d="M74 48v64M60 80h30"/>',1),
rupa('#6b3fa0','#3a2a6e','<path d="M28 24q-12 30-6 58h52q6-30-6-58z"/>','<path d="M27 34Q28 12 48 12t22 24q-22-2-32-14-2 8-11 12z"/><path fill="#f2c14e" d="M38 14l5-10 6 8 6-8 4 11z"/>','<circle fill="#ffb347" cx="80" cy="72" r="11"/><path fill="#ff6a3d" d="M74 68q4-18 8-4 8-6 6 8z"/>',1)].forEach((g,i)=>{HERO[i].img=g;const a=g.indexOf(',')+1;HERO[i].badan=g.slice(0,a)+encodeURIComponent(decodeURIComponent(g.slice(a)).replace(/<g id="a">.*?<\/g>/g,''))});

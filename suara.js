let ac,bisu=false,ketuk=0;
function nada(f,d,tipe,vol,tunda=0){if(!ac||bisu)return;const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+tunda;o.type=tipe;o.frequency.value=f;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)}
function bunyi(){if(ac)return ac.resume();try{ac=new(window.AudioContext||window.webkitAudioContext)}catch(e){return}[392,523,659,784].forEach((f,i)=>nada(f,.5,'triangle',.15,i*.13))}
addEventListener('pointerdown',bunyi);addEventListener('keydown',bunyi);
setInterval(()=>{if(!ac||document.hidden)return;const i=ketuk++;if(on){nada([110,110,131,98][i>>3&3],.16,'square',.05);if(i%4==0)nada(60,.12,'sine',.2);if(i%2==0)nada([440,523,659,523,587,494,392,494][i/2%8],.18,'triangle',.06)}else if(i>6&&i%2==0){nada([262,330,392,523,220,262,330,440][i/2%8],.6,'triangle',.07);if(i%16==0)nada(i%32?110:131,2,'sine',.08)}},180);

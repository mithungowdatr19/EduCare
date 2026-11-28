const c=document.getElementById('writingCanvas'),x=c.getContext('2d');
const pen=document.getElementById('penBtn'),erase=document.getElementById('eraseBtn');
const undo=document.getElementById('undoBtn'),clear=document.getElementById('clearBtn');
let draw=false,rub=false,history=[],px=0,py=0;

function resize(){
 const old=document.createElement('canvas');
 old.width=c.width;old.height=c.height;
 if(old.width)old.getContext('2d').drawImage(c,0,0);
 const w=c.clientWidth,h=c.clientHeight,d=window.devicePixelRatio||1;
 c.width=w*d;c.height=h*d;x.setTransform(d,0,0,d,0,0);
 if(old.width)x.drawImage(old,0,0,old.width,old.height,0,0,w,h);
}
function save(){history.push(x.getImageData(0,0,c.width,c.height));if(history.length>30)history.shift();}
c.onpointerdown=e=>{
 e.preventDefault();draw=true;c.setPointerCapture(e.pointerId);save();
 const r=c.getBoundingClientRect();px=e.clientX-r.left;py=e.clientY-r.top;
 x.beginPath();x.arc(px,py,rub?12:1.5,0,Math.PI*2);
 x.globalCompositeOperation=rub?'destination-out':'source-over';x.fillStyle='#fff';x.fill();x.globalCompositeOperation='source-over';
};
c.onpointermove=e=>{
 if(!draw)return;
 const r=c.getBoundingClientRect(),a=e.clientX-r.left,b=e.clientY-r.top;
 x.beginPath();x.moveTo(px,py);x.lineTo(a,b);
 x.lineWidth=rub?26:3;x.lineCap='round';x.lineJoin='round';
 x.globalCompositeOperation=rub?'destination-out':'source-over';x.strokeStyle='#fff';x.stroke();x.globalCompositeOperation='source-over';px=a;py=b;
};
function stop(){draw=false;x.closePath();}
c.onpointerup=stop;c.onpointercancel=stop;
undo.onclick=()=>{if(history.length)x.putImageData(history.pop(),0,0);};
clear.onclick=()=>{save();x.clearRect(0,0,c.width,c.height);};
pen.onclick=()=>{rub=false;pen.classList.add('active');erase.classList.remove('active');};
erase.onclick=()=>{rub=true;erase.classList.add('active');pen.classList.remove('active');};
resize();pen.classList.add('active');window.addEventListener('resize',resize);


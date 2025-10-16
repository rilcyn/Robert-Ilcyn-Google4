
// Canvas particle animation
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
let W, H, particles=[];
function resize(){ W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }
window.addEventListener('resize', resize); resize();
function makeParticle(){ return {x:Math.random()*W, y:Math.random()*H, vx:(Math.random()-0.5)*0.4, vy:(Math.random()-0.5)*0.4, r: 1+Math.random()*2}; }
for(let i=0;i<140;i++) particles.push(makeParticle());
function step(){
  ctx.clearRect(0,0,W,H);
  // subtle glow dots
  for(const p of particles){
    p.x+=p.vx; p.y+=p.vy;
    if(p.x<0||p.x>W) p.vx*=-1; if(p.y<0||p.y>H) p.vy*=-1;
    ctx.beginPath();
    ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
    ctx.fillStyle='rgba(138,180,255,0.25)';
    ctx.shadowColor='rgba(138,180,255,0.35)';
    ctx.shadowBlur=6;
    ctx.fill(); ctx.shadowBlur=0;
  }
  // connecting lines
  for(let i=0;i<particles.length;i++){
    for(let j=i+1;j<particles.length;j++){
      const a = particles[i], b = particles[j];
      const dx=a.x-b.x, dy=a.y-b.y, d=dx*dx+dy*dy;
      if(d < 120*120){
        ctx.strokeStyle='rgba(126,243,195,0.06)';
        ctx.lineWidth=1;
        ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke();
      }
    }
  }
  requestAnimationFrame(step);
}
requestAnimationFrame(step);

// Typing effect
const typer = document.getElementById('typer');
const lines = [\"I’m driven by curiosity, systems thinking, and learning by building.\",\"Always building, learning, and helping teams work smarter.\",\"Passionate about coherence in tech, design, and systems.\"];
let line=0, i=0, deleting=false, pause=0;
function typeTick(){
  if(pause>0){ pause--; return setTimeout(typeTick, 40); }
  const text = lines[line];
  if(!deleting){
    i++;
    typer.textContent = text.slice(0,i);
    if(i===text.length){ deleting=true; pause=30; }
  } else {
    i--;
    typer.textContent = text.slice(0,i);
    if(i===0){ deleting=false; line=(line+1)%lines.length; pause=10; }
  }
  setTimeout(typeTick, deleting?18:28);
}
typeTick();

// Scroll reveals
const obs = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{ if(e.isIntersecting) e.target.classList.add('in'); })
},{threshold:.16});
document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));

// Year
document.getElementById('year').textContent = new Date().getFullYear();

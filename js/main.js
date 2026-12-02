(() => {
  'use strict';
  const hero = document.querySelector('.hero');
  const source = hero;
  const lens = document.querySelector('#magnifier');
  const lensContent = document.querySelector('#lensContent');
  const dialog = document.querySelector('#infoDialog');
  const title = document.querySelector('#dialogTitle');
  const kicker = document.querySelector('#dialogKicker');
  const copy = document.querySelector('#dialogCopy');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const touch = matchMedia('(pointer: coarse)').matches;
  const secrets = [...document.querySelectorAll('[data-secret]')];
  const found = new Set();
  const mail = 'allankerry100@gmail.com';
  const content = {
    work: ['Selected work', 'A collection of concept website demos exploring different digital experiences: Hotel, Restaurant, Real Estate, Corporate and School. These are concept projects, not client commissions.'],
    about: ['A little about me', "Hi, I'm Allan Kerry — a web designer and developer. I turn ideas into thoughtful digital experiences, balancing visual clarity with practical, responsive development."],
    process: ['How I build', 'Discover the goal, plan the experience, design the interface, develop responsively, then refine the details. Clear steps, thoughtful decisions and a useful result.'],
    contact: ['Found your designer?', `Have a project, a question or an idea you'd like to explore? Get in touch and tell me what you're thinking. ${mail}`]
  };
  let x = innerWidth * .68, y = innerHeight * .58, tx = x, ty = y, lastInput = performance.now(), auto = false, raf = 0, clone;

  // Clone the complete poster hero once (excluding the glass itself); the clone is inert and purely visual.
  clone = source.cloneNode(true);
  clone.removeAttribute('id'); clone.classList.add('hero-clone'); clone.setAttribute('aria-hidden', 'true'); clone.setAttribute('inert', '');
  clone.querySelector('.magnifier')?.remove();
  clone.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));
  clone.querySelectorAll('button,a').forEach(el => { el.removeAttribute('data-dialog'); el.removeAttribute('href'); el.removeAttribute('tabindex'); });
  lensContent.appendChild(clone);
  function sizeClone(){
    const r = hero.getBoundingClientRect();
    clone.style.width = `${r.width}px`; clone.style.height = `${r.height}px`;
    clone.style.setProperty('--clone-width', `${r.width}px`); clone.style.setProperty('--clone-height', `${r.height}px`);
    const scale = 1.9;
    clone.style.transform = `translate(${lensContent.clientWidth/2 - (x-r.left)*scale}px, ${lensContent.clientHeight/2 - (y-r.top)*scale}px) scale(${scale})`;
  }
  function position(){
    const r = lens.getBoundingClientRect();
    lens.style.left = `${x}px`; lens.style.top = `${y}px`;
    const hr = hero.getBoundingClientRect();
    const radius = lensContent.clientWidth/2;
    clone.style.transform = `translate(${radius-(x-hr.left)*1.9}px, ${radius-(y-hr.top)*1.9}px) scale(1.9)`;
    checkSecrets();
  }
  function checkSecrets(){
    const r = hero.getBoundingClientRect();
    const localX=x-r.left, localY=y-r.top;
    secrets.forEach((el,i)=>{
      const b=el.getBoundingClientRect();
      const cx=b.left-r.left+b.width/2, cy=b.top-r.top+b.height/2;
      const dx=localX-cx, dy=localY-cy;
      if(Math.hypot(dx,dy)<Math.max(62,Math.min(120,b.width*.55))){
        if(!found.has(i)){found.add(i);document.querySelectorAll(`.dots i`)[i].classList.add('found');document.querySelector('#count').textContent=found.size;}
      }
    });
    if(found.size){document.querySelector('#hint').classList.add('gone');}
    if(found.size===4){document.querySelector('#hint').textContent='ALL 4 FOUND. HIRE ME? ↗';document.querySelector('#hint').classList.remove('gone');}
  }
  function setTarget(nx,ny){const r=hero.getBoundingClientRect();tx=Math.max(r.left+20,Math.min(r.right-20,nx));ty=Math.max(r.top+20,Math.min(r.bottom-20,ny));lastInput=performance.now();auto=false;}
  function frame(now){
    if(!reduced && now-lastInput>3500){auto=true;const r=hero.getBoundingClientRect();const t=(now-lastInput-3500)/1000;xTarget=r.left+r.width*(.54+.19*Math.sin(t*.32));yTarget=r.top+r.height*(.48+.23*Math.sin(t*.53));tx=xTarget;ty=yTarget;}
    x+=(tx-x)*.14;y+=(ty-y)*.14;position();raf=requestAnimationFrame(frame);
  }
  if(!reduced && !touch){hero.addEventListener('pointermove',e=>setTarget(e.clientX,e.clientY));hero.addEventListener('pointerenter',e=>setTarget(e.clientX,e.clientY));}
  if(touch){hero.addEventListener('pointerdown',e=>{setTarget(e.clientX,e.clientY);});hero.addEventListener('pointermove',e=>{if(e.buttons||e.pointerType==='touch')setTarget(e.clientX,e.clientY);});}
  addEventListener('keydown',e=>{
    if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key)){
      e.preventDefault();const step=e.shiftKey?48:16;
      if(e.key==='ArrowUp')setTarget(tx,ty-step);if(e.key==='ArrowDown')setTarget(tx,ty+step);if(e.key==='ArrowLeft')setTarget(tx-step,ty);if(e.key==='ArrowRight')setTarget(tx+step,ty);
    }
  });
  document.querySelectorAll('[data-dialog]').forEach(btn=>btn.addEventListener('click',()=>{
    const key=btn.dataset.dialog;const item=content[key];if(!item)return;
    kicker.textContent='ALLAN KERRY / PORTFOLIO';title.textContent=item[0];copy.textContent=item[1];
    if(key==='contact')copy.innerHTML=`Have a project, a question or an idea you'd like to explore? Get in touch and tell me what you're thinking. <a href="mailto:${mail}">${mail}</a>`;
    dialog.showModal();
  }));
  document.querySelector('#closeDialog').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
  addEventListener('resize',()=>{sizeClone();tx=Math.min(tx,innerWidth-20);ty=Math.min(ty,innerHeight-20);});
  sizeClone();position();cancelAnimationFrame(raf);raf=requestAnimationFrame(frame);
})();

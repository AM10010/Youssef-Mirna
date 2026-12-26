// ===== Door Intro + Background Music (unified) =====
document.addEventListener('DOMContentLoaded', function () {
  var introScreen = document.getElementById('introScreen');
  var enterBtn     = document.getElementById('introEnterBtn');
  var bgMusic      = document.getElementById('track');
  var musicIcon    = document.getElementById('music-icon');

  var playBtn  = document.getElementById('playBtn');
  var muteBtn  = document.getElementById('muteBtn');

  var playIcon   = playBtn  ? playBtn.querySelector('.icon-play')   : null;
  var pauseIcon  = playBtn  ? playBtn.querySelector('.icon-pause')  : null;
  var soundIcon  = muteBtn  ? muteBtn.querySelector('.icon-sound')  : null;
  var mutedIcon  = muteBtn  ? muteBtn.querySelector('.icon-muted')  : null;

  document.body.style.overflow = 'hidden';

  function setPlayingUI(isPlaying) {
    if (musicIcon) musicIcon.textContent = isPlaying ? '🔊' : '🔇';
    if (playIcon && pauseIcon) {
      playIcon.style.display  = isPlaying ? 'none'  : 'block';
      pauseIcon.style.display = isPlaying ? 'block' : 'none';
    }
  }

  function setMutedUI(isMuted) {
    if (soundIcon && mutedIcon) {
      soundIcon.style.display = isMuted ? 'none'  : 'block';
      mutedIcon.style.display = isMuted ? 'block' : 'none';
    }
  }

  // فتح الباب: يبدأ يشغل الموسيقى
  if (enterBtn) {
    enterBtn.addEventListener('click', function () {
      if (bgMusic) {
        bgMusic.play()
          .then(function () { setPlayingUI(true); })
          .catch(function (err) { console.log('Autoplay blocked:', err); });
      }

      if (introScreen) introScreen.classList.add('hide');
      document.body.style.overflow = 'auto';
      document.body.classList.add('started');

      setTimeout(function () {
        if (introScreen) introScreen.style.display = 'none';
      }, 800);
    });
  }

  // زرار Play/Pause
  if (playBtn && bgMusic) {
    playBtn.addEventListener('click', function () {
      if (bgMusic.paused) {
        bgMusic.play();
        setPlayingUI(true);
      } else {
        bgMusic.pause();
        setPlayingUI(false);
      }
    });
  }

  // زرار Mute/Unmute (لو ضفته بعدين)
  if (muteBtn && bgMusic) {
    muteBtn.addEventListener('click', function () {
      bgMusic.muted = !bgMusic.muted;
      setMutedUI(bgMusic.muted);
    });
  }
});

// ===== Petals =====
(function(){
  const wrap = document.getElementById('petals');
  if(!wrap) return;
  for(let i=0;i<14;i++){
    const left = (i*37)%100;
    const delay = (i*0.7)%8;
    const dur = 12 + (i%5)*3;
    const size = 8 + (i%4)*3;
    const s = document.createElement('span');
    s.style.left = left+'%';
    s.style.top = '-10%';
    s.style.width = size+'px';
    s.style.height = size+'px';
    s.style.animation = `petalFall ${dur}s linear ${delay}s infinite`;
    wrap.appendChild(s);
  }
})();

// ===== Countdown =====
(function(){
  const el = document.getElementById('countdown');
  if(!el) return;
  const target = new Date('2027-01-09T16:00:00').getTime();
  const nodes = {
    d: el.querySelector('[data-key="d"]'),
    h: el.querySelector('[data-key="h"]'),
    m: el.querySelector('[data-key="m"]'),
    s: el.querySelector('[data-key="s"]'),
  };
  const tick = () => {
    const diff = target - Date.now();
    const v = diff<=0 ? {d:0,h:0,m:0,s:0} : {
      d: Math.floor(diff/86400000),
      h: Math.floor((diff/3600000)%24),
      m: Math.floor((diff/60000)%60),
      s: Math.floor((diff/1000)%60),
    };
    nodes.d.textContent = v.d;
    nodes.h.textContent = v.h;
    nodes.m.textContent = v.m;
    nodes.s.textContent = v.s;
  };
  tick(); setInterval(tick,1000);
})();

// ===== Reveal on scroll =====
(function(){
  const els = document.querySelectorAll('.reveal');
  if(!('IntersectionObserver' in window)){
    els.forEach(e=>e.classList.add('visible')); return;
  }
  const obs = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){ e.target.classList.add('visible'); obs.unobserve(e.target); }
    });
  }, {threshold:0.15});
  els.forEach(e=>obs.observe(e));
})();

// ===== RSVP =====
(function(){
  const form = document.getElementById('rsvp-form');
  const done = document.getElementById('rsvp-done');
  const edit = document.getElementById('rsvp-edit');
  if(!form) return;

  form.addEventListener('submit', (e)=>{
    e.preventDefault();

    const btn = form.querySelector('button[type="submit"]');
    if(btn) btn.disabled = true;

    fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { 'Accept': 'application/json' }
    })
    .then(response => {
      if(response.ok){
        form.hidden = true;
        done.hidden = false;
      } else {
        alert('حصلت مشكلة في الإرسال، جرب تاني.');
        if(btn) btn.disabled = false;
      }
    })
    .catch(() => {
      alert('حصلت مشكلة في الاتصال، جرب تاني.');
      if(btn) btn.disabled = false;
    });
  });

  if (edit) {
    edit.addEventListener('click', ()=>{
      done.hidden = true;
      form.hidden = false;
    });
  }
})();

// ===== Gallery Slider =====
(function(){
  var track = document.getElementById("gallery-track");
  var dots = document.querySelectorAll("#gallery-dots .gallery-dot");
  var total = dots.length;
  var current = 0;
  var autoTimer;

  function updateSlider(){
    track.style.transform = "translateX(" + (-current * 100) + "%)";
    dots.forEach(function(dot, i){
      dot.classList.toggle("active", i === current);
    });
  }

  window.gallerySlide = function(direction){
    current = (current + direction + total) % total;
    updateSlider();
    resetAutoplay();
  };

  window.galleryGoTo = function(index){
    current = index;
    updateSlider();
    resetAutoplay();
  };

  function resetAutoplay(){
    clearInterval(autoTimer);
    autoTimer = setInterval(function(){
      current = (current + 1) % total;
      updateSlider();
    }, 4000);
  }

  if (track && total > 0) {
    resetAutoplay();
  }
})();

// ===== Scratch reveal =====
(function(){
  const section = document.getElementById('reveal');
  if(!section) return;
  const canvases = section.querySelectorAll('canvas.scratch');
  let left = canvases.length;

  canvases.forEach((canvas)=>{
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    const size = canvas.width;
    const grad = ctx.createLinearGradient(0, 0, size, size);
    grad.addColorStop(0, '#c9b99a');
    grad.addColorStop(.5, '#e6dbc4');
    grad.addColorStop(1, '#8b7355');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
    ctx.fillStyle = 'rgba(250,243,230,.9)';
    ctx.font = '64px serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('♥', size/2, size/2);

    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineWidth = 44;
    ctx.lineCap = ctx.lineJoin = 'round';

    let last = null, finished = false;

    const point = (e)=>{
      const r = canvas.getBoundingClientRect();
      return { x:(e.clientX - r.left) * size / r.width, y:(e.clientY - r.top) * size / r.height };
    };
    const scratch = (p)=>{
      ctx.beginPath();
      ctx.moveTo(last.x, last.y);
      ctx.lineTo(p.x + .1, p.y);
      ctx.stroke();
      last = p;
    };
    const finish = ()=>{
      if(finished) return;
      finished = true;
      canvas.classList.add('cleared');
      if(--left === 0) section.classList.add('done');
    };
    // reveal the whole circle once about half of it is scratched
    const check = ()=>{
      const data = ctx.getImageData(0, 0, size, size).data;
      let total = 0, clear = 0;
      for(let y=0; y<size; y+=4){
        for(let x=0; x<size; x+=4){
          if(Math.hypot(x - size/2, y - size/2) > size/2) continue;
          total++;
          if(data[(y*size + x)*4 + 3] < 128) clear++;
        }
      }
      if(clear / total > .5) finish();
    };
    const stop = ()=>{ if(last){ last = null; check(); } };

    canvas.addEventListener('pointerdown', (e)=>{
      canvas.setPointerCapture(e.pointerId);
      last = point(e);
      scratch(last);
    });
    canvas.addEventListener('pointermove', (e)=>{ if(last) scratch(point(e)); });
    canvas.addEventListener('pointerup', stop);
    canvas.addEventListener('pointercancel', stop);
    canvas.addEventListener('keydown', (e)=>{
      if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); finish(); }
    });
  });
})();
// ===== RSVP: hide guest count when not attending =====
 fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { 'Accept': 'application/json' }
    })
    .then(
      response => {
        if(response.ok){
          form.hidden = true;
          if(done){
            done.hidden = false;
            done.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        } else {
          alert('حصلت مشكلة في الإرسال، جرب تاني.');
        }
      },
      // runs only when the request itself fails
      (err) => {
        console.error(err);
        alert('حصلت مشكلة في الاتصال، جرب تاني.');
      }
    )
    .finally(() => { if(btn) btn.disabled = false; });

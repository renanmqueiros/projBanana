/* Global small helper for slider behavior used in multiple pages */
function createSlider(rootId, opts = {}) {
  const root = document.getElementById(rootId);
  if (!root) return null;
  const slides = Array.from(root.querySelectorAll('.slide'));
  let idx = 0;
  let interval = null;
  const advance = (toIndex = null) => {
    slides.forEach(s => s.classList.remove('active'));
    idx = typeof toIndex === 'number' ? toIndex : (idx + 1) % slides.length;
    const next = slides[idx];
    next.classList.add('active');
    // fade-in animation: set opacity handled by CSS; we can also nudge transform
    next.style.transform = 'scale(1.02)';
    setTimeout(()=> next.style.transform = 'scale(1)', 300);
  };
  const start = (ms=3500) => {
    if (interval) clearInterval(interval);
    interval = setInterval(()=> advance(), ms);
    return interval;
  };
  const stop = () => { if (interval) clearInterval(interval); interval = null; };
  // initial
  slides.forEach(s => s.classList.remove('active')); slides[0] && slides[0].classList.add('active');
  if (opts.autoplay) start(opts.delay || 3500);
  return { advance, start, stop, root, slides };
}

/* Main page slider logic */
document.addEventListener('DOMContentLoaded', ()=> {
  const main = createSlider('mainSlider', {autoplay:true, delay:3500});
  const advanceBtn = document.getElementById('advanceBtn');
  const pauseBtn = document.getElementById('pauseBtn');
  if (advanceBtn && main) {
    advanceBtn.addEventListener('click', ()=> main.advance());
  }
  if (pauseBtn && main) {
    pauseBtn.addEventListener('click', ()=> main.stop());
  }

  // Instantiate secondary highres slider if present
  const high = createSlider('highResSlider', {autoplay:true, delay:4200});
  if (high) {
    // optional controls can be added in pages
  }

  /* Keyboard navigation for cadastro page inputs: Enter moves focus to next field */
  const form = document.querySelector('.cadastro-form');
  if (form) {
    const fields = Array.from(form.querySelectorAll('input, textarea, select, button')).filter(el => !el.disabled);
    fields.forEach((el, i) => {
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          // prevent submitting form unintentionally for non-last fields
          e.preventDefault();
          const next = fields[i+1];
          if (next) {
            next.focus();
            if (next.select) try { next.select(); } catch(e){}
          } else {
            // last field: trigger submit button click
            const btn = form.querySelector('.submit-btn');
            if (btn) {
              btn.classList.add('clicked');
              setTimeout(()=> btn.classList.remove('clicked'), 180);
              btn.focus();
            }
          }
        }
      });
    });
  }

  /* small focus zoom for inputs (delegated) */
  document.body.addEventListener('focusin', (e)=>{
    const target = e.target;
    if (target.matches('.input, textarea, .input[type="text"]')) {
      target.closest('.rough-field')?.classList.add('focused');
    }
  });
  document.body.addEventListener('focusout', (e)=>{
    const target = e.target;
    if (target.matches('.input, textarea, .input[type="text"]')) {
      target.closest('.rough-field')?.classList.remove('focused');
    }
  });

});
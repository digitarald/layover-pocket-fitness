(() => {
  const designs = {time:'Time first', movement:'Movement first', session:'See the session'};
  const params = new URLSearchParams(location.search);
  let design = Object.hasOwn(designs, params.get('planner')) ? params.get('planner') : 'time';
  let highlighted = null;
  let movementExpanded = true;
  const photoDir = './design/planners/';
  const photos = [
    ['squat', 'Bodyweight squat'],
    ['push-up', 'Push-up'],
    ['lunge', 'Reverse lunge'],
    ['side-reach', 'Seated side reach']
  ];
  const main = document.querySelector('main');
  const nav = document.querySelector('header nav');
  const footer = document.querySelector('body > footer');
  nav.innerHTML = '<label class="design-menu">Design <select id="designChoice" aria-label="Compare planner designs">' +
    Object.entries(designs).map(([key, name]) => '<option value="'+key+'">'+name+'</option>').join('') + '</select></label>';
  footer.hidden = true;
  document.body.classList.add('planner-review');
  $('designChoice').value = design;

  function durationPicker() {
    return '<div class="minutes" role="group" aria-label="Session duration">' +
      durations.map((minutes, i) => '<button data-duration="'+i+'" aria-pressed="'+(i===d)+'">'+minutes+' min</button>').join('') + '</div>';
  }

  function routineChoices() {
    return '<div class="routines" role="group" aria-label="Choose a routine">' +
      options.map((routine,i) => '<button data-routine="'+i+'" aria-pressed="'+(i===r)+'"><span class="pick-dot" aria-hidden="true"></span><span>'+routine.name+'</span></button>').join('') + '</div>';
  }

  function moveNames() {
    return current() === stretchRoutine ? stretches.map(move=>move.name) : list().map(key=>moves[key][0]);
  }

  function details() {
    return current() === stretchRoutine ? stretches.length+' stretches · '+stretchRounds[d]+' passes' : list().length+' moves · '+rounds[d]+' rounds';
  }

  function startButton() {
    return '<button class="launch" data-act="start">'+icon('play')+' Start session</button>';
  }

  function summary() {
    return '<section id="ticket" class="selection-bar" aria-label="Selected session"><div><strong>'+current().name+'</strong><span>'+durations[d]+' min · '+details()+'</span></div>'+startButton()+'</section>';
  }

  function timeFirst() {
    return '<div class="time-grid"><section class="time-face"><h1>How much time<br> do you have?</h1>' +
      '<div class="dial"><div class="big-time">'+durations[d]+':00</div><div class="time-rule" aria-hidden="true">'+Array.from({length:30},(_,minute)=>'<i class="'+(minute<durations[d]?'chosen ':'')+((minute+1)%5===0?'major':'')+'"></i>').join('')+'</div></div>' + durationPicker() +
      '</section><section class="time-choices"><h2>Choose a routine</h2>'+routineChoices()+
      '<div class="routine-note"><p>'+current().desc+'</p><button class="text-button" data-act="preview">View routine</button></div></section></div>'+summary();
  }

  function movementFirst() {
    return '<div class="movement-head"><h1>Choose your movement.</h1></div><div class="movement-list">'+options.map((routine,i)=>{
      const selected = movementExpanded && i===r;
      const [filename,description] = photos[i];
      const image = '<img src="'+photoDir+filename+'.webp" alt="'+description+'" width="768" height="512">';
      const opener = '<button class="movement-opener" data-routine="'+i+'" aria-expanded="'+selected+'"><span>'+routine.name+'</span><span class="indicator" aria-hidden="true">'+(selected?'−':'+')+'</span></button>';
      if (!selected) return '<article class="movement-closed">'+image+opener+'</article>';
      return '<article class="movement-open" id="ticket">'+image+'<div class="movement-panel">'+opener+
        '<p>'+routine.desc+'</p><p class="move-names">'+moveNames().join(' · ')+'</p>'+
        durationPicker()+'<div class="movement-actions">'+startButton()+'<button class="text-button" data-act="preview">View routine</button></div></div></article>';
    }).join('')+'</div>';
  }

  function timelineData() {
    const stretching = current() === stretchRoutine;
    const labels = stretching ? stretches.map(move=>move.name) : ['Warm-up','Work','Recovery','Cooldown'];
    const totals = Array(labels.length).fill(0);
    const spans = [];
    const intervals = makePlan();
    for (const step of intervals) {
      let group;
      if (stretching) group = labels.indexOf(step.title);
      else if (step.phase === 'Dynamic warm-up') group = 0;
      else if (step.phase === 'Recovery') group = 2;
      else if (step.phase === 'Cooldown') group = 3;
      else group = 1;
      totals[group] += step.sec;
      const previous = spans[spans.length-1];
      if (previous && previous.group === group) previous.seconds += step.sec;
      else spans.push({group, seconds:step.sec});
    }
    return {labels,totals,spans};
  }

  function timeline() {
    const {labels,totals,spans} = timelineData();
    const bars = spans.map(({group,seconds})=>'<i class="tone-'+group+'" data-band="'+group+'" style="flex-grow:'+seconds+'"></i>').join('');
    const legend = labels.map((label,i)=>'<button data-phase="'+i+'" aria-pressed="'+(highlighted===i)+'"><i class="swatch tone-'+i+'" aria-hidden="true"></i><span>'+label+'</span><strong>'+fmt(totals[i])+'</strong></button>').join('');
    return '<div class="timeline-intro"><h1>Your <em>'+durations[d]+' minutes.</em></h1>'+durationPicker()+'</div><div class="timeline-grid"><section class="plan-plot"><h2>'+current().name+'</h2><p>'+details()+'</p>'+
      '<div class="plot" aria-hidden="true">'+bars+'</div><div class="axis"><span>0:00</span><span>'+fmt(durations[d]*30)+'</span><span>'+durations[d]+':00</span></div>'+
      '<div class="legend" role="group" aria-label="Highlight a section in the timeline">'+legend+'</div></section>'+
      '<section class="timeline-routines"><h2>Choose a routine</h2>'+routineChoices()+'<button class="text-button" data-act="preview">View routine</button></section></div>'+summary();
  }

  function paintHighlight() {
    main.querySelectorAll('[data-band]').forEach(b=>b.classList.toggle('faded',highlighted!==null && +b.dataset.band!==highlighted));
    main.querySelectorAll('[data-phase]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.phase===highlighted));
  }

  function render() {
    main.className = 'concept concept-'+design;
    if (design==='time') main.innerHTML = timeFirst();
    if (design==='movement') main.innerHTML = movementFirst();
    if (design==='session') main.innerHTML = timeline();
  }

  main.addEventListener('click',event=>{
    const button = event.target.closest('button');
    if (!button) return;
    if (button.hasAttribute('data-phase')) {
      const phase = +button.dataset.phase;
      highlighted = highlighted===phase ? null : phase;
      paintHighlight();
      return;
    }
    const control = button.hasAttribute('data-duration') ? 'data-duration' : button.hasAttribute('data-routine') ? 'data-routine' : null;
    if (!control) return;
    const value = +button.getAttribute(control);
    if (design==='movement' && control==='data-routine') {
      movementExpanded = r===value ? !movementExpanded : true;
    }
    if ((control==='data-duration' && d===value) || (control==='data-routine' && r===value && design!=='movement')) return;
    if (control==='data-duration') d=value;
    else r=value;
    highlighted=null;
    render();
    main.querySelector('['+control+'="'+value+'"]').focus({preventScroll:true});
    if (design==='movement' && control==='data-routine') main.querySelector('.movement-open')?.scrollIntoView({block:'nearest'});
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const target = main.querySelector(design==='time' ? (control==='data-duration'?'.big-time':'.routine-note') : design==='session'?'.plot':'.movement-panel');
      target?.animate?.([{opacity:.55,transform:'translateY(5px)'},{opacity:1,transform:'translateY(0)'}],{duration:200,easing:'ease-out'});
    }
  });
  $('designChoice').addEventListener('change',event=>{
    design=event.target.value;
    const url=new URL(location.href);
    url.searchParams.set('planner',design);
    history.replaceState(null,'',url);
    highlighted=null;
    render();
    window.scrollTo(0,0);
  });
  render();

  // Keep the optional review assets offline only for browsers that open a review.
  if ('serviceWorker' in navigator) navigator.serviceWorker.ready.then(reg=>reg.active?.postMessage('cache-planner-review'));
})();

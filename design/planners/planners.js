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
  const {options, durations, stretchRoutine, stretchPasses, rounds, fmt, makePlan: schedule} = createPlanner(exercises);
  let r = 0, d = 1;
  const $ = id => document.getElementById(id);
  const current = () => options[r];
  const list = () => current().sets[d];
  const makePlan = () => schedule({routine: current(), duration: d, floor: r === 1, choices: new Map()});
  const chosen = key => makePlan().find(step => step.key === key);
  const icon = name => '<svg class="icon" aria-hidden="true"><use href="#icon-'+name+'"></use></svg>';
  const landing = main.innerHTML;
  const nav = document.querySelector('header nav');
  nav.innerHTML = '<label class="design-menu">Design <select id="designChoice" aria-label="Compare planner designs">' +
    Object.entries(designs).map(([key, name]) => '<option value="'+key+'">'+name+'</option>').join('') + '</select></label>';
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
    return list().map(key=>chosen(key).title);
  }

  function details() {
    return current() === stretchRoutine ? list().length+' stretches · '+stretchPasses+' passes' : list().length+' moves · '+rounds+' rounds';
  }

  function startButton() {
    return '<button class="launch" data-act="start">'+icon('play')+' Start session</button>';
  }

  function summary() {
    return '<section id="ticket" class="selection-bar" aria-label="Selected session"><div><strong>'+current().name+'</strong><span>'+durations[d]+' min · '+details()+'</span></div>'+startButton()+'</section>';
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
    const labels = stretching ? list().map(key=>chosen(key).title) : ['Warm-up','Work','Setup & rest','Cooldown'];
    const totals = Array(labels.length).fill(0);
    const spans = [];
    const intervals = makePlan();
    for (const step of intervals) {
      let group;
      if (stretching) group = labels.indexOf(step.title);
      else if (step.phase === 'Dynamic warm-up') group = 0;
      else if (!step.key) group = 2;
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
    const bars = spans.map(({group,seconds})=>'<i class="tone-'+(group%5)+'" data-band="'+group+'" style="flex-grow:'+seconds+'"></i>').join('');
    const legend = labels.map((label,i)=>'<button data-phase="'+i+'" aria-pressed="'+(highlighted===i)+'"><i class="swatch tone-'+(i%5)+'" aria-hidden="true"></i><span>'+label+'</span><strong>'+fmt(totals[i])+'</strong></button>').join('');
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
    if (design==='time') {
      main.className = 'landing';
      main.innerHTML = landing;
      $('durationClock').textContent = durations[d]+':00';
      $('plannerSketch').src = './art/'+current().art+'.webp';
      $('minuteScale').innerHTML = Array.from({length:30}, (_,i) => '<i class="'+(i < durations[d] ? 'chosen ' : '')+((i+1)%5 ? '' : 'major')+'"></i>').join('');
      $('times').innerHTML = durations.map((min,i) => '<button data-duration="'+i+'" aria-pressed="'+(d===i)+'">'+min+' min</button>').join('');
      $('cards').innerHTML = options.map((item,i) => '<button class="routine-row" data-routine="'+i+'" aria-pressed="'+(i===r)+'"><img alt="" src="./art/'+item.art+'.webp"><span class="routine-copy"><strong>'+item.name+'</strong><small>'+item.desc+'</small></span><span class="routine-check">'+(i===r ? icon('check') : '')+'</span></button>').join('');
      $('sessionName').textContent = current().name;
      $('sessionDetails').textContent = durations[d]+' min · '+details();
    }
    if (design==='movement') main.innerHTML = movementFirst();
    if (design==='session') main.innerHTML = timeline();
  }

  main.addEventListener('click',event=>{
    const button = event.target.closest('button');
    if (!button) return;
    if (button.dataset.act) {
      location.href = new URL('?routine='+r+'&duration='+d+'&action='+button.dataset.act, document.baseURI);
      return;
    }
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
      const target = main.querySelector(design==='session'?'.plot':'.movement-panel');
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
})();

(function(){
  'use strict';
  var KEY = 'peer-exchange-demonstrate-and-commit-v1';
  var $ = function(s,r){ return (r||document).querySelector(s); };
  var $$ = function(s,r){ return [].slice.call((r||document).querySelectorAll(s)); };

  /* ---------- Icons ---------- */
  var ICONS = {
    clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    users:'<circle cx="9" cy="8" r="3.5"/><circle cx="17" cy="9" r="2.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M15 14.5a5 5 0 0 1 6.5 4.8"/>',
    wifioff:'<path d="M5 12a7 7 0 0 1 14 0"/><path d="M8.5 12a3.5 3.5 0 0 1 7 0"/><circle cx="12" cy="16" r="1"/><path d="M3 3l18 18"/>',
    layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
    arrow:'<path d="M5 12h14"/><path d="M13 6l6 6-6 6"/>',
    back:'<path d="M19 12H5"/><path d="M11 18l-6-6 6-6"/>',
    lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    map:'<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
    shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
    eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    swap:'<path d="M4 8h15"/><path d="M15 4l4 4-4 4"/><path d="M20 16H5"/><path d="M9 12l-4 4 4 4"/>',
    save:'<path d="M5 3h11l3 3v15H5z"/><path d="M8 3v5h7V3"/><rect x="8" y="13" width="8" height="5" rx="1"/>',
    chat:'<path d="M8 10h8M8 14h5"/><path d="M21 12c0 4.4-4 8-9 8-1.1 0-2.2-.2-3.1-.5L4 21l1.3-3.9A7.9 7.9 0 0 1 3 12c0-4.4 4-8 9-8s9 3.6 9 8z"/>',
    flag:'<path d="M5 21V4"/><path d="M5 4h12l-2.5 4L17 12H5"/>',
    book:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/><path d="M9 7h6"/>',
    check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    x:'<path d="M6 6l12 12M18 6L6 18"/>',
    user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    card:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 10h10M7 14h6"/>',
    calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    idcard:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="12" r="2"/><path d="M14 10h4M14 14h4"/>',
    key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3"/>',
    stop:'<path d="M8.2 3h7.6L21 8.2v7.6L15.8 21H8.2L3 15.8V8.2z"/><path d="M8 12h8"/>',
    pen:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/>',
    info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 8h.01"/>',
    download:'<path d="M12 4v11"/><path d="M7 10l5 5 5-5"/><path d="M5 20h14"/>',
    print:'<path d="M6 9V3h12v6"/><rect x="4" y="9" width="16" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',
    trash:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
    refresh:'<path d="M4 4v6h6"/><path d="M20 20v-6h-6"/><path d="M5 15a8 8 0 0 0 14 2"/><path d="M19 9A8 8 0 0 0 5 7"/>',
    list:'<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/>',
    search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
    bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
    star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    alert:'<path d="M12 3L2 20h20z"/><path d="M12 10v4"/><path d="M12 17h.01"/>',
    bulb:'<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z"/>',
    shuffle:'<path d="M4 7h4l8 10h4"/><path d="M4 17h4l2.5-3"/><path d="M13.5 10L16 7h4"/><path d="M18 5l2 2-2 2"/><path d="M18 15l2 2-2 2"/>',
    bookmark:'<path d="M6 3h12v18l-6-4-6 4z"/>',
    pause:'<path d="M9 5v14M15 5v14"/>'
  };
  function ic(n){ return '<svg class="i" viewBox="0 0 24 24" aria-hidden="true">'+(ICONS[n]||'')+'</svg>'; }
  function fillIcons(root){
    $$('svg[data-i]',root).forEach(function(s){
      s.setAttribute('viewBox','0 0 24 24'); s.setAttribute('aria-hidden','true');
      s.innerHTML = ICONS[s.getAttribute('data-i')]||''; s.removeAttribute('data-i');
    });
  }

  /* ---------- Content (kept from the original activity) ---------- */
  var CHECKS = [
    { q:'Is the demonstration in the right order?', look:'Look for: the task and standard explained before the tool, a checkpoint the reviewer can see, and limits at the end.', icon:'list', c:'teal' },
    { q:'Is the evidence honest?', look:'Look for: a failed test and its fix are shown, and the version shown is the version that was tested.', icon:'search', c:'blue' },
    { q:'Is the 90-day plan realistic?', look:'Look for: one or two tested tasks, a cadence that matches how often the task really happens, evidence kept each time, and three review dates.', icon:'calendar', c:'gold' },
    { q:'Is the checker real, and are the triggers clear?', look:'Look for: a checker who has agreed and knows what to look at, and an action for re-testing, permission change, data risk and stopping.', icon:'bolt', c:'violet' }
  ];
  var MARKS = [ {v:'Yes',icon:'check'}, {v:'Partly',icon:'alert'}, {v:'No',icon:'x'} ];
  var PHASES = ['Check the work','Give feedback','Respond and decide'];

  var data = {};
  try{ data = JSON.parse(localStorage.getItem(KEY)) || {}; }catch(e){ data = {}; }

  function initials(p){ return (data['name'+p]||'').trim(); }
  function who(p){ var n = initials(p); return n ? 'Partner '+p+' ('+n+')' : 'Partner '+p; }
  function esc(s){ return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}); }

  /* ---------- Build the round slides ---------- */
  function pid(r){ return 'r'+r+'_'; }
  function roleBar(r){
    var owner = r===1 ? 'A' : 'B', rev = r===1 ? 'B' : 'A';
    function chip(p,role,kind){
      return '<span class="who" data-c="'+(p==='A'?'royal':'pink')+'"><span class="av" data-av="'+p+'">'+p+'</span><span data-role="'+kind+r+'">'+esc(who(p))+'</span><small>'+role+'</small></span>';
    }
    return '<div class="rolebar">'+chip(rev,'reviews','rev')+ic('arrow')+chip(owner,'owns the work','own')+'</div>';
  }
  function stepper(ph){
    return '<div class="pstep">'+PHASES.map(function(t,i){
      var cls = i+1===ph ? 'on' : (i+1<ph ? 'done' : '');
      return '<span class="'+cls+'"><b>'+(i+1<ph?'&#10003;':(i+1))+'</b>'+t+'</span>';
    }).join('')+'</div>';
  }
  function head(r,ph,icon,title,mins){
    return '<div class="step-head"><span class="num">'+ic(icon)+'</span>'+
      '<div class="tt"><span class="kicker">Round '+r+(r===2?' &middot; roles swapped':'')+' &middot; part '+ph+' of 3</span><h2>'+title+'</h2></div>'+
      '<span class="m">'+ic('clock')+mins+'</span></div>'+roleBar(r)+stepper(ph);
  }
  function clock(id,secs){
    return '<div class="clock" data-clock="'+id+'" data-secs="'+secs+'"><span class="ring">'+ic('clock')+'</span>'+
      '<output aria-label="Time left">'+fmt(secs)+'</output><button type="button" class="go">Start</button>'+
      '<button type="button" class="rst" aria-label="Reset timer">'+ic('refresh')+'</button></div>';
  }
  function fmt(s){ var m=Math.floor(s/60), r=s%60; return m+':'+(r<10?'0':'')+r; }

  function phaseCheck(r){
    var p = pid(r);
    var checks = CHECKS.map(function(c,i){
      var chips = MARKS.map(function(m){
        return '<label data-m="'+m.v+'"><input type="radio" name="'+p+'c'+i+'" value="'+m.v+'" data-k="'+p+'c'+i+'">'+ic(m.icon)+m.v+'</label>';
      }).join('');
      return '<li class="chk" data-c="'+c.c+'"><div class="chk-top"><span class="ic">'+ic(c.icon)+'</span><div>'+
        '<p class="q">'+(i+1)+'. '+c.q+'</p><p class="look">'+c.look+'</p></div></div>'+
        '<div class="marks" role="radiogroup" aria-label="'+c.q+'">'+chips+'</div>'+
        '<label class="f"><span>'+ic('pen')+'What I saw (short)</span><input type="text" data-k="'+p+'e'+i+'" placeholder="One line about what you saw"></label></li>';
    }).join('');
    return head(r,1,'eye','Reviewer: check the work','3 min')+
      '<div class="clockrow"><p class="hint">Read the owner&rsquo;s work quietly. Mark each check and write what you saw.</p>'+clock(p+'t1',180)+'</div>'+
      '<ol class="checks">'+checks+'</ol>'+
      '<div class="score"><div class="donut" data-donut="'+r+'"><b>0/4</b></div><div><p>Check summary for this round</p><div class="bits" data-bits="'+r+'"></div></div></div>';
  }

  function phaseFeedback(r){
    var p = pid(r);
    function card(c,icon,title,sub,frame,key,label){
      return '<div class="fbc" data-c="'+c+'"><div class="fbc-top"><span class="ic">'+ic(icon)+'</span><div><h3>'+title+'</h3><small>'+sub+'</small></div></div>'+
        '<p class="frame">'+frame+'</p>'+
        '<label class="f"><span class="sr">'+label+'</span><input type="text" data-k="'+p+key+'" placeholder="'+label+'" maxlength="240"></label>'+
        '<span class="count" data-count="'+p+key+'">0 / 240</span></div>';
    }
    return head(r,2,'chat','Reviewer: give three pieces of feedback','1 min')+
      '<div class="clockrow"><p class="hint">Use the sentence starters. Be specific and kind.</p>'+clock(p+'t2',60)+'</div>'+
      '<div class="fb">'+
        card('green','star','Strength','What works, with what you saw','&ldquo;I can see <i>[what you saw]</i>, so <i>[why it helps]</i>.&rdquo;','str','One strength, with what you saw')+
        card('orange','alert','Risk','Where could another person go wrong?','&ldquo;If you followed this for 90 days, <i>[something]</i> might <i>[go wrong]</i>, because <i>[what is missing]</i>.&rdquo;','risk','One risk: where could another person go wrong?')+
        card('blue','bulb','Change','One specific thing to try','&ldquo;Could you try <i>[one specific change]</i>?&rdquo;','chg','One specific change to try')+
      '</div>';
  }

  function phaseDecide(r){
    var p = pid(r);
    var opts = [
      {v:'Accept', label:'Accept it', icon:'check', c:'green', sub:'Make the suggested change',
        st:'Accept: &ldquo;Good point. I will change <i>[this]</i> to <i>[that]</i>.&rdquo;'},
      {v:'Change it another way', label:'Change it another way', icon:'shuffle', c:'gold', sub:'Fix the problem your own way',
        st:'Another way: &ldquo;I see the problem. I will fix it by <i>[your way]</i> instead.&rdquo;'},
      {v:'Keep my version', label:'Keep my version', icon:'bookmark', c:'blue', sub:'Keep it, and say why',
        st:'Keep: &ldquo;Thank you. I see your point about <i>[it]</i>. I will keep it because <i>[reason]</i>.&rdquo;'}
    ];
    return head(r,3,'flag','Owner: respond and decide','2 min')+
      '<div class="clockrow"><p class="hint">You decide. Make any change yourself, and keep your old version.</p>'+clock(p+'t3',120)+'</div>'+
      '<fieldset class="f"><legend>What will you do with the suggested change?</legend><div class="decide">'+
        opts.map(function(o){
          return '<label data-c="'+o.c+'"><input type="radio" name="'+p+'dec" value="'+o.v+'" data-k="'+p+'dec"><span class="ic">'+ic(o.icon)+'</span><span><b>'+o.label+'</b><br><small>'+o.sub+'</small></span></label>';
        }).join('')+
      '</div></fieldset>'+
      '<div data-starters="'+r+'">'+opts.map(function(o){ return '<p class="starter" data-c="'+o.c+'" data-for="'+o.v+'">'+o.st+'</p>'; }).join('')+
        '<p class="starter on" data-c="violet" data-for="">Pick an option above to see a sentence starter.</p></div>'+
      '<label class="f"><span>'+ic('chat')+'My reason</span><input type="text" data-k="'+p+'why" placeholder="Why did you decide this?"></label>'+
      '<div class="ba">'+
        '<div class="side" data-c="orange"><span class="tag">Before</span><label class="f"><span>Before (what it said)</span><textarea rows="3" data-k="'+p+'before"></textarea></label></div>'+
        '<div class="mid">'+ic('arrow')+'</div>'+
        '<div class="side" data-c="green"><span class="tag">After</span><label class="f"><span>After (what it says now, or &ldquo;no change&rdquo;)</span><textarea rows="3" data-k="'+p+'after"></textarea></label></div>'+
      '</div>';
  }

  $$('.round').forEach(function(sec){
    var r=+sec.dataset.round, ph=+sec.dataset.phase;
    sec.innerHTML = ph===1 ? phaseCheck(r) : ph===2 ? phaseFeedback(r) : phaseDecide(r);
  });
  fillIcons(document);

  /* ---------- Fields ---------- */
  var savedEl = $('#saved'), st;
  function save(){
    try{ localStorage.setItem(KEY, JSON.stringify(data)); savedEl.textContent='✔ Saved on this device'; }
    catch(e){ savedEl.textContent='Could not save on this device. Download your record before closing.'; }
    clearTimeout(st); st=setTimeout(function(){ savedEl.textContent=''; },2000);
    refresh();
  }
  $$('[data-k]').forEach(function(el){
    var k=el.dataset.k, v=data[k];
    if(el.type==='checkbox') el.checked=!!v;
    else if(el.type==='radio') el.checked=(v===el.value);
    else if(v!=null) el.value=v;
    el.addEventListener(el.type==='checkbox'||el.type==='radio'?'change':'input', function(){
      if(el.type==='checkbox') data[k]=el.checked;
      else if(el.type==='radio'){ if(el.checked) data[k]=el.value; }
      else data[k]=el.value;
      save();
    });
  });

  /* ---------- Timers (ring + start/pause/reset) ---------- */
  $$('[data-clock]').forEach(function(c){
    var out=$('output',c), btn=$('.go',c), rst=$('.rst',c), total=+c.dataset.secs, left=total, t=null;
    function paint(){ out.textContent=fmt(Math.max(left,0)); c.style.setProperty('--p', ((total-left)/total*100).toFixed(1)); }
    btn.addEventListener('click', function(){
      if(t){ clearInterval(t); t=null; btn.textContent='Start'; return; }
      if(left<=0){ left=total; c.classList.remove('up'); paint(); }
      btn.textContent='Pause';
      t=setInterval(function(){
        left--; paint();
        if(left<=0){ clearInterval(t); t=null; btn.textContent='Restart'; c.classList.add('up'); out.textContent='Time!'; }
      },1000);
    });
    rst.addEventListener('click', function(){ clearInterval(t); t=null; left=total; c.classList.remove('up'); btn.textContent='Start'; paint(); });
  });

  /* ---------- Live labels, meters, evidence ---------- */
  function refresh(){
    $$('[data-role]').forEach(function(b){
      var r=b.dataset.role, round=+r.slice(-1), isRev=r.indexOf('rev')===0;
      var p = round===1 ? (isRev?'B':'A') : (isRev?'A':'B');
      b.textContent = who(p);
    });
    $$('[data-av]').forEach(function(a){ var p=a.dataset.av, n=initials(p).replace(/[^A-Za-z]/g,'').slice(0,2).toUpperCase(); a.textContent = n || p; });
    $('#closeA').textContent = who('A')+': my one change, before and after';
    $('#closeB').textContent = who('B')+': my one change, before and after';

    var n = ['safe1','safe2','safe3','safe4'].filter(function(k){return data[k];}).length;
    $$('#safeMeter span').forEach(function(s,i){ s.classList.toggle('on', i<n); });
    var tl = $('#safeTally');
    if(n===4){ tl.textContent='All 4 ticked. You can swap now.'; tl.className='tally ok'; }
    else { tl.textContent=n+' of 4 ticked. Swap only when all 4 are ticked.'; tl.className='tally'; }

    [1,2].forEach(function(r){
      var p=pid(r), y=0, pt=0, no=0;
      CHECKS.forEach(function(_,i){ var v=data[p+'c'+i]; if(v==='Yes') y++; else if(v==='Partly') pt++; else if(v==='No') no++; });
      var d=$('[data-donut="'+r+'"]');
      if(d){
        d.style.setProperty('--y', y*25); d.style.setProperty('--pt', (y+pt)*25); d.style.setProperty('--n', (y+pt+no)*25);
        d.querySelector('b').textContent=(y+pt+no)+'/4';
        $('[data-bits="'+r+'"]').innerHTML='<span class="bit" data-c="green">'+y+' Yes</span><span class="bit" data-c="gold">'+pt+' Partly</span><span class="bit" data-c="red">'+no+' No</span>';
      }
      var dec=data[p+'dec']||'';
      $$('[data-starters="'+r+'"] .starter').forEach(function(s){ s.classList.toggle('on', s.dataset.for===dec); });
    });
    $$('[data-count]').forEach(function(c){ c.textContent=((data[c.dataset.count]||'').length)+' / 240'; });

    evidence();
  }

  function roundReviewed(r){ var p='r'+r+'_'; return CHECKS.every(function(_,i){return data[p+'c'+i];}) && data[p+'str'] && data[p+'risk'] && data[p+'chg']; }
  function roundAnswered(r){ var p='r'+r+'_'; return data[p+'dec'] && data[p+'why'] && data[p+'before'] && data[p+'after']; }
  var EV = [
    { t:function(){return 'Safety check done and item chosen';}, ok:function(){ return data.item && data.safe1&&data.safe2&&data.safe3&&data.safe4; }, go:'s1' },
    { t:function(){return who('B')+' reviewed '+who('A')+'’s work';}, ok:function(){ return roundReviewed(1); }, go:'r1p1' },
    { t:function(){return who('A')+' responded, with before and after';}, ok:function(){ return roundAnswered(1); }, go:'r1p3' },
    { t:function(){return who('A')+' reviewed '+who('B')+'’s work';}, ok:function(){ return roundReviewed(2); }, go:'r2p1' },
    { t:function(){return who('B')+' responded, with before and after';}, ok:function(){ return roundAnswered(2); }, go:'r2p3' },
    { t:function(){return 'Both partners wrote their one change';}, ok:function(){ return data.closeA && data.closeB; }, go:'s4' }
  ];
  function evidence(){
    var ul=$('#evList'), n=0; ul.innerHTML='';
    EV.forEach(function(e){ var ok=!!e.ok(); if(ok) n++;
      var li=document.createElement('li'); if(ok) li.className='done';
      li.innerHTML='<span class="st">'+(ok?'✓':'!')+'</span><span></span>'+(ok?'':'<button type="button" class="go" data-jump="'+e.go+'">Go to it</button>');
      li.children[1].textContent=e.t(); ul.appendChild(li); });
    $('#evRing').style.setProperty('--p', Math.round(n/EV.length*100));
    $('#evNum').textContent=n+'/'+EV.length;
    var tl=$('#evTally');
    if(n===EV.length){ tl.textContent='All done. Download the pair record. Each partner submits it with their before and after versions.'; tl.className='tally ok'; }
    else { tl.textContent=n+' of '+EV.length+' done'; tl.className='tally'; }

    var yes=0; [1,2].forEach(function(r){ CHECKS.forEach(function(_,i){ if(data[pid(r)+'c'+i]==='Yes') yes++; }); });
    var fb=0; [1,2].forEach(function(r){ ['str','risk','chg'].forEach(function(k){ if((data[pid(r)+k]||'').trim()) fb++; }); });
    var dec=[1,2].filter(function(r){ return data[pid(r)+'dec']; }).length;
    var ch=['closeA','closeB'].filter(function(k){ return (data[k]||'').trim(); }).length;
    $('#doneTiles').innerHTML=[
      ['teal','eye',yes+'/8','checks marked Yes'],['pink','chat',fb+'/6','feedback written'],
      ['violet','flag',dec+'/2','owner decisions'],['gold','pen',ch+'/2','changes recorded']
    ].map(function(t){ return '<div class="tile" data-c="'+t[0]+'">'+ic(t[1])+'<b>'+t[2]+'</b><small>'+t[3]+'</small></div>'; }).join('');
  }

  /* ---------- Download / print / clear ---------- */
  $('#dlBtn').addEventListener('click', function(){
    var L=[], d=data;
    function line(a,b){ L.push(a+': '+((b||'').toString().trim()||'-')); }
    L.push('PEER EXCHANGE: DEMONSTRATE AND COMMIT | AAI-E-MC4-S03-COMM01');
    line('Partner A', d.nameA); line('Partner B', d.nameB); line('Item swapped', d.item);
    line('Safety check', (['safe1','safe2','safe3','safe4'].filter(function(k){return d[k];}).length)+' of 4 ticked');
    line('Saved', new Date().toLocaleString()); L.push('');
    [1,2].forEach(function(r){
      var p='r'+r+'_', owner=r===1?'A':'B', rev=r===1?'B':'A';
      L.push('ROUND '+r+': '+who(rev)+' reviews '+who(owner));
      CHECKS.forEach(function(c,i){ L.push('  '+(i+1)+'. '+c.q+' '+(d[p+'c'+i]||'-')+' | Saw: '+((d[p+'e'+i]||'').trim()||'-')); });
      line('  Strength', d[p+'str']); line('  Risk', d[p+'risk']); line('  Change to try', d[p+'chg']);
      line('  Owner decision', d[p+'dec']); line('  Reason', d[p+'why']);
      line('  Before', d[p+'before']); line('  After', d[p+'after']); L.push('');
    });
    L.push('CLOSE'); line(who('A')+' change', d.closeA); line(who('B')+' change', d.closeB);
    var blob=new Blob([L.join('\n')],{type:'text/plain'}), a=document.createElement('a');
    a.href=URL.createObjectURL(blob); a.download='peer-exchange-record.txt';
    document.body.appendChild(a); a.click();
    setTimeout(function(){ URL.revokeObjectURL(a.href); a.remove(); },500);
  });
  $('#printBtn').addEventListener('click', function(){ window.print(); });
  $('#clearBtn').addEventListener('click', function(){
    if(!confirm('Clear everything on this page for both partners?')) return;
    try{ localStorage.removeItem(KEY); }catch(e){}
    location.reload();
  });

  refresh();

  /* ---------- Slide deck: cover + Back / Next ---------- */
  var cover=$('#cover'), deck=$('#deck'), deckFoot=$('#deckFoot'), topbar=$('#topbar');
  var pages=$$('#deck > .page');
  var backBtn=$('#backBtn'), nextBtn=$('#nextBtn'), deckCount=$('#deckCount'), topFill=$('#topFill'), dots=$('#dots');
  var hdrChip=$('#hdrChip span');
  var cur=0, seen={};
  var NEXT_LABELS = { r1p3:'Start Round 2', r2p3:'Go to Close', s5:'Finish' };

  if(Object.keys(data).length) $('#resumeNote').hidden=false;

  pages.forEach(function(p,i){
    var b=document.createElement('button'); b.type='button';
    b.setAttribute('aria-label','Go to slide '+(i+1)+': '+p.dataset.label.replace(/&\w+;/g,' '));
    b.addEventListener('click', function(){ showPage(i); });
    dots.appendChild(b);
  });

  function showPage(i){
    cur=Math.max(0,Math.min(pages.length-1,i)); seen[cur]=true;
    pages.forEach(function(p,idx){ p.hidden = idx!==cur; });
    nextBtn.hidden = cur===pages.length-1;
    $('.label',nextBtn).textContent = NEXT_LABELS[pages[cur].id] || 'Next';
    $('.label',backBtn).textContent = cur===0 ? 'Cover' : 'Back';
    var lbl = pages[cur].dataset.label;
    deckCount.textContent = (cur+1)+' / '+pages.length+'  ·  '+lbl;
    hdrChip.textContent = 'Slide '+(cur+1)+' of '+pages.length;
    $$('button',dots).forEach(function(d,idx){ d.classList.toggle('on', idx===cur); d.classList.toggle('seen', !!seen[idx]); });
    if(topFill) topFill.style.width = ((cur+1)/pages.length*100)+'%';
    window.scrollTo(0,0);
  }
  function openDeck(i){
    cover.hidden = true; deck.hidden = false; deckFoot.hidden = false;
    if(topbar) topbar.hidden = false;
    showPage(i);
  }
  function closeDeck(){
    deck.hidden=true; deckFoot.hidden=true; if(topbar) topbar.hidden=true;
    cover.hidden=false; hdrChip.textContent='15 min · COMM01'; window.scrollTo(0,0);
  }
  function idx(id){ for(var i=0;i<pages.length;i++){ if(pages[i].id===id) return i; } return 0; }

  $('#startBtn').addEventListener('click', function(){ openDeck(0); });
  backBtn.addEventListener('click', function(){ if(cur===0) closeDeck(); else showPage(cur-1); });
  nextBtn.addEventListener('click', function(){ showPage(cur+1); });
  document.addEventListener('click', function(e){
    var g=e.target.closest('[data-goto],[data-jump]'); if(!g) return;
    openDeck(idx(g.dataset.goto||g.dataset.jump));
  });
  $('#restartBtn').addEventListener('click', closeDeck);
  document.addEventListener('keydown', function(e){
    if(deck.hidden || e.altKey || e.ctrlKey || e.metaKey) return;
    var t=e.target.tagName; if(t==='INPUT'||t==='TEXTAREA'||t==='SELECT') return;
    if(e.key==='ArrowRight' && cur<pages.length-1) showPage(cur+1);
    else if(e.key==='ArrowLeft'){ if(cur===0) closeDeck(); else showPage(cur-1); }
  });
})();

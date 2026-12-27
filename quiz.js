/* Align Pilates · Find your starting point quiz
   Renders into <div id="qz-app"> inside <section id="quiz" class="qz">. No libraries. */
(function(){
const TEXT="sms:+19194211982";
const app=document.getElementById("qz-app"); if(!app) return;
const qzTop=()=>{if(app.getBoundingClientRect().top<80) app.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"});};
let A={}, hist=[];

/* ---------- questions ---------- */
const Q={
 exp:{t:"Have you done reformer Pilates before?",o:[["never","Never tried it"],["mat","Mat Pilates only"],["few","A few reformer classes"],["reg","I take reformer regularly"],["lagree","Lagree or Solidcore"]]},
 train:{t:"How do you train right now?",o:[["none","Not much at the moment"],["some","Some movement","Walks, yoga, the odd class"],["recent","I've started working out recently","And want to add to it"],["reg","I train regularly","Lifting, running or sport"]],safety:true},
 sClass:{t:"What kind of class are you looking for?",o:[["strength","A workout that builds real strength"],["stick","A full-body workout I'll actually stick with"],["slower","A slower practice to stretch and reset"],["gentle","Something gentle right now"]]},
 eClass:{t:"What kind of class are you looking for?",o:[["push","Something that pushes me again"],["strength","Real strength work, weights and all"],["slower","A slower practice to stretch and reset"],["gentle","Something gentle right now"]]},
 gentleS:{t:"Which fits you best?",o:[["expecting","I'm expecting"],["postpartum","I'm postpartum"],["injury","I'm recovering from an injury or surgery"],["comeback","I'm getting back into it after time off"],["longevity","I want to stay strong, steady and independent as I get older"],["stretch","I'd love a good full-body stretch"]]},
 gentleE:{t:"Which fits you best?",o:[["expecting","I'm expecting"],["postpartum","I'm postpartum"],["injury","I'm recovering from an injury or surgery"],["longevity","I want to stay strong, steady and independent as I get older"],["stretch","I'd love a good full-body stretch"]]},
 cleared:{t:"Has your doctor cleared you for exercise?",o:[["yes","Yes"],["no","Not yet"]]},
 sProb:{t:"What's made it hard before?",hint:"Pick up to two.",multi:2,extra:["goal","I'm also training for something coming up, like a wedding, a trip or a big birthday"],o:[["workday","My workday leaves me stiff or sore"],["unsure","I'm not sure where to start"],["gym","The gym felt overwhelming"],["home","I lost steam on my own"],["results","Nothing ever showed results"],["time","I'm always short on time"],["curious","Nothing really, I'm just curious"]]},
 day:{t:"What does your day look like?",o:[["desk","Mostly sitting at a desk"],["feet","On my feet all day"],["care","Bending, lifting or leaning over people","Like nursing or dental work"]]},
 aFor:{t:"What are you training for?",o:[["sport","My sport or my season"],["numbers","Bigger numbers","Lifting heavier, running faster"],["look","How I look and feel","Strong, defined, good posture"],["general","General fitness","A bit of everything"]],safety:true},
 aHow:{t:"How do you train?",hint:"Pick up to two.",multi:2,o:[["lift","Lifting"],["run","Running or endurance"],["practice","Sport practice"],["classes","Classes or HIIT"]]},
 eMiss:{t:"What's been missing where you've trained?",hint:"Pick up to two.",multi:2,o:[["crowd","Classes are too big, nothing feels made for me"],["plateau","I've plateaued"],["random","Every class feels random"],["intro","I've tried intro classes and I'm still finding my studio"],["lapsed","It's been a while and I want back in"],["home","Nothing, I want a great studio closer to home"]]},
 lMiss:{t:"What's been missing?",hint:"Pick up to two. The drive can only be picked with another answer.",multi:2,o:[["beat","I love the burn, but my body feels beat up"],["control","I want more control and technique, not just shaking"],["stretch","I want strength and stretch in the same class"],["form","No one actually corrects my form"],["drive","I'm driving to Raleigh for it"]]},
 where:{t:"Where do you feel it most?",o:[["back","My back"],["hips","My hips"],["knees","My knees"],["shoulders","My neck and shoulders"]]},
 goal:{t:"Training for something coming up?",hint:"Like a wedding, a trip or a big birthday.",o:[["yes","Yes"],["no","Not really"]]}
};

Object.defineProperty(Q,"extra",{get(){
  const t=track(); const o=[["work","My body feels stiff or sore from work"],["bug","Something keeps bugging me","A back, a knee, a shoulder"],["time","I'm short on time"],["older","I want to stay strong as I get older"]];
  if(t==="athlete") o.push(["event","I've got a season or event coming up"]);
  if(A.cls!=="gentle"&&A.cls!=="slower") o.push(["gentleX","I want something slower and gentler right now"]);
  return {t:"Anything else true for you?",hint:"Pick up to two, or skip.",multi:2,optional:true,o,chips:A.gentle?null:[["expecting","I'm expecting"],["postpartum","I'm postpartum"],["injury","I'm coming back from an injury or surgery"]]};
}});
Object.defineProperty(Q,"eTrain",{get(){
  const lag=A.exp==="lagree";
  return {t:"How do you train right now?",hint:"Pick up to two.",multi:2,o:[["main",lag?"Lagree or Solidcore is my main thing":"Reformer is my main thing"],["lift","I lift"],["run","I run or do endurance"],["sport","I play a sport"],["other","Yoga, walks or other classes"]]};
}});
{const base=Q.eClass; Object.defineProperty(Q,"eClass",{get(){ if(track()!=="athlete") return base; return {...base,o:base.o.map(([v,l,sub])=>v==="push"?["push","Something that challenges me in a new way"]:[v,l,sub].filter(Boolean))}; }});}
function aType(){ const h=A.aHow||[]; if(A.aFor==="sport"||h.includes("practice")) return "sport"; if(h.includes("run")&&!h.includes("lift")) return "run"; return "lift"; }
Object.defineProperty(Q,"aProb",{get(){
  const sets={
    lift:[["stiff","I'm strong, but I feel stiff"],["tweak","I keep tweaking something"],["stalled","My numbers have stalled"],["core","My core can't keep up with what I lift"],["bored","I'm bored of my routine"]],
    sport:[["side","One side feels stronger than the other"],["repeat","My sport has me doing the same moves over and over"],["tweak","I keep tweaking something"],["season","I want to stay healthy all season"]],
    run:[["tightR","My hips and calves are always tight"],["injR","I keep getting the same running injury"],["forward","I only move forward, never side to side"],["power","I want more power and speed without extra miles"]]};
  return {t:"What's been getting in the way?",hint:"Pick up to two.",multi:2,o:sets[aType()]};
}});
/* ---------- flow ---------- */
function track(){
  if(A.gentleOverride) return "gentleOnly";
  if(A.exp==="lagree") return "lagree";
  if(A.exp==="few"||A.exp==="reg") return "exp";
  if(!A.train) return null;
  return A.train==="reg"?"athlete":"starter";
}
function nextQ(){
  if(!A.exp) return "exp";
  const t=track();
  if(t===null) return "train";
  if(t==="gentleOnly"){
    if(!A.gentle) return "gentleS";
    if(A.gentle==="injury"&&!A.cleared) return "cleared";
    return null;
  }
  if(t==="starter"){
    if(!A.cls) return "sClass";
    if(A.cls==="gentle"&&!A.gentle) return "gentleS";
    if(A.gentle==="injury"&&!A.cleared) return "cleared";
    if(A.cleared==="no") return null;
    if(!A.prob) return "sProb";
    if(A.prob.includes("workday")&&!A.day) return "day";
    return null;
  }
  if(t==="athlete"){
    if(!A.cls) return "eClass";
    if(A.cls==="gentle"&&!A.gentle) return "gentleE";
    if(A.gentle==="injury"&&!A.cleared) return "cleared";
    if(A.cleared==="no") return null;
    if(!A.aFor) return "aFor";
    if(!A.aHow) return "aHow";
    if(!A.aProb) return "aProb";
    if(!A.extra) return "extra";
    if(A.gentle==="injury"&&!A.cleared) return "cleared";
    if(A.extra.includes("work")&&!A.day) return "day";
    if(A.extra.includes("bug")&&!A.where) return "where";
    return null;
  }
  if(t==="exp"||t==="lagree"){
    if(!A.eTrain) return "eTrain";
    if(!A.also) A.also=A.eTrain.filter(x=>["lift","run","sport"].includes(x));
    if(!A.cls) return "eClass";
    if(A.cls==="gentle"&&!A.gentle) return "gentleE";
    if(A.gentle==="injury"&&!A.cleared) return "cleared";
    if(A.cleared==="no") return null;
    if(!A.miss) return t==="exp"?"eMiss":"lMiss";
    if(!A.extra) return "extra";
    if(A.gentle==="injury"&&!A.cleared) return "cleared";
    if(A.extra.includes("work")&&!A.day) return "day";
    if(A.extra.includes("bug")&&!A.where) return "where";
    return null;
  }
}
const KEY={exp:"exp",train:"train",sClass:"cls",eClass:"cls",gentleS:"gentle",gentleE:"gentle",cleared:"cleared",sProb:"prob",day:"day",aFor:"aFor",aHow:"aHow",aProb:"aProb",eMiss:"miss",lMiss:"miss",goal:"goal",extra:"extra",where:"where",eTrain:"eTrain"};
function estTotal(){const t=track();return {starter:5,athlete:7,exp:6,lagree:6,gentleOnly:3}[t]||5}

/* ---------- render ---------- */
function startScreen(){
  app.innerHTML=`<div class="qz-in fade">
     <h2 class="h-section">Find your starting point</h2>
     <p class="tagline">A few questions, and we'll tell you where to begin.</p>
     <button class="btn" id="go">Take the quiz</button>
   </div>`;
  document.getElementById("go").onclick=()=>{A={};hist=[];render()};
}
function render(){
  const q=nextQ();
  if(!q) return result();
  const d=Q[q], key=KEY[q];
  qzTop();
  const step=hist.length+1, pct=Math.min(92,Math.round(step/(estTotal()+1)*100));
  let sel = d.multi ? (Array.isArray(A["_"+key])?A["_"+key]:[]) : null;
  app.innerHTML=`<div class="qz-in fade">
    <div class="prog"><button class="back" id="back">← Back</button><div class="bar"><i style="width:${pct}%"></i></div></div>
    <h2 class="qtitle">${d.t}</h2>
    ${d.hint?`<p class="qhint">${d.hint}</p>`:`<p class="qhint">&nbsp;</p>`}
    <div class="opts" id="opts">${d.o.map(([v,l,s])=>`<button class="opt${d.multi?" multi":""}" data-v="${v}"><span class="box"></span><span>${l}${s?`<span class="sub">${s}</span>`:""}</span></button>`).join("")}</div>
    ${d.also?`<p class="label muted" style="margin:26px 0 10px">Outside of class, you also… <span style="text-transform:none;letter-spacing:0">(tick any)</span></p><div class="opts chips">${d.also.map(([v,l])=>`<button class="opt multi xtra also${(A.also||[]).includes(v)?" on":""}" data-a="${v}"><span class="box"></span><span>${l}</span></button>`).join("")}</div>`:""}
    ${d.chips?`<p class="label muted" style="margin:26px 0 10px">Or, if this is you</p><div class="opts chips">${d.chips.map(([v,l])=>`<button class="opt xtra chip" data-c="${v}"><span class="box"></span><span>${l}</span></button>`).join("")}</div>`:""}
    ${d.extra?`<button class="opt multi xtra${A.goal==="yes"?" on":""}" id="xtra" style="margin-top:18px;border-style:dashed"><span class="box"></span><span>${d.extra[1]}</span></button>`:""}
    ${d.multi?`<button class="btn next" id="next" disabled>Next</button>`:""}
    ${d.safety?`<button class="safety" id="safety">Expecting, postpartum or coming back from an injury? Tap here.</button>`:""}
  </div>`;
  document.getElementById("back").onclick=goBack;
  if(d.safety) document.getElementById("safety").onclick=()=>{hist.push(JSON.stringify(A));A.gentleOverride=true;render()};
  const btns=[...app.querySelectorAll(".opt:not(.xtra)")];
  if(!d.multi){
    btns.forEach(b=>b.onclick=()=>{hist.push(JSON.stringify(A));A[key]=b.dataset.v;render()});
  }else{
    const nx=document.getElementById("next");
    const upd=()=>{
      btns.forEach(b=>{const on=sel.includes(b.dataset.v);b.classList.toggle("on",on);b.disabled=!on&&sel.length>=d.multi});
      const onlyDrive = q==="lMiss" && sel.length===1 && sel[0]==="drive";
      nx.disabled = (sel.length===0&&!d.optional&&!chip) || onlyDrive;
      nx.textContent = onlyDrive ? "Pick one more" : (d.optional&&sel.length===0&&!chip&&!(typeof also!=="undefined"&&also.length) ? "None of these" : "Next");
      app.querySelectorAll(".chip").forEach(c=>c.classList.toggle("on",c.dataset.c===chip));
    };
    btns.forEach(b=>b.onclick=()=>{const v=b.dataset.v;sel=sel.includes(v)?sel.filter(x=>x!==v):[...sel,v];upd()});
    let also=[]; app.querySelectorAll(".also").forEach(c=>c.onclick=()=>{const v=c.dataset.a;also=also.includes(v)?also.filter(x=>x!==v):[...also,v];c.classList.toggle("on",also.includes(v));upd()});
    let chip=null; app.querySelectorAll(".chip").forEach(c=>c.onclick=()=>{chip=chip===c.dataset.c?null:c.dataset.c;upd()});
    const xb=document.getElementById("xtra"); let xg=A.goal==="yes";
    if(xb) xb.onclick=()=>{xg=!xg;xb.classList.toggle("on",xg)};
    nx.onclick=()=>{hist.push(JSON.stringify(A));A[key]=sel.slice();if(xb)A.goal=xg?"yes":"no";if(chip)A.gentle=chip;render()};
    upd();
  }
}
function goBack(){ if(!hist.length) return startScreen(); A=JSON.parse(hist.pop()); render(); }

/* ---------- result content ---------- */
const G_NEW={
 expecting:"We've coached many moms through every stage, right up to full term and into postpartum recovery. Every class is adapted to where you are in your pregnancy, with setups and modifications that keep you safe and comfortable, and with seven people in the room, your coach is watching every move. It's a safe, gentle way to start, and many of our moms tell us it's the part of the week they feel best. Once your doctor has cleared you, start in Slow Flow, and let us know 24 hours before your first class so we can plan your workout around your pregnancy.",
 postpartum:"We've coached many moms through postpartum recovery. Whether you're working through ab separation (diastasis), pelvic floor weakness, or a core that just doesn't feel like yours yet, we start where your body is today. Classes are built from the deep core out, with modifications every step of the way, and with seven people in the room, your coach is watching every move. Rebuild from the inside out, at your pace. Once your doctor has cleared you for exercise, start in Slow Flow, and just let your coach know when you arrive.",
 injury:"Coming back from an injury or surgery takes patience, and you don't have to do it alone. We've helped many clients find their way back after time away. Classes are capped at seven, so your coach can modify in real time, set your springs for exactly where you are, and keep an eye on every move. The Align Method works your whole body, so we can build strength around the area you're protecting while it heals, at a pace that feels right for you. Let us know 24 hours before your first class so we can plan around your recovery.",
 comeback:"Welcome back. You know you can do hard things, and your body remembers more than you think. You won't have to start from zero or figure out where to begin: the Align Method is built by a corrective exercise specialist, so every class is planned around how your body actually works, your whole body every time, strength and stretch together. Your coach sets your springs for where you are today and builds from there, and with seven people in the room, every move is guided and watched. It gets harder as you do, so you'll feel yourself coming back class by class.",
 longevity:"Stay strong for the life you want to keep living. Slow Flow is built for exactly that: balance, everyday strength, and moving with confidence. The Align Method works your whole body every class, with a focus on what keeps you independent: steady balance, a strong core, good posture, and the strength to climb the stairs, carry the groceries, or get down on the floor and back up again. The reformer supports you while you work, your springs are set for you, and with seven people in the room, your coach is guiding and watching every move. Many of our clients are well into their seventies. Slow Flow can be your home for as long as you like.",
 stretch:"Strength and stretch, every class. The Align Method is built to strengthen every part of your body and lengthen it in the same fifty minutes. We pay attention to how your fascia moves, the connective tissue that wraps your muscles, so you stretch in every direction your body is built to move, not just forward and back. The springs support you into a deeper stretch than you'd find on your own, and with seven people in the room, your coach guides every move. Leave looser, taller and more open than you came in."
};
const G_EXP={
 expecting:"Keep your practice going, adapted for every stage. We've coached many moms right up to full term and into postpartum recovery, so your coach knows how to adjust your setup and modifications as your body changes, while keeping the work you love. With seven people in the room, every move is watched. Many of our moms tell us it's the part of the week they feel best. Once your doctor has cleared you, start in Slow Flow, and let us know 24 hours before your first class so we can plan your workout around your pregnancy.",
 postpartum:"Rebuild from the inside out, with the practice you already know. We've coached many moms through postpartum recovery, so your coach knows how to work with ab separation (diastasis), pelvic floor changes, and a core that's still finding its strength. We start where your body is today and build back toward the work you love, with every move watched in a room of seven. Once your doctor has cleared you for exercise, start in Slow Flow, and just let your coach know when you arrive.",
 injury:"Your practice, adapted while you heal. We've helped many clients find their way back after injuries and surgery, and with seven people in the room, your coach can modify in real time, set your springs for where you are today, and keep an eye on every move. We'll keep the work you love, build strength around what you're protecting, and bring you back at your pace. Doctor's clearance first, and let us know 24 hours before your first class so we can plan around your recovery.",
 stretch:"You know the reformer can make you strong. Here, it's just as much about the stretch. The Align Method strengthens and lengthens every part of your body in the same fifty minutes, and we pay attention to how your fascia moves, the connective tissue that wraps your muscles, so you stretch in every direction, not just forward and back. The springs support you into a deeper stretch than you'd find on your own, and your coach guides every move. Leave looser, taller and more open than you came in."
};
G_EXP.comeback=G_NEW.comeback; G_EXP.longevity=G_NEW.longevity;
const G_NAME={expecting:"Expecting",postpartum:"Postpartum",injury:"Recovering from injury or surgery",comeback:"Getting back into it after time off",longevity:"Stay strong, steady and independent",stretch:"A good full-body stretch"};

const RESTART_BODY=" The Align Method was built by a corrective exercise specialist, so every class is already planned for your whole body. You don't have to decide what to do, how much, or whether it's working. That's the part that wears people down, and here it's handled. Your coach knows your name, sets your springs, and notices when you're ready for more. A booked spot becomes a promise to yourself that's easy to keep. And because it keeps getting harder in three ways, more load, less stability, more control, you can feel yourself getting stronger class by class. That's what keeps people coming back.";
const RESTART_END=RESTART_BODY+" It wasn't you. It was the system. You show up. We handle the rest.";
const P={ // [name, full text, short add-on line]
 unsure:["Not sure where to start","Your coach walks you through every move, so there's nothing to figure out alone. Every class is already planned for your whole body. You just show up.","And your coach walks you through every move, so there's nothing to figure out alone."],
 gym:["The restarter","No more wandering the gym floor, guessing what to do next."+RESTART_END,"No more wandering the gym floor: a coach shows you exactly what to do."],
 home:["The restarter","Motivation runs out on your own. A coach, six other people and a spot that's waiting for you don't."+RESTART_END,"And there's a coach, six other people, and a spot waiting for you."],
 results:["The restarter","Results come from work that adds up, not workouts that change every week."+RESTART_END,"Every class works your whole body, so it adds up."],
 time:["The busy one","Fifty minutes. Your whole body. Done. Every class is already planned, so nothing is wasted and there's nothing to think about.","Fifty minutes, your whole body, done."],
 curious:["The curious one","You've heard about reformer. Come feel what a coached class is like. You'll know in fifty minutes.","And if you're curious, you'll know in fifty minutes."],
 desk:["Desk body","Hours in a chair tighten your hips, round your shoulders and pull your head toward the screen, so by evening your back and neck are stiff. Every class opens the front of your hips, wakes up the back of your body that sitting switches off, and moves your spine in every direction, so you stand taller and feel looser. Fifty minutes to undo eight hours in a chair.",""],
 feet:["On their feet","A day on your feet loads your feet, knees, hips and lower back for hours, and your legs feel heavy by the end of it. Here, you lie back on the reformer, strengthen the hips and core that carry you all day, and stretch out tired calves, hamstrings and back. You're on your feet for everyone else. This is fifty minutes for you.",""],
 care:["Caregiver","Leaning over patients, bending for hours and lifting all day puts it on your lower back, shoulders and neck, usually more on one side. Every class builds the deep core and back strength that bending and lifting depend on, opens your chest and shoulders, evens out both sides, and moves your spine the opposite way from the hunch. You take care of everyone else all day. This is where your body gets looked after.",""],
 lift:["Lifter","Your lifts are strong. But if your back's tight after heavy days, or one side always works harder, the weak link isn't your legs. It's what holds you steady under the bar. That's what we train.",""],
 physique:["Physique lifter","If you're lifting hard but your core and posture don't show it yet, the missing piece is deep core control. That's what we train: a tighter core, lifted posture, and more definition.",""],
 run:["Runner","If the same knee or hip flares up every training block, it's not just the miles. Running works one direction, so the muscles that keep you aligned get left behind. We train them, so you can keep running.",""],
 sport:["Competitor","Power starts in your legs and has to travel through your core. If it leaks there, you lose it. Division I athletes and pro players train here for exactly that: control in every direction your sport asks for.",""],
 mix:["All-rounder","You do a bit of everything. But if you're getting stronger and stiffer at the same time, the missing piece is control and range. That's the piece that ties it together.",""],
 crowd:["Lost in the crowd","Seven people, not twenty. Your coach knows your body, adjusts as you go, and shapes every class around who's actually in the room.","And with seven people, not twenty, every class is shaped around who's in the room."],
 plateau:["Plateaued","A plateau usually means the work stopped changing. Here, it keeps getting harder in three ways: more load, less stability, more control. And your springs are set for you, not for the room. With seven people in class, your coach adjusts your load as you get stronger, so the work keeps up with you. Strong people are often surprised how hard it gets. Once you learn how we move, you'll climb fast.","And it keeps getting harder, with springs set for you, not for the room."],
 random:["Wants a programme","The Align Method was built by a corrective exercise specialist, so every class is planned around how your body actually works: your whole body every time, strength and stretch in the same fifty minutes, and it keeps getting harder as you do. The planning is done for you. You show up. We handle the rest.","And every class is planned for you: you show up, we handle the rest."],
 intro:["The shopper","You've tried a few intro classes, so you know what reformer feels like. Here's what's different at Align. Our method was built by a corrective exercise specialist, so every class is planned around how your body actually works. Strength and stretch in the same fifty minutes, your whole body every time, and it keeps getting harder as you do. Classes are capped at seven, so your coach shapes the class around who's in the room. Most people feel the difference in their first class.","And if you're comparing studios: a method built on anatomy, capped at seven."],
 lapsed:["Lapsed regular","Welcome back. Your body remembers more than you think. You won't have to start from zero or guess where to pick up: your coach sets your springs for where you are today and builds from there. Every class works your whole body, strength and stretch together, and it gets harder as you do: more load, less stability, more control. With seven people in the room, your coach sees when you're ready for more. It usually comes back within a few classes.","And welcome back: your springs are set for where you are today."],
 homeX:["Closer to home","You don't have to drive to Raleigh anymore, and you won't be settling. The Align Method was built by a corrective exercise specialist, so every class is planned around how your body actually works: your whole body every time, strength and stretch in the same fifty minutes, and it keeps getting harder in three ways: more load, less stability, more control. Classes are capped at seven, and your springs are set for you, not for the room. Strong people are often surprised how hard it gets. Come try it. Your new studio might be closer than you think.","And you don't have to drive to Raleigh anymore."],
 burn:["Burn, refined","Pilates, the way we teach it, gets harder in three ways: more load, less stability, more control. Heavier springs aren't always harder here. Sometimes a lighter spring makes your deep core do the work, and with seven people in the room, your coach is watching so you can't cheat it with the wrong muscles. Your back body works as hard as your front, your spine moves every way it's built to, and strength and stretch share the same fifty minutes. Strong people are often surprised how hard it gets. That's why we start you in All Levels, on the fast track: learn how we move, and once it clicks, you'll climb fast.","And the burn comes from control: more load, less stability, more control."],
 form:["Wants coaching","Pilates, the way we teach it, is built on anatomy. The Align Method was created by a corrective exercise specialist, so every class is planned around how your body actually works: your whole body every time, your spine moving every way it's built to, and strength and stretch in the same fifty minutes. It gets harder in three ways: more load, less stability, more control. And with seven people in the room, your coach is watching every rep, so you learn to work from the right muscles instead of compensating. Strong people are often surprised how hard it gets. Start in All Levels, on the fast track: learn how we move, and once it clicks, you'll climb fast.","And with seven people in the room, your coach is watching every rep."]
};
const B={
 unsure:[["You don't need to know what you're doing.","Most people walk in unsure. That's exactly who our coaches are best with."],["Your coach walks you through every move.","Every class is already planned for your whole body, so there's nothing to figure out alone."],["You just show up.","Seven people, springs set for you, and a coach watching every move."]],
 restart:[["Deciding what to do is what wears people down.","What to do, how much, whether it's working. Here, that part is handled."],["Every class is already planned for you.","The Align Method was built by a corrective exercise specialist. Your coach knows your name, sets your springs, and notices when you're ready for more."],["A booked spot is a promise that's easy to keep.","It keeps getting harder in three ways, more load, less stability, more control, so you feel yourself getting stronger class by class."]],
 time:[["Fifty minutes. Your whole body. Done.","No warm-up you have to plan, no wondering what to do next."],["Every class is already planned.","Strength and stretch, every part of you, in one session."],["Nothing is wasted.","Seven people and a coach on your form, so every minute counts."]],
 curious:[["You've heard about reformer.","Now come feel what a coached class is actually like."],["Seven people, not twenty.","A coach who watches your form and sets your springs for you."],["You'll know in fifty minutes.","No contracts, no commitment. Just try it."]],
 desk:[["Hours in a chair add up.","They tighten your hips, round your shoulders and pull your head toward the screen, so by evening your back and neck are stiff."],["Every class undoes it.","We open the front of your hips and wake up the back of your body that sitting switches off."],["Stand taller. Feel looser.","Your spine moves in every direction. Fifty minutes to undo eight hours in a chair."]],
 feet:[["Your feet, knees and back carry you all day.","By the end of a shift your legs feel heavy and your lower back takes it."],["Here, you lie back on the reformer.","We strengthen the hips and core that carry you, and stretch out tired calves, hamstrings and back."],["This is fifty minutes for you.","You're on your feet for everyone else. Not here."]],
 care:[["Bending, leaning and lifting all day takes its toll.","It lands on your lower back, shoulders and neck, usually more on one side."],["We build what your job depends on.","Deep core and back strength, an open chest and shoulders, and both sides evened out."],["Your body gets looked after here.","You take care of everyone else all day. This is your turn."]],
 lift:[["Your lifts are strong.","But if your back's tight after heavy days, or one side always works harder, something's missing."],["The weak link isn't your legs.","It's what holds you steady under the bar: the deep core and stabilisers lifting skips."],["That's what we train.","One or two classes to learn the springs, then you're climbing."]],
 physique:[["The strength is there.","But if your core and posture don't show it yet, there's a missing piece."],["It's deep core control.","That's what shapes how strength shows on your body."],["That's what we train.","A tighter core, lifted posture, and more definition."]],
 run:[["It's not just the miles.","If the same knee or hip flares up every training block, something's being left behind."],["Running works one direction.","The muscles that keep you aligned don't get trained."],["We train them, so you can keep running.","Single-leg control, hips, rotation: the parts running skips."]],
 sport:[["Power starts in your legs.","Then it has to travel through your core. If it leaks there, you lose it."],["We train the control.","In every direction your sport asks for."],["Athletes train here for exactly this.","Division I athletes and pro players already do."]],
 mix:[["You do a bit of everything.","But if you're getting stronger and stiffer at the same time, something's missing."],["The missing piece is control and range.","Strength and stretch in the same fifty minutes."],["This ties it together.","The piece that makes everything else you do work better."]],
 crowd:[["Seven people, not twenty.","You're not one of a crowd doing the same class."],["Your coach knows your body.","They adjust as you go and set your springs for you."],["Every class is shaped around who's in the room.","Including you."]],
 plateau:[["A plateau means the work stopped changing.","Same moves, same springs as everyone else in the room."],["Here, it keeps getting harder.","More load, less stability, more control. Your springs are set for you, not for the room."],["Strong people are surprised how hard it gets.","With seven in class, your coach adjusts as you get stronger. Once you learn how we move, you'll climb fast."]],
 random:[["You want a plan, not a playlist.","Classes made up on the spot leave you guessing if it's working."],["The Align Method is one programme.","Built by a corrective exercise specialist, every class planned around how your body works: whole body, strength and stretch."],["The planning is done for you.","It keeps getting harder as you do. You show up. We handle the rest."]],
 intro:[["You know what reformer feels like.","Here's what's different at Align."],["A method built on anatomy.","Built by a corrective exercise specialist: whole body every time, strength and stretch together, and harder as you get stronger."],["Capped at seven.","Your coach shapes the class around who's in the room. Most people feel the difference in their first class."]],
 lapsed:[["Your body remembers more than you think.","You won't start from zero or guess where to pick up."],["Your springs are set for where you are today.","Every class works your whole body and builds from there: more load, less stability, more control."],["It usually comes back within a few classes.","With seven people in the room, your coach sees when you're ready for more."]],
 homeX:[["No more drive to Raleigh.","And you won't be settling."],["The Align Method.","Built by a corrective exercise specialist: whole body every time, strength and stretch, harder in three ways."],["Capped at seven, springs set for you.","Strong people are surprised how hard it gets. Your new studio might be closer than you think."]],
 burn:[["You'll still feel the burn.","It just comes from somewhere new: control."],["Heavier isn't always harder here.","Sometimes a lighter spring makes your deep core do the work, and your coach is watching so you can't cheat it with the wrong muscles."],["Strong people are surprised how hard it gets.","Back body as hard as the front, strength and stretch together. Start in All Levels, and once it clicks, you'll climb fast."]],
 form:[["Pilates, the way we teach it, is built on anatomy.","The Align Method was created by a corrective exercise specialist."],["Every rep is watched.","With seven people in the room, you learn to work from the right muscles instead of compensating."],["It gets harder in three ways.","More load, less stability, more control. Once it clicks, you'll climb fast."]],
 g_expecting:[["We've coached many moms through every stage.","Right up to full term and into postpartum recovery."],["Every class is adapted to where you are.","Setups and modifications that keep you safe and comfortable, with a coach watching every move."],["Many moms say it's the best part of their week.","Once your doctor has cleared you, start in Slow Flow, and let us know 24 hours before your first class."]],
 g_postpartum:[["Rebuild from the inside out.","Ab separation, pelvic floor changes, or a core that doesn't feel like yours yet: we start where your body is today."],["Built from the deep core out.","Modifications every step of the way, with a coach watching every move."],["At your pace.","Once your doctor has cleared you for exercise, start in Slow Flow. Just let your coach know when you arrive."]],
 g_injury:[["You don't have to come back alone.","We've helped many clients find their way back after injuries and surgery."],["Modified in real time.","Seven people, springs set for exactly where you are, and a coach keeping an eye on every move."],["Strength around what you're protecting.","At a pace that feels right. Let us know 24 hours before your first class so we can plan around your recovery."]],
 g_comeback:[["You know you can do hard things.","And your body remembers more than you think."],["You won't start from zero.","Every class is planned around how your body works, and your springs are set for where you are today."],["You'll feel yourself coming back.","It gets harder as you do, class by class."]],
 g_longevity:[["Balance. Everyday strength. Confidence.","Slow Flow is built for exactly that."],["What keeps you independent.","Steady balance, a strong core, good posture, and the strength to climb stairs, carry groceries, or get down on the floor and back up."],["Supported every step.","The reformer supports you, your springs are set for you, and many of our clients are well into their seventies."]],
 g_stretch:[["Strength and stretch, every class.","The Align Method strengthens and lengthens every part of you in the same fifty minutes."],["Every direction, not just forward and back.","We pay attention to how your fascia moves, the connective tissue that wraps your muscles."],["Leave looser, taller and more open.","The springs support you into a deeper stretch than you'd find on your own."]]
};
const HEAD={unsure:"Start here. We'll guide every move.",gym:"You show up. We handle the rest.",home:"You show up. We handle the rest.",results:"You show up. We handle the rest.",time:"Full body. Every minute counts.",curious:"Curious is a strong place to start.",desk:"Built to undo the desk day.",feet:"Strength for the days you never sit down.",care:"You support everyone. Now build strength that supports you.",lift:"Strong lifts start with a stronger center.",physique:"Strength you can see. Control you can feel.",run:"Stronger strides start at your core.",sport:"Precision strength for the way you play.",mix:"One method that connects all your training.",crowd:"Small classes. Coached with intention.",plateau:"Your next level starts here.",random:"Every class builds on the last.",intro:"You've tried the intro classes. Now find your studio.",lapsed:"Welcome back. Pick up where you left off.",homeX:"The studio you've been driving for, right here.",burn:"Keep the intensity. Add the control.",form:"A coach who actually sees you."};
const GHEAD={expecting:"Strong and supported, every trimester.",postpartum:"Rebuild your foundation, at your pace.",injury:"Return to movement, fully supported.",comeback:"Your return starts here.",longevity:"Steady, strong and independent, for life.",stretch:"Strength and stretch, in one fluid class."};
const BUG={back:"For your back: every class builds the deep core that supports your spine, and moves it in every direction.",hips:"For your hips: we strengthen and open them through their full range, every class.",knees:"For your knees: we train the hips and stabilisers that keep your knees tracking well.",shoulders:"For your neck and shoulders: we open the chest and strengthen the upper back, so your shoulders can settle where they belong."};
const ATHLINE={sport:"And for your sport: power has to travel through your core. We train the control your sport asks for.",lift:"And for your lifting: bigger numbers and fewer stalls. We build the core and back that hold you steady under the bar, so you can keep adding weight.",run:"And for your running: we train the directions running skips, so both sides pull their weight."};
const AP={stiff:"Every class pairs strength with stretch, so you keep the strength and lose the stiffness.",
tweak:"When something keeps flaring up, it's usually a weak link around it. We strengthen what's around it, so you stay in the gym.",
stalled:"Stalls usually aren't about strength. They're about what holds you steady. We build the core that lets you push more.",
core:"We train your core to brace and hold under load, so it stops being the weak link in your lifts.",
bored:"Spring resistance is a whole new challenge for muscles that have gotten used to the bar.",
side:"We work one side at a time, so your weaker side finally catches up.",
repeat:"Your sport repeats the same patterns. We train the ones it skips, for a balanced, full-body base.",
season:"Strong, mobile, balanced bodies stay in the game. That's exactly what we build.",
tightR:"Every class opens up the hips, hamstrings and calves that running tightens.",
injR:"The same running injury often comes from a weak link in the hips or core. We train the muscles that keep your stride steady.",
forward:"Running only moves you forward. We train side to side and rotation too, so your whole body gets stronger.",
power:"More power without more miles: we build the glutes and core that drive every stride."};
const ADD={core:"Every class trains the deep core that holds you steady, not just the muscles you can see.",mobility:"And strength and stretch share every class, so your range grows as you get stronger.",even:"Every class works both sides and every direction, so nothing gets left behind.",challenge:"And it's a different kind of hard: stability and control, not just more weight."};

const LBL=(q,v)=>{const o=Q[q].o.find(x=>x[0]===v);return o?o[1].replace(/^I'm |^I /,m=>m).toLowerCase():v};
function list(a){return a.length<2?a.join(""):a.slice(0,-1).join(", ")+" and "+a[a.length-1]}
function echo(){
  const bits=[];
  const e={never:"you've never tried reformer",mat:"you've done mat Pilates",few:"you've taken a few reformer classes",reg:"you take reformer regularly",lagree:"you've done Lagree or Solidcore"}[A.exp];
  if(e) bits.push(e);
  if(A.train&&!A.gentleOverride) bits.push({none:"you don't move much at the moment",some:"you get some movement in",recent:"you've started working out recently",reg:"you train regularly"}[A.train]);
  if(A.gentle) bits.push({expecting:"you're expecting",postpartum:"you're postpartum",injury:"you're recovering from an injury or surgery",comeback:"you're getting back into it after time off",longevity:"you want to stay strong, steady and independent",stretch:"you'd love a good full-body stretch"}[A.gentle]);
  else if(A.cls) bits.push("you want "+{strength:"real strength work",stick:"a full-body workout you'll actually stick with",slower:"a slower practice to stretch and reset",push:(track()==="athlete"?"a class that challenges you in a new way":"a class that pushes you again"),cardio:"cardio that's easy on your joints"}[A.cls]);
  if(A.aFor) bits.push("you're training for "+{sport:"your sport or season",numbers:"bigger numbers",look:"how you look and feel",general:"general fitness"}[A.aFor]);
  if(A.aHow) bits.push("you train with "+list(A.aHow.map(x=>({lift:"lifting",run:"running",practice:"sport practice",classes:"classes or HIIT"})[x])));
  const PB={workday:"your workday leaves you stiff or sore",unsure:"you're not sure where to start",gym:"the gym felt overwhelming",home:"you lost steam on your own",results:"nothing ever showed results",time:"you're short on time",curious:"you're just curious",
   crowd:"classes have felt too big",plateau:"you've plateaued",random:"every class feels random",intro:"you're still finding your studio",lapsed:"it's been a while",
   beat:"your body feels beat up",control:"you want more control",stretch:"you want strength and stretch together",form:"no one corrects your form",drive:"you're driving to Raleigh for it"};
  const AB={stiff:"you're strong but stiff",tweak:"you keep tweaking something",stalled:"your numbers have stalled",core:"your core can't keep up with what you lift",bored:"you're bored of your routine",side:"one side feels stronger than the other",repeat:"your sport has you doing the same moves over and over",season:"you want to stay healthy all season",tightR:"your hips and calves are always tight",injR:"you keep getting the same running injury",forward:"you only ever move forward",power:"you want more power and speed without extra miles"};
  (A.aProb||[]).forEach(x=>bits.push(AB[x]));
  const EB={work:{desk:"a desk job leaves you stiff",feet:"you're on your feet all day",care:"your job has you bending and lifting"}[A.day]||"work leaves you sore",bug:({back:"your back has",hips:"your hips have",knees:"your knees have",shoulders:"your neck and shoulders have"}[A.where]||"something has")+" been bugging you",time:"you're short on time",older:"you want to stay strong as you get older",sportX:"you also play a sport",liftX:"you also lift",runX:"you also run",event:"you've got something coming up",gentleX:"you want something gentler right now"};
  (A.extra||[]).forEach(x=>bits.push(EB[x]));
  if((A.eTrain||[]).includes("other")) bits.push("you mix in yoga, walks or other classes");
  (A.also||[]).forEach(x=>bits.push({sport:"you also play a sport",lift:"you also lift",run:"you also run"}[x]));
  (A.prob||A.miss||[]).forEach(x=>{ if(!(A.exp!=="lagree"&&x==="home"&&A.miss)) bits.push(PB[x]); else bits.push("you want a great studio closer to home"); });
  return "You said "+list(bits)+".";
}
function chunk(t){
  const sn=t.match(/[^.!?]+[.!?]+["”]?(\s+|$)/g)||[t]; const out=[]; let cur="";
  sn.forEach((x,i)=>{ cur+=x; const n=out.length===0?2:3; if(cur.split(/[.!?]["”]?\s/).length>n||cur.length>260){out.push(cur.trim());cur="";} });
  if(cur.trim()){ if(cur.trim().length<60&&out.length>1) out[out.length-1]+=" "+cur.trim(); else out.push(cur.trim()); } return out;
}
const DAYSHORT={desk:"And for those desk days, we open up your hips and wake up the back of your body every class.",feet:"And for long days on your feet, we strengthen what carries you and stretch out what's tired.",care:"And for a job that has you bending and lifting, we build the back and core strength it depends on."};
const OLDERFULL="The Align Method works your whole body every class, with a focus on what keeps you independent: steady balance, a strong core, good posture, and everyday strength. Your springs are set for you, and your coach is watching every move.";
const ATHSHORT={sport:ATHLINE.sport,lift:ATHLINE.lift,physique:"And for the definition you're after: a tighter core and lifted posture.",run:ATHLINE.run,mix:"And it ties the rest of your training together."};
const PLABEL={restart:"Finally sticking with it",unsure:"Knowing where to start",time:"Making the most of my time",curious:"Just seeing what it's like",desk:"My stiff body from sitting all day",feet:"My tired body from being on my feet",care:"My body from bending and lifting at work",bug:"That spot that keeps bugging me",older:"Staying strong as I get older",crowd:"Being more than a number in class",plateau:"Getting past my plateau",random:"Having a real plan",intro:"Finding a studio that's worth it",lapsed:"Getting back into it",homeX:"Not driving so far",burn:"Feeling strong without feeling beat up",form:"Getting my form right",sport:"Performing better in my sport",lift:"Getting stronger lifts",physique:"Looking strong and defined",run:"Running stronger and longer",mix:"Tying my training together"};
const HEAD2={restart:"You show up. We handle the rest.",bug:"That spot has been asking for help.",older:"Strength for the decades ahead."};
function candidates(){
  const t=track(), c=[];
  const add=k=>{ if(k&&!c.includes(k)) c.push(k); };
  if(t==="athlete"){ const how=A.aHow||[]; add({sport:"sport",look:"physique",general:"mix"}[A.aFor]||(how.includes("run")&&!how.includes("lift")?"run":"lift")); }
  if(t==="starter"&&A.prob){ A.prob.forEach(x=>{ if(x==="workday") add(A.day); else if(["gym","home","results"].includes(x)) add("restart"); else add(x); }); }
  if((t==="exp"||t==="lagree")&&A.miss){ let m=A.miss.slice(); if(t==="exp"&&m.includes("home")&&m.length>1) m=m.filter(x=>x!=="home"); if(t==="lagree") m=m.filter(x=>x!=="drive"); m.forEach(x=>add((t==="exp"?{home:"homeX"}:{beat:"burn",control:"burn",stretch:"burn"})[x]||x)); }
  (A.extra||[]).forEach(x=>{ if(x==="work") add(A.day); if(x==="time") add("time"); if(x==="older") add("older"); });
  return c.filter(Boolean);
}
function full(k){
  if(k==="restart"){ const w=(A.prob||[]).find(x=>["gym","home","results"].includes(x))||"home"; let txt=P[w][1]; if(A.train==="recent") txt="You've already started the habit. This is what keeps it going. "+txt; return txt; }
  if(k==="bug") return BUG[A.where]||"";
  if(k==="older") return OLDERFULL;
  if(k==="physique"&&!(A.aHow||[]).includes("lift")) return "If your training isn't showing up in your core and posture yet, the missing piece is deep core control. That's what we train: a tighter core, lifted posture, and more definition.";
  return P[k][1];
}
function short(k){
  if(k==="restart"){ const w=(A.prob||[]).find(x=>["gym","home","results"].includes(x))||"home"; return P[w][2]+" A booked spot becomes a promise to yourself that's easy to keep."; }
  if(["desk","feet","care"].includes(k)) return DAYSHORT[k];
  if(k==="bug") return BUG[A.where]||"";
  if(k==="older") return "And it builds the balance and everyday strength that keep you independent, for the decades ahead.";
  if(ATHSHORT[k]&&["sport","lift","physique","run","mix"].includes(k)) return ATHSHORT[k];
  return P[k][2]||P[k][1];
}
function pname(k){ if(k==="restart") return "The restarter"; if(k==="bug") return "Bugging: "+A.where; if(k==="older") return "Longevity"; return P[k][0]; }
function plabel(k){ if(k==="bug") return "My "+({back:"back",hips:"hips",knees:"knees",shoulders:"neck and shoulders"}[A.where]||"body"); return PLABEL[k]; }
function renderPrio(){
  const c=candidates();
  app.innerHTML=`<div class="qz-in fade"><div class="prog"><button class="back" id="back">← Back</button><div class="bar"><i style="width:94%"></i></div></div>
   <h2 class="qtitle">If we could fix one thing first, what would it be?</h2><p class="qhint">We'll lead with that.</p>
   <div class="opts">${c.map(k=>`<button class="opt" data-v="${k}"><span class="box"></span><span>${plabel(k)}</span></button>`).join("")}</div></div>`;
  qzTop();
  document.getElementById("back").onclick=goBack;
  app.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{hist.push(JSON.stringify(A));A.prio=b.dataset.v;result()});
}
/* ---------- result sheet: tags + problem labels ---------- */
const TAGS={"unsure": ["Ready to move", "Wants clear direction", "No pressure"], "restart": ["Accountability", "Work that adds up", "No mental load"], "time": ["Full calendar", "Wants it to count", "Nothing wasted"], "curious": ["Heard about reformer", "Wants to try it", "Low commitment"], "desk": ["Stand taller", "Loosen up", "Not chasing a burn"], "feet": ["On your feet all day", "Strength that holds you up", "Time to stretch"], "care": ["Takes care of others", "A body that holds up", "Time just for you"], "lift": ["Bigger lifts", "Better numbers", "Staying in the gym"], "physique": ["Strong and defined", "Tighter core", "Lifted posture"], "run": ["Keep running", "No missed training", "Stronger for longer"], "sport": ["More power", "Better balance", "Fewer missed games"], "mix": ["Stay fit", "Keep it interesting", "Feel good training harder"], "crowd": ["Knows the reformer", "Made with you in mind", "A coach who knows you"], "plateau": ["Ready to be pushed", "Keep progressing", "Work matched to you"], "random": ["Classes that build", "Someone else does the thinking", "Just show up"], "intro": ["Knows the reformer", "Wants a clear reason", "Weighing your options"], "lapsed": ["Been here before", "A welcoming way back", "Not starting from zero"], "homeX": ["Same quality or better", "Without the drive", "Won't settle"], "burn": ["Keep the burn", "More control", "Not beat up"], "form": ["Real feedback", "A structured method", "The anatomy behind it"], "older": ["Steady on your feet", "Keeping up with family", "Staying independent"]};
const GTAGS={"expecting": ["Expecting", "Wants a safe start", "Keeping your practice going"], "postpartum": ["Recently had a baby", "Rebuilding", "Getting your core back"], "injury": ["Cleared by your doctor", "Easing back in", "You belong here"], "comeback": ["Used to be active", "Knows you can do hard things", "Needs a way back in"], "longevity": ["Steady on your feet", "Keeping up with family", "Staying independent"], "stretch": ["Wants to stretch", "Open up and reset", "Strength along the way"]};
const LABEL={"unsure": "Not sure what to book", "time": "Can't fit long sessions", "curious": "Just curious", "desk": "Hours of sitting", "feet": "Hours of standing", "care": "Bending and leaning for hours", "lift": "Lifts that stall", "physique": "The shape doesn't quite show", "run": "The same knee or hip flaring up", "sport": "Power leaking through your core", "mix": "Stronger and stiffer at the same time", "crowd": "One-size-fits-all classes", "plateau": "Same level, same moves, same springs", "random": "Workouts with no plan", "intro": "Every intro feels the same", "lapsed": "Out of practice", "homeX": "The drive", "burn": "Worked over, not strong", "form": "Nobody checks your form", "older": "Staying strong, steady and independent"};
const RLABEL={"gym": "Not knowing what to do at the gym", "home": "Nobody to show up for", "results": "Random workouts that never added up"};
const GLABEL={"expecting": "Expecting", "postpartum": "Rebuilding after baby", "injury": "Coming back from injury or surgery", "comeback": "Getting back after time off", "longevity": "Staying strong, steady and independent", "stretch": "A good full-body stretch"};
const APL={stiff:"Strong, but stiff",tweak:"Something that keeps flaring up",stalled:"Numbers that have stalled",core:"A core that can't keep up",bored:"A routine that's gone stale",side:"One side stronger",repeat:"The same moves over and over",season:"Staying healthy all season",tightR:"Tight hips and calves",injR:"The same running injury",forward:"Only moving forward",power:"Power without more miles"};
const ALSOL={sport:"Your sport",lift:"Your lifting",run:"Your running"};
const WHEREL={back:"Your back",hips:"Your hips",knees:"Your knees",shoulders:"Your neck and shoulders"};
const ALSOT={lift:"If your back's tight after heavy days, or one side always works harder, the weak link isn't your legs. It's what holds you steady under the bar. That's what we train.",run:"If the same knee or hip flares up every training block, it's not just the miles. Running works one direction, so the muscles that keep you aligned get left behind. We train them, so you can keep running.",sport:"Power starts in your legs and has to travel through your core. If it leaks there, you lose it."};
function two(t){ const m=t.match(/[^.!?]+[.!?]+(\s|$)/g)||[t]; return m.slice(0,2).join("").trim(); }
function sec(k){ if(k==="older") return short(k).replace(/^And /,"").replace(/^it /,"It "); if(k==="lift") return ALSOT.lift; return two(full(k)); }
function rlabel(k){ if(k==="restart"){ const w=(A.prob||[]).find(x=>["gym","home","results"].includes(x))||"home"; return RLABEL[w]; } return LABEL[k]||PLABEL[k]||k; }
function clean(p){ p=p.replace(/^And (also )?/,"").replace(/^for [^:,]{1,40}[:,] ?/i,"").replace(/^with /,"With "); return p.charAt(0).toUpperCase()+p.slice(1); }

function result(){
  const t=track(), gentle=A.gentle, expd=(A.exp!=="never");
  const c=candidates();
  if(c.length>1&&!A.prio&&!(gentle==="injury"&&A.cleared==="no")) return renderPrio();
  if(gentle==="injury"&&A.cleared==="no"){
    app.innerHTML=`<div class="qz-in res fade"><div class="prog"><button class="back" id="back">← Back</button><div class="bar"><i style="width:100%"></i></div></div>
      <h2 class="r-head">Return to movement, fully supported</h2>
      <div class="hd"><p class="label muted">Your starting point</p><h2 class="rcls">Once you're cleared</h2></div>
      <div class="body"><p>Coming back from an injury or surgery takes patience. Once your doctor gives you the go-ahead, Slow Flow is where we'd start you, with a coach watching every move.</p>
      <div class="wait"><p style="margin:0">We'll be here when you're ready.</p></div></div>
      <div class="cta"><a class="btn" href="tel:+19194211982">Call us</a><button class="btn ghost" id="again">Start over</button></div>
      <p class="r-help">Questions before then? Call <a href="tel:+19194211982">(919) 421-1982</a> or email <a href="mailto:info@alignpilates.fit">info@alignpilates.fit</a>.</p>
      </div>`;
    document.getElementById("back").onclick=goBack;document.getElementById("again").onclick=startScreen;qzTop();return;
  }
  const gx=(A.extra||[]).includes("gentleX");
  let cls="Slow Flow", ft=false;
  if(gentle||gx){cls="Slow Flow";}
  else if(t==="starter"){ if(A.cls==="slower") cls="Slow Flow"; else if(A.exp==="mat") cls="All Levels"; else {cls="Slow Flow";ft=true;} }
  else if(t==="athlete"){ if(A.cls==="slower") cls="Slow Flow"; else {cls="All Levels";ft=true;} }
  else if(t==="exp"){ if(A.cls==="slower") cls="Slow Flow"; else {cls="All Levels";ft=A.exp==="reg";} }
  else if(t==="lagree"){ if(A.cls==="slower") cls="Slow Flow"; else {cls="All Levels";ft=true;} }

  const lead = A.prio || c[0];
  const rows=[]; let headline, tags;
  if(gentle){ rows.push([GLABEL[gentle],(expd?G_EXP:G_NEW)[gentle]]); void("Gentle: "+G_NAME[gentle]); headline=GHEAD[gentle]; tags=GTAGS[gentle]; }
  else if(gx){ rows.push(["Slower and gentler","Slower doesn't mean easier, it means smarter. "+G_EXP.stretch.split("Here, it's just as much about the stretch. ")[1]]); void("Gentle: slower and gentler"); headline=GHEAD.stretch; tags=GTAGS.stretch; }
  if(lead){
    if(rows.length) rows.push([rlabel(lead),sec(lead)]); else rows.push([rlabel(lead),full(lead)]);
    void(pname(lead)+(A.prio?" (their pick)":""));
    headline=headline||HEAD[lead]||HEAD2[lead]; tags=tags||TAGS[lead];
  }
  c.filter(k=>k!==lead).forEach(k=>{ rows.push([rlabel(k),sec(k)]); void(pname(k)+" (short)"); });
  if(t==="athlete"){ if(A.aFor==="sport"&&(A.aHow||[]).includes("lift")) rows.push(["Lifting for your sport","You're already lifting for it. This is what makes that strength usable while you're playing."]); (A.aProb||[]).forEach(x=>rows.push([APL[x],AP[x]])); }
  if((t==="exp"||t==="lagree")&&A.miss){ const drive=A.miss.includes(t==="exp"?"home":"drive"); if(drive&&(t==="lagree"||A.miss.length>1)) rows.push(["The drive",t==="exp"?"You don't have to drive to Raleigh anymore.":"It's right here in Zebulon."]); }
  if((A.extra||[]).includes("bug")&&BUG[A.where]){ rows.push([WHEREL[A.where],clean(BUG[A.where])]); void("Bugging: "+A.where+" (line only)"); }
  (A.also||[]).forEach(k=>{ rows.push([ALSOL[k],ALSOT[k]]); void("Also "+k); });
  if((A.extra||[]).includes("event")) rows.push(["A season coming up","Build the base before it starts."]);
  if(A.goal==="yes") rows.push(["Something coming up","Train for the day, and keep it for life."]);
  if(!rows.length){ rows.push([LABEL.unsure,P.unsure[1]]); headline=HEAD.unsure; tags=TAGS.unsure; }
  headline=(headline||"Here's where we'd start you").replace(/\.$/,"");
  tags=tags||[];
  const shown=rows.slice(0,5);

  let weeks;
  if(gentle==="longevity"||lead==="older"&&cls==="Slow Flow") weeks="Start with Slow Flow once or twice a week. It can be your home for as long as you like.";
  else if(gentle||gx) weeks="Start with Slow Flow once or twice a week. Your coach will adapt every class to you, and tell you if and when you're ready for more.";
  else if(cls==="Slow Flow"&&ft) weeks="Take one or two Slow Flows to learn the springs, then move up to All Levels.";
  else if(cls==="Slow Flow") weeks="Start with Slow Flow a couple of times a week, at your own pace.";
  else if(ft&&t==="exp") weeks="You already know the reformer. Take an All Levels class to learn the Align Method and how we coach, then move up to Intermediate and Sculpt.";
  else if(ft&&t==="lagree") weeks="You know the burn. The reformer moves differently from what you’re used to, so take an All Levels class or two to get the feel, then move up to Intermediate and Sculpt.";
  else if(ft) weeks="You're already fit, you're just new to the reformer. Take one or two All Levels classes to learn the springs, then move up to Intermediate and Sculpt.";
  else weeks="Start with All Levels a couple of times a week. Your coach will tell you when you're ready for the next class up.";
  app.innerHTML=`<div class="qz-in fade">
      <div class="r-top"><button class="qback" id="back">&larr; Back</button><button class="qback" id="again">Start over</button></div>
      <h2 class="r-head">${headline}</h2>
      <ul class="r-traits">${tags.map(x=>`<li>${x}</li>`).join("")}</ul>
      <div class="r-cls"><p class="label">Your starting point</p><h3>${cls} ${ft?`<span class="tag">Fast track</span>`:""}</h3><p class="r-what">${weeks}</p></div>
      <dl class="r-sheet">${shown.map(([l,p],i)=>`<div class="${i===0?"lead":""}"><dt>${l}</dt><dd>${p}</dd></div>`).join("")}</dl>
      <div class="r-cta"><a class="btn" href="classes.html#${cls.toLowerCase().replace(/ /g,"-")}">Learn more about ${cls}</a></div>
      <p class="r-help">Want more information? Call <a href="tel:+19194211982">(919) 421-1982</a> or email <a href="mailto:info@alignpilates.fit">info@alignpilates.fit</a>.</p>
  </div>`;
  document.getElementById("back").onclick=goBack;document.getElementById("again").onclick=startScreen;
  qzTop();
}

startScreen();
document.querySelectorAll('a[href="quiz.html"]').forEach(link=>link.addEventListener("click",event=>{
  if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey) return;
  event.preventDefault();
  const nav=link.closest(".nav");
  if(nav&&nav.classList.contains("open")) nav.querySelector(".menu-btn").click();
  const start=app.querySelector("#go");
  if(start) start.click();
  app.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"});
}));
})();

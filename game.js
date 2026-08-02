const scenes = [
  {
    title: "The Pause", video: "media/the-pause.mp4",
    narration: "The hallway is quiet, but your mind is not. Your hand tightens around the bag. No one has asked how you are.",
    prompt: "What do you do with this moment?",
    choices: [
      {title:"Push through",hint:"There is too much to do to stop now.",roll:6,delta:{energy:-2,trust:0,voice:-1},result:"The body keeps moving. The weight follows.",body:"You reach the next task sooner, but your breathing grows shallow. Your loved one notices the distance, even when neither of you names it.",reflection:"Efficiency can protect the moment while quietly borrowing from the rest of your day."},
      {title:"Check on them first",hint:"Their comfort feels more urgent than yours.",roll:11,delta:{energy:-1,trust:2,voice:0},result:"Tenderness enters the room.",body:"Your loved one softens when you meet their eyes. The connection is real—and your own need remains waiting at the edge of the scene.",reflection:"Care can be generous without requiring you to disappear."},
      {title:"Take one full breath",hint:"Pause before deciding what comes next.",roll:16,delta:{energy:1,trust:1,voice:1},result:"The room becomes large enough for both of you.",body:"Nothing outside has changed. Inside, you gain one beat of choice. Your shoulders lower, and your next action becomes intentional.",reflection:"A pause is not abandonment. It is a small return to yourself."}
    ]
  },
  {
    title:"The Look", video:"media/the-look.mp4",
    narration:"Your loved one asks, “Are we going home now?” It is the fourth time. You feel love and exhaustion arrive together.",
    prompt:"Which feeling gets to speak?",
    choices:[
      {title:"Hide the exhaustion",hint:"Smile and say everything is fine.",roll:8,delta:{energy:-2,trust:1,voice:-1},result:"The answer comforts them, but costs you.",body:"They settle for now. You carry the unspoken strain alone, making the next repeated question harder to meet gently.",reflection:"Protecting someone from every difficult feeling can leave you without a witness."},
      {title:"Answer sharply",hint:"Remind them you already explained.",roll:5,delta:{energy:0,trust:-2,voice:1},result:"The pressure escapes all at once.",body:"The hallway goes still. You get a moment of silence, followed by guilt—and they become less certain about asking for help.",reflection:"A sharp response is information: your capacity was exceeded before this moment."},
      {title:"Name both truths",hint:"“I love you. I’m tired. Let’s check together.”",roll:18,delta:{energy:0,trust:2,voice:2},result:"Honesty makes room for tenderness.",body:"You do not pretend the moment is easy. You offer reassurance without erasing yourself, and the answer becomes something you can share.",reflection:"Two feelings can be true. Naming both can deepen trust rather than threaten it."}
    ]
  },
  {
    title:"The Weight", video:"media/the-weight.mp4",
    narration:"A nurse asks whether you can manage the new routine at home. Everyone turns toward you. Your shoulders already know the answer.",
    prompt:"How do you answer the room?",
    choices:[
      {title:"Say yes immediately",hint:"You have always found a way before.",roll:7,delta:{energy:-2,trust:0,voice:-2},result:"The plan moves forward. Your limits vanish from it.",body:"The room hears confidence. It does not hear the transportation issue, the missed sleep, or the medication schedule you fear managing alone.",reflection:"Competence can accidentally teach others not to offer support."},
      {title:"Ask one practical question",hint:"Start with the part that feels least clear.",roll:14,delta:{energy:0,trust:1,voice:2},result:"The plan pauses long enough to become real.",body:"The nurse explains the evening routine and writes down a number to call. One unknown becomes manageable.",reflection:"A question is not proof that you cannot cope. It is a tool for safer care."},
      {title:"Name what you cannot carry",hint:"Ask the team to help redesign the plan.",roll:19,delta:{energy:1,trust:2,voice:3},result:"The responsibility becomes shared.",body:"The social worker joins the conversation. The discharge plan changes. Your honesty creates a safer path for both of you.",reflection:"Advocacy includes the caregiver. A plan that depends on your collapse is not a workable plan."}
    ]
  },
  {
    title:"The Quiet Walk", video:"media/the-quiet-walk.mp4",
    narration:"You begin the walk down the hall together. The day is not solved. But this next step can hold a different promise.",
    prompt:"What do you carry forward?",
    choices:[
      {title:"A private promise",hint:"“I will try harder tomorrow.”",roll:9,delta:{energy:-1,trust:0,voice:0},result:"Determination returns—along with the old burden.",body:"The promise feels strong, but it asks only you to change. The systems around you remain exactly as they were.",reflection:"Trying harder is not always the same as being better supported."},
      {title:"A shared plan",hint:"Choose one person to contact tonight.",roll:17,delta:{energy:1,trust:2,voice:2},result:"The next step has another name in it.",body:"You decide who to call and what to ask for. Support becomes a concrete action instead of a distant idea.",reflection:"Specific help is easier to receive than a general hope that someone notices."},
      {title:"A gentler standard",hint:"Good care does not require perfection.",roll:20,delta:{energy:2,trust:1,voice:2},result:"The walk becomes lighter, not easy.",body:"You release the impossible task of doing everything flawlessly. Care remains meaningful—and you remain a person inside it.",reflection:"Sustainable care makes room for repair, limits, and ordinary human imperfection."}
    ]
  }
];

const state={scene:0,stats:{energy:6,trust:6,voice:4},history:[]};
const $=id=>document.getElementById(id);
function clamp(v){return Math.max(0,Math.min(10,v))}
function renderStats(){
  const labels={energy:"Energy",trust:"Connection",voice:"Self-advocacy"};
  $("stats").innerHTML=Object.entries(state.stats).map(([k,v])=>`<div class="stat"><div class="stat-head"><span>${labels[k]}</span><strong>${v}/10</strong></div><div class="track"><div class="fill" style="width:${v*10}%"></div></div></div>`).join("");
}
function loadScene(){
  const scene=scenes[state.scene]; $("sceneNumber").textContent=`Scene ${state.scene+1} of ${scenes.length}`; $("sceneTitle").textContent=scene.title; $("chapterPill").textContent=`Chapter 5 · ${scene.title}`; $("narration").textContent=scene.narration; $("prompt").textContent=scene.prompt; $("diceValue").textContent="—";
  const video=$("sceneVideo"); video.src=scene.video; video.oncanplay=()=>{$("mediaFallback").classList.add("hidden");video.play().catch(()=>{})}; video.onerror=()=>{$("mediaFallback").classList.remove("hidden");video.classList.add("hidden")};
  $("choices").innerHTML=scene.choices.map((c,i)=>`<button class="choice" data-choice="${i}"><span class="rune">${["Ⅰ","Ⅱ","Ⅲ"][i]}</span><strong>${c.title}</strong><small>${c.hint}</small></button>`).join("");
  document.querySelectorAll(".choice").forEach(b=>b.onclick=()=>choose(Number(b.dataset.choice)));
  $("choiceArea").classList.remove("hidden"); $("consequence").classList.add("hidden"); renderStats();
}
function choose(index){
  const choice=scenes[state.scene].choices[index]; $("diceValue").textContent=choice.roll; Object.entries(choice.delta).forEach(([k,v])=>state.stats[k]=clamp(state.stats[k]+v)); state.history.push({scene:state.scene,choice:index});
  $("consequenceTitle").textContent=choice.result; $("consequenceBody").textContent=choice.body; $("reflection").textContent=choice.reflection;
  $("impactRow").innerHTML=Object.entries(choice.delta).filter(([,v])=>v!==0).map(([k,v])=>`<span class="impact ${v>0?'positive':'negative'}">${k==="voice"?"Self-advocacy":k==="trust"?"Connection":"Energy"} ${v>0?"+":""}${v}</span>`).join("");
  $("choiceArea").classList.add("hidden"); $("consequence").classList.remove("hidden"); renderStats();
}
function replay(){const last=state.history.pop();if(last){const c=scenes[last.scene].choices[last.choice];Object.entries(c.delta).forEach(([k,v])=>state.stats[k]=clamp(state.stats[k]-v))}loadScene()}
function finish(){
  $("gameScreen").classList.add("hidden"); $("endingScreen").classList.remove("hidden"); const total=Object.values(state.stats).reduce((a,b)=>a+b,0);
  $("endingTitle").textContent=total>=23?"You made room for two people.":total>=18?"You found a more sustainable step.":"You recognized the weight.";
  $("endingBody").textContent="There was no perfect path through the hallway. There was only the chance to notice what each choice asked of you—and choose with more support next time.";
  $("endingStats").innerHTML=Object.entries(state.stats).map(([k,v])=>`<span class="impact"><strong>${v}/10</strong><br>${k==="voice"?"Self-advocacy":k==="trust"?"Connection":"Energy"}</span>`).join("");
  const best=Object.entries(state.stats).sort((a,b)=>b[1]-a[1])[0][0]; const practices={energy:["The restorative pause","Rest is part of responsible care, not a reward after every task is finished."],trust:["Shared truth","Connection grows when love and difficulty are both allowed into the room."],voice:["Caregiver advocacy","Your needs belong in the care plan because you are part of the care system."]}; $("practice").textContent=practices[best][0];$("practiceBody").textContent=practices[best][1]; window.scrollTo({top:0,behavior:"smooth"});
}
$("beginButton").onclick=()=>{$("welcomeScreen").classList.add("hidden");$("gameScreen").classList.remove("hidden");loadScene()};
$("continueButton").onclick=()=>{if(state.scene<scenes.length-1){state.scene++;loadScene();window.scrollTo({top:0,behavior:"smooth"})}else finish()}; $("replayButton").onclick=replay;
$("restartButton").onclick=()=>{state.scene=0;state.stats={energy:6,trust:6,voice:4};state.history=[];$("endingScreen").classList.add("hidden");$("gameScreen").classList.remove("hidden");loadScene()};
$("summaryButton").onclick=()=>alert(state.history.map((h,i)=>`${i+1}. ${scenes[h.scene].title}: ${scenes[h.scene].choices[h.choice].title}`).join("\n"));
$("howButton").onclick=()=>$("howModal").classList.remove("hidden");$("closeModal").onclick=()=>$("howModal").classList.add("hidden");$("howModal").onclick=e=>{if(e.target===$("howModal"))$("howModal").classList.add("hidden")};
$("soundButton").onclick=e=>{const on=e.currentTarget.getAttribute("aria-pressed")!=="true";e.currentTarget.setAttribute("aria-pressed",on);e.currentTarget.textContent=on?"♪ Sound on":"♪ Ambient sound";document.querySelectorAll("video").forEach(v=>v.muted=!on)};

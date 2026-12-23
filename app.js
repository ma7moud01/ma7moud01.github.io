"use strict";
/* أنيميشن الكلام — PWA مجاني بالكامل، كل شيء في المتصفح */
const $=id=>document.getElementById(id);
const uid=()=>Math.random().toString(36).slice(2,9);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const lerp=(a,b,t)=>a+(b-a)*t;
const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;

/* ---------- بيانات ثابتة ---------- */
const DIRECTIONS={
 religious:[
  {id:"warm",name:"دافئ هادئ",desc:"ألوان ترابية دافئة وإضاءة غروب، مناسب للقصص الدينية والتوعوية",sky:["#2b1d3a","#7a3b4f","#e88a4e"],ground:"#3d2b33",hill:"#55384a",accent:"#ffd9a0"},
  {id:"night",name:"ليلي خاشع",desc:"سماء ليلية ونجوم وقمر، أجواء تأمل وخشوع",sky:["#060a1c","#12224d","#27407a"],ground:"#101a30",hill:"#1a2a4d",accent:"#cfe3ff"},
  {id:"dawn",name:"فجر منير",desc:"نور فجر ذهبي وسماء صافية، إحساس بالأمل والبداية",sky:["#1c2f5e","#5e7fb8","#f6c177"],ground:"#2c3a2e",hill:"#3d5a44",accent:"#fff3c4"}],
 story:[
  {id:"warm",name:"حكاية دافئة",desc:"ألوان قصصية دافئة كرسوم كتب الأطفال",sky:["#2b1d3a","#7a3b4f","#e88a4e"],ground:"#3d2b33",hill:"#55384a",accent:"#ffd9a0"},
  {id:"forest",name:"غابة المغامرة",desc:"خضرة وطبيعة وأجواء مغامرة",sky:["#0d2b33","#1d5c57","#7fc8a9"],ground:"#17351f",hill:"#215433",accent:"#eaffd0"},
  {id:"night",name:"ليلة الحكاية",desc:"ليل ونجوم، مناسب لقصص قبل النوم",sky:["#060a1c","#12224d","#27407a"],ground:"#101a30",hill:"#1a2a4d",accent:"#cfe3ff"}],
 edu:[
  {id:"bright",name:"شرح واضح",desc:"خلفية نظيفة فاتحة نسبيًا تركز على الفكرة",sky:["#16324f","#2e6b8a","#9fd8e8"],ground:"#274b3a",hill:"#356650",accent:"#ffffff"},
  {id:"board",name:"سبورة ليلية",desc:"أجواء سبورة وطباشير للشرح",sky:["#0c2420","#14532d","#2e7d6b"],ground:"#123528",hill:"#1c4a38",accent:"#eafff3"},
  {id:"dawn",name:"فجر منير",desc:"نور ذهبي هادئ للشرح الملهم",sky:["#1c2f5e","#5e7fb8","#f6c177"],ground:"#2c3a2e",hill:"#3d5a44",accent:"#fff3c4"}],
 ad:[
  {id:"bright",name:"إعلان مشرق",desc:"ألوان حيوية تلفت العين",sky:["#16324f","#2e6b8a","#9fd8e8"],ground:"#274b3a",hill:"#356650",accent:"#ffffff"},
  {id:"warm",name:"إعلان دافئ",desc:"دفء وثقة للمنتج أو الخدمة",sky:["#2b1d3a","#7a3b4f","#e88a4e"],ground:"#3d2b33",hill:"#55384a",accent:"#ffd9a0"},
  {id:"night",name:"إعلان ليلي فخم",desc:"ليل ونجوم وإحساس فخم",sky:["#060a1c","#12224d","#27407a"],ground:"#101a30",hill:"#1a2a4d",accent:"#cfe3ff"}]
};
const CHARACTERS=[
 {id:"young",name:"شاب",desc:"شاب بملابس عصرية، مناسب للقصص والتوعية",skin:"#e8b48c",hair:"#2b2118",style:"short",height:1,beard:false},
 {id:"hijab",name:"فتاة بحجاب",desc:"فتاة محجبة، مناسبة للمحتوى الديني والقصص",skin:"#f0c39a",hair:"#f4ead8",style:"hijab",height:.96,beard:false},
 {id:"elder",name:"رجل حكيم",desc:"رجل كبير بلحية بيضاء، للحكمة والقصص التراثية",skin:"#dfa878",hair:"#e8e8e8",style:"short",height:.94,beard:true},
 {id:"child",name:"طفل",desc:"طفل صغير، لقصص الأطفال",skin:"#f2c79b",hair:"#3a2a1a",style:"short",height:.72,beard:false},
 {id:"teacher",name:"معلّم",desc:"معلّم بنظارة، للشرح والتعليم",skin:"#e0aa7e",hair:"#1c1c22",style:"short",height:1,beard:false,glasses:true},
 {id:"woman",name:"امرأة",desc:"امرأة بشعر طويل، للقصص والإعلانات",skin:"#f0c39a",hair:"#4a2c17",style:"long",height:.97,beard:false}
];
const ACTIONS={walk:"يمشي",run:"يجري",stand:"يقف ويتكلم",sit:"يجلس",point:"يشير بيده",think:"يفكر",happy:"يفرح ويقفز",sad:"حزين",surprise:"مندهش",pray:"يدعو / يصلي",wave:"يلوّح",read:"يقرأ"};
const EMOTIONS={neutral:"عادي",happy:"سعيد",sad:"حزين",surprise:"مندهش",calm:"هادئ",serious:"جاد"};
const BGS={auto:"تلقائي حسب المعنى",day:"نهار",sunset:"غروب",night:"ليل ونجوم",forest:"غابة",city:"مدينة",sea:"بحر",desert:"صحراء",mosque:"مسجد",home:"بيت"};
const ELEMENTS={none:"بدون عنصر",sun:"شمس",moon:"قمر",star:"نجوم لامعة",heart:"قلب",book:"كتاب",tree:"شجرة",door:"باب",light:"نور / مصباح",house:"بيت",flower:"وردة",bird:"طائر",key:"مفتاح"};

/* كلمات مفتاحية عربية → حركة/عنصر/خلفية/شعور */
const KEYWORDS=[
 {w:["يمشي","مشى","مشي","بيمشي","سار","يسير","طريق","رحلة","سافر","ذهب","راح","خرج","طلع","عاد","رجع","وصل","جاي","ماشي"],action:"walk",element:"tree"},
 {w:["يجري","جرى","جري","بيجري","ركض","يركض","هرب","بسرعة","أسرع","جاري"],action:"run",element:"bird"},
 {w:["جلس","يجلس","قعد","بيقعد","استراح","ارتاح","تحت شجرة"],action:"sit",element:"tree",bg:"forest"},
 {w:["فكر","بيفكر","يفكر","تأمل","تساءل","حيرة","محتار","ماذا لو","ليه","ازاي","إزاي"],action:"think",emotion:"serious",element:"light"},
 {w:["فرح","فرحان","سعيد","مبسوط","ابتسم","ضحك","بيضحك","سرور","بهجة","انتصر","نجح","كسب"],action:"happy",emotion:"happy",element:"star"},
 {w:["حزن","حزين","زعلان","بكى","عيط","دموع","ألم","وجع","خسر","مات","فقد","وحيد","تعب"],action:"sad",emotion:"sad",element:"moon",bg:"night"},
 {w:["دهشة","مندهش","تعجب","فوجئ","مفاجأة","عجب"],action:"surprise",emotion:"surprise"},
 {w:["دعا","يدعو","بيدعي","صلى","يصلي","بيصلي","سجد","الله","ربنا","رب","قرآن","مسجد","إيمان","خشوع","عبادة","الحمد"],action:"pray",emotion:"calm",element:"light",bg:"mosque"},
 {w:["قرأ","يقرأ","كتاب","علم","تعلم","درس","شرح","معرفة"],action:"read",element:"book"},
 {w:["قال","بيقول","تحدث","تكلم","بيتكلم","كلم","أخبر","نادى","صاح","حكى","بيحكي","سأل","جاوب"],action:"point",element:"star"},
 {w:["قلب","حب","أحب","رحمة","عطف"],element:"heart",emotion:"happy"},
 {w:["شمس","نهار","صباح","أشرق"],element:"sun",bg:"day"},
 {w:["قمر","ليل","ظلام","نجوم","نام"],element:"moon",bg:"night"},
 {w:["نور","ضوء","مصباح","أضاء","هدى"],element:"light"},
 {w:["شجرة","غابة","حديقة","ورد","زهر"],element:"tree",bg:"forest"},
 {w:["باب","فتح","دخل","مفتاح"],element:"door"},
 {w:["بيت","منزل","دار","أهل","عائلة"],element:"house",bg:"home"},
 {w:["بحر","ماء","نهر","مطر","سفينة"],bg:"sea"},
 {w:["صحراء","رمال","جمل"],bg:"desert"},
 {w:["مدينة","سوق","شارع","ناس"],bg:"city"},
 {w:["طائر","عصفور","طار","حمامة"],element:"bird"},
 {w:["سلام","وداع","لوح","مرحبا","أهلا","اهلا","ازيك","إزيك","صباح","مساء"],action:"wave",emotion:"happy",element:"sun"}
];

/* ---------- الحالة ---------- */
let project={
 title:"",contentType:"religious",directionId:"warm",characterId:"young",charColor:"#2e7d6b",
 companion:false,scenes:[],approved:false
};
let audioURL=null,audioDuration=0,mediaKind=null;
let undoStack=[],redoStack=[];
function snapshot(){undoStack.push(JSON.stringify(project));if(undoStack.length>40)undoStack.shift();redoStack=[];}
function restore(json){project=JSON.parse(json);syncUIFromProject();renderScenes();drawAt(currentTime);saveLocal();}
$("undoBtn").onclick=()=>{if(!undoStack.length)return;redoStack.push(JSON.stringify(project));restore(undoStack.pop());};
$("redoBtn").onclick=()=>{if(!redoStack.length)return;undoStack.push(JSON.stringify(project));restore(redoStack.pop());};

function saveLocal(){
 try{localStorage.setItem("animPwaProject",JSON.stringify(project));
 $("saveMsg").textContent="آخر حفظ تلقائي: "+new Date().toLocaleTimeString("ar-EG");}catch(e){}
}
function loadLocal(){
 try{const s=localStorage.getItem("animPwaProject");if(s){project=Object.assign(project,JSON.parse(s));}}catch(e){}
}

/* ---------- تحليل النص ---------- */
function detectType(text){
 const t=text;
 if(/الله|قرآن|صلاة|مسجد|النبي|إيمان|دعاء|خشوع|عبادة/.test(t))return"religious";
 if(/اشتر|خصم|عرض|منتج|خدمة|سعر|اطلب/.test(t))return"ad";
 if(/شرح|درس|تعلم|مفهوم|خطوة|كيف|لماذا/.test(t))return"edu";
 return"story";
}
function splitSentences(text){
 return text.replace(/\r/g,"").split(/(?<=[.!؟?。])\s+|\n+/).map(s=>s.trim()).filter(s=>s.length>1);
}
function normAr(t){return t.replace(/[ً-ٰٟ]/g,"").replace(/[إأآ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/ؤ/g,"و").replace(/ئ/g,"ي");}
function analyzeSentence(text){
 const out={action:"stand",emotion:"neutral",bg:"auto",element:"none"};
 const nt=normAr(text);
 for(const k of KEYWORDS){
   if(k.w.some(w=>nt.includes(normAr(w)))){
     if(k.action&&out.action==="stand")out.action=k.action;
     if(k.emotion&&out.emotion==="neutral")out.emotion=k.emotion;
     if(k.bg&&out.bg==="auto")out.bg=k.bg;
     if(k.element&&out.element==="none")out.element=k.element;
   }
 }
 if(out.action==="happy")out.emotion="happy";
 if(out.action==="sad")out.emotion="sad";
 if(out.action==="surprise")out.emotion="surprise";
 if(out.action==="pray")out.emotion="calm";
 return out;
}
function buildScenes(text){
 const sents=splitSentences(text);
 if(!sents.length)return[];
 const totalWords=sents.reduce((a,s)=>a+s.split(/\s+/).length,0);
 const FALLBACK=[{action:"point",element:"star",bg:"sunset"},{action:"wave",element:"sun",bg:"day"},
  {action:"think",element:"light",bg:"night"},{action:"happy",element:"heart",bg:"forest"},
  {action:"walk",element:"tree",bg:"forest"},{action:"read",element:"book",bg:"home"}];
 return sents.map((s,i)=>{
   const words=s.split(/\s+/).length;
   let dur=audioDuration>0?audioDuration*words/Math.max(1,totalWords):clamp(words*0.55,2.2,9);
   const a=analyzeSentence(s);
   const fb=FALLBACK[i%FALLBACK.length];
   if(a.action==="stand")a.action=fb.action;
   if(a.element==="none")a.element=fb.element;
   if(a.bg==="auto")a.bg=fb.bg;
   return{id:uid(),text:s,en:"",duration:Math.round(dur*10)/10,speed:1,...a};
 });
}
function suggestCharacter(type,text){
 if(/طفل|صغير|ولد/.test(text))return"child";
 if(/حكيم|شيخ|عجوز|جد/.test(text))return"elder";
 if(type==="edu")return"teacher";
 if(type==="religious")return"hijab";
 if(/فتاة|بنت|امرأة|أم/.test(text))return"woman";
 return"young";
}

/* ---------- واجهة: تبويبات ومدخلات ---------- */
document.querySelectorAll(".tab").forEach(b=>b.onclick=()=>{
 document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("active",x===b));
 $("textTab").hidden=b.dataset.tab!=="textTab";
 $("audioTab").hidden=b.dataset.tab!=="audioTab";
});
function setAudioBlob(blob,kind){
 if(audioURL)URL.revokeObjectURL(audioURL);
 audioURL=URL.createObjectURL(blob);mediaKind=kind;
 const a=$("audioEl");a.src=audioURL;a.hidden=false;
 a.onloadedmetadata=()=>{audioDuration=a.duration||0;$("recStatus").textContent="مدة الصوت: "+audioDuration.toFixed(1)+" ثانية ✔ — دلوقتي اكتب نص الكلام تحت، أو دوس تحليل على طول وهيتعمل مشاهد متحركة افتراضية مع الصوت.";};
}
$("mediaFile").onchange=e=>{const f=e.target.files[0];if(f)setAudioBlob(f,f.type.startsWith("video")?"video":"audio");};
let recorder=null,recChunks=[];
$("recBtn").onclick=async()=>{
 try{
  const stream=await navigator.mediaDevices.getUserMedia({audio:true});
  recorder=new MediaRecorder(stream);recChunks=[];
  recorder.ondataavailable=e=>recChunks.push(e.data);
  recorder.onstop=()=>{stream.getTracks().forEach(t=>t.stop());
    setAudioBlob(new Blob(recChunks,{type:recorder.mimeType||"audio/webm"}),"audio");
    $("recStatus").textContent="تم التسجيل ✔";};
  recorder.start();$("recBtn").disabled=true;$("stopRecBtn").disabled=false;
  $("recStatus").textContent="جاري التسجيل…";
 }catch(err){$("recStatus").textContent="تعذر فتح الميكروفون: "+err.message;}
};
$("stopRecBtn").onclick=()=>{if(recorder&&recorder.state!=="inactive")recorder.stop();
 $("recBtn").disabled=false;$("stopRecBtn").disabled=true;};

/* تفريغ صوتي مباشر إن توفر */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
if(!SR)$("sttHint").textContent="غير مدعوم في هذا المتصفح — اكتب النص يدويًا.";
$("sttBtn").onclick=()=>{
 if(!SR){alert("التفريغ الصوتي غير مدعوم في هذا المتصفح. اكتب النص يدويًا في الخانة.");return;}
 const r=new SR();r.lang="ar-EG";r.interimResults=false;r.continuous=true;
 r.onresult=e=>{let t="";for(const res of e.results)if(res.isFinal)t+=res[0].transcript+" ";
   if(t)$("audioText").value=($("audioText").value+" "+t).trim();};
 r.onerror=e=>{$("sttHint").textContent="خطأ التفريغ: "+e.error+" — يمكنك الكتابة يدويًا.";};
 r.onend=()=>{$("sttHint").textContent="انتهى الاستماع. راجع النص وعدّله.";};
 r.start();$("sttHint").textContent="استمع الآن… تكلم بالعربية، واضغط مرة أخرى للإيقاف عند الانتهاء من المتصفح.";
};

/* ---------- التحليل والاقتراحات ---------- */
function buildAudioOnlyScenes(){
 const total=audioDuration>0?audioDuration:12;
 const n=clamp(Math.ceil(total/4),2,30),dur=Math.round(total/n*10)/10;
 const acts=[["walk","tree","forest"],["point","star","sunset"],["pray","light","mosque"],["happy","heart","day"],["think","light","night"],["wave","sun","day"]];
 return Array.from({length:n},(_,i)=>({id:uid(),
  text:"اكتب نص الكلام في المشهد ده عشان يظهر ويتجسد ("+(i+1)+")",
  en:"",duration:dur,speed:1,action:acts[i%acts.length][0],element:acts[i%acts.length][1],
  bg:acts[i%acts.length][2],emotion:"neutral"}));
}
function currentInputText(){
 return $("audioTab").hidden?$("inputText").value.trim():$("audioText").value.trim();
}
$("analyzeBtn").onclick=()=>{
 const text=currentInputText();
 if(!text&&!audioURL){$("analyzeMsg").textContent="⚠️ اكتب النص أولًا، أو ارفع صوتًا، عشان أقدر أقسمه مشاهد متحركة.";return;}
 snapshot();
 let type=$("contentType").value;
 if(type==="auto")type=detectType(text||"قصة");
 project.title=$("title").value.trim();
 project.contentType=type;
 project.scenes=text?buildScenes(text):buildAudioOnlyScenes();
 project.directionId=DIRECTIONS[type][0].id;
 project.characterId=suggestCharacter(type,text);
 project.approved=false;
 renderChoices();
 $("step2").hidden=false;
 $("analyzeMsg").textContent=text
  ?"✅ اتقسم النص إلى "+project.scenes.length+" مشهد، وكل جملة هتظهر كابشن وتتجسد حركة وعنصر. اختر الاتجاه والشخصية ووافق."
  :"⚠️ رفعت صوتًا من غير نص: عملتلك "+project.scenes.length+" مشهد متحرك افتراضي مع الصوت، لكن الكلام نفسه مش هيظهر مكتوبًا إلا لو كتبت نصه في خانة «نص الكلام» أو عدّلت نص كل مشهد في الستوري بورد. المتصفح لا يفرّغ ملف صوت مرفوع تلقائيًا.";
 $("step2").scrollIntoView({behavior:"smooth"});
 saveLocal();
};
function renderChoices(){
 const dirs=DIRECTIONS[project.contentType]||DIRECTIONS.story;
 $("directions").innerHTML=dirs.map(d=>
  `<div class="choice ${d.id===project.directionId?"selected":""}" data-dir="${d.id}">
   <div class="swatch" style="background:linear-gradient(180deg,${d.sky[0]},${d.sky[1]},${d.sky[2]})"></div>
   <b>${d.name}</b><span>${d.desc}</span></div>`).join("");
 document.querySelectorAll("[data-dir]").forEach(el=>el.onclick=()=>{
   project.directionId=el.dataset.dir;renderChoices();drawAt(currentTime);saveLocal();});
 $("characters").innerHTML=CHARACTERS.map(c=>
  `<div class="choice ${c.id===project.characterId?"selected":""}" data-char="${c.id}">
   <b>${c.name}</b><span>${c.desc}</span></div>`).join("");
 document.querySelectorAll("[data-char]").forEach(el=>el.onclick=()=>{
   project.characterId=el.dataset.char;renderChoices();drawAt(currentTime);saveLocal();});
}
$("charColor").oninput=e=>{project.charColor=e.target.value;drawAt(currentTime);saveLocal();};
$("companion").onchange=e=>{project.companion=e.target.checked;drawAt(currentTime);saveLocal();};
$("quickPlayBtn").onclick=()=>{
 $("analyzeBtn").click();
 if(!project.scenes.length)return;
 project.approved=true;
 $("step3").hidden=false;$("step4").hidden=false;
 renderScenes();drawAt(0);
 $("step4").scrollIntoView({behavior:"smooth"});
 saveLocal();playFrom(0);
};
$("approveBtn").onclick=()=>{
 project.approved=true;
 $("step3").hidden=false;$("step4").hidden=false;
 renderScenes();drawAt(0);
 $("step4").scrollIntoView({behavior:"smooth"});
 saveLocal();
 playFrom(0);
};

/* ---------- الستوري بورد ---------- */
function optionsHTML(map,val){return Object.entries(map).map(([k,v])=>`<option value="${k}" ${k===val?"selected":""}>${v}</option>`).join("");}
function totalDuration(){return project.scenes.reduce((a,s)=>a+s.duration/s.speed,0);}
function renderScenes(){
 const box=$("scenes");
 box.innerHTML=project.scenes.map((s,i)=>`
 <div class="scene" data-i="${i}">
  <div class="scene-head"><b>مشهد ${i+1}</b>
   <span>
    <button data-act="up">⬆</button><button data-act="down">⬇</button>
    <button data-act="dup">نسخ</button><button data-act="del">حذف</button>
    <button data-act="preview">▶ معاينة المشهد</button>
   </span></div>
  <label>النص <textarea data-f="text" rows="2">${escapeHTML(s.text)}</textarea></label>
  <label>الترجمة الإنجليزية (اختيارية) <input type="text" data-f="en" value="${escapeHTML(s.en||"")}" dir="ltr"></label>
  <div class="grid2">
   <label>الحركة <select data-f="action">${optionsHTML(ACTIONS,s.action)}</select></label>
   <label>التعبير <select data-f="emotion">${optionsHTML(EMOTIONS,s.emotion)}</select></label>
   <label>الخلفية <select data-f="bg">${optionsHTML(BGS,s.bg)}</select></label>
   <label>عنصر يتحرك مع المعنى <select data-f="element">${optionsHTML(ELEMENTS,s.element)}</select></label>
   <label>المدة (ثوانٍ) <input type="number" data-f="duration" min="0.8" step="0.2" value="${s.duration}"></label>
   <label>سرعة الحركة <input type="number" data-f="speed" min="0.4" max="2.5" step="0.1" value="${s.speed}"></label>
  </div>
 </div>`).join("");
 box.querySelectorAll(".scene").forEach(el=>{
  const i=+el.dataset.i;
  el.querySelectorAll("[data-f]").forEach(inp=>{
   inp.onchange=()=>{snapshot();const f=inp.dataset.f;
     project.scenes[i][f]=(f==="duration"||f==="speed")?parseFloat(inp.value)||1:inp.value;
     updateTotal();drawAt(sceneStart(i));saveLocal();};
  });
  el.querySelectorAll("[data-act]").forEach(btn=>btn.onclick=()=>{
   const act=btn.dataset.act;snapshot();
   if(act==="del")project.scenes.splice(i,1);
   if(act==="dup")project.scenes.splice(i+1,0,{...project.scenes[i],id:uid()});
   if(act==="up"&&i>0)[project.scenes[i-1],project.scenes[i]]=[project.scenes[i],project.scenes[i-1]];
   if(act==="down"&&i<project.scenes.length-1)[project.scenes[i+1],project.scenes[i]]=[project.scenes[i],project.scenes[i+1]];
   renderScenes();saveLocal();
   if(act==="preview")playFrom(sceneStart(i));
  });
 });
 updateTotal();
}
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function updateTotal(){$("totalDur").textContent="المدة الكلية: "+totalDuration().toFixed(1)+" ثانية — "+project.scenes.length+" مشهد";}
$("addSceneBtn").onclick=()=>{snapshot();
 project.scenes.push({id:uid(),text:"مشهد جديد",en:"",duration:3,speed:1,action:"stand",emotion:"neutral",bg:"auto",element:"none"});
 renderScenes();saveLocal();};
function sceneStart(idx){let t=0;for(let i=0;i<idx;i++)t+=project.scenes[i].duration/project.scenes[i].speed;return t;}
function sceneAt(time){
 let t=0;
 for(let i=0;i<project.scenes.length;i++){
  const d=project.scenes[i].duration/project.scenes[i].speed;
  if(time<t+d||i===project.scenes.length-1)
   return{scene:project.scenes[i],index:i,local:clamp((time-t)/d,0,1),start:t,dur:d};
  t+=d;
 }
 return null;
}

/* ---------- رسم الأنيميشن ---------- */
const canvas=$("stage"),ctx=canvas.getContext("2d");
let currentTime=0,mouthAmp=0;
function direction(){
 const dirs=DIRECTIONS[project.contentType]||DIRECTIONS.story;
 return dirs.find(d=>d.id===project.directionId)||dirs[0];
}
function bgPalette(scene){
 const d=direction();
 const map={
  day:{sky:["#7ec8e8","#bfe8f7","#eaf9ff"],ground:"#4a7c4f",hill:"#639a68"},
  sunset:{sky:["#2b1d3a","#7a3b4f","#e88a4e"],ground:"#3d2b33",hill:"#55384a"},
  night:{sky:["#060a1c","#12224d","#27407a"],ground:"#101a30",hill:"#1a2a4d"},
  forest:{sky:["#0d2b33","#1d5c57","#7fc8a9"],ground:"#17351f",hill:"#215433"},
  city:{sky:["#1b2a4a","#3a5a8a","#8ab4d8"],ground:"#2c3444",hill:"#3d4a63"},
  sea:{sky:["#0f3a5c","#1d6b8a","#9fd8e8"],ground:"#c2a878",hill:"#1d7a9a"},
  desert:{sky:["#5e3a1c","#c88a4e","#f6d8a0"],ground:"#d8b078",hill:"#c49a5e"},
  mosque:{sky:["#1c2f5e","#5e7fb8","#f6c177"],ground:"#2c3a2e",hill:"#3d5a44"},
  home:{sky:["#3a2c4a","#7a5a6b","#d8a878"],ground:"#4a3628",hill:"#5e4633"}
 };
 if(scene&&scene.bg&&scene.bg!=="auto"&&map[scene.bg])return{...map[scene.bg],accent:d.accent};
 return d;
}
function seededRand(seed){let x=seed;return()=>{x=(x*9301+49297)%233280;return x/233280;};}
function drawBackground(W,H,scene,time,light){
 const pal=bgPalette(scene);
 const g=ctx.createLinearGradient(0,0,0,H);
 g.addColorStop(0,pal.sky[0]);g.addColorStop(.55,pal.sky[1]);g.addColorStop(1,pal.sky[2]);
 ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 const night=scene&&(scene.bg==="night"||project.directionId==="night");
 if(night||pal.sky[0]==="#060a1c"){
  const rnd=seededRand(42);
  ctx.fillStyle="#fff";
  for(let i=0;i<(light?40:90);i++){
   const x=rnd()*W,y=rnd()*H*.55,r=rnd()*1.8+.4;
   ctx.globalAlpha=.4+.6*Math.abs(Math.sin(time*1.5+i));
   ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();
  }
  ctx.globalAlpha=1;
 }
 /* طبقات بارالاكس تتحرك ببطء مع الوقت/المشي */
 const par=(time*14)%W;
 ctx.fillStyle=pal.hill;
 for(let layer=0;layer<2;layer++){
  const baseY=H*(.62+layer*.09),amp=H*(.05-layer*.015),off=par*(layer?1.6:.7);
  ctx.beginPath();ctx.moveTo(0,H);
  for(let x=0;x<=W;x+=18){
   const y=baseY+Math.sin((x+off)*.008+layer*2)*amp+Math.sin((x+off)*.02)*amp*.4;
   ctx.lineTo(x,y);
  }
  ctx.lineTo(W,H);ctx.closePath();
  ctx.globalAlpha=layer?0.95:0.65;ctx.fill();ctx.globalAlpha=1;
 }
 /* أشجار/مبانٍ حسب الخلفية */
 const bg=scene?scene.bg:"auto";
 const rnd=seededRand(7);
 for(let i=0;i<7;i++){
  const x=((rnd()*W - par*1.2)%W+W)%W, gy=H*.80+rnd()*H*.04, s=H*(.05+rnd()*.05);
  if(bg==="city"){
   ctx.fillStyle="#232f47";ctx.fillRect(x,gy-s*1.8,s*.8,s*1.8);
   ctx.fillStyle="#ffd98a";
   for(let wy=0;wy<4;wy++)for(let wx=0;wx<2;wx++)
     if((i+wy+wx)%2===0)ctx.fillRect(x+s*.12+wx*s*.34,gy-s*1.6+wy*s*.4,s*.16,s*.2);
  }else if(bg==="sea"){
   ctx.strokeStyle="rgba(255,255,255,.55)";ctx.lineWidth=2;
   ctx.beginPath();
   for(let x2=0;x2<W;x2+=16)ctx.lineTo(x2,H*.80+Math.sin(x2*.03+time*2.4)*5);
   ctx.stroke();break;
  }else{
   ctx.fillStyle="#3a2a1a";ctx.fillRect(x-3,gy-s*.6,6,s*.6);
   ctx.fillStyle="#2e6b3e";
   ctx.beginPath();ctx.arc(x,gy-s*.85,s*.42,0,7);ctx.arc(x-s*.3,gy-s*.6,s*.3,0,7);ctx.arc(x+s*.3,gy-s*.6,s*.3,0,7);ctx.fill();
  }
 }
 if(bg==="mosque")drawMosque(W,H);
 if(bg==="home"||(scene&&scene.element==="house"))drawHouse(W*.78,H*.80,H*.16);
 ctx.fillStyle=pal.ground;ctx.fillRect(0,H*.84,W,H*.16);
 ctx.fillStyle="rgba(255,255,255,.08)";ctx.fillRect(0,H*.84,W,3);
}
function drawMosque(W,H){
 const x=W*.5,y=H*.84,s=H*.30;
 ctx.fillStyle="#1e2c4d";
 ctx.fillRect(x-s*.55,y-s*.55,s*1.1,s*.55);
 ctx.beginPath();ctx.arc(x,y-s*.55,s*.42,Math.PI,0);ctx.fill();
 ctx.fillRect(x-3,y-s*1.18,6,s*.25);
 ctx.beginPath();ctx.arc(x,y-s*1.22,s*.07,0,7);ctx.fill();
 for(const dx of[-s*.78,s*.78]){
  ctx.fillRect(x+dx-7,y-s*1.05,14,s*1.05);
  ctx.beginPath();ctx.moveTo(x+dx-12,y-s*1.05);ctx.lineTo(x+dx,y-s*1.32);ctx.lineTo(x+dx+12,y-s*1.05);ctx.fill();
 }
 ctx.fillStyle="#ffd98a";
 for(let i=-2;i<=2;i++){ctx.beginPath();ctx.arc(x+i*s*.2,y-s*.28,s*.045,0,7);ctx.fill();}
}
function drawHouse(x,y,s){
 ctx.fillStyle="#7a5a44";ctx.fillRect(x-s*.5,y-s*.7,s,s*.7);
 ctx.fillStyle="#a33f2e";ctx.beginPath();ctx.moveTo(x-s*.62,y-s*.7);ctx.lineTo(x,y-s*1.15);ctx.lineTo(x+s*.62,y-s*.7);ctx.fill();
 ctx.fillStyle="#3a2a1a";ctx.fillRect(x-s*.13,y-s*.45,s*.26,s*.45);
 ctx.fillStyle="#ffd98a";ctx.fillRect(x-s*.38,y-s*.55,s*.2,s*.2);ctx.fillRect(x+s*.18,y-s*.55,s*.2,s*.2);
}
function drawElement(W,H,scene,time,local){
 const el=scene.element;if(!el||el==="none")return;
 const pop=ease(clamp(local*3,0,1));
 ctx.save();ctx.globalAlpha=pop;
 const bob=Math.sin(time*2)*H*.008;
 if(el==="sun"){
  const x=W*.82,y=H*.16+Math.sin(time*.7)*6,r=H*.055*pop;
  const g=ctx.createRadialGradient(x,y,4,x,y,r*2.6);
  g.addColorStop(0,"rgba(255,230,150,.95)");g.addColorStop(1,"rgba(255,200,80,0)");
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r*2.6,0,7);ctx.fill();
  ctx.fillStyle="#ffd94e";ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();
 }else if(el==="moon"){
  const x=W*.82,y=H*.15,r=H*.045*pop;
  ctx.fillStyle="#f6efce";ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();
  ctx.fillStyle=bgPalette(scene).sky[0];ctx.beginPath();ctx.arc(x+r*.45,y-r*.25,r*.85,0,7);ctx.fill();
 }else if(el==="heart"){
  const x=W*.5,y=H*.30+bob,s=H*.05*pop*(1+.08*Math.sin(time*5));
  ctx.fillStyle="#e84a6b";ctx.beginPath();
  ctx.moveTo(x,y+s*.9);
  ctx.bezierCurveTo(x-s*1.6,y,x-s*.7,y-s*1.1,x,y-s*.35);
  ctx.bezierCurveTo(x+s*.7,y-s*1.1,x+s*1.6,y,x,y+s*.9);ctx.fill();
 }else if(el==="book"){
  const x=W*.5,y=H*.68+bob,w=W*.20*pop,h=w*.62,flap=Math.sin(time*3)*.12;
  ctx.fillStyle="#f7efdc";
  ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x-w/2,y-h*.25-flap*h,x-w/2,y-h);ctx.lineTo(x-w/2,y);ctx.quadraticCurveTo(x,y+h*.18,x,y);ctx.fill();
  ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+w/2,y-h*.25+flap*h,x+w/2,y-h);ctx.lineTo(x+w/2,y);ctx.quadraticCurveTo(x,y+h*.18,x,y);ctx.fill();
  ctx.strokeStyle="#b09a72";ctx.lineWidth=2;ctx.strokeRect(x-w/2,y-h,w,h);
 }else if(el==="tree"||el==="flower"){
  const x=W*.80,y=H*.84,s=H*.20*pop;
  ctx.fillStyle="#3a2a1a";ctx.fillRect(x-5,y-s*.55,10,s*.55);
  ctx.fillStyle="#2e7d4f";
  for(let i=0;i<5;i++){const a=time*.8+i*1.26;
   ctx.beginPath();ctx.arc(x+Math.cos(a)*s*.22,y-s*.75+Math.sin(a)*s*.10,s*.30,0,7);ctx.fill();}
  if(el==="flower"){ctx.fillStyle="#ff8fb3";
   for(let i=0;i<8;i++){const a=i*.78+time*.5;
    ctx.beginPath();ctx.arc(x+Math.cos(a)*s*.34,y-s*.75+Math.sin(a)*s*.2,6,0,7);ctx.fill();}}
 }else if(el==="door"){
  const x=W*.78,y=H*.84,w=W*.16*pop,h=H*.30*pop,open=ease(clamp(local*1.6,0,1));
  ctx.fillStyle="#5e4633";ctx.fillRect(x-w/2,y-h,w,h);
  ctx.fillStyle="#ffe9a8";ctx.fillRect(x-w/2+4,y-h+4,w-8,h-4);
  ctx.fillStyle="#7a4a2e";
  ctx.save();ctx.translate(x-w/2,y-h);ctx.transform(1,0,-open*.55,1,0,0);
  ctx.fillRect(0,0,w*(1-open*.55),h);ctx.restore();
 }else if(el==="light"){
  const x=W*.5,y=H*.24+bob,r=H*.05*pop;
  const g=ctx.createRadialGradient(x,y,4,x,y,r*4);
  g.addColorStop(0,"rgba(255,240,190,.95)");g.addColorStop(1,"rgba(255,220,120,0)");
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r*4,0,7);ctx.fill();
  ctx.fillStyle="#fff3c4";ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();
  for(let i=0;i<8;i++){const a=i*Math.PI/4+time*.6;
   ctx.strokeStyle="rgba(255,230,150,.8)";ctx.lineWidth=3;
   ctx.beginPath();ctx.moveTo(x+Math.cos(a)*r*1.3,y+Math.sin(a)*r*1.3);
   ctx.lineTo(x+Math.cos(a)*r*1.9,y+Math.sin(a)*r*1.9);ctx.stroke();}
 }else if(el==="star"){
  for(let i=0;i<14;i++){
   const rnd=seededRand(i*13+5);
   const x=rnd()*W,y=rnd()*H*.5+Math.sin(time*2+i)*8,s=(6+rnd()*10)*pop*(0.7+0.3*Math.sin(time*4+i));
   drawStar(x,y,s,"#ffe27a");
  }
 }else if(el==="bird"){
  const x=((time*.07)%1.2-.1)*W,y=H*.22+Math.sin(time*3)*H*.02,s=H*.035*pop,flap=Math.sin(time*14)*.7;
  ctx.strokeStyle="#223";ctx.lineWidth=4;ctx.lineCap="round";
  ctx.beginPath();ctx.moveTo(x-s,y+flap*s*.5);ctx.quadraticCurveTo(x,y-s*.5,x,y);
  ctx.quadraticCurveTo(x,y-s*.5,x+s,y+flap*s*.5);ctx.stroke();
 }else if(el==="key"){
  const x=W*.5,y=H*.32+bob,s=H*.045*pop;
  ctx.strokeStyle="#ffd94e";ctx.lineWidth=7;
  ctx.beginPath();ctx.arc(x-s,y,s*.6,0,7);ctx.stroke();
  ctx.beginPath();ctx.moveTo(x-s*.4,y);ctx.lineTo(x+s*1.2,y);
  ctx.moveTo(x+s*.8,y);ctx.lineTo(x+s*.8,y+s*.5);
  ctx.moveTo(x+s*1.2,y);ctx.lineTo(x+s*1.2,y+s*.65);ctx.stroke();
 }else if(el==="house"){
  /* البيت يُرسم في الخلفية */
 }
 ctx.restore();
}
function drawStar(x,y,s,color){
 ctx.fillStyle=color;ctx.beginPath();
 for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?s*.45:s;
  ctx[i?"lineTo":"moveTo"](x+Math.cos(a)*r,y+Math.sin(a)*r);}
 ctx.closePath();ctx.fill();
}

/* شخصية بأجزاء جسم منفصلة: رأس، جذع، ذراعان بمفصل كوع، ساقان بمفصل ركبة */
function drawCharacter(W,H,scene,time,local,charDef,color,opts){
 opts=opts||{};
 const scale=H*0.34*charDef.height*(opts.scale||1);
 const groundY=H*.84;
 let cx=W*(opts.x!=null?opts.x:.5);
 const act=scene?scene.action:"stand";
 const emo=scene?scene.emotion:"neutral";
 const sp=scene?scene.speed:1;
 const t=time*sp;
 /* حركة أفقية حقيقية للمشي/الجري داخل المشهد */
 let bob=0,lean=0,hipDrop=0;
 if(act==="walk")cx=lerp(W*.24,W*.72,ease(local));
 if(act==="run")cx=lerp(W*.16,W*.80,ease(local));
 if(opts.flip)cx=W-cx;
 const facing=(act==="walk"||act==="run")?1:(opts.flip?-1:1);
 const legSwing=(act==="walk")?Math.sin(t*7)*.62:(act==="run")?Math.sin(t*11)*.95:0;
 const armSwing=(act==="walk")?Math.sin(t*7)*.55:(act==="run")?Math.sin(t*11)*.9:Math.sin(t*1.8)*.08;
 if(act==="walk")bob=Math.abs(Math.sin(t*7))*scale*.035;
 if(act==="run"){bob=Math.abs(Math.sin(t*11))*scale*.06;lean=.22;}
 if(act==="happy")bob=Math.abs(Math.sin(t*6))*scale*.14;
 if(act==="sad"){lean=.16;hipDrop=scale*.03;}
 if(act==="sit")hipDrop=scale*.30;
 if(act==="surprise")bob=Math.sin(clamp(local*4,0,1)*Math.PI)*scale*.05;

 const hipY=groundY-scale*.46+hipDrop-bob;
 const shoulderY=hipY-scale*.34;
 const headR=scale*.145;
 const headX=cx+lean*scale*.25*facing;
 const headY=shoulderY-headR*1.15+(act==="sad"?scale*.05:0);
 /* ظل */
 ctx.fillStyle="rgba(0,0,0,.30)";
 ctx.beginPath();ctx.ellipse(cx,groundY+6,scale*.24*(1-bob/(scale*.5)),scale*.035,0,0,7);ctx.fill();

 const limb=(x1,y1,x2,y2,w,col)=>{ctx.strokeStyle=col;ctx.lineWidth=w;ctx.lineCap="round";
  ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();};
 const pants="#33415e",shoe="#1c1c22";
 /* الساقان */
 for(const side of[-1,1]){
  const phase=side>0?0:Math.PI;
  let kneeX,kneeY,footX,footY;
  if(act==="sit"){
   kneeX=cx+side*scale*.10+facing*scale*.20;kneeY=hipY+scale*.02;
   footX=kneeX;footY=groundY;
  }else if(act==="pray"){
   kneeX=cx+side*scale*.13;kneeY=groundY-scale*.02;
   footX=cx+side*scale*.16;footY=groundY;
  }else{
   const sw=Math.sin(t*(act==="run"?11:7)+phase)*((act==="walk")?.62:(act==="run")?.95:.05);
   const lift=Math.max(0,Math.sin(t*(act==="run"?11:7)+phase+1.2))*((act==="walk"||act==="run")?scale*.09:0);
   footX=cx+Math.sin(sw)*scale*.30*facing;
   footY=groundY-lift;
   kneeX=(cx+footX)/2+facing*scale*.07;
   kneeY=(hipY+footY)/2;
  }
  limb(cx+side*scale*.06,hipY,kneeX,kneeY,scale*.085,pants);
  limb(kneeX,kneeY,footX,footY,scale*.07,pants);
  ctx.fillStyle=shoe;ctx.beginPath();
  ctx.ellipse(footX+facing*scale*.05,footY-2,scale*.075,scale*.032,0,0,7);ctx.fill();
 }
 if(act==="sit"){ /* كرسي/صخرة */
  ctx.fillStyle="#6b5138";ctx.fillRect(cx-scale*.20,hipY+scale*.06,scale*.44,scale*.07);
  ctx.fillRect(cx-scale*.16,hipY+scale*.13,scale*.07,groundY-hipY-scale*.13);
  ctx.fillRect(cx+scale*.10,hipY+scale*.13,scale*.07,groundY-hipY-scale*.13);
 }
 /* الجذع */
 ctx.fillStyle=color;
 ctx.beginPath();
 const tw=scale*.19;
 ctx.moveTo(cx-tw,hipY+scale*.04);
 ctx.quadraticCurveTo(cx-tw*1.05,shoulderY,cx-tw*.8+lean*scale*.2*facing,shoulderY-scale*.02);
 ctx.lineTo(cx+tw*.8+lean*scale*.2*facing,shoulderY-scale*.02);
 ctx.quadraticCurveTo(cx+tw*1.05,shoulderY,cx+tw,hipY+scale*.04);
 ctx.closePath();ctx.fill();
 ctx.fillStyle="rgba(255,255,255,.16)";ctx.fillRect(cx-tw*.8,shoulderY+scale*.10,tw*1.6,scale*.035);

 /* الذراعان بمفصل كوع */
 for(const side of[-1,1]){
  const sx=cx+side*tw*.92+lean*scale*.2*facing,sy=shoulderY+scale*.03;
  let ex,ey,hx,hy;
  const phase=side>0?Math.PI:0;
  if(act==="point"&&side===facing){
   ex=sx+facing*scale*.20;ey=sy+scale*.05+Math.sin(t*3)*scale*.02;
   hx=ex+facing*scale*.20;hy=ey-scale*.03;
  }else if(act==="pray"){
   ex=sx+side*scale*.10;ey=sy+scale*.20;
   hx=cx+side*scale*.035;hy=shoulderY+scale*.13+Math.sin(t*1.6)*scale*.012;
  }else if(act==="think"&&side===facing){
   ex=sx+facing*scale*.16;ey=sy+scale*.20;
   hx=headX+facing*headR*.75;hy=headY+headR*.55;
  }else if(act==="read"){
   ex=sx+side*scale*.17;ey=sy+scale*.19;
   hx=cx+side*scale*.15;hy=shoulderY+scale*.30;
  }else if(act==="happy"||act==="surprise"){
   const up=Math.sin(t*6+phase)*scale*.05;
   ex=sx+side*scale*.22;ey=sy-scale*.16+up;
   hx=ex+side*scale*.10;hy=ey-scale*.20+up;
  }else if(act==="wave"&&side===facing){
   ex=sx+facing*scale*.20;ey=sy-scale*.14;
   hx=ex+Math.sin(t*9)*scale*.09;hy=ey-scale*.22;
  }else if(act==="sad"){
   ex=sx+side*scale*.13;ey=sy+scale*.24;
   hx=ex+side*scale*.03;hy=ey+scale*.22;
  }else{
   const sw=Math.sin(t*(act==="run"?11:7)+phase)*((act==="walk")?.55:(act==="run")?.9:.10);
   ex=sx+Math.sin(sw)*scale*.17*facing+side*scale*.05;ey=sy+scale*.21;
   hx=ex+Math.sin(sw)*scale*.15*facing;hy=ey+scale*.19;
  }
  limb(sx,sy,ex,ey,scale*.075,color);
  limb(ex,ey,hx,hy,scale*.06,charDef.skin);
  ctx.fillStyle=charDef.skin;ctx.beginPath();ctx.arc(hx,hy,scale*.045,0,7);ctx.fill();
 }
 if(act==="read"){ /* كتاب في اليدين */
  const bx=cx,by=shoulderY+scale*.34,w=scale*.34,h=scale*.24,fl=Math.sin(t*2.5)*.05;
  ctx.fillStyle="#8a4a2e";ctx.fillRect(bx-w/2-4,by-h/2-4,w+8,h+8);
  ctx.fillStyle="#f7efdc";
  ctx.beginPath();ctx.moveTo(bx,by-h/2);ctx.lineTo(bx-w/2,by-h/2-fl*scale);ctx.lineTo(bx-w/2,by+h/2);ctx.lineTo(bx,by+h/2);ctx.fill();
  ctx.beginPath();ctx.moveTo(bx,by-h/2);ctx.lineTo(bx+w/2,by-h/2+fl*scale);ctx.lineTo(bx+w/2,by+h/2);ctx.lineTo(bx,by+h/2);ctx.fill();
 }
 /* الرأس والوجه */
 if(charDef.style==="long"){
  ctx.fillStyle=charDef.hair;
  ctx.beginPath();ctx.ellipse(headX,headY+headR*.7,headR*1.12,headR*1.75,0,0,7);ctx.fill();
 }
 ctx.fillStyle=charDef.skin;
 ctx.beginPath();ctx.arc(headX,headY,headR,0,7);ctx.fill();
 if(charDef.style==="hijab"){
  ctx.fillStyle=charDef.hair;
  ctx.beginPath();ctx.arc(headX,headY-headR*.12,headR*1.18,Math.PI*.95,Math.PI*2.05);ctx.fill();
  ctx.beginPath();ctx.ellipse(headX,headY+headR*.85,headR*1.15,headR*.95,0,0,Math.PI);ctx.fill();
  ctx.fillStyle=charDef.skin;
  ctx.beginPath();ctx.ellipse(headX,headY+headR*.08,headR*.78,headR*.88,0,0,7);ctx.fill();
 }else{
  ctx.fillStyle=charDef.hair;
  ctx.beginPath();ctx.arc(headX,headY-headR*.28,headR*.98,Math.PI,0);ctx.fill();
  ctx.fillRect(headX-headR*.98,headY-headR*.34,headR*1.96,headR*.22);
 }
 if(charDef.beard){
  ctx.fillStyle=charDef.hair;
  ctx.beginPath();ctx.ellipse(headX,headY+headR*.72,headR*.72,headR*.78,0,0,Math.PI);ctx.fill();
 }
 const blink=(time%3.4)<0.12;
 const eyeY=headY+headR*.02,eyeDX=headR*.36;
 ctx.fillStyle="#1c1c22";
 for(const side of[-1,1]){
  if(blink||emo==="calm"){
   ctx.strokeStyle="#1c1c22";ctx.lineWidth=Math.max(2,headR*.07);
   ctx.beginPath();ctx.moveTo(headX+side*eyeDX-headR*.14,eyeY);
   ctx.lineTo(headX+side*eyeDX+headR*.14,eyeY);ctx.stroke();
  }else{
   const r=emo==="surprise"?headR*.15:headR*.105;
   ctx.beginPath();ctx.arc(headX+side*eyeDX,eyeY,r,0,7);ctx.fill();
   ctx.fillStyle="#fff";ctx.beginPath();ctx.arc(headX+side*eyeDX+r*.35,eyeY-r*.35,r*.35,0,7);ctx.fill();
   ctx.fillStyle="#1c1c22";
  }
  /* حواجب حسب الشعور */
  ctx.strokeStyle="#2b2118";ctx.lineWidth=Math.max(2,headR*.08);ctx.lineCap="round";
  const by=eyeY-headR*.34+(emo==="surprise"?-headR*.14:0);
  const tilt=emo==="sad"?side*headR*.14:(emo==="serious"?-side*headR*.10:0);
  ctx.beginPath();ctx.moveTo(headX+side*eyeDX-headR*.17,by+tilt);
  ctx.lineTo(headX+side*eyeDX+headR*.17,by-tilt);ctx.stroke();
 }
 if(charDef.glasses){
  ctx.strokeStyle="#222";ctx.lineWidth=3;
  for(const side of[-1,1]){ctx.beginPath();ctx.arc(headX+side*eyeDX,eyeY,headR*.27,0,7);ctx.stroke();}
  ctx.beginPath();ctx.moveTo(headX-eyeDX+headR*.27,eyeY);ctx.lineTo(headX+eyeDX-headR*.27,eyeY);ctx.stroke();
 }
 /* فم يتحرك مع الكلام */
 const talking=mouthAmp>0.03;
 const mouthY=headY+headR*.52;
 if(talking){
  const open=clamp(mouthAmp,0,1)*headR*.34+headR*.05;
  ctx.fillStyle="#7a2e2e";
  ctx.beginPath();ctx.ellipse(headX,mouthY,headR*.20,open,0,0,7);ctx.fill();
 }else{
  ctx.strokeStyle="#8a4a3a";ctx.lineWidth=Math.max(2,headR*.08);ctx.lineCap="round";
  ctx.beginPath();
  if(emo==="happy")ctx.arc(headX,mouthY-headR*.10,headR*.30,Math.PI*.15,Math.PI*.85);
  else if(emo==="sad")ctx.arc(headX,mouthY+headR*.26,headR*.26,Math.PI*1.15,Math.PI*1.85);
  else if(emo==="surprise"){ctx.fillStyle="#7a2e2e";ctx.beginPath();ctx.arc(headX,mouthY,headR*.15,0,7);ctx.fill();}
  else{ctx.moveTo(headX-headR*.18,mouthY);ctx.lineTo(headX+headR*.18,mouthY);}
  ctx.stroke();
 }
 /* خدود */
 ctx.fillStyle="rgba(240,140,140,.35)";
 for(const side of[-1,1]){ctx.beginPath();ctx.arc(headX+side*headR*.58,headY+headR*.34,headR*.16,0,7);ctx.fill();}
}

function wrapText(text,maxW,font){
 ctx.font=font;const words=text.split(/\s+/),lines=[];let line="";
 for(const w of words){
  const test=line?line+" "+w:w;
  if(ctx.measureText(test).width>maxW&&line){lines.push(line);line=w;}else line=test;
 }
 if(line)lines.push(line);return lines;
}
function drawCaptions(W,H,scene,local){
 const capOn=$("capOn").checked, enOn=$("enOn").checked&&scene.en;
 if(!capOn&&!enOn)return;
 const size=Math.max(26,+$("capSize").value)*(W/540);
 const font=`bold ${size}px system-ui,Tahoma,sans-serif`;
 ctx.font=font;
 /* تقسيم الكلمات على سطور مع الحفاظ على ترتيبها لتظليل الكلمة الحالية */
 const words=capOn?scene.text.split(/\s+/).filter(Boolean):[];
 const gap=ctx.measureText(" ").width, maxW=W*.84;
 const widths=words.map(w=>ctx.measureText(w).width);
 const lines=[];let cur=[],curW=0;
 words.forEach((w,i)=>{const add=(cur.length?gap:0)+widths[i];
   if(curW+add>maxW&&cur.length){lines.push(cur);cur=[];curW=0;}
   cur.push(i);curW+=(cur.length>1?gap:0)+widths[i];});
 if(cur.length)lines.push(cur);
 const enLines=enOn?wrapText(scene.en,maxW,`bold ${size*.72}px system-ui,sans-serif`):[];
 const total=lines.length+enLines.length;if(!total)return;
 const lh=size*1.45,boxH=total*lh+size*.8,boxY=H-boxH-H*.03;
 ctx.fillStyle="rgba(5,8,16,.85)";
 ctx.strokeStyle="rgba(255,180,84,.85)";ctx.lineWidth=2;
 ctx.beginPath();ctx.roundRect(W*.04,boxY,W*.92,boxH,18);ctx.fill();ctx.stroke();
 ctx.textAlign="center";ctx.textBaseline="middle";
 const curIdx=words.length?clamp(Math.floor(local*words.length),0,words.length-1):-1;
 let y=boxY+size*.62;
 ctx.font=font;
 for(const line of lines){
   const lineW=line.reduce((a,i)=>a+widths[i],0)+gap*(line.length-1);
   let x=W/2+lineW/2; /* RTL من اليمين */
   for(const i of line){
     x-=widths[i]/2;
     if($("capWord").checked&&i===curIdx){
       ctx.fillStyle="#ffb454";
       ctx.beginPath();ctx.roundRect(x-widths[i]/2-8,y-size*.58,widths[i]+16,size*1.16,10);ctx.fill();
       ctx.fillStyle="#1a1206";
     }else ctx.fillStyle="#ffffff";
     ctx.fillText(words[i],x,y);
     x-=widths[i]/2+gap;
   }
   y+=lh;
 }
 if(enLines.length){
   ctx.font=`bold ${size*.72}px system-ui,sans-serif`;ctx.fillStyle="#cfe3ff";
   for(const l of enLines){ctx.fillText(l,W/2,y);y+=lh*.85;}
 }
}
function drawAt(time){
 currentTime=time;
 const W=canvas.width,H=canvas.height;
 const info=project.scenes.length?sceneAt(time):null;
 const scene=info?info.scene:{action:"stand",emotion:"neutral",bg:"auto",element:"none",text:"",speed:1};
 const local=info?info.local:0;
 /* كاميرا: زوم بطيء داخل المشهد */
 ctx.save();
 const zoom=1+0.06*ease(local);
 ctx.translate(W/2,H*.55);ctx.scale(zoom,zoom);ctx.translate(-W/2,-H*.55);
 drawBackground(W,H,scene,time,$("lightMode").checked);
 drawElement(W,H,scene,time,local);
 const charDef=CHARACTERS.find(c=>c.id===project.characterId)||CHARACTERS[0];
 if(project.companion){
  const other=CHARACTERS[(CHARACTERS.indexOf(charDef)+2)%CHARACTERS.length];
  drawCharacter(W,H,{...scene,action:scene.action==="walk"||scene.action==="run"?"stand":scene.action},
   time+1.3,local,other,"#7a4a8a",{x:.76,scale:.92,flip:true});
 }
 drawCharacter(W,H,scene,time,local,charDef,project.charColor,{});
 ctx.restore();
 /* انتقال بين المشاهد: تلاشي سريع أول المشهد */
 if(info&&local<0.06){ctx.fillStyle=`rgba(0,0,0,${(0.06-local)/0.06*0.55})`;ctx.fillRect(0,0,W,H);}
 if(info)drawCaptions(W,H,scene,local);
 const ch=$("channelName").value.trim();
 if(ch){
  ctx.font=`bold ${Math.round(W*.038)}px system-ui,Tahoma,sans-serif`;
  ctx.textAlign="right";ctx.fillStyle="rgba(255,255,255,.9)";
  ctx.fillText(ch,W*.95,H*.045);
 }
 const tot=totalDuration();
 if(tot>0)$("seek").value=Math.round(time/tot*1000);
}
$("ratio").onchange=()=>{
 const r=$("ratio").value;
 if(r==="9:16"){canvas.width=540;canvas.height=960;}
 if(r==="1:1"){canvas.width=720;canvas.height=720;}
 if(r==="16:9"){canvas.width=960;canvas.height=540;}
 drawAt(currentTime);
};
$("seek").oninput=e=>{const tot=totalDuration();drawAt(tot*(+e.target.value)/1000);};
["capOn","capWord","enOn","capSize","channelName","lightMode"].forEach(id=>{
 $(id).addEventListener("input",()=>drawAt(currentTime));
 $(id).addEventListener("change",()=>drawAt(currentTime));
});

/* ---------- الصوت: موسيقى مولدة + مؤثرات + TTS ---------- */
let actx=null,musicGain=null,musicNodes=[],analyser=null,mediaSrc=null;
function ensureAudio(){
 if(actx)return actx;
 actx=new (window.AudioContext||window.webkitAudioContext)();
 musicGain=actx.createGain();musicGain.gain.value=0;musicGain.connect(actx.destination);
 return actx;
}
function startMusic(dest){
 if(!$("musicOn").checked&&!musicFileURL)return;
 ensureAudio();
 stopMusic();
 const out=dest||musicGain;
 if(musicFileURL){
  musicEl=new Audio(musicFileURL);musicEl.loop=true;
  const src=actx.createMediaElementSource(musicEl);
  const g=actx.createGain();g.gain.value=.16;src.connect(g);g.connect(out);
  if(dest)g.connect(actx.destination);
  musicEl.play().catch(()=>{});
  musicNodes=[{stop:()=>{musicEl.pause();}}];
  return;
 }
 /* موسيقى هادئة مولدة: أوتار بطيئة */
 const chords=[[261.6,329.6,392],[220,261.6,329.6],[174.6,220,261.6],[196,246.9,293.7]];
 const g=actx.createGain();g.gain.value=.05;g.connect(out);
 if(dest)g.connect(actx.destination);
 let step=0;
 const playChord=()=>{
  const t=actx.currentTime;
  chords[step%chords.length].forEach(f=>{
   const o=actx.createOscillator(),og=actx.createGain();
   o.type="sine";o.frequency.value=f;
   og.gain.setValueAtTime(0,t);og.gain.linearRampToValueAtTime(.33,t+1.2);
   og.gain.linearRampToValueAtTime(0,t+3.8);
   o.connect(og);og.connect(g);o.start(t);o.stop(t+4);
  });
  step++;
 };
 playChord();
 const iv=setInterval(playChord,4000);
 musicNodes=[{stop:()=>{clearInterval(iv);g.disconnect();}}];
 /* خفض وقت الكلام */
 g.gain.value=.028;
}
function stopMusic(){musicNodes.forEach(n=>{try{n.stop();}catch(e){}});musicNodes=[];}
let musicFileURL=null,musicEl=null;
$("musicFile").onchange=e=>{const f=e.target.files[0];
 if(f){musicFileURL=URL.createObjectURL(f);$("musicOn").checked=true;}};
function sfx(kind){
 if(!$("sfxOn").checked)return;
 ensureAudio();
 const t=actx.currentTime,o=actx.createOscillator(),g=actx.createGain();
 o.type="sine";o.frequency.setValueAtTime(kind==="pop"?520:340,t);
 o.frequency.exponentialRampToValueAtTime(180,t+.18);
 g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+.22);
 o.connect(g);g.connect(actx.destination);o.start(t);o.stop(t+.25);
}
function speakScene(text){
 if(!$("useTTS").checked||audioURL||!("speechSynthesis" in window))return;
 speechSynthesis.cancel();
 const u=new SpeechSynthesisUtterance(text);u.lang="ar-SA";u.rate=.95;
 const v=speechSynthesis.getVoices().find(v=>v.lang&&v.lang.startsWith("ar"));
 if(v)u.voice=v;
 speechSynthesis.speak(u);
}

/* ---------- التشغيل ---------- */
let playing=false,playStart=0,playFromTime=0,rafId=null,lastSceneIdx=-1;
function playFrom(startAt){
 if(!project.scenes.length){
   if(audioURL){project.scenes=buildAudioOnlyScenes();$("step3").hidden=false;$("step4").hidden=false;renderScenes();}
   else return;
 }
 stopPlayback(false);
 playing=true;playFromTime=startAt||0;playStart=performance.now();lastSceneIdx=-1;
 ensureAudio();if(actx.state==="suspended")actx.resume();
 const a=$("audioEl");
 if(audioURL){setupAnalyser();a.currentTime=playFromTime;
   a.play().catch(()=>{try{mediaSrc&&mediaSrc.disconnect();}catch(e){} a.play().catch(()=>{});});}
 startMusic();
 const tick=now=>{
  if(!playing)return;
  const t=playFromTime+(now-playStart)/1000;
  const tot=totalDuration();
  if(t>=tot){drawAt(tot-0.01);stopPlayback(true);return;}
  const info=sceneAt(t);
  if(info&&info.index!==lastSceneIdx){
   lastSceneIdx=info.index;sfx("pop");
   if(!audioURL)speakScene(info.scene.text);
  }
  mouthAmp=audioURL?readAmp():(speechSynthesis&&speechSynthesis.speaking?0.45+0.4*Math.abs(Math.sin(now*.012)):0.25+0.2*Math.abs(Math.sin(now*.01)));
  drawAt(t);
  rafId=requestAnimationFrame(tick);
 };
 rafId=requestAnimationFrame(tick);
}
function setupAnalyser(){
 try{
  ensureAudio();
  if(!mediaSrc){mediaSrc=actx.createMediaElementSource($("audioEl"));mediaSrc.connect(actx.destination);}
  if(!analyser){analyser=actx.createAnalyser();analyser.fftSize=256;mediaSrc.connect(analyser);}
 }catch(e){}
}
function readAmp(){
 if(!analyser)return .4;
 const data=new Uint8Array(analyser.frequencyBinCount);
 analyser.getByteTimeDomainData(data);
 let sum=0;for(const v of data)sum+=Math.abs(v-128);
 return clamp(sum/data.length/28,0,1);
}
function stopPlayback(ended){
 playing=false;mouthAmp=0;
 if(rafId)cancelAnimationFrame(rafId);
 const a=$("audioEl");if(!a.paused)a.pause();
 if("speechSynthesis" in window)speechSynthesis.cancel();
 stopMusic();
 if(ended)drawAt(currentTime);
}
$("playBtn").onclick=()=>playFrom(currentTime>=totalDuration()-0.05?0:currentTime);
$("stopBtn").onclick=()=>{stopPlayback(false);drawAt(0);};

/* ---------- فحص الجودة والغلاف ---------- */
$("qualityBtn").onclick=()=>{
 const issues=[];
 if(!project.scenes.length)issues.push(["warn","لا توجد مشاهد بعد."]);
 project.scenes.forEach((s,i)=>{
  if(!s.text.trim())issues.push(["warn","مشهد "+(i+1)+": النص فارغ."]);
  if(s.duration/s.speed>14)issues.push(["warn","مشهد "+(i+1)+": طويل جدًا ("+(s.duration/s.speed).toFixed(0)+" ث) — قسّمه."]);
  if(s.duration/s.speed<1.2)issues.push(["warn","مشهد "+(i+1)+": قصير جدًا، الحركة لن تُقرأ."]);
  if(s.text.length>90)issues.push(["warn","مشهد "+(i+1)+": الكابشن طويل، قد يخرج عن المنطقة الآمنة."]);
  if($("enOn").checked&&!s.en)issues.push(["warn","مشهد "+(i+1)+": الترجمة الإنجليزية مفعلة لكنها فارغة."]);
 });
 if(!audioURL&&$("useTTS").checked)issues.push(["warn","لا يوجد صوت مرفوع: المعاينة بصوت المتصفح، والتصدير سيكون بلا تعليق صوتي (كابشن + موسيقى إن فعّلتها). سجّل صوتك أو ارفع ملفًا لتصدير بصوت."]);
 if(audioURL&&Math.abs(audioDuration-totalDuration())>2)
  issues.push(["warn","مدة المشاهد ("+totalDuration().toFixed(1)+" ث) تختلف عن مدة الصوت ("+audioDuration.toFixed(1)+" ث) — عدّل مدد المشاهد للمزامنة."]);
 if(!issues.length)issues.push(["ok","كل شيء جاهز: مشاهد متحركة، كابشن داخل المنطقة الآمنة، مدد مناسبة."]);
 $("qualityList").innerHTML=issues.map(([c,m])=>`<li class="${c}">${c==="ok"?"✅":"⚠️"} ${m}</li>`).join("");
};
$("coverBtn").onclick=()=>{
 drawAt(Math.min(1.2,totalDuration()/2));
 canvas.toBlob(b=>downloadBlob(b,"cover.png"),"image/png");
 const first=project.scenes[0]?project.scenes[0].text:"";
 $("titleSuggestion").textContent="عنوان مقترح: "+(project.title||first.slice(0,60))+" — وتم تنزيل صورة الغلاف من المعاينة الحالية.";
};
function downloadBlob(blob,name){
 const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;
 document.body.appendChild(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(a.href),4000);
}

/* ---------- تصدير الفيديو WebM ---------- */
let exporting=false,exportCancelled=false;
$("cancelExportBtn").onclick=()=>{exportCancelled=true;};
$("exportBtn").onclick=async()=>{
 if(exporting||!project.scenes.length)return;
 if(!window.MediaRecorder||!canvas.captureStream){
  $("exportMsg").textContent="متصفحك لا يدعم تسجيل الفيديو من Canvas. جرّب Chrome على التابلت.";return;}
 stopPlayback(false);
 exporting=true;exportCancelled=false;
 $("exportBtn").disabled=true;$("cancelExportBtn").hidden=false;
 $("exportProg").hidden=false;$("exportProg").value=0;
 $("exportedVideo").hidden=true;$("downloadLink").hidden=true;
 const tot=totalDuration();
 $("exportMsg").textContent="جاري التصدير في الوقت الحقيقي… المدة المتوقعة حوالي "+tot.toFixed(0)+" ثانية. لا تغلق الصفحة.";
 try{
  ensureAudio();if(actx.state==="suspended")await actx.resume();
  const stream=canvas.captureStream(30);
  const dest=actx.createMediaStreamDestination();
  let hasAudio=false;
  if(audioURL){
   setupAnalyser();
   try{mediaSrc.connect(dest);}catch(e){}
   hasAudio=true;
  }
  if($("musicOn").checked||musicFileURL){startMusic(dest);hasAudio=true;}
  if(hasAudio)dest.stream.getAudioTracks().forEach(tr=>stream.addTrack(tr));
  const mime=["video/webm;codecs=vp9,opus","video/webm;codecs=vp8,opus","video/webm"]
   .find(m=>MediaRecorder.isTypeSupported(m))||"";
  const rec=new MediaRecorder(stream,mime?{mimeType:mime,videoBitsPerSecond:6_000_000}:{});
  const chunks=[];rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
  const done=new Promise(res=>rec.onstop=res);
  rec.start(250);
  const a=$("audioEl");
  if(audioURL){a.currentTime=0;await a.play().catch(()=>{});}
  const t0=performance.now();let lastIdx=-1;
  await new Promise(resolve=>{
   const tick=now=>{
    const t=(now-t0)/1000;
    if(exportCancelled||t>=tot){resolve();return;}
    const info=sceneAt(t);
    if(info&&info.index!==lastIdx){lastIdx=info.index;}
    mouthAmp=audioURL?readAmp():0.3+0.25*Math.abs(Math.sin(now*.01));
    drawAt(t);
    $("exportProg").value=Math.round(t/tot*100);
    requestAnimationFrame(tick);
   };
   requestAnimationFrame(tick);
  });
  if(audioURL)a.pause();
  stopMusic();mouthAmp=0;
  rec.stop();await done;
  if(exportCancelled){$("exportMsg").textContent="تم إلغاء التصدير.";}
  else{
   const blob=new Blob(chunks,{type:"video/webm"});
   const url=URL.createObjectURL(blob);
   const v=$("exportedVideo");v.src=url;v.hidden=false;
   const dl=$("downloadLink");dl.href=url;dl.hidden=false;
   dl.download=(project.title||"animation")+".webm";
   $("exportMsg").textContent="تم التصدير ✔ حجم الملف "+(blob.size/1048576).toFixed(2)+" ميجا، المقاس "+$("ratio").value+". شغّله هنا أو نزّله.";
  }
 }catch(err){
  $("exportMsg").textContent="حدث خطأ أثناء التصدير: "+err.message+" — مشروعك محفوظ، جرّب مرة أخرى.";
 }
 exporting=false;$("exportBtn").disabled=false;$("cancelExportBtn").hidden=true;
 $("exportProg").hidden=true;
};

/* ---------- SRT / VTT / مشروع ---------- */
function fmtTime(t,srt){
 const h=Math.floor(t/3600),m=Math.floor(t%3600/60),s=Math.floor(t%60),ms=Math.round((t%1)*1000);
 const p=(n,l)=>String(n).padStart(l,"0");
 return p(h,2)+":"+p(m,2)+":"+p(s,2)+(srt?",":".")+p(ms,3);
}
function captionsFile(srt){
 let out=srt?"":"WEBVTT\n\n",t=0;
 project.scenes.forEach((sc,i)=>{
  const d=sc.duration/sc.speed;
  out+=(srt?(i+1)+"\n":"")+fmtTime(t,srt)+" --> "+fmtTime(t+d,srt)+"\n"+sc.text+
       (($("enOn").checked&&sc.en)?"\n"+sc.en:"")+"\n\n";
  t+=d;
 });
 return out;
}
$("srtBtn").onclick=()=>downloadBlob(new Blob([captionsFile(true)],{type:"text/plain;charset=utf-8"}),"captions.srt");
$("vttBtn").onclick=()=>downloadBlob(new Blob([captionsFile(false)],{type:"text/vtt;charset=utf-8"}),"captions.vtt");
$("projExportBtn").onclick=()=>downloadBlob(
 new Blob([JSON.stringify(project,null,2)],{type:"application/json"}),
 (project.title||"animation-project")+".json");
$("projImport").onchange=e=>{
 const f=e.target.files[0];if(!f)return;
 f.text().then(txt=>{
  try{snapshot();project=Object.assign(project,JSON.parse(txt));
   syncUIFromProject();renderScenes();drawAt(0);saveLocal();
   alert("تم استيراد المشروع ✔");
  }catch(err){alert("ملف مشروع غير صالح.");}
 });
};
function syncUIFromProject(){
 $("title").value=project.title||"";
 $("charColor").value=project.charColor||"#2e7d6b";
 $("companion").checked=!!project.companion;
 if(project.scenes&&project.scenes.length){
  $("step2").hidden=false;$("step3").hidden=false;$("step4").hidden=false;
  renderChoices();
 }
}

/* ---------- PWA ---------- */
let deferredInstall=null;
window.addEventListener("beforeinstallprompt",e=>{
 e.preventDefault();deferredInstall=e;$("installBtn").hidden=false;
});
$("installBtn").onclick=async()=>{
 if(!deferredInstall)return;
 deferredInstall.prompt();await deferredInstall.userChoice;
 deferredInstall=null;$("installBtn").hidden=true;
};
if("serviceWorker" in navigator&&location.protocol.startsWith("http")){
 navigator.serviceWorker.register("sw.js").catch(()=>{});
}

/* ---------- بدء ---------- */
loadLocal();
syncUIFromProject();
if(project.scenes.length)renderScenes();
drawAt(0);

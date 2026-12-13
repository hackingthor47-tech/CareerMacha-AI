(() => {
"use strict";
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const store = {
  get(key, fallback=null){try{return JSON.parse(localStorage.getItem("cm_"+key)) ?? fallback}catch{return fallback}},
  set(key,value){localStorage.setItem("cm_"+key,JSON.stringify(value))}
};
let lang = store.get("language","en");
let currentQuestion = 0;
let answers = store.get("answers",{});
let profile = store.get("profile",{});
let completed = store.get("completed",false);
let chatHistory = store.get("chatHistory",[]);
const questions = [
 {id:"interest",title:{en:"Which kind of activity makes you lose track of time?",ta:"எந்தச் செயலைச் செய்யும்போது நேரம் போவதே தெரியாமல் இருப்பாய்?"},hint:{en:"Pick the one that feels most natural.",ta:"உனக்கு இயல்பாகத் தோன்றும் ஒன்றைத் தேர்வு செய்."},options:[["🔧","Building, fixing or understanding how things work","பொருட்களை உருவாக்குவது, சரிசெய்வது"],["💻","Creating something with code or digital tools","Coding அல்லது digital tools மூலம் உருவாக்குவது"],["🎨","Designing, creating or telling stories","Design, creativity அல்லது கதைகள் சொல்வது"],["🤝","Helping, teaching or working with people","மற்றவர்களுக்கு உதவுவது, கற்பிப்பது"],["📊","Analysing information and solving puzzles","தகவல்களை ஆராய்ந்து பிரச்சினைகளைத் தீர்ப்பது"],["🚀","Starting ideas, organising and leading","புதிய யோசனைகள், திட்டமிடுதல், வழிநடத்துதல்"]]},
 {id:"strength",title:{en:"What do people usually come to you for?",ta:"மற்றவர்கள் பொதுவாக எந்த உதவிக்காக உன்னைத் தேடி வருவார்கள்?"},hint:{en:"Think about your everyday strengths.",ta:"உன்னுடைய அன்றாடத் திறமைகளை நினைத்துப் பார்."},options:[["🧠","Explaining complex things simply","கடினமான விஷயங்களை எளிமையாக விளக்குவது"],["🛠️","Finding practical solutions","நடைமுறை தீர்வுகளைக் கண்டுபிடிப்பது"],["🎤","Communicating and bringing people together","பேசுவது, மக்களை ஒன்றிணைப்பது"],["🔍","Noticing details and spotting patterns","விவரங்களைக் கவனிப்பது"],["✨","Coming up with fresh ideas","புதிய யோசனைகளைக் கொடுப்பது"],["📅","Planning and getting things done","திட்டமிட்டு முடிப்பது"]]},
 {id:"environment",title:{en:"Which work environment sounds best to you?",ta:"எந்த மாதிரியான வேலைச் சூழல் உனக்குப் பிடிக்கும்?"},hint:{en:"Imagine a normal working day.",ta:"ஒரு சாதாரண வேலை நாளை மனதில் கற்பனை செய்."},options:[["🧪","Lab, workshop or hands-on environment","Lab, workshop அல்லது hands-on வேலை"],["🖥️","Computer-focused, building digital products","Computer-ல் digital products உருவாக்குவது"],["🌍","Meeting people, field work or collaboration","மக்களைச் சந்திப்பது, field work"],["🏡","Flexible, independent or remote work","Flexible அல்லது தனியாகச் செய்யும் வேலை"],["🏢","Structured team and clear processes","ஒழுங்கான team மற்றும் தெளிவான நடைமுறைகள்"]]},
 {id:"motivation",title:{en:"What matters most in your future career?",ta:"எதிர்கால career-ல் உனக்கு மிகவும் முக்கியமானது எது?"},hint:{en:"Choose your strongest priority.",ta:"உனக்கு மிக முக்கியமான ஒன்றைத் தேர்வு செய்."},options:[["💰","Financial stability and growth","பொருளாதார நிலைத்தன்மை மற்றும் வளர்ச்சி"],["❤️","Meaningful work that helps people","மற்றவர்களுக்கு உதவும் அர்த்தமுள்ள வேலை"],["🧠","Learning, mastery and solving challenges","கற்றல், திறமை வளர்ப்பு, சவால்கள்"],["🕊️","Flexibility and work-life balance","சுதந்திரம் மற்றும் work-life balance"],["🏆","Recognition, leadership and achievement","அங்கீகாரம், தலைமை, சாதனை"]]},
 {id:"learning",title:{en:"How do you prefer learning something new?",ta:"புதிய விஷயங்களை எப்படிக் கற்றுக்கொள்ள விரும்புகிறாய்?"},hint:{en:"There is no single best learning style.",ta:"இதில் சரி, தவறு என்று எதுவுமில்லை."},options:[["🎥","Videos and visual demonstrations","Videos மற்றும் visual demonstrations"],["📖","Reading and structured lessons","படித்தல் மற்றும் structured lessons"],["🧑‍🔬","Trying it myself and learning by doing","நானே செய்து பார்த்துக் கற்றுக்கொள்வது"],["👥","Discussing with friends or mentors","நண்பர்கள் அல்லது mentors உடன் விவாதிப்பது"],["🎮","Challenges, games and short tasks","Challenges, games மற்றும் சிறிய tasks"]]},
 {id:"confidence",title:{en:"How comfortable are you with technology today?",ta:"இப்போது technology-யைப் பயன்படுத்துவதில் உனக்கு எவ்வளவு நம்பிக்கை?"},hint:{en:"Be honest — this helps us suggest a realistic starting point.",ta:"உண்மையாகப் பதில் சொல்; அதற்கேற்ப தொடக்கப் பாதை பரிந்துரைக்கப்படும்."},options:[["🌱","Beginner — I am still exploring","Beginner — இன்னும் கற்றுக்கொண்டு இருக்கிறேன்"],["🙂","Basic — I know some tools and concepts","Basic — சில tools மற்றும் concepts தெரியும்"],["💪","Intermediate — I can build small things","Intermediate — சிறிய projects செய்ய முடியும்"],["⚡","Confident — I build and troubleshoot regularly","Confident — தொடர்ந்து உருவாக்கி பிரச்சினைகளைத் தீர்க்கிறேன்"]]},
 {id:"constraint",title:{en:"What could make your career journey challenging?",ta:"உன்னுடைய career பயணத்தில் எது சவாலாக இருக்கலாம்?"},hint:{en:"This helps us avoid unrealistic advice.",ta:"நடைமுறைக்கு ஏற்ற ஆலோசனை கொடுக்க இது உதவும்."},options:[["⏳","Limited time due to studies or responsibilities","படிப்பு அல்லது பொறுப்புகளால் நேரம் குறைவு"],["💸","Limited budget for courses or equipment","Courses அல்லது equipment-க்கு budget குறைவு"],["📍","Location or access to opportunities","இடம் அல்லது வாய்ப்புகளை அணுகுவதில் சிக்கல்"],["😟","Low confidence or fear of failure","தன்னம்பிக்கை குறைவு அல்லது தோல்வி பயம்"],["🧭","I am not sure yet","இன்னும் தெளிவாகத் தெரியவில்லை"]]},
 {id:"nextstep",title:{en:"What would you most like help with right now?",ta:"இப்போது உனக்கு எந்த உதவி மிகவும் தேவை?"},hint:{en:"This helps choose your first practical mission.",ta:"உன்னுடைய முதல் நடைமுறை mission-ஐத் தேர்வு செய்ய உதவும்."},options:[["🧭","Choosing a career direction","Career direction தேர்வு"],["🧰","Building job-ready skills","வேலைக்குத் தேவையான skills வளர்த்தல்"],["📁","Projects, portfolio and resume","Projects, portfolio, resume"],["🎯","Internships and placement preparation","Internships மற்றும் placement preparation"],["💬","Confidence, communication and clarity","Confidence, communication, தெளிவு"]]}
];
const careers = [
 {id:"tech",name:"Software & Digital Product Development",ta:"Software & Digital Product Development",icon:"💻",desc:"Building applications, websites, platforms and digital tools.",roles:["Frontend Developer","Backend Developer","QA / Software Tester","Product Support Engineer"],skills:["Programming fundamentals","Problem solving","Git & GitHub","Web development basics"],projects:["Build a personal portfolio website","Create a student task tracker","Contribute a small fix to an open-source project"]},
 {id:"embedded",name:"Embedded Systems & IoT",ta:"Embedded Systems & IoT",icon:"🔧",desc:"Connecting electronics, firmware, sensors and real-world systems.",roles:["Embedded Software Engineer","IoT Developer","Firmware Testing Engineer","Electronics Test Engineer"],skills:["C programming","Digital electronics","Microcontrollers","UART, SPI and I2C"],projects:["ESP32 sensor monitoring system","MQTT-based smart device dashboard","Document a hardware project with a demo video"]},
 {id:"data",name:"Data & Analytics",ta:"Data & Analytics",icon:"📊",desc:"Finding useful patterns in data and supporting better decisions.",roles:["Data Analyst","Business Intelligence Analyst","Junior Data Associate","Operations Analyst"],skills:["Excel or Sheets","SQL basics","Data visualisation","Statistics fundamentals"],projects:["Analyse a public dataset","Build a simple dashboard","Write a short insight report"]},
 {id:"design",name:"Design & Creative Technology",ta:"Design & Creative Technology",icon:"🎨",desc:"Making digital experiences clear, useful and engaging.",roles:["UI/UX Designer","Visual Designer","Content Designer","Creative Technologist"],skills:["Design fundamentals","Figma","User research","Portfolio storytelling"],projects:["Redesign a college website screen","Interview three users","Create a clickable app prototype"]},
 {id:"people",name:"People, Education & Communication",ta:"People, Education & Communication",icon:"🤝",desc:"Helping people learn, communicate, collaborate and grow.",roles:["Learning & Development Associate","Technical Trainer","Customer Success Associate","HR / Talent Associate"],skills:["Communication","Presentation","Listening","Documentation"],projects:["Create a beginner tutorial","Host a peer learning session","Build a student resource guide"]},
 {id:"business",name:"Business, Operations & Entrepreneurship",ta:"Business, Operations & Entrepreneurship",icon:"🚀",desc:"Turning ideas into organised services, products and outcomes.",roles:["Business Analyst Trainee","Operations Associate","Project Coordinator","Entrepreneur"],skills:["Problem framing","Spreadsheets","Project management","Communication"],projects:["Map a real campus problem","Create a simple business model","Run a small student feedback survey"]}
];
const T = {
 en:{navHome:"Home",navDiscover:"Discover",navRoadmap:"My roadmap",navMacha:"Ask Macha",eyebrow:"YOUR FUTURE, WITHOUT THE CONFUSION",heroTitle:'Not sure what’s next?<br><span>Let’s figure it out.</span>',heroDescription:"A friendly career companion that helps you understand yourself, explore real options and take your next step with confidence.",startAssessment:"Start my discovery",talkMacha:"Talk to Macha",madeFor:"Made for students figuring things out.",chipClarity:"Clarity starts here",chipPath:"Your path, your pace",mascotSub:"Your career buddy",howTitle:"Less pressure. More direction.",howSub:"Small steps can make the big picture clearer.",feature1Title:"Know yourself",feature1Text:"Explore what energises you, how you think and what matters to you.",feature2Title:"Explore options",feature2Text:"Discover career directions that connect with your interests and strengths.",feature3Title:"Make a move",feature3Text:"Turn a career idea into a realistic plan you can start this week.",missionTitle:"Give yourself 5 minutes.",missionText:"Answer a few thoughtful questions. No right or wrong answers — just your honest choices.",beginNow:"Begin now →",footerNote:"A guide, not a final verdict. Your future stays yours.",discoverTitle:"Let’s get to know you.",discoverSub:"Choose what feels most like you. There are no bad answers.",yourProgress:"YOUR PROGRESS",progressHint:"Take your time. You can change answers before submitting.",honestTip:"Quick tip",honestTipText:"Answer for who you are today, not who you think you should be.",back:"Back",next:"Next",resultsTitle:"A direction is taking shape.",resultsSub:"Use this as a starting point for exploration — not a fixed label.",roadmapTitle:"Progress, one step at a time.",roadmapSub:"A starter plan you can adapt to your schedule and goals.",roadmapEmpty:"Your roadmap is waiting.",roadmapEmptyText:"Complete your discovery to get a suggested learning path.",startNow:"Start discovery →",machaTitle:"Talk it out with Macha.",machaSub:"Ask questions, untangle confusion or talk through your next step.",hereToHelp:"Here to help you think it through",welcomeMacha:"Hey macha! 👋 What’s on your mind? You can ask me about careers, skills, college projects, internships or feeling stuck.",chatDisclaimer:"Macha offers general guidance, not guaranteed outcomes or professional counselling.",noJudgement:"No judgement zone",noJudgementText:"You don't need to have everything figured out. Start with one question.",tryAsking:"Try asking",profileTitle:"A little about you.",profileSub:"This helps make your guidance more relevant.",yourName:"Your name",education:"Education level",studyArea:"Course / stream",studyYear:"Current year",saveProfile:"Save my profile",profileSaved:"Profile saved on this device.",finish:"See my career directions",complete:"Complete",restart:"Retake assessment",whyFit:"Why this may fit",roles:"Roles to explore",skills:"Skills to build",projects:"Project ideas",roadmapStart:"Your 30-day starter roadmap",done:"Done",markDone:"Mark complete",noAI:"I’m using the built-in career guide right now. Add your Gemini API key in Netlify to enable AI-powered replies.",thinking:"Macha is thinking…"},
 ta:{navHome:"முகப்பு",navDiscover:"கண்டறி",navRoadmap:"என் வழித்தடம்",navMacha:"Macha-விடம் கேள்",eyebrow:"குழப்பமில்லாத எதிர்காலம்",heroTitle:'அடுத்து என்ன செய்வது?<br><span>ஒன்றாகக் கண்டுபிடிப்போம்.</span>',heroDescription:"உன்னைப் புரிந்துகொள்ளவும், career வாய்ப்புகளை ஆராயவும், அடுத்த படியை நம்பிக்கையுடன் எடுக்கவும் உதவும் நண்பன்.",startAssessment:"என்னைப் பற்றி அறியலாம்",talkMacha:"Macha-விடம் பேசு",madeFor:"தங்கள் பாதையைத் தேடும் மாணவர்களுக்காக.",chipClarity:"தெளிவு இங்கிருந்து தொடங்கும்",chipPath:"உன் பாதை, உன் வேகம்",mascotSub:"உன் career நண்பன்",howTitle:"குறைந்த அழுத்தம். தெளிவான வழி.",howSub:"சிறிய படிகள் பெரிய தெளிவைத் தரும்.",feature1Title:"உன்னை அறிந்துகொள்",feature1Text:"உனக்கு ஆர்வம் தருவது, உன் சிந்தனை, உன் முன்னுரிமைகளை ஆராய்.",feature2Title:"வாய்ப்புகளை ஆராய்",feature2Text:"உன் ஆர்வம் மற்றும் பலத்துடன் பொருந்தும் career பாதைகளை அறி.",feature3Title:"அடுத்த படியை எடு",feature3Text:"ஒரு career யோசனையை இந்த வாரமே தொடங்கக்கூடிய திட்டமாக மாற்று.",missionTitle:"உனக்காக 5 நிமிடம்.",missionText:"சில கேள்விகளுக்குப் பதில் சொல். சரி தவறு இல்லை — நேர்மையான பதில்கள் மட்டும்.",beginNow:"இப்போதே தொடங்கு →",footerNote:"இது ஒரு வழிகாட்டி மட்டுமே. உன் எதிர்காலம் உன் கையில்.",discoverTitle:"உன்னைப் பற்றி அறிந்துகொள்வோம்.",discoverSub:"உனக்குப் பொருத்தமாகத் தோன்றுவதைத் தேர்வு செய்.",yourProgress:"உன் முன்னேற்றம்",progressHint:"அவசரம் வேண்டாம். சமர்ப்பிக்கும் முன் பதில்களை மாற்றலாம்.",honestTip:"சிறிய குறிப்பு",honestTipText:"இப்போது நீ யாராக இருக்கிறாயோ அதற்குப் பதில் சொல்.",back:"பின்",next:"அடுத்து",resultsTitle:"ஒரு career திசை உருவாகிறது.",resultsSub:"இதை ஆராய்ச்சியின் தொடக்கமாகப் பயன்படுத்து; இறுதி முடிவாக அல்ல.",roadmapTitle:"ஒவ்வொரு படியாக முன்னேறலாம்.",roadmapSub:"உன் நேரம் மற்றும் இலக்குகளுக்கு ஏற்ப மாற்றிக்கொள்ளக்கூடிய திட்டம்.",roadmapEmpty:"உன் roadmap காத்திருக்கிறது.",roadmapEmptyText:"பரிந்துரைக்கப்பட்ட learning path பெற assessment-ஐ முடி.",startNow:"தொடங்கு →",machaTitle:"Macha-விடம் பேசலாம்.",machaSub:"கேள்விகள் கேள், குழப்பத்தைப் பகிர், அடுத்த படியைப் பேசலாம்.",hereToHelp:"உனக்கு உதவ இங்கே இருக்கிறேன்",welcomeMacha:"வணக்கம் மச்சா! 👋 என்ன யோசனை? Career, skills, college projects, internships பற்றி கேட்கலாம்.",chatDisclaimer:"Macha பொதுவான வழிகாட்டுதலை வழங்கும்; உறுதியான வேலை வாய்ப்பு அல்லது தொழில்முறை ஆலோசனை அல்ல.",noJudgement:"தயக்கமில்லாமல் பேசலாம்",noJudgementText:"எல்லாவற்றையும் தெரிந்திருக்க வேண்டிய அவசியமில்லை. ஒரு கேள்வியுடன் தொடங்கு.",tryAsking:"இப்படிக் கேட்கலாம்",profileTitle:"உன்னைப் பற்றி கொஞ்சம்.",profileSub:"உனக்குப் பொருத்தமான வழிகாட்டுதலை வழங்க இது உதவும்.",yourName:"உன் பெயர்",education:"கல்வி நிலை",studyArea:"படிப்பு / பிரிவு",studyYear:"தற்போதைய ஆண்டு",saveProfile:"சேமி",profileSaved:"இந்த device-ல் profile சேமிக்கப்பட்டது.",finish:"என் career பாதைகளைப் பார்",complete:"முடிந்தது",restart:"மீண்டும் assessment செய்",whyFit:"ஏன் பொருந்தலாம்",roles:"ஆராய வேண்டிய வேலைகள்",skills:"வளர்க்க வேண்டிய திறன்கள்",projects:"Project யோசனைகள்",roadmapStart:"உன் 30 நாள் தொடக்க roadmap",done:"முடிந்தது",markDone:"முடித்துவிட்டேன்",noAI:"இப்போது built-in career guide பயன்படுத்தப்படுகிறது. AI பதில்களுக்கு Netlify-ல் Gemini API key சேர்க்க வேண்டும்.",thinking:"Macha யோசிக்கிறது…"}
};
function tr(key){return (T[lang]&&T[lang][key])||T.en[key]||key}
function applyLanguage(){
 document.documentElement.lang=lang==="ta"?"ta":"en";
 $$('[data-i18n]').forEach(el=>{const key=el.dataset.i18n;if(T[lang][key])el.innerHTML=T[lang][key]});
 $("#languageToggle").textContent=lang==="en"?"தமிழ்":"English";
 const chatInput=$("#chatInput");
 if(chatInput){chatInput.placeholder=lang==="ta"?"Un manasula irukkuradha type pannu...":"Type what’s on your mind...";chatInput.setAttribute("aria-label",lang==="ta"?"Macha-kku message anuppu":"Message Macha");}
 const promptLabels=lang==="ta"?["Career confusion","Skills kathukanum","Placement-ku prepare aaganum"]:["Career confusion","Skills to learn","Placement prep"];
 const promptNodes=$$(".suggestion-row [data-prompt]");promptNodes.forEach((el,i)=>{if(promptLabels[i])el.textContent=promptLabels[i];el.dataset.prompt=lang==="ta"?el.dataset.promptTa:el.dataset.promptEn;});
 const sidePrompts=$$(".prompt-card [data-prompt]");const sideLabels=lang==="ta"?["Practical problems solve panna pidikkum. Enna career explore pannalaam?","Enakku enna skill irukku-nu theriyala. Explore panna help pannu.","30-day learning plan create panna help pannuvaaya?"]:["I like solving practical problems. What careers could I explore?","I don't know what I am good at. Help me explore.","Can you help me make a 30-day learning plan?"];
 sidePrompts.forEach((el,i)=>{if(sideLabels[i])el.textContent=lang==="ta"?sideLabels[i]:["“I like solving practical problems…”","“I don't know what I'm good at…”","“Help me plan my next 30 days…”"][i];el.dataset.prompt=lang==="ta"?el.dataset.promptTa:el.dataset.promptEn;});
 renderQuestion();
}
function toast(msg){const el=$("#toast");el.textContent=msg;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2400)}
function showView(name){$$(".view").forEach(v=>v.classList.toggle("active",v.id==="view-"+name));$$(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.view===name));$(".desktop-nav").classList.remove("open");window.scrollTo({top:0,behavior:"smooth"});if(name==="roadmap")renderRoadmap();if(name==="profile")loadProfile()}
function start(){currentQuestion=0;showView("discover");renderQuestion()}
function renderQuestion(){
 const q=questions[currentQuestion];if(!q)return;
 const chosen=answers[q.id];
 $("#questionContent").innerHTML=`<div class="question-count">QUESTION ${currentQuestion+1} / ${questions.length}</div><h2 class="question-title">${q.title[lang]}</h2><p class="question-hint">${q.hint[lang]}</p><div class="answer-options">${q.options.map((o,i)=>`<button class="answer-option ${chosen===i?"selected":""}" data-option="${i}"><span class="option-emoji">${o[0]}</span><span>${lang==="ta"?o[2]:o[1]}</span></button>`).join("")}</div>`;
 $$(".answer-option").forEach(b=>b.addEventListener("click",()=>{answers[q.id]=Number(b.dataset.option);store.set("answers",answers);renderQuestion()}));
 const count=Object.keys(answers).filter(k=>answers[k]!==undefined).length;$("#progressLabel").textContent=`${count} / ${questions.length}`;$("#progressBar").style.width=`${count/questions.length*100}%`;
 $("#prevQuestion").disabled=currentQuestion===0;$("#nextQuestion").disabled=chosen===undefined;$("#nextQuestion").innerHTML=currentQuestion===questions.length-1?`${tr("finish")} →`:`${tr("next")} →`;
}
function scoreCareers(){
 const scores={tech:0,embedded:0,data:0,design:0,people:0,business:0};
 const add=(ids,weights)=>{ids.forEach((id,i)=>{if(answers[id]!==undefined)weights[answers[id]]&& (scores[weights[answers[id]]]+=1)})};
 const maps={
 interest:["embedded","tech","design","people","data","business"],
 strength:["people","embedded","people","data","design","business"],
 environment:["embedded","tech","people","tech","business"],
 motivation:["business","people","tech","design","business"],
 learning:["design","data","embedded","people","tech"],
 confidence:["embedded","tech","tech","tech"],
 constraint:["business","design","people","business","people"],
 nextstep:["business","tech","design","tech","people"]
 };
 Object.keys(maps).forEach(k=>{if(answers[k]!==undefined)scores[maps[k][answers[k]]]+=2});
 const interestMap=maps.interest;if(answers.interest!==undefined)scores[interestMap[answers.interest]]+=2;
 if(profile.course&&/ece|eee|electronics|electrical|mechatronics|instrumentation/i.test(profile.course)){scores.embedded+=2}
 return Object.entries(scores).sort((a,b)=>b[1]-a[1]).map(([id,score])=>({...careers.find(c=>c.id===id),score}));
}
function finishAssessment(){completed=true;store.set("completed",true);store.set("answers",answers);const ranked=scoreCareers();store.set("ranked",ranked);renderResults(ranked);showView("results");}
function renderResults(ranked=store.get("ranked",scoreCareers())){
 if(!ranked||!ranked.length)return;
 const best=ranked[0],others=ranked.slice(1,4);
 $("#resultsContent").innerHTML=`<div class="result-hero"><div><div class="eyebrow">YOUR STARTING DIRECTION</div><h2>${best.icon} ${lang==="ta"?best.ta:best.name}</h2><p>${best.desc} This is a suggested direction based on your answers, not a definitive personality test or a guarantee of job fit.</p></div><div class="result-icon">${best.icon}</div></div><div class="result-grid"><article class="result-card"><h3>✨ ${tr("whyFit")}</h3><p class="result-note">Your choices suggest you may enjoy work that combines your selected interests, preferred environment and learning style. Try a small project before making a major decision.</p><h3 style="margin-top:20px">🧭 ${tr("roles")}</h3>${best.roles.map(r=>`<div class="career-row"><div><strong>${r}</strong><small>Explore the role and its day-to-day work</small></div><span class="match-tag">Explore</span></div>`).join("")}</article><article class="result-card"><h3>🧰 ${tr("skills")}</h3>${best.skills.map(s=>`<div class="career-row"><strong>${s}</strong><span class="match-tag">Learn</span></div>`).join("")}<h3 style="margin-top:20px">🛠️ ${tr("projects")}</h3>${best.projects.map(p=>`<div class="career-row"><strong>${p}</strong></div>`).join("")}</article></div><article class="result-card" style="margin-top:15px"><h3>🌈 Other paths worth exploring</h3>${others.map(c=>`<div class="career-row"><div><strong>${c.icon} ${c.name}</strong><small>${c.desc}</small></div><span class="match-tag">Explore</span></div>`).join("")}<p class="result-note">There is no scientifically validated percentage or single correct career from this short questionnaire. Compare options through conversations, role research, projects and real experience.</p></article><div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:17px"><button class="btn btn-primary" data-view="roadmap">Build my roadmap →</button><button class="btn btn-quiet" id="retake">${tr("restart")}</button></div>`;
 $("#retake").addEventListener("click",()=>{answers={};store.set("answers",answers);completed=false;store.set("completed",false);start()});
}
function renderRoadmap(){
 const ranked=store.get("ranked",[]);if(!completed||!ranked.length){$("#roadmapContent").className="roadmap-empty";$("#roadmapContent").innerHTML=`<div class="empty-icon">🗺️</div><h2>${tr("roadmapEmpty")}</h2><p>${tr("roadmapEmptyText")}</p><button class="btn btn-primary" data-action="start">${tr("startNow")}</button>`;return}
 const career=ranked[0],tasks=[
 ["Days 1–7","Understand the role","Read 3 job descriptions for "+career.roles[0]+". Note repeated skills and tools.",career.skills[0]],
 ["Days 8–14","Learn one foundation","Study "+career.skills[0]+" for 20–30 minutes on 4 days. Make short notes.",career.skills[1]],
 ["Days 15–21","Build something small",career.projects[0],career.skills[2]],
 ["Days 22–30","Show your work","Document your project, add it to GitHub and ask one mentor or peer for feedback.",career.skills[3]]
 ];
 const done=store.get("roadmapDone",[]);
 $("#roadmapContent").className="roadmap-list";
 $("#roadmapContent").innerHTML=`<div class="result-hero" style="margin-bottom:15px"><div><div class="eyebrow">SUGGESTED PATH</div><h2>${career.icon} ${career.name}</h2><p>Use this as a flexible starter plan. Adjust it around classes, exams, budget and your own pace.</p></div><div class="result-icon">🗺️</div></div><h2 style="font-size:20px">${tr("roadmapStart")}</h2>${tasks.map((t,i)=>`<div class="roadmap-item"><div class="roadmap-week">${t[0]}</div><div><h3>${t[1]}</h3><p>${t[2]}</p></div><input class="task-check" type="checkbox" data-task="${i}" ${done.includes(i)?"checked":""} aria-label="Mark ${t[1]} complete"></div>`).join("")}<p class="result-note">This roadmap is a suggested starting point, not a promise of placement. Check prerequisites and use trustworthy learning resources.</p>`;
 $$(".task-check").forEach(c=>c.addEventListener("change",()=>{let arr=store.get("roadmapDone",[]);const n=Number(c.dataset.task);arr=c.checked?[...new Set([...arr,n])]:arr.filter(x=>x!==n);store.set("roadmapDone",arr);toast(c.checked?"Mission completed! +20 XP":"Progress updated")}));
}
function loadProfile(){ $("#studentName").value=profile.name||"";$("#studentEducation").value=profile.education||"";$("#studentCourse").value=profile.course||"";$("#studentYear").value=profile.year||""}
function saveProfile(){profile={name:$("#studentName").value.trim(),education:$("#studentEducation").value,course:$("#studentCourse").value.trim(),year:$("#studentYear").value};store.set("profile",profile);$("#profileSaved").textContent=tr("profileSaved");toast("Profile saved")}
function speakMessage(text,button){
 if(!("speechSynthesis" in window)||!("SpeechSynthesisUtterance" in window)){toast(lang==="ta"?"Indha browser-la voice playback support illa.":"Text-to-speech is not supported in this browser.");return}
 window.speechSynthesis.cancel();
 const utterance=new SpeechSynthesisUtterance(text);
 // Tanglish is Latin-script Tamil, so use an Indian English voice as the practical browser fallback.
 utterance.lang=/[\u0B80-\u0BFF]/.test(text)?"ta-IN":"en-IN";
 utterance.rate=0.9;
 const voices=window.speechSynthesis.getVoices();
 const preferred=voices.find(v=>v.lang===(utterance.lang==="ta-IN"?"ta-IN":"en-IN"))||voices.find(v=>v.lang?.toLowerCase().startsWith("en-in"));
 if(preferred)utterance.voice=preferred;
 if(button){button.textContent="⏹️";button.setAttribute("aria-label",lang==="ta"?"Kuralai niruthu":"Stop speaking");}
 utterance.onend=utterance.onerror=()=>{if(button){button.textContent="🔊";button.setAttribute("aria-label",lang==="ta"?"Badilai kelu":"Listen to Macha's reply");}};
 window.speechSynthesis.speak(utterance);
}
function addMessage(text,isUser){
 const wrap=document.createElement("div");wrap.className="message "+(isUser?"user":"bot");
 const av=document.createElement("div");av.className="message-avatar";av.textContent=isUser?"🙂":"✳";
 const content=document.createElement("div");content.className="message-content";
 const bubble=document.createElement("div");bubble.className="message-bubble";bubble.textContent=text;content.append(bubble);
 if(!isUser){const listen=document.createElement("button");listen.type="button";listen.className="speak-btn";listen.textContent="🔊";listen.setAttribute("aria-label","Listen to Macha's reply");listen.title="Listen to this reply";listen.addEventListener("click",()=>{if(window.speechSynthesis?.speaking){window.speechSynthesis.cancel();listen.textContent="🔊";listen.setAttribute("aria-label","Listen to Macha's reply");}else speakMessage(text,listen)});content.append(listen)}
 wrap.append(av,content);$("#chatMessages").append(wrap);$("#chatMessages").scrollTop=$("#chatMessages").scrollHeight;
}
function localReply(message){
 const m=message.toLowerCase(),ranked=store.get("ranked",[]);
 if(lang==="ta"){
  if(/confus|don't know|dont know|என்ன|குழப்ப|தெரியல|puriyala/.test(m))return "Macha, first relax pannunga. Ippo full future-a decide panna thevai illa. Unakku endha type work pidikkum-nu sollu: building things, logic problems solve pannradhu, design, people-ku help pannradhu, illa planning? Adhula irundhu namma career options explore pannalaam.";
  if(/placement|interview|job/.test(m))return "Placement-ku simple-a 4 steps follow pannalaam: (1) 1–2 job roles choose pannu, (2) andha role-ku thevaiyana fundamentals learn pannu, (3) 2 solid projects build panni explain panna practice pannu, (4) aptitude, communication, technical interview practice pannu. First 5 real job descriptions check pannu.";
  if(/skill|learn|roadmap|கற்க|படி/.test(m))return ranked.length?`Un current career direction-ku useful skills: ${ranked[0].skills.join(", ")}. Indha week oru skill mattum choose panni small project build pannu. My roadmap section-la starter plan irukku.`:"First communication, problem-solving, digital basics madhiri transferable skills start pannalaam. Adhoda unakku interest irukkura field-la oru beginner skill choose pannu.";
  if(/ece|electronics|embedded|iot|ஐஓடி/.test(m))return "ECE background irundha Embedded Systems, IoT, Firmware, Electronics Testing madhiri paths explore pannalaam. C basics, microcontrollers, sensors, UART/SPI/I2C learn pannu. ESP32-la oru small project build panni document pannu.";
  if(/resume|project|portfolio/.test(m))return "Nalla student portfolio-la project problem enna, nee enna contribution pannina, endha tools use pannina, enna work aachu, enna learn pannina-nu clear-a explain pannanum. 2 well-documented projects podhum start panna.";
  if(ranked.length)return `Un discovery answers base panni ${ranked[0].name} oru direction-a explore pannalaam. ${ranked[0].roles.slice(0,2).join(" / ")} roles pathi paarkalaam. Indha field-la unakku enna interest?`;
  return "Un course, current year, unakku pidikkura activities pathi konjam sollu. Namma one step at a time career options explore pannalaam.";
 }
 if(/confus|don't know|dont know/.test(m))return "First, take a breath. You do not need to decide your whole future today. What kind of task do you enjoy — building things, solving logic problems, creating, helping people, or organising?";
 if(/placement|interview|job/.test(m))return "A practical placement plan has four parts: choose 1–2 role families, build the fundamentals, create and explain 2 solid projects, and practise aptitude, communication and interviews. Start by reading 5 genuine job descriptions.";
 if(/skill|learn|roadmap/.test(m))return ranked.length?`For your suggested direction, start with: ${ranked[0].skills.join(", ")}. Choose one skill for this week and build a small proof-of-work project.`:"Start with transferable basics: communication, problem-solving, digital literacy and one skill connected to a career you want to test.";
 if(/ece|electronics|embedded|iot/.test(m))return "If electronics interests you, explore embedded systems, IoT, electronics testing and firmware. Try a microcontroller project, learn C basics and understand digital interfaces.";
 if(/resume|project|portfolio/.test(m))return "A strong student portfolio explains the problem, your contribution, tools used, what worked and what you learned. Two well-documented projects are a useful start.";
 if(ranked.length)return `Based on your discovery, ${ranked[0].name} is one direction worth testing. You could explore ${ranked[0].roles.slice(0,2).join(" or ")}.`;
 return "Tell me what you are studying, what activities you enjoy, and what feels confusing. We can explore options one step at a time.";
}
async function sendChat(message){
 if(!message.trim())return;
 addMessage(message,true);chatHistory.push({role:"user",content:message});$("#chatInput").value="";
 const thinking=document.createElement("div");thinking.className="message bot";
 const av=document.createElement("div");av.className="message-avatar";av.textContent="✳";
 const bubble=document.createElement("div");bubble.className="message-bubble";bubble.textContent=lang==="ta"?"Macha yosichittu irukkaan…":"Macha is thinking…";
 thinking.append(av,bubble);$("#chatMessages").append(thinking);$("#chatMessages").scrollTop=$("#chatMessages").scrollHeight;
 let reply="";
 try{
  if(!window.CAREERMACHA_CONFIG?.AI_ENABLED)throw new Error("AI is disabled");
  const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),35000);
  let res;
  try{res=await fetch(window.CAREERMACHA_CONFIG.AI_ENDPOINT,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message,language:lang,profile,answers,history:chatHistory.slice(-8)}),signal:controller.signal})}finally{clearTimeout(timeout)}
  const data=await res.json().catch(()=>({}));if(!res.ok)throw new Error(data.error||`Request failed (${res.status})`);
  reply=data.reply||localReply(message);
 }catch(e){
  console.error("CareerMacha chat error:",e);
  reply=localReply(message)+(lang==="ta"?"\n\n(Online AI ippo connect aagala. Idhu built-in guide response.)":"\n\n(Online AI is unavailable right now, so this is the built-in guide.)");
 }
 thinking.remove();addMessage(reply,false);chatHistory.push({role:"assistant",content:reply});store.set("chatHistory",chatHistory.slice(-20));
}
let activeRecognition=null,voiceSessionActive=false,voiceFinalTranscript="",voiceInterimTranscript="",voiceRestartTimer=null;
function resetVoiceButton(){const b=$("#voiceButton");if(b){b.textContent="🎙️";b.classList.remove("listening");b.title=lang==="ta"?"Tamil-la pesu":"Speak";b.setAttribute("aria-label",lang==="ta"?"Kural input start pannu":"Start voice input");}}
function stopVoiceInput(showToast=true){voiceSessionActive=false;if(voiceRestartTimer)clearTimeout(voiceRestartTimer);try{activeRecognition?.stop()}catch(e){}activeRecognition=null;const text=[voiceFinalTranscript,voiceInterimTranscript].filter(Boolean).join(" ").trim();if(text)$("#chatInput").value=text;resetVoiceButton();if(showToast)toast(text?(lang==="ta"?"Voice capture aachu. Text check panni Send press pannu.":"Voice captured. Check the text and press Send."):(lang==="ta"?"Voice capture aagala. Marubadi try pannu.":"No speech captured. Please try again."));}
function voiceInput(){
 const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!SR){toast(lang==="ta"?"Voice input-ku Chrome browser use pannu; microphone permission allow pannu.":"Voice input is not supported here. Try Chrome and allow microphone access.");return}
 if(voiceSessionActive){stopVoiceInput();return}
 voiceFinalTranscript="";voiceInterimTranscript="";voiceSessionActive=true;
 const button=$("#voiceButton");if(button){button.textContent="⏹️";button.classList.add("listening");button.title=lang==="ta"?"Nirutha tap pannu":"Stop listening";}
 const startRecognition=()=>{
  if(!voiceSessionActive)return;
  const rec=new SR();activeRecognition=rec;rec.lang=lang==="ta"?"ta-IN":"en-IN";rec.continuous=true;rec.interimResults=true;rec.maxAlternatives=1;
  rec.onresult=e=>{let interim="";for(let i=e.resultIndex;i<e.results.length;i++){const t=e.results[i][0]?.transcript||"";if(e.results[i].isFinal)voiceFinalTranscript+=(voiceFinalTranscript?" ":"")+t.trim();else interim+=t;}voiceInterimTranscript=interim.trim();$("#chatInput").value=[voiceFinalTranscript,voiceInterimTranscript].filter(Boolean).join(" ").trim();};
  rec.onerror=e=>{if(["not-allowed","service-not-allowed","audio-capture"].includes(e.error)){voiceSessionActive=false;resetVoiceButton();toast(lang==="ta"?"Microphone permission allow pannunga; laptop mic correct-a select aagirukka check pannu.":"Allow microphone access and check your input device.");}};
  rec.onend=()=>{if(voiceSessionActive){voiceRestartTimer=setTimeout(()=>{if(voiceSessionActive)startRecognition()},300)}else activeRecognition=null;};
  try{rec.start()}catch(e){voiceRestartTimer=setTimeout(()=>{if(voiceSessionActive)startRecognition()},500)}
 };
 startRecognition();toast(lang==="ta"?"Tamil-la pesu. Mudichadhum stop button tap pannu.":"Listening. Speak, then tap stop.");
}
document.addEventListener("click",e=>{
 const view=e.target.closest("[data-view]");if(view){showView(view.dataset.view);return}
 const action=e.target.closest("[data-action]");if(action&&action.dataset.action==="start"){start();return}
 const prompt=e.target.closest("[data-prompt]");if(prompt){showView("macha");sendChat(prompt.dataset.prompt);return}
});
$$(".nav-link").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.view)));
$("#languageToggle").addEventListener("click",()=>{lang=lang==="en"?"ta":"en";store.set("language",lang);applyLanguage()});
$("#mobileMenu").addEventListener("click",()=>$(".desktop-nav").classList.toggle("open"));
$("#profileButton").addEventListener("click",()=>showView("profile"));
$("#prevQuestion").addEventListener("click",()=>{if(currentQuestion>0){currentQuestion--;renderQuestion()}});
$("#nextQuestion").addEventListener("click",()=>{if(answers[questions[currentQuestion].id]===undefined)return;if(currentQuestion<questions.length-1){currentQuestion++;renderQuestion()}else finishAssessment()});
$("#saveProfile").addEventListener("click",saveProfile);
$("#chatForm").addEventListener("submit",e=>{e.preventDefault();sendChat($("#chatInput").value)});
$("#voiceButton").addEventListener("click",voiceInput);
applyLanguage();loadProfile();
if(completed&&store.get("ranked",[]).length)renderResults();
})();
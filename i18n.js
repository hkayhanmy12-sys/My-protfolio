// Language switch (English / Arabic). Runs after script.js and before motion.js.
(()=>{
let lang='en';
try{lang=localStorage.getItem('lang')||'en'}catch(e){}
lang=new URLSearchParams(location.search).get('lang')||lang;
const ar=lang==='ar';

const btn=document.createElement('button');
btn.type='button';btn.className='lang';btn.textContent=ar?'EN':'عربي';
btn.setAttribute('aria-label',ar?'Switch to English':'التبديل إلى العربية');
btn.onclick=()=>{const next=ar?'en':'ar';try{localStorage.setItem('lang',next)}catch(e){}const u=new URL(location.href);u.searchParams.set('lang',next);location.replace(u)};
document.querySelector('header').insertBefore(btn,document.querySelector('.menu'));
if(!ar)return;

document.documentElement.lang='ar';document.documentElement.dir='rtl';
document.title='محمد العراقي | مونتير ومعلق صوتي';
const t={
'Mohamed Eleraqy':'محمد العراقي','Menu':'القائمة','Home':'الرئيسية','Selected Work':'أعمالي','About':'عني','Skills':'مهاراتي',"Let's Talk":'تواصل معي','Work':'أعمالي','WhatsApp':'واتساب','YouTube':'يوتيوب',
'AVAILABLE FOR CREATIVE PROJECTS':'متاح لمشاريع إبداعية','Stories deserve':'مونتاج وصوت','to be':'يشدوا من أول','felt.':'ثانية.','VIDEO EDITOR & VOICE OVER ARTIST':'مونتير فيديو ومعلق صوتي',
'Drag to spin · tap a card to watch':'اسحب للف · اضغط على الكارت للمشاهدة','Swipe to spin, tap a card to watch':'اسحب للف، واضغط على الكارت للمشاهدة',
'Explore My Work':'شاهد أعمالي','Let’s create something':'يلا نبدع سوا',
'CUT':'قص','COLOR':'ألوان','SOUND':'صوت','MOTION':'حركة','VOICE':'تعليق','STORY':'حكاية',
'A FEW THINGS I’VE MADE':'من الحاجات اللي عملتها','Selected':'أعمال','work.':'مختارة.','Explore selected projects.':'استعرض مشاريع مختارة.','Open any project to watch it on Google Drive.':'افتح أي مشروع وشاهده على Google Drive.',
'Watch project':'شاهد المشروع','▶ WATCH':'▶ شاهد','FEATURED WORK':'عمل مميز','MORE CREATIVE WORK':'أعمال أكتر','VISIT MY YOUTUBE CHANNEL':'زور قناتي على يوتيوب',
'Behind the edit':'ورا المونتاج','A LITTLE INTRODUCTION':'تعريف بسيط','Creative work.':'شغل إبداعي.','Real connection.':'وتواصل حقيقي.',
'I’m Mohamed Eleraqy, a creative video editor and voice over artist. I enjoy shaping ideas into content that captures attention, communicates clearly, and leaves an impression.':'أنا محمد العراقي، مونتير فيديو ومعلق صوتي. بحب أحوّل الأفكار لمحتوى يشد الانتباه ويوصل بوضوح ويسيب أثر.',
'Have a project in mind?':'عندك مشروع في دماغك؟',
'My creative':'مهاراتي','skills.':'الإبداعية.','Two disciplines, one goal: make every story stand out.':'مجالين وهدف واحد: كل حكاية تبان.',
'Video Editing':'مونتاج الفيديو','Building engaging visual stories through thoughtful cuts, pacing, and creative direction.':'ببني حكايات بصرية مشوقة بقصات مدروسة وإيقاع مظبوط ورؤية إبداعية.','Cuts':'القص','Pacing':'الإيقاع','Creative direction':'الإخراج الإبداعي',
'Voice Over':'التعليق الصوتي','Adding personality and emotion to scripts with expressive, audience-focused voice performance.':'بدّي للنص شخصية وإحساس بأداء صوتي معبّر يناسب الجمهور.','Scripts':'النصوص','Expression':'التعبير','Audience focus':'مراعاة الجمهور',
'Software':'البرامج','& tools.':'والأدوات.','Professional editing':'مونتاج احترافي','Social content':'محتوى السوشيال','Motion design':'موشن ديزاين','Mobile editing':'مونتاج على الموبايل',
'Let’s make something':'يلا نعمل حاجة','great.':'مميزة.','Have an idea, a story, or a project? Let’s talk and bring it to life.':'عندك فكرة أو حكاية أو مشروع؟ كلمني ونحوّلها لحقيقة.','Start a conversation':'ابدأ المحادثة',
'Video editor & voice over artist.':'مونتير فيديو ومعلق صوتي.','Selected work':'أعمالي','Contact':'تواصل','Back to top':'ارجع لفوق','Mohamed Eleraqy. All rights reserved.':'محمد العراقي. كل الحقوق محفوظة.'
};
const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
for(let n;(n=w.nextNode());){
 const s=n.nodeValue,k=s.trim().replace(/\s+/g,' ');
 if(!k||n.parentElement.closest('script,.lang'))continue;
 const p=k.match(/^Creative Project (\d+)$/),v=p?'مشروع إبداعي '+p[1]:t[k];
 if(v)n.nodeValue=s.replace(s.trim(),()=>v);
}
})();

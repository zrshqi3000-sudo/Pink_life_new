import './style.css';
import { LocalNotifications } from '@capacitor/local-notifications';
import { Capacitor } from '@capacitor/core';

const KEY = 'pink-life-v1';
const defaults = { name: '', birthday: '', active: 'home', tasks: [], habits: [], goals: [], notes: [], events: [], selfcare: [], routines: [], finance: [], savings: [], vision: [], letters: [], reminders: { tasks:false, habits:false, events:false, dailyQuote:false, birthday:false, eventNotificationIds:[] }, theme: 'pink' };
let state;
try { state = { ...defaults, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; }
catch { state = { ...defaults }; }
const app = document.querySelector('#app');
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { toast('فضای ذخیره‌سازی دستگاه کافی نیست.'); } };
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const id = () => crypto.randomUUID?.() || String(Date.now() + Math.random());
const date = () => new Intl.DateTimeFormat('fa-IR-u-ca-persian', { weekday:'long', day:'numeric', month:'long' }).format(new Date());
const monthFmt = new Intl.DateTimeFormat('fa-IR-u-ca-persian',{month:'long',year:'numeric'});
const partsFmt = new Intl.DateTimeFormat('en-u-ca-persian',{year:'numeric',month:'numeric',day:'numeric'});
const weekdayFmt = new Intl.DateTimeFormat('fa-IR',{weekday:'long'});
const quoteSeeds = [
'قرار نیست هر روز عالی باشی؛ کافی‌ست با خودت صادق بمانی.','قدم‌های کوچک هم تو را از جایی که هستی جلوتر می‌برند.','استراحت بخشی از مسیر است، نه وقفه‌ای در ارزشمند بودنت.','لازم نیست همه‌چیز را همین امروز حل کنی.','به خودت فرصت بده تا در زمان خودت رشد کنی.','شروع دوباره نشانه‌ی شکست نیست؛ نشانه‌ی امید است.','تو حق داری آرامش را انتخاب کنی.','هر بار که ادامه می‌دهی، داری به خودت اعتماد می‌کنی.','مقایسه را کنار بگذار؛ مسیر تو متعلق به خودت است.','امروز می‌توانی فقط یک کار کوچک را به پایان برسانی.','اشتباه‌ها پایان راه نیستند؛ بخشی از یادگرفتن‌اند.','با خودت همان‌قدر مهربان باش که با عزیزانت هستی.','گاهی بهترین تصمیم، کمی مکث کردن است.','پیشرفت همیشه پرسر‌وصدا نیست؛ گاهی آرام و بی‌خبر اتفاق می‌افتد.','تو مجبور نیستی برای همه قابل‌فهم باشی.','هر روز فرصتی برای انتخابی تازه است.','به چیزهایی که از پسشان برآمدی هم نگاه کن.','قرار نیست همه‌ی بار دنیا روی دوش تو باشد.','مرز گذاشتن، راهی برای مراقبت از خودت است.','امروز را با یک نفس عمیق و یک تصمیم ساده شروع کن.','حتی آهسته رفتن هم بهتر از رها کردن خودت است.','به احساساتت گوش بده، اما اجازه نده هر لحظه فرمان بدهند.','تو می‌توانی هم خسته باشی و هم امیدوار.','برای خواسته‌هایت جا باز کن، حتی اگر قدم اول کوچک باشد.','لازم نیست کامل باشی تا دوست‌داشتنی و ارزشمند باشی.','هر نه گفتن به چیزی، می‌تواند یک بله به خودت باشد.','به خودت بابت تلاش‌هایی که کسی ندیده افتخار کن.','امروز قرار نیست دیروز را جبران کنی؛ فقط امروز را زندگی کن.','گاهی نظم یعنی انتخاب یک اولویت و کنار گذاشتن بقیه.','از مسیرت مراقبت کن، نه فقط از نتیجه‌اش.','تو اجازه داری نظرت را عوض کنی و راه تازه‌ای بسازی.','یک روز سخت، تعریف تمام زندگی تو نیست.','به جای سرزنش، از خودت بپرس چه چیزی کمکت می‌کند.','خوشحالی‌های کوچک را از قلم نینداز.','هر چیزی که رشد می‌کند، به زمان نیاز دارد.','به خودت ثابت کن که می‌توانی روی قول‌های کوچک بمانی.','آرامش تو هم به اندازه‌ی کارهایت اهمیت دارد.','گاهی شجاعت یعنی کمک خواستن.','به جای عجله، قدم بعدی را روشن کن.','تو از نوشتن یک صفحه‌ی تازه نمی‌ترسی؛ تجربه‌اش را داری.','امروز می‌توانی کمی بیشتر به خودت اعتماد کنی.','همه‌ی روزها قرار نیست پربازده باشند.','از خودت انتظار انسانی داشته باش، نه بی‌نقص.','چیزهای خوب را به تعویق نینداز؛ برایشان جا باز کن.','با هر انتخاب آگاهانه، به زندگی دلخواهت نزدیک‌تر می‌شوی.','اگر برنامه به هم ریخت، می‌توانی دوباره تنظیمش کنی.','برای تغییرهای بزرگ، لازم نیست قدم‌های بزرگی برداری.','به جای شمردن کمبودها، توانایی‌هایت را هم ببین.','امروز یک فرصت تازه برای مراقبت از ذهن و بدنت است.','تو می‌توانی از تجربه‌های سخت، شناخت بیشتری از خودت بسازی.','موفقیت فقط رسیدن نیست؛ ادامه دادن با حال بهتر هم هست.','به خودت اجازه بده از چیزهای ساده لذت ببری.','هر بار که اولویتت را انتخاب می‌کنی، زمانت را پس می‌گیری.','لازم نیست همه‌ی جواب‌ها را داشته باشی تا حرکت کنی.','برای خودت زندگی‌ای بساز که در آن جا برای نفس کشیدن باشد.','امروز می‌توانی به جای عجله، حضور را تمرین کنی.','هیچ قدم صادقی برای بهتر شدن بی‌ارزش نیست.','به آنچه در کنترل توست توجه کن و باقی را رها کن.','تو می‌توانی مهربان باشی و هم‌زمان محکم بایستی.','یک عادت خوب با تکرارهای کوچک جان می‌گیرد.','به خودت فرصت تجربه کردن بده.','هر روز لازم نیست شروعی بزرگ داشته باشد.','از موفقیت دیگران الهام بگیر، نه معیار قضاوت خودت.','گاهی ساده‌تر کردن برنامه، هوشمندانه‌ترین پیشرفت است.','امروز هم می‌توانی یک انتخاب همسو با خواسته‌هایت داشته باشی.','به نیازهایت بی‌تفاوت نباش.','قرار نیست برای استراحت کردن اول فرسوده شوی.','وقتی مسیر سخت شد، دلیل شروع کردنت را به یاد بیاور.','تو می‌توانی آهسته، پیوسته و با آرامش پیش بروی.','هر روز فرصتی است تا کمی بیشتر خودت را بشناسی.','به خودت بابت دوباره تلاش کردن فرصت بده.','زندگی فقط فهرست کارهای انجام‌شده نیست؛ لحظه‌ها را هم ببین.','امروز را با توقع کمتر و توجه بیشتر تجربه کن.'
];
const quoteOpeners = ['', 'یادت باشد، ', 'برای امروز، ', 'آرام به خودت بگو: ', 'یک یادآوری کوچک: ', 'این را با خودت مرور کن: '];
const dailyQuotes = quoteOpeners.flatMap(prefix=>quoteSeeds.map(line=>prefix+line));
function dailyQuote(dateValue=iso(new Date())){
 const d=new Date(dateValue+'T12:00:00'),start=new Date(d.getFullYear(),0,1);
 const day=Math.floor((d-start)/86400000);
 return dailyQuotes[((day%365)+365)%365];
}
const faDigits = n => new Intl.NumberFormat('fa-IR').format(n);
const iso = d => [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
const jalaliParts = d => Object.fromEntries(partsFmt.formatToParts(d).filter(x=>x.type!=='literal').map(x=>[x.type,Number(x.value)]));
function adjacentJalaliMonthDate(anchor,direction){
 const current=jalaliParts(anchor), probe=new Date(anchor);
 for(let i=0;i<40;i++){
  probe.setDate(probe.getDate()+direction);
  const next=jalaliParts(probe);
  if(next.year!==current.year||next.month!==current.month)return iso(probe);
 }
 return iso(anchor);
}
const weekdayIndex = d => ['شنبه','یکشنبه','دوشنبه','سه‌شنبه','چهارشنبه','پنجشنبه','جمعه'].indexOf(weekdayFmt.format(d));
function jalaliDateLabel(value){
 if(!value)return 'انتخاب تاریخ';
 const d=new Date(value+'T12:00:00');
 return new Intl.DateTimeFormat('fa-IR-u-ca-persian',{day:'numeric',month:'long',year:'numeric'}).format(d);
}
function pickerMarkup(name,value=''){
 const val=value||'';
 const start=val||iso(new Date());
 return '<div class="date-field"><input type="hidden" name="'+esc(name)+'" value="'+esc(val)+'" data-date-value="'+esc(name)+'"><button type="button" class="date-trigger" data-date-trigger="'+esc(name)+'"><span class="date-trigger-icon">▦</span><span class="date-trigger-copy"><small>انتخاب تاریخ</small><strong data-date-label="'+esc(name)+'">'+esc(jalaliDateLabel(val))+'</strong></span><span class="date-trigger-arrow">⌄</span></button><div class="date-picker-pop" data-date-pop="'+esc(name)+'" data-anchor="'+esc(start)+'" hidden></div></div>';
}
function pickerCalendar(name,anchorValue){
 const anchor=new Date(anchorValue+'T12:00:00'), target=jalaliParts(anchor), days=[];
 const scan=new Date(anchor);scan.setDate(scan.getDate()-20);
 for(let i=0;i<55;i++){const d=new Date(scan);d.setDate(scan.getDate()+i);const p=jalaliParts(d);if(p.year===target.year&&p.month===target.month)days.push({date:iso(d),day:p.day,weekday:weekdayIndex(d)});}
 const cells=[...Array(days[0]?.weekday??0).fill(null),...days];while(cells.length%7)cells.push(null);
 return '<div class="picker-head"><button type="button" data-picker-month="-1" data-picker-name="'+esc(name)+'">‹</button><strong>'+esc(monthFmt.format(anchor))+'</strong><button type="button" data-picker-month="1" data-picker-name="'+esc(name)+'">›</button></div><div class="picker-weekdays">'+['ش','ی','د','س','چ','پ','ج'].map(x=>'<span>'+x+'</span>').join('')+'</div><div class="picker-days">'+cells.map(d=>d?'<button type="button" data-picker-day="'+d.date+'" data-picker-name="'+esc(name)+'" class="'+(d.date===iso(new Date())?'today':'')+'">'+faDigits(d.day)+'</button>':'<i></i>').join('')+'</div><button type="button" class="picker-clear" data-picker-clear="'+esc(name)+'">پاک کردن تاریخ</button>';
}
let calendarAnchorDate = iso(new Date());
let selectedCalendarDate = iso(new Date());
function calendarPage(){
 const anchor=new Date(calendarAnchorDate+'T12:00:00');
 const target=jalaliParts(anchor), days=[];
 const scan=new Date(anchor); scan.setDate(scan.getDate()-20);
 for(let i=0;i<55;i++){const d=new Date(scan);d.setDate(scan.getDate()+i);const p=jalaliParts(d);if(p.year===target.year&&p.month===target.month)days.push({date:iso(d),day:p.day,weekday:weekdayIndex(d)});}
 const first=days[0]?.weekday??0, cells=[...Array(first).fill(null),...days];
 while(cells.length%7)cells.push(null);
 const monthName=monthFmt.format(anchor);
 const selected=selectedCalendarDate;
 const selectedEvents=(state.events||[]).filter(x=>x.date===selected);
 const selectedLabel=selected?new Intl.DateTimeFormat('fa-IR-u-ca-persian',{weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(new Date(selected+'T12:00:00')):'';
 const cellsHtml=cells.map(d=>{if(!d)return '<span class="calendar-day blank"></span>';const isToday=d.date===iso(new Date()),isSelected=d.date===selected;const has=(state.events||[]).some(x=>x.date===d.date);return '<button type="button" class="calendar-day '+(isToday?'today ':'')+(isSelected?'selected ':'')+(has?'has-event':'')+'" data-calendar-date="'+d.date+'"><span>'+faDigits(d.day)+'</span>'+(has?'<i></i>':'')+'</button>';}).join('');
 return heading('calendar','روزها و اتفاق‌هایی که دوست داری به خاطر بسپاری.')+
 '<section class="content-panel calendar-panel"><div class="calendar-toolbar"><button class="calendar-arrow" data-month="-1" aria-label="ماه قبل">‹</button><strong>'+esc(monthName)+'</strong><button class="calendar-arrow" data-month="1" aria-label="ماه بعد">›</button></div><div class="calendar-weekdays">'+['ش','ی','د','س','چ','پ','ج'].map(x=>'<span>'+x+'</span>').join('')+'</div><div class="calendar-grid">'+cellsHtml+'</div><div class="calendar-legend"><span><i></i> امروز</span><span><i></i> روز ثبت‌شده</span></div></section>'+
 '<section class="content-panel selected-day-panel"><div class="panel-heading"><div><span class="eyebrow">YOUR MOMENT</span><h2>'+esc(selectedLabel||'یک روز را انتخاب کن')+'</h2></div></div>'+
 (selectedEvents.length?'<div class="event-list">'+selectedEvents.map(x=>'<div class="event-row"><span class="event-dot"></span><span>'+esc(x.title)+'</span><button type="button" class="edit-btn" data-edit-event="'+x.id+'" aria-label="ویرایش مناسبت">✎</button><button type="button" class="remove-btn" data-remove="events" data-id="'+x.id+'">×</button></div>').join('')+'</div>':empty('برای این روز هنوز مناسبتی ثبت نکردی.'))+
 '<form class="event-form" data-form="events">'+pickerMarkup('date',selected)+'<input name="value" dir="rtl" maxlength="100" required placeholder="نام روز یا مناسبت..."><button class="add-btn">ثبت روز <span>＋</span></button></form></section>';
}


function routinesPage(){
 const routines=state.routines||[];
 const today=iso(new Date());
 const groups=[['morning','روتین صبح','شروع آرام و آگاهانه‌ی روز'],['evening','روتین شب','پایان روز با کمی رسیدگی به خودت'],['anytime','هر زمان','کارهایی که در هر ساعتی می‌توانی انجام بدهی']];
 const cards=groups.map(([key,label,sub])=>{
  const items=routines.filter(x=>x.period===key);
  return '<section class="content-panel routine-group"><div class="panel-heading"><div><span class="eyebrow">'+(key==='morning'?'GOOD MORNING':key==='evening'?'SLOW EVENING':'YOUR RHYTHM')+'</span><h2>'+label+'</h2><p class="routine-subtitle">'+sub+'</p></div><span class="routine-count">'+faDigits(items.filter(x=>(x.doneDates||[]).includes(today)).length)+' / '+faDigits(items.length)+'</span></div>'+
  (items.length?'<div class="routine-list">'+items.map(x=>{const done=(x.doneDates||[]).includes(today);return '<div class="routine-row '+(done?'routine-done':'')+'"><label><input type="checkbox" data-routine-toggle="'+x.id+'" '+(done?'checked':'')+'><span class="routine-check">✓</span><span class="routine-name">'+esc(x.title)+'</span></label><button class="remove-btn" data-remove="routines" data-id="'+x.id+'" aria-label="حذف روتین">×</button></div>';}).join('')+'</div>':empty('هنوز موردی برای این روتین نساختی.'))+'</section>';
 }).join('');
 return heading('routines','برای روزهایت ریتمی بساز که با زندگی خودت جور باشد.')+
 '<section class="content-panel routine-create"><div class="panel-heading"><div><span class="eyebrow">BUILD YOUR RHYTHM</span><h2>روتین تازه بساز</h2></div></div><form class="routine-form" data-form="routines"><input name="value" maxlength="100" required placeholder="مثلاً: ده دقیقه مطالعه یا مرتب‌کردن اتاق"><select name="period"><option value="morning">روتین صبح</option><option value="evening">روتین شب</option><option value="anytime">هر زمان</option></select>'+pickerMarkup('date')+'<button class="add-btn" type="submit">افزودن به روتین <span>＋</span></button></form></section>'+
 '<div class="routine-groups">'+cards+'</div>';
}

let selfcareSelectedDate=iso(new Date());
function selfcarePage(){
 const today=selfcareSelectedDate, todayLog=(state.selfcare||[]).find(x=>x.date===today);
 const moods=[['great','عالی','☀'],['good','خوب','☼'],['okay','معمولی','◒'],['low','بی‌حوصله','☁'],['hard','روز سختی دارم','☂']];
 const careItems=['نوشیدن آب کافی','غذای کامل و مقوی','کمی حرکت یا پیاده‌روی','استراحت و خواب کافی','چند دقیقه آرامش و تنفس','رسیدگی به پوست و بهداشت'];
 const selected=new Set(todayLog?.care||[]);
 const moodOptions=moods.map(([v,label,icon])=>'<label class="mood-option"><input type="radio" name="mood" value="'+v+'" '+(todayLog?.mood===v?'checked':'')+' required><span class="mood-symbol">'+icon+'</span><small>'+label+'</small></label>').join('');
 const careOptions=careItems.map((x,i)=>'<label class="care-option"><input type="checkbox" name="care" value="'+i+'" '+(selected.has(i)?'checked':'')+'><span class="care-check">✓</span><span>'+x+'</span></label>').join('');
 const history=[...(state.selfcare||[])].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,14);
 return heading('selfcare','حال خودت را ثبت کن؛ مراقبت‌های کوچک هم مهم‌اند.')+
 '<form class="selfcare-form" data-form="selfcare">'+pickerMarkup('date',todayLog?.date||today)+
 '<section class="content-panel mood-panel"><div class="panel-heading"><div><span class="eyebrow">HOW ARE YOU?</span><h2>امروز چه حسی داری؟</h2></div><span class="selfcare-date">'+esc(jalaliDateLabel(today))+'</span></div><div class="mood-options">'+moodOptions+'</div></section>'+
 '<section class="content-panel care-panel"><div class="panel-heading"><div><span class="eyebrow">GENTLE CARE</span><h2>امروز از خودت مراقبت کردی؟</h2></div></div><div class="care-options">'+careOptions+'</div></section>'+
 '<section class="content-panel care-note-panel"><label for="care-note">چیزی هست که بخواهی درباره‌ی امروزت بنویسی؟</label><textarea id="care-note" name="note" maxlength="700" placeholder="بدون قضاوت، حال و هوایت را بنویس...">'+esc(todayLog?.note||'')+'</textarea><button class="add-btn" type="submit">ذخیره‌ی حال امروز <span>♡</span></button></section></form>'+
 '<section class="selfcare-history"><div class="section-title"><div><span class="eyebrow">YOUR JOURNEY</span><h2>رد پای مراقبتت</h2></div></div>'+
 (history.length?'<div class="selfcare-history-list">'+history.map(x=>'<article class="selfcare-history-card"><div class="history-date">'+esc(new Intl.DateTimeFormat('fa-IR-u-ca-persian',{day:'numeric',month:'long'}).format(new Date(x.date+'T12:00:00')))+'<small>'+esc(moods.find(m=>m[0]===x.mood)?.[1]||'ثبت‌شده')+'</small></div><div class="history-progress"><span>'+faDigits((x.care||[]).length)+' مراقبت انجام‌شده</span><div><i style="width:'+Math.round((x.care||[]).length/careItems.length*100)+'%"></i></div></div><button class="remove-btn" data-remove="selfcare" data-id="'+x.id+'" aria-label="حذف ثبت">×</button>'+(x.note?'<p>'+esc(x.note)+'</p>':'')+'</article>').join('')+'</div>':empty('هنوز گزارشی ثبت نکردی. از همین امروز شروع کن.'))+'</section>';
}

const greet = () => { const h = new Date().getHours(); return h >= 5 && h < 11 ? 'صبح بخیر' : h >= 11 && h < 16 ? 'ظهر بخیر' : h >= 16 && h < 20 ? 'عصر بخیر' : 'شب بخیر'; };
function toast(msg) {
  let el = document.querySelector('.toast');
  if (!el) { el = document.createElement('div'); el.className = 'toast'; document.body.append(el); }
  el.textContent = msg; el.classList.add('visible');
  clearTimeout(toast.timer); toast.timer = setTimeout(() => el.classList.remove('visible'), 2300);
}
const nav = [['home','خانه','⌂'],['tasks','کارها','✓'],['habits','عادت‌ها','✳'],['goals','آرزوها','◇'],['journal','دفتر من','▤'],['timer','تایمر','◷'],['more','بیشتر','▦']];
const title = {home:'خانه‌ی من',tasks:'پلنر کارها',timer:'تایمر تمرکز',habits:'عادت‌های من',goals:'آرزوها و هدف‌ها',journal:'دفتر روزانه',more:'همه‌ی بخش‌ها',settings:'تنظیمات',calendar:'تقویم و روزهای خاص',selfcare:'مراقبت از خود',routines:'روتین‌های روزانه',finance:'مدیریت مالی',vision:'تابلوی آرزوها',achievements:'دستاوردها و چالش‌ها',reminders:'یادآوری‌ها و اعلان‌ها',themes:'تم‌های پینک لایف',letters:'نامه‌ای به آینده'};
function heading(k, sub) { return '<div class="page-heading"><span class="eyebrow">'+date()+'</span><h1>'+title[k]+'</h1><p>'+sub+'</p></div>'; }
function empty(msg) { return '<div class="empty"><span class="empty-flower">✳</span><p>'+msg+'</p></div>'; }
function home() {
 const pending = state.tasks.filter(x=>!x.done).length, done = state.tasks.length-pending;
 const pct = state.tasks.length ? Math.round(done/state.tasks.length*100) : 0;
 const birthday = state.birthday && state.birthday.slice(5)===iso(new Date()).slice(5);
 return `
 <section class="hero">
   <div class="hero-glow glow-a"></div><div class="hero-glow glow-b"></div><div class="hero-orbit"></div><div class="hogwarts-hero-wizard" aria-hidden="true"><span class="wizard-hair"></span><span class="wizard-face"><i></i><b></b><em></em></span><span class="wizard-scar"></span><span class="wizard-robe"></span><span class="wizard-scarf"></span><span class="wizard-wand"></span></div><div class="spider-hero-figure" aria-hidden="true"><span class="spider-mask"><i></i><b></b></span><span class="spider-torso"></span><span class="spider-arm spider-arm-left"></span><span class="spider-arm spider-arm-right"></span></div>
   <div class="hero-top"><span class="hero-date">${date()}</span><button class="round-btn" data-go="settings" aria-label="تنظیمات">⚙</button></div>
   <div class="hero-copy"><span class="hero-kicker">A LITTLE SPACE FOR YOU</span><h1>${greet()}${state.name ? '، '+esc(state.name) : ''}</h1><p>امروز، فرصت تازه‌ای برای شکوفا شدنه.</p></div>
   <div class="hero-bottom"><span>روزت رو با یک قدم کوچک شروع کن</span><button class="hero-add" data-go="tasks">＋</button></div>
 </section>
 ${birthday?'<div class="birthday">تولدت مبارک! امیدوارم سال تازه‌ی زندگی‌ات پر از اتفاق‌های روشن باشد. 🎂</div>':''}
 <div class="section-title"><div><span class="eyebrow">YOUR DAY</span><h2>نمای امروز</h2></div><span class="tiny-date">امروز</span></div>
 <div class="overview-grid">
  <article class="overview-card progress-card"><div class="progress-ring" style="--progress:${pct*3.6}deg"><div><strong>${pct}٪</strong><small>پیشرفت امروز</small></div></div><span class="card-foot">${done} کار انجام‌شده</span></article>
  <article class="overview-card"><span class="mini-icon pink-icon">✓</span><strong class="metric">${pending}</strong><span class="metric-label">کار باقی‌مانده</span><span class="card-foot">قدم بعدی منتظر توست</span></article>
  <article class="overview-card"><span class="mini-icon lilac-icon">✳</span><strong class="metric">${state.habits.length}</strong><span class="metric-label">عادت فعال</span><span class="card-foot">هر روز کمی بهتر</span></article>
 </div>
 <section class="content-panel">
  <div class="panel-heading"><div><span class="eyebrow">TO DO</span><h2>کارهای امروز</h2></div><button class="link-btn" data-go="tasks">همه‌ی کارها ←</button></div>
  ${state.tasks.length ? '<div class="task-list">'+state.tasks.slice(0,4).map(t=>'<label class="task-row"><input type="checkbox" data-task="'+t.id+'" '+(t.done?'checked':'')+'><span class="task-check"></span><span class="task-name '+(t.done?'is-done':'')+'">'+esc(t.title)+'</span></label>').join('')+'</div>' : empty('هنوز کاری ثبت نکردی. یک قدم کوچک اضافه کن.')}
 </section>
 <section class="content-panel home-quick-panel">
  <div class="panel-heading"><div><span class="eyebrow">A SMALL START</span><h2>از همین‌جا شروع کن</h2></div></div>
  <form class="add-form home-add-form" data-form="tasks"><input name="value" maxlength="120" required placeholder="یک کار کوچک برای امروز...">${pickerMarkup('date')}<button class="add-btn" aria-label="افزودن کار">＋</button></form>
  <div class="home-shortcuts">
   <button class="shortcut-chip" data-go="habits"><span>✳</span> عادت‌ها</button>
   <button class="shortcut-chip" data-go="goals"><span>◇</span> هدف‌ها</button>
   <button class="shortcut-chip" data-go="journal"><span>▤</span> دفتر روزانه</button>
  </div>
 </section>
 <section class="quote-panel"><span class="quote-mark">“</span><p>${esc(dailyQuote())}</p><small class="quote-day-label">جمله‌ی امروز · ${esc(date())}</small><span class="quote-line"></span></section>`;
}
function tasksPage(){
 const items=[...(state.tasks||[])].sort((a,b)=>(a.date||'').localeCompare(b.date||''));
 const today=iso(new Date()),done=items.filter(x=>x.done).length;
 const overdue=items.filter(x=>!x.done&&x.date&&x.date<today).length;
 const visible=items.filter(x=>{
  if(taskFilter==='today')return (x.date||today)===today;
  if(taskFilter==='upcoming')return !x.done&&(x.date||today)>today;
  if(taskFilter==='done')return !!x.done;
  if(taskFilter==='overdue')return !x.done&&x.date&&x.date<today;
  return true;
 });
 const form='<form class="add-form task-create-form" data-form="tasks"><input name="value" maxlength="120" required placeholder="مثلاً: ۲۰ دقیقه مطالعه"><div class="task-create-meta">'+pickerMarkup('date',today)+'<select name="priority" aria-label="اولویت"><option value="normal">اولویت عادی</option><option value="high">مهم</option><option value="low">کم‌اولویت</option></select></div><button class="add-btn">افزودن به برنامه <span>＋</span></button></form>';
 const filters=[['all','همه'],['today','امروز'],['upcoming','آینده'],['overdue','عقب‌افتاده'],['done','انجام‌شده']];
 const filterHtml=filters.map(([v,label])=>'<button type="button" class="task-filter '+(taskFilter===v?'active':'')+'" data-task-filter="'+v+'">'+label+(v==='overdue'&&overdue?' · '+faDigits(overdue):'')+'</button>').join('');
 const table=visible.length?'<div class="task-table-wrap"><table class="task-table"><thead><tr><th>وضعیت</th><th>عنوان کار</th><th>تاریخ</th><th>اولویت</th><th>مدیریت</th></tr></thead><tbody>'+visible.map(x=>'<tr class="'+(x.done?'task-table-done':'')+'"><td><input type="checkbox" data-task="'+x.id+'" '+(x.done?'checked':'')+' aria-label="تغییر وضعیت"></td><td><span class="task-table-title">'+esc(x.title)+'</span></td><td>'+esc(x.date?jalaliDateLabel(x.date):'بدون تاریخ')+'</td><td><span class="priority-pill priority-'+esc(x.priority||'normal')+'">'+({high:'مهم',normal:'عادی',low:'کم'}[x.priority||'normal'])+'</span></td><td><button type="button" class="soft-mini" data-edit-task="'+x.id+'">ویرایش</button> <button type="button" class="remove-btn" data-remove="tasks" data-id="'+x.id+'" aria-label="حذف">×</button></td></tr>').join('')+'</tbody></table></div>':empty(taskFilter==='overdue'?'هیچ کار عقب‌افتاده‌ای نداری. آفرین!':'برای این فیلتر کاری پیدا نشد. یک کار تازه اضافه کن.');
 return heading('tasks','برنامه‌ات را یک‌جا ببین، اولویت بده و قدم‌به‌قدم جلو برو.')+
 '<section class="task-summary-strip"><article><strong>'+faDigits(items.length)+'</strong><span>همه‌ی کارها</span></article><article><strong>'+faDigits(items.length-done)+'</strong><span>باقی‌مانده</span></article><article><strong>'+faDigits(done)+'</strong><span>انجام‌شده</span></article><article><strong>'+faDigits(overdue)+'</strong><span>عقب‌افتاده</span></article></section>'+
 '<section class="content-panel task-create-panel"><div class="panel-heading"><div><span class="eyebrow">PLAN YOUR DAY</span><h2>کار تازه‌ای به برنامه اضافه کن</h2></div></div>'+form+'</section>'+
 '<section class="task-workspace"><div class="task-workspace-head"><div><span class="eyebrow">YOUR PLANNER</span><h2>برنامه‌ی کارها</h2></div><span class="tiny-date">'+faDigits(visible.length)+' مورد</span></div><div class="task-filter-row">'+filterHtml+'</div><div class="content-panel task-table-panel">'+table+'</div></section>';
}
let taskFilter='all';
let habitMonthAnchor=iso(new Date());
function habitsPage(){
 const anchor=new Date(habitMonthAnchor+'T12:00:00'),target=jalaliParts(anchor),days=[];
 const first=new Date(anchor);
 for(let i=0;i<35;i++){const prev=new Date(first);prev.setDate(prev.getDate()-1);const p=jalaliParts(prev);if(p.year!==target.year||p.month!==target.month)break;first.setTime(prev.getTime());}
 for(let i=0;i<31;i++){const d=new Date(first);d.setDate(first.getDate()+i);const p=jalaliParts(d);if(p.year!==target.year||p.month!==target.month)break;days.push({date:iso(d),day:p.day,weekday:weekdayIndex(d)});}
 const todayParts=jalaliParts(new Date()),isCurrentMonth=todayParts.year===target.year&&todayParts.month===target.month;
 const daysRemaining=isCurrentMonth?Math.max(0,days.length-todayParts.day+1):0;
 const habits=state.habits||[],totalChecks=habits.reduce((n,h)=>n+(h.doneDates||[]).filter(x=>days.some(d=>d.date===x)).length,0),possible=habits.length*days.length,overall=possible?Math.round(totalChecks/possible*100):0;
 const monthlyHistory=Array.from({length:6},(_,offset)=>{
  const probe=new Date(anchor);probe.setDate(1);probe.setMonth(probe.getMonth()-offset);
  const p=jalaliParts(probe),monthDays=[];let cursor=new Date(probe);
  for(let n=0;n<35;n++){const prev=new Date(cursor);prev.setDate(prev.getDate()-1);const q=jalaliParts(prev);if(q.year!==p.year||q.month!==p.month)break;cursor=prev;}
  for(let n=0;n<31;n++){const d=new Date(cursor);d.setDate(cursor.getDate()+n);const q=jalaliParts(d);if(q.year!==p.year||q.month!==p.month)break;monthDays.push(iso(d));}
  const checks=habits.reduce((sum,h)=>sum+(h.doneDates||[]).filter(x=>monthDays.includes(x)).length,0),total=habits.length*monthDays.length;
  return {date:iso(probe),label:monthFmt.format(probe),checks,total,pct:total?Math.round(checks/total*100):0};
 });
 const dayHeaders=days.map(d=>'<th><span>'+faDigits(d.day)+'</span><small>'+['ش','ی','د','س','چ','پ','ج'][d.weekday]+'</small></th>').join('');
 const rows=habits.map(h=>{h.doneDates=h.doneDates||[];const count=days.filter(d=>h.doneDates.includes(d.date)).length,pct=days.length?Math.round(count/days.length*100):0;return '<tr><th class="habit-name-cell"><div><strong>'+esc(h.title)+'</strong><small>'+faDigits(count)+' از '+faDigits(days.length)+' روز</small><div class="habit-mini-track"><i style="width:'+pct+'%"></i></div></div><button class="remove-btn" data-remove="habits" data-id="'+h.id+'" aria-label="حذف عادت">×</button></th>'+days.map(d=>'<td><label class="habit-day-check"><input type="checkbox" data-habit-day="'+h.id+'" data-date="'+d.date+'" '+(h.doneDates.includes(d.date)?'checked':'')+' aria-label="'+esc(h.title)+'، '+faDigits(d.day)+'"><span></span></label></td>').join('')+'</tr>';}).join('');
 return heading('habits','هر عادت را یک‌بار بساز؛ در طول ماه فقط خانه‌ی همان روز را تیک بزن.')+
 '<section class="habit-month-toolbar"><button type="button" data-habit-month="-1">ماه قبل</button><strong>'+esc(monthFmt.format(anchor))+'</strong><button type="button" data-habit-month="1">ماه بعد</button></section>'+
 '<section class="habit-month-summary"><div class="habit-main-ring" style="--ring-value:'+overall*3.6+'deg"><div><strong>'+faDigits(overall)+'٪</strong><small>پیشرفت ماه</small></div></div><div class="habit-summary-copy"><span class="eyebrow">YOUR MONTHLY RHYTHM</span><h2>'+faDigits(totalChecks)+' <small>تیک از '+faDigits(possible)+'</small></h2><p>'+faDigits(habits.length)+' عادت فعال · '+faDigits(days.length)+' روز در این ماه</p><strong class="habit-days-left">'+(isCurrentMonth?faDigits(daysRemaining)+' روز تا پایان ماه':(target.year<todayParts.year||(target.year===todayParts.year&&target.month<todayParts.month)?'این ماه به پایان رسیده':faDigits(days.length)+' روز در این ماه'))+'</strong></div></section>'+
 '<form class="add-form habit-create-form" data-form="habits"><input name="value" maxlength="100" required placeholder="عادت تازه، مثلاً نوشیدن ۸ لیوان آب"><button class="add-btn">ساخت عادت <span>＋</span></button></form>'+
 (habits.length?'<section class="content-panel habit-table-panel"><div class="habit-table-scroll"><table class="habit-month-table"><thead><tr><th class="habit-sticky-head">عادت‌ها</th>'+dayHeaders+'</tr></thead><tbody>'+rows+'</tbody></table></div><p class="habit-table-hint">برای دیدن روزهای بعد، جدول را به چپ و راست بکش.</p></section>':empty('اولین عادتت را فقط یک‌بار بساز؛ جدول ماهانه‌ات اینجا شکل می‌گیرد.'))+
 (habits.length?'<section class="habit-progress-section"><div class="section-title"><div><span class="eyebrow">HABIT INSIGHTS</span><h2>پیشرفت هر عادت</h2></div></div><div class="habit-progress-grid">'+habits.map(h=>{const count=days.filter(d=>(h.doneDates||[]).includes(d.date)).length,pct=days.length?Math.round(count/days.length*100):0;return '<article class="habit-progress-card"><div class="habit-progress-ring" style="--ring-value:'+pct*3.6+'deg"><strong>'+faDigits(pct)+'٪</strong></div><div><b>'+esc(h.title)+'</b><small>'+faDigits(count)+' روز انجام‌شده</small></div></article>';}).join('')+'</div></section><section class="habit-history-section"><div class="section-title"><div><span class="eyebrow">YOUR MONTHLY STORY</span><h2>گزارش ماه‌های اخیر</h2></div></div><div class="habit-history-grid">'+monthlyHistory.map(m=>'<button type="button" class="habit-history-card" data-habit-history="'+m.date+'"><span>'+esc(m.label)+'</span><div class="habit-history-track"><i style="width:'+m.pct+'%"></i></div><strong>'+faDigits(m.pct)+'٪</strong><small>'+faDigits(m.checks)+' از '+faDigits(m.total)+' تیک</small></button>').join('')+'</div></section>':'');
}
function listPage(k) {
 if(k==='tasks')return tasksPage();
 if(k==='habits')return habitsPage();
 const data=state[k],form='<form class="add-form" data-form="'+k+'"><input name="value" maxlength="120" required placeholder="مثلاً: یادگیری یک مهارت تازه"><button class="add-btn">افزودن <span>＋</span></button></form>';
 const rows=data.map(x=>'<div class="data-row"><span class="row-flower">✳</span><span class="task-name">'+esc(x.title)+'</span><button class="remove-btn" data-remove="'+k+'" data-id="'+x.id+'" aria-label="حذف">×</button></div>').join('');
 return heading(k,'آرزوهایت را بنویس تا مسیرشان پیدا شود.')+form+(rows?'<div class="content-panel data-list">'+rows+'</div>':empty('هدفت را اینجا ثبت کن.'));
}

let journalShowArchive=false,journalQuery='';
function journal() {
 const all=state.notes||[],visible=all.filter(n=>!!n.archived===journalShowArchive&&(!journalQuery||((n.body||'')+' '+(n.category||'')).toLocaleLowerCase().includes(journalQuery.toLocaleLowerCase())));
 const cards=[...visible].sort((a,b)=>(b.date||'').localeCompare(a.date||'')).map(n=>'<article class="note-card journal-entry">'+(n.image?'<img class="journal-photo" src="'+n.image+'" alt="تصویر یادداشت">':'')+'<div class="journal-entry-head"><span class="journal-category">'+esc(n.category||'روزمره')+'</span><small>'+esc(n.date?jalaliDateLabel(n.date):'')+'</small></div><p>'+esc(n.body)+'</p><div class="journal-entry-actions"><button type="button" data-archive-note="'+n.id+'">'+(n.archived?'بازگرداندن به دفتر':'انتقال به آرشیو')+'</button><button type="button" class="remove-btn" data-remove="notes" data-id="'+n.id+'" aria-label="حذف یادداشت">×</button></div></article>').join('');
 return heading('journal','چند خط برای خودت، بدون قضاوت و عجله.')+
 '<form class="journal-form" data-form="notes"><label class="journal-field-label">یادداشت تازه</label><textarea name="value" maxlength="3000" required placeholder="امروز چه چیزی در ذهنت می‌گذرد؟"></textarea><div class="journal-form-row"><label>دسته‌بندی<select name="category"><option>روزمره</option><option>احساسات</option><option>خاطره</option><option>قدردانی</option><option>ایده‌ها</option><option>هدف‌ها</option></select></label>'+pickerMarkup('date',iso(new Date()))+'</div><label class="journal-photo-pick"><span>＋</span><strong>افزودن عکس به یادداشت</strong><small>حداکثر ۱ مگابایت</small><input type="file" name="image" accept="image/*"></label><button class="add-btn" type="submit">ثبت در دفتر <span>＋</span></button></form>'+
 '<section class="journal-entries"><div class="journal-tools"><input type="search" data-journal-search placeholder="جست‌وجو در نوشته‌ها..." value="'+esc(journalQuery)+'"><button type="button" data-journal-archive>'+ (journalShowArchive?'نمایش دفتر اصلی':'مشاهده‌ی آرشیو')+' ('+faDigits(all.filter(n=>!!n.archived===!journalShowArchive).length)+')</button></div>'+
 (cards?'<div class="notes">'+cards+'</div>':empty(journalShowArchive?'آرشیوت فعلاً خالی است.':'هنوز چیزی در دفترت ننوشته‌ای.'))+'</section>';
}

function financePage(){
 const records=state.finance||[];
 const income=records.filter(x=>x.type==='income').reduce((n,x)=>n+Number(x.amount||0),0);
 const expense=records.filter(x=>x.type==='expense').reduce((n,x)=>n+Number(x.amount||0),0);
 const money=n=>faDigits(Math.round(n).toLocaleString('en-US'));
 const categories=['خوراک و نوشیدنی','خرید و پوشاک','رفت‌وآمد','خانه و قبض‌ها','سلامت و مراقبت','آموزش','تفریح','حقوق و درآمد','پس‌انداز','سایر'];
 const rows=[...records].sort((a,b)=>(b.date||'').localeCompare(a.date||'')).map(x=>'<article class="finance-row"><span class="finance-kind '+x.type+'">'+(x.type==='income'?'＋':'−')+'</span><div class="finance-detail"><strong>'+esc(x.title||x.category)+'</strong><small>'+esc(x.category)+' · '+esc(jalaliDateLabel(x.date))+'</small></div><b class="'+x.type+'">'+(x.type==='income'?'+':'−')+money(x.amount)+' <small>تومان</small></b><button class="remove-btn" data-remove="finance" data-id="'+x.id+'" aria-label="حذف تراکنش">×</button></article>').join('');
  const savings=state.savings||[];
  const savingCards=savings.map(g=>{const target=Math.max(0,Number(g.target)||0),saved=Math.max(0,Number(g.saved)||0),pct=target?Math.min(100,Math.round(saved/target*100)):0;return '<article class="saving-goal-card"><div class="saving-goal-head"><div><small>هدف پس‌انداز</small><h3>'+esc(g.title)+'</h3></div><button type="button" class="remove-btn" data-remove="savings" data-id="'+g.id+'" aria-label="حذف هدف پس‌انداز">×</button></div><div class="saving-goal-amounts"><strong>'+money(saved)+' <small>تومان</small></strong><span>از '+money(target)+' تومان</span></div><div class="saving-progress"><i style="width:'+pct+'%"></i></div><div class="saving-goal-foot"><span>'+faDigits(pct)+'٪ تکمیل‌شده</span><button type="button" class="soft-mini" data-saving-add="'+g.id+'">＋ افزودن پس‌انداز</button></div></article>';}).join('');
 return heading('finance','با آگاهی از جریان پولت، برای خواسته‌هایت جا باز کن.')+
 '<section class="finance-balance"><span class="eyebrow">YOUR BALANCE</span><small>مانده‌ی ثبت‌شده</small><strong>'+money(income-expense)+' <em>تومان</em></strong><div class="finance-balance-meta"><span>درآمد: '+money(income)+'</span><span>هزینه: '+money(expense)+'</span></div></section>'+
 '<div class="finance-stats"><article class="finance-stat income-stat"><small>کل درآمد</small><strong>＋ '+money(income)+'</strong><span>تومان</span></article><article class="finance-stat expense-stat"><small>کل هزینه</small><strong>− '+money(expense)+'</strong><span>تومان</span></article></div>'+
 '<section class="content-panel finance-form-panel"><div class="panel-heading"><div><span class="eyebrow">NEW TRANSACTION</span><h2>ثبت تراکنش</h2></div></div><form class="finance-form" data-form="finance"><div class="finance-type"><label><input type="radio" name="type" value="expense" checked><span>هزینه</span></label><label><input type="radio" name="type" value="income"><span>درآمد</span></label></div><label>مبلغ به تومان<input name="value" type="number" min="1" step="1" inputmode="numeric" required placeholder="مثلاً ۲۵۰۰۰۰"></label><label>عنوان<input name="title" maxlength="70" placeholder="مثلاً خرید هفتگی"></label><label>دسته‌بندی<select name="category">'+categories.map(x=>'<option>'+x+'</option>').join('')+'</select></label><label>تاریخ</label>'+pickerMarkup('date',iso(new Date()))+'<button class="add-btn" type="submit">ثبت تراکنش <span>＋</span></button></form></section>'+
 '<section class="finance-savings"><div class="section-title"><div><span class="eyebrow">SAVE FOR SOMETHING</span><h2>هدف‌های پس‌انداز</h2></div><span class="tiny-date">'+faDigits(savings.length)+' هدف</span></div><form class="saving-create-form" data-form="savings"><label>برای چه چیزی پس‌انداز می‌کنی؟<input name="title" maxlength="70" required placeholder="مثلاً خرید لپ‌تاپ"></label><div class="saving-form-amounts"><label>مبلغ هدف به تومان<input name="target" type="number" min="1" step="1" inputmode="numeric" required placeholder="مثلاً ۵۰۰۰۰۰۰۰"></label><label>مبلغی که کنار گذاشتی<input name="saved" type="number" min="0" step="1" inputmode="numeric" value="0"></label></div><button class="add-btn" type="submit">ساخت هدف پس‌انداز <span>＋</span></button></form>'+(savingCards?'<div class="saving-goal-list">'+savingCards+'</div>':empty('هنوز هدف پس‌اندازی نساختی. اولین هدفت را اینجا ثبت کن.'))+'</section>'+
  '<section class="finance-history"><div class="section-title"><div><span class="eyebrow">MONEY FLOW</span><h2>تراکنش‌های اخیر</h2></div><span class="tiny-date">'+faDigits(records.length)+' مورد</span></div>'+(rows?'<div class="content-panel finance-list">'+rows+'</div>':empty('هنوز درآمد یا هزینه‌ای ثبت نکردی.'))+'</section>';
}


function visionPage(){
 const items=state.vision||[];
 const cards=[...items].reverse().map(x=>'<article class="vision-card">'+(x.image?'<img class="vision-image" src="'+x.image+'" alt="'+esc(x.title)+'">':'<div class="vision-art"><span>✧</span></div>')+'<div class="vision-card-body"><small>'+esc(x.date?jalaliDateLabel(x.date):'بدون تاریخ')+'</small><h3>'+esc(x.title)+'</h3>'+(x.note?'<p>'+esc(x.note)+'</p>':'')+'<button class="remove-btn" data-remove="vision" data-id="'+x.id+'" aria-label="حذف آرزو">×</button></div></article>').join('');
 return heading('vision','تصویرها و خواسته‌هایی که می‌خواهی به زندگی‌ات نزدیک‌ترشان کنی.')+
 '<section class="content-panel vision-create"><div class="panel-heading"><div><span class="eyebrow">DREAM IT · PLAN IT</span><h2>آرزوی تازه‌ات را ثبت کن</h2></div></div><form class="vision-form" data-form="vision"><label>عنوان آرزو<input name="title" maxlength="80" required placeholder="مثلاً سفر به یک شهر تازه"></label><label>توضیحات یا قدم اول<textarea name="note" maxlength="700" placeholder="چرا این آرزو برایت مهم است؟ اولین قدمت چیست؟"></textarea></label><label class="vision-upload"><span>＋</span><strong>افزودن تصویر</strong><small>یک عکس از گالری انتخاب کن، حداکثر ۱٫۵ مگابایت</small><input type="file" name="image" accept="image/*"></label>'+pickerMarkup('date',iso(new Date()))+'<button class="add-btn" type="submit">ثبت در تابلوی آرزوها <span>✧</span></button></form></section>'+
 '<section class="vision-board"><div class="section-title"><div><span class="eyebrow">YOUR VISION</span><h2>چیزهایی که به سویشان می‌روی</h2></div><span class="tiny-date">'+faDigits(items.length)+' آرزو</span></div>'+(cards?'<div class="vision-grid">'+cards+'</div>':empty('اولین آرزویت را ثبت کن و به آن یک جای مشخص بده.'))+'</section>';
}


function achievementsPage(){
 const routines=state.routines||[],notes=state.notes||[],selfcare=state.selfcare||[];
 const doneTasks=(state.tasks||[]).filter(x=>x.done).length;
 const routineDates=[...new Set(routines.flatMap(x=>x.doneDates||[]))].sort();
 const routineChecks=routines.reduce((n,x)=>n+(x.doneDates||[]).length,0);
 const goals=(state.goals||[]).length,habits=(state.habits||[]).length;
 const badges=[
  ['first-task','اولین قدم','اولین کاری که ثبت کردی را انجام بده.',doneTasks>=1,'✓'],
  ['five-tasks','پنج قدم کوچک','۵ کار را به پایان برسان.',doneTasks>=5,'✦'],
  ['goal-setter','رویاپرداز','اولین هدف را ثبت کن.',goals>=1,'◇'],
  ['habit-builder','سازنده‌ی عادت','۳ عادت برای خودت بساز.',habits>=3,'✳'],
  ['journal-writer','اهل نوشتن','اولین یادداشتت را ثبت کن.',notes.length>=1,'▤'],
  ['self-care','مراقب خودت','۳ روز گزارش مراقبت ثبت کن.',selfcare.length>=3,'♡'],
  ['steady-rhythm','ریتم پیوسته','۱۰ بار یکی از روتین‌هایت را انجام بده.',routineChecks>=10,'◷'],
  ['vision-maker','تصویرگر آینده','اولین آرزو را به تابلویت اضافه کن.',(state.vision||[]).length>=1,'✧']
 ];
 const unlocked=badges.filter(x=>x[3]).length;
 const today=new Date();today.setHours(12,0,0,0);
 const day=today.getDay(),weekStart=new Date(today);weekStart.setDate(today.getDate()-((day+6)%7));
 const weekDates=Array.from({length:7},(_,i)=>{const d=new Date(weekStart);d.setDate(weekStart.getDate()+i);return iso(d);});
 const inWeek=d=>weekDates.includes(d);
 const routineWeek=new Set(routines.flatMap(x=>(x.doneDates||[]).filter(inWeek))).size;
 const careWeek=new Set(selfcare.map(x=>x.date).filter(inWeek)).size;
 const journalWeek=notes.filter(x=>!x.archived&&inWeek(x.date)).length;
 const challenges=[
  ['ریتم این هفته','در ۴ روز مختلف، یک روتین را انجام بده.',routineWeek,4,'روز'],
  ['مهربانی با خودت','در ۳ روز این هفته مراقبت از خودت را ثبت کن.',careWeek,3,'روز'],
  ['چند خط برای خودت','این هفته ۲ یادداشت در دفترت بنویس.',journalWeek,2,'یادداشت']
 ];
 const challengeCards=challenges.map((x,i)=>{const pct=Math.min(100,Math.round(x[2]/x[3]*100));return '<article class="challenge-card"><div class="challenge-top"><span class="challenge-number">۰'+(i+1)+'</span><span class="challenge-state '+(pct>=100?'complete':'')+'">'+(pct>=100?'تکمیل شد':'در حال انجام')+'</span></div><h3>'+x[0]+'</h3><p>'+x[1]+'</p><div class="challenge-progress"><i style="width:'+pct+'%"></i></div><small>'+faDigits(x[2])+' از '+faDigits(x[3])+' '+x[4]+'</small></article>';}).join('');
 const badgeCards=badges.map(x=>'<article class="achievement-badge '+(x[3]?'earned':'locked')+'"><span class="badge-symbol">'+x[4]+'</span><strong>'+x[1]+'</strong><small>'+(x[3]?'به دست آمده':x[2])+'</small></article>').join('');
 return heading('achievements','پیشرفت‌های کوچک تو ارزش دیده‌شدن دارند.')+
 '<section class="achievement-summary"><span class="eyebrow">YOUR PROGRESS</span><strong>'+faDigits(unlocked)+' <small>از '+faDigits(badges.length)+' نشان</small></strong><div class="achievement-track"><i style="width:'+(unlocked/badges.length*100)+'%"></i></div><p>هر نشان، یادگاری یک قدم واقعی است.</p></section>'+
 '<section class="achievement-section"><div class="section-title"><div><span class="eyebrow">WEEKLY QUESTS</span><h2>چالش‌های این هفته</h2></div></div><div class="challenge-grid">'+challengeCards+'</div></section>'+
 '<section class="achievement-section"><div class="section-title"><div><span class="eyebrow">MILESTONES</span><h2>نشان‌های تو</h2></div><span class="tiny-date">'+faDigits(unlocked)+' بازشده</span></div><div class="achievement-grid">'+badgeCards+'</div></section>';
}


function remindersPage(){
 const r={...defaults.reminders,...(state.reminders||{})};
 const options=[['tasks','کارهای روزانه','هر روز ساعت ۸ صبح'],['habits','پیگیری عادت‌ها','هر روز ساعت ۸ شب'],['events','مناسبت‌ها و رویدادها','روز رویداد، ساعت ۹ صبح'],['dailyQuote','جمله‌ی روزانه','هر روز ساعت ۹ صبح'],['birthday','تبریک تولد','روز تولدت، ساعت ۹ صبح']];
 return heading('reminders','یادآوری‌های آرام و به‌موقع، برای چیزهایی که برایت مهم‌اند.')+
 '<section class="content-panel reminder-panel"><div class="panel-heading"><div><span class="eyebrow">GENTLE REMINDERS</span><h2>یادآوری‌های پینک لایف</h2><p>هر یادآوری را جداگانه روشن یا خاموش کن.</p></div></div>'+
 '<form id="reminder-settings" class="reminder-form"><div class="reminder-options">'+options.map(([k,t,desc])=>'<label class="reminder-option"><span><strong>'+t+'</strong><small>'+desc+'</small></span><input type="checkbox" name="'+k+'" '+(r[k]?'checked':'')+'><i></i></label>').join('')+'</div><button class="add-btn" type="submit">ذخیره‌ی تنظیمات یادآوری</button></form></section>'+
 '<p class="reminder-note">زمان هر یادآوری از قبل تنظیم شده و قابل تغییر نیست. برای نمایش اعلان‌ها در اندروید، اجازه‌ی اعلان‌ها باید از طرف خودت تأیید شود.</p>';
}
async function applyReminders(){
 const r={...defaults.reminders,...(state.reminders||{})};
 if(!Capacitor.isNativePlatform()) { toast('اعلان‌های زمان‌بندی‌شده در نسخه‌ی نصب‌شده‌ی اندروید فعال می‌شوند.'); return; }
 try{
  const permission=await LocalNotifications.checkPermissions();
  const granted=permission.display==='granted'?permission:await LocalNotifications.requestPermissions();
  if(granted.display!=='granted'){toast('اجازه‌ی اعلان‌ها داده نشد. از تنظیمات گوشی هم می‌توانی فعالش کنی.');return;}
  const oldEventIds=Array.isArray(r.eventNotificationIds)?r.eventNotificationIds:[];
  await LocalNotifications.cancel({notifications:[{id:7101},{id:7102},{id:7103},{id:7104},{id:7105},{id:7106},...Array.from({length:365},(_,i)=>({id:7300+i})),...oldEventIds.map(id=>({id}))]});
  const notifications=[];
  const daily=(id,title,body,hour,minute=0)=>notifications.push({id,title,body,schedule:{on:{hour,minute},allowWhileIdle:true}});
  if(r.tasks)daily(7101,'وقت کارهای کوچکت رسیده','یک قدم کوچک هم می‌تواند روزت را جلو ببرد. 🌷',8);
  if(r.habits)daily(7102,'به عادت‌هایت سر بزن','برای ساختن تداوم، همین امروز کافی است.',20);
  if(r.dailyQuote){
   const now=new Date(),start=new Date(now.getFullYear(),now.getMonth(),now.getDate(),9,0,0);
   if(start<=now)start.setDate(start.getDate()+1);
   const dayIndex=Math.floor((start-new Date(start.getFullYear(),0,1))/86400000);
   for(let i=0;i<365;i++){const at=new Date(start);at.setDate(start.getDate()+i);notifications.push({id:7300+i,title:'جمله‌ی امروز پینک لایف',body:dailyQuotes[(dayIndex+i)%365],schedule:{at,allowWhileIdle:true}});}
  }
  if(r.events){
   const futureEvents=(state.events||[]).filter(x=>x.date&&x.date>=iso(new Date())).slice(0,200);
   r.eventNotificationIds=futureEvents.map((x,i)=>7400+i);
   futureEvents.forEach((event,i)=>{
    const [y,mo,d]=event.date.split('-').map(Number),at=new Date(y,mo-1,d,9,0,0);
    if(at>new Date())notifications.push({id:7400+i,title:'امروز یک مناسبت داری',body:event.title,schedule:{at,allowWhileIdle:true}});
   });
  }else r.eventNotificationIds=[];
  if(r.birthday&&state.birthday){
   const b=new Date(state.birthday+'T12:00:00'),now=new Date(),next=new Date(now.getFullYear(),b.getMonth(),b.getDate(),9,0,0);
   if(next<=now)next.setFullYear(next.getFullYear()+1);
   notifications.push({id:7104,title:(state.name?state.name+'، ':'')+'تولدت مبارک! 🎂',body:'پینک لایف امروز را به افتخار تو جشن می‌گیرد.',schedule:{at:next,allowWhileIdle:true}});
  }
  state.reminders=r;save();
  if(notifications.length)await LocalNotifications.schedule({notifications});
  toast('تنظیمات یادآوری ذخیره شد.');
 }catch(err){console.error(err);toast('زمان‌بندی اعلان‌ها انجام نشد. نسخه‌ی اندروید و مجوز اعلان را بررسی کن.');}
}
function more() {
 const items=[['calendar','تقویم و روزهای خاص','▦'],['selfcare','مراقبت از خود','♡'],['routines','روتین‌های روزانه','◷'],['finance','مدیریت مالی','◈'],['vision','تابلوی آرزوها','✧'],['achievements','دستاوردها و چالش‌ها','🏅'],['reminders','یادآوری‌ها و اعلان‌ها','◷'],['themes','انتخاب تم و دنیای بصری','✧'],['letters','نامه‌ای به آینده','✉'],['settings','تنظیمات و پشتیبان‌گیری','⚙'],['timer','تایمر تمرکز','◷']];
 return heading('more','هر چیزی که برای زندگی روزمره‌ات نیاز داری.')+'<div class="more-grid">'+items.map(x=>'<button class="more-tile" data-go="'+x[0]+'"><span>'+x[2]+'</span><strong>'+x[1]+'</strong><b>←</b></button>').join('')+'</div>';
}

const themeCatalog=[
['pink','پینک لایف','امضای اصلی','صورتی لطیف و شیشه‌های درخشان','pink'],
['desert-gold','کویر طلایی','طبیعت','شن‌های گرم و افق طلایی','desert'],
['velvet-forest','جنگل مخملی','طبیعت','مه جنگل و نور لابه‌لای برگ‌ها','forest'],
['noir-luxe','نوآر لوکس','لوکس','مشکی عمیق و فلز شامپاینی','noir'],
['cyber-neon','سایبر نئون','فانتزی','شهر آینده و خطوط نور الکتریکی','cyber'],
['polar-ice','یخ قطبی','طبیعت','یخ شفاف و کریستال‌های سرد','ice'],
['dark-academia','دارک آکادمیا','ادبی','کتابخانه‌ی قدیمی و چوب تیره','academia'],
['copper-clay','سفال و مس','هنری','بافت سفال دست‌ساز و مس گرم','clay'],
['citrus','مرکبات','شاد','زرد لیمویی و نارنجی تابستانی','citrus'],
['orchid','ارکیده','گل‌ها','بنفش گلبرگ‌ها و باغ سپیده‌دم','orchid'],
['deep-ocean','اعماق اقیانوس','طبیعت','آبی اقیانوسی و نور زیر آب','ocean'],
['disney-castle','قلعه‌ی جادویی دیزنی','جهان داستانی','قلعه‌ی افسانه‌ای و آسمان ستاره‌باران','disney'],
['hogwarts','هاگوارتز','جهان داستانی','سنگ‌های باستانی و پنجره‌های گوتیک','hogwarts'],
['gotham','شوالیه‌ی گاتهام','جهان داستانی','خط آسمان گاتهام و نورافکن شبانه','gotham'],
['spider-city','شهر تارها','جهان داستانی','آسمان‌خراش‌های نیویورک و شبکه‌ی تار','spider'],
['football','استادیوم','ورزشی','چمن مسابقه و نورافکن‌های استادیوم','football'],
['lavender','اسطوخودوس','آرام','بنفش مه‌آلود و نور عصرگاهی','lavender']
].map(([id,name,kind,desc,art])=>({id,name,kind,desc,art}));
function themesPage(){
 const groups=[['جهان‌های داستانی',themeCatalog.filter(t=>t.kind==='جهان داستانی')],['ده تم هنری قبلی',themeCatalog.filter(t=>['طبیعت','لوکس','فانتزی','ادبی','هنری','شاد','گل‌ها'].includes(t.kind))],['سایر تم‌ها',themeCatalog.filter(t=>['امضای اصلی','ورزشی','آرام'].includes(t.kind))]];
 return heading('themes','ظاهر پینک لایف را به دنیایی که دوست داری تبدیل کن.')+'<section class="theme-intro"><span class="eyebrow">YOUR OWN UNIVERSE</span><h2>هر تم، یک جهان کامل</h2><p>پس‌زمینه، کارت‌ها، منوها، دکمه‌ها و جزئیات صفحات با هم هماهنگ می‌شوند.</p></section>'+groups.map(([label,items])=>'<section class="theme-section"><div class="section-title"><div><span class="eyebrow">PINK LIFE WORLDS</span><h2>'+label+'</h2></div></div><div class="theme-grid">'+items.map(t=>'<button type="button" class="theme-card theme-art-'+t.art+(state.theme===t.id?' selected':'')+'" data-theme-choice="'+t.id+'"><span class="theme-artwork"><i></i><b></b><em></em><span class="spider-card-figure" aria-hidden="true"><i></i><b></b></span></span><span class="theme-card-copy"><small>'+t.kind+'</small><strong>'+t.name+'</strong><span>'+t.desc+'</span></span><span class="theme-select">'+(state.theme===t.id?'فعال است':'انتخاب تم')+'</span></button>').join('')+'</div></section>').join('');
}


function lettersPage(){
 const today=iso(new Date()), letters=[...(state.letters||[])].sort((a,b)=>a.openDate.localeCompare(b.openDate));
 const cards=letters.map(x=>{
  const unlocked=x.openDate<=today;
  return '<article class="future-letter '+(unlocked?'unlocked':'locked')+'"><div class="future-letter-top"><span class="future-seal">'+(unlocked?'✉':'✧')+'</span><span class="future-letter-date">'+(unlocked?'زمان بازشدن رسیده':'تا روز موعود محفوظ')+' · '+esc(jalaliDateLabel(x.openDate))+'</span></div><h3>'+(unlocked?esc(x.title||'نامه‌ای از گذشته'):'نامه‌ای برای آینده‌ی تو')+'</h3>'+(unlocked?'<p class="future-letter-body">'+esc(x.body).replace(/\\n/g,'<br>')+'</p>':'<p class="future-letter-hidden">محتوای نامه تا تاریخ انتخاب‌شده پنهان می‌ماند.</p>')+'<div class="future-letter-actions">'+(unlocked?'<span class="letter-ready">آماده‌ی خواندن</span>':'<span class="letter-lock">قفل تا موعد</span>')+'<button type="button" class="remove-btn" data-remove="letters" data-id="'+x.id+'" aria-label="حذف نامه">×</button></div></article>';
 }).join('');
 return heading('letters','حرف‌هایی که امروز می‌نویسی، در روزی از آینده به دست خودت می‌رسند.')+
 '<section class="content-panel future-letter-compose"><div class="panel-heading"><div><span class="eyebrow">A NOTE TO YOUR FUTURE SELF</span><h2>برای خودِ آینده‌ات بنویس</h2></div></div><form class="future-letter-form" data-form="letters"><label>عنوان نامه<input name="title" maxlength="80" placeholder="مثلاً: برای من در سال بعد"></label><label>متن نامه<textarea name="value" maxlength="5000" required placeholder="هر چیزی که دوست داری خودِ آینده‌ات بخواند..."></textarea></label><label class="letter-date-label">این نامه چه روزی باز شود؟</label>'+pickerMarkup('openDate')+'<button class="add-btn" type="submit">مهر و موم نامه <span>✧</span></button><p class="muted">تا روز انتخاب‌شده، متن نامه در این بخش نمایش داده نمی‌شود.</p></form></section><section class="future-letter-list"><div class="section-title"><div><span class="eyebrow">SEALED MOMENTS</span><h2>نامه‌های من</h2></div><span class="tiny-date">'+faDigits(letters.length)+' نامه</span></div>'+(cards||empty('هنوز نامه‌ای برای آینده ننوشته‌ای.'))+'</section>';
}
async function scheduleLetterNotice(letter){
 if(!Capacitor.isNativePlatform())return;
 try{let p=await LocalNotifications.checkPermissions();if(p.display!=='granted')p=await LocalNotifications.requestPermissions();if(p.display!=='granted')return;
  let hash=0;for(const ch of letter.id)hash=(hash*31+ch.charCodeAt(0))|0;
  const notificationId=7200+(Math.abs(hash)%1000000),[y,mo,d]=letter.openDate.split('-').map(Number),at=new Date(y,mo-1,d,9,0,0);
  if(at<=new Date())return;
  await LocalNotifications.schedule({notifications:[{id:notificationId,title:'نامه‌ای از خودت برای امروز',body:'نامه‌ای که برای این روز کنار گذاشته بودی، حالا منتظر توست.',schedule:{at,allowWhileIdle:true}}]});
 }catch(err){console.error(err);toast('نامه ذخیره شد، اما تنظیم اعلان آن انجام نشد.');}
}
function settings() {
 return heading('settings','فضای شخصی‌ات را تنظیم کن.')+
 '<section class="content-panel settings-panel"><label>نام تو<input id="name" maxlength="40" value="'+esc(state.name)+'" placeholder="اسمت را بنویس"></label><label>تاریخ تولد</label>'+pickerMarkup('birthday',state.birthday)+'<button class="add-btn" data-save-profile>ذخیره‌ی اطلاعات</button></section>'+
 '<section class="content-panel"><div class="panel-heading"><h2>پشتیبان اطلاعات</h2></div><p class="muted">اطلاعاتت را در یک فایل نگه دار و هر زمان خواستی برگردان.</p><div class="button-pair"><button class="soft-btn" data-export>دریافت پشتیبان</button><button class="soft-btn" data-import>بازیابی پشتیبان</button></div><input hidden type="file" id="backup" accept=".json,application/json"></section>';
}
const FormDataDate = f => new FormData(f).get('date')?.toString() || '';
let timerMinutes=25,timerRemaining=1500,timerInterval=null,timerRunning=false;
function timerPage(){
 const mins=Math.floor(timerRemaining/60),secs=timerRemaining%60,progress=timerMinutes?((timerMinutes*60-timerRemaining)/(timerMinutes*60))*100:0;
 return heading('timer','برای یک کار، یک بازه‌ی آرام و بی‌حواس‌پرتی کنار بگذار.')+
 '<section class="content-panel focus-timer"><span class="eyebrow">FOCUS SESSION</span><div class="timer-dial" style="--timer-progress:'+progress+'%"><div><strong id="timer-display">'+faDigits(String(mins).padStart(2,'0'))+':'+faDigits(String(secs).padStart(2,'0'))+'</strong><small>'+(timerRunning?'در حال تمرکز':'زمان برای خودت')+'</small></div></div><div class="timer-presets"><button type="button" data-timer-minutes="15">۱۵ دقیقه</button><button type="button" data-timer-minutes="25">۲۵ دقیقه</button><button type="button" data-timer-minutes="45">۴۵ دقیقه</button><button type="button" data-timer-minutes="60">۶۰ دقیقه</button></div><div class="timer-actions"><button type="button" class="add-btn" data-timer-start>شروع یا ادامه تمرکز</button><button type="button" class="soft-btn" data-timer-pause>مکث</button><button type="button" class="soft-btn" data-timer-reset>شروع دوباره</button></div><p class="muted">در این زمان فقط روی یک قدم کوچک تمرکز کن.</p></section>';
}
function stopFocusTimer(){if(timerInterval){clearInterval(timerInterval);timerInterval=null;}timerRunning=false;}
function render() {
 const p=state.active, page = p==='home'?home():p==='timer'?timerPage():['tasks','habits','goals'].includes(p)?listPage(p):p==='journal'?journal():p==='more'?more():p==='settings'?settings():p==='calendar'?calendarPage():p==='selfcare'?selfcarePage():p==='routines'?routinesPage():p==='finance'?financePage():p==='vision'?visionPage():p==='achievements'?achievementsPage():p==='reminders'?remindersPage():p==='themes'?themesPage():p==='letters'?lettersPage():heading(p,p==='vision'?'ایده‌ها و تصویرهای آینده‌ات را جمع کن.':'این بخش در مرحله‌ی بعدی طراحی می‌شود.')+'<div class="coming-soon">این بخش را با همان دقت و کیفیت در مرحله‌ی بعد می‌سازیم.</div>';
 app.innerHTML='<div class="app-shell" data-theme="'+esc(state.theme)+'"><header class="topbar"><div class="brand"><img class="brand-logo" src="/pink-life-mark.svg" alt="" width="39" height="39"><span><b>pink life</b><small>زندگی به سبک تو</small></span></div><button class="avatar-btn" data-go="settings">'+(state.name?esc(state.name[0]):'♡')+'</button></header><main class="main-content"><div class="page-view">'+page+'</div></main><nav class="bottom-nav" aria-label="منوی اصلی">'+nav.map(n=>'<button type="button" class="nav-button '+(state.active===n[0]?'active':'')+'" data-nav="'+n[0]+'" aria-current="'+(state.active===n[0]?'page':'false')+'"><span class="nav-icon">'+n[2]+'</span><small>'+n[1]+'</small><i class="nav-indicator"></i></button>').join('')+'</nav></div>';
 app.querySelectorAll('select').forEach((select,index)=>{
  const wrap=document.createElement('div');wrap.className='pink-select';wrap.dataset.pinkSelect=String(index);
  const hidden=document.createElement('input');hidden.type='hidden';hidden.name=select.name;hidden.value=select.value;
  const trigger=document.createElement('button');trigger.type='button';trigger.className='pink-select-trigger';trigger.dataset.menuToggle=String(index);trigger.textContent=select.selectedOptions[0]?.textContent||'انتخاب کن';
  const menu=document.createElement('div');menu.className='pink-select-menu';menu.hidden=true;
  [...select.options].forEach(option=>{const item=document.createElement('button');item.type='button';item.className='pink-select-option'+(option.selected?' selected':'');item.dataset.menuOption=String(index);item.dataset.value=option.value;item.textContent=option.textContent;menu.append(item);});
  wrap.append(hidden,trigger,menu);select.replaceWith(wrap);
 });
}
app.addEventListener('submit',async e=>{const f=e.target.closest('#reminder-settings');if(!f)return;e.preventDefault();const fd=new FormData(f);state.reminders={...defaults.reminders,...(state.reminders||{}),tasks:fd.get('tasks')==='on',habits:fd.get('habits')==='on',events:fd.get('events')==='on',dailyQuote:fd.get('dailyQuote')==='on',birthday:fd.get('birthday')==='on'};save();await applyReminders();render();});
app.addEventListener('click',e=>{
 const menuToggle=e.target.closest('[data-menu-toggle]');
 if(menuToggle){const wrap=menuToggle.closest('.pink-select'),menu=wrap.querySelector('.pink-select-menu');app.querySelectorAll('.pink-select-menu').forEach(x=>{if(x!==menu)x.hidden=true;});menu.hidden=!menu.hidden;return;}
 const menuOption=e.target.closest('[data-menu-option]');
 if(menuOption){const wrap=menuOption.closest('.pink-select'),hidden=wrap.querySelector('input[type="hidden"]'),trigger=wrap.querySelector('.pink-select-trigger');hidden.value=menuOption.dataset.value;trigger.textContent=menuOption.textContent;wrap.querySelectorAll('.pink-select-option').forEach(x=>x.classList.toggle('selected',x===menuOption));wrap.querySelector('.pink-select-menu').hidden=true;hidden.dispatchEvent(new Event('change',{bubbles:true}));return;}
 if(!e.target.closest('.pink-select'))app.querySelectorAll('.pink-select-menu').forEach(x=>x.hidden=true);
 const historyMonthButton=e.target.closest('[data-habit-history]');
 if(historyMonthButton){habitMonthAnchor=historyMonthButton.dataset.habitHistory;render();return;}
 const habitMonthButton=e.target.closest('[data-habit-month]');
 if(habitMonthButton){
  const direction=Number(habitMonthButton.dataset.habitMonth);
  const anchor=new Date(habitMonthAnchor+'T12:00:00');
  habitMonthAnchor=adjacentJalaliMonthDate(anchor,direction);render();return;
 }
 const taskFilterButton=e.target.closest('[data-task-filter]');
 if(taskFilterButton){taskFilter=taskFilterButton.dataset.taskFilter;render();return;}
 const editTask=e.target.closest('[data-edit-task]');
 if(editTask){const task=state.tasks.find(x=>x.id===editTask.dataset.editTask);if(task){const next=prompt('عنوان تازه‌ی کار:',task.title);if(next!==null&&next.trim()){task.title=next.trim();save();render();toast('کار ویرایش شد.');}}return;}
 const timerPreset=e.target.closest('[data-timer-minutes]');
 if(timerPreset&&!timerRunning){timerMinutes=Number(timerPreset.dataset.timerMinutes);timerRemaining=timerMinutes*60;render();return;}
 if(e.target.closest('[data-timer-start]')){if(!timerRunning){timerRunning=true;timerInterval=setInterval(()=>{if(timerRemaining>0){timerRemaining--;const display=document.querySelector('#timer-display');if(display)display.textContent=faDigits(String(Math.floor(timerRemaining/60)).padStart(2,'0'))+':'+faDigits(String(timerRemaining%60)).padStart(2,'0');}else{stopFocusTimer();toast('زمان تمرکزت تمام شد. کمی استراحت کن.');render();}},1000);render();}return;}
 if(e.target.closest('[data-timer-pause]')){stopFocusTimer();render();return;}
 if(e.target.closest('[data-timer-reset]')){stopFocusTimer();timerRemaining=timerMinutes*60;render();return;}
 const themeChoice=e.target.closest('[data-theme-choice]');
 if(themeChoice){state.theme=themeChoice.dataset.themeChoice;save();render();toast('تم تازه فعال شد.');return;}
 const go=e.target.closest('[data-go],[data-nav]');
 if(go){state.active=go.dataset.go||go.dataset.nav;save();render();return;}
 const openPicker=e.target.closest('[data-date-trigger]');
 if(openPicker){const name=openPicker.dataset.dateTrigger,pop=app.querySelector('[data-date-pop="'+name+'"]');if(pop){pop.hidden=!pop.hidden;if(!pop.hidden){const val=app.querySelector('[data-date-value="'+name+'"]').value||iso(new Date());pop.dataset.anchor=val;pop.innerHTML=pickerCalendar(name,val);}}return;}
 const pickerMonth=e.target.closest('[data-picker-month]');
 if(pickerMonth){const name=pickerMonth.dataset.pickerName,pop=app.querySelector('[data-date-pop="'+name+'"]');const anchor=new Date(pop.dataset.anchor+'T12:00:00'),direction=Number(pickerMonth.dataset.pickerMonth);pop.dataset.anchor=adjacentJalaliMonthDate(anchor,direction);pop.innerHTML=pickerCalendar(name,pop.dataset.anchor);return;}
 const pickerDay=e.target.closest('[data-picker-day]');
 if(pickerDay){const name=pickerDay.dataset.pickerName,value=pickerDay.dataset.pickerDay;app.querySelector('[data-date-value="'+name+'"]').value=value;app.querySelector('[data-date-label="'+name+'"]').textContent=jalaliDateLabel(value);app.querySelector('[data-date-pop="'+name+'"]').hidden=true;return;}
 const pickerClear=e.target.closest('[data-picker-clear]');
 if(pickerClear){const name=pickerClear.dataset.pickerClear;app.querySelector('[data-date-value="'+name+'"]').value='';app.querySelector('[data-date-label="'+name+'"]').textContent='انتخاب تاریخ';app.querySelector('[data-date-pop="'+name+'"]').hidden=true;return;}
 const month=e.target.closest('[data-month]');if(month){const direction=Number(month.dataset.month);const anchor=new Date(calendarAnchorDate+'T12:00:00');calendarAnchorDate=adjacentJalaliMonthDate(anchor,direction);selectedCalendarDate=iso(probe);render();return;}
 const day=e.target.closest('[data-calendar-date]');if(day){selectedCalendarDate=day.dataset.calendarDate;render();return;}
 const archiveNote=e.target.closest('[data-archive-note]');if(archiveNote){const note=state.notes.find(n=>n.id===archiveNote.dataset.archiveNote);if(note)note.archived=!note.archived;save();render();return;}
 const archiveToggle=e.target.closest('[data-journal-archive]');if(archiveToggle){journalShowArchive=!journalShowArchive;journalQuery='';render();return;}
 const editEvent=e.target.closest('[data-edit-event]');
 if(editEvent){const event=state.events.find(x=>x.id===editEvent.dataset.editEvent);if(event){const next=prompt('عنوان تازه‌ی مناسبت:',event.title);if(next!==null&&next.trim()){event.title=next.trim();save();render();if(state.reminders?.events)applyReminders();toast('مناسبت ویرایش شد.');}}return;}
 const savingAdd=e.target.closest('[data-saving-add]');if(savingAdd){const goal=(state.savings||[]).find(x=>x.id===savingAdd.dataset.savingAdd);if(goal){const amount=prompt('چه مبلغی به این پس‌انداز اضافه می‌کنی؟');if(amount!==null){const n=Number(amount);if(!Number.isFinite(n)||n<=0){toast('مبلغ معتبر وارد کن.');return;}goal.saved=Math.max(0,Number(goal.saved)||0)+n;save();render();toast('پس‌اندازت به‌روز شد.');}}return;}
const remove=e.target.closest('[data-remove]');
 if(remove){const collection=remove.dataset.remove;state[collection]=state[collection].filter(x=>x.id!==remove.dataset.id);save();render();if(collection==='events'&&state.reminders?.events)applyReminders();return;}
 if(e.target.closest('[data-save-profile]')){state.name=document.querySelector('#name').value.trim();state.birthday=document.querySelector('[data-date-value="birthday"]').value;save();render();toast('اطلاعات ذخیره شد.');}
 if(e.target.closest('[data-export]')){const blob=new Blob([JSON.stringify({app:'Pink Life',data:state},null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='pink-life-backup.json';a.click();URL.revokeObjectURL(a.href);}
 if(e.target.closest('[data-import]'))document.querySelector('#backup').click();
});
app.addEventListener('submit',e=>{
 const f=e.target.closest('[data-form]');if(!f)return;e.preventDefault();
 const key=f.dataset.form;
  const value=new FormData(f).get('value')?.toString().trim();if(!value&&key!=='selfcare'&&key!=='vision'&&key!=='savings')return;
 if(key==='letters'){const fd=new FormData(f),body=String(fd.get('value')||'').trim(),openDate=String(fd.get('openDate')||'');if(!body){toast('متن نامه را بنویس.');return;}if(!openDate){toast('تاریخ بازشدن نامه را انتخاب کن.');return;}if(openDate<=iso(new Date())){toast('برای نامه‌ی آینده باید روزی بعد از امروز انتخاب کنی.');return;}const letter={id:id(),title:String(fd.get('title')||'').trim(),body,openDate,createdAt:iso(new Date())};state.letters=state.letters||[];state.letters.push(letter);save();render();toast('نامه مهر و موم شد.');scheduleLetterNotice(letter);return;}
  if(key==='notes'){const fd=new FormData(f),body=String(fd.get('value')||'').trim(),file=fd.get('image');if(!body)return;const add=image=>{state.notes=state.notes||[];state.notes.push({id:id(),body,category:fd.get('category')||'روزمره',date:fd.get('date')||iso(new Date()),image,archived:false});save();render();toast('یادداشت در دفترت ثبت شد.');};if(file&&file.size){if(file.size>1048576){toast('حجم عکس باید کمتر از ۱ مگابایت باشد.');return;}const reader=new FileReader();reader.onload=()=>add(String(reader.result));reader.onerror=()=>toast('خواندن عکس ناموفق بود.');reader.readAsDataURL(file);}else add('');return;}
 if(key==='routines'){const fd=new FormData(f);state.routines.push({id:id(),title:value,period:fd.get('period')||'morning',date:fd.get('date')||'',doneDates:[]});save();render();toast('به روتینت اضافه شد.');return;}
 if(key==='vision'){const fd=new FormData(f),title=String(fd.get('title')||'').trim(),file=fd.get('image');if(!title){toast('برای آرزویت یک عنوان بنویس.');return;}const add=image=>{state.vision=state.vision||[];state.vision.push({id:id(),title,note:String(fd.get('note')||'').trim(),image,date:fd.get('date')||iso(new Date())});save();render();toast('آرزویت به تابلو اضافه شد.');};if(file&&file.size){if(file.size>1572864){toast('حجم تصویر باید کمتر از ۱٫۵ مگابایت باشد.');return;}const reader=new FileReader();reader.onload=()=>add(String(reader.result));reader.onerror=()=>toast('خواندن تصویر ناموفق بود.');reader.readAsDataURL(file);}else add('');return;}
 if(key==='finance'){const fd=new FormData(f),amount=Number(fd.get('value'));if(!Number.isFinite(amount)||amount<=0){toast('مبلغ معتبر وارد کن.');return;}state.finance=state.finance||[];state.finance.push({id:id(),type:fd.get('type')||'expense',amount,title:String(fd.get('title')||'').trim(),category:fd.get('category')||'سایر',date:fd.get('date')||iso(new Date())});save();render();toast('تراکنش ثبت شد.');return;}
  if(key==='savings'){const fd=new FormData(f),target=Number(fd.get('target')),saved=Number(fd.get('saved')||0),title=String(fd.get('title')||'').trim();if(!title||!Number.isFinite(target)||target<=0||!Number.isFinite(saved)||saved<0){toast('عنوان و مبلغ‌های معتبر وارد کن.');return;}state.savings=state.savings||[];state.savings.push({id:id(),title,target,saved});save();render();toast('هدف پس‌انداز ساخته شد.');return;}
  if(key==='selfcare'){const fd=new FormData(f),entryDate=fd.get('date')||iso(new Date()),entry={id:(state.selfcare.find(x=>x.date===entryDate)?.id||id()),date:entryDate,mood:fd.get('mood'),care:fd.getAll('care').map(Number),note:String(fd.get('note')||'').trim()};const index=state.selfcare.findIndex(x=>x.date===entryDate);if(index>=0)state.selfcare[index]=entry;else state.selfcare.push(entry);selfcareSelectedDate=entryDate;save();render();toast('گزارش مراقبت ذخیره شد.');return;}
 if(key==='events'){const eventDate=FormDataDate(f);if(!eventDate){toast('اول یک روز را انتخاب کن.');return;}state.events.push({id:id(),title:value,date:eventDate});}
 else if(key==='habits')state.habits.push({id:id(),title:value,doneDates:[]});
 else state[key].push({id:id(),title:value,done:false,date:FormDataDate(f)||iso(new Date()),priority:key==='tasks'?(new FormData(f).get('priority')||'normal'):'normal'});
 save();render();if(key==='events'&&state.reminders?.events)applyReminders();if(key==='tasks'&&state.reminders?.enabled)applyReminders();toast('با موفقیت ذخیره شد.');
});
app.addEventListener('input',e=>{if(e.target.matches('[data-journal-search]')){journalQuery=e.target.value;const cursor=e.target.selectionStart;render();const field=app.querySelector('[data-journal-search]');field.focus();field.setSelectionRange(cursor,cursor);}});
app.addEventListener('change',e=>{
 if(e.target.matches('[data-habit-day]')){
  const habit=state.habits.find(x=>x.id===e.target.dataset.habitDay);
  if(habit){
   habit.doneDates=habit.doneDates||[];
   const selectedDate=e.target.dataset.date;
   habit.doneDates=e.target.checked
    ? [...new Set([...habit.doneDates,selectedDate])]
    : habit.doneDates.filter(d=>d!==selectedDate);
   save();render();
  }
  return;
 }
 if(e.target.matches('[data-routine-toggle]')){const item=state.routines.find(x=>x.id===e.target.dataset.routineToggle);if(item){item.doneDates=item.doneDates||[];const today=iso(new Date());item.doneDates=e.target.checked?[...new Set([...item.doneDates,today])]:item.doneDates.filter(d=>d!==today);save();render();}return;}
 if(e.target.matches('[data-task]')){const t=state.tasks.find(x=>x.id===e.target.dataset.task);if(t)t.done=e.target.checked;save();render();if(state.reminders?.enabled)applyReminders();}
 if(e.target.id==='backup'&&e.target.files[0]){const r=new FileReader();r.onload=()=>{try{const d=JSON.parse(r.result).data;if(!d||!Array.isArray(d.tasks))throw Error();state={...defaults,...d};save();render();toast('پشتیبان بازیابی شد.');}catch{toast('فایل پشتیبان معتبر نیست.');}};r.readAsText(e.target.files[0]);}
});
render();

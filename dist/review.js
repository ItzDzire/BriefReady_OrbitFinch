// BriefReady | English review rules, shared with the Node regression suite.
(function(root) {
'use strict';
const limit=10000;
const examples=[
  {title:'Website redesign', icon:'globe', text:'We need a modern redesign of our 5-page website for a local bakery. Include a menu and a contact form. Maybe add online ordering later. We’ll supply the photos. Can we go live soon?'},
  {title:'Mobile app', icon:'phone', text:'Build a simple mobile app for gym members to book classes and track workouts. We need iOS and Android support, but no payments. Push notifications would be nice. The budget is ₹80,000. We want to launch by 12 March 2027.'},
  {title:'Brand identity', icon:'palette', text:'We need a fresh logo and a brand guide for our new coffee shop. Include a colour palette and two social media templates. Maybe some packaging too. We want it to feel premium but friendly, ideally by next Friday.'}
];
const topics={
 web:['Page list and content','Which pages should we include, and what belongs on each?', 'What should visitors be able to do at launch?', 'Who will supply the text and images, and when will they be ready?'],
 app:['Screens and user flows','Which screens and user flows belong in the first release?', 'What should users be able to do in the app?', 'Who will supply the designs, content and access to existing services?'],
 brand:['File formats and variants','Which file formats, sizes and versions do you need?', 'Where will the design be used, and who should it reach?', 'Can you share existing brand assets, wording and visual references?'],
 content:['Quantity and format','How many pieces do you need, and what length or format should each have?', 'Which audience and channels should the work target?', 'Who will supply the source material, copy and brand assets?'],
 data:['Output format','Which reports, views and file formats should we deliver?', 'Which metrics, filters and actions do users need?', 'Which data sources should we use, and who can provide access?'],
 event:['Event logistics','What date, venue and guest count should we plan for?', 'What activities and services are part of the event?', 'Which bookings, materials and vendors will you provide?'],
 general:['Scope and format','What exactly should we deliver, in what quantity and format?', 'Who is this for and what should the finished work help them do?', 'What materials or access will you provide, and when?']
};
// Keep noun matches grounded in the request. Put compound terms before their parts.
const terms={
 action:/(?!create (?:a |an |the )?(?:online|sales|product|event|food|order|booking|fitness|inventory|email|customer|class|appointment|delivery|data|review|staff)\b)(?:book|track|manage|browse|order|pay|place|schedule|request|view|edit|search for|upload|download|create|reserve|send|share|export|sell|buy|purchase|save|cancel|compare|accept|collect|list|display|show|join|add to|contact|register for|subscribe to) (?:their |a |an |the |us |online |our |available |own |new |daily |personal |upcoming |local |for |on |to ){0,3}(?:appointments?|classes|restaurants?|workouts?|goals?|steps|habits|progress|products?|items?|services?|orders?|tables?|rooms?|food|online|tickets?|events?|lessons?|meetings?|sessions?|bookings?|payments?|reservations?|subscriptions?|deliveries|delivery|expenses?|leads?|sales|inventory|customers?|reports?|data|files?|photos?|images?|videos?|messages?|posts?|reviews?|accounts?|profiles?|enquiries|inquiries|requests?|cart|notes?|tasks?|projects?|listings?|documents?|locations?|drivers?|rides?|transactions?|memberships?|menus?|donations?|forms?|prices?|staff|feedback|attendance|results?|recipes|patients?|properties|cars|resumes?|jobs?|users?|information|contacts?)/,
 web:/(?:(?:e[- ]?commerce|business|company|marketing|portfolio|restaurant|booking|shopify|wordpress|wix|blog|online|personal|corporate|static|dynamic|product|educational|real estate|travel|school) )?(?:web\s?sites?|sites?|web\s?pages?|landing pages?|home\s?pages?|web portals?|e[- ]?commerce (?:stores?|shops?)|e[- ]?shops?|online (?:stores?|shops?)|storefronts?|microsites?|portfolios?)/,
 app:/(?:(?:ios|android|web|desktop|mobile|AI-powered|AI|cross-platform|native|fitness|food delivery|delivery|booking|shopping|e[- ]?commerce|saas|flutter|react native) ){0,3}(?:apps?|applications?|software|platforms?|portals?|tools?|systems?|plugins?|extensions?|games?|bots?|chatbots?|APIs?|prototypes?|wireframes?|user interfaces?|UI\/UX|UX design|UI design)/,
 brand:/(?:product |marketing |event |promotional |company |corporate |digital |business )?(?:brand (?:identity|kits?|guides?|guidelines?|books?|refresh)|branding|visual identity|logo(?:s| design)?|colou?r (?:schemes?|palettes?)|typography|packaging|business cards?|(?:social media |email |instagram )?(?:banners?|templates?|graphics?|ads?|covers?)|posters?|illustrations?|flyers?|brochures?|infographics?|mockups?|icons?|letterheads?|style guides?|design systems?|labels?|t[- ]shirts?|merchandise|presentations?|pitch decks?|slide decks?|slides?)/,
 data:/(?:sales |analytics |reporting |interactive |excel |power bi |financial |monthly |weekly |performance |inventory )?(?:dashboards?|reports?|data analysis|analyses|spreadsheets?|databases?|charts?|visuali[sz]ations?|pipelines?|automations?|models?|surveys?|datasets?|research|audits?)/,
 content:/(?:(?:promotional|promo|explainer|youtube|instagram|tiktok|linkedin|marketing|social media|social|facebook|product|blog|email|ad|short|training|launch|digital|advertising|animated) ){0,3}(?:posts?|videos?|reels?|articles?|copy|descriptions?|newsletters?|campaigns?|content plans?|content calendars?|captions?|scripts?|animations?|photography|photoshoots?|podcasts?|white\s?papers?|e-?books?|press releases?|translations?|case studies?|tutorials?|courses?|manuals?|emails?|content|photos?|images?|SEO|copywriting)/,
 event:/(?:events?|conferences?(?! room)|workshops?|webinars?|weddings?|parties|party|festivals?|meetups?|seminars?)/,
 page:/(?:hero|about(?: us)?|contact(?: us)?|home|pricing|services?|products?|profile|faq|blog|careers?|checkout|donation|testimonials?|payment|login|sign[- ]?up|registration|booking|gallery|shop|menu|portfolio|sales|features?|details?|privacy(?: policy)?|support|search|cart|team|terms(?: and conditions)?|news)(?: pages?| sections?| screens?| forms?)/,
 feature:/(?:export to (?:excel|csv|pdf)|SEO[- ]friendly|subtitles?|voice[- ]?overs?|background music|e[- ]?commerce|pricing|(?<!coffee |tea |local |bakery |grocery |clothing |pet |flower |gift |book |repair |small |bike |retail |our |my |your |a )shop|(?:(?:online|user|customer|admin|class|appointment|table|room|event|product|shopping|contact|payment|credit card|newsletter|email|push|social|google|whatsapp|stripe|paypal|razorpay|secure|live|order|search|video|member|feedback|in[- ]app|content|account|location|stock|inventory|password|file|image|food|custom|subscription|booking) ){0,3}(?:forms?|login|log[- ]?in|sign[- ]?in|sign[- ]?up|signup|registrations?|tracking|authentication|auth|profiles?|accounts?|payments?|gateways?|checkouts?|carts?|ordering|orders?|reservations?|bookings?|scheduling|integrations?|chat|messaging|catalog(?:ue)?s?|galler(?:y|ies)|lists?|maps?|search(?: bar)?|filters?|notifications?|alerts?|reminders?|subscriptions?|management|dashboards?|panels?|calendars?|ratings?|reviews?|listings?|uploads?|downloads?|exports?|imports?|analytics|wishlist|delivery|comments?|sharing|enquiries|inquiries|buttons?|links?|history|FAQs?|testimonials?|CMS|blog|menus?|dark mode|offline mode|multilingual support|recommendations?|inventory|RSS feed|SSL|hosting|maintenance|accessibility|sitemap|navigation|onboarding|backend|front[- ]?end|optimi[sz]ation|Figma files?|source files?|source code))/,
 spec:/(?:mobile[- ]friendly|responsive (?:design|layout)|mobile responsiveness|(?:English|Hindi|French|German|Spanish|Arabic) (?:version|support)|(?:iOS|Android|mobile|desktop|tablet) support|PDF|SVG|PNG|JPG|JPEG|PSD)/
};
const nouns=new RegExp('\\b(?:'+Object.values(terms).map(r=>'('+r.source+')').join('|')+')(?: redesign| refresh| revamp| update| migration)?\\b','gi');
const month='(?:Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:t(?:ember)?)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)';
const datePattern=/\b(?:\d{1,2}(?:st|nd|rd|th)?\s+(?:of\s+)?MONTH(?:,?\s+\d{4})?|MONTH\s+\d{1,2}(?:st|nd|rd|th)?(?:,?\s+\d{4})?|\d{4}[-/]\d\d?[-/]\d\d?|\d{1,2}[-/]\d{1,2}(?:[-/]\d{2,4})?|(?:next |this )?(?:Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)|MONTH(?:\s+\d{4})?|today|tomorrow|tonight|(?:end of |this |next )(?:week|month|quarter|weekend|year)|(?:within|in|by|under|about) (?:a|one|two|three|four|five|six|ten|\d+)[ -](?:business |working )?(?:hours?|days?|weeks?|months?)|EOD|EOW|end of (?:the )?(?:day|week|month|year))\b/;
const dateRx=new RegExp(datePattern.source.replaceAll('MONTH',month),'gi');
const moneyRx=/(?:[₹$£€]|(?:Rs\.?|INR|USD|GBP|EUR)\s*)\s*\d[\d,.]*(?:\s?[kK]\b| lakhs?)?|\b\d[\d,.]*\s*(?:rupees?|dollars?|INR|USD|GBP|EUR)\b|\b(?:budget|cost|price)(?: is| of|:| around| about| under| up to)?\s*\d[\d,.]*[kK]?/gi;
const vague=[
 [/\b(?:modern|pretty|slick|sleek|beautiful|attractive|aesthetic|stylish|elegant|clean|fresh|contemporary|minimal(?:ist|istic)?|professional|premium|eye[- ]catching|visually appealing|classy|trendy|vibrant|bold|fun|friendly|cool|innovative|unique|creative|engaging|polished|fancy|high[- ]end|stunning|luxurious|appealing|catchy|better[- ]looking|good[- ]looking|look(?:s)? (?:good|great|better|nice))\b/gi,'style','The visual direction needs a reference.'],
 [/\b(?:as soon as (?:you can|possible)|ASAP|soon(?:ish)?|quick(?:ly)?|urgently?|urgent|right away|at the earliest|immediately|in a hurry|shortly|in no time|fast turnaround)\b/gi,'speed','The timing needs a date and milestone.'],
 [/\b(?:user[- ]friendly|intuitive|easy to (?:use|navigate|manage)|frictionless|seamless|smooth(?:ly)?|easy|works? well)\b/gi,'ux','Which user task should be easier?'],
 [/\b(?:fast(?:er)?|lightweight|scalable|reliable|accessible|secure|high[- ]performance|optimi[sz]ed|high[- ]quality|robust|better|efficient|responsive)\b/gi,'quality','A measurable target is missing.'],
 [/\b(?:affordable|cheap|low[- ]cost|budget[- ]friendly|reasonable|inexpensive|not too expensive|low budget|tight budget|small budget|limited budget|cost[- ]effective)\b/gi,'budget','The spending limit is unclear.'],
 [/\b(?:simple|basic|standard|usual|small|full[- ]featured|advanced|normal|typical|few|a few|several|some|couple of|a couple of|various|etc|and more|everything|all the bells and whistles|other stuff|the works|all features|and so on|lots of|nothing fancy|something like|similar to|roughly|around|approximately|a bunch of)\b/gi,'scope','The scope or quantity needs clarification.']
];
const exclude=/\b(?:without|excluding|exclude[sd]?|not (?:include|needed|required|included|necessary|in scope|wanted)|do not (?:want|need|add|include|build)|don['’]t (?:want|need|add|include|build)|no(?! later| more than| less than| earlier| problem)|avoid|skip|except|out of scope|leave out|omit|not(?= ))\b/i;
const maybe=/\b(?:maybe|may(?! \d)|might|possibly|potentially|optional(?:ly)?|nice[- ]to[- ]have|would be (?:good|nice|great|helpful)|if (?:possible|time|there|budget|we|you|feasible|needed)|perhaps|ideally|unsure|not sure|tbd|to be (?:decided|confirmed)|consider(?:ing)?|later|could also|or maybe|depending on|eventually|preferably|we could|could we|can we|would love|thinking (?:of|about)|if available)\b/i;
const supplyRx=/\b(?:we|i|they|client|team|customer|designer|owner|company|agency|us)\b.{0,28}\b(?:provide|supply|send|share|give|have|write|own|prepare|handle|deliver|provides|supplies)\b.{0,55}\b(?:photos?|assets?|images?|logo|branding|copy|content|texts?|materials?|pictures?|data|files?|designs?|descriptions?)|\b(?:photos?|assets?|images?|logo|copy|content|texts?|data|files?)\b.{0,35}\b(?:provided|supplied|sent|ready|available|from us|by us)\b/i;
const clean=t=>t.trim().replace(/^[-*•–—\s]+|[;.,!?\s]+$/g,'');
const unique=xs=>[...new Set(xs)];
const upper=s=>s.charAt(0).toUpperCase()+s.slice(1);
const low=s=>s.toLowerCase();
function phrases(s){
 return Array.from(s.matchAll(nouns), m=>{
   const type=Object.keys(terms)[m.slice(1).findIndex(x=>x!==undefined)];
   const left=s.slice(0,m.index);
   const qty=left.match(/(?:^|\s)((?:\d+(?:[–-]\d+)?|one|two|three|four|five|six|seven|eight|nine|ten|twelve|twenty)(?:[- ](?:page|second|sec|minute|min|hour|screen|slide|word|day|month)s?)?\s+)$/i)?.[1]||'';
   let name=qty+m[0];
   if(/^(?:website|site|web site|app|logo)$/i.test(m[0])&&/\b(?:redesign|revamp|refresh)(?:ing)?\b/i.test(left))name+=' redesign';
   return {type,name:upper(name),index:m.index,end:m.index+m[0].length};
 });
}

// Validate explicit day/month combinations without guessing a locale for 04/05.
function impossibleDate(text){
 const normalized=text.toLowerCase().replace(/(\d)(st|nd|rd|th)\b/g,'$1').replace(/,| of /g,' ');
 const iso=normalized.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})$/);
 let day,monthIndex,year;
 if(iso){
   year=Number(iso[1]);monthIndex=Number(iso[2])-1;day=Number(iso[3]);
 }else{
   const name=normalized.match(/[a-z]+/)?.[0].slice(0,3);
   monthIndex='jan feb mar apr may jun jul aug sep oct nov dec'.split(' ').indexOf(name);
   if(monthIndex<0)return false;
   day=Number(normalized.match(/\b\d{1,2}\b/)?.[0]);
   if(Number.isNaN(day))return false;
   year=Number(normalized.match(/\b\d{4}\b/)?.[0]||2000);
 }
 return monthIndex<0||monthIndex>11||day<1||day>new Date(Date.UTC(year,monthIndex+1,0)).getUTCDate();
}
function limitMessage(length){
 const extra=length-limit;
 if(extra<=0)return '';
 return 'Remove '+extra.toLocaleString('en-US')+' character'+(extra===1?'':'s')+' to generate a brief.';
}
function analyse(original){
 if(typeof original!=='string'||original.length>limit||!/[\p{L}\p{N}]/u.test(original))throw RangeError('Use between 1 and 10,000 characters.');
 const confirmed=[], unclear=[], decisions=[], questions=[], work=[], types=[], features=[];
 const uncertain={}, dates=[], budgets=[], pending=[], constraints=[], flags={}, excluded=[];
 const links=[], sources={}, answers=[], conflicts=[];
 let source='';
 function trace(label,lines){
   const key=low(clean(label));
   if(!Object.hasOwn(sources,key))Object.defineProperty(sources,key,{value:[],enumerable:true,writable:true,configurable:true});
   sources[key]=unique([...sources[key],...lines.filter(Boolean)]);
 }
 const add=(arr,value)=>{const v=clean(value);if(source)trace(v,[source]);if(v&&!arr.some(a=>low(a)===low(v)))arr.push(v)};
 const ask=(decision,q)=>{if(decision)add(decisions,decision);if(!questions.includes(q)){questions.push(q);links.push({decision,reply:''})}};
 const sentences=original.replace(/\r/g,'').split(/\n+|[;]+|(?<=[.!?])\s+(?=\S)/).map(s=>s.trim()).filter(Boolean);
 let listMode='';
 for(const sentence of sentences)for(const raw of sentence.split(/(?:,\s*|\s+(?:but|and)\s+)(?=(?:(?:we|i)\s+)?(?:already have|need|want|build|create|include|design|add|please|provide|will supply|launch|go live|preview|final delivery|release|draft|budget)\b)/i)){
   source=sentence;
   if(/^(?:optional(?: items| extras| features)?|nice[- ]to[- ]haves?|maybe|later|future scope)\s*:?$/i.test(raw)){listMode='maybe';continue}
   if(/^(?:exclusions?|out of scope|excluded(?: items| features)?|not included|do not include)\s*:?$/i.test(raw)){listMode='out';continue}
   if(!/^(?:[-*•]|\d+[.)])\s*/.test(raw))listMode='';
   const s=clean(raw.replace(/^\s*(?:\d+[.)]|[-*•])\s*/,'')).replace(/\s+/g,' ');
   if(!s)continue;
   const nonGoal=/\b(?:for example|e\.g\.|inspiration only|just a reference|as a reference)\b/i.test(s);
   const supply=!/\b(?:have to|need to|want to)\b/i.test(s)&&(supplyRx.test(s)||/^(?:already have |(?:we|i|the client) (?:already )?(?:have|own) (?!to |a budget|a deadline)|existing (?:assets?|materials?)\b|(?:our )?(?:logo|website|app|images|photos|copy|designs?) (?:already exists?|is ready|are ready))/i.test(s));
   const inquiry=raw.endsWith('?')&&!/^(?:please )?(?:can|could|would|will) you (?:please )?(?:build|make|create|develop|design|redesign|write|put together|produce|prepare|deliver|help)/i.test(s);
   const words=phrases(s);
   const like=s.match(/\b(?:similar to|like|inspired by) ([A-Z][\w.-]*(?: [A-Z]\w*)?)/);
   if(like&&!/^(?:to|a|an|the|our|your|it|this|that|us|my)$/i.test(like[1])){
     add(unclear,'“'+like[0]+'” — The relevant parts of this reference are unclear');
     ask('Reference scope','Which aspects of '+like[1]+' should guide the work, and which can we leave out?');
   }
   const choices=words.length>1&&/\sor\s/i.test(s.slice(words[0].end,words.at(-1).index))&&!exclude.test(s);
   for(const [pattern,key,why] of vague)for(const match of s.matchAll(pattern)){
     if(key==='scope'&&/around|roughly|approximately/i.test(match[0])&&/[₹$£€]|\bbudget\b/i.test(s))continue;
     if(key==='quality'&&/responsive/i.test(match[0])&&/responsive (?:design|website|layout|site)/i.test(s))continue;
     if(key==='style'&&/friendly/i.test(match[0])&&/(?:user|mobile|budget|eco|SEO)[- ]friendly/i.test(s))continue;
     const term=match[0];
     if(!(uncertain[key]??=[]).some(t=>low(t)===low(term))){
       uncertain[key].push(term);
       add(unclear,'“'+term+'” — '+why);
     }
   }
   const times=(s.match(dateRx)||[]).filter(d=>!/^may$/i.test(d)||d==='May'&&/\b(?:in|by|before|during) May/.test(s));
   const amounts=s.match(moneyRx)||[];
   const tentative=inquiry||/\b(?:maybe|perhaps|ideally|preferably|around|roughly|hopefully|possibly|aiming|if possible|tentative)\b/i.test(s);
   for(const a of amounts)trace('budget',[source]);
   for(const d of times){
     trace('timing',[source]);
     if(impossibleDate(d)){
       const issue='“'+d+'” — Invalid calendar date';
       add(unclear,issue);
       ask('Correct date for '+d,'What valid calendar date should replace '+d+'?');
       links.find(l=>l.decision==='Correct date for '+d).invalidDate=issue;
       flags.invalidDate=true;
       continue;
     }
     const stage=s.match(/\b(?:first draft|review|handoff|final handover|prototype|mockup|preview|draft|first version|demo|launch|go live|live|final delivery|release|delivery|sign[- ]off|first cut|event(?= (?:date|on|is|starts|takes place|will be|by|scheduled)))\b/i)?.[0]||'';
     if(!dates.some(v=>low(v.d)===low(d)&&low(v.stage)===low(stage)))dates.push({d,stage,tentative,source});
   }
   for(const a of amounts){add(budgets,a);if(tentative)flags.budgetTentative=true}
   if(supply&&!inquiry&&!maybe.test(s)&&!exclude.test(s)){
     const supplied=s.split(/\s+but\s+|\s+and (?:we |I )?need /i)[0];
     add(constraints,'Existing / client assets — '+supplied);flags.supplied=(flags.supplied||'')+' '+supplied;
   }
   if(/\b(?:approve[sd]?|signs? off|final approval|accepted (?:by|if|when)|acceptance criteria)\b/i.test(s)&&!inquiry&&!maybe.test(s)){flags.sign=true;add(constraints,s)}
   const frequency=s.match(/\b(?:per (?:week|month|year|day)|every (?:day|week|month|year)|daily|weekly|monthly|yearly)\b/i);
   if(frequency&&!maybe.test(s)&&!inquiry&&!exclude.test(s))add(constraints,'Frequency — '+frequency[0]);
   const namedPages=/(?:\b(?:pages|screens|sections)(?: are| include)?\s*[:–—-]|(?:home|about|contact|pricing|services|gallery|shop)(?: page)?\s*,\s*(?:about|contact|pricing|shop|services|products|gallery|menu|features))/i.test(s);
   if(namedPages&&!inquiry&&!maybe.test(s)&&!exclude.test(s)){flags.pages=true;
     const list=s.match(/(?:\b(?:pages|screens|sections)(?: are| include)?\s*[:–—-]\s*|\b(?=(?:home|about|contact|pricing|services|gallery|shop)(?: page)?\s*,))(.+)/i);
     add(constraints,'Pages or sections — '+(list?.[1]||s))}
   const platform=s.split(/[, ]+(?:but |and )?(?:no |without |excluding |maybe |perhaps |optional )/i)[0].match(/\b(?:Android|iOS|iPhone|Flutter|Windows|iPad|WordPress|WooCommerce|Shopify|React(?: Native)?|Webflow|Squarespace|Next\.js|Wix|Figma|Canva|Power BI|Excel|Python|Laravel|Tailwind|Vue|Stripe|Razorpay|PayPal|WhatsApp)\b/gi);
   if(platform&&!inquiry&&!maybe.test(s.slice(0,s.indexOf(platform[0])))&&!exclude.test(s.slice(0,s.indexOf(platform[0])))){
     const set=unique(platform);
     if(/\bor\b/i.test(s)&&set.length>1)ask('Platform choice','Which platform should we use, '+set.join(' or ')+'?');
     else {
       if(set.some(n=>/android|ios|iphone/i.test(n)))flags.devices=true;
       if(!words.some(w=>set.every(n=>low(w.name).includes(low(n)))))add(constraints,'Technology mentioned — '+set.join(', '));
     }
   }
   const count=s.match(/\b(?:one|two|three|four|five|six|seven|eight|nine|ten|\d+)[- ](?:pages?|screens?|posts?|slides?|templates?|words?|products?|revisions?|rounds?(?: of revisions)?|languages?)\b/i);
   if(count&&!maybe.test(s)&&!inquiry&&!words.some(w=>low(w.name).includes(low(count[0]))))add(constraints,'Scope — '+count[0]);
   if(/\bresponsive\b/i.test(s)&&!maybe.test(s)&&!exclude.test(s)&&!inquiry&&!words.some(w=>/responsive/i.test(w.name)))add(constraints,'Responsive layout');
   const audience=s.match(/\bfor (?!us\b|me\b|now\b|the first|free\b|our (?:site|app|website)|(?:a )?(?:few|couple)|\d)([^,.;?!]{2,75}?)(?= (?:to |on |with |and |that |by |without |including |so |before |in (?:iOS|Android))|$|[,.;?!])/i);
   if(audience&&!/\b(?:looking|searching|asking|hoping|wish|pay|paying|wait)\s*$/i.test(s.slice(0,audience.index))&&!inquiry&&!maybe.test(s.slice(0,audience.index))&&!exclude.test(s.slice(0,audience.index))&&!phrases(audience[1]).length&&!/\b(?:Friday|Monday|Tuesday|Wednesday|Thursday|Saturday|Sunday|tomorrow|week|month|year|days?|asap|launch)\b/i.test(audience[1])){
     add(constraints,'Project context — '+audience[1]);flags.audience=true;
   }
   const mobile=s.match(/\b(?:works?|runs?|look good) (?:well )?on (?:mobile(?: devices)?|phones?|tablets?|desktop)(?: and (?:mobile|desktop|tablets?|phones?))?/i);
   if(mobile&&!inquiry&&!maybe.test(s)&&!exclude.test(s))add(constraints,upper(mobile[0]));
   const goal=s.match(/\b(?:to|so (?:we|I) can) ((?:showcase|attract|generate|promote|increase|drive|improve|reduce|grow|boost|reach|raise|educate|encourage|highlight|help) [^,;.!?]{3,80}?)(?=,| by | with | and |$)/i);
   if(goal&&!inquiry&&!maybe.test(s)&&!exclude.test(s))add(constraints,'Goal — '+goal[1]);
   if(nonGoal){add(unclear,'“'+s+'” — Reference only');continue}
   if(choices){ask('Choice of deliverable','Which option do you want us to deliver for “'+s+'”?');add(unclear,'“'+s+'” — The alternatives have different scopes.');continue}
   // Propagate list qualifiers, resetting them at a new explicit instruction.
   let mode=listMode;
   const listSuffix=/\b(?:as optional (?:features?|items?|extras?)|are (?:both )?optional|are nice[- ]to[- ]haves?)\b/i.test(s)?'maybe':
     /\b(?:are|will be) (?:both )?(?:not (?:needed|included|required)|out of scope|excluded)\b/i.test(s)?'out':'';
   for(let i=0;i<words.length;i++){
     const w=words[i],prev=words[i-1],next=words[i+1];
     const before=s.slice(prev?.end||0,w.index), after=s.slice(w.end,next?.index??s.length);
     if(/\b(?:but|however|instead|must|need|require|include|plus|please|want)\b/i.test(before))mode='';
     const right=after.split(/\s+(?:and|but|or|with|plus|also|without|including|except)\b|,/i)[0];
     const conditional=maybe.test(before)||/^\s*(?:as optional|maybe|perhaps|if possible|might be|would be nice|is a nice[- ]to[- ]have)/i.test(right)||/,\s*(?:if possible|if time|if budget|optional|perhaps|maybe later)\s*$/i.test(after)||/^\s*(?:\(|is |are |would |will |could |might |may |optional|later|if )/i.test(right)&&maybe.test(right)||/\b(?:not sure|not decided)\b/i.test(s);
     if(exclude.test(before)&&!/\bnot sure\b/i.test(before)||/^\s*(?:(?:is|are|will be|should be|must be)\s+)?(?:out of scope|not needed|not required|not included|excluded|isn['’]t|aren['’]t)/i.test(right))mode='out';
     else if(conditional)mode='maybe';
     if(namedPages&&/^(?:menu|gallery|contact pages?|about pages?|home pages?)$/i.test(w.name)&&words.length>0)continue;
     if(supply&&!/\b(?:redesign|revamp|update|refresh|fix|improve|rebuild|change|build|create|add|need|want)\b/i.test(s.slice(0,w.index))&&/^(?:already have |existing|we |i |the client |our )/i.test(s))continue;
     if(supply&&(/\b(?:provide|supply|send|share|have|write|own|prepare|give|handle|provides|supplies)\b/i.test(s.slice(0,w.index))||/\b(?:provided|supplied|ready|available|from us|by us)\b/i.test(right))&&!/^(?:web|app|event)$/.test(w.type))continue;
     if(topics[w.type]&&!types.includes(w.type)&&mode!=='out'&&(!types.length||mode!=='maybe'&&!inquiry))types.push(w.type);
     if(listSuffix&&(!prev||!/\b(?:with|but|including)\b/i.test(s.slice(0,w.index))))mode=listSuffix;
     if(w.type==='feature'&&/^delivery$/i.test(w.name)&&/\b(?:local |final |for |by |the |on |need |estimate |when |before |date of )$/i.test(before))continue;
     if(w.type==='feature'&&/^delivery$/i.test(w.name)&&times.length)continue;
     if(/^event$/i.test(w.name)&&times.length&&/^(?:the |our )?event\b/i.test(s))continue;
     if(/\b(?:not (?:be )?(?:included|needed|required)|isn't required|isn’t needed|is not in scope)\b/i.test(right))mode='out';
     if(mode==='out'){add(excluded,w.name);continue}
     if(mode==='maybe'||inquiry){add(pending,w.name);continue}
     if(/\b(?:existing|our current|already have a|we have a|have an|like the|similar to|inspired by|using our|from our|for our|for my|on our|on the)\s*$/i.test(before)&&!/\bredesign|revamp|update|refresh|fix|improve|rebuild|change/i.test(s))continue;
     if(/\b(?:for (?:a |the |an )?|on (?:the |a )?|like |similar to |using )$/i.test(before)&&prev&&topics[w.type])continue;
     if(w.type==='spec'){if(!flags.devices||!/(Android|iOS) support/i.test(w.name))add(constraints,w.name);continue}
     if(!topics[w.type]||(prev&&/with|include|and|add|plus|,/.test(before)))features.push(w.name);
     add(work,w.name);
   }
   if(!words.length&&!supply&&!namedPages&&!times.length&&!amounts.length&&!mobile){
     const task=s.match(/^(?:(?:hi|hey|hello)[,!. ]+)?(?:(?:would|can|could) you (?:please )?|please |(?:we|i)(?:['’]d like| want| need| require| would like)(?: you)? (?:to )?)?(build|make|create|design|write|implement|develop|deliver|prepare|produce|install|repair|add|translate|organize|organise|plan|record|edit|improve|redesign|print|set up|fix|update|integrate|we need|i need|we want|i want|include)\s+(.+)/i);
     if(listMode==='out'||exclude.test(s))add(excluded,clean(s.replace(exclude,'')).replace(/^(?:please |we |i )/i,''));
     else if(listMode==='maybe'||maybe.test(s)||inquiry){if(!/\b(?:soon|date|deadline|budget|cost|when|how much)\b/i.test(s))add(pending,s)}
     else if(task&&!/^(?:it |it$|this |this$|that |a? ?something\b|a? ?anything\b|help\b|you\b|to )/i.test(task[2])&&!vague.some(([rx])=>new RegExp(rx.source,'i').test(task[2])))add(work,upper(clean(task[1].replace(/^(?:we need|we want|i need|i want)$/i,'')+' '+task[2])));
     else if(/\b(?:must|has to|should|needs? to|will|require|mandatory|at least|at most|under \d)\b/i.test(s)&&!vague.some(([rx])=>new RegExp(rx.source,'i').test(s)))add(constraints,s);
   }
 }

 source='';
 // Conflicting mentions stay off the checklist until the client confirms them.
 const approved=work.filter(w=>{
   if([...excluded,...pending].some(v=>low(v)===low(w))){conflicts.push('Scope conflict — '+w);add(pending,w);return false}
   return true;
 });
 const type=types[0]||'general';
 const [scope,scopeQ,featureQ,materialsQ]=topics[type];
 approved.forEach(w=>add(confirmed,w));
 constraints.forEach(x=>add(confirmed,x));
 const quoted=k=>new Intl.ListFormat('en').format(unique(uncertain[k]||[]).map(v=>'“'+v+'”'));
 if(uncertain.style)ask('', 'Can you share '+(type==='web'?'a site':'an example')+' that feels '+quoted('style')+' and explain what you like about it?');
 const milestone=type==='web'?'a preview or the live site':type==='app'?'a prototype or the released app':'a first draft or final delivery';
 if(dates.length>1){
   const named=dates.every(t=>t.stage&&!t.tentative)&&unique(dates.map(t=>low(t.stage))).length===dates.length;
   if(named){
     dates.forEach(t=>{
     const label=upper(t.stage)+' — '+t.d;
       add(confirmed,label);trace(label,[t.source]);
     });
     const relative=dates.filter(t=>!/[0-9]/.test(t.d));
     if(relative.length)ask('Exact milestone dates','Which calendar dates do you mean for '+relative.map(t=>t.stage+' ('+t.d+')').join(' and ')+'?');
   }
   else {const names=dates.map(t=>t.d).join(' / ');conflicts.push('Deadline conflict — '+names);add(unclear,'“'+names+'” — Multiple dates need to be reconciled.');ask('Milestones and deadlines','Which dates apply to the preview and final delivery ('+names+')?')}
 }else if(dates.length&&!dates[0].tentative){
   const {d,stage}=dates[0];
   add(confirmed,(stage?upper(stage):'Requested timing')+' — '+d);
   if(!/\d/.test(d)||/^(?:in|under|about|within)\b/i.test(d)||/^\d\d?\/\d\d?/.test(d)){add(unclear,'“'+d+'” — Confirm the exact calendar date.');ask('Exact date and milestone','What exact date does “'+d+'” mean, and what needs to be ready then?')}
   else if(!stage)ask('Delivery milestone','What should be ready by '+d+', '+milestone+'?');
 }else if(dates.length)ask('Deadline and milestone','Is “'+dates[0].d+'” a firm deadline, and is it for '+milestone+'?');
 else if(!flags.invalidDate)ask('Deadline and milestone','What date do you need, and is it for '+milestone+'?');
 if(budgets.length>1)conflicts.push('Budget conflict — '+budgets.join(' / '));
 if(budgets.length===1&&!uncertain.budget&&!flags.budgetTentative)add(confirmed,'Budget mentioned — '+budgets[0]);
 if(budgets.length>1||uncertain.budget||flags.budgetTentative)ask('Budget limit',budgets.length?'What spending limit should we use given the estimate of '+budgets.join(' and ')+'?':'What budget range should we work within, and what must it cover?');
 for(const name of excluded){
   if(pending.some(v=>low(v)===low(name))&&!conflicts.includes('Scope conflict — '+name))conflicts.push('Scope conflict — '+name);
 }
 excluded.forEach(w=>{if(!pending.some(p=>low(w)===low(p)))add(confirmed,'Out of scope — '+w)});
 pending.forEach(w=>{add(unclear,'“'+w+'” — Inclusion is unconfirmed.');ask('Scope of “'+w+'”','Should we include “'+w+'” in the first delivery, defer it or leave it out?')});
 if(uncertain.speed&&dates.length===1&&dates[0].stage&&!dates[0].tentative)ask('Interim milestones','Does '+quoted('speed')+' refer to an earlier preview before '+dates[0].d+'?');
 if(uncertain.ux)ask('Usability criteria','Which tasks should users be able to complete, and how will you judge whether the experience is '+quoted('ux')+'?');
 if(uncertain.quality)ask('Measurable quality target','What measurable result would meet your expectation of '+quoted('quality')+'?');
 if(uncertain.scope)ask('Meaning of '+quoted('scope'),'When you say '+quoted('scope')+', which items and quantities are essential, and what can we leave out?');
 if(!approved.length&&!pending.length&&!decisions.includes('Choice of deliverable'))ask('Primary deliverable','What specific work would you like us to deliver?');
 if((type==='app'||approved.some(t=>/\bapp(s|lication)?\b/i.test(t)))&&!flags.devices)ask('Target platforms','Should the first version run on iOS, Android, the web or another platform?');
 if(!flags.pages&&!(type==='general'&&!approved.length)&&!(type==='content'&&/\b(?:words|minutes|seconds)\b/i.test(original))&&!(type==='brand'&&/\b(?:SVG|PDF|PNG|JPG|EPS|AI|PSD)\b/.test(original))){
   const qty=approved.join(' ').match(/\b(\d+|one|two|three|four|five|six|seven|eight|nine|ten)[- ]page/i);
   if(type==='web'&&(qty&&/^(?:1|one)$/i.test(qty[1])||approved.some(t=>/landing page/i.test(t))))ask('Page sections','Which sections and calls to action should appear on the page?');
   else ask(scope,type==='web'&&qty?'Which '+qty[1]+' pages should we include, and what belongs on each?':scopeQ);
 }
 if((type==='web'||type==='app')&&!features.length&&approved.length<=1)ask('Core features',featureQ);
 else if(!['web','app'].includes(type)&&!(flags.audience&&['general','content','brand'].includes(type)))ask(type==='data'?'Metrics and interactions':type==='event'?'Included services':'Audience and purpose',featureQ);
 if(!flags.supplied)ask(type==='data'?'Data access':'Content and asset ownership',materialsQ);
 else if(type==='web'&&!/\b(?:content|text|copy|descriptions)\b/i.test(flags.supplied))ask('Website copy','Who will supply the website text, and when will it be ready?');
 else if(type==='web'&&!/\b(?:images?|photos?|pictures?|graphics?|visuals?)\b/i.test(flags.supplied))ask('Website images','Who will provide the images, and when will they be ready?');
 if(flags.sign&&!/\b(?:criteria|accepted if|accepted when|passes|checked against|sign off when)\b/i.test(original))ask('Acceptance criteria','What will the approver check before signing off?');
 if(!flags.sign)ask('Approval and acceptance criteria','Who approves the '+(type==='web'?'site':type==='app'?'app':'work')+', and what will they check before sign-off?');
 for(const label of [...confirmed,...unclear,...conflicts]){
   const target=label.split(' — ').at(-1);
   if(sources[low(label)]?.length)continue;
   if(label.startsWith('Budget '))trace(label,sources.budget||[]);
   else if(label.startsWith('Deadline ')||dates.some(t=>t.d===target)||label.includes('Multiple dates'))trace(label,sources.timing||[]);
   else if(label.startsWith('Out of scope')||label.startsWith('Scope conflict'))trace(label,sources[low(target)]||[]);
   else if(label.includes('Inclusion is unconfirmed'))trace(label,sources[low(label.split('”')[0].slice(1))]||[]);
 }
 links.forEach(l=>{
   const scope=l.decision.match(/^Scope of “(.+)”$/);
   if(scope)l.feature=scope[1];
   l.issues=unclear.filter(u=>l.invalidDate?u===l.invalidDate:l.feature?u.startsWith('“'+l.feature+'”'):(
     l.decision==='Budget limit'?u.includes('spending limit'):
     /date|milestone/i.test(l.decision)?!u.includes('Invalid calendar date')&&/Multiple dates|calendar date|timing|deadline/i.test(u):
     !l.decision?uncertain.style?.some(t=>u.startsWith('“'+t+'”')):
     /Choice of deliverable/.test(l.decision)?u.includes('alternatives'):
     /Meaning of|quality|Usability/.test(l.decision)&&[...(uncertain[l.decision.startsWith('Meaning')?'scope':l.decision.startsWith('Usability')?'ux':'quality']||[])].some(t=>u.startsWith('“'+t+'”'))
   ));
 });
 return {links,answers,sources,conflicts,original,confirmed,unclear,decisions,deliverables:approved.map(text=>({text,done:false})),questions};
}
const headings={confirmed:'Confirmed requirements',unclear:'Unclear wording',decisions:'Missing decisions',deliverables:'Deliverables checklist',questions:'Client questions'};
function format(model,questionsOnly=false){
 const block=key=>model[key].map((item,i)=>key==='questions'?(i+1)+'. '+item:key==='deliverables'?'- ['+(item.done?'x':' ')+'] '+item.text:'- '+item).join('\n');
 if(questionsOnly)return block('questions');
 return ['PROJECT BRIEF','Original request\n“'+model.original+'”',...(model.conflicts?.length?['Open conflicts\n'+model.conflicts.join('\n')]:[]),...(model.answers?.length?['Client answers\n'+model.answers.map(a=>a.question+'\n'+a.reply).join('\n\n')]:[]),...Object.keys(headings).map(k=>headings[k]+'\n'+(block(k)||'—'))].join('\n\n');
}
// Apply a single decision without replacing user-edited rows or completed tasks.
function resolve(model,index,reply,action='record',items=''){
 const link=model.links[index], question=model.questions[index];
 reply=reply.trim();
 if(!question||!reply)throw Error('Enter a client answer first.');
 if(!link||!['include','record','exclude','defer'].includes(action))throw Error('Choose a valid action.');
 if(!/[\p{L}\p{N}]/u.test(reply)||reply.length>2000)throw Error('Enter a meaningful answer of up to 2,000 characters.');
 const {decision,feature,issues=[]}=link;
 if(feature&&action==='record')throw Error('Choose whether to include, defer or exclude this feature.');
 const replacements=link.invalidDate?reply.match(dateRx):null;
 if(link.invalidDate&&(!replacements||replacements.some(impossibleDate)))throw Error('Enter a valid replacement date, such as 28 February 2027.');
 const names=items.split(/[,\n]/).map(s=>s.trim()).filter(Boolean);
 if(action==='include'&&(names.length>50||names.some(t=>t.length>250||!/[\p{L}\p{N}]/u.test(t))))throw Error('Use up to 50 deliverables with 1–250 characters each.');
 if(action==='include'&&!names.length)throw Error('Enter at least one deliverable.');
 // A pending feature has no generated task. Preserve any manually entered tasks.
 if(feature&&action!=='include'&&model.deliverables.some(d=>low(d.text)===low(feature))){
   throw Error('Remove the matching manual checklist item before deferring or excluding it.');
 }
 const label=feature||link.editedDecision||decision||question;
 const result=action==='exclude'?'Out of scope':action==='defer'?'Deferred':action==='include'?'Included':'';
 const entry=(result?result+' · ':'')+label+' — '+reply;
 model.confirmed.push(entry);
 model.answers.push({question,reply,action,items:action==='include'?names:[]});
 model.sources[low(clean(entry))]=['Client answer — '+reply];
 if(action==='include')for(const text of names){
   if(!model.deliverables.some(d=>low(d.text)===low(text))){
     model.deliverables.push({text,done:false});
     const key=low(clean(text));
     const evidence=Object.hasOwn(model.sources,key)?model.sources[key]:[];
     Object.defineProperty(model.sources,key,{enumerable:true,writable:true,configurable:true,value:unique([...evidence,'Client answer — '+reply])});
   }
 }
 model.questions.splice(index,1); model.links.splice(index,1);
 if(!model.links.some(l=>l.decision===decision))model.decisions=model.decisions.filter(d=>d!==(link.editedDecision??decision));
 model.unclear=model.unclear.filter(u=>!issues.includes(u));
 model.conflicts=model.conflicts.filter(c=>!(c==='Scope conflict — '+feature||
   (c.startsWith('Budget ')&&decision==='Budget limit')||
   (c.startsWith('Deadline ')&&decision==='Milestones and deadlines')));
}

function compare(before,after){
 const changes=[];
 const isDate=new RegExp(dateRx.source,'i');
 function fields(m){
   const rows={Requirement:[],Deliverable:m.deliverables.map(d=>d.text),Budget:[],Deadline:[]};
   for(const text of [...m.confirmed,...m.unclear,...m.decisions,...(m.conflicts||[])]){
     const kind=/budget|spending|[₹£€$]/i.test(text)?'Budget':
       /deadline|milestone|timing|exact date/i.test(text)||isDate.test(text)?'Deadline':'Requirement';
     rows[kind].push(text);
   }
   return rows;
 }
 const old=fields(before), next=fields(after);
 const cache=new Map();
 const tokens=t=>{
   if(!cache.has(t))cache.set(t,new Set(low(t).match(/\p{L}+/gu)||[]));
   return cache.get(t);
 };
 for(const kind of Object.keys(old)){
   const added=next[kind].slice();
   const removed=old[kind].filter(t=>{
     const i=added.indexOf(t);
     if(i<0)return true;
     added.splice(i,1);return false;
   });
   for(const from of removed){
     let best=-1,score=.39;
     const a=tokens(from);
     added.forEach((to,i)=>{
       const b=tokens(to);
       const overlap=[...a].filter(t=>b.has(t)).length;
       const sameStage=kind==='Deadline'&&from.includes(' — ')&&to.includes(' — ')&&from.split(' — ')[0]===to.split(' — ')[0];
       const similarity=sameStage||kind==='Budget'||(kind==='Deadline'&&removed.length===1&&added.length===1)?1:
         2*overlap/(a.size+b.size||1);
       if(similarity>score){score=similarity;best=i}
     });
     if(best<0)changes.push({kind,status:'Removed',from});
     else changes.push({kind,status:'Modified',from,to:added.splice(best,1)[0]});
   }
   for(const to of added)changes.push({kind,status:'Added',to});
 }
 return changes;
}

const api={limitMessage,resolve,compare,analyse,format,headings,limit,examples};
if(typeof module!=='undefined')module.exports=api;
else root.BriefReady=api;
})(globalThis);

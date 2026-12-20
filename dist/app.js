'use strict';
const {analyse,format,examples,headings,limit}=BriefReady;
const $=s=>document.querySelector(s);
const input=$('#input'), modal=$('#modal');
const paths={
 arrow:'M4 12h16m-7-7 7 7-7 7',
 moon:'M21.2 13.7A9.7 9.7 0 0 1 10.3 2.8 9.6 9.6 0 1 0 21.2 13.7Z',
 sun:'M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.5 17.5 5 19',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 plus:'M12 5v14M5 12h14',x:'M6 6l12 12M6 18L18 6',
 help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9.2 9a2.9 2.9 0 1 1 4.1 2.7c-1.2.6-1.3 1.3-1.3 2.1M12 17h.01',
 lock:'M6 10h12a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2ZM7.5 10V7a4.5 4.5 0 1 1 9 0v3M12 14v3',
 message:'M6 4h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H9l-6 3V7a3 3 0 0 1 3-3ZM7.5 9h9M7.5 13h6',
 file:'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8ZM14 2v6h6M8 12h8M8 16h6M8 8h2',
 paste:'M9 5H6a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3M10 2h4a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1Z',
 copy:'M10 8h9q2 0 2 2v9q0 2-2 2h-9q-2 0-2-2v-9q0-2 2-2ZM15 5V4q0-2-2-2H5Q3 2 3 4v9q0 2 2 2',
 globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2C6 7 6 17 12 22C18 17 18 7 12 2Z',
 phone:'M8 2h8q2.5 0 2.5 2.5v15Q18.5 22 16 22H8q-2.5 0-2.5-2.5v-15Q5.5 2 8 2ZM11 18.5h2',
 palette:'M12 22a10 10 0 1 1 10-10c0 3.5-2.3 4.3-4.3 4.3h-2.1q-2 0-1.5 2.1C15 20.8 14 22 12 22ZM6.5 12a.6.6 0 1 0 .1 0M9 7.5a.6.6 0 1 0 .1 0M14 6.7a.6.6 0 1 0 .1 0M17.5 10a.6.6 0 1 0 .1 0',
 sparkles:'M10 4q1.2 7.5 8 8.5Q11.2 14 10 21Q8.7 14 2 12.5Q8.7 11.5 10 4ZM19 2v6M16 5h6M19 17v4M17 19h4',
 code:'M7 7l-5 5 5 5M17 7l5 5-5 5M14 4l-4 16',
 edit:'M4 16 17 3q1.5-1.5 3 0l1 1q1.5 1.5 0 3L8 20l-5 1ZM14.5 5.5l4 4',
 check:'M4 12l5 5L20 6',
 confirmed:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M7.5 12l3 3 6-6',
 unclear:'M12 3Q13 3 14 5L22 19Q22.5 21 20 21H4q-2.5 0-2-2L10 5Q11 3 12 3ZM12 9v5M12 17h.01',
 decisions:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M9.5 10a2.6 2.6 0 1 1 4 2c-1 .5-1.5.9-1.5 2M12 16.7h.01',
 deliverables:'M3 6l2 2 4-5M3 16l2 2 4-5M12 6h9M12 16h9',
 trash:'M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7M14 10v7'
};
function icon(name){
 const ns='http://www.w3.org/2000/svg';
 const svg=document.createElementNS(ns,'svg'),p=document.createElementNS(ns,'path');
 for(const [key,val] of Object.entries({viewBox:'0 0 24 24',stroke:'currentColor','stroke-width':1.8,'stroke-linecap':'round','stroke-linejoin':'round',fill:'none','aria-hidden':true}))svg.setAttribute(key,val);
 p.setAttribute('d',paths[name]);svg.append(p);return svg;
}
for(const i of document.querySelectorAll('[data-i]'))i.replaceWith(icon(i.dataset.i));
function theme(mode) {
 const dark=mode==='dark', button=$('#theme');
 document.documentElement.dataset.theme=dark?'dark':'light';
 button.replaceChildren(icon(dark?'sun':'moon'));
 button.title=dark?'Switch to light mode':'Switch to dark mode';
 button.setAttribute('aria-label',button.title);
}
$('#theme').onclick=()=>{
 const choice=document.documentElement.dataset.theme==='dark'?'light':'dark';
 theme(choice);
 try{localStorage.setItem('briefready.theme',choice)}catch{}
};
try{theme(localStorage.getItem('briefready.theme'))}catch{theme('light')}
function node(tag,cls,text){
 const el=document.createElement(tag);if(cls)el.className=cls;if(text)el.textContent=text;return el;
}
function button(text,cls,click,glyph){
 const b=node('button',cls,text);b.onclick=click;if(glyph)b.prepend(icon(glyph));return b;
}
let draft=null,tab=0,dirty=false,editing=false,timer;
function tell(msg){
 clearTimeout(timer);$('#toast').textContent=msg;
 timer=setTimeout(()=>$('#toast').textContent='',3000);
}
function popup(title,content,action,fn){
 $('#modalTitle').textContent=title;$('#body').replaceChildren(...content);$('#cancel').hidden=!fn;
 $('#accept').textContent=action||'Got it';$('#accept').onclick=()=>{modal.close();fn?.()};
 modal.showModal();
}
$('#cancel').onclick=$('#close').onclick=()=>modal.close();
const privacy=node('p',null,'BriefReady processes English text in this tab. It doesn’t send requests to a server or save drafts after a refresh. Remove sensitive details before pasting. Copying the full brief includes the original message.');
$('#privacy').onclick=()=>popup('Private to this tab',[privacy]);
const guide=$('#guide'), stages=[...guide.querySelectorAll('.stage')];
const choices=$('#guideChoices');
let step=0, sampleIndex=0;
$('#guideArt').append($('.flight').cloneNode(true));
function showSample(index){
 sampleIndex=index;
 const sample=analyse(examples[index].text);
 [...choices.children].forEach((el,i)=>el.setAttribute('aria-pressed',String(i===index)));
 const phrase=sample.unclear[0].split('”')[0].slice(1);
 const at=sample.original.indexOf(phrase);
 $('#sampleText').replaceChildren('“'+sample.original.slice(0,at),node('mark',null,phrase),sample.original.slice(at+phrase.length)+'”');
 for(const key of ['confirmed','unclear','decisions'])$('#demo-'+key).textContent=sample[key][0];
 $('#demoQuestion').textContent=sample.questions[0];
 $('#demoTask').textContent=sample.deliverables[0].text;
 $('#demoCheck').checked=false;
 $('#demoName').textContent=examples[index].title;
}
examples.forEach((ex,i)=>choices.append(button(ex.title,'choice',()=>showSample(i),ex.icon)));
function showStep(n){
 step=n;
 stages.forEach((el,i)=>{
   el.setAttribute('aria-pressed',String(n===i));
   el.classList.toggle('past',i<n);
   el.firstElementChild.replaceChildren(i<n?icon('check'):String(i+1));
   $('#lesson'+i).hidden=i!==n;
 });
 $('#guideBack').textContent=n?'Back':'Skip tour';
 $('#guideNext').replaceChildren(['Review sample','See next steps',input.value||draft?'Back to workspace':'Try this example'][n],icon(n===2?'check':'arrow'));
 $('#stepCount').textContent='Step '+(n+1)+' of 3';
 $('.lessonBody').scrollTop=0;
}
stages.forEach((b,i)=>b.onclick=()=>showStep(i));
$('#how').onclick=()=>{
 showSample(0);showStep(0);guide.showModal();
};
$('#guideClose').onclick=()=>guide.close();
$('#guideBack').onclick=()=>step?showStep(step-1):guide.close();
$('#guideNext').onclick=()=>{
 if(step<2)return showStep(step+1);
 guide.close();
 if(!input.value&&!draft){fill(examples[sampleIndex].text);generate()}
};
if(/Mac|iPhone|iPad/.test(navigator.platform))$('kbd').textContent='⌘ ↵';
function sync(){
 const value=input.value,n=value.length;
 $('#count').textContent=n.toLocaleString('en-US')+' / 10,000';
 $('#count').classList.toggle('over',n>limit);
 $('#error').hidden=n<=limit;
 $('#error').textContent=n>limit?'Remove '+(n-limit).toLocaleString('en-US')+' characters to generate a brief.':'';
 $('#clear').hidden=!n;$('#paste').hidden=!!n;
 const words=value.trim()?value.trim().split(/\s+/).length:0;
 $('#wordCount').hidden=!n;
 $('#wordCount').textContent=words.toLocaleString('en-US')+(words===1?' word':' words');
 document.querySelectorAll('.sample').forEach((b,i)=>b.setAttribute('aria-pressed',String(value===examples[i].text)));
 $('#stale').hidden=!draft||draft.original===value;
 $('#generate span').textContent=draft?'Regenerate brief':'Generate brief';
}
input.oninput=sync;
function fill(value){input.value=value;sync();input.focus();input.scrollTop=0}
$('#clear').onclick=()=>{const old=input.value;fill('');input.onkeydown=e=>{if(!input.value&&(e.ctrlKey||e.metaKey)&&e.key==='z'){e.preventDefault();fill(old)}input.onkeydown=null}};
$('#paste').onclick=async()=>{
 try{
   const s=await navigator.clipboard.readText();
   if(s&&!input.value){fill(s);return}
 }catch{}
 input.focus();tell('Paste into the request box using Ctrl+V, ⌘V or the Paste menu.');
};
for(const ex of examples){
 const b=button(ex.title,'sample',()=>{
   const load=()=>fill(ex.text);
   if(input.value.trim()&&input.value!==ex.text&&!examples.some(e=>e.text===input.value)&&input.value!==draft?.original)
     popup('Replace the request?',[node('p',null,'Loading this example replaces the text in the request box. Any existing draft stays until you regenerate it.')],'Load example',load);
   else load();
 });
 const tile=node('span');tile.append(icon(ex.icon));b.prepend(tile);$('#examples').append(b);
}
$('#new').onclick=()=>{
 const reset=()=>{draft=null;dirty=editing=false;tab=0;input.onkeydown=null;$('#sections').replaceChildren();$('#tabs').replaceChildren();fill('');render();window.scrollTo(0,0)};
 if(draft||input.value)popup('Start a new brief?',[node('p',null,'This clears the request and any edits. Copy your brief first if you want to keep it.')],'Start new brief',reset);
 else reset();
};
function generate(){
 if(!input.value.trim()||input.value.length>limit||!/\p{L}|\p{N}/u.test(input.value)){
   if(input.value.length<=limit)$('#error').textContent='Enter a project request or choose an example below.';
   $('#error').hidden=false;input.focus();return;
 }
 const build=()=>{
   draft=analyse(input.value);dirty=editing=false;tab=0;input.onkeydown=null;sync();render();
   $('#outputTitle').focus({preventScroll:true});
   if(matchMedia('(max-width:920px)').matches||$('#draft').getBoundingClientRect().top<0)$('#draft').scrollIntoView({block:'start'});
   tell('Draft ready for review');
 };
 if(dirty)popup('Regenerate this brief?',[node('p',null,'This will replace your edits and checklist progress with a fresh draft from the request box.')],'Regenerate',build);
 else build();
}
$('#generate').onclick=generate;
input.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();generate()}});
function trimRows(){
 for(const k of Object.keys(headings))draft[k]=draft[k].filter(v=>(v.text??v).trim());
}
async function copy(onlyQuestions){
 trimRows();if(editing)render();
 const text=format(draft,onlyQuestions);
 if(!text)return tell('Add a question before copying.');
 try{
   await navigator.clipboard.writeText(text);
   tell(onlyQuestions?'Client questions copied':'Brief copied to clipboard');
 }catch{
   const area=node('textarea','manual');area.value=text;area.readOnly=true;area.setAttribute('aria-label','Text to copy');
   popup(onlyQuestions?'Copy questions':'Copy brief',[node('p',null,'Clipboard access is unavailable. Copy the selected text using Ctrl+C, ⌘C or the Copy menu.'),area],'Done');
   area.focus();area.select();
 }
}
$('#copy').onclick=()=>copy(false);
$('#edit').onclick=()=>{
 if(editing)trimRows();
 editing=!editing;render();
 if(editing){
   const fields=[...document.querySelectorAll('#sections textarea')];
   const top=$('.draftTop').getBoundingClientRect().bottom;
   const field=fields.find(el=>el.getBoundingClientRect().top>=top&&el.getBoundingClientRect().bottom<=innerHeight);
   field?.focus({preventScroll:true});
 }
};
const panels=[['confirmed','unclear','decisions'],['deliverables'],['questions']];
const labels=['Overview','Deliverables','Questions'];
const itemNames={confirmed:'requirement',unclear:'phrase',decisions:'decision',deliverables:'deliverable',questions:'question'};
function fit(el){el.style.height='auto';el.style.height=(el.scrollHeight+3)+'px'}
function sizeEditors(){document.querySelectorAll('.editor').forEach(fit)}
window.addEventListener('resize',sizeEditors);
document.fonts?.ready.then(sizeEditors);
function renderTabs(){
 const tabs=$('#tabs');tabs.replaceChildren();
 labels.forEach((label,i)=>{
   const switchTab=()=>{
     const belowTop=$('#draft').getBoundingClientRect().top<0;
     trimRows();tab=i;render();
     if(belowTop)$('#draft').scrollIntoView({block:'start'});
     $('#tab'+tab).focus({preventScroll:true});
   };
   const b=button(label,'',switchTab);b.id='tab'+i;
   b.setAttribute('role','tab');b.setAttribute('aria-controls','sections');b.setAttribute('aria-selected',String(i===tab));b.tabIndex=tab===i?0:-1;
   if(i)b.append(node('span','badge',String(draft[panels[i][0]].length)));
   b.onkeydown=e=>{
     if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){
       e.preventDefault();const idx=e.key==='Home'?0:e.key==='End'?2:(i+(e.key==='ArrowLeft'?2:1))%3;$('#tab'+idx).click();
     }
   };
   tabs.append(b);
 });
 $('#sections').setAttribute('aria-labelledby','tab'+tab);
}
function row(key,value,i){
 const item=node('div','item'),text=value.text??value;
 const title=itemNames[key]+' '+(i+1);
 if(key==='deliverables'){
   const c=node('input');c.type='checkbox';c.checked=value.done;c.id='check'+i;
   c.setAttribute('aria-label','Complete '+text);
   c.onchange=()=>{value.done=c.checked;dirty=true;progress()};
   item.append(c);
 }else if(key==='questions')item.append(node('span','number',String(i+1)));
 else if(!editing)item.append(node('span','bullet'));
 if(editing){
   const area=node('textarea','editor');area.rows=1;area.value=text;area.placeholder='Enter '+itemNames[key]+'…';area.setAttribute('aria-label','Edit '+title);
   area.oninput=()=>{
     if(key==='deliverables')value.text=area.value;
     else draft[key][i]=area.value;
     dirty=true;fit(area);
   };
   const remove=button('','plain icon',()=>{
     draft[key].splice(i,1);dirty=true;render();
     const fields=document.querySelectorAll('.'+key+' .editor');
     (fields[i]||fields[i-1]||$('.'+key+' .add')).focus({preventScroll:true});
   },'trash');
   remove.title='Remove '+title;remove.setAttribute('aria-label',remove.title);
   item.append(area,remove);
 }else{
   const line=node(key==='deliverables'?'label':'div','read',text);
   if(key==='deliverables')line.htmlFor='check'+i;
   const match=key==='unclear'&&text.match(/^(“[^”]+”)(.*)$/s);
   if(match)line.replaceChildren(node('mark',null,match[1]),match[2]);
   item.append(line);
 }
 return item;
}
function progress(){
 const out=$('#progress');
 if(!out)return;
 const total=draft.deliverables.length,completed=draft.deliverables.filter(item=>item.done).length;
 out.textContent=completed+' of '+total+' completed';
 $('.meter span').style.width=(total?100*completed/total:0)+'%';
}
function render(){
 $('#draft').classList.toggle('filled',!!draft);$('#tabs').hidden=!draft;$('#empty').hidden=!!draft;$('#result').hidden=!draft;$('#copy').disabled=!draft;$('#edit').hidden=!draft;
 if(!draft)return;
 $('#edit').replaceChildren(icon(editing?'check':'edit'),editing?'Done':'Edit');
 renderTabs();
 const container=$('#sections');container.replaceChildren();container.classList.toggle('editing',editing);
 if(editing)container.append(node('p','hint','Edit any tab. Changes apply immediately. Select Done to finish.'));
 for(const key of panels[tab]){
   const group=node('section','group '+key),top=node('div','sectionTop'),heading=node('h3','',headings[key]);
   heading.prepend(icon(key==='questions'?'message':key));top.append(heading);group.append(top);
   if(key==='questions'){
     const copyQ=button('Copy questions','outline',()=>copy(true),'copy');copyQ.disabled=!draft.questions.length;top.append(copyQ);
   }
   if(!tab)heading.append(node('span','groupSize',String(draft[key].length)));
   if(key==='deliverables'){
     const count=node('span','small');count.id='progress';count.setAttribute('aria-live','polite');top.append(count);
     const meter=node('div','meter');meter.setAttribute('aria-hidden','true');meter.append(node('span'));group.append(meter);
   }
   if(!draft[key].length&&!editing)group.append(node('p','small',{
     confirmed:'No definite requirements found. Select Edit to add one.',
     unclear:'No unclear phrases flagged. Select Edit to add one.',
     decisions:'No open decisions listed. Select Edit to add one.',
     deliverables:'No confirmed deliverables yet. Select Edit to add one.',
     questions:'No questions listed. Select Edit to add one.'
   }[key]));
   draft[key].forEach((v,i)=>group.append(row(key,v,i)));
   if(editing){
     const add=button('Add '+itemNames[key],'plain purple add',()=>{
       draft[key].push(key==='deliverables'?{text:'',done:false}:'');dirty=true;render();
       const fields=document.querySelectorAll('.'+key+' .editor');fields[fields.length-1].focus();
     },'plus');
     group.append(add);
   }
   container.append(group);
 }
 if(tab===0){
   const quote=node('section','quote'),head=node('h3',null,'Original request');
   head.prepend(icon('message'));quote.append(head,node('blockquote',null,'“'+draft.original+'”'));container.append(quote);
 }
 progress();sizeEditors();
}
sync();

// Fly once when the logo is ready, without delaying the editor.
const finch = document.querySelector('.logoFlight img');
if (finch && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const fly = () => {
    const frame = finch.parentElement;
    frame.classList.add('flying');
    setTimeout(() => frame.classList.remove('flying'), 1700);
  };
  if (finch.complete && finch.naturalWidth) fly();
  else finch.addEventListener('load', fly, {once:true});
}

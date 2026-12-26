'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {analyse,format,examples,limit}=require('../dist/review');
const cases=[
 // Each fixture checks all checklist items and at least one non-checklist section.
 ['Round 1 short request','Build a modern website quickly.', ['Website'], 'unclear', /modern.*quickly/i],
 ['Round 1 revision','Build a modern 5-page website by 12 March 2027 without login.', ['5-page website'], 'confirmed', /12 March 2027.*Out of scope — Login/],
 ['mixed optional clause','Build the site and maybe add a blog.', ['Site'], 'questions', /include “Blog”/],
 ['postfixed optional feature','A landing page. Registration would be nice.', ['Landing page'], 'unclear', /Registration/],
 ['negative list','A website with a contact form. No login or payments.', ['Website','Contact form'], 'confirmed', /Out of scope — Login.*Out of scope — Payments/],
 ['conflicting dates','Build a mobile app by Friday. Deadline is Monday.', ['Mobile app'], 'unclear', /Friday.*Monday/],
 ['distinct milestones','Design a logo. Preview by 3 January 2027. Launch on 8 January 2027.', ['Logo'], 'confirmed', /Preview — 3 January 2027.*Launch — 8 January 2027/],
 ['relative date','Create an online store by next Friday.', ['Online store'], 'questions', /exact date/],
 ['firm rupee amount','Build a website. Budget ₹25,000.', ['Website'], 'confirmed', /₹25,000/],
 ['tentative amount','Build a website for around $500.', ['Website'], 'questions', /\$500/],
 ['inconsistent scope','Make a website with a blog. No blog.', ['Website'], 'questions', /“Blog”/],
 ['client-owned material','A website. We will provide the copy and images.', ['Website'], 'confirmed', /provide the copy and images/],
 ['mobile example',examples[1].text,['Mobile app','Book classes','Track workouts'],'confirmed',/iOS, Android.*₹80,000.*Out of scope — Payments/],
 ['brand example',examples[2].text,['Logo','Brand guide','Colour palette','Two social media templates'],'questions',/Packaging/],
 ['bakery example',examples[0].text,['5-page website redesign','Menu','Contact form'],'questions',/Online ordering/],
 ['unknown output','Make it modern and user-friendly ASAP.',[],'decisions',/Primary deliverable/],
 ['unfamiliar noun','Please repair the conference room projector.', ['Repair the conference room projector'],'questions',/materials or access/],
 ['alternatives','We need a logo or a brochure.', [],'decisions', /Choice of deliverable/],
 ['video','Design a 2-minute explainer video for new students. Include subtitles and voiceover. No background music.', ['2-minute explainer video','Subtitles','Voiceover'],'confirmed',/Out of scope — Background music/],
 ['data','Create a sales dashboard in Power BI, with interactive charts and export to Excel.', ['Sales dashboard','Interactive charts','Export to Excel'],'questions',/data sources/],
 ['negation after feature','Build an online store. Login is not required. Payments are optional.', ['Online store'],'questions',/Payments/],
 ['client question','Can we add a blog later?',[],'questions',/Blog/],
 ['duplication','Logo, logo, logo.', ['Logo'],'decisions',/File formats/],
 ['separate lines','Build a simple website.\n- Contact form\n- No login\n- Maybe a blog', ['Website','Contact form'],'unclear',/simple.*Blog/],
 ['one page','A one-page website. Make it sleek, please.', ['One-page website'],'questions', /sections and calls to action/],
 ['recurring content','We need 3 Instagram posts every week. Some short reels, if possible.', ['3 Instagram posts'],'confirmed',/every week/],
 ['existing assets','Redesign our existing website. We have a logo.', ['Website redesign'],'confirmed',/have a logo/],
 ['optional group','Build a website. We want login and payments as optional features.', ['Website'],'questions',/Login.*Payments/],
 ['excluded group','An app. Login and payments are not needed.', ['App'],'confirmed',/Out of scope — Login.*Out of scope — Payments/],
 ['bulleted optional section','Build a website.\nOptional features:\n- Blog\n- Login\nOut of scope:\n- Checkout', ['Website'],'questions',/Blog.*Login/],
 ['named feature and budget','Make a mobile app for iOS with a chat feature and no login. Budget €2000.', ['Mobile app','Chat'],'confirmed',/iOS.*€2000.*Out of scope — Login/],
 ['one exact date','Build an app for iOS. Launch on 2027-04-22.', ['App'],'confirmed',/iOS.*2027-04-22/]
];
for(const [title,input,items,section,pattern] of cases){
 test(title,()=>{
   const draft=analyse(input);
   assert.deepEqual(draft.deliverables.map(d=>d.text),items);
   assert.match(draft[section].join(' '),pattern);
   assert.ok(draft.deliverables.every(d=>!d.done));
   assert.equal(draft.original,input);
   assert.ok(format(draft).includes('“'+input+'”'));
 });
}
test('six questions, five gaps, one deliverable',()=>{
 const b=analyse(cases[0][1]);
 assert.deepEqual(b.confirmed,['Website']);
 assert.equal(b.decisions.length,5);
 assert.equal(b.questions.length,6);
});
test('copy uses live changes and original',()=>{
 const d=analyse(cases[0][1]);
 d.deliverables[0].done=true;d.questions[0]='Can you share two examples?';
 d.confirmed.push('Two pages');d.decisions.splice(0,1);
 assert.match(format(d),/\[x\] Website/);assert.match(format(d),/Two pages/);
 assert.doesNotMatch(format(d),/Deadline and milestone/);
 assert.match(format(d,true),/^1\. Can you share two examples\?/);
 assert.doesNotMatch(format(d,true),/Original request|PROJECT BRIEF|Build a modern website/);
});
test('keeps original line breaks, markup and whitespace literal',()=>{
 const raw='  <b>Build a website</b>\n\n“Friday”   ';
 assert.ok(format(analyse(raw)).includes('“'+raw+'”'));
});
test('empty and length limits',()=>{
 assert.throws(()=>analyse('  \n'),RangeError);
 assert.equal(analyse('A'.repeat(limit)).original.length,limit);
 assert.throws(()=>analyse('A'.repeat(limit+1)),RangeError);
});

const {resolve,compare}=require('../dist/review');
test('mixed ownership and milestone clauses preserve evidence',()=>{
 const d=analyse('We already have a logo but need a website. Preview by 2 May 2027 and launch by 6 May 2027.');
 assert.deepEqual(d.deliverables.map(x=>x.text),['Website']);
 assert.deepEqual(d.sources.website,['We already have a logo but need a website.']);
 assert.match(d.confirmed.join(' '),/assets.*Preview.*Launch/);
 assert.deepEqual(d.conflicts,[]);
});
test('separate milestones link to separate sentences',()=>{
 const d=analyse('Preview by 2 May 2027. Launch by 6 May 2027.');
 assert.deepEqual(d.sources['launch — 6 may 2027'],['Launch by 6 May 2027.']);
});
test('answer one conflict without erasing unrelated work',()=>{
 const d=analyse('Build a website. Include login. No login. Budget ₹2000. Budget ₹3000.');
 assert.equal(d.conflicts.length,2);
 assert.deepEqual(d.sources['scope conflict — login'],['Include login.','No login.']);
 d.confirmed[0]='Edited website';d.deliverables[0].done=true;
 resolve(d,d.links.findIndex(l=>l.feature==='Login'),'Yes','include','Login');
 assert.equal(d.confirmed[0],'Edited website');
 assert.equal(d.deliverables[0].done,true);
 assert.equal(d.deliverables[1].text,'Login');
 assert.equal(d.conflicts.length,1);
 assert.doesNotMatch(format(d,true),/Login/);
 assert.match(format(d),/Client answers/);
 assert.ok(!d.decisions.some(t=>t.includes('Login')));
});
test('defer an optional item and retain the quote',()=>{
 const d=analyse('Build a website. Maybe a blog.');
 resolve(d,d.links.findIndex(l=>l.feature),'Later','defer');
 assert.equal(d.deliverables.length,1);
 assert.deepEqual(d.unclear,[]);
 assert.match(format(d),/Deferred · Blog/);
 assert.equal(d.original,'Build a website. Maybe a blog.');
});
test('compare budget, deadline, scope and checklist changes',()=>{
 const a=analyse('Build a 3-page website with login. Launch by 4 May 2027. Budget ₹5000.');
 const b=analyse('Build a 5-page website with payments. Launch by 6 May 2027. Budget ₹7000.');
 const changes=compare(a,b).map(c=>c.status+' '+c.kind);
 for(const label of ['Modified Requirement','Modified Deadline','Modified Budget','Modified Deliverable','Added Deliverable','Removed Deliverable'])assert.ok(changes.includes(label),label);
 assert.deepEqual(compare(a,structuredClone(a)),[]);
});

test('invalid input is rejected at the engine boundary',()=>{
 for(const input of [null,undefined,{},42,'  ','...!!!','🔥','a'.repeat(limit+1)]){
   assert.throws(()=>analyse(input),RangeError);
 }
});
test('bad answers leave every row in place',()=>{
 const d=analyse('Build a website. Maybe a blog.');
 const i=d.links.findIndex(l=>l.feature);
 const original=structuredClone(d);
 for(const args of [['','include','Blog'],['?','exclude'],['Yes','include',' , '],['Yes','include','...'],['Yes','record'],['Yes','invalid'],['a'.repeat(2001),'include','Blog']]){
   assert.throws(()=>resolve(d,i,...args));
   assert.deepEqual(d,original);
 }
});
test('an optional and excluded feature is flagged and explicitly resolved',()=>{
 const d=analyse('Build a website. No login. Maybe login.');
 assert.deepEqual(d.conflicts,['Scope conflict — Login']);
 resolve(d,d.links.findIndex(l=>l.feature),'No','exclude');
 assert.deepEqual(d.conflicts,[]);
 assert.equal(d.deliverables.length,1);
});
test('case-insensitive duplicates do not add tasks or clear completion',()=>{
 const d=analyse('Build a website. Maybe login.');
 d.deliverables[0].done=true;
 resolve(d,d.links.findIndex(l=>l.feature),'Yes','include','Login,login,website');
 assert.deepEqual(d.deliverables,[{text:'Website',done:true},{text:'Login',done:false}]);
});
test('relative milestones stay separate and require a calendar check',()=>{
 const d=analyse('Build an app. Preview on Friday. Launch on Monday.');
 assert.deepEqual(d.conflicts,[]);
 assert.ok(d.decisions.includes('Exact milestone dates'));
});
test('an edited decision retains the original conflict mapping',()=>{
 const d=analyse('Build an app. Budget ₹4000. Budget ₹8000.');
 const i=d.links.findIndex(l=>l.decision==='Budget limit');
 d.links[i].editedDecision='Final price';
 d.decisions[d.decisions.indexOf('Budget limit')]='Final price';
 resolve(d,i,'₹6000');
 assert.deepEqual(d.conflicts,[]);
 assert.ok(!d.decisions.includes('Final price'));
 assert.ok(d.confirmed.includes('Final price — ₹6000'));
});
test('long repetitive input stays bounded and preserves the quote', {timeout:4000},()=>{
 const message='Login. '.repeat(1400);
 const d=analyse(message);
 assert.equal(d.original,message);
 assert.equal(d.deliverables.length,1);
 assert.deepEqual(d.sources.login,['Login.']);
});
test('request length feedback at the exact boundary',()=>{
 const {limitMessage}=require('../dist/review');
 assert.equal(limitMessage(limit),'');
 assert.equal(limitMessage(limit+1),'Remove 1 character to generate a brief.');
 assert.equal(limitMessage(limit+1000),'Remove 1,000 characters to generate a brief.');
});
test('poster delivery and event dates stay distinct',()=>{
 const d=analyse('Design a poster. Delivery on 10 April 2027. Event on 14 April 2027.');
 assert.deepEqual(d.deliverables.map(t=>t.text),['Poster']);
 assert.deepEqual(d.conflicts,[]);
 assert.ok(d.confirmed.includes('Delivery — 10 April 2027'));
 assert.ok(d.confirmed.includes('Event — 14 April 2027'));
});
test('an existing site does not create website follow-ups for a brochure',()=>{
 const d=analyse('We already have a website. Design a brochure.');
 assert.deepEqual(d.deliverables.map(t=>t.text),['Brochure']);
 assert.doesNotMatch(format(d,true),/website text|visitors|live site/i);
});
test('an impossible launch date can be corrected without regenerating',()=>{
 const d=analyse('Build a website. Launch on 30 February 2027.');
 assert.doesNotMatch(d.confirmed.join(' '),/February/);
 assert.equal(d.questions.filter(t=>t.includes('date')).length,1);
 const index=d.links.findIndex(l=>l.invalidDate);
 for(const answer of ['Yes','29 February 2027','2027-13-01'])assert.throws(()=>resolve(d,index,answer));
 resolve(d,index,'28 February 2027');
 assert.deepEqual(d.unclear,[]);
 assert.match(d.confirmed.at(-1),/28 February 2027/);
});
test('leap year dates remain valid',()=>{
 const d=analyse('Build a website. Launch on 29 February 2028.');
 assert.ok(d.confirmed.includes('Launch — 29 February 2028'));
});

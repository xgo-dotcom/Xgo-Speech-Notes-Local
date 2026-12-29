const fs=require('fs');const vm=require('vm');
const html=fs.readFileSync(__dirname+'/index.html','utf8');const readme=fs.readFileSync(__dirname+'/README.md','utf8');
let pass=0,fail=0;const ok=(c,m)=>{if(c)pass++;else{fail++;console.log('FAIL',m)}};
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m+' got '+JSON.stringify(a));
["Xgo Speech Notes Local","v1000.0","A$20/month","Joel Garland","Honest limits","No cloud","Ask first","moelzy merges","All Rights Reserved","SpeechRecognition","localStorage","Guide","step by step","Preview before going live","sample","Export .txt","Export JSON","word count","reading time","Search notes","interim"].forEach(p=>ok(html.includes(p)||readme.includes(p),'includes '+p));
['LICENSE','CODEOWNERS','CONTRIBUTING.md','BRANCH-PROTECTION.md','CODE_OF_CONDUCT.md','README.md','index.html','test.js','icon.webp'].forEach(f=>ok(fs.existsSync(__dirname+'/'+f),'exists '+f));
ok(html.includes('<!DOCTYPE html>'),'doctype');ok(html.includes('lang="en-AU"'),'lang en-AU');
ok(html.includes('name="viewport"'),'viewport');ok(html.includes('class="rail"'),'left rail');
ok((html.match(/<section/g)||[]).length>=5,'at least 5 sections');
ok((html.match(/data-go=/g)||[]).length>=5,'rail buttons wired');
ok(!html.includes('http://')&&!html.replace(/href="https:\/\/(?:buy\.stripe\.com|checkout\.stripe\.com|www\.paypal\.com)\/[^"]+"/g, 'href=""').includes('https://'),'no external links except Stripe/PayPal subscription links');
ok(!/<script src=/.test(html),'no external scripts');
ok(!/<link (?![^>]*href="data:)/.test(html),'no external styles (embedded icon favicon allowed)');
ok(!/fetch\(|XMLHttpRequest|WebSocket/.test(html),'no network calls in page');
ok(html.includes('localStorage'),'local storage');ok(html.includes('aria-label'),'aria labels');
ok(html.includes('prefers-reduced-motion'),'reduced motion');ok(html.includes('@media(max-width:520px)'),'phone width');
ok(html.includes('font-size:15.5px'),'smaller clearer font 15.5px');ok(html.includes('font-size:15px'),'phone font 15px');
ok(html.includes('line-height:1.55'),'line height 1.55');ok(html.includes('font-weight:500'),'font weight 500');
ok(html.includes('xgo-watermark'),'watermark');ok(html.includes('data:image/webp;base64,'),'embedded icon data URI');
ok(html.includes('rel="icon"'),'favicon embedded');ok(html.includes('AI-generated illustration'),'AI-generated illustration label');
ok(html.includes('xgo-diagram'),'diagram');ok(html.includes('How it works — picture guide'),'picture guide');
['Speak or type','Check transcript','Title &amp; tags','Save &amp; export','Honest caption'].forEach(p=>ok(html.includes(p),'diagram step '+p));
ok((html.match(/marker-end/g)||[]).length>=3,'diagram arrows');
// Honest speech limits, no false offline claim
ok(html.includes('does not claim fully offline transcription')||html.includes('not</em> contain'),'no fully-offline transcription claim');
ok(/may send audio to (their|its)/.test(html),'warns browser may send audio to its service');
ok(html.includes('manual typing')||html.includes('Manual typing'),'typing always works stated');
ok(html.includes('not available in this browser'),'graceful unsupported message');
ok(html.includes('webkitSpeechRecognition'),'webkit fallback checked');
ok(html.includes('interimResults=true'),'interim results on');
ok(html.includes("rec.lang='en-AU'"),'en-AU recognition lang');
ok(html.includes('confirm('),'delete uses confirm');
ok(readme.includes('step by step'),'readme steps');ok(readme.includes('Honest limits'),'readme limits');
ok(readme.includes('Preview before going live'),'readme preview gate');
ok(readme.includes('A$20/month')&&readme.includes('Joel Garland'),'readme price/author');
// Every static button id is wired in script
['recordBtn','sampleBtn','saveBtn','copyDraftBtn','clearDraftBtn','exportTxtBtn','exportJsonBtn','clearAllBtn'].forEach(id=>{
  ok(html.includes('id="'+id+'"'),'button exists '+id);
  ok(html.includes("$('"+id+"').addEventListener"),'button wired '+id);
});
['title','tags','body','search','importFile','interim','notesList'].forEach(id=>ok(html.includes('id="'+id+'"'),'field exists '+id));
// Inline script parses; run pure logic between markers
const script=html.match(/<script>([\s\S]*)<\/script>/)[1];
new vm.Script(script);ok(true,'inline script parses');
const logic=script.match(/\/\*LOGIC-START\*\/([\s\S]*?)\/\*LOGIC-END\*\//)[1];
const ctx={};vm.createContext(ctx);vm.runInContext(logic,ctx);
eq(ctx.wordCount(''),'0 words empty'.length?0:0,'wordCount empty');
eq(ctx.wordCount('hello world'),2,'wordCount two');
eq(ctx.wordCount('  a  b\tc\nd '),4,'wordCount whitespace');
eq(ctx.wordCount(null),0,'wordCount null');
eq(ctx.charCount('abc'),3,'charCount');
eq(ctx.charCount(''),0,'charCount empty');
eq(ctx.readingSeconds(''),0,'reading empty');
eq(ctx.readingSeconds('word '.repeat(200)),60,'reading 200w = 60s');
eq(ctx.readingLabel(''), '0 sec','readingLabel empty');
eq(ctx.readingLabel('word '.repeat(200)),'1 min','readingLabel 1 min');
eq(ctx.readingLabel('word '.repeat(300)),'1 min 30 sec','readingLabel 90s');
eq(ctx.cleanTags('Home, ideas, HOME, , work '),['home','ideas','work'],'cleanTags dedupe/lower');
eq(ctx.cleanTags([' A B ','a b','C']),['a b','c'],'cleanTags array');
eq(ctx.cleanTags(''),[],'cleanTags empty');
eq(ctx.slugify('Saturday Plan! 2026'),'saturday-plan-2026','slugify');
eq(ctx.slugify('!!!'),'note','slugify fallback');
eq(ctx.cleanNote(null),null,'cleanNote null');
eq(ctx.cleanNote({title:'  ',body:' '}),null,'cleanNote blank dropped');
eq(ctx.cleanNote({title:' T ',body:' B ',tags:'x,y'}).title,'T','cleanNote trims title');
eq(ctx.cleanNote({body:'only body'}).title,'Untitled note','cleanNote default title');
eq(ctx.cleanNotes('nope'),[],'cleanNotes non-array');
eq(ctx.cleanNotes([{id:'a',title:'A'},{id:'a',title:'dup'},{title:'B'}]).length,2,'cleanNotes dedupe id');
const notes=[{id:'1',title:'Shopping',body:'bread and milk',tags:['home'],created:'2026-12-01',updated:'2026-12-02'},
{id:'2',title:'Work ideas',body:'Build a demo',tags:['work','ideas'],created:'2026-12-03',updated:'2026-12-04'}];
eq(ctx.searchNotes(notes,'bread').map(n=>n.id),['1'],'search body');
eq(ctx.searchNotes(notes,'WORK').map(n=>n.id),['2'],'search tag/title case-insensitive');
eq(ctx.searchNotes(notes,'').length,2,'search empty returns all');
eq(ctx.searchNotes(notes,'zzz'),[],'search no match');
eq(ctx.sortNotes(notes).map(n=>n.id),['2','1'],'sort newest first');
eq(ctx.excerpt('short'), 'short','excerpt short');
ok(ctx.excerpt('x'.repeat(300)).endsWith('…'),'excerpt truncates with ellipsis');
eq(ctx.appendFinal('',' hello '),'hello','appendFinal empty base');
eq(ctx.appendFinal('Hello ','world'),'Hello world','appendFinal joins');
eq(ctx.appendFinal('Hello',''),'Hello','appendFinal empty final');
ok(ctx.noteToText(notes[0]).includes('Tags: home'),'noteToText tags');
ok(ctx.notesToText(notes).includes('---'),'notesToText separator');
ok(ctx.sampleNote().body.includes('Saturday'),'sample note body');
eq(ctx.statsFor('one two three').words,3,'statsFor words');
// Generated checks: wordCount/reading scale linearly
for(let n=0;n<25;n++){eq(ctx.wordCount('w '.repeat(n)),n,'wordCount scale '+n)}
for(let n=1;n<=20;n++){eq(ctx.readingSeconds('w '.repeat(n*20)),Math.max(1,Math.round(n*20/200*60)),'reading scale '+n)}
for(let i=0;i<15;i++){const q='tag'+i;eq(ctx.searchNotes([{id:'x',title:'T',body:'b',tags:[q]}],q).length,1,'search generated '+i)}
console.log('Xgo Speech Notes Local: '+pass+'/'+(pass+fail)+' tests passed');process.exit(fail?1:0);

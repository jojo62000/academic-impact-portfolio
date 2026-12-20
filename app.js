const $=s=>document.querySelector(s), esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const paths={book:'M12 6Q8 3 2 4V19Q8 18 12 21Q16 18 22 19V4Q16 3 12 6V21',info:'M12 11v6M12 7v.2M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0',save:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',quote:'M3 6h7v8l-4 5H3l3-6H3ZM14 6h7v8l-4 5h-3l3-6h-3Z',college:'M2 9 12 3l10 6ZM5 12v6m5-6v6m4-6v6m5-6v6M2 21h20',globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20',source:'M10 4H4v16h16v-6M14 3h7v7M21 3 11 13',file:'M5 3h9l5 5v13H5ZM14 3v6h5M9 13h6m-6 4h6',search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',sort:'M4 6h16M4 12h11M4 18h6'}
const icon=(name,n=18)=>'<svg aria-hidden="true" width="'+n+'" height="'+n+'" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[name]+'"/></svg>'
const pubs={K:['Learn Keras for Deep Neural Networks','Apress · 2019 · Sole author','https://doi.org/10.1007/978-1-4842-4240-7'],D:['Deep Learning with Python','Apress · 2021 · Second edition with Nikhil Ketkar','https://doi.org/10.1007/978-1-4842-5364-9'],S:['Smarter Decisions','Packt · 2016 · Sole author · The Intersection of Internet of Things and Decision Science','https://www.oreilly.com/library/view/smarter-decisions/9781785884191/'],R:['Applied Supervised Learning with R','Packt · 2019 · With Karthik Ramasubramanian','https://www.oreilly.com/library/view/applied-supervised-learning/9781838556334/']}
for(let [id,ic] of [['export','save'],['search','search']]){let el=$('#'+id);if(el.textContent)el.setAttribute('aria-label',el.textContent);el.insertAdjacentHTML('afterbegin',icon(ic))}
const modal=$('dialog'), show=html=>{modal.querySelector('article').innerHTML=html;modal.showModal()}
$('#close').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal&&e.offsetX<0)modal.close()}
$('#about').onclick=()=>show('<div class="over">Reviewed December 18, 2026</div><h2>About this portfolio</h2><p>Jojo John Moolayil is an applied scientist and author of four books on machine learning and decision science. This portfolio documents where educators and researchers have cited or used his work.</p><h3>How to read the counts</h3><p><b>Citations</b> counts curated citing-work records, deduplicated by reviewed title or identifier where possible. It includes journal articles, conference papers, theses and other sources. A paper citing two chapters or books counts once and appears under each relevant book filter. A bibliography entry alone does not establish how the authors used the work. The curated index is not a complete citation census.</p><p><b>Curriculum records</b> count course or program listings. An institution can have several. Shared syllabi can occur at multiple colleges. The year refers to the document, regulation or session, which may differ from the first year of use. A dash means the date was unclear.</p><p><b>International</b> covers institutions outside India. Module guides, lecture bibliographies and reading lists qualify. Only an explicit required or essential designation establishes that status. Library holdings and theses do not count as course adoption.</p><p>Some syllabi shorten the Smarter Decisions subtitle to “IoT and Data Science”. Attribution uses the author, title and publication details. Deep Learning with Python refers to the 2021 Ketkar and Moolayil edition.</p><p>This is a manually reviewed snapshot. Totals cover the linked examples only. Select a title to inspect the evidence or export the current filtered tab, including all pages.</p><p>The publisher totals were retrieved on December 18, 2026. They overlap with this collection and accesses may include repeat visits. The evidence index counts each section separately. Technical review counts group editions. Historical curriculum listings that cannot be reconfirmed are shown separately. Patent references and library distribution are not counted as scholarly citations or classroom use.</p>')
const groups=[['Overview','home','overview','findings'],['Teaching','college','india','international','historical'],['Research','quote','citations','theses','applications','chapters','researchcontexts','reach','institutions','funding'],['Global reach','globe','holdings'],['Publications','book','publications','editions','publication'],['Professional work','bag','industry','patents','reviews'],['Evidence','file','evidence']]
Object.assign(paths,{home:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',star:'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z',bag:'M3 7h18v13H3zM8 7V4h8v3M3 12q9 4 18 0M12 13v3'})
const sections={
 patents:['Patent references','Patent applications and formal literature references. These are distinct from scholarly citations and do not establish deployment.'],
 historical:['Historical curriculum evidence','Previously recorded listings that could not be reconfirmed on the current public source. Excluded from verified curriculum counts.'],
 researchcontexts:['Institutional & applied research','Recent research from public laboratories, universities and industry-affiliated researchers. Affiliations and funding do not establish organizational endorsement. These records also appear under Citations.'],
publication:['Publication evidence',''],
 findings:['Key findings','Selected evidence of how Jojo John Moolayil’s work has been used in research, teaching, and industry.'],
 institutions:['Notable institutions','Selected institutions based on affiliations printed on citing papers and theses. Open an entry for the author and the cited work.'],
 reach:['Highly cited research','Citation counts for selected papers that cite this portfolio. Counts apply to the papers themselves. Providers use different coverage and update schedules.'],
 funding:['Government-funded research','Public funding reported by the authors of citing studies. Open an entry to see the funding agency, award or contract details, and source.'],
 chapters:['Chapter-level impact','References identifying a chapter by title, DOI or page range. A paper can appear under more than one chapter.'],
citations:['Citations','Citing papers, dissertations and professional publications. Select any record for the source and its citation context.','A decision about training data','An engineering study cites Learn Keras when explaining its 80/20 data split and Python implementation.','sulfide scales'],
applications:['Research applications','Passages connecting a publication to a method, implementation or technical explanation. These works also appear in Citations.','Predicting school dropout','Researchers cite the opening Keras chapter when describing how they used dropout to reduce overfitting in a six-layer classifier.','dropout identification'],
theses:['Theses & dissertations','Graduate and undergraduate work from university repositories. Degree levels are labeled separately.','Four references in one thesis','A study at Universidade Federal do Pará identifies four separate passages citing the chapter on convolutional networks.','Federal do Pará'],
india:['India curricula','Indian college and university syllabi, classified by the role assigned to the book in each document.','From the lab to the reading list','The University of Madras recommends Deep Learning with Python for its IT lab. An undergraduate course lists Smarter Decisions as a reference.','University of Madras'],
international:['International curricula','Module guides, course outlines and reading lists outside India. Each entry specifies whether a text is required, recommended or listed as a reference.','A required reading in Iraq','University of Basrah lists Smarter Decisions under Required Texts in its Data Science syllabus.','University of Basrah'],
holdings:['Library records','Print and digital holdings, subscription lists, acquisitions and catalog entries. A listing alone cannot establish current access or teaching use.','Print copies in Hanoi','Hanoi University of Industry records two print copies of Learn Keras for Deep Neural Networks.','Hanoi'],
publications:['Publications','Books and articles written or coauthored by Jojo John Moolayil. Chapters and translations are grouped with their parent works.','From technical reviewer to coauthor','Moolayil reviewed Nikhil Ketkar’s first edition of Deep Learning with Python and coauthored the second edition.','Deep Learning with Python'],
editions:['Translations','Published book editions and article translations, including community reposts.','Smarter Decisions in Chinese','Tsinghua University Press published the Chinese edition in 2019 under ISBN 9787302516538.','9787302516538'],
reviews:['Technical reviews','Publisher credits for technical review. Each title appears once, with additional editions linked in the record.','Checking code and explanations','Umberto Michelucci credits Moolayil with reviewing code and explanations. The second edition also credits him.','Michelucci'],
industry:['Industry & training','Industry research, technical courses, professional reports and trade publications. Each record describes the precise connection to the original work.','Hyperparameter tuning at ByteDance','The SkyNet team cites Applied Supervised Learning with R in its discussion of random and grid search. The authors report integrating the system into a production issue tracker.','SkyNet'],
evidence:['Evidence index','Search across all sections and export the filtered results with source links. One source can support more than one section.']
}
let db,all,tab,rows,filtered,params,page,sort
const unique=a=>[...new Set(a.filter(Boolean))],count=(rs,k)=>unique(rs.map(r=>r[k])).length,keys=r=>r.work==='KD'?['K','D']:r.work?[r.work]:[],name=k=>pubs[k]?.[0]||k,titles=r=>keys(r).map(name).join(' / '), tile=(c,i)=>`<span class="tile ${c}">${icon(i,20)}</span>`,pub=r=>keys(r).map(k=>`<div class="pub">${tile(Object.hasOwn(pubs,k)?k:'A',Object.hasOwn(pubs,k)?'book':'file')}${esc(name(k))}</div>`).join('')
const link=(url,t='',cls='src')=>`<a target="_blank" rel="noopener noreferrer" class="${cls}" href="${esc(url)}" aria-label="${t||'Open source'}" title="Open source">${icon('source',17)}${t}</a>`,opts=(vs,t='')=>(t?`<option value="">${t}</option>`:'')+vs.map(([k,v])=>`<option value="${esc(k)}">${esc(v)}</option>`).join('')
$('.brand').outerHTML=$('.brand').outerHTML.replace('<div','<a href="#overview"').replace('</div>','</a>')
const publicationUrl = work => '#publication?work='+encodeURIComponent(work)
const canOpenPublication = record => record.role==='Book'||[...db.citations,...db.editions].some(evidence=>keys(evidence).includes(record.work))
const evidenceId = record => {
 const key=[record.section,record.title,record.venue,record.work,record.url].join('|')
 let hash=2166136261
 for(const char of key) hash=Math.imul(hash^char.codePointAt(0),16777619)
 return (hash>>>0).toString(36)
}
const evidenceUrl = record => '#evidence?record='+evidenceId(record)
const evidenceCategories = [
 ['education','Teaching',['india','international']],
 ['research','Research',['citations','applications','theses','reach','institutions','funding','chapters','researchcontexts']],
 ['distribution','Distribution',['holdings','editions']],
 ['professional','Professional contributions',['reviews','industry','patents']],
 ['publications','Publications',['publications']],
 ['findings','Selected evidence',['findings']],
]
const matchesCategory = (record, category) => !category ||
 (evidenceCategories.find(([id])=>id===category)?.[2] || [category]).includes(record.section)
const bookSummaries = {
 D:['Coauthor, second edition','The convolutional neural networks chapter is cited in accelerator fault-prediction research.'],
 K:['Sole author','An Aalborg University thesis uses the book to guide LSTM architecture and dropout choices.'],
 R:['Coauthor','The SkyNet paper cites the book when describing its approach to hyperparameter tuning.'],
 S:['Sole author','The University of Basrah lists the book among the required texts for Data Science.'],
}
const featuredEvidence = [
 ['Teaching','University of Basrah','The Data Science syllabus lists <cite>Smarter Decisions</cite> under Required Texts.','international','University of Basrah','Syllabus, p. 13'],
 ['Graduate research','Aalborg University','A master’s thesis cites <cite>Learn Keras</cite> while explaining its LSTM architecture and dropout choices.','theses','Forecasting af finansielle aktiver','Thesis, p. 78'],
 ['Applied research','Jefferson Laboratory','An accelerator fault-prediction study cites the convolutional neural networks chapter of <cite>Deep Learning with Python</cite>.','citations','Accelerating cavity fault prediction using deep learning at Jefferson Laboratory','Paper, p. 13'],
]
const publicationGroups = [
 ['citations','Citing works',['citations']],
 ['use','Documented use and training',['applications','industry']],
 ['education','Teaching adoption',['india','international']],
 ['editions','Translations',['editions']],
 ['holdings','Library records',['holdings']],
 ['chapters','Chapter references',['chapters']],
 ['context','Affiliations, funding and citation metrics',['institutions','funding','reach','researchcontexts']],['patents','Patent literature references',['patents']]
]
function publicationPage(record){
 const related=publicationGroups.map(([id,label,sections])=>({
  id,label,records:sections.flatMap(section=>db[section]).filter(r=>keys(r).includes(record.work))
 }))
 const active=related.find(group=>group.id===params.get('view')&&group.records.length)||related.find(group=>group.records.length)||related[0]
 const highlights=db.findings.filter(r=>keys(r).includes(record.work)&&r.role!=='Historical listing · not reconfirmed').slice(0,4)
 rows=active.records
 const legacyView=params.has('view')
 const book=Object.hasOwn(pubs, record.work)
 const counts=related.filter(group=>group.records.length)
 const selected=book?featuredEvidence.flatMap(([,institution,description,section,title,sourceLabel])=>{
  const evidence=db[section].find(item=>item.title===title&&keys(item).includes(record.work))
  return evidence?[{label:institution,description,evidence,sourceLabel}]:[]
 }):[]
 const springer=publisher.find(([work])=>work===record.work)?.[1]
 $('.hero').innerHTML=`<div><div class="over">${esc([record.role,record.venue,record.year].filter(Boolean).join(' · '))}</div><h1>${esc(record.title)}</h1><p>${esc(record.note)}</p><div class="links pub-actions">${link(record.url,'Original publication','green')}<a class="small" href="#publications">All publications</a></div></div>`
 $('#spot').innerHTML=`${selected.length||highlights.length?`<section class="panel publication-highlights"><h2>Selected evidence</h2>${selected.map(({label,description,evidence,sourceLabel})=>`<div class="publication-example"><h3>${label}</h3><p>${description}</p><a class="small" target="_blank" rel="noopener noreferrer" href="${esc(evidence.url)}">${sourceLabel}</a></div>`).join('')}<ul>${highlights.filter(r=>!selected.some(({evidence})=>evidence.url===r.url)).map(r=>`<li><a class="small" href="${evidenceUrl(r)}">${esc(r.title)}</a></li>`).join('')}</ul></section>`:''}
 ${springer?`<p class="reach-note">Springer reported ${springer} access events for this title on December 18, 2026. The figure counts repeat accesses.</p>`:''}
 ${counts.length?`<p class="book-evidence-action"><a class="small" href="#evidence?work=${encodeURIComponent(record.work)}">See all evidence for this ${book?'book':'publication'}</a></p>`:''}
 ${legacyView?`<h2 class="publication-group">${active.label}</h2>`:''}`
 return !legacyView
}
function detail(r){
 show(`<div class="over">${esc([r.country,r.role,r.year].filter(Boolean).join(' · '))}</div><h2 dir="auto">${esc(r.title)}</h2><p>${esc(r.venue)}</p>${r.section==='publications'?'':pub(r)}<p>${esc(r.note)}</p>${r.secondTitle?`<p>Also reviewed · ${esc(r.secondTitle)}</p>`:''}<div class="links">${link(r.url,'Open source','green')}${r.proof&&r.proof!==r.url?link(r.proof,'Supporting record','small'):''}${r.secondUrl?link(r.secondUrl,r.secondYear+' edition','small'):''}${r.section==='publications'&&canOpenPublication(r)?`<a class="small" href="${publicationUrl(r.work)}">Publication evidence</a>`:''}<button id="copy-link">Copy evidence link</button><button id="copy">Copy reference</button></div>`)
 const copyLink=$('#copy-link')
 if(copyLink)copyLink.onclick=async()=>{
  const url=new URL(evidenceUrl(r),location.href).href
  try{await navigator.clipboard.writeText(url);copyLink.textContent='Link copied'}catch{copyLink.outerHTML=`<input aria-label="Evidence link" readonly value="${esc(url)}">`}
 }
 $('#copy').onclick=async()=>{let str=[r.title,r.venue,r.year,r.note,r.url,r.proof,r.secondUrl].filter(Boolean).join(' · ');try{await navigator.clipboard.writeText(str);$('#copy').textContent='Copied'}catch{$('#copy').outerHTML=`<textarea readonly>${esc(str)}</textarea>`}}
}
const codes={'India':'IND','Iraq':'IRQ','Romania':'ROU','Argentina':'ARG','Mexico':'MEX','Greece':'GRC','Croatia':'HRV','United Kingdom':'GBR','Palestine':'PSE','Poland':'POL','Portugal':'PRT','Germany':'DEU','Spain':'ESP','Italy':'ITA','Türkiye':'TUR','Taiwan':'TWN','Finland':'FIN','United States':'USA','Canada':'CAN','South Africa':'ZAF','Brazil':'BRA','Sweden':'SWE','Netherlands':'NLD','Indonesia':'IDN','Pakistan':'PAK','Colombia':'COL','Egypt':'EGY','Japan':'JPN','China':'CHN','Vietnam':'VNM'}
function map(){
 const m=$('#mode').value,a=m==='classes'?[...db.india,...db.international]:db[m].filter(r=>r.role!=='Catalog only'),cs=unique(a.map(r=>r.country)).sort(),dict=Object.fromEntries(cs.map(c=>[codes[c],c]))
 $('#geo').textContent=cs.length+' countries · '+a.length+(m==='classes'?' curriculum listings':m==='theses'?' graduate works':' library records excluding catalog-only entries')
 $('#map').innerHTML=`<svg class="map" viewBox="0 0 720 300" role="img" aria-label="World map. Choose a highlighted country below.">${Object.entries(land).map(([k,p])=>`<path d="${p}" ${dict[k]?`class="active" data-code="${k}"><title>${dict[k]}</title>`:'>'}</path>`).join('')}${[['PSE',430,107],['HRV',391,80],['TWN',602,122],['PRT',343,91],['NLD',370,66]].filter(([k])=>dict[k]).map(([k,x,y])=>`<circle cx="${x}" cy="${y}" r="4.2" data-code="${k}"><title>${dict[k]}</title></circle>`).join('')}</svg>`
 $('#place').innerHTML=opts(cs.map(c=>[c,c+' ('+a.filter(r=>r.country===c).length+')']),'Choose country')
 function pick(c){$('#place').value=c;document.querySelectorAll('[data-code]').forEach(x=>x.classList.toggle('selected',codes[c]===x.dataset.code));let l=$('#countrylink'),n=a.filter(r=>r.country===c).length;l.textContent=c?'View '+n+' record'+(n===1?'':'s'):'Explore records';l.href='#'+(m==='classes'?(c==='India'?'india':c?'international':'evidence?category=education'):m)+(c?'?country='+encodeURIComponent(c):'')+(m==='holdings'?(c?'&':'?')+'scope=collection':'')}
 $('#place').onchange=e=>pick(e.target.value);document.querySelectorAll('[data-code]').forEach(x=>x.onclick=()=>pick(dict[x.dataset.code]));pick('')
}
const worldcat=[['K','426','1055830716'],['D','288','1246247219'],['S','996','955130612'],['R','1,084','1091902338']]
const publisher=[['K','44k','214'],['D','81k','644']]
function distribution(){
 return `<div class="reach-grid">
 <section class="panel"><h2>WorldCat library coverage</h2><p>Reported library associations by title, December 17, 2026.</p><div class="metrics-table">${worldcat.map(([k,n,id])=>`<a href="https://search.worldcat.org/title/${id}" target="_blank" rel="noopener noreferrer"><span>${name(k)}</span><strong>${n}</strong></a>`).join('')}</div><p class="fine">Any edition or format. For Deep Learning with Python, 229 associations are specifically the 2021 second-edition e-book. Counts can overlap and are not unique libraries, course adoptions or sales.</p><a class="small" href="#holdings">Explore ${db.holdings.length} curated catalog records</a><p class="fine">All four titles also appear on O’Reilly Learning: <a href="https://www.oreilly.com/library/view/learn-keras-for/9781484242407/" target="_blank" rel="noopener">Keras</a> · <a href="https://www.oreilly.com/library/view/deep-learning-with/9781484253649/" target="_blank" rel="noopener">PyTorch</a> · <a href="https://www.oreilly.com/library/view/smarter-decisions/9781785884191/" target="_blank" rel="noopener">Smarter Decisions</a> · <a href="https://www.oreilly.com/library/view/applied-supervised-learning/9781838556334/" target="_blank" rel="noopener">Applied R</a>. Listings do not establish usage.</p></section>
 <section class="panel"><h2>Publisher & readership signals</h2><p>Springer book-level displays, December 18, 2026.</p><div class="metrics-table"><div class="metric-head"><span>Book</span><span>Accesses</span><span>Citations</span></div>${publisher.map(([k,access,cites])=>`<a class="publisher-row" href="${pubs[k][2]}" target="_blank" rel="noopener noreferrer"><span>${name(k)}</span><strong>${access}</strong><strong>${cites}</strong></a>`).join('')}</div><div class="readership"><a href="https://www.researchgate.net/profile/Jojo-Moolayil" target="_blank" rel="noopener noreferrer"><b>1,107 citations · 2,561 reads</b><small>ResearchGate · public profile, 17 book/chapter records</small></a><a href="https://link.altmetric.com/details/143253872" target="_blank" rel="noopener noreferrer"><b>288 Mendeley saves</b><small>Deep Learning with Python · second edition</small></a></div><p class="fine">Provider metrics use different coverage and may overlap. Accesses and reads are events, not unique readers; ResearchGate can conflate editions. Never add citation totals across providers.</p></section></div>`
}
const coverIsbns = {D:'9781484253649',K:'9781484242407',R:'9781838556334',S:'9781785884191'}
function cover(work){
 const isbn=coverIsbns[work]
 return `<img class="book-cover" src="https://www.oreilly.com/covers/urn:orm:book:${isbn}/296w/?format=webp" alt="" width="148" height="208" decoding="async" referrerpolicy="no-referrer">`
}
function bookList(){
 return `<div class="book-list">${db.publications.filter(r=>r.role==='Book').map(({work,title,venue,year})=>`
  <article class="book-entry">
   <a class="book-art book-art-${work}" href="${publicationUrl(work)}" tabindex="-1" aria-hidden="true">${cover(work)}</a>
   <div class="book-description"><p class="eyebrow">${esc(venue)} · ${esc(year)}</p>
   <h3><a href="${publicationUrl(work)}">${esc(title)}</a></h3>
   <p class="book-role">${bookSummaries[work][0]}</p><p class="book-impact">${bookSummaries[work][1]}</p></div>
  </article>`).join('')}</div>`
}
function overview(){
 const courses=[...db.india,...db.international]
 const basrah=courses.find(record=>record.title==='University of Basrah'&&record.work==='S')
 const categories=[
  ['education','Teaching','college',`<strong>${courses.length}</strong> curriculum listings across <strong>${count(courses,'title')}</strong> named institutions`],
  ['research','Research','quote',`<strong>${db.citations.length}</strong> citing works, including <strong>${db.theses.length}</strong> theses and dissertations`],
  ['distribution','Distribution','globe','Library holdings, translations and publisher figures'],
 ]
 $('#home').innerHTML=`<div class="impact-grid">
  <section class="featured-evidence" aria-labelledby="featured-title">
   <div class="featured-copy">
    <p class="evidence-kicker">Teaching <span>Required reading</span></p>
    <h2 id="featured-title">University of Basrah</h2>
    <p class="featured-course">Data Science · CSITCIS402 · Iraq</p>
    <p>The university’s syllabus lists <cite>Smarter Decisions</cite> first under “Required Texts.”</p>
    <div class="links"><a class="green" href="${esc(basrah.url)}" target="_blank" rel="noopener noreferrer">View syllabus, p. 13</a><a class="small" href="${publicationUrl('S')}">About the book</a></div>
   </div><div class="featured-cover">${cover('S')}</div>
  </section>
  <section class="impact-browse" aria-labelledby="browse-title">
   <h2 id="browse-title">Browse by impact</h2>
   ${categories.map(([id,label,graphic,description])=>`<a class="impact-category" href="#evidence?category=${id}"><span class="impact-icon">${icon(graphic,19)}</span><span><b>${label}</b><span class="category-description">${description}</span></span></a>`).join('')}
   <a class="small" href="#evidence">Search all evidence</a>
  </section>
 </div>
 <section class="portfolio-section book-section" aria-labelledby="four-books"><div class="flex section-heading"><h2 id="four-books">Books</h2><a class="small" href="#publications">All publications</a></div>${bookList()}</section>
 <section class="portfolio-section research-section" aria-labelledby="selected-research">
  <div class="flex section-heading"><h2 id="selected-research">Selected research</h2><a class="small" href="#evidence?category=research">Explore research evidence</a></div>
  <div class="evidence-stories">${featuredEvidence.slice(1).map(([category,institution,description,section,title,sourceLabel])=>{
   const record=db[section].find(item=>item.title===title)
   const label=section==='theses'?'Used to guide a method':'Chapter citation'
   return `<article class="evidence-story"><p class="eyebrow">${category} · ${label}</p><h3>${institution}</h3>
    <p>${description}</p><a class="small" href="${esc(record.url)}" target="_blank" rel="noopener noreferrer">${sourceLabel}</a></article>`
  }).join('')}</div>
 </section>`
}
function impactSummary(){
 const curricula=[...db.india,...db.international]
 const bookTranslations=db.editions.filter(record=>record.role==='Simplified Chinese translation'&&Object.hasOwn(pubs,record.work))
 const researchEvidence=db.theses.find(record=>record.title==='Forecasting af finansielle aktiver')
 const selectedByBook = [
  ['D','Research citation','The Jefferson Laboratory study on accelerator cavity faults cites the convolutional neural networks chapter.','citations','Accelerating cavity fault prediction using deep learning at Jefferson Laboratory','Paper, p. 13'],
  ['K','Documented method use','An Aalborg University thesis explains how the book informed LSTM architecture and dropout choices.','theses','Forecasting af finansielle aktiver','Thesis, p. 78'],
  ['R','Applied research citation','The ByteDance and Hong Kong Polytechnic University SkyNet paper cites the book in its discussion of hyperparameter tuning.','industry','SkyNet issue detection across three online services','Paper, §4.2'],
  ['S','Required reading','The University of Basrah lists the book first among required texts in its Data Science syllabus.','international','University of Basrah','Syllabus, p. 13'],
 ]
 $('#home').innerHTML=`<section class="impact-brief" aria-label="Academic impact by area">
  <article>
   <h2>University teaching</h2>
   <p class="impact-measure"><strong>${curricula.length}</strong> curriculum listings across <strong>${count(curricula,'title')}</strong> named institutions</p>
   <p>The books appear in formal syllabi as required texts, recommended reading, and references. Some institutions share curricula.</p>
   <a class="small" href="#evidence?category=education">Browse teaching evidence</a>
  </article>
  <article>
   <h2>Independent research</h2>
   <p class="impact-measure"><strong>${db.citations.length}</strong> curated citing works, including <strong>${db.theses.length}</strong> theses and dissertations</p>
   <p>Some researchers describe how the books informed their methods. At Aalborg, a thesis explains how <cite>Learn Keras</cite> guided its model design.</p>
   <div class="links"><a class="small" href="#evidence?category=research">Browse research evidence</a><a class="small" href="${esc(researchEvidence.url)}" target="_blank" rel="noopener noreferrer">Aalborg thesis, p. 78</a></div>
  </article>
  <article>
   <h2>International reach</h2>
   <p class="impact-measure"><strong>${bookTranslations.length}</strong> published book translations and <strong>${db.holdings.length}</strong> curated library records</p>
   <p>Tsinghua University Press published Chinese editions of <cite>Smarter Decisions</cite> and <cite>Learn Keras</cite>. The distribution index also lists the publisher’s reported book access events.</p>
   <a class="small" href="#evidence?category=distribution">Browse distribution evidence</a>
  </article>
 </section>
 <section class="portfolio-section impact-by-book" aria-labelledby="impact-books-heading">
  <h2 id="impact-books-heading">Impact by book</h2>
  <table class="impact-table">
   <thead><tr><th scope="col">Book</th><th scope="col">What the source establishes</th><th scope="col">Source</th></tr></thead>
   <tbody>${selectedByBook.map(([work,label,description,section,title,source])=>{
    const record=db[section].find(item=>item.title===title)
    return `<tr><th scope="row"><a href="${publicationUrl(work)}">${esc(name(work))}</a><span>${bookSummaries[work][0]}</span></th>
     <td><strong>${label}</strong><p>${description}</p></td>
     <td><a class="small" href="${esc(record.url)}" target="_blank" rel="noopener noreferrer">${source}</a></td></tr>`
   }).join('')}</tbody>
  </table>
 </section>`
}
function evidenceNavigation(){
 const current=params.get('category')||''
 const categories=[['','All evidence'],...evidenceCategories.slice(0,4)]
 const categoryLink=id=>{
  const query=new URLSearchParams()
  if(id)query.set('category',id)
  for(const key of ['work','q'])if(params.has(key))query.set(key,params.get(key))
  return '#evidence'+(query.size?'?'+query:'')
 }
 return `<nav class="evidence-categories" aria-label="Evidence categories">${categories.map(([id,label])=>`<a href="${esc(categoryLink(id))}"${current===id?' aria-current="page"':''}>${label}</a>`).join('')}</nav>`
}
function evidenceLabel(record){
 const role=record.role.toLowerCase()
 if(['india','international'].includes(record.section)){
  if(role.startsWith('required')||role.startsWith('essential'))return 'Required reading'
  if(role.startsWith('recommended')||role.startsWith('suggested'))return 'Recommended reading'
 }
 if(record.section==='holdings'){
  if(/^(print|digital holding)$/i.test(record.role))return 'Library holding'
  if(/^catalog( only| listing)$/i.test(record.role))return 'Catalog listing'
 }
 return record.role
}
function researchChart(){
 const totals=new Map()
 for(const record of db.citations)if(/^20\d{2}$/.test(record.year))totals.set(record.year,(totals.get(record.year)||0)+1)
 const max=Math.max(...totals.values())
 return `<details class="panel evidence-disclosure"><summary>Citing works by year</summary><p>Publication years in the curated evidence index.</p>
 <div class="chart">${[...totals].sort().map(([year,total])=>`<button data-year="${year}" aria-label="${total} citing works in ${year}"><b>${total}</b><i style="height:${total/max*74}%"></i>${year}</button>`).join('')}</div></details>`
}
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replaceAll('’',"'")
const heading=$('.hero').innerHTML
$('#about').onclick=showMethodology
function route(){
 modal.close()
 let [id,q]=location.hash.slice(1).split('?');params=new URLSearchParams(q);tab=id==='recognition'?'publications':Object.hasOwn(sections,id)||id==='impact'?id:'overview';
 const publication=tab==='publication'?db.publications.find(record=>record.work===params.get('work')&&canOpenPublication(record)):null
 if(tab==='publication'&&!publication){location.replace('#publications');return}
 let g=groups.find(x=>x.slice(2).includes(tab))
 const narrative=tab==='overview'||tab==='impact'
 const nav=narrative?tab:g[0]==='Publications'?'publications':'evidence'
 $('#menu').innerHTML=[['overview','Overview'],['publications','Books'],['impact','Impact Summary'],['evidence','Evidence']].map(([id,label])=>`<a href="#${id}"${nav===id?' aria-current="page"':''}>${label}</a>`).join('')
 $('#archive').hidden=narrative;$('#home').hidden=!narrative
 $('#sub').hidden=narrative||tab==='publication'||tab==='publications'||tab==='evidence'
 $('.hero').classList.toggle('inner',tab!=='overview')
 if(narrative){
  if(tab==='overview'){$('.hero').innerHTML=heading;overview()}
  else {
   $('.hero').innerHTML='<div><h1>Impact Summary</h1><p>Jojo John Moolayil’s four books make machine learning and decision science teachable and usable. University syllabi show where the books are taught or recommended, research papers and theses show how they are cited and used, and library records show where they are available.</p></div>'
   impactSummary()
  }
  window.scrollTo(0,0)
  return
 }
 let [title,desc,h,s,find]=sections[tab];rows=tab==='evidence'?all.filter(record=>matchesCategory(record,params.get('category'))):db[tab]
 $('#sub').innerHTML=g.slice(2).filter(k=>k!=='overview'&&k!=='publication').map(k=>`<a class="${k===tab?'on':''}" href="#${k}">${sections[k][0]} <b>${k==='evidence'?all.length:db[k].length}</b></a>`).join('')
 $('.hero').innerHTML=`<div>${tab==='evidence'||tab==='publications'?'':`<div class="over">${g[0]}</div>`}<h1>${title}</h1><p>${desc}</p></div>`
 $('#spot').innerHTML=h?`<div class="callout"><div><b>${h}</b><p>${s}</p></div><button class="small" id="feature">View evidence</button></div>`:''
 if(tab==='chapters'){
  const tallies=new Map()
  for(const record of rows){
   tallies.set(record.role,(tallies.get(record.role)||0)+1)
  }
  $('#spot').innerHTML='<div class="chapter-links">'+[...tallies].sort((a,b)=>b[1]-a[1]).map(([chapter,total])=>'<a href="#chapters?type='+encodeURIComponent(chapter)+'" class="chapter-link"><b>'+total+'</b> '+esc(chapter)+'</a>').join('')+'</div>'
 }
 if(h&&$('#feature'))$('#feature').onclick=()=>detail(tab==='publications'?db.reviews.find(r=>r.note.includes('Ketkar')):rows.find(r=>JSON.stringify(r).includes(find))||rows[0])
 if(publication){
  const overviewOnly=publicationPage(publication)
  for(const selector of ['.tools','.info','#list','#pages'])$(selector).hidden=overviewOnly
  if(overviewOnly){window.scrollTo(0,0);return}
 }else for(const selector of ['.tools','.info','#list','#pages'])$(selector).hidden=false
 if(tab==='publications'){
  $('#spot').innerHTML=`<h2>Books</h2>${bookList()}<div class="flex section-heading publications-index"><h2>Articles</h2><a class="small" href="#editions">Translations and editions</a></div>`
  if(!params.has('work')||!Object.hasOwn(pubs,params.get('work')))rows=rows.filter(record=>record.role!=='Book')
 }
 if(tab==='evidence'){
  $('#spot').innerHTML=`<div id="category-nav">${evidenceNavigation()}</div><div class="archive-links">${params.get('category')==='education'?'<a href="#historical">Historical curriculum evidence</a>':params.get('category')==='distribution'?'<a href="#holdings">Library records and map</a><a href="#editions">Translations</a>':params.get('category')==='professional'?'<a href="#reviews">Technical reviews</a><a href="#patents">Patent references</a><a href="#industry">Industry and training</a>':params.get('category')==='research'?'<a href="#citations">Citing works</a><a href="#theses">Theses</a><a href="#applications">Research applications</a><a href="#researchcontexts">Institutional &amp; applied research</a>':''}</div>`
  if(params.get('category')==='distribution')$('#spot').insertAdjacentHTML('beforeend',`<details class="panel evidence-disclosure"><summary>Publisher figures and library coverage</summary>${distribution()}</details>`)
 }
 if(tab==='holdings'){
  $('#spot').innerHTML=distribution()
  $('#spot').insertAdjacentHTML('beforeend',`<details class="panel evidence-disclosure"><summary>Explore evidence by country</summary><div class="mapbar"><select id="mode" aria-label="Map dataset"><option value="holdings">Libraries</option><option value="classes">Curricula</option><option value="theses">Theses</option></select></div><p id="geo"></p><div id="map"></div><div class="mapbar flex"><select id="place" aria-label="Choose country"></select><a id="countrylink" class="small"></a></div></details>`)
  $('#mode').onchange=map
  map()
 }
 if(tab==='citations'){
  $('#spot').insertAdjacentHTML('beforeend',researchChart())
  document.querySelectorAll('[data-year]').forEach(el=>el.onclick=()=>location.hash='citations?year='+el.dataset.year)
 }
 if($('#sub .on')&&!$('#sub').hidden)$('#sub .on').scrollIntoView({block:'nearest',inline:'nearest'})
 $('#more-filters').open=['type','year','country'].some(key=>params.has(key))
 let works=unique(rows.flatMap(keys))
 $('#work').innerHTML=opts([...works.filter(k=>pubs[k]).map(k=>[k,name(k)]),...(works.some(k=>!pubs[k])?[['articles','Articles only'],...works.filter(k=>!pubs[k]).map(k=>[k,k])]:[])],'All works')
 $('#work').parentElement.hidden=Boolean(publication)||works.length<2
 for(let [key,prop,t] of [['country','country','All countries'],['type','role','All types'],['year','year','All years']]){
 let vs=unique(rows.map(r=>r[prop])).sort();if(key==='year')vs.reverse()
 let el=$('#'+key);el.innerHTML=opts(vs.map(x=>[x,x]),t);el.parentElement.hidden=vs.length<2
 }
 $('#q').placeholder='Search '+title.toLowerCase()
 for(let el of document.querySelectorAll('.tools input,.tools select')){
 el.value=params.get(el.id)||''
 el.oninput=()=>{if(el.value)params.set(el.id,el.value);else params.delete(el.id);history.replaceState(null,'','#'+tab+(params.size?'?'+params:''));render();if(tab==='evidence')$('#category-nav').innerHTML=evidenceNavigation()}
 }
 sort=0;render();window.scrollTo(0,0)
 if(tab==='evidence'&&params.has('record')){
  const record=all.find(r=>evidenceId(r)===params.get('record'))
  if(record)detail(record)
 }
}
$('#sort').onclick=()=>{sort=(sort+1)%4;render()}
function render(n=0){
 page=n
 let w=tab==='publication'?null:params.get('work'),cat=params.get('category'),words=norm(params.get('q')||'').trim().split(/\s+/)
 filtered=rows.filter(r=>matchesCategory(r,cat)&&(!w||(w==='articles'?keys(r).some(k=>!Object.hasOwn(pubs,k)):keys(r).includes(w)))&&['year','country','type'].every(k=>!params.get(k)||r[k==='type'?'role':k]===params.get(k))&&(params.get('scope')!=='collection'||r.role!=='Catalog only')&&words.every(s=>norm([r.title,r.venue,titles(r),r.country,r.note,r.domain,r.role,r.year,sections[r.section][0],r.secondTitle].join(' ')).includes(s)))
 if(sort)filtered.sort((a,b)=>sort===3?a.title.localeCompare(b.title):!a.year||!b.year?Number(!a.year)-Number(!b.year):(sort===1?-1:1)*a.year.localeCompare(b.year))
 $('#sort').innerHTML=icon('sort')+['Featured first','Newest first','Oldest first','A–Z'][sort]
 let total=filtered.length,start=n*12,end=Math.min(total,start+12),inst=['india','international','historical','holdings','institutions'].includes(tab)||cat==='education',own=['publications','reviews'].includes(tab),city=count(filtered,'country')
 $('#summary').innerHTML=`<strong>${total} ${total===1?'record':'records'}</strong>${inst?' · '+count(filtered,'title')+(count(filtered,'title')===1?' institution':' institutions'):''}${city>1?' · '+city+' countries':''}${params.get('scope')?' · Catalog only excluded':''}${cat==='education'?' · Curricula':''}${[...params.keys()].some(key=>tab!=='publication'||!['work','view'].includes(key))?'<button id="reset">Reset</button>':''}`
 $('#more-filters').hidden=[...$('#more-filters').querySelectorAll('label')].every(label=>label.hidden)
 if($('#reset'))$('#reset').onclick=()=>{const keep=tab==='publication'?publicationUrl(params.get('work'))+(params.has('view')?'&view='+encodeURIComponent(params.get('view')):''):'#'+tab;history.replaceState(null,'',keep);route()}
 $('#export').disabled=!total
 $('#list').innerHTML=total?`<div class="row"><span>${inst?'Institution':own?'Title':tab==='citations'?'Citing publication':'Record'}</span><span>${own?'Contribution':'Related work'}</span><span>Year</span><span>Source</span></div>`+filtered.slice(start,end).map((r,i)=>`<div class="row item" data-index="${i+start}"><div>${tab==='publications'&&canOpenPublication(r)?`<a class="publication-link" dir="auto" href="${publicationUrl(r.work)}">${esc(r.title)}</a>`:`<button dir="auto">${esc(r.title)}</button>`}<div class="sub">${esc([['evidence'].includes(tab)?sections[r.section][0]:'',r.country,r.venue,r.domain].filter(Boolean).join(' · '))}</div></div><div>${own?'':pub(r)}<div class="sub">${esc(evidenceLabel(r))}${r.metric?' · '+r.metric+' citations':''}</div></div><span>${esc(r.year||'—')}</span><div>${tab==='evidence'?link(r.url,'Source','source-text'):link(r.url)}</div></div>`).join(''):`<div class="empty">No matches. Try another keyword or reset the filters.</div>`
 document.querySelectorAll('.item').forEach(el=>el.onclick=e=>{if(!e.target.closest('a'))detail(filtered[el.dataset.index])})
 $('#pages').innerHTML=total?`<span>${start+1}–${end} of ${total}</span><div><button id="prev" ${n?'':'disabled'}>Previous</button><button id="next" ${end===total?'disabled':''}>Next</button></div>`:''
 if(total)for(let [i,d] of [['prev',-1],['next',1]])$('#'+i).onclick=()=>{render(n+d);$('.tools').scrollIntoView()}
}
$('#export').onclick=()=>{
 const out=[['Section','Title','Venue or course','Country','Year','Publication','Type','Evidence','Source','Additional edition','Additional source','Supporting record','Citations to paper'],...(tab==='overview'?all:filtered).map(r=>[sections[r.section][0],r.title,r.venue,r.country,r.year,titles(r),r.role,r.note,r.url,r.secondTitle,r.secondUrl,r.proof,r.metric])]
 const csv=out.map(row=>row.map(v=>'"'+String(v||'').replace(/^[=+@-]/,"'$&").replaceAll('"','""')+'"').join(',')).join('\r\n')
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff',csv],{type:'text/csv;charset=utf-8'}));a.download='Moolayil-'+tab+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
async function loadData(){
 db=await (await fetch('./records.json?v=20261219')).json()
 all=Object.entries(db).flatMap(([section,rs])=>rs.map(r=>Object.assign(r,{section})))
 window.onhashchange=route;route()
}
loadData().catch(()=>{$('#home').textContent='Unable to load the collection. Please reload the page.'})

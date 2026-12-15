const $=s=>document.querySelector(s), esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const paths={book:'M12 6Q8 3 2 4V19Q8 18 12 21Q16 18 22 19V4Q16 3 12 6V21',info:'M12 11v6M12 7v.2M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0',save:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',quote:'M3 6h7v8l-4 5H3l3-6H3ZM14 6h7v8l-4 5h-3l3-6h-3Z',college:'M2 9 12 3l10 6ZM5 12v6m5-6v6m4-6v6m5-6v6M2 21h20',globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20',source:'M10 4H4v16h16v-6M14 3h7v7M21 3 11 13',file:'M5 3h9l5 5v13H5ZM14 3v6h5M9 13h6m-6 4h6',search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',sort:'M4 6h16M4 12h11M4 18h6'}
const icon=(name,n=18)=>'<svg aria-hidden="true" width="'+n+'" height="'+n+'" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[name]+'"/></svg>'
const pubs={K:['Learn Keras for Deep Neural Networks','Apress · 2019 · Sole author','https://doi.org/10.1007/978-1-4842-4240-7'],D:['Deep Learning with Python','Apress · 2021 · Second edition with Nikhil Ketkar','https://doi.org/10.1007/978-1-4842-5364-9'],S:['Smarter Decisions','Packt · 2016 · Sole author · The Intersection of Internet of Things and Decision Science','https://www.oreilly.com/library/view/smarter-decisions/9781785884191/'],R:['Applied Supervised Learning with R','Packt · 2019 · With Karthik Ramasubramanian','https://www.oreilly.com/library/view/applied-supervised-learning/9781838556334/']}
for(let [id,ic] of [['about','info'],['export','save'],['books','book'],['search','search']]){let el=$('#'+id);if(el.textContent)el.setAttribute('aria-label',el.textContent);el.insertAdjacentHTML('afterbegin',icon(ic))}
const modal=$('dialog'), show=html=>{$('article').innerHTML=html;modal.showModal()}
$('#close').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal&&e.offsetX<0)modal.close()}
$('#about').onclick=()=>show('<div class="over">Reviewed December 14, 2026</div><h2>How to read the counts</h2><p><b>Citations</b> counts distinct citing works in this curated collection. It includes journal articles, conference papers, theses and other sources. A paper citing two chapters or books counts once and appears under each relevant book filter. A bibliography entry alone does not establish how the authors used the work.</p><p><b>Curriculum records</b> count course or program listings. An institution can have several. Shared syllabi can occur at multiple colleges. The year refers to the document, regulation or session, which may differ from the first year of use. A dash means the date was unclear.</p><p><b>International</b> covers institutions outside India. Module guides, lecture bibliographies and reading lists qualify. Only an explicit required or essential designation establishes that status. Library holdings and theses do not count as course adoption.</p><p>Some syllabi shorten the Smarter Decisions subtitle to “IoT and Data Science”. Attribution uses the author, title and publication details. Deep Learning with Python refers to the 2021 Ketkar and Moolayil edition.</p><p>This is a manually reviewed snapshot. Totals cover the linked examples only. Select a title to inspect the evidence or export the current filtered tab, including all pages.</p><p>The publisher totals were retrieved on December 14, 2026. They overlap with this collection and accesses may include repeat visits. The chart shows publication years, not a census of annual citations. The evidence index counts each section separately. Technical review counts group editions. Map boundaries from Natural Earth via QGIS.</p>')
const groups=[['Overview','home','overview','findings'],['Research','quote','citations','applications','theses','reach','institutions','funding','chapters'],['Education','college','india','international','holdings'],['Publications','book','publications','editions','publication'],['Professional work','bag','reviews','industry'],['Evidence','file','evidence']]
Object.assign(paths,{home:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',star:'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z',bag:'M3 7h18v13H3zM8 7V4h8v3M3 12q9 4 18 0M12 13v3'})
const sections={
publication:['Publication evidence',''],
 findings:['Key findings','Selected evidence of how Jojo John Moolayil’s work has been used in research, teaching, and industry.'],
 institutions:['Notable institutions','Selected institutions based on affiliations printed on citing papers and theses. Open an entry for the author and the cited work.'],
 reach:['Highly cited research','Citation counts for selected papers that cite this portfolio. Counts apply to the papers themselves. Providers use different coverage and update schedules.'],
 funding:['Government-funded research','Public funding reported by the authors of citing studies. Open an entry to see the funding agency, award or contract details, and source.'],
 chapters:['Chapter-level impact','References identifying a chapter by title, DOI or page range. A paper can appear under more than one chapter.'],
citations:['Citations','Citing papers, dissertations and professional publications. Select any record for the source and its citation context.','A decision about training data','An engineering study cites Learn Keras when explaining its 80/20 data split and Python implementation.','sulfide scales'],
applications:['Research applications','Passages connecting a publication to a method, implementation or technical explanation. These works also appear in Citations.','Predicting school dropout','Researchers cite the opening Keras chapter when describing how they used dropout to reduce overfitting in a six-layer classifier.','dropout identification'],
theses:['Graduate theses','Master’s and doctoral work from university repositories. Each thesis appears once, even when it cites several chapters.','Four references in one thesis','A study at Universidade Federal do Pará identifies four separate passages citing the chapter on convolutional networks.','Federal do Pará'],
india:['India curricula','Indian college and university syllabi, classified by the role assigned to the book in each document.','From the lab to the reading list','The University of Madras recommends Deep Learning with Python for its IT lab. An undergraduate course lists Smarter Decisions as a reference.','University of Madras'],
international:['International curricula','Module guides, course outlines and reading lists outside India. Each entry specifies whether a text is required, recommended or listed as a reference.','A postgraduate reading list','Warwick’s 2025–26 module guide includes pages 243–285 of Deep Learning with Python as indicative reading.','Warwick'],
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
$('#books').onclick=()=>location.hash='publications'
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
const publicationGroups = [
 ['citations','Citing works',['citations']],
 ['use','Documented use and training',['applications','industry']],
 ['education','Teaching adoption',['india','international']],
 ['editions','Translations',['editions']],
 ['holdings','Library records',['holdings']],
 ['chapters','Chapter references',['chapters']],
 ['context','Affiliations, funding and citation metrics',['institutions','funding','reach']]
]
function publicationPage(record){
 const related=publicationGroups.map(([id,label,sections])=>({
  id,label,records:sections.flatMap(section=>db[section]).filter(r=>keys(r).includes(record.work))
 }))
 const active=related.find(group=>group.id===params.get('view')&&group.records.length)||related.find(group=>group.records.length)||related[0]
 const highlights=db.findings.filter(r=>keys(r).includes(record.work)).slice(0,4)
 rows=active.records
 $('.hero').innerHTML=`<div><div class="over">${esc([record.role,record.venue,record.year].filter(Boolean).join(' · '))}</div><h1>${esc(record.title)}</h1><p>${esc(record.note)}</p><div class="links pub-actions">${link(record.url,'Original publication','green')}<a class="small" href="#publications">All publications</a></div></div>`
 $('#spot').innerHTML=`${highlights.length?`<section class="panel publication-highlights"><h2>Selected evidence</h2><ul>${highlights.map(r=>`<li><a class="small" href="${evidenceUrl(r)}">${esc(r.title)}</a></li>`).join('')}</ul></section>`:''}
 <div class="chapter-links" aria-label="Publication evidence">${related.filter(group=>group.records.length).map(group=>`<a class="chapter-link" aria-current="${group===active?'page':'false'}" href="${publicationUrl(record.work)}&view=${group.id}"><b>${group.records.length}</b> ${group.label}</a>`).join('')}</div><h2 class="publication-group">${active.label}</h2>`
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
function overview(){
 let courses=[...db.india,...db.international],stats=[['quote',db.citations.length,'Citing works','Books and articles','citations'],['college',count(courses,'title'),'Teaching institutions',courses.length+' curriculum listings','evidence?category=education'],['file',db.theses.length,'Graduate theses',db.theses.filter(r=>r.role.startsWith('Doctoral')).length+' doctoral dissertations','theses'],['book',db.reviews.length,'Books reviewed',db.reviews.length+db.reviews.filter(r=>r.secondUrl).length+' credited editions','reviews']]
 let highs=[['bag','R','Hyperparameter tuning at ByteDance','The SkyNet team cites Applied Supervised Learning with R for its model tuning strategy.',db.industry[0]],['college','D','A reading list at Warwick','A postgraduate AI module lists 43 pages of Deep Learning with Python.',db.international[2]],['globe','S','Learn Keras in Chinese','Tsinghua University Press published a translated edition in 2020.',db.editions.find(record=>record.work==='K')]]
 let series={};for(let r of db.citations)if(/^20\d\d$/.test(r.year))series[r.year]=(series[r.year]||0)+1
 let ys=Object.keys(series).map(Number),max=Math.max(...Object.values(series)),bars=''
 for(let y=Math.min(...ys);y<=Math.max(...ys);y++)bars+=`<button data-year="${y}" title="${series[y]||0} publications in ${y}" ${series[y]?'':'disabled'}><b>${series[y]||0}</b><i style="height:${(series[y]||0)/max*74}%"></i>${y}</button>`
 $('#home').innerHTML=`<div class="stats">${stats.map(([i,n,t,s,k])=>`<a href="#${k}"><strong>${icon(i,24)}${n}</strong><b>${t}</b><small>${s}</small></a>`).join('')}</div>
 <div class="duo"><section class="panel"><div class="flex"><h2>Global reach</h2><select id="mode" aria-label="Map dataset"><option value="classes">Curricula</option><option value="theses">Graduate theses</option><option value="holdings">Libraries</option></select></div><p id="geo"></p><div id="map"></div><div class="mapbar flex"><select id="place" aria-label="Choose country"></select><a id="countrylink" class="small"></a></div></section>
 <section class="panel"><div class="flex"><h2>Selected highlights</h2><a class="small" href="#findings">All key findings</a></div>${highs.map(([i,c,h,s,r],j)=>`<button class="hi" data-high="${j}">${tile(c,i)}<span><b>${h}</b><small>${s}</small></span></button>`).join('')}</section></div>
 <div class="section flex"><h2>Four books</h2><a class="small" href="#publications">All publications</a></div><div class="shelf">${db.publications.slice(0,4).map(({work:k,title,venue,year})=>`<a class="${k}" href="${publicationUrl(k)}"><div class="flex">${tile(k,'book')}<small>${venue} · ${year}</small></div><h3>${title}</h3><b>${db.citations.filter(x=>keys(x).includes(k)).length} citing works</b><small>${courses.filter(x=>x.work===k).length} curriculum listing${courses.filter(x=>x.work===k).length===1?'':'s'}</small></a>`).join('')}</div>
 <div class="duo"><section class="panel"><h2>Citing works by year</h2><p>Publication years in this collection. Select a bar to explore the sources.</p><div class="chart">${bars}</div></section>
 <section class="panel journal"><h2>Publisher figures</h2><p>Springer book totals retrieved Dec 14, 2026. These overlap with the research index.</p>${[['D',652,'81k'],['K',213,'44k']].map(([k,n,s])=>`<a href="${pubs[k][2]}" target="_blank" rel="noopener"><b>${name(k)} ${icon('source',15)}</b><span><strong>${n}</strong> citations<small>${s} accesses</small></span></a>`).join('')}</section></div>`
 document.querySelectorAll('[data-high]').forEach(el=>el.onclick=()=>detail(highs[el.dataset.high][4]))
 document.querySelectorAll('[data-year]').forEach(el=>el.onclick=()=>location.hash='citations?year='+el.dataset.year)
 $('#mode').onchange=map;map()
}
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replaceAll('’',"'")
const heading=$('.hero').innerHTML
function route(){
 modal.close()
 let [id,q]=location.hash.slice(1).split('?');params=new URLSearchParams(q);tab=id==='recognition'?'publications':Object.hasOwn(sections,id)?id:'overview';
 const publication=tab==='publication'?db.publications.find(record=>record.work===params.get('work')&&canOpenPublication(record)):null
 if(tab==='publication'&&!publication){location.replace('#publications');return}
 let g=groups.find(x=>x.slice(2).includes(tab))
 $('#menu').innerHTML=groups.map(x=>`<a class="${g===x?'on':''}" href="#${x[2]}">${icon(x[1])}${x[0]}</a>`).join('')
 $('#menu .on').scrollIntoView({block:'nearest',inline:'nearest'})
 $('#export').disabled=false;$('#export').title=tab==='overview'?'Export the full evidence index':'Export filtered records';$('#archive').hidden=tab==='overview';$('#home').hidden=tab!=='overview';$('#sub').hidden=(g.length<=3&&tab!=='findings')
 $('.hero').classList.toggle('inner',tab!=='overview')
 if(tab==='overview'){$('.hero').innerHTML=heading;$('#books').onclick=()=>location.hash='publications';overview();window.scrollTo(0,0);return}
 let [title,desc,h,s,find]=sections[tab];rows=tab==='evidence'?all:db[tab]
 $('#sub').innerHTML=g.slice(2).filter(k=>k!=='overview'&&k!=='publication').map(k=>`<a class="${k===tab?'on':''}" href="#${k}">${sections[k][0]} <b>${k==='evidence'?all.length:db[k].length}</b></a>`).join('')
 $('.hero').innerHTML=`<div><div class="over">${g[0].toUpperCase()}</div><h1>${title}</h1><p>${desc}</p></div>`
 $('#spot').innerHTML=h?`<div class="callout"><div><b>${h}</b><p>${s}</p></div><button class="small" id="feature">View evidence</button></div>`:''
 if(tab==='chapters'){
  const tallies=new Map()
  for(const record of rows){
   tallies.set(record.role,(tallies.get(record.role)||0)+1)
  }
  $('#spot').innerHTML='<div class="chapter-links">'+[...tallies].sort((a,b)=>b[1]-a[1]).map(([chapter,total])=>'<a href="#chapters?type='+encodeURIComponent(chapter)+'" class="chapter-link"><b>'+total+'</b> '+esc(chapter)+'</a>').join('')+'</div>'
 }
 if(h)$('#feature').onclick=()=>detail(tab==='publications'?db.reviews.find(r=>r.note.includes('Ketkar')):rows.find(r=>JSON.stringify(r).includes(find))||rows[0])
 if(publication)publicationPage(publication)
 if($('#sub .on')&&!$('#sub').hidden)$('#sub .on').scrollIntoView({block:'nearest',inline:'nearest'})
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
 el.oninput=()=>{if(el.value)params.set(el.id,el.value);else params.delete(el.id);history.replaceState(null,'','#'+tab+(params.size?'?'+params:''));render()}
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
 filtered=rows.filter(r=>(!cat||(cat==='education'?['international','india'].includes(r.section):r.section===cat))&&(!w||(w==='articles'?r.work.length>2:keys(r).includes(w)))&&['year','country','type'].every(k=>!params.get(k)||r[k==='type'?'role':k]===params.get(k))&&(params.get('scope')!=='collection'||r.role!=='Catalog only')&&words.every(s=>norm([r.title,r.venue,titles(r),r.country,r.note,r.domain,r.role,r.year,sections[r.section][0],r.secondTitle].join(' ')).includes(s)))
 if(sort)filtered.sort((a,b)=>sort===3?a.title.localeCompare(b.title):!a.year||!b.year?Number(!a.year)-Number(!b.year):(sort===1?-1:1)*a.year.localeCompare(b.year))
 $('#sort').innerHTML=icon('sort')+['Featured first','Newest first','Oldest first','A–Z'][sort]
 let total=filtered.length,start=n*12,end=Math.min(total,start+12),inst=['india','international','holdings','institutions'].includes(tab)||cat==='education',own=['publications','reviews'].includes(tab),city=count(filtered,'country')
 $('#summary').innerHTML=`<strong>${total} ${total===1?'record':'records'}</strong>${inst?' · '+count(filtered,'title')+' institutions':''}${city>1?' · '+city+' countries':''}${params.get('scope')?' · Catalog only excluded':''}${cat==='education'?' · Curricula':''}${[...params.keys()].some(key=>tab!=='publication'||!['work','view'].includes(key))?'<button id="reset">Reset</button>':''}`
 if($('#reset'))$('#reset').onclick=()=>{const keep=tab==='publication'?publicationUrl(params.get('work'))+(params.has('view')?'&view='+encodeURIComponent(params.get('view')):''):'#'+tab;history.replaceState(null,'',keep);route()}
 $('#export').disabled=!total
 $('#list').innerHTML=total?`<div class="row"><span>${inst?'Institution':own?'Title':tab==='citations'?'Citing publication':'Record'}</span><span>${own?'Contribution':'Related work'}</span><span>Year</span><span>Source</span></div>`+filtered.slice(start,end).map((r,i)=>`<div class="row item" data-index="${i+start}"><div>${tab==='publications'&&canOpenPublication(r)?`<a class="publication-link" dir="auto" href="${publicationUrl(r.work)}">${esc(r.title)}</a>`:`<button dir="auto">${esc(r.title)}</button>`}<div class="sub">${esc([['evidence'].includes(tab)?sections[r.section][0]:'',r.country,r.venue,r.domain].filter(Boolean).join(' · '))}</div></div><div>${own?'':pub(r)}<div class="sub">${esc(r.role)}${r.metric?' · '+r.metric+' citations':''}</div></div><span>${esc(r.year||'—')}</span><div>${link(r.url)}</div></div>`).join(''):`<div class="empty">No matches. Try another keyword or reset the filters.</div>`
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
 db=await (await fetch('./records.json')).json()
 all=Object.entries(db).flatMap(([section,rs])=>rs.map(r=>Object.assign(r,{section})))
 window.onhashchange=route;route()
}
loadData().catch(()=>{$('#home').textContent='Unable to load the collection. Please reload the page.'})

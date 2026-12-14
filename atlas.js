const stops=[
 {place:'Witham',date:'4 July 1560',x:365,y:245,chapter:1,title:'Joan Haddon',copy:'The jury cleared Joan of witchcraft but found her guilty of fraud. Reading only the charge would leave a false impression of the verdict.',links:[archive(331225,'Joan’s indictment')]},
 {place:'Hatfield Peverel',date:'26 July 1566',x:346,y:262,chapter:2,title:'Three women, three outcomes',copy:'Elizabeth Francis received a year in prison. Agnes Waterhouse was hanged. Her daughter Joan was acquitted of harming Agnes Browne. A London publisher brought all three women into the same story.',links:[archive(332125,'Elizabeth Francis'),archive(332130,'Agnes Waterhouse'),study]},
 {place:'Borley',date:'2 April 1579',x:389,y:69,chapter:4,title:'Margaret Gannd & Joan Norfolk',copy:'Both denied causing John Furmyn’s death. Their village was Borley. The inquisition took place in Braintree and survives in the Chelmsford file. This entry gives neither verdict.',links:[archive(336967,'The Braintree inquisition')]},
 {place:'St Osyth',date:'29 March 1582',x:553,y:201,title:'A child speaks against his mother',copy:'Thomas Rabbet was eight years old. A printed account says he described four spirits belonging to his mother, Ursula Kempe. One, he said, looked like a little grey cat. Who decided what his words meant?<br><br>Between 19 February and 26 March, investigators examined 15 suspects. At Chelmsford, Ursula and Alice Newman both denied causing Edna Starron’s death. The jury convicted both. The record says Alice was remanded.<br><br>Ursula and another woman, Elizabeth Bennet, were hanged. The pamphlet <em>A True and Juste Recorde</em> carried accounts of the examinations into print.',links:[archive(338138,'Kempe & Newman · T/A 418/37/27'),osyth,child]},
 {place:'Theydon Garnon',date:'3 July 1589',x:145,y:334,chapter:5,title:'Joan Deringe',copy:'A batch of milk failed to set in November 1588. The next summer, at the Chelmsford assizes, the jury cleared Joan of bewitching it.',links:[archive(331163,'The dairy indictment')]},
 {place:'Manningtree',date:'17 July 1645',x:546,y:145,chapter:6,title:'Elizabeth Clarke',copy:'The hunt began in north-east Essex. Matthew Hopkins and John Stearne appear on the witness list against Elizabeth. She denied the accusation. The jury convicted her and she was hanged.',links:[archive(340878,'Elizabeth Clarke'),war]},
 {place:'Leigh',date:'17 July 1645',x:369,y:423,chapter:6,beat:1,title:'Joan Rowle',copy:'From the Thames estuary, Joan’s case came to the same assizes as Elizabeth Clarke’s. Rachel North heads the witness list. The jury cleared Joan of harming her.',links:[archive(341058,'Joan Rowle')]}
]
const years=[...new Set(stops.map(s=>s.date.slice(-4)))]
const pages=['Map','Verdicts','Water test','Hansard']
function exploreEssex(page=0){
 panel('<div id="atlas"><div class="tag">Explore Essex</div><div class="tabs">'+pages.map((t,i)=>'<button data-page="'+i+'">'+t+'</button>').join('')+'</div><div id="reading"></div></div>')
 const tabs=Array.from(document.querySelectorAll('.tabs button'))
 function draw(i){
  tabs.forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
  const body=$('#reading')
  body.innerHTML=[mapView,countsView,waterView,parliamentView][i]()
  if(!i)setupMap()
  dialog.scrollTop=0
 }
 tabs.forEach((b,i)=>b.onclick=()=>draw(i))
 draw(page)
}
function mapView(){
 return `<div class="atlasGrid"><div><div class="chart">
 <svg viewBox="0 0 720 540" aria-hidden="true">
 <defs><pattern id="shade" width="7" height="7" patternUnits="userSpaceOnUse"><path d="M0 7L7 0" stroke="#fcd599" opacity=".10"/></pattern></defs>
 <path d="${essexOutline}" fill="#235054" stroke="#ddbe88" stroke-width="2"/>
 <path d="${essexOutline}" fill="url(#shade)"/>
 <path id="journey" stroke="#f7d39a" stroke-width="2" stroke-dasharray="6 6" fill="none"/>
 <path d="M292 279l11 11-11 11-11-11Z" fill="#ffe5a8"/>
 <text x="272" y="292" text-anchor="end" fill="#ffe2a6">Chelmsford</text>
 <text x="577" y="388" class="sea">North Sea</text>
 <path d="M74 99L85 57L96 99L85 90Z" fill="#deb981"/><text x="85" y="45" text-anchor="middle">N</text>
 </svg>
 ${stops.map((s,i)=>`<button class="pin p${i}" style="left:${s.x/7.2}%;top:${s.y/5.4}%" aria-label="${s.place}, ${s.date}"><span>${s.place}</span></button>`).join('')}
 </div>
 <input type="range" min="0" max="${years.length-1}" step="1" value="0" aria-label="Assize year" id="year">
 <div class="ticks">${years.map(y=>'<button>'+y+'</button>').join('')}</div>
 <p class="fine">Choose a place or slide between six hearings. The dotted line connects each community to the court, without tracing a travel route.</p>
 </div><div><div class="places"></div><div id="case" aria-live="polite"></div></div></div>
 <p class="fine">Selected cases only. Approximate locations on a simplified historic county outline from ${reference('https://services.arcgis.com/qHLhLQrcvEnxjtPr/arcgis/rest/services/OS_OpenBoundaryLine/FeatureServer/3','OS Boundary-Line')}. Contains OS data © Crown copyright and database right 2026. ${reference('https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/','Open Government Licence v3.0')}</p>`
}
function setupMap(){
 const slider=$('#year'),pins=[...document.querySelectorAll('.pin')],ticks=[...document.querySelectorAll('.ticks button')]
 function choose(s){
  const yr=s.date.slice(-4)
  slider.value=years.indexOf(yr)
  slider.setAttribute('aria-valuetext',yr)
  const group=stops.filter(a=>a.date===s.date)
  pins.forEach((p,i)=>p.setAttribute('aria-pressed',s===stops[i]))
  ticks.forEach(p=>p.setAttribute('aria-pressed',p.textContent===yr))
  $('#journey').setAttribute('d','M292 290L'+s.x+' '+s.y)
  if(group.length===1){$('.places').innerHTML='<strong>'+s.place+'</strong>'}
  else $('.places').innerHTML=group.map(a=>'<button aria-pressed="'+(a===s)+'">'+a.place+'</button>').join('')
  Array.from(document.querySelectorAll('.places button')).forEach((b,i)=>b.onclick=()=>{choose(group[i]);$('.places').children[i].focus()})
  $('#case').innerHTML='<small>'+s.date+' · Chelmsford</small><h2>'+s.title+'</h2><p>'+s.copy+'</p>'+(s.chapter?'<button id="playCase">Play this passage →</button>':'')+links(s.links)
  if(s.chapter)$('#playCase').onclick=()=>{dialog.close();go(s.chapter,s.beat||0)}
 }
 const year=i=>choose(stops.find(s=>s.date.endsWith(years[i])))
 slider.oninput=()=>year(+slider.value)
 ticks.forEach((b,i)=>b.onclick=()=>year(i))
 pins.forEach((b,i)=>b.onclick=()=>choose(stops[i]))
 choose(stops.find(s=>s.chapter===chapter&&s.beat===beat)||stops.find(s=>s.chapter===chapter)||stops[chapter===3?1:3])
}
function links(list){return '<div class="citations">'+list.join('')+'</div>'}
function countsView(){
 return `<h2>How many faced trial?</h2>
 <h3>Essex · 1560–1680</h3><p>The Essex Heritage Hub counts <strong>340 people tried</strong> across the county, including 317 women and 23 men. Informal accusations could leave no court record at all.</p>
 <h3>Essex · 1560–1603</h3>
 <p>For this shorter period, Kate Dumycz counted approximately 178 people facing <strong>336 indictments</strong>. One person could face several charges. Her table gives these outcomes for the indictments.</p>
 <div class="outcome" aria-hidden="true"><div></div><div></div><div></div></div>
 <div class="key"><span>206 guilty</span><span>111 not guilty</span><span>19 other</span></div>
 <p>Of the remaining 19, the grand jury did not endorse 16 bills, one had no verdict and two outcomes are unknown. These figures cannot tell us how many distinct people were convicted across the full 120 years.</p>
 <h3>Nine women in the narrated Essex cases</h3><p>Three were convicted of witchcraft on the charges described. Elizabeth Francis was imprisoned. Agnes Waterhouse and Elizabeth Clarke were hanged. Four women were cleared on the witchcraft charges we follow. The Borley entry leaves two outcomes unknown.</p>${links([countyCount,verdicts,reference('https://ora.ox.ac.uk/objects/uuid%3A1ffd2745-1cc7-4058-a781-5161cfd3866c/files/m716b7103d8b3de184352cf0ba149e973#page=57','Alan Macfarlane · Essex assizes, table 3 and gaps in the records (large PDF)')])}`
}
function waterView(){
 return `<h2>Did sinking mean innocence?</h2><p>People called it “swimming” a witch. Accusers put a bound person into water. They could interpret floating as guilt and sinking as innocence. <strong>Sinking was enough under that belief. A person could be pulled out alive, though drowning was a real danger.</strong></p>
 <h3>Why water?</h3><p>James VI of Scotland, later James I of England, argued that the water of baptism would reject someone who had rejected God. Even people who believed in witchcraft challenged that reasoning. In 1616 the physician John Cotta argued that nature could make no such moral distinction.</p>
 <h3>East Anglia · spring 1645</h3><p>Matthew Hopkins and John Stearne used the ordeal until assize judges ordered them to stop. The law did not prescribe it. There is no basis in the records cited here for staging it in Agnes Waterhouse’s 1566 hearing or claiming that any particular woman in this story underwent it.</p>
 <p>A body’s buoyancy cannot establish guilt. Putting someone in danger to settle a suspicion was itself an act of violence.</p>${links([water,war,law])}`
}
function parliamentView(){
 return `<h2>After the trials</h2><p>Hansard records later debates about the legacy of witchcraft law. For the Tudor trials, the evidence comes from court papers and printed accounts.</p>
 <h3>24 June 1736 · The law changes</h3><p>The Witchcraft Act 1735 took effect in 1736. It ended prosecutions for witchcraft itself and penalised claims to possess magical powers.</p>${links([repeal,statute])}
 <h3>3 May 1951 · House of Lords</h3><p>Peers debated repealing the 1735 Act. Could the law protect people from fraud while allowing spiritualists to practise their beliefs? The Fraudulent Mediums Act 1951 repealed that earlier law.</p>${links([lords,reference('https://www.legislation.gov.uk/ukpga/1951/33/pdfs/ukpga_19510033_en.pdf','Fraudulent Mediums Act 1951 · Original text')])}
 <h3>21 November 1963 · House of Commons</h3><p>Commander John Kerans asked whether witchcraft should be banned again. Home Secretary Henry Brooke declined. The exchange shows how long the demand for prohibition outlived the trials.</p>${links([commons])}`
}


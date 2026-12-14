const archive=(id,label)=>'<a href="https://www.essexarchivesonline.co.uk/Result_Details.aspx?DocID='+id+'" target="_blank" rel="noopener">'+label+' ↗</a>'
const study='<a href="https://www.routledge.com/rsc/downloads/9781315726755_Witchcraft.pdf#page=15" target="_blank" rel="noopener">The early modern context · pp. 24–26 ↗</a>'
const reference=(url,title)=>'<a href="'+url+'" target="_blank" rel="noopener">'+title+' ↗</a>'
const courts=reference('https://www.nationalarchives.gov.uk/help-with-your-research/research-guides/criminal-trials-assize-courts-1559-1971/','The National Archives · Assize courts')
const acts=reference('https://www.routledge.com/rsc/downloads/9781315726755_Witchcraft.pdf','The early modern context · Witchcraft Acts')
const war=reference('https://api.pageplace.de/preview/DT0400.9781040231838_A49445720/preview-9781040231838_A49445720.pdf#page=13','The Matthew Hopkins Trials · Introduction')
const law=reference('https://www.nationalarchives.gov.uk/education/teaching-resources/early-modern-witch-trials-accusation-and-trial/','The National Archives · The 1604 Act')
const community=reference('https://www.nationalarchives.gov.uk/education/teaching-resources/early-modern-witch-trials-witchcraft-and-community/','The National Archives · Witchcraft and community')
const wenham=reference('https://www.hertsmemories.org.uk/content/herts-history/towns-and-villages/walkern/jane-wenham-of-walkern-1712','Hertfordshire Archives · Jane Wenham')
const decline=reference('https://academic.oup.com/edited-volume/34335/chapter-abstract/291375410','Brian Levack · The decline of prosecutions')
const repeal=reference('https://www.parliament.uk/about/living-heritage/transformingsociety/private-lives/religion/overview/witchcraft/','UK Parliament · Witchcraft')
const statute=reference('https://witchtrials.co.uk/act1736.html','The 1736 repeal · Statutory text')
const pamphlet=reference('https://history.hanover.edu/courses/excerpts/260chelm.html','The Examination and Confession of Certain Witches at Chelmsford in the County of Essex · Hanover College excerpts, 1566')
const countyCount=reference('https://heritage.essex.gov.uk/whats-new/2026/10/21/witchcraft-in-essex','Essex Heritage Hub · Witchcraft in Essex')
const verdicts=reference('https://www.witchtrials.co.uk/dumycz.pdf#page=8','Kate Dumycz · Essex indictments, table 1')
const water=reference('https://blogs.loc.gov/law/2022/02/swimming-a-witch-evidence-in-17th-century-english-witchcraft-trials/','Library of Congress · Swimming a Witch')
const lords=reference('https://api.parliament.uk/historic-hansard/lords/1951/may/03/fraudulent-mediums-bill','Hansard · Lords, 3 May 1951')
const commons=reference('https://api.parliament.uk/historic-hansard/commons/1963/nov/21/witchcraft','Hansard · Commons, 21 November 1963')
const osyth=reference('https://academic.oup.com/ehr/article-abstract/136/578/26/6121677','English Historical Review · St Osyth, 1582')
const child=reference('https://uhra.herts.ac.uk/id/eprint/12437/1/executing.pdf#page=25','University of Hertfordshire · The testimony of Thomas Rabbet')
const chapters=[
 ["Prologue",0],
 ["Witham",4,"Before Hopkins","A split verdict","Joan Haddon","4 July 1560",
 "English church courts had long punished acts understood as sorcery. In 1542, under Henry VIII, Parliament made certain forms of magic punishable by death. Parliament repealed that Act in 1547. Joan came to court in the interval before Elizabeth I’s new statute. The indictment calls Joan a common witch before naming Joan Bowltell and Thomas Emmerye among those she allegedly harmed. It also accuses her of obtaining money fraudulently.",
 "The verdict separates those claims. The archivist marks a possible pardon with a question mark, so Joan’s eventual punishment remains uncertain here.",archive(331225,"Joan Haddon · T/A 418/4/7"),courts,acts,war,repeal,countyCount,verdicts],
 ["The pamphlet",1,"Elizabeth Francis","The spotted cat","Elizabeth Francis","26 July 1566",
 "The court calendar spells her surname Fraunces. The printed account uses Frauncis. Both place Elizabeth in Hatfield Peverel.",
 "William Pickering issued <em>The Examination and Confession of certaine Wytches</em> in three parts. Woodcuts and moralising verses guided readers through the accusations. A familiar was a spirit thought to serve a witch, often in the shape of an animal.",archive(332125,"Elizabeth Fraunces · T/A 418/10/21"),study,acts,pamphlet,community],
 ["Waterhouse",9,"Agnes Waterhouse","Two voices","Agnes & Joan Waterhouse","26–29 July 1566",
 "Agnes was about 64. Her daughter Joan appears as Jone in the printed account. The pamphlet says Agnes answered “Never” when the Queen’s attorney asked when her cat had taken blood from her. The attorney asked again, adding “last”. Even answering with a date meant accepting the premise of his question.",
 "Joan was acquitted of harming Agnes Browne and released. The pamphlet preserves the girl’s account, but it cannot tell us why the jury cleared Joan.",archive(332130,"Agnes Waterhowse · T/A 418/10/22"),pamphlet,study],
 ["Borley",7,"Two women","A missing verdict","Margaret Gannd & Joan Norfolk","2 April 1579",
 "The archive describes an inquisition taken at Braintree in the file for the Chelmsford assizes. Borley was the home of the accused. Those three places each tell us something different about the case.",
 "The calendar flags an inconsistency in the year given in the document. The date above follows the assize file. Welles was another name for Margaret.",archive(336967,"The Borley inquisition · T/A 418/31/51")],
 ["The dairy",5,"The milk pails","A jury answers","Joan Deringe","3 July 1589",
 "The question of who should have to prove a claim is our reflection on the case. The entry does not preserve the jury’s reasoning. The archive dates the dairy incident to 30 November 1588. More than seven months separate that date from the Chelmsford assizes.",
 "The account names Stephen Clerke as the owner of the milk. The servants who worked with the milk appear together, unnamed. The entry records an acquittal on this particular accusation.",archive(331163,"Joan Deringe · T/A 418/51/58")],
 ["Manningtree",6,"Hopkins & Clarke","Joan Rowle","Two pleas at one assize","17 July 1645",
 "The 1645 hunt spread from Essex into Suffolk and Norfolk. Hopkins had local supporters, but no parliamentary commission. His associate John Stearne appears as Sterne in the Essex calendar. Both men are listed with Richard and Susan Edwards as witnesses against Elizabeth Clarke.",
 "Rachel North herself heads the list of witnesses in the case against Joan Rowle of Leigh. The court recorded a verdict of not guilty on that charge.",archive(340878,"Elizabeth Clarke · T/A 418/127/10"),archive(341058,"Joan Rowle · T/A 418/127/54"),war,law,community,water],
 ["Aftermath",8,"The doubters","What remained","How the hunts ended","1646–1736",
 "In 1646 John Gaule challenged witchfinders while still believing in witchcraft. Doubt about the reliability of a confession or a witness could change a trial even when belief in magic persisted.",
 "The case of Jane Wenham takes us outside Essex, to Hertford in 1712. A witness linked the death of his sheep to his refusal to give her food. That sequence tells us how suspicion formed. It gives us no reason to blame Jane.",
 "The Witchcraft Act 1735 took effect on 24 June 1736. It ended prosecutions for witchcraft itself in England and penalised claims to exercise magical powers. People continued to fear curses long after the courts stopped trying them.",
 war,decline,wenham,repeal,statute,lords,commons]
]
function notes(i){
 const c=chapters[i]
 panel('<div class="tag">'+c[5]+'</div><h2>'+c[4]+'</h2>'+c.slice(6).map(t=>'<p>'+t+'</p>').join('')+'<h3>Chapter transcript</h3>'+tracks.slice(i*2-2,i*2).map((t,j)=>'<h4>'+c[2+j]+'</h4><p>'+t.cues.map(x=>x[1]).join(' ')+'</p>').join(''))
}
function sources(){
 panel('<div class="tag">Reading guide</div><h2>History & sources</h2><p>These women could not cause sickness or death by magic. People could sincerely believe in curses, practise charms or claim special powers. None of those things made supernatural harm possible. The first six chapters follow Essex prosecutions at Chelmsford. The epilogue looks beyond Essex to explain how English prosecutions ended.</p><p>The Essex Record Office calendar summarises documents held by The National Archives. The 1566 stories in print come through a publisher’s selection of examinations and testimony. Names and spelling vary.</p><p>The paintings are AI-generated interpretations. Faces, buildings and interiors are imagined. The riverside church evokes rural Essex. The court scene illustrates an assize without identifying the hall or the people present. The writing on the papers is decorative. The narration uses a synthetic English voice.</p>'+chapters.slice(1).map(c=>'<h3>'+c[5]+'</h3>'+c.slice(8).map(a=>'<p>'+a+'</p>').join('')).join(''))
}

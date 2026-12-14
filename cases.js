const archive=(id,label)=>'<a href="https://www.essexarchivesonline.co.uk/Result_Details.aspx?DocID='+id+'" target="_blank" rel="noopener">'+label+' ↗</a>'
const study='<a href="https://www.routledge.com/rsc/downloads/9781315726755_Witchcraft.pdf#page=15" target="_blank" rel="noopener">The early modern context · pp. 24–26 ↗</a>'
const reference=(url,title)=>'<a href="'+url+'" target="_blank" rel="noopener">'+title+' ↗</a>'
const courts=reference('https://www.nationalarchives.gov.uk/help-with-your-research/research-guides/criminal-trials-assize-courts-1559-1971/','The National Archives · Assize courts')
const acts=reference('https://www.routledge.com/rsc/downloads/9781315726755_Witchcraft.pdf','The early modern context · Witchcraft Acts')
const war=reference('https://api.pageplace.de/preview/DT0400.9781040231838_A49445720/preview-9781040231838_A49445720.pdf#page=13','The Matthew Hopkins Trials · Introduction')
const law=reference('https://www.nationalarchives.gov.uk/education/teaching-resources/early-modern-witch-trials-accusation-and-trial/','The National Archives · The 1604 Act')
const chapters=[
 ["Prologue",0],
 ["Witham",4,"Before Hopkins","A split verdict","Joan Haddon","4 July 1560",
 "Parliament repealed Henry VIII’s Witchcraft Act in 1547. Joan came to court in the interval before Elizabeth I’s new statute. The indictment calls Joan a common witch before naming Joan Bowltell and Thomas Emmerye among those she allegedly harmed. It also accuses her of obtaining money fraudulently.",
 "The verdict separates those claims. The archivist marks a possible pardon with a question mark, so Joan’s eventual punishment remains uncertain here.",archive(331225,"Joan Haddon · T/A 418/4/7"),courts,acts,war],
 ["The pamphlet",1,"Elizabeth Francis","The spotted cat","Elizabeth Francis","26 July 1566",
 "The court calendar spells her surname Fraunces. The printed account uses Frauncis. Both place Elizabeth in Hatfield Peverel.",
 "William Pickering issued <em>The Examination and Confession of certaine Wytches</em> in three parts. Woodcuts and moralising verses guided readers through the accusations. A familiar was a spirit thought to serve a witch, often in the shape of an animal.",archive(332125,"Elizabeth Fraunces · T/A 418/10/21"),study,acts],
 ["Waterhouse",9,"Agnes Waterhouse","Two voices","Agnes & Joan Waterhouse","26–29 July 1566",
 "Agnes was about 64. Her daughter Joan appears as Jone in the printed account. The pamphlet reports a judge asking when the spirit last took blood from Agnes. Even answering with a date meant accepting the premise of his question.",
 "Joan was acquitted of harming Agnes Browne and released. The pamphlet preserves the girl’s account, but it cannot tell us why the jury cleared Joan.",archive(332130,"Agnes Waterhowse · T/A 418/10/22"),study],
 ["Borley",7,"Two women","A missing verdict","Margaret Gannd & Joan Norfolk","2 April 1579",
 "The archive describes an inquisition taken at Braintree in the file for the Chelmsford assizes. Borley was the home of the accused. Those three places each tell us something different about the case.",
 "The calendar flags an inconsistency in the year given in the document. The date above follows the assize file. Welles was another name for Margaret.",archive(336967,"The Borley inquisition · T/A 418/31/51")],
 ["The dairy",5,"The milk pails","A jury answers","Joan Deringe","3 July 1589",
 "The archive dates the dairy incident to 30 November 1588. More than seven months separate that date from the Chelmsford assizes.",
 "The account names Stephen Clerke as the owner of the milk. The servants who worked with the milk appear together, unnamed. The entry records an acquittal on this particular accusation.",archive(331163,"Joan Deringe · T/A 418/51/58")],
 ["Manningtree",6,"Hopkins & Clarke","Joan Rowle","Two pleas at one assize","17 July 1645",
 "The 1645 hunt spread from Essex into Suffolk and Norfolk. Hopkins had local supporters, but no parliamentary commission. His associate John Stearne appears as Sterne in the Essex calendar. Both men are listed with Richard and Susan Edwards as witnesses against Elizabeth Clarke.",
 "Rachel North herself heads the list of witnesses in the case against Joan Rowle of Leigh. The court recorded a verdict of not guilty on that charge.",archive(340878,"Elizabeth Clarke · T/A 418/127/10"),archive(341058,"Joan Rowle · T/A 418/127/54"),war,law]
]
function notes(i){
 const c=chapters[i]
 panel('<div class="tag">'+c[5]+'</div><h2>'+c[4]+'</h2>'+c.slice(6).map(t=>'<p>'+t+'</p>').join('')+'<h3>Chapter transcript</h3>'+tracks.slice(i*2-2,i*2).map((t,j)=>'<h4>'+c[2+j]+'</h4><p>'+t.cues.map(x=>x[1]).join(' ')+'</p>').join(''))
}
function sources(){
 panel('<div class="tag">Reading guide</div><h2>History & sources</h2><p>These selected prosecutions reached Chelmsford from across Essex. Witchcraft was an accusation. A conviction tells us what a court decided, and gives no proof of supernatural harm.</p><p>The Essex Record Office calendar summarises documents held by The National Archives. The 1566 stories in print come through a publisher’s selection of examinations and testimony. Names and spelling vary.</p><p>The paintings are AI-generated interpretations. Faces, buildings and interiors are imagined. The riverside church evokes rural Essex. The court scene illustrates an assize without identifying the hall or the people present. The writing on the papers is decorative. The narration uses a synthetic English voice.</p>'+chapters.slice(1).map(c=>'<h3>'+c[5]+'</h3>'+c.slice(8).map(a=>'<p>'+a+'</p>').join('')).join(''))
}

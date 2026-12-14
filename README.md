<div align="center">

# The Chelmsford Witch Trials

**Nine women. Seven chapters. A courtroom you can enter.**

[**▶ Play the story**](https://chrisbrooksbank.github.io/ChelmsfordWitches/) &nbsp; · &nbsp; [Explore the evidence](docs/sources.md) &nbsp; · &nbsp; [Inside the code](#inside-the-code)

[![The opening screen at sunset, overlooking the river and an imagined Essex village](docs/opening.jpg)](https://chrisbrooksbank.github.io/ChelmsfordWitches/)

*Essex, England · 1560–1736 · 12 min 05 sec · Headphones recommended*

</div>

In 1589, a jury at Chelmsford had to consider why a batch of milk would not turn into cheese. The servants had tried everything they knew. Someone blamed Joan Deringe.

[The indictment](https://www.essexarchivesonline.co.uk/Result_Details.aspx?DocID=331163) records her answer and the jury’s verdict. Joan pleaded **not guilty**. The jury agreed.

A failed batch of cheese, a sick child, a neighbour’s death. How did everyday losses become accusations of witchcraft? And why could two women give the same answer in the same court and leave with entirely different fates?

[**Open the experience in your browser →**](https://chrisbrooksbank.github.io/ChelmsfordWitches/) Listen on your phone or computer, or follow the full transcript.

## Inside the courtroom

**Chelmsford · 27 July 1566** &nbsp; / &nbsp; Optional scene · 1 min 43 sec

The Queen’s attorney asks Agnes Waterhouse when her cat took blood from her. She answers *never*. He asks again, adding one word. *Last.*

That word quietly assumes the thing he has yet to prove.

<p align="center">
  <a href="https://chrisbrooksbank.github.io/ChelmsfordWitches/"><img src="docs/courtroom.gif" width="680" alt="Animated preview of the Look around controls moving from the judge’s bench to the clerk’s table and Agnes Waterhouse"></a>
</p>

Choose **Enter the courtroom** on the opening screen. Drag across the room, or select **Look around** to pause the dialogue and examine the bench, the clerk’s table and Agnes’s place among the spectators. **Return** takes you back to the exact passage you left.

The exchange comes from the [second part of a pamphlet printed in 1566](https://history.hanover.edu/courses/excerpts/260chelm.html). Its publisher chose what readers would hear. The scene abridges and modernises that account. The voices, room and staging are imagined.

## Two verdicts on one day

Open **Explore → Map**, move the slider to **1645**, then switch between **Manningtree** and **Leigh**.

[![Historic Essex map showing the connection from Manningtree to Chelmsford and Elizabeth Clarke’s case on 17 July 1645](docs/map.png)](https://chrisbrooksbank.github.io/ChelmsfordWitches/)

On 17 July, [Elizabeth Clarke](https://www.essexarchivesonline.co.uk/Result_Details.aspx?DocID=340878) denied causing a child’s death. Matthew Hopkins appears among the witnesses against her. She was convicted and hanged. At the same assizes, [Joan Rowle](https://www.essexarchivesonline.co.uk/Result_Details.aspx?DocID=341058) denied harming Rachel North. The jury cleared her.

The map follows **seven communities across six selected hearings**. Stop at **St Osyth in 1582** for a story outside the main narration, where an eight-year-old boy’s words became evidence against his mother.

## What the numbers mean

| Period | What the source counts | What survives |
| --- | --- | --- |
| 1560–1680 | People tried in Essex | [340 people, including 317 women and 23 men](https://heritage.essex.gov.uk/whats-new/2026/10/21/witchcraft-in-essex) |
| 1560–1603 | Essex indictments | [336 charges, with 206 guilty and 111 not guilty verdicts](https://www.witchtrials.co.uk/dumycz.pdf#page=8) |

One person could face several indictments. The 206 guilty verdicts cannot tell us how many individual people were convicted over the full 120 years. The surviving records also leave out accusations that never reached a court.

**Explore** includes the [water ordeal](https://blogs.loc.gov/law/2022/02/swimming-a-witch-evidence-in-17th-century-english-witchcraft-trials/) and a trail through Hansard, from [repeal in 1951](https://api.parliament.uk/historic-hansard/lords/1951/may/03/fraudulent-mediums-bill) to [a proposal to ban witchcraft again in 1963](https://api.parliament.uk/historic-hansard/commons/1963/nov/21/witchcraft).

[**Read the historical guide →**](docs/sources.md) Follow individual cases into the Essex Record Office catalogue, compare the pamphlet with the court papers and see where the evidence runs out.

## Inside the code

The whole experience runs in the browser with **HTML, CSS and vanilla JavaScript**. Open [index.html](index.html) from a local copy and it works offline, including the map, narration and courtroom. Only the external references need a connection.

| Feature | How it works |
| --- | --- |
| [Narration and camera](story.js) | The audio element’s playback time drives the [caption cues](captions.js), progress bar and CSS camera movement. Scrubbing a passage moves all three together. |
| [Living soundscape](atmosphere.js) | Web Audio filters a loop of noise into wind and water. Oscillators layer bell tones and a quiet score underneath the recorded narration. |
| [Light and movement](style.css) | Canvas draws drifting motes and birds over WebP paintings. The app honours reduced motion and pauses playback when the tab is hidden. |
| [Courtroom](court.js) | A separate audio track and [speaker cues](hearing.js) guide the view across a single panorama. Visitors can take control and look around without losing their place. |
| [Essex atlas](atlas.js) | An inline SVG draws the [county outline](essex.js). The slider and place buttons select the same case data and link back into the player. |
| [Research notes](cases.js) | Each chapter keeps its dates, notes and sources together. Transcripts reuse the timed captions so readers and listeners get the same account. |

### Run locally

~~~sh
git clone https://github.com/ChrisBrooksbank/ChelmsfordWitches.git
cd ChelmsfordWitches
~~~

Open **index.html** in a modern browser. There are no packages to install or build commands to run.

| Control | Action |
| --- | --- |
| **Space** | Play or pause the story when the page has focus |
| **← / →** | Move between passages, or between lines and viewpoints in court |
| **CC** · **Sound** | Adjust captions and audio |
| **Case notes & transcript** | Pause a passage to read the text and follow its sources |
| **Esc** | Close the current panel or leave the courtroom |

## Production and credits

The storytelling engine grew out of [Bodhi](https://github.com/ChrisBrooksbank/buddha). The screenshots and animated preview above come from the running app. The illustrations are AI-generated interpretations of people and places. The narration and courtroom voices are synthetic.

Typography uses [Cormorant Garamond](assets/cormorantgaramond-license.txt) and [DM Sans](assets/dmsans-license.txt). The historic map uses a simplified [OS Boundary-Line outline](https://services.arcgis.com/qHLhLQrcvEnxjtPr/arcgis/rest/services/OS_OpenBoundaryLine/FeatureServer/3) with approximate place locations. Contains OS data © Crown copyright and database right 2026, under the [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/).

---

[**Begin the story**](https://chrisbrooksbank.github.io/ChelmsfordWitches/) &nbsp; · &nbsp; [More projects by Chris Brooksbank](https://chrisbrooksbank-hub.netlify.app/)

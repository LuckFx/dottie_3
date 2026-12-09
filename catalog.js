"use strict";
window.MUSEUM = Object.freeze({
  wings: [
    {id:"departures", numeral:"I", title:"Departures", subtitle:"What was meant to leave", tone:"blue", objects:["ticket","hook","veil","meteor"]},
    {id:"signals", numeral:"II", title:"Signals", subtitle:"What was meant to be heard", tone:"rose", objects:["bell","whistle","flower","receiver"]},
    {id:"revisions", numeral:"III", title:"Revisions", subtitle:"What was meant to become something else", tone:"green", objects:["stone","scale","boots","paint"]}
  ],
  items: {
    ticket: {
      number:"01", alt:"A buff railway ticket with a circular punch mark and a pale, greasy smear.", title:"Return Ticket, One-Way", material:"Card stock, grease pencil", date:"9 February 1984",
      tag:"The 6:04 to Brackenmouth",
      label:["Mrs. Hales came to the station to leave her husband. She had wrapped his half of the lemon cake in the ticket pocket of her coat, where it picked up the faint blue print of the return fare.","At six she heard the night porter call, ‘He’ll be here in a minute,’ and sat all the way down on the bench. The porter had been speaking to a dog. The museum has left both impressions visible."],
      art:'<g transform="rotate(-12 260 155)"><path d="M110 101h298v33a14 14 0 0 0 0 28v49H110v-49a14 14 0 0 0 0-28Z" fill="#d2a961"/><rect x="121" y="112" width="275" height="88" rx="3" fill="none" stroke="#433528" stroke-width="2"/><path d="M340 112v88" stroke="#433528" stroke-width="2" stroke-dasharray="4 5"/><text x="135" y="140" fill="#433528" style="font:14px monospace;letter-spacing:5px">BRACKENMOUTH</text><text x="136" y="178" fill="#433528" style="font:bold 29px Georgia">R E T U R N</text><circle cx="366" cy="158" r="18" fill="none" stroke="#993b24" stroke-width="2"/><path d="m355 165 17-17" stroke="#993b24" stroke-width="2"/><path d="M155 188q39-27 79-3t77-7" stroke="#f6db95" stroke-width="5" opacity=".8" fill="none"/></g>'
    },
    hook: {
      number:"02", alt:"A curved green iron hook with bare patches where the paint has worn away.", title:"Hook for a Ferry", material:"Wrought iron, green paint", date:"22 September 1966",
      tag:"The closing of the Point route",
      label:["It was announced that the ferry would make its final crossing at four. The islanders brought cameras and had their hair done. The captain, who had not been told, decided not to go out in that weather.","The hook came away in his hand when he tied up the following morning. He took it home to mend. On his kitchen wall, people continued to hang things on it for twenty-eight years."],
      art:'<g fill="none" stroke-linecap="round"><path d="M301 62c-13 12-36 33-44 61l-29 91c-9 24-44 34-65 13-27-28-14-73 26-86" stroke="#3b493c" stroke-width="24"/><path d="M301 62c-13 12-36 33-44 61l-29 91c-9 24-44 34-65 13-27-28-14-73 26-86" stroke="#6b7851" stroke-width="14" stroke-dasharray="44 12 16 8"/><ellipse cx="311" cy="57" rx="28" ry="15" transform="rotate(-25 311 57)" stroke="#4f5c48" stroke-width="11"/><path d="m187 139 16-2-9 14m36 60 8-29" stroke="#a39473" stroke-width="2"/></g>'
    },
    veil: {
      number:"03", alt:"A translucent strip of net, caught on the rise, with two hairpins below.", title:"Emergency Veil", material:"Nylon net, two hairpins", date:"14 June 1972",
      tag:"A wedding photographed from below",
      label:["The bride asked her sister to keep the veil in her pocket in case she changed her mind about wearing it. Her sister put it on the dashboard for the drive and forgot about it until the car windows were down.","The photographer caught it rising behind the church, far above where anybody was looking. Family members refer to this part of the photograph as the weather."],
      art:'<g fill="none"><path d="M128 184C170 77 236 126 271 90c29-30 70-32 119-16-30 29-34 74-88 84-60 12-82 80-169 55Z" fill="#d7ccc1" fill-opacity=".72" stroke="#a09587"/><path d="M128 184c94-60 103-23 157-67l105-43m-260 122 90-57 37 25 42-49 42 14 16-42m-211 118 86-44 49 15 34-47 35 1" stroke="#9e8d76" stroke-dasharray="2 4"/><path d="M198 205q-26-8-45-22m117-7q-20-18-47-21m72 4-28-38m70 28-23-61" stroke="#a09587" opacity=".8"/><path d="M160 226l35 18m-33-10 27 15" stroke="#574b3e" stroke-width="3" stroke-linecap="round"/></g>'
    },
    meteor: {
      number:"04", alt:"A moss-colored blanket with tan bands and one burr caught in the middle.", title:"Blanket for the End of the World", material:"Brushed cotton, burrs", date:"18 November 1899",
      tag:"An appointment with the Leonids",
      label:["The newspaper predicted a show of meteors. The oldest boys in a farm family walked out to see how much of the field the world would take with it. Their father sent a blanket, then went after them with a second one.","A ewe began to lamb at half past two. Someone held up a lantern. The family has a record of what each boy said on seeing the lamb, and no record of the sky at all."],
      art:'<g transform="rotate(-10 260 155)"><rect x="141" y="76" width="233" height="161" rx="7" fill="#6a6b55"/><path d="M146 101h226m-225 23h226m-226 82h226m-229-18h227" stroke="#cdb28d" stroke-width="8"/><path d="M152 83v149m16-149v149m183-149v149m-17-149v149" stroke="#a89b77" stroke-width="3"/><path d="M153 236l-3 12m13-12-2 12m12-12 2 12m11-12-1 12m14-12 3 12m16-12-1 12m16-12 2 12m16-12 1 12m18-12-1 12m16-12 3 12m17-12 1 12m14-12 3 12m15-12 2 12m15-12 4 12m15-12 2 12" stroke="#6a6b55" stroke-width="3"/><path d="m259 149 5 10 11-2-7 9 2 10-10-6-10 4 3-10-7-8 10-1Z" fill="#b5ac86"/></g>'
    },
    bell: {
      number:"05", alt:"A cardboard box printed with the outline of its bell.", title:"Bell That Rang Inside Its Box", material:"Cast brass, corrugated board", date:"11 August 1991",
      tag:"Town hall, presentation room",
      label:["On retiring, the hall caretaker was presented with a brass bell. He had spent thirty-seven years trying to stop the hall doors from swinging into the street. He put the unopened box in his bicycle basket and took the long way home.","The bell marked the cobbles so distinctly he rode the same way twice. His daughter, the donor, says he told everybody it was a new kind of lock."],
      art:'<g stroke="#6e4c34" stroke-width="2"><path d="m140 126 98-44 135 38-97 48Z" fill="#dbb67d"/><path d="m140 126 136 42v92l-136-44Z" fill="#c59d65"/><path d="m276 168 97-48v90l-97 50Z" fill="#ab8151"/><path d="m140 126 43 2 49-20 8-27m-8 27 127 32m-85 28-42-60" fill="none" opacity=".6"/><path d="M205 167c-17 0-24 13-24 24 0 11-6 15-12 20l64 19c-6-9-10-13-10-25 0-14-8-33-18-38Z" fill="#a96c3d"/><circle cx="200" cy="225" r="6" fill="#a96c3d"/></g>'
    },
    whistle: {
      number:"06", alt:"A scratched tin whistle with a green bean stuck in its opening.", title:"Whistle with a Seed in It", material:"Tin, broad bean", date:"3 May 1957",
      tag:"First interschool swim meet",
      label:["The racing pool had not been finished, so the first school swim meet took place in the municipal pond. The starter blew hard. The boys stood on the bank, still in undershirts. One had already launched his rubber ring and had to go after it.","Years later, the man who pocketed the whistle and the woman who had put the bean in it were introduced at a dinner. Neither recognized the other. They agreed pond swimming was a very good thing."],
      art:'<g transform="rotate(-15 260 155)"><circle cx="360" cy="155" r="28" fill="none" stroke="#6e6957" stroke-width="7"/><path d="M132 118h158c41 0 53 24 53 41 0 37-30 56-62 56-22 0-43-15-52-43H132Z" fill="#a8a08c" stroke="#696858" stroke-width="3"/><path d="M137 122h155l11 15-16 32h-35l-23-15-91-3Z" fill="#d6ccba"/><path d="M235 137h45l-10 25h-22Z" fill="#494632"/><path d="M254 146q-9-12 5-18 17-4 17 10-4 16-16 14Z" fill="#7c8646" stroke="#4d5730" stroke-width="2"/><path d="M134 165h92" stroke="#524e43" stroke-width="2"/></g>'
    },
    flower: {
      number:"07", alt:"A tan envelope with three pressed blue flowers laid across its fold.", title:"Pressed Forget-Me-Not, Unsent", material:"Linen paper, plant dye", date:"2 July 2001",
      tag:"The weather report",
      label:["The two women had written to one another every Sunday since one had moved away. They meant to mention the argument as soon as the weather gave them a way into it. That summer it rained for fifty-one days, and they found each week’s rain too different from the one before to describe briefly.","The envelope is empty apart from this flower. Its petals survived better than its address."],
      art:'<g transform="rotate(8 260 155)"><rect x="145" y="71" width="225" height="171" rx="3" fill="#dfceac"/><path d="M147 73l109 98L369 73M147 239l85-88m136 88-87-88" stroke="#b09a77" stroke-width="2" fill="none"/><path d="M244 219q40-36 45-105m-17 64q-6-22-25-37m30 30q19-22 35-27" fill="none" stroke="#666b40" stroke-width="2"/><g fill="#697e9d"><circle cx="290" cy="109" r="7"/><circle cx="297" cy="113" r="7"/><circle cx="294" cy="121" r="7"/><circle cx="284" cy="121" r="7"/><circle cx="282" cy="113" r="7"/><circle cx="243" cy="136" r="9"/><circle cx="313" cy="139" r="9"/></g><g fill="#c39b4a"><circle cx="290" cy="116" r="3"/><circle cx="243" cy="136" r="2"/><circle cx="313" cy="139" r="2"/></g></g>'
    },
    receiver: {
      number:"08", alt:"A dark Bakelite handset with a short length of curling cord.", title:"Handset, Line Held Open", material:"Bakelite, copper", date:"20 January 1979",
      tag:"Central exchange, holiday shift",
      label:["An operator took a long-distance call for herself by accident. She recognized her brother from the way he sniffed in the cold booth. Their mother had died; he was working up to say so. The operator already knew. For two minutes she just let him breathe.","At shift change she handed over the position. The next operator, seeing a lamp lit in error, pulled the plug."],
      art:'<g transform="rotate(-18 260 155)"><path d="M137 203q-20-8-17-27l9-35q9-24 31-20l36 10q8 6 6 17l-2 15q52 26 111 1l-2-19q-1-11 13-15l29-8q26-7 34 15l12 40q3 19-16 25-122 37-244 1Z" fill="#493e38" stroke="#2b2625" stroke-width="3"/><path d="M148 188q106 37 220 0m-231-34q11-24 35-13m174 3q25-14 40 14" stroke="#786454" fill="none" stroke-width="4" stroke-linecap="round"/><path d="M126 184q-24 8-13 23t-18 19q-17 11-6 24" fill="none" stroke="#4f4238" stroke-width="4"/></g>'
    },
    stone: {
      number:"09", alt:"A block of veined limestone with incomplete lettering on one rough face.", title:"Monument to the Opposite Side", material:"Limestone, soot", date:"6 October 1923",
      tag:"Committee of both banks",
      label:["The town council voted to place a monument on whichever side of the river contributed more stone. In the first winter both banks sent the same amount. In the second winter both banks sent more. Eventually there was enough to repair the bridge.","Only this half-carved block remained. All records of the committee agree that the monument, wherever it ended up, ought to have faced the river."],
      art:'<g stroke="#887b65" stroke-width="2"><path d="m139 183 32-87 149-35 47 39 15 105-83 43-151-39Z" fill="#bdb099"/><path d="m139 183 87-29 73 94-151-39Z" fill="#a29684"/><path d="m171 96 55 58 141-54-47-39Z" fill="#d1c3ab"/><path d="m226 154 141-54 15 105-83 43Z" fill="#b5a68e"/><path d="m256 152 23 43m-23-43 28-12m-18 31 16-7m16-30 18 42m-26-21 25-14m5-16 17 41m-10-23 16-6-7-18" fill="none" stroke="#7b6e5e" stroke-width="3"/></g>'
    },
    scale: {
      number:"10", alt:"A green kitchen scale with a shallow metal tray and a round cream dial.", title:"Scale for an Anticipated Sister", material:"Enameled steel", date:"4 December 1969",
      tag:"Household instrument, disputed purpose",
      label:["With no sisters on either side of the family, a shoe repairer opened a savings account for a girl he felt certain would arrive. He entered every deposit in a book with an illustration of a fox in a pinafore.","His second son grew up and found the book. Nobody's story about the account agreed with anyone else's. They weighed the book on a kitchen scale; it felt much heavier than the scale said."],
      art:'<g stroke="#726448" stroke-width="2"><path d="M157 191q0-34 28-43h150q30 10 30 43v32H157Z" fill="#a6a573"/><path d="M157 199h208v24H157Z" fill="#8a875e"/><path d="M172 130q-19-4-17-10l13-18h184l13 17q4 8-17 12Z" fill="#b7ad87"/><path d="M172 116h176m-130 21h86v11h-86z" stroke="#726448" fill="none"/><circle cx="261" cy="188" r="28" fill="#e1cf9f"/><path d="M241 185l4 2m4-15 3 5m9-9v5m12-2-2 5m10 8-4 2m-16 2-11-8" stroke="#574c38" stroke-linecap="round"/><circle cx="261" cy="188" r="3" fill="#574c38"/></g>'
    },
    boots: {
      number:"11", alt:"Two scuffed brown boots, both made for the left foot.", title:"Left Boot, Both Feet", material:"Leather, iron tacks", date:"19 March 1947",
      tag:"Village pantomime",
      label:["A substitute dancer was given two left boots. In rehearsals he'd learned the steps by looking over the shoulder of somebody taller. For the performance he went on without the boots and let his toes do all the counting.","At the end of the show he got a bigger laugh than the man playing the goose. The committee later voted to make the shoes a permanent part of the costume. No one thought to ask for both feet back."],
      art:'<g fill="#866249" stroke="#564238" stroke-width="2"><path d="M159 86q26-7 61 8v69q1 23 37 22 21 3 32 19 5 12-15 20h-89q-38 0-37-25l11-40Z"/><path d="M275 105q31-7 66 8v65q1 18 25 19 35 4 41 21 3 12-18 18h-99q-25-4-26-23l10-41Z" fill="#997256"/><path d="M151 201q18 17 50 12h83m-16 5q18 9 42 7h94M172 113q13 13 35 5m-35 14q15 11 35 4m-36 14q14 10 36 4m84-22q15 10 37 3m-38 14q19 10 38 3m-38 13q17 8 38 3" fill="none" stroke="#4d3e33" stroke-linecap="round"/></g>'
    },
    paint: {
      number:"12", alt:"Six swatches painted on a board. The third is a vivid, rust-colored orange.", title:"Color for the New Name", material:"Oil paint on maple", date:"8 April 1938",
      tag:"Wren & Daughter, shopfitters",
      label:["At seventeen, Celia Wren asked her father if the sign could say ‘Wren & Wren.’ She was doing the invoices, the corner joints, and the jobs requiring a person light enough to stand on a bench. He went into the yard and painted six shades on a board. They argued about the orange one.","For thirty years the old sign held. When the demolition crew pried it loose, the reverse side was painted in a rich, appalling orange. An apprentice had written both names on it in chalk to see if they fit."],
      art:'<g transform="rotate(-7 260 155)"><path d="M121 84h275v142H121Z" fill="#c8aa79" stroke="#8c7049" stroke-width="3"/><path d="M128 96h258m-258 114h258" stroke="#a08055" stroke-dasharray="40 6 67 18" fill="none"/><path d="M140 107h35v89h-35Z" fill="#ae6351"/><path d="M179 106h37v91h-37Z" fill="#b58344"/><path d="M222 105h39v92h-39Z" fill="#bc4d15"/><path d="M268 105h38v92h-38Z" fill="#d69746"/><path d="M312 105h37v92h-37Z" fill="#a8754d"/><path d="M354 105h26v92h-26Z" fill="#986249"/><path d="m223 110 37 82m-21-84 20 48" stroke="#d8733c" opacity=".8" stroke-width="2"/><circle cx="129" cy="218" r="2" fill="#765737"/><circle cx="388" cy="91" r="2" fill="#765737"/></g>'
    }
  }
});


const SEC=["Language Proficiency","Science Proficiency","General Information","Numerical Ability","Abstract Reasoning"],Q=[];
function add(s,t,q,o,e,bt="Understanding",p="Medium",x){Q.push({id:"Q"+(Q.length+1),s,t,q,o:o.map(String),e,bt,p,...x})}
/* Text items: the first option is the correct one; choices are shuffled per attempt */
add(0,"Antonyms","Choose the antonym of scarce.",["Abundant","Rare","Limited","Meager","Sparse"],"Scarce means in short supply; abundant means plentiful. The others mean little or few.","Understanding","Easy");
add(0,"Subject-verb agreement","The box of old letters ___ on the shelf.",["is","are","were","have been","being"],"The subject is box (singular), not letters, so use is. The other forms are plural or incomplete.","Applying");
add(0,"Wastong pangatnig","Mag-aral kang mabuti ___ makapasa ka.",["upang","ngunit","subalit","o","habang"],"Upang ay nagsasaad ng layunin. Ang iba ay nagsasaad ng pagsalungat, pagpili o panahon.","Applying","Easy");
add(0,"Spelling","Which word is spelled correctly?",["Accommodate","Acommodate","Accomodate","Acomodate","Accommadate"],"Accommodate has two c's and two m's.","Remembering");
add(0,"Making inferences","The streets were wet and people were folding their umbrellas. What can be inferred?",["It had recently rained.","A heavy storm is coming.","It was very hot.","The streets were being painted.","No one went outside."],"Wet streets and umbrellas being folded point to rain that has just stopped.","Analyzing","Easy");
add(1,"Cell organelles","Which organelle is the main site of cellular respiration in eukaryotes?",["Mitochondrion","Ribosome","Golgi apparatus","Chloroplast","Lysosome"],"Mitochondria produce most ATP. Ribosomes make proteins, the Golgi packages, chloroplasts photosynthesize, lysosomes digest.","Remembering","Easy");
add(1,"Genetics and heredity","In a cross of Aa × Aa, what fraction of offspring is expected to be aa?",["1/4","1/2","3/4","1","0"],"The Punnett square gives AA, Aa, Aa, aa: one of four is aa.","Applying");
add(1,"Chemical bonding","Which compound is mainly held together by ionic bonds?",["NaCl","H₂O","CO₂","CH₄","O₂"],"Sodium transfers an electron to chlorine. The other substances share electrons.");
add(1,"Newton's Laws","A net force of 20 N acts on a 4 kg object. What is its acceleration?",["5 m/s²","80 m/s²","16 m/s²","24 m/s²","0.2 m/s²"],"a = F/m = 20/4 = 5 m/s². The other values come from the wrong operation.","Applying");
add(1,"Plate tectonics","At which boundary do two plates move apart?",["Divergent","Convergent","Transform","Subduction","Collision"],"Plates separate at divergent boundaries. Transform plates slide past; the rest involve plates coming together.","Remembering","Easy");
add(2,"Philippine Revolution","Who is known as the Brains of the Katipunan?",["Emilio Jacinto","Andres Bonifacio","Antonio Luna","Juan Luna","Marcelo H. del Pilar"],"Emilio Jacinto wrote the Kartilya and is called the Brains of the Katipunan.","Remembering");
add(2,"Three branches of government","Which body holds legislative power together through two chambers?",["Congress","Supreme Court","Cabinet","Commission on Audit","Office of the President"],"Congress (Senate and House of Representatives) makes laws.","Remembering","Easy");
add(2,"Regions and provinces","In which province is Mayon Volcano?",["Albay","Batangas","Pampanga","Camiguin","Sorsogon"],"Mayon is in Albay, Bicol. Taal is in Batangas; Pinatubo borders Pampanga.","Remembering","Easy");
add(2,"Basic economics","When supply falls while demand stays the same, price tends to:",["Rise","Fall","Become zero","Stay fixed always","Halve"],"Less supply for the same demand creates scarcity, pushing price up.");
add(2,"International organizations","In what year was the United Nations established?",["1945","1919","1939","1950","1967"],"The UN was founded in 1945 after World War II. 1919 relates to the League of Nations; 1967 to ASEAN.","Remembering");

/* Numerical: 20 templates × 5 variants */
const N=[
["Addition",k=>[`Find the sum: ${236+37*k} + ${184+19*k} + ${325+11*k}.`,745+67*k,"",`Add in order: ${236+37*k} + ${184+19*k} = ${420+56*k}; then + ${325+11*k}`]],
["Subtraction",k=>[`${900+50*k} − ${275+13*k} = ?`,625+37*k,"",`Subtract ${275+13*k} from ${900+50*k}`]],
["Multiplication",k=>[`${23+k} × ${14+2*k} = ?`,(23+k)*(14+2*k),"",`Multiply ${23+k} by ${14+2*k}`]],
["Division",k=>[`${(12+k)*(35+3*k)} ÷ ${12+k} = ?`,35+3*k,"",`Check: ${12+k} × ${35+3*k} = ${(12+k)*(35+3*k)}`]],
["Percentages",k=>[`What is ${15+5*k}% of 240?`,36+12*k,"",`Part = rate × base = ${(15+5*k)/100} × 240`]],
["Multi-step percentage",k=>[`After a 20% discount an item costs ₱${240+80*k}. What was the original price?`,300+100*k,"₱",`0.80x = ${240+80*k}, so x = ${240+80*k} ÷ 0.80`]],
["Linear equations",k=>[`Solve: 5x − 9 = 3x + ${7+2*k}`,8+k,"",`2x = ${16+2*k}, x = ${16+2*k} ÷ 2`]],
["Quadratic equations",k=>[`Find the positive root: x² − ${3+k}x − ${10+2*k} = 0`,5+k,"",`Factor: (x − ${5+k})(x + 2) = 0`]],
["Exponents",k=>[`Evaluate 2^${3+k} × 2^2.`,2**(5+k),"",`Add exponents: 2^${5+k}`]],
["Functions",k=>[`If f(x) = 3x² − 4, find f(${3+k}).`,3*(3+k)**2-4,"",`3(${3+k})² − 4`]],
["Direct proportion",k=>[`6 notebooks cost ₱90. How much do ${10+2*k} cost?`,15*(10+2*k),"₱",`Unit price 90 ÷ 6 = 15; × ${10+2*k}`]],
["Inverse proportion",k=>[`4 workers finish a job in ${6+3*k} days. At the same rate, how many days for 6 workers?`,4+2*k,"",`4 × ${6+3*k} = 6d`]],
["Mean",k=>[`The mean of 6, 10, 14, 8 and x is ${10+k}. Find x.`,12+5*k,"",`x = 5(${10+k}) − 38`]],
["Median",k=>[`Find the median: ${[7,19,3,25,11].map(v=>v+k).join(", ")}`,11+k,"",`Sort: ${[3,7,11,19,25].map(v=>v+k).join(", ")}; take the middle`]],
["Perimeter",k=>[`A square has perimeter ${48+4*k} cm. Find one side in cm.`,12+k,"",`s = P ÷ 4 = ${48+4*k} ÷ 4`]],
["Circle",k=>[`Area in cm² of a circle with radius ${5+k} cm (π = 3.14)?`,+(3.14*(5+k)**2).toFixed(2),"",`A = πr² = 3.14 × ${(5+k)**2}`]],
["Simple interest",k=>[`Simple interest on ₱${5000+1000*k} at 6% per year for 3 years?`,900+180*k,"₱",`I = Prt = ${5000+1000*k} × 0.06 × 3`]],
["Length conversion",k=>[`A ${(9.6+.8*k).toFixed(1)} m wire is cut into 80 cm pieces. How many pieces?`,12+k,"",`${960+80*k} cm ÷ 80`]],
["Distance, rate, time",k=>[`A bus travels 180 km in 3 hours. At that speed, how far in ${5+k} hours (km)?`,60*(5+k),"",`Speed = 60 km/h; d = 60 × ${5+k}`]],
["Upstream and downstream",k=>[`A boat goes ${80+4*k} km downstream in 2 h and returns upstream in 4 h. Speed in still water (km/h)?`,30+1.5*k,"",`Downstream ${40+2*k}, upstream ${20+k}; average the two`]]];
N.forEach(([t,f],i)=>{for(let k=0;k<2;k++){const[q,v,u,how]=f(k);add(3,t,q,[v,v+2,v-2,v+5,v+10].map(x=>u+x),`Given in the question. Solution: ${how}. Final answer: ${u}${v}.`,"Applying",i<5?"Easy":i%3?"Medium":"Difficult")}});

/* Abstract: SVG generators, 5 types × 20 variants */
const S=(b,w=80)=>`<svg viewBox="0 0 ${w} 80" width="${w}" height="80" role="img" aria-label="figure"><rect x="1" y="1" width="${w-2}" height="78" fill="#fff" stroke="#000" stroke-width="2"/>${b}</svg>`;
const bars=(n,h)=>S(`<g ${h?'transform="rotate(90 40 40)"':''}>${[...Array(n)].map((_,i)=>`<rect x="${40-n*2.5+i*5}" y="12" width="3" height="56"/>`).join("")}</g>`);
const poly=(n,f,x=40,y=40,r=25)=>{const a=`fill="${f?'#000':'#fff'}" stroke="#000" stroke-width="2"`;if(!n)return`<circle cx="${x}" cy="${y}" r="${r}" ${a}/>`;return`<polygon points="${[...Array(n)].map((_,i)=>{const g=2*Math.PI*i/n-Math.PI/2+(n==4?Math.PI/4:0);return(x+r*Math.cos(g))+","+(y+r*Math.sin(g))}).join(" ")}" ${a}/>`};
const series=a=>`<div class="row">${a.join("")}${S('<text x="40" y="52" text-anchor="middle" font-size="34">?</text>')}</div>`;
for(let k=0;k<10;k++){
const h=k>=10,even=2+2*(k%4),odds=[3,5,7,9,1];
add(4,"Odd-one-out: black strips","Which figure does NOT belong?",[even,...[0,1,2,3].map(i=>odds[(k+i)%5])].map(n=>bars(n,h)),`Four figures have an odd number of strips. The correct one has ${even}, an even number. Direction and position do not set it apart.`,"Analyzing","Medium",{v:1});
const s=1+k%5,d=1+Math.floor(k/5)%2,end=s+4*d;
add(4,"Figure series: strip counting","Which figure comes next?",[end,end+1,end-1,end+2,end-2].map(n=>bars(n,h)),`The strip count rises by ${d} each step, so the next figure has ${end} strips. Other choices have the wrong count.`,"Analyzing","Easy",{v:1,fig:series([0,1,2,3].map(i=>bars(s+i*d,h)))});
const a0=45*(k%5),st=[45,90,-45,-90][k%4],ar=a=>S(`<g transform="rotate(${a} 40 40)"><path d="M40 10L56 34H45V66H35V34H24Z"/><circle cx="56" cy="56" r="6" fill="#fff" stroke="#000" stroke-width="2"/></g>`),z=a0+4*st;
add(4,"Figure rotation","Which figure comes next?",[0,45,90,135,180].map(x=>ar(z+x)),`The whole figure turns ${Math.abs(st)}° ${st>0?"clockwise":"counterclockwise"} each step. The other choices are turned to a different angle.`,"Analyzing",Math.abs(st)==45?"Medium":"Easy",{v:1,fig:series([0,1,2,3].map(i=>ar(a0+i*st)))});
const n=3+k%2,f=Math.floor(k/2)%2,m=Math.floor(k/4),dot=m?`<circle cx="${[0,40,10,70,40][m]}" cy="${[0,40,10,10,72][m]}" r="4" fill="#888"/>`:"",P=(c,b)=>S(poly(c,b)+dot);
add(4,"Shape progression and color alternation","Which figure comes next?",[[n+4,f],[n+4,1-f],[n+3,f],[n+5,f],[n+3,1-f]].map(([c,b])=>P(c,b)),`Each step adds one side and switches between black and white. Next: ${n+4} sides, ${f?"black":"white"}.`,"Analyzing","Medium",{v:1,fig:series([0,1,2,3].map(i=>P(n+i,(f+i)%2)))});
const set=[[0,1,2],[0,1,3],[0,1,4],[0,2,3],[0,2,4],[0,3,4],[1,2,3],[1,2,4],[1,3,4],[2,3,4]][k%10].map(i=>[0,4,3,5,6][i]),mul=h?2:1,
cell=(sh,c)=>S([...Array(c)].map((_,i)=>poly(sh,1,40+(i-(c-1)/2)*24,40,10)).join("")),ans=set[(2+2*mul)%3],others=set.filter(x=>x!=ans);
add(4,"3×3 matrix","Which figure completes the grid?",[cell(ans,3),cell(ans,2),cell(others[0],3),cell(others[1],3),cell(others[0],1)],`Each row has one, the next two, the next three of a shape by row (1, 2, 3 shapes), and every row and column holds each of the three shapes once. So the missing cell has three of the remaining shape.`,"Analyzing","Difficult",{v:1,fig:`<div style="display:grid;grid-template-columns:repeat(3,80px);gap:4px">${[0,1,2,3,4,5,6,7,8].map(i=>{const r=i/3|0,c=i%3;return i<8?cell(set[(r*mul+c)%3],r+1):S('<text x="40" y="52" text-anchor="middle" font-size="34">?</text>')}).join("")}</div>`});
Q[Q.length-1].e="Each row shows one more shape than the row above (1, 2, 3), and each row and column contains all three shapes once. The missing cell needs three of the one shape not yet in the last row and column. Other choices have the wrong shape or count.";
}


/* Language batch 2 */
const WHY={"Identifying synonyms": "A synonym has nearly the same meaning.", "Antonyms": "An antonym has the opposite meaning.", "Word meaning recognition": "This is the dictionary sense of the word; the other choices describe different ideas.", "Advanced vocabulary": "This is the accepted meaning of the word.", "Advanced word comprehension": "Only this choice matches the word's meaning.", "Context clues": "The rest of the sentence signals this meaning.", "Word choice based on context": "It is the word with the right meaning and part of speech (affect is the verb; quiet means silent).", "Correct English expressions": "It uses the standard preposition and verb form.", "Filipino vocabulary": "Ito ang tamang kahulugang hinihingi (kasingkahulugan o kasalungat).", "Wastong pagpili ng salita": "Buksan ang pautos na anyo; ang rin ay ginagamit pagkatapos ng patinig o malapatinig.", "Wastong anyo ng pandiwa": "Ang bukas ay nangangailangan ng pandiwang panghinaharap.", "Subject-verb agreement": "With neither...nor, the verb agrees with the nearer subject, students.", "Indefinite pronouns": "Everyone is singular.", "Object pronouns": "The pronoun receives the action, so it takes the object form.", "Verb tenses": "An action completed before a future time takes the future perfect.", "Past unreal conditionals": "Use if + had + participle, then would have + participle.", "Parts of speech": "It describes how she sang.", "Pronoun agreement": "Each girl is singular and female.", "Combining sentences": "Although shows contrast and is punctuated correctly.", "Correcting run-on sentences": "A comma plus a conjunction joins two independent clauses.", "Sentences versus fragments": "It has a subject and verb and states a complete thought.", "Clarity and conciseness": "It says the same thing in the fewest words.", "Sentence structure": "Two independent clauses are joined by and.", "Logical sentence completion": "The second idea is a result of the first.", "Capitalization": "Sentence openings, places and months are capitalized.", "Apostrophe usage": "Children is already plural, so add 's.", "Comma usage": "Commas separate the items in a series.", "Hyphenation": "A compound modifier before a noun is hyphenated.", "Identifying main ideas": "It covers both the benefits and the caution in the passage.", "Identifying supporting details": "The second sentence states this.", "Drawing conclusions": "The last sentence links wrong sites to seedling death.", "Understanding author's purpose": "The passage explains facts without selling or storytelling.", "Interpreting passages": "Ito ang buod ng sinabi ng guro.", "Logical interpretation": "Sumusunod ito sa paunti-unting pag-aaral at sapat na tulog."};
add(0,'Identifying synonyms','Synonym of abundant:',['plentiful', 'scarce', 'narrow', 'costly', 'brief'],'Correct answer: plentiful. '+WHY['Identifying synonyms']);
add(0,'Identifying synonyms','Synonym of obsolete:',['outdated', 'modern', 'useful', 'rare', 'complex'],'Correct answer: outdated. '+WHY['Identifying synonyms']);
add(0,'Antonyms','Antonym of expand:',['contract', 'enlarge', 'extend', 'increase', 'stretch'],'Correct answer: contract. '+WHY['Antonyms']);
add(0,'Antonyms','Antonym of optimistic:',['pessimistic', 'hopeful', 'cheerful', 'confident', 'eager'],'Correct answer: pessimistic. '+WHY['Antonyms']);
add(0,'Word meaning recognition','Meticulous means:',['very careful about details', 'quick to anger', 'easily bored', 'very generous', 'hard to hear'],'Correct answer: very careful about details. '+WHY['Word meaning recognition']);
add(0,'Word meaning recognition','Reluctant means:',['unwilling', 'excited', 'certain', 'careless', 'grateful'],'Correct answer: unwilling. '+WHY['Word meaning recognition']);
add(0,'Advanced vocabulary','Ubiquitous means:',['found everywhere', 'one of a kind', 'hidden', 'short-lived', 'harmful'],'Correct answer: found everywhere. '+WHY['Advanced vocabulary']);
add(0,'Advanced vocabulary','Ephemeral means:',['lasting a very short time', 'lasting forever', 'very heavy', 'very wise', 'brightly colored'],'Correct answer: lasting a very short time. '+WHY['Advanced vocabulary']);
add(0,'Advanced word comprehension','To corroborate a claim is to:',['support it with evidence', 'reject it', 'repeat it loudly', 'hide it', 'shorten it'],'Correct answer: support it with evidence. '+WHY['Advanced word comprehension']);
add(0,'Advanced word comprehension','An ambiguous statement is one that:',['can be read in more than one way', 'is clearly false', 'is very long', 'is offensive', 'is memorized'],'Correct answer: can be read in more than one way. '+WHY['Advanced word comprehension']);
add(0,'Context clues','The arid land had not seen rain in months. Arid means:',['very dry', 'fertile', 'flooded', 'mountainous', 'crowded'],'Correct answer: very dry. '+WHY['Context clues']);
add(0,'Context clues','Unlike his garrulous brother, Ben rarely spoke. Garrulous means:',['talkative', 'shy', 'strong', 'forgetful', 'honest'],'Correct answer: talkative. '+WHY['Context clues']);
add(0,'Word choice based on context','The new rule will ___ all students.',['affect', 'effect', 'affection', 'effective', 'effecting'],'Correct answer: affect. '+WHY['Word choice based on context']);
add(0,'Word choice based on context','The library is a good place to study because it is ___.',['quiet', 'quite', 'quit', 'quilt', 'quietly'],'Correct answer: quiet. '+WHY['Word choice based on context']);
add(0,'Correct English expressions','Choose the correct expression.',['She is good at math.', 'She is good in doing of math.', 'She is good on math.', 'She is good for solve math.', 'She good at math.'],'Correct answer: She is good at math.. '+WHY['Correct English expressions']);
add(0,'Correct English expressions','Choose the correct expression.',['I look forward to hearing from you.', 'I look forward to hear from you.', 'I am look forward hearing you.', 'I look forward for hear you.', 'I looking forward to hear you.'],'Correct answer: I look forward to hearing from you.. '+WHY['Correct English expressions']);
add(0,'Filipino vocabulary','Ang kasingkahulugan ng marikit ay:',['maganda', 'marumi', 'mabagal', 'matapang', 'maingay'],'Correct answer: maganda. '+WHY['Filipino vocabulary']);
add(0,'Filipino vocabulary','Ang kasalungat ng matipid ay:',['maluho', 'masinop', 'maingat', 'masipag', 'mahinahon'],'Correct answer: maluho. '+WHY['Filipino vocabulary']);
add(0,'Wastong pagpili ng salita','___ mo nga ang pinto.',['Buksan', 'Bukasan', 'Bukas', 'Binuksan', 'Nagbukas'],'Correct answer: Buksan. '+WHY['Wastong pagpili ng salita']);
add(0,'Wastong pagpili ng salita','Pumunta ___ kami sa silid-aklatan.',['rin', 'din', 'daw po ng', 'nang', 'ng'],'Correct answer: rin. '+WHY['Wastong pagpili ng salita']);
add(0,'Wastong anyo ng pandiwa','Bukas, ___ kami ng aming proyekto.',['magpapasa', 'nagpasa', 'nagpapasa', 'kapapasa', 'ipinasa'],'Correct answer: magpapasa. '+WHY['Wastong anyo ng pandiwa']);
add(0,'Subject-verb agreement','Neither the teacher nor the students ___ ready.',['are', 'is', 'was', 'has been', 'be'],'Correct answer: are. '+WHY['Subject-verb agreement']);
add(0,'Indefinite pronouns','Everyone ___ welcome to join.',['is', 'are', 'were', 'have been', 'be'],'Correct answer: is. '+WHY['Indefinite pronouns']);
add(0,'Object pronouns','The coach praised Ana and ___.',['me', 'I', 'my', 'mine', 'we'],'Correct answer: me. '+WHY['Object pronouns']);
add(0,'Verb tenses','By next June, she ___ her course.',['will have finished', 'finished', 'has finished', 'had finished', 'finishes yesterday'],'Correct answer: will have finished. '+WHY['Verb tenses']);
add(0,'Past unreal conditionals','If we had known, we ___ earlier.',['would have come', 'will come', 'would come had', 'came', 'had come would'],'Correct answer: would have come. '+WHY['Past unreal conditionals']);
add(0,'Parts of speech','In "She sang beautifully," beautifully is a/an:',['adverb', 'adjective', 'noun', 'verb', 'preposition'],'Correct answer: adverb. '+WHY['Parts of speech']);
add(0,'Pronoun agreement','Each girl must bring ___ own pen.',['her', 'their', 'them', 'hers', 'she'],'Correct answer: her. '+WHY['Pronoun agreement']);
add(0,'Combining sentences','Best way to join: "It rained. We still walked."',['Although it rained, we still walked.', 'It rained, we still walked.', 'Because it rained, we still walked.', 'It rained we still walked.', 'Unless it rained, we still walked.'],'Correct answer: Although it rained, we still walked.. '+WHY['Combining sentences']);
add(0,'Correcting run-on sentences','Fix: "I was tired I slept early."',['I was tired, so I slept early.', 'I was tired, I slept early.', 'I was tired I, slept early.', 'I was, tired I slept early.', 'I was tired so, I slept early'],'Correct answer: I was tired, so I slept early.. '+WHY['Correcting run-on sentences']);
add(0,'Sentences versus fragments','Which is a complete sentence?',['The dog barked.', 'Running down the road.', 'Because of the noise.', 'When the bell rang.', 'The girl in the blue dress.'],'Correct answer: The dog barked.. '+WHY['Sentences versus fragments']);
add(0,'Clarity and conciseness','Most concise:',['We left because it rained.', 'We left due to the fact that it rained.', 'We left for the reason that it rained.', 'The reason we left is because of rain falling.', 'Owing to the fact of rain, we made our departure.'],'Correct answer: We left because it rained.. '+WHY['Clarity and conciseness']);
add(0,'Sentence structure','"I read, and he wrote." is a:',['compound sentence', 'simple sentence', 'complex sentence', 'fragment', 'compound-complex sentence'],'Correct answer: compound sentence. '+WHY['Sentence structure']);
add(0,'Logical sentence completion','She saved money for months; ___, she could buy a laptop.',['consequently', 'however', 'nevertheless', 'otherwise', 'instead'],'Correct answer: consequently. '+WHY['Logical sentence completion']);
add(0,'Capitalization','Choose the correct sentence.',['We visit Baguio every April.', 'We visit baguio every April.', 'We visit Baguio every april.', 'we visit Baguio every April.', 'We Visit Baguio every April.'],'Correct answer: We visit Baguio every April.. '+WHY['Capitalization']);
add(0,'Apostrophe usage','The toys of the children:',["the children's toys", "the childrens' toys", 'the childrens toys', "the children toy's", "the childs' toys"],"Correct answer: the children's toys. "+WHY['Apostrophe usage']);
add(0,'Comma usage','Choose the correct sentence.',['I bought rice, fish, and fruit.', 'I bought, rice fish and fruit.', 'I bought rice fish, and, fruit.', 'I, bought rice fish and fruit.', 'I bought rice, fish, and, fruit.'],'Correct answer: I bought rice, fish, and fruit.. '+WHY['Comma usage']);
add(0,'Hyphenation','Choose the correct form.',['a well-known author', 'a well known-author', 'a-well known author', 'a well-known-author', 'a wellknown-author'],'Correct answer: a well-known author. '+WHY['Hyphenation']);
add(0,'Identifying main ideas','Passage: Many towns plant mangroves along their shores. The roots slow incoming waves and trap soil, while young fish hide among them. Yet seedlings planted on the wrong site often die, so planners must study tides first. What is the main idea?',['Mangroves help coasts but must be planted with care.', 'Mangroves always die.', 'Fish are dangerous to mangroves.', 'Tides cannot be studied.', 'Towns should remove mangroves.'],'Correct answer: Mangroves help coasts but must be planted with care.. '+WHY['Identifying main ideas']);
add(0,'Identifying supporting details','Passage: Many towns plant mangroves along their shores. The roots slow incoming waves and trap soil, while young fish hide among them. Yet seedlings planted on the wrong site often die, so planners must study tides first. What do the roots do?',['Slow waves and trap soil', 'Warm the water', 'Stop all rain', 'Feed planners', 'Raise the tides'],'Correct answer: Slow waves and trap soil. '+WHY['Identifying supporting details']);
add(0,'Drawing conclusions','Passage: Many towns plant mangroves along their shores. The roots slow incoming waves and trap soil, while young fish hide among them. Yet seedlings planted on the wrong site often die, so planners must study tides first. What can be concluded?',['Good site selection affects whether planting succeeds.', 'Planting anywhere works.', 'Mangroves harm young fish.', 'Waves do not reach towns.', 'Seedlings need no study.'],'Correct answer: Good site selection affects whether planting succeeds.. '+WHY['Drawing conclusions']);
add(0,"Understanding author's purpose",'Passage: Many towns plant mangroves along their shores. The roots slow incoming waves and trap soil, while young fish hide among them. Yet seedlings planted on the wrong site often die, so planners must study tides first. The author mainly aims to:',['inform readers about mangrove planting', 'sell seedlings', 'tell a joke', 'narrate a personal trip', 'attack planners'],'Correct answer: inform readers about mangrove planting. '+WHY["Understanding author's purpose"]);
add(0,'Interpreting passages','Basahin: Maraming mag-aaral ang nagpupuyat bago ang pagsusulit. Ayon sa kanilang guro, mas mabisa ang pag-aaral nang paunti-unti araw-araw at pagtulog nang sapat kaysa sa biglaang pagsasaulo. Ano ang pangunahing ideya?',['Mas mabisa ang unti-unting pag-aaral at sapat na tulog.', 'Dapat magpuyat bago magsulit.', 'Hindi kailangang mag-aral.', 'Guro ang dapat magsaulo.', 'Masama ang lahat ng pagsusulit.'],'Correct answer: Mas mabisa ang unti-unting pag-aaral at sapat na tulog.. '+WHY['Interpreting passages']);
add(0,'Logical interpretation','Basahin: Maraming mag-aaral ang nagpupuyat bago ang pagsusulit. Ayon sa kanilang guro, mas mabisa ang pag-aaral nang paunti-unti araw-araw at pagtulog nang sapat kaysa sa biglaang pagsasaulo. Alin ang sumusunod sa payo ng guro?',['Mag-aral ng isang oras gabi-gabi at matulog nang maaga.', 'Magsaulo buong gabi bago ang pagsusulit.', 'Huwag matulog nang tatlong araw.', 'Mag-aral lamang pagkatapos ng pagsusulit.', 'Matulog buong linggo nang hindi nag-aaral.'],'Correct answer: Mag-aral ng isang oras gabi-gabi at matulog nang maaga.. '+WHY['Logical interpretation']);

/* Science batch */
add(1,"Organization of life","Which is the correct order from smallest to largest?",["cell, tissue, organ, organ system", "tissue, cell, organ, organ system", "organ, tissue, cell, organ system", "cell, organ, tissue, organ system", "organ system, organ, tissue, cell"],"Cells form tissues, tissues form organs, and organs form systems.");
add(1,"Biomolecules","What are the building blocks of proteins?",["Amino acids", "Fatty acids", "Nucleotides", "Simple sugars", "Glycerol"],"Proteins are chains of amino acids.");
add(1,"Human physiology","Which blood cells mainly carry oxygen?",["Red blood cells", "White blood cells", "Platelets", "Plasma cells", "Lymphocytes"],"Hemoglobin in red blood cells binds oxygen.");
add(1,"Human body systems","Alveoli belong to which system?",["Respiratory", "Digestive", "Nervous", "Skeletal", "Endocrine"],"Alveoli are lung air sacs where gas exchange occurs.");
add(1,"Homeostasis","Which hormone lowers blood glucose?",["Insulin", "Glucagon", "Adrenaline", "Thyroxine", "Estrogen"],"Insulin helps cells take in glucose; glucagon raises it.");
add(1,"Genetics and heredity","Which base pairs with adenine in DNA?",["Thymine", "Uracil", "Guanine", "Cytosine", "Adenine"],"A pairs with T in DNA; uracil replaces T in RNA.");
add(1,"Evolution","Which process favors organisms with helpful inherited traits?",["Natural selection", "Osmosis", "Mitosis", "Pollination", "Fermentation"],"Better-suited organisms tend to leave more offspring.");
add(1,"Plant physiology","Through which openings do leaves mainly lose water vapor?",["Stomata", "Root hairs", "Xylem", "Anthers", "Lenticels of roots"],"Transpiration occurs mainly through stomata.");
add(1,"Photosynthesis","Which gas do plants take in for photosynthesis?",["Carbon dioxide", "Oxygen", "Nitrogen", "Hydrogen", "Helium"],"Carbon dioxide and water are used to make glucose.");
add(1,"Cellular respiration","Which molecule is the cell's direct energy currency?",["ATP", "DNA", "RNA", "Glucose", "Starch"],"Respiration transfers glucose energy into ATP.");
add(1,"Ecosystems","In a food chain, green plants are:",["producers", "primary consumers", "secondary consumers", "decomposers", "parasites"],"They make their own food.");
add(1,"Nitrogen cycle","Converting nitrogen gas into ammonia is called:",["nitrogen fixation", "denitrification", "transpiration", "condensation", "fermentation"],"Certain bacteria fix N2 into usable forms.");
add(1,"Biodiversity","The bird that is the Philippines' national bird is the:",["Philippine eagle", "Maya", "Kalaw", "Tamaraw", "Tarsier"],"The Philippine eagle is an endemic, threatened species.");
add(1,"Cell organelles","Which structure is found in plant cells but not animal cells?",["Cell wall", "Nucleus", "Ribosome", "Cell membrane", "Mitochondrion"],"Plant cells have a cellulose wall.");
add(1,"Atomic structure","An atom has 11 protons and 12 neutrons. Its mass number is:",["23", "11", "12", "1", "132"],"Mass number = 11 + 12 = 23.");
add(1,"Elements and compounds","Which is a compound?",["Water", "Oxygen", "Iron", "Gold", "Helium"],"Water has two elements chemically combined.");
add(1,"Periodic table","Elements in Group 18 are the:",["noble gases", "alkali metals", "halogens", "alkaline earth metals", "transition metals"],"Group 18 elements are largely unreactive gases.");
add(1,"Chemical bonding","How many electron pairs are shared in a triple bond?",["3", "1", "2", "4", "6"],"Each shared pair is one bond.");
add(1,"Chemical reactions","2H₂ + O₂ → 2H₂O is which type?",["Synthesis", "Decomposition", "Single replacement", "Double replacement", "Neutralization"],"Two substances combine into one.");
add(1,"Energy changes","A reaction that releases heat is:",["exothermic", "endothermic", "isothermal", "catalytic", "insulating"],"Exo means energy leaves the system.");
add(1,"Acids and bases","A base turns red litmus paper:",["blue", "red", "green", "white", "black"],"Bases change red litmus to blue.");
add(1,"pH calculations","If [H⁺] = 1 × 10⁻⁵ M, the pH is:",["5", "9", "1", "-5", "10"],"pH = −log(10⁻⁵) = 5.");
add(1,"Matter and its properties","Which is a chemical property?",["Flammability", "Density", "Color", "Melting point", "Mass"],"It is observed when the substance changes into another.");
add(1,"Mixtures and solutions","In salt water, water is the:",["solvent", "solute", "precipitate", "residue", "catalyst"],"The solvent does the dissolving.");
add(1,"Gas laws","At constant temperature, a gas at 2 atm and 6 L is brought to 4 atm. New volume?",["3 L", "12 L", "8 L", "2 L", "24 L"],"Boyle: P1V1 = P2V2, so V2 = 12/4 = 3 L.");
add(1,"Chemical equations","Balance: N₂ + 3H₂ → __NH₃",["2", "1", "3", "4", "6"],"Two N and six H atoms make 2 NH3.");
add(1,"Force and motion","A car's velocity rises from 0 to 20 m/s in 5 s. Acceleration?",["4 m/s²", "100 m/s²", "25 m/s²", "15 m/s²", "0.25 m/s²"],"a = Δv/t = 20/5 = 4.");
add(1,"Newton's Laws","A swimmer pushes water backward and moves forward. Which law?",["Third law", "First law", "Second law", "Law of gravitation", "Law of conservation of mass"],"Action and reaction forces are equal and opposite.");
add(1,"Gravitation","If the distance between two masses doubles, gravity between them becomes:",["one fourth", "one half", "double", "four times", "unchanged"],"Gravity follows the inverse square law.");
add(1,"Mechanics and inertia","Which object has the greatest inertia?",["10 kg at rest", "1 kg moving fast", "2 kg at rest", "5 kg moving", "0.5 kg falling"],"Inertia depends on mass.");
add(1,"Work, power, and energy","A 50 N force moves a box 4 m in its direction. Work done?",["200 J", "12.5 J", "54 J", "46 J", "800 J"],"W = Fd = 50 × 4.");
add(1,"Waves","Which wave needs a medium?",["Sound", "Light", "Radio", "X-ray", "Microwave"],"Sound is mechanical; the others are electromagnetic.");
add(1,"Frequency and wavelength","At constant wave speed, doubling frequency makes wavelength:",["half", "double", "four times", "unchanged", "zero"],"λ = v/f.");
add(1,"Electricity","Current through a 6 Ω resistor at 12 V?",["2 A", "72 A", "0.5 A", "18 A", "6 A"],"I = V/R = 12/6.");
add(1,"Magnetism","Like magnetic poles:",["repel", "attract", "cancel their mass", "become electric charges", "have no interaction"],"Like poles push apart.");
add(1,"Optics","The bending of light as it enters another medium is:",["refraction", "reflection", "diffusion", "absorption", "dispersion of sound"],"Its speed changes, so its path bends.");
add(1,"Nuclear reactions","Splitting a heavy nucleus is called:",["fission", "fusion", "ionization", "sublimation", "oxidation"],"Fission divides nuclei and releases energy.");
add(1,"Nuclear radiation","Which can usually be stopped by a sheet of paper?",["Alpha particles", "Beta particles", "Gamma rays", "X-rays", "Neutrons"],"Alpha particles have low penetrating power.");
add(1,"Earth's structure","Which layer of Earth is liquid?",["Outer core", "Inner core", "Crust", "Lithosphere", "Upper crust"],"S-waves do not pass through the liquid outer core.");
add(1,"Atmosphere composition","The most abundant gas in the atmosphere is:",["nitrogen", "oxygen", "argon", "carbon dioxide", "water vapor"],"Nitrogen is about 78%.");
add(1,"Minerals","The hardest mineral on the Mohs scale is:",["diamond", "quartz", "talc", "calcite", "topaz"],"Diamond is rated 10.");
add(1,"Rock cycle","Cooled magma or lava forms:",["igneous rock", "sedimentary rock", "metamorphic rock", "soil", "fossil fuel"],"Solidification produces igneous rock.");
add(1,"Plate tectonics","The Philippine region of frequent quakes and volcanoes is part of the:",["Pacific Ring of Fire", "Mid-Atlantic Ridge", "East African Rift", "Alpine belt", "Great Rift of Iceland"],"Plate boundaries around the Pacific cause this activity.");
add(1,"Earthquakes","The point on the surface directly above the focus is the:",["epicenter", "fault", "crater", "magnitude", "trench"],"Waves start at the focus below the epicenter.");
add(1,"Volcanoes","Molten rock that reaches the surface is called:",["lava", "magma", "ash", "basement rock", "sediment"],"It is magma while underground.");
add(1,"Weather and climate","Climate describes:",["long-term weather patterns", "today's temperature", "one storm", "tomorrow's rain", "hourly wind"],"Climate is averaged over many years.");
add(1,"Solar system","Which planet is closest to the Sun?",["Mercury", "Venus", "Earth", "Mars", "Jupiter"],"Mercury has the smallest orbit.");
add(1,"Energy resources","Which is renewable?",["Geothermal", "Coal", "Petroleum", "Natural gas", "Uranium ore"],"Earth's internal heat is continually supplied.");
add(1,"Environmental science","Which is a main greenhouse gas from burning fossil fuels?",["Carbon dioxide", "Argon", "Helium", "Neon", "Nitrogen"],"It traps heat in the atmosphere.");
add(1,"Natural processes","Wearing away and carrying off of soil by water or wind is:",["erosion", "deposition", "condensation", "crystallization", "compaction"],"Erosion moves material; deposition drops it.");

/* General Information batch */
add(2,"Pre-colonial Philippines","The leader of a barangay was called the:",["datu", "gobernadorcillo", "cabeza", "alcalde", "principal"],"The datu led the pre-colonial barangay.");
add(2,"Spanish colonization","The first permanent Spanish settlement (1565) was in:",["Cebu", "Manila", "Vigan", "Davao", "Iloilo"],"Legazpi established it in Cebu.");
add(2,"Philippine Revolution","Who was elected president at the 1897 Tejeros Convention?",["Emilio Aguinaldo", "Andres Bonifacio", "Antonio Luna", "Mariano Trias", "Apolinario Mabini"],"Aguinaldo was chosen president.");
add(2,"Propaganda Movement","The first editor of La Solidaridad was:",["Graciano López Jaena", "José Rizal", "Juan Luna", "Mariano Ponce", "Antonio Luna"],"López Jaena came first; del Pilar later took over.");
add(2,"Philippine independence","Who read the Act of Declaration of Independence in 1898?",["Ambrosio Rianzares Bautista", "Julian Felipe", "Felipe Agoncillo", "Apolinario Mabini", "Jose Palma"],"Bautista wrote and read it at Kawit.");
add(2,"American occupation","The American teachers who arrived in 1901 were called:",["Thomasites", "Jesuits", "Volunteers of Bataan", "Insulares", "Ilustrados"],"Many came aboard the USAT Thomas.");
add(2,"Japanese occupation","The forced march of prisoners in 1942 is the:",["Bataan Death March", "Cry of Pugad Lawin", "Battle of Mactan", "Balangiga encounter", "Long March"],"It followed the fall of Bataan.");
add(2,"Martial Law","Martial Law was declared through Proclamation No.:",["1081", "1017", "1180", "216", "889"],"Proclamation 1081 is dated September 1972.");
add(2,"EDSA People Power Revolution","Who became president after the 1986 revolution?",["Corazon Aquino", "Fidel Ramos", "Salvador Laurel", "Joseph Estrada", "Ferdinand Marcos"],"She took office in February 1986.");
add(2,"Philippine presidents","The first president of the Third Republic was:",["Manuel Roxas", "Manuel Quezon", "Jose Laurel", "Elpidio Quirino", "Ramon Magsaysay"],"The Third Republic began in 1946.");
add(2,"Filipino heroes","Who is known as Tandang Sora?",["Melchora Aquino", "Gabriela Silang", "Teresa Magbanua", "Gregoria de Jesus", "Marcela Agoncillo"],"She aided the Katipuneros.");
add(2,"National symbols","The national flower is the:",["sampaguita", "ilang-ilang", "waling-waling", "gumamela", "rosal"],"Sampaguita is the official national flower.");
add(2,"Philippine Constitution","The Constitution now in force was ratified in:",["1987", "1935", "1973", "1946", "1899"],"It was ratified in February 1987.");
add(2,"Constitutional commissions","Which body administers elections?",["COMELEC", "COA", "CSC", "CHR", "DILG"],"The Commission on Elections enforces election laws.");
add(2,"Government agencies","Which department oversees basic education?",["DepEd", "CHED", "TESDA", "DOST", "DSWD"],"CHED covers higher education; TESDA technical-vocational.");
add(2,"Philippine laws","The K to 12 program is established by:",["RA 10533", "RA 10931", "RA 7722", "RA 9155", "RA 6655"],"It is the Enhanced Basic Education Act of 2013.");
add(2,"Political structure","How many senators make up the full Senate?",["24", "12", "18", "30", "50"],"The Constitution provides for 24.");
add(2,"Citizenship and civic responsibilities","The minimum voting age in national elections is:",["18", "16", "17", "21", "25"],"The Constitution sets it at 18.");
add(2,"Philippine regions","Which region is landlocked?",["Cordillera Administrative Region", "Ilocos Region", "Bicol Region", "Caraga", "Central Visayas"],"CAR has no coastline.");
add(2,"Islands and provinces","The largest Philippine island is:",["Luzon", "Mindanao", "Samar", "Palawan", "Panay"],"Luzon is first, Mindanao second.");
add(2,"Mountains","The highest Philippine peak is:",["Mount Apo", "Mount Pulag", "Mount Dulang-dulang", "Mount Mayon", "Mount Banahaw"],"Apo is in Mindanao.");
add(2,"Rivers and lakes","The longest river in the Philippines is the:",["Cagayan River", "Pasig River", "Pampanga River", "Agusan River", "Agno River"],"It drains Cagayan Valley.");
add(2,"Cities","Which is called the City of Smiles?",["Bacolod", "Cebu", "Iloilo", "Baguio", "Davao"],"Bacolod hosts the MassKara Festival.");
add(2,"Natural resources","The Malampaya project produces mainly:",["natural gas", "gold", "coal", "nickel", "geothermal steam"],"It is offshore of Palawan.");
add(2,"Philippine landmarks","The Chocolate Hills are in:",["Bohol", "Cebu", "Leyte", "Negros Occidental", "Palawan"],"They are a Bohol landmark.");
add(2,"Contemporary Philippine Arts","Art that arranges objects to transform a space is:",["installation art", "fresco", "etching", "portraiture", "calligraphy"],"The space is part of the work.");
add(2,"Filipino artists","The first National Artist (1972) was:",["Fernando Amorsolo", "Juan Luna", "Botong Francisco", "Guillermo Tolentino", "Vicente Manansala"],"Amorsolo was honored in 1972.");
add(2,"Literature","Who wrote El Filibusterismo?",["José Rizal", "Francisco Balagtas", "Lope K. Santos", "Nick Joaquin", "Marcelo del Pilar"],"It is the sequel to Noli Me Tangere.");
add(2,"Music","A traditional Filipino love song is the:",["kundiman", "oyayi", "dalit", "kumintang na pandigma", "tinikling"],"The kundiman expresses love; oyayi is a lullaby.");
add(2,"Traditional practices","Neighbors helping to move a house shows:",["bayanihan", "pamanhikan", "harana", "mano po", "fiesta"],"Bayanihan is communal cooperation.");
add(2,"Indigenous communities","The Banaue rice terraces are associated with the:",["Ifugao", "T'boli", "Maranao", "Badjao", "Mangyan"],"Ifugao farmers built and maintain terraces there.");
add(2,"Philippine cinema","Who directed Maynila: Sa mga Kuko ng Liwanag?",["Lino Brocka", "Ishmael Bernal", "Mike de Leon", "Marilou Diaz-Abaya", "Brillante Mendoza"],"It is a 1975 Brocka film.");
add(2,"Cultural heritage","Which city is a World Heritage site for its Spanish-era townscape?",["Vigan", "Tagaytay", "Dumaguete", "Olongapo", "Cotabato"],"The Historic City of Vigan is on the UNESCO list.");
add(2,"World history","The Renaissance began in:",["Italy", "England", "Russia", "Spain", "Norway"],"It started in Italian city-states.");
add(2,"World geography","The smallest country by area is:",["Vatican City", "Monaco", "Nauru", "San Marino", "Malta"],"Vatican City is under one square kilometer.");
add(2,"Mythology","The Norse god of thunder is:",["Thor", "Loki", "Odin", "Freyr", "Baldur"],"Thor wields the hammer Mjolnir.");
add(2,"Inventions and discoveries","Movable-type printing in Europe is credited to:",["Johannes Gutenberg", "Isaac Newton", "James Watt", "Galileo Galilei", "Louis Pasteur"],"Gutenberg developed it around 1450.");
add(2,"Science and technology","Who invented the World Wide Web?",["Tim Berners-Lee", "Bill Gates", "Steve Jobs", "Alan Turing", "Charles Babbage"],"He proposed it at CERN in 1989.");
add(2,"Famous personalities","The first person to win two Nobel Prizes was:",["Marie Curie", "Albert Einstein", "Linus Pauling", "Alfred Nobel", "Niels Bohr"],"She won in physics and chemistry.");
add(2,"International organizations","The UN agency for global health is the:",["WHO", "UNICEF", "UNESCO", "IMF", "ILO"],"WHO is the World Health Organization.");
add(2,"Sports and culture","The FIFA World Cup is for:",["football", "basketball", "volleyball", "rugby", "baseball"],"FIFA governs football.");
add(2,"Basic economics","The value of the best alternative given up is:",["opportunity cost", "sunk cost", "fixed cost", "profit", "inflation"],"Every choice gives up another.");
add(2,"Philippine economy","GDP measures:",["value of final goods and services produced within a country", "total government debt", "number of workers", "value of exports only", "family savings only"],"It covers production within the borders.");
add(2,"Business and technology","Buying and selling online is:",["e-commerce", "e-governance", "bartering", "outsourcing", "franchising"],"Transactions happen over networks.");
add(2,"Philosophy","Teaching through probing questions is the method of:",["Socrates", "Darwin", "Freud", "Adam Smith", "Newton"],"It is called the Socratic method.");
add(2,"Personal Development","In SMART goals, M stands for:",["measurable", "motivational", "mandatory", "minimal", "mutual"],"Progress must be measurable.");
add(2,"Understanding the Self","In the Johari window, traits others see but you do not are the:",["blind area", "open area", "hidden area", "unknown area", "public goal"],"Feedback reveals the blind area.");
add(2,"Sociology","Learning the norms of one's society is:",["socialization", "migration", "stratification", "urbanization", "industrialization"],"Family and school are agents of it.");
add(2,"Psychology","Pavlov is known for:",["classical conditioning", "psychoanalysis", "hierarchy of needs", "multiple intelligences", "moral development"],"His dogs learned to link a signal with food.");
add(2,"Senior High School concepts","In an experiment, the variable the researcher changes is the:",["independent variable", "dependent variable", "control group", "constant", "hypothesis"],"Its effect is measured on the dependent variable.");

/* Language batch 3 */
add(0,"Wastong pangatnig","Gusto kong sumama, ___ may sakit ako.",["ngunit", "upang", "kaya", "kapag", "sapagkat gusto"],"Ang ngunit ay nagpapakita ng pagsalungat.");
add(0,"Wastong pangatnig","Hindi siya pumasok ___ nilalagnat siya.",["sapagkat", "ngunit", "upang", "habang-buhay", "o"],"Nagsasaad ng sanhi ang sapagkat.");
add(0,"Spelling","Which is spelled correctly?",["necessary", "neccessary", "necesary", "neccesary", "necessery"],"One c and two s's.");
add(0,"Spelling","Which is spelled correctly?",["separate", "seperate", "separete", "seperete", "sepparate"],"There is \"par\" in separate.");
add(0,"Making inferences","Ana packed a swimsuit, towel and sunscreen. She is likely going to:",["swim outdoors", "attend a funeral", "take an exam indoors", "go to bed", "cook dinner"],"The items suggest swimming in the sun.");
add(0,"Making inferences","The shop lights were off and a sign faced outward during lunch hours. Most likely:",["the shop was temporarily closed", "the shop was very crowded", "the shop sold lamps only", "a sale had just started", "the owner was serving diners"],"Dark lights and a sign suggest closure.");
add(0,"Wastong anyo ng pandiwa","Kahapon, ___ ng nanay ang aming damit.",["nilabhan", "lalabhan", "naglalaba", "labhan", "maglalaba"],"Ang kahapon ay nangangailangan ng pangnagdaan.");
add(0,"Wastong anyo ng pandiwa","Tuwing umaga, ___ si Lolo sa parke.",["naglalakad", "naglakad kahapon", "maglakad", "nilakad", "palakarin"],"Ang tuwing ay nagsasaad ng gawaing paulit-ulit.");
add(0,"Indefinite pronouns","Few of the answers ___ correct.",["are", "is", "was", "has been", "be"],"Few is plural.");
add(0,"Indefinite pronouns","Somebody ___ left an umbrella.",["has", "have", "are", "were", "having"],"Somebody is singular.");
add(0,"Object pronouns","The letter is for ___ and me.",["her", "she", "they", "we", "he"],"A preposition takes an object pronoun.");
add(0,"Object pronouns","To ___ did you give the book?",["whom", "who", "whose", "who's", "whoever"],"The object of \"to\" is whom.");
add(0,"Verb tenses","She ___ here since 2020.",["has lived", "lives", "is living", "will live", "live"],"Since calls for the present perfect.");
add(0,"Verb tenses","When we arrived, the film ___.",["had already started", "already starts", "has already start", "will already start", "is already starting"],"The earlier past action takes past perfect.");
add(0,"Past unreal conditionals","If I ___ the bus, I would not have been late.",["had caught", "would catch", "have caught", "catch", "would have caught"],"The if-clause takes past perfect.");
add(0,"Past unreal conditionals","Had she asked, I ___ her.",["would have helped", "will help", "would helped", "had help", "helps"],"The result takes would have + participle.");
add(0,"Parts of speech","In \"Honesty matters,\" honesty is a:",["noun", "adjective", "adverb", "verb", "conjunction"],"It names a quality.");
add(0,"Parts of speech","In \"The cat hid under the bed,\" under is a:",["preposition", "pronoun", "interjection", "adverb of time", "conjunction"],"It links the bed to the hiding.");
add(0,"Pronoun agreement","The team members raised ___ hands.",["their", "its", "his", "her", "it's"],"A plural antecedent takes their.");
add(0,"Combining sentences","Join: \"Finish your work. Then you may play.\"",["After you finish your work, you may play.", "Although you finish your work, you may play.", "You may play, finish your work.", "Finish your work you may play.", "Unless you finish your work, you may play."],"After keeps the time order.");
add(0,"Combining sentences","Join: \"He studied. He wanted to pass.\"",["He studied because he wanted to pass.", "He studied although he wanted to pass.", "He studied, he wanted to pass.", "He studied unless he wanted to pass.", "He studied whereas he wanted to pass."],"Because shows the reason.");
add(0,"Correcting run-on sentences","Fix: \"The power failed we lit candles.\"",["The power failed, so we lit candles.", "The power failed, we lit candles.", "The power failed we, lit candles.", "The power, failed we lit candles.", "The power failed so we, lit candles."],"A comma and conjunction join the clauses.");
add(0,"Correcting run-on sentences","Which is NOT a run-on?",["Maria sang; Jose danced.", "Maria sang Jose danced.", "Maria sang, Jose danced.", "Maria sang Jose, danced.", "Maria, sang Jose danced."],"A semicolon correctly joins the clauses.");
add(0,"Sentences versus fragments","Which is a fragment?",["While the students waited outside.", "The students waited.", "Wait outside.", "It rained.", "They left early."],"A dependent clause cannot stand alone.");
add(0,"Sentences versus fragments","Which is complete?",["After the game, we ate.", "After the game ended.", "Eating after the game.", "The team that won.", "To celebrate the victory."],"It contains an independent clause.");
add(0,"Clarity and conciseness","Remove the redundancy: \"Return the book back.\"",["Return the book.", "Return back the book.", "Return the book backward again.", "Give return to the book back.", "Return the book back again."],"Return already means give back.");
add(0,"Clarity and conciseness","Which sentence is clearest?",["While I was walking home, rain began to fall.", "Walking home, the rain began to fall.", "The rain fell walking home by me.", "Home walking, rain was begun.", "Falling on the way, I walked the rain."],"It avoids a dangling modifier.");
add(0,"Sentence structure","\"When he called, I answered.\" is a:",["complex sentence", "simple sentence", "compound sentence", "fragment", "compound-complex sentence"],"One independent and one dependent clause.");
add(0,"Logical sentence completion","The road was closed; ___, we took another route.",["therefore", "for example", "similarly", "meanwhile never", "in contrast"],"The second clause is a result.");
add(0,"Capitalization","Which is correct?",["Dr. Santos teaches Filipino on Mondays.", "dr. Santos teaches Filipino on Mondays.", "Dr. Santos teaches filipino on Mondays.", "Dr. Santos teaches Filipino on mondays.", "Dr. santos teaches Filipino on Mondays."],"Titles, names, languages and days are capitalized.");
add(0,"Capitalization","Which title is capitalized correctly?",["The Life of a Rice Farmer", "the Life of a Rice Farmer", "The life Of A rice Farmer", "The Life Of A rice farmer", "the life of a Rice farmer"],"Major words are capitalized; minor ones inside are not.");
add(0,"Apostrophe usage","___ raining, so the dog is in ___ house.",["It's; its", "Its; it's", "It's; it's", "Its; its", "Its'; it's"],"It's means it is; its shows possession.");
add(0,"Apostrophe usage","The office of one manager is the:",["manager's office", "managers office", "managers' office", "manager office's", "managers's office"],"A singular noun adds 's.");
add(0,"Comma usage","Which is correct?",["After lunch, we resumed class.", "After, lunch we resumed class.", "After lunch we, resumed class.", "After lunch we resumed, class.", "After, lunch, we, resumed class."],"A comma follows the introductory phrase.");
add(0,"Comma usage","Which is correct?",["Liza, please close the window.", "Liza please, close the window.", "Liza please close, the window.", "Liza please close the, window.", "Liza, please close, the window."],"A comma sets off direct address.");
add(0,"Hyphenation","Choose the correct form.",["a ten-year-old boy", "a ten year-old boy", "a ten-year old boy", "a ten year old-boy", "a-ten year old boy"],"The whole compound modifies boy.");
add(0,"Punctuation","Which is correct?",["Where are you going?", "Where are you going.", "Where are you going!.", "Where are, you going?", "Where are you going;"],"A direct question takes a question mark.");
add(0,"Punctuation","Which introduces a list correctly?",["Bring three things: ID, pencil, and permit.", "Bring three things; ID, pencil, and permit.", "Bring: three things ID, pencil, and permit.", "Bring three things, ID: pencil and permit.", "Bring three: things ID pencil permit."],"A colon follows a complete clause before a list.");
add(0,"Semicolon usage","Which is correct?",["I wanted to go; however, I was busy.", "I wanted to go, however; I was busy.", "I wanted to go; however; I was, busy.", "I wanted to; go however I was busy.", "I wanted to go however, I was; busy."],"Semicolon before however, comma after.");
add(0,"Semicolon usage","Which list is correct?",["We visited Cebu City, Cebu; Vigan, Ilocos Sur; and Tagbilaran, Bohol.", "We visited Cebu City; Cebu, Vigan; Ilocos Sur, and Tagbilaran; Bohol.", "We visited; Cebu City, Cebu, Vigan, Ilocos Sur and Tagbilaran Bohol.", "We visited Cebu City Cebu; Vigan Ilocos; Sur and Tagbilaran Bohol.", "We visited Cebu City, Cebu, Vigan; Ilocos Sur and; Tagbilaran, Bohol."],"Semicolons separate items that contain commas.");
add(0,"Quotation marks","Which is correct?",["\"We are ready,\" said Ben.", "\"We are ready\", said Ben", "We are ready, \"said Ben.\"", "\"We are ready, said Ben.\"", "We are \"ready, said\" Ben."],"Only the spoken words are quoted.");
add(0,"Quotation marks","Which correctly marks a short story title?",["I read \"The Necklace\" yesterday.", "I read The \"Necklace\" yesterday.", "I \"read The Necklace\" yesterday.", "I read The Necklace \"yesterday.\"", "\"I read\" The Necklace yesterday."],"Short works take quotation marks.");
add(0,"Identifying main ideas","Passage: A city banned private cars from its old market street for one month. Some vendors feared losing customers, but most later reported more foot traffic. Delivery drivers, however, said unloading had become harder, so the council kept the ban only during afternoons. What is the main idea?",["The council adjusted a car ban after seeing its benefits and costs.", "All vendors lost customers.", "Delivery drivers run the city.", "Cars improve foot traffic.", "The ban failed completely."],"It covers both results and the compromise.");
add(0,"Identifying main ideas","Basahin: Lumaki si Lira sa tabing-ilog. Noon, malinaw ang tubig at marami ang isda. Ngayon, puno ito ng basura, kaya tuwing Sabado ay nangunguna siya sa paglilinis kasama ang mga kapitbahay. Ano ang pangunahing ideya?",["Kumikilos si Lira upang maibalik ang linis ng ilog.", "Ayaw ni Lira sa ilog.", "Marami pa ring isda ngayon.", "Tuwing Sabado ay nangingisda sila.", "Lumipat si Lira sa lungsod."],"Tungkol ito sa pagkilos niya para sa ilog.");
add(0,"Identifying supporting details","Passage: A city banned private cars from its old market street for one month. Some vendors feared losing customers, but most later reported more foot traffic. Delivery drivers, however, said unloading had become harder, so the council kept the ban only during afternoons. Who found unloading harder?",["Delivery drivers", "Most vendors", "Shoppers", "Council members", "Students"],"The passage names delivery drivers.");
add(0,"Identifying supporting details","Basahin: Lumaki si Lira sa tabing-ilog. Noon, malinaw ang tubig at marami ang isda. Ngayon, puno ito ng basura, kaya tuwing Sabado ay nangunguna siya sa paglilinis kasama ang mga kapitbahay. Kailan naglilinis si Lira?",["Tuwing Sabado", "Tuwing Lunes", "Araw-araw", "Tuwing tag-ulan lamang", "Minsan sa isang taon"],"Nakasaad na tuwing Sabado.");
add(0,"Drawing conclusions","Passage: A city banned private cars from its old market street for one month. Some vendors feared losing customers, but most later reported more foot traffic. Delivery drivers, however, said unloading had become harder, so the council kept the ban only during afternoons. What can be concluded?",["The council tried to balance different needs.", "No one benefited.", "The ban was removed entirely.", "Vendors wrote the law.", "Drivers supported an all-day ban."],"An afternoon-only ban is a compromise.");
add(0,"Drawing conclusions","Basahin: Lumaki si Lira sa tabing-ilog. Noon, malinaw ang tubig at marami ang isda. Ngayon, puno ito ng basura, kaya tuwing Sabado ay nangunguna siya sa paglilinis kasama ang mga kapitbahay. Ano ang mahihinuha tungkol kay Lira?",["May malasakit siya sa kanyang komunidad.", "Wala siyang pakialam.", "Takot siya sa tubig.", "Nagtatapon siya ng basura.", "Hindi niya kilala ang kapitbahay."],"Ipinakikita ito ng pangunguna niya sa paglilinis.");
add(0,"Understanding author's purpose","Basahin: Lumaki si Lira sa tabing-ilog. Noon, malinaw ang tubig at marami ang isda. Ngayon, puno ito ng basura, kaya tuwing Sabado ay nangunguna siya sa paglilinis kasama ang mga kapitbahay. Bakit inihambing ang noon at ngayon?",["Upang ipakita ang pagbabago sa kalagayan ng ilog", "Upang magbenta ng isda", "Upang magpatawa", "Upang ituro ang pagluluto", "Upang purihin ang basura"],"Itinatampok ng paghahambing ang suliranin.");
add(0,"Interpreting passages","Passage: A city banned private cars from its old market street for one month. Some vendors feared losing customers, but most later reported more foot traffic. Delivery drivers, however, said unloading had become harder, so the council kept the ban only during afternoons. \"More foot traffic\" means:",["more people walking through", "more cars passing", "longer traffic jams", "sore feet among vendors", "fewer customers"],"Foot traffic refers to people on foot.");
add(0,"Logical interpretation","Passage: A city banned private cars from its old market street for one month. Some vendors feared losing customers, but most later reported more foot traffic. Delivery drivers, however, said unloading had become harder, so the council kept the ban only during afternoons. Which would most likely be allowed under the final rule?",["A car passing through in the early morning", "A car passing through in mid-afternoon", "No car at any hour", "Only cars in the afternoon", "Banning all deliveries at dawn"],"The ban applies only in the afternoon.");

/* Science batch 2 */
add(1, "Organization of life", "Several tissues work together to pump blood. This structure is at which level?", ["organ", "cell", "tissue", "organ system", "organism"], "The heart is an organ made of several tissues.", "Analyzing", "Difficult");
add(1, "Biomolecules", "A sample turns blue-black with iodine. It contains:", ["starch", "protein", "fat", "DNA", "glucose only"], "Iodine tests for starch.", "Analyzing", "Difficult");
add(1, "Human physiology", "Why does breathing rate rise during exercise?", ["To remove more CO₂ and supply more O₂", "To lower the oxygen supply", "To stop respiration", "To digest food faster", "To store more CO₂"], "Active muscles respire faster.", "Analyzing", "Difficult");
add(1, "Human body systems", "A damaged small intestine would most directly reduce:", ["nutrient absorption", "gas exchange", "urine storage", "hearing", "blood typing"], "Villi there absorb nutrients.", "Analyzing", "Difficult");
add(1, "Homeostasis", "Sweating cools the body mainly because:", ["evaporating water absorbs heat", "sweat is frozen", "sweat adds oxygen", "skin stops radiating", "blood stops flowing"], "Evaporation takes heat from the skin.", "Analyzing", "Difficult");
add(1, "Evolution", "After repeated antibiotic use, resistant bacteria become common because:", ["resistant ones survive and reproduce", "each bacterium chooses to adapt", "antibiotics feed all equally", "bacteria stop dividing", "resistance comes from exercise"], "This is natural selection.", "Analyzing", "Difficult");
add(1, "Plant physiology", "A ring of bark including phloem is removed. What is mainly disrupted?", ["Downward transport of sugars", "Upward transport of water in xylem", "Light absorption", "Pollination", "Seed germination"], "Phloem carries food from leaves.", "Analyzing", "Difficult");
add(1, "Photosynthesis", "As light intensity rises, photosynthesis eventually levels off because:", ["another factor becomes limiting", "light destroys all carbon", "water turns into nitrogen", "respiration stops", "glucose becomes light"], "CO₂ or temperature then limits the rate.", "Analyzing", "Difficult");
add(1, "Cellular respiration", "Muscle cells short of oxygen produce:", ["lactic acid", "ethanol", "chlorophyll", "urea only", "nitrogen gas"], "Lactic acid fermentation occurs.", "Analyzing", "Difficult");
add(1, "Ecosystems", "Producers hold 10,000 J. With 10% transfer, secondary consumers receive about:", ["100 J", "1,000 J", "10 J", "9,000 J", "5,000 J"], "10,000 → 1,000 → 100.", "Analyzing", "Difficult");
add(1, "Nitrogen cycle", "Why do farmers rotate crops with legumes?", ["Root-nodule bacteria fix nitrogen", "Legumes remove all nitrates forever", "They block photosynthesis", "They release metals", "They stop decomposition"], "Rhizobium bacteria enrich the soil.", "Analyzing", "Difficult");
add(1, "Biodiversity", "A field with one crop is riskier than a mixed farm mainly because:", ["one disease can affect nearly everything", "it has too many species", "sunlight cannot reach it", "soil disappears instantly", "it has no producers"], "Low diversity lowers resilience.", "Analyzing", "Difficult");
add(1, "Atomic structure", "An ion has 17 protons and 18 electrons. Its charge is:", ["1−", "1+", "17+", "18−", "0"], "One extra electron gives 1−.", "Analyzing", "Difficult");
add(1, "Elements and compounds", "How many atoms are in one unit of Ca(OH)₂?", ["5", "3", "4", "6", "2"], "1 Ca, 2 O and 2 H.", "Analyzing", "Difficult");
add(1, "Periodic table", "Across a period from left to right, atomic radius generally:", ["decreases", "increases", "stays zero", "doubles each step", "becomes random"], "Greater nuclear charge pulls electrons closer.", "Analyzing", "Difficult");
add(1, "Chemical reactions", "Zn + CuSO₄ → ZnSO₄ + Cu is:", ["single replacement", "double replacement", "synthesis", "decomposition", "combustion"], "Zinc displaces copper.", "Analyzing", "Difficult");
add(1, "Energy changes", "A beaker feels colder as a salt dissolves. The process is:", ["endothermic", "exothermic", "combustion", "nuclear", "neutral in heat"], "It absorbs heat from the surroundings.", "Analyzing", "Difficult");
add(1, "Acids and bases", "HCl + NaOH produces:", ["NaCl and H₂O", "NaH and ClOH", "Na and Cl₂ only", "H₂ and O₂", "HNa and water only"], "Neutralization gives salt and water.", "Analyzing", "Difficult");
add(1, "pH calculations", "A 0.001 M NaOH solution at 25 °C has a pH of:", ["11", "3", "1", "13", "7"], "pOH = 3, so pH = 14 − 3.", "Analyzing", "Difficult");
add(1, "Matter and its properties", "A 54 g object occupies 20 cm³. Its density is:", ["2.7 g/cm³", "0.37 g/cm³", "34 g/cm³", "74 g/cm³", "1,080 g/cm³"], "D = 54/20.", "Analyzing", "Difficult");
add(1, "Mixtures and solutions", "20 g salt is dissolved in 180 g water. Mass percent of salt?", ["10%", "11.1%", "20%", "9%", "90%"], "20 ÷ 200 × 100.", "Analyzing", "Difficult");
add(1, "Gas laws", "A gas is 2 L at 300 K. At 450 K and the same pressure it is:", ["3 L", "1.33 L", "4.5 L", "152 L", "2 L"], "V2 = 2 × 450/300.", "Analyzing", "Difficult");
add(1, "Chemical equations", "The coefficient of O₂ in balanced C₃H₈ + __O₂ → 3CO₂ + 4H₂O is:", ["5", "3", "4", "7", "10"], "Products hold 10 O atoms.", "Analyzing", "Difficult");
add(1, "Force and motion", "A car slows from 30 m/s to 10 m/s in 4 s. Acceleration?", ["−5 m/s²", "5 m/s²", "−10 m/s²", "−7.5 m/s²", "−80 m/s²"], "(10 − 30)/4.", "Analyzing", "Difficult");
add(1, "Gravitation", "On the Moon, an astronaut has:", ["same mass, less weight", "less mass, same weight", "less mass and no weight", "more mass, less weight", "same mass and weight"], "Weight depends on local gravity.", "Analyzing", "Difficult");
add(1, "Mechanics and inertia", "A 2 kg ball moves at 6 m/s. Its momentum is:", ["12 kg·m/s", "3 kg·m/s", "8 kg·m/s", "36 kg·m/s", "72 kg·m/s"], "p = mv.", "Analyzing", "Difficult");
add(1, "Work, power, and energy", "A machine does 600 J of work in 30 s. Its power is:", ["20 W", "18,000 W", "630 W", "570 W", "0.05 W"], "P = W/t.", "Analyzing", "Difficult");
add(1, "Waves", "In a longitudinal wave, particles vibrate:", ["parallel to wave travel", "perpendicular to wave travel", "in fixed circles only", "not at all", "only after it passes"], "Sound is an example.", "Analyzing", "Difficult");
add(1, "Frequency and wavelength", "A wave has wavelength 0.5 m and speed 340 m/s. Frequency?", ["680 Hz", "170 Hz", "340.5 Hz", "339.5 Hz", "68 Hz"], "f = v/λ.", "Analyzing", "Difficult");
add(1, "Electricity", "4 Ω and 12 Ω resistors are in parallel. Equivalent resistance?", ["3 Ω", "16 Ω", "8 Ω", "48 Ω", "0.33 Ω"], "R = (4×12)/16.", "Analyzing", "Difficult");
add(1, "Magnetism", "Which change strengthens an electromagnet?", ["More turns of wire", "Less current", "Removing the iron core", "Opening the circuit", "Using no power source"], "More turns add to the field.", "Analyzing", "Difficult");
add(1, "Optics", "Which lens is used to correct nearsightedness?", ["Concave", "Convex", "Plane glass", "Cylindrical mirror", "Convex mirror"], "A diverging lens moves the image back to the retina.", "Analyzing", "Difficult");
add(1, "Nuclear reactions", "Uranium-238 (Z = 92) emits an alpha particle. The product is:", ["thorium-234", "uranium-234", "neptunium-238", "protactinium-234", "radium-230"], "Mass falls by 4 and Z by 2.", "Analyzing", "Difficult");
add(1, "Nuclear radiation", "An 80 g isotope has a 5-day half-life. Mass left after 15 days?", ["10 g", "20 g", "40 g", "5 g", "26.7 g"], "Three half-lives: 80→40→20→10.", "Analyzing", "Difficult");
add(1, "Earth's structure", "Which evidence shows the outer core is liquid?", ["S-waves do not pass through it", "Volcanoes are tall", "The Moon has phases", "Soil is layered", "Rivers flow downhill"], "Shear waves cannot travel through liquid.", "Analyzing", "Difficult");
add(1, "Atmosphere composition", "Which layer contains most of the protective ozone?", ["Stratosphere", "Troposphere", "Mesosphere", "Thermosphere", "Exosphere"], "The ozone layer absorbs UV there.", "Analyzing", "Difficult");
add(1, "Minerals", "A mineral scratches calcite (3) but not fluorite (4). Its hardness is about:", ["3.5", "2", "4.5", "7", "10"], "It lies between 3 and 4.", "Analyzing", "Difficult");
add(1, "Rock cycle", "Limestone under heat and pressure becomes:", ["marble", "slate", "granite", "basalt", "sandstone"], "Marble is metamorphosed limestone.", "Analyzing", "Difficult");
add(1, "Earthquakes", "P-waves arrive before S-waves because they:", ["travel faster", "start a day earlier", "move only in air", "are surface waves", "are light waves"], "Both start together; P is faster.", "Analyzing", "Difficult");
add(1, "Volcanoes", "Magma that is rich in silica tends to:", ["be viscous and erupt explosively", "be very runny and gentle", "contain no gas ever", "freeze into limestone", "form only at rivers"], "Thick magma traps gas.", "Analyzing", "Difficult");
add(1, "Weather and climate", "Falling air pressure usually signals:", ["possible stormy weather", "certain drought", "no more wind", "permanent clear skies", "a lunar eclipse"], "Low pressure brings rising air and clouds.", "Analyzing", "Difficult");
add(1, "Solar system", "Earth's seasons are caused mainly by:", ["the tilt of its axis", "distance from the Moon", "daily rotation speed", "sunspots each month", "the asteroid belt"], "Tilt changes sunlight angle and day length.", "Analyzing", "Difficult");
add(1, "Energy resources", "In a hydroelectric dam, the main conversion starts from:", ["gravitational potential energy", "chemical energy", "nuclear energy", "sound energy", "solar cells"], "Stored water falls and turns turbines.", "Analyzing", "Difficult");
add(1, "Environmental science", "Excess fertilizer runoff can cause fish kills by:", ["algal blooms that deplete oxygen", "adding too much dissolved oxygen", "cooling water to ice", "removing all algae", "raising the seabed"], "This is eutrophication.", "Analyzing", "Difficult");
add(1, "Natural processes", "Where a river slows as it enters the sea, it often forms a:", ["delta", "canyon", "volcano", "fault", "glacier"], "Slower water deposits sediment.", "Analyzing", "Difficult");

/* General Information batch 2 */
add(2, "Pre-colonial Philippines", "The ancient Philippine writing system often linked to Tagalog is:", ["Baybayin", "Hieroglyphics", "Cuneiform", "Sanskrit", "Hangul"], "Baybayin was used before Spanish rule.");
add(2, "Spanish colonization", "Forced labor under Spain was called:", ["polo y servicio", "tributo", "encomienda", "galleon trade", "bandala"], "Tribute was a tax; bandala was forced sale of goods.");
add(2, "Propaganda Movement", "Rizal's pen name in La Solidaridad included:", ["Laong Laan", "Plaridel", "Taga-ilog", "Jomapa", "Kalipulako"], "Plaridel was del Pilar; Taga-ilog was Antonio Luna.");
add(2, "American occupation", "The 1934 law promising independence after a transition was the:", ["Tydings–McDuffie Act", "Jones Law", "Philippine Bill of 1902", "Payne–Aldrich Act", "Bell Trade Act"], "It created the Commonwealth.");
add(2, "Japanese occupation", "The president of the Japanese-sponsored Second Republic was:", ["Jose P. Laurel", "Manuel Quezon", "Sergio Osmeña", "Manuel Roxas", "Elpidio Quirino"], "Laurel served from 1943.");
add(2, "Martial Law", "The opposition senator assassinated in 1983 was:", ["Benigno Aquino Jr.", "Jose Diokno", "Jovito Salonga", "Lorenzo Tañada", "Gerardo Roxas"], "His death fueled the movement that led to EDSA.");
add(2, "Philippine presidents", "Who was the first president of the Commonwealth?", ["Manuel L. Quezon", "Ramon Magsaysay", "Carlos Garcia", "Diosdado Macapagal", "Emilio Aguinaldo"], "Quezon was the Commonwealth's first president.");
add(2, "Filipino heroes", "Who continued leading Ilocano revolt after Diego Silang's death?", ["Gabriela Silang", "Melchora Aquino", "Teresa Magbanua", "Josefa Llanes Escoda", "Trinidad Tecson"], "Gabriela took command in 1763.");
add(2, "National symbols", "The national language is:", ["Filipino", "Tagalog only", "English", "Spanish", "Cebuano"], "The 1987 Constitution names Filipino.");
add(2, "Philippine Constitution", "The Bill of Rights is found in Article:", ["III", "II", "VI", "VII", "XI"], "Article III lists protected rights.");
add(2, "Constitutional commissions", "Which body is the central personnel agency of government?", ["Civil Service Commission", "COMELEC", "COA", "Ombudsman", "DOLE"], "The CSC oversees the civil service.");
add(2, "Government agencies", "Which agency issues official weather forecasts?", ["PAGASA", "PHIVOLCS", "NAMRIA", "NDRRMC", "PSA"], "PHIVOLCS covers volcanoes and earthquakes.");
add(2, "Philippine laws", "RA 9003 mainly concerns:", ["ecological solid waste management", "clean air", "free tuition", "data privacy", "anti-bullying"], "It is the Ecological Solid Waste Management Act.");
add(2, "Political structure", "The smallest local government unit is the:", ["barangay", "municipality", "city", "province", "region"], "It is the basic political unit.");
add(2, "Citizenship and civic responsibilities", "Which is a civic duty?", ["Paying taxes", "Buying votes", "Avoiding all laws", "Spreading rumors", "Ignoring traffic rules"], "Taxes fund public services.");
add(2, "Mountains", "Taal Volcano is in the province of:", ["Batangas", "Laguna", "Albay", "Zambales", "Quezon"], "Taal sits within Taal Lake.");
add(2, "Rivers and lakes", "The largest lake in the Philippines is:", ["Laguna de Bay", "Lake Lanao", "Taal Lake", "Lake Mainit", "Lake Buhi"], "Lake Lanao is second.");
add(2, "Cities", "The Summer Capital of the Philippines is:", ["Baguio", "Tagaytay", "Davao", "Iloilo", "Puerto Princesa"], "Its highland climate is cool.");
add(2, "Natural resources", "Surigao and nearby Caraga are especially known for mining:", ["nickel", "diamonds", "uranium", "tin", "petroleum"], "Caraga hosts many nickel mines.");
add(2, "Philippine landmarks", "The Underground River is in:", ["Palawan", "Bohol", "Samar", "Cebu", "Siargao"], "It is near Puerto Princesa.");
add(2, "Contemporary Philippine Arts", "A large public painting done directly on a wall is a:", ["mural", "miniature", "lithograph", "mosaic sculpture", "sketch"], "Murals are part of the architecture.");
add(2, "Literature", "Florante at Laura was written by:", ["Francisco Balagtas", "José Rizal", "Amado V. Hernandez", "Severino Reyes", "Jose Corazon de Jesus"], "Balagtas wrote the awit.");
add(2, "Music", "Who composed the music of the national anthem?", ["Julian Felipe", "Jose Palma", "Nicanor Abelardo", "Lucio San Pedro", "Levi Celerio"], "Palma later supplied the lyrics.");
add(2, "Indigenous communities", "The T'boli are mainly found in:", ["South Cotabato", "Ilocos Norte", "Batanes", "Marinduque", "Catanduanes"], "Lake Sebu is a center of their culture.");
add(2, "World history", "The French Revolution began in:", ["1789", "1776", "1815", "1848", "1917"], "The Bastille was stormed in 1789.");
add(2, "World geography", "The largest ocean is the:", ["Pacific", "Atlantic", "Indian", "Arctic", "Southern"], "The Pacific is the biggest and deepest.");
add(2, "Mythology", "In Philippine myth, Bakunawa is known for trying to swallow the:", ["moon", "sea", "mountains", "rice", "stars"], "It explains eclipses.");
add(2, "Famous personalities", "Who led India's nonviolent independence movement?", ["Mahatma Gandhi", "Jawaharlal Nehru", "Nelson Mandela", "Ho Chi Minh", "Sun Yat-sen"], "Gandhi championed nonviolent resistance.");
add(2, "Basic economics", "A general rise in prices over time is:", ["inflation", "deflation", "recession", "devaluation", "surplus"], "Inflation lowers purchasing power.");
add(2, "Philippine economy", "The central monetary authority is the:", ["Bangko Sentral ng Pilipinas", "Landbank", "Department of Finance", "SEC", "PDIC"], "The BSP manages monetary policy.");
add(2, "Sociology", "The basic social institution is commonly said to be the:", ["family", "market", "court", "media", "army"], "It is the first agent of socialization.");
add(2, "Psychology", "In Maslow's hierarchy, the base level is:", ["physiological needs", "safety", "belonging", "esteem", "self-actualization"], "Food and water come first.");
add(2, "Philosophy", "The branch that studies right and wrong is:", ["ethics", "logic", "aesthetics", "metaphysics", "epistemology"], "Ethics deals with morality.");
add(2, "Philippine current events", "(As of December 26, 2026) The 2026 barangay and SK elections were scheduled by law for:", ["November 2, 2026", "December 1, 2025", "May 11, 2026", "June 30, 2026", "October 5, 2026"], "The law moved them from December 2025. Source: https://en.wikipedia.org/wiki/2026_Philippine_barangay_and_Sangguniang_Kabataan_elections (accessed December 26, 2026).", "Remembering", "Medium");
add(2, "Philippine current events", "(As of December 26, 2026) Headline inflation reported for November 2026 was:", ["7.4%", "7.8%", "5.5%", "2.4%", "8.2%"], "It eased from 7.8% in October (PSA). Source: https://www.philstar.com/business/2026/12/04/2574575/inflation-eases-74-november-2026 (accessed December 26, 2026).", "Remembering", "Medium");
add(2, "Philippine current events", "(As of December 26, 2026) After the October 2026 hike, the BSP policy rate stood at:", ["5.5%", "7.4%", "1.25%", "4.0%", "8.2%"], "The hike was 50 basis points. Source: https://www.philstar.com/business/2026/12/04/2574575/inflation-eases-74-november-2026 (accessed December 26, 2026).", "Remembering", "Medium");
add(2, "Government and public affairs", "(As of December 26, 2026) On what date did the Senate impeachment court convict VP Sara Duterte?", ["December 17, 2026", "May 11, 2026", "July 6, 2026", "November 16, 2026", "December 4, 2026"], "May 11 was the House vote. Source: https://www.sunstar.com.ph/manila/sara-duterte-the-verdict (accessed December 26, 2026).", "Remembering", "Medium");
add(2, "Government and public affairs", "(As of December 26, 2026) What was the vote tally in that verdict?", ["15–4–1", "14–6–0", "20–0–0", "16–4–0", "12–8–0"], "At least 14 votes were needed. Source: https://www.sunstar.com.ph/manila/sara-duterte-the-verdict (accessed December 26, 2026).", "Remembering", "Medium");
add(2, "Government and public affairs", "(As of December 26, 2026) Who was Senate President at the time of the verdict?", ["Sherwin Gatchalian", "Tito Sotto", "Chiz Escudero", "Juan Miguel Zubiri", "Alan Peter Cayetano"], "Escudero presided over the impeachment court. Source: https://www.sunstar.com.ph/manila/sara-duterte-the-verdict (accessed December 26, 2026).", "Remembering", "Medium");
add(2, "International developments", "(As of December 26, 2026) Which country chaired ASEAN in 2026?", ["Philippines", "Malaysia", "Singapore", "Thailand", "Vietnam"], "It hosted both summits. Source: https://en.wikipedia.org/wiki/2026_ASEAN_Summits (accessed December 26, 2026).", "Remembering", "Medium");
add(2, "International developments", "(As of December 26, 2026) The 48th ASEAN Summit in May 2026 was held in:", ["Cebu", "Davao", "Clark", "Baguio", "Iloilo"], "The 49th was in Metro Manila. Source: https://en.wikipedia.org/wiki/2026_ASEAN_Summits (accessed December 26, 2026).", "Remembering", "Medium");
add(2, "International developments", "(As of December 26, 2026) António Guterres's term as UN Secretary-General ends on:", ["December 31, 2026", "June 30, 2026", "December 31, 2027", "January 31, 2027", "October 24, 2026"], "His successor is to serve from January 2027. Source: https://sdg.iisd.org/news/update-on-selection-and-appointment-of-new-un-secretary-general-2/ (accessed December 26, 2026).", "Remembering", "Medium");
add(2, "Science and technological developments", "(As of December 26, 2026) The 2026 Nobel Prize in Physics honored work on:", ["high-energy neutrinos from space", "optogenetics", "mirror-image chemistry", "economic fluctuations", "gene editing"], "Francis Halzen was the laureate. Source: https://www.labonline.com.au/content/lab-business/news/2026-nobel-prize-winners-announced-122950352 (accessed December 26, 2026).", "Remembering", "Medium");
add(2, "Science and technological developments", "(As of December 26, 2026) Who shared the 2026 Nobel Prize in Chemistry?", ["Henri Kagan and Kenso Soai", "Karl Deisseroth and Georg Nagel", "Francis Halzen and Peter Hegemann", "Robert Hall and Michael Woodford", "Peter Hegemann and Georg Nagel"], "It was announced on October 7, 2026. Source: https://www.aljazeera.com/amp/news/2026/10/7/henri-kagan-kenso-soai-win-chemistry-nobel-for-mirror-image-breakthrough (accessed December 26, 2026).", "Remembering", "Medium");
add(2, "Science and technological developments", "(As of December 26, 2026) Who was among the 2026 Nobel laureates in Physiology or Medicine?", ["Karl Deisseroth", "Francis Halzen", "Henri Kagan", "Kenso Soai", "Michael Woodford"], "He shared it with Peter Hegemann and Georg Nagel. Source: https://nobelprize.org/prizes/medicine/2026/ (accessed December 26, 2026).", "Remembering", "Medium");
/* Added numerical subtopics: 2 variants each. First option is correct. */
const num=(v,u="",z="")=>[v,v+2,v-2,v+5,v+10].map(x=>u+ +x.toFixed(2)+z);
const M=[
["Fractions",k=>[`${1+k}/7 + 3/7 = ?`,[`${4+k}/7`,`${4+k}/14`,`${3+k}/7`,`${6+k}/7`,`${1+k}/7`],"Keep the denominator and add the numerators"]],
["Decimals",k=>[`${3.75+k} + 2.4 = ?`,num(6.15+k),"Align the decimal points, then add"]],
["Number properties",k=>[`What is the least common multiple of ${k?"8 and 14":"12 and 18"}?`,num(k?56:36),"Take the highest power of each prime factor"]],
["Radicals",k=>[`√${k?196:144} + √25 = ?`,num(k?19:17),"Take each square root, then add"]],
["Algebraic expressions",k=>{const c=6+3*k;return[`Simplify: 3(x + ${2+k}) + x`,[`4x + ${c}`,`4x + ${2+k}`,`3x + ${c}`,`4x + ${c+2}`,`5x + ${c}`],`Distribute to 3x + ${c}, then add x`]}],
["Basic calculus",k=>[`Differentiate f(x) = ${3+k}x².`,[`${6+2*k}x`,`${3+k}x`,`${6+2*k}x²`,`${6+2*k}`,`${3+k}x³`],"Power rule: d(ax²)/dx = 2ax"]],
["Ratios",k=>[`Simplify the ratio ${k?"45:60":"24:36"}.`,k?["3:4","4:3","9:15","4:5","5:6"]:["2:3","3:2","4:5","3:4","5:6"],"Divide both terms by their greatest common factor"]],
["Proportions",k=>[`Find x: 3/4 = x/${20+8*k}`,num(15+6*k),`x = 3 × ${20+8*k} ÷ 4`]],
["Multi-step ratio",k=>[`Boys and girls are in the ratio 3:5. There are ${40+8*k} students. How many are girls?`,num(25+5*k),`One part = ${40+8*k} ÷ 8; girls are 5 parts`]],
["Mode",k=>[`Find the mode: 4, ${9+k}, 6, ${9+k}, 2`,num(9+k),"The mode appears most often"]],
["Range",k=>[`Find the range: 8, 14, ${25+3*k}, 17, 22`,num(17+3*k),`Highest ${25+3*k} minus lowest 8`]],
["Probability",k=>{const r=2+3*k,t=r+3;return[`A bag has ${r} red and 3 blue balls. Probability of drawing red?`,[`${r}/${t}`,`3/${t}`,`${r}/3`,`1/${t}`,`${t}/${r}`],"Red balls ÷ all balls"]}],
["Data interpretation",k=>[`Sales: Monday ${20+k}, Tuesday 35, Wednesday 25. How many more were sold Tuesday than Monday?`,num(15-k),`35 − ${20+k}`]],
["Statistical reasoning",k=>k?["If 5 is added to every value in a data set, the standard deviation:",["stays the same","increases by 5","increases by 25","doubles","becomes 5"],"Spread does not change when all values shift"]:["For 2, 3, 3, 4, 90, which best describes a typical value?",["Median","Mean","Range","Maximum","Sum"],"The median resists the outlier 90"]],
["Area",k=>[`Area of a triangle with base ${10+2*k} cm and height 7 cm (cm²)?`,num(35+7*k),"A = ½bh"]],
["Volume",k=>[`Volume of a 4 × 5 × ${6+k} cm box (cm³)?`,num(120+20*k),"V = lwh"]],
["Surface area",k=>[`Surface area of a cube with edge ${3+k} cm (cm²)?`,num(6*(3+k)**2),"SA = 6s²"]],
["Geometric properties",k=>[`Two angles of a triangle are 50° and ${60+10*k}°. The third is:`,num(70-10*k,"","°"),"Angles of a triangle total 180°"]],
["Profit and loss",k=>[`An item bought for ₱200 is sold for ₱${250+30*k}. Profit percent?`,num(25+15*k,"","%"),"Profit ÷ cost × 100"]],
["Discounts",k=>[`Price of a ₱${600+200*k} item after a 15% discount?`,num(510+170*k,"₱"),"Multiply the price by 0.85"]],
["Compound interest",k=>{const P=10000*(1+k);return[`₱${P} earns 10% compounded yearly. Amount after 2 years?`,[1.21,1.2,1.1,.21,1.3].map(x=>"₱"+Math.round(P*x)),"A = P(1.10)²"]}],
["Markup",k=>[`Cost ₱400, selling price ₱${500+20*k}. Markup percent based on cost?`,num(25+5*k,"","%"),"(Price − cost) ÷ cost × 100"]],
["Selling price",k=>[`An item costs ₱${800+100*k}. What price gives a 30% profit on cost?`,num(1040+130*k,"₱"),"Multiply cost by 1.30"]],
["Capacity conversion",k=>[`Convert ${3.5+k} L to mL.`,[1000,100,10,10000,1].map(x=>(3.5+k)*x+" mL"),"1 L = 1000 mL"]],
["Unit conversion",k=>[`Convert ${2.4+k} kg to grams.`,[1000,100,10,10000,1].map(x=>+((2.4+k)*x).toFixed(1)+" g"),"1 kg = 1000 g"]],
["Time conversion",k=>[`How many minutes are in 2 h ${45+k} min?`,num(165+k),"2 × 60, plus the extra minutes"]],
["Multi-step measurement",k=>[`A tank with ${k?3.6:2.4} kL drains at 300 L per hour. Hours to empty?`,num(8+4*k),"Change kL to L, then divide by 300"]],
["Relative speed",k=>[`Two cyclists ride in opposite directions at 12 and 18 km/h. Distance apart after ${2+k} hours (km)?`,num(30*(2+k)),"Add the speeds, then multiply by time"]],
["Average speed",k=>[`A car covers 120 km at ${k?30:60} km/h and another 120 km at ${k?60:40} km/h. Average speed (km/h)?`,num(k?40:48),"Total distance ÷ total time, not the average of the speeds"]],
["Speed word problems",k=>[`A ${150+50*k} m train moving at 25 m/s passes a post in how many seconds?`,num(6+2*k),"Time = train length ÷ speed"]]];
M.forEach(([t,f])=>{for(let k=0;k<2;k++){const[q,o,how]=f(k);add(3,t,q,o,`Method: ${how}. Final answer: ${o[0]}.`,"Applying","Medium")}});

/* Added abstract types: 10 × 5 variants */
const Lt=i=>String.fromCharCode(65+i),T=(t,q,o,e,x)=>add(4,t,q,o,e,"Analyzing","Medium",x);
for(let k=0;k<5;k++){
T("Letter skipping",`What comes next? ${[0,1,3,6].map(n=>Lt(k+n)).join(" ")} ___`,[10,9,11,8,12].map(n=>Lt(k+n)),"The jumps are +1, +2, +3, so the next jump is +4.");
const r=6-k;T("Reverse skipping",`What comes next? ${[24,21,17,12].map(n=>Lt(n-k)).join(" ")} ___`,[r,r+1,r-1,r+2,r+3].map(Lt),"The jumps are −3, −4, −5, so the next is −6.");
const p=(a,b)=>`${a+k}, ${b+k}`;T("Alternating operations",`Give the next two: ${[14,16,11,13,8].map(n=>n+k).join(", ")}, __, __`,[p(10,5),p(11,6),p(10,3),p(9,12),p(12,7)],"The steps alternate +2 and −5.");
const c=(l,n)=>Lt(l)+n,v=(2+k)*16;T("Alphanumeric patterns",`What comes next? ${[0,1,2,3].map(i=>c(k+2*i,(2+k)*2**i)).join(" ")} ___`,[c(k+8,v),c(k+7,v),c(k+8,v-2),c(k+9,v),c(k+8,v/2+2)],"Letters move forward 2 and numbers double.");
const w=(l,n)=>Lt(l).repeat(n);T("Nested patterns",`What comes next? ${[2,1,3,2,4,3].map((n,i)=>w(k+i,n)).join(", ")}, ___`,[w(k+6,5),w(k+6,4),w(k+6,3),w(k+7,5),w(k+7,4)],"The letter advances by one. Counts run 2,1,3,2,4,3, then 5.");
const die=n=>S([[],[4],[0,8],[0,4,8],[0,2,6,8],[0,2,4,6,8],[0,2,3,5,6,8]][n].map(i=>`<circle cx="${20+20*(i%3)}" cy="${20+20*(i/3|0)}" r="6"/>`).join("")),n=k+1;
T("Dice patterns","On a standard die, opposite faces total 7. Which face is opposite this one?",[7-n,...[1,2,3,4,5,6].filter(x=>x!=n&&x!=7-n).slice(0,3),n].map(die),`7 − ${n} = ${7-n}. The other faces are either this face or next to it.`,{v:1,fig:die(n)});
const at=i=>{i=(i+16)%8;return[[14,14],[40,14],[66,14],[66,40],[66,66],[40,66],[14,66],[14,40]][i]},two=(d,s)=>{const[a,b]=at(d),[x,y]=at(s);return S(poly(4,0,x,y,14)+`<circle cx="${a}" cy="${b}" r="6"/>`)},d=k+4,s=k;
T("Multiple-object movement","Which figure comes next?",[two(d,s),two(d+1,s),two(d,s+1),two(s,d),two(d-1,s-1)],"The dot moves one place clockwise and the square one place counterclockwise each step.",{v:1,fig:series([0,1,2,3].map(t=>two(k+t,k+4-t)))});
const sh=[0,3,4,5,6],A1=sh[k],B=sh[(k+1)%5],C=sh[(k+2)%5],g=(n,f)=>S(poly(n,f));
T("2×2 matrix","Which figure completes the 2×2 grid?",[g(B,1),g(B,0),g(A1,1),g(A1,0),g(C,1)],"Left to right, the same shape changes from white to black.",{v:1,fig:`<div style="display:grid;grid-template-columns:80px 80px;gap:4px">${g(A1,0)}${g(A1,1)}${g(B,0)}${S('<text x="40" y="52" text-anchor="middle" font-size="34">?</text>')}</div>`});
const od=[[3,0],[5,1],[3,1],[5,0],[7,0]][k];
T("Shape classification","Which figure does NOT belong?",[od,[4,k%2],[6,0],[4,1-k%2],[6,1]].map(([n,f])=>g(n,f)),`The others have an even number of sides. This one has ${od[0]}. Color does not matter.`,{v:1});
const flag=t=>S(`<g transform="${t}"><path d="M28 14H58V26H40V36H52V46H40V68H28Z"/></g>`),rot=a=>`rotate(${a} 40 40)`;
T("Mirror images","Which is the left-to-right mirror image of this figure?",[flag(`translate(80 0) scale(-1 1) ${rot(45*k)}`),...[0,90,180,270].map(a=>flag(rot(45*k+a)))],"Only the correct choice is flipped. The others are the original or rotations of it.",{v:1,fig:flag(rot(45*k))});
}
/* Engine */
const $=id=>document.getElementById(id),KEY="pupcet2";
let A=null,H=[],timer;
try{const d=JSON.parse(localStorage.getItem(KEY));if(d){A=d.A;H=d.H||[]}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify({A,H}))}catch(e){}};
const mix=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
function pick(list,n){const g={};mix(list).forEach(q=>(g[q.t]=g[q.t]||[]).push(q));const b=mix(Object.values(g)),out=[];while(out.length<n&&b.some(x=>x.length))b.forEach(x=>{if(x.length&&out.length<n)out.push(x.pop())});return out}
const get=id=>Q[+id.slice(1)-1];
function home(){clearInterval(timer);const topics=[...new Set(Q.map(q=>q.s+"|"+q.t))];
$("app").innerHTML=`<div class="card"><h2>Reviewer: ${Q.length} questions</h2><p>Choose a mode and coverage, then start. Exam mode hides answers until you submit. Practice mode explains each answer at once. You get one minute per question.</p>
${SEC.map((n,i)=>`<div class="card"><b>${n}</b><br>${Q.filter(q=>q.s==i).length} questions<br><small>${topics.filter(t=>t[0]==i).map(t=>`${t.slice(2)} (${Q.filter(q=>q.s+"|"+q.t==t).length})`).join(", ")}</small></div>`).join("")}
<input id="find" placeholder="Search topic or subtopic" style="font:inherit;padding:8px;width:100%"><br>
<select id="cov"><option value="all">All five sections</option>${SEC.map((n,i)=>`<option value="s${i}">${n}</option>`).join("")}${topics.map(t=>`<option value="t${t}">${SEC[t[0]]}: ${t.slice(2)}</option>`).join("")}</select>
<select id="len"><option value="10">10 per section</option><option value="20">20 per section</option><option value="999">All available</option></select>
<select id="mode"><option value="0">Realistic exam mode</option><option value="1">Practice and learning mode</option></select><br>
<button class="p" id="go">Start examination</button>${A&&!A.done?'<button id="res">Resume unfinished exam</button>':""}<button id="wipe">Reset saved progress</button></div>
${H.length?`<div class="card"><h3>Past scores</h3>${H.join("<br>")}</div>`:""}`;
$("find").oninput=e=>[...$("cov").options].forEach(o=>o.hidden=!o.text.toLowerCase().includes(e.target.value.toLowerCase()));
$("find").onchange=e=>{const o=[...$("cov").options].find(o=>!o.hidden);if(o)$("cov").value=o.value};
$("go").onclick=()=>{const c=$("cov").value,n=+$("len").value;
const list=c=="all"?SEC.flatMap((_,i)=>pick(Q.filter(q=>q.s==i),n)):c[0]=="s"?pick(Q.filter(q=>q.s==c[1]),n):pick(Q.filter(q=>"t"+q.s+"|"+q.t==c),n);
A={ids:list.map(q=>q.id),ord:list.map(()=>mix([0,1,2,3,4])),ans:{},mark:{},i:0,m:+$("mode").value,left:list.length*60,used:0,done:0};save();run()};
if($("res"))$("res").onclick=run;
$("wipe").onclick=e=>{if(e.target.dataset.y){A=null;H=[];save();home()}else{e.target.dataset.y=1;e.target.textContent="Press again to erase"}}}
function run(){clearInterval(timer);timer=setInterval(()=>{A.left--;A.used++;save();if(A.left<=0)finish();else $("clock").textContent=clock(A.left)},1000);show()}
const clock=s=>`${s/60|0}:${String(s%60).padStart(2,"0")}`;
function show(){const i=A.i,q=get(A.ids[i]),a=A.ans[i],rev=A.m&&a!=null;
$("app").innerHTML=`<div class="card"><b>Question ${i+1} of ${A.ids.length}</b> | Time left <b id="clock">${clock(A.left)}</b><progress value="${Object.keys(A.ans).length}" max="${A.ids.length}" style="width:100%"></progress>
<small>${SEC[q.s]}: ${q.t}</small><p>${q.q}</p>${q.fig||""}<div class="${q.v?'vis':''}">${A.ord[i].map((o,n)=>`<button class="opt ${a===o?'sel':''} ${rev?(o==0?'ok':a===o?'no':''):''}" data-o="${o}" ${rev?'disabled':''}>${"ABCDE"[n]}. ${q.v?"<br>":""}${q.o[o]}</button>`).join("")}</div>
${rev?`<p><b>${a==0?"Correct":"Incorrect"}.</b> Answer: ${"ABCDE"[A.ord[i].indexOf(0)]}. ${q.e}<br><small>${q.bt}, ${q.p}</small></p>`:""}
<button id="pv">Previous</button><button id="nx">Next</button><button id="mk">${A.mark[i]?"Unmark":"Mark for review"}</button><button id="cl">Clear answer</button><button class="p" id="sub">Submit examination</button><button id="hm">Save and exit</button>
<div class="pal row">${A.ids.map((_,n)=>`<button data-n="${n}" class="${A.ans[n]!=null?'done':''} ${A.mark[n]?'mark':''} ${n==i?'cur':''}">${n+1}</button>`).join("")}</div></div>`;
const go=n=>{A.i=Math.max(0,Math.min(n,A.ids.length-1));save();show()};
document.querySelectorAll("[data-o]").forEach(b=>b.onclick=()=>{A.ans[i]=+b.dataset.o;save();show()});
document.querySelectorAll("[data-n]").forEach(b=>b.onclick=()=>go(+b.dataset.n));
$("pv").onclick=()=>go(i-1);$("nx").onclick=()=>go(i+1);$("hm").onclick=home;
$("mk").onclick=()=>{A.mark[i]=!A.mark[i];go(i)};$("cl").onclick=()=>{delete A.ans[i];go(i)};
$("sub").onclick=e=>{if(e.target.dataset.y)finish();else{e.target.dataset.y=1;e.target.textContent=`Press again (${A.ids.length-Object.keys(A.ans).length} unanswered)`}}}
function finish(){clearInterval(timer);A.done=1;const c=A.ids.filter((_,i)=>A.ans[i]===0).length;H.unshift(`${new Date().toLocaleString()}: ${c}/${A.ids.length}`);H=H.slice(0,10);save();results()}
function results(){const n=A.ids.length,c=A.ids.filter((_,i)=>A.ans[i]===0).length,u=n-Object.keys(A.ans).length;
const group=key=>{const g={};A.ids.forEach((id,i)=>{const k=key(get(id));g[k]=g[k]||[0,0];g[k][1]++;if(A.ans[i]===0)g[k][0]++});return Object.entries(g).sort((x,y)=>y[1][0]/y[1][1]-x[1][0]/x[1][1])};
const bar=g=>g.map(([k,[r,t]])=>`${k}: ${r}/${t}<meter value="${r}" max="${t}"></meter>`).join("<br>"),sec=group(q=>SEC[q.s]),sub=group(q=>q.t),weak=sub.filter(x=>x[1][0]<x[1][1]).map(x=>x[0]);
$("app").innerHTML=`<div class="card"><h2>Score: ${c}/${n} (${Math.round(c/n*100)}%)</h2><p>Correct ${c}, incorrect ${n-c-u}, unanswered ${u}. Time used ${clock(A.used)}.</p>
${sec.length>1?`<p>Strongest: ${sec[0][0]}. Weakest: ${sec.at(-1)[0]}.</p>`:""}<h3>Sections</h3>${bar(sec)}<h3>Subtopics</h3>${bar(sub)}<p><b>Review these:</b> ${weak.join(", ")||"none"}</p>
<button id="all">Review all</button><button id="bad">Review incorrect only</button><button class="p" id="hm">New attempt</button></div><div id="rv"></div>`;
const review=bad=>$("rv").innerHTML=A.ids.map((id,i)=>{const q=get(id),a=A.ans[i],o=A.ord[i],L=x=>"ABCDE"[o.indexOf(x)];if(bad&&(a===0||a==null))return"";
return`<div class="card ${a===0?'ok':a==null?'':'no'}"><b>${i+1}. ${q.q}</b><br><small>${SEC[q.s]}: ${q.t} | ${q.bt}, ${q.p}</small>${q.fig||""}<div class="row">${o.map((x,j)=>`<div>${"ABCDE"[j]}. ${q.o[x]}</div>`).join("")}</div>
Your answer: ${a==null?"none":L(a)}. Correct answer: ${L(0)}. ${a===0?"Correct":a==null?"Unanswered":"Incorrect"}.<p>${q.e}</p>${a>0?`<p>Choice ${L(a)} does not satisfy the rule or fact above.</p>`:""}</div>`}).join("")||"No incorrect answers.";
$("all").onclick=()=>review(0);$("bad").onclick=()=>review(1);$("hm").onclick=home}
home();

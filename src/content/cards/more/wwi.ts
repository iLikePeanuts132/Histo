import type { Bi } from '../../localize';

export const wwiMore: Bi[] = [
  {
    en: {
      id: 'wwi-blank-cheque', type: 'story', era: 'wwi', y: 1914.51,
      kicker: 'Berlin · Vienna',
      headline: 'Germany hands Austria-Hungary a blank cheque',
      lines: [
        'A week after Sarajevo, Vienna asked Berlin a simple question: if we punish Serbia and Russia steps in, are you with us?',
        'Kaiser Wilhelm II said yes, whatever happens. That promise turned a Balkan crisis into a European one.',
      ],
      date: '5–6 July 1914',
      where: { name: 'Potsdam', at: [13.06, 52.4] },
      source: 'Wikipedia: July Crisis',
      more: [{
        label: 'Why it mattered',
        paras: [
          'With German backing guaranteed, Austria-Hungary could make demands Serbia was never meant to accept.',
          'Germany gambled that Russia would back down, or that a war fought quickly would be won. Neither came true.',
        ],
      }],
    },
    pl: {
      kicker: 'Berlin · Wiedeń',
      headline: 'Niemcy dają Austro-Węgrom czek in blanco',
      lines: [
        'Tydzień po Sarajewie Wiedeń zadał Berlinowi proste pytanie: jeśli ukarzemy Serbię, a Rosja się wtrąci, jesteście z nami?',
        'Cesarz Wilhelm II odpowiedział: tak, bez względu na wszystko. Ta obietnica zamieniła kryzys bałkański w europejski.',
      ],
      date: '5–6 lipca 1914',
      where: { name: 'Poczdam' },
      more: [{
        label: 'Dlaczego to ważne',
        paras: [
          'Mając gwarancję Niemiec, Austro-Węgry mogły postawić Serbii żądania, których nie dało się przyjąć.',
          'Niemcy liczyły, że Rosja się wycofa albo że szybką wojnę da się wygrać. Nie sprawdziło się ani jedno, ani drugie.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'wwi-july-crisis', type: 'chain', era: 'wwi', y: 1914.55,
      kicker: 'The July Crisis',
      headline: 'Twelve days from an ultimatum to a world war',
      where: { name: 'Belgrade', at: [20.46, 44.82] },
      source: 'Wikipedia: July Crisis',
      links: [
        { date: '23 Jul 1914', text: 'Austria-Hungary gives Serbia 48 hours to accept a list of humiliating demands.' },
        { date: '28 Jul 1914', text: 'Serbia accepted most demands on 25 July. Three days later Austria-Hungary declares war.' },
        { date: '30 Jul 1914', text: 'Russia, Serbia’s protector, orders full mobilisation.' },
        { date: '1 Aug 1914', text: 'Germany declares war on Russia, then on Russia’s ally France two days later.' },
        { date: '4 Aug 1914', text: 'Germany invades neutral Belgium on the way to France. Britain declares war.' },
      ],
    },
    pl: {
      kicker: 'Kryzys lipcowy',
      headline: 'Dwanaście dni od ultimatum do wojny światowej',
      where: { name: 'Belgrad' },
      links: [
        { date: '23 lip 1914', text: 'Austro-Węgry dają Serbii 48 godzin na przyjęcie listy upokarzających żądań.' },
        { date: '28 lip 1914', text: '25 lipca Serbia przyjęła większość żądań. Trzy dni później Austro-Węgry wypowiadają jej wojnę.' },
        { date: '30 lip 1914', text: 'Rosja, opiekunka Serbii, ogłasza powszechną mobilizację.' },
        { date: '1 sie 1914', text: 'Niemcy wypowiadają wojnę Rosji, a dwa dni później jej sojuszniczce, Francji.' },
        { date: '4 sie 1914', text: 'W drodze do Francji Niemcy wkraczają do neutralnej Belgii. Wielka Brytania wypowiada wojnę.' },
      ],
    },
  },
  {
    en: {
      id: 'wwi-legions', type: 'story', era: 'wwi', y: 1914.6,
      kicker: 'Kraków · Oleandry',
      headline: 'A company of riflemen marches out of Kraków to fight for Poland',
      lines: [
        'Poland had not existed for 119 years. Józef Piłsudski bet that a war between its three occupiers was the chance to change that.',
        'On 6 August 1914 his First Cadre Company crossed from Austrian Galicia into Russian Poland. It was the seed of the Polish Legions.',
      ],
      date: '6 August 1914',
      where: { name: 'Kraków', at: [19.94, 50.06] },
      source: 'Wikipedia: First Cadre Company; Polish Legions in World War I',
      more: [{
        label: 'The plan',
        paras: [
          'Piłsudski fought alongside Austria-Hungary against Russia, but always with an independent Poland in mind.',
          'In 1917 he refused to have his men swear loyalty to the German emperor. He was arrested and held in Magdeburg until the war ended.',
        ],
        facts: [{ k: 'Set out', v: '6 Aug 1914' }, { k: 'From', v: 'Oleandry' }, { k: 'Interned', v: '1917–1918' }],
      }],
    },
    pl: {
      kicker: 'Kraków · Oleandry',
      headline: 'Z jednej kompanii strzelców rodzą się Legiony',
      lines: [
        'Polski nie było od 119 lat. Józef Piłsudski postawił na to, że wojna między trzema zaborcami jest szansą, żeby to zmienić.',
        '6 sierpnia 1914 roku jego Pierwsza Kompania Kadrowa przekroczyła granicę z austriackiej Galicji do zaboru rosyjskiego. Z niej wyrosły Legiony Polskie.',
      ],
      date: '6 sierpnia 1914',
      where: { name: 'Kraków' },
      more: [{
        label: 'Plan',
        paras: [
          'Piłsudski walczył u boku Austro-Węgier przeciw Rosji, ale cały czas z myślą o niepodległej Polsce.',
          'W 1917 roku zakazał legionistom przysięgać wierność niemieckiemu cesarzowi. Został aresztowany i do końca wojny siedział w Magdeburgu.',
        ],
        facts: [{ k: 'Wymarsz', v: '6 sie 1914' }, { k: 'Skąd', v: 'Oleandry' }, { k: 'Internowanie', v: '1917–1918' }],
      }],
    },
  },
  {
    en: {
      id: 'wwi-tannenberg', type: 'story', era: 'wwi', y: 1914.65,
      kicker: 'East Prussia',
      headline: 'Germany crushes a Russian army at Tannenberg',
      lines: [
        'Russia invaded East Prussia faster than Germany expected. Its two armies then lost track of each other.',
        'Germany encircled one of them in five days and took around 90,000 prisoners. Its commander, General Samsonov, shot himself.',
      ],
      date: '26–30 August 1914',
      where: { name: 'Olsztynek, Poland', at: [20.28, 53.59] },
      source: 'Wikipedia: Battle of Tannenberg',
      more: [{
        label: 'A name chosen on purpose',
        paras: [
          'The battle was fought near Olsztynek, in what is now northern Poland. Germany named it after nearby Tannenberg to “avenge” the Teutonic Knights’ defeat at Grunwald in 1410.',
          'Russian radio orders had gone out uncoded, so the Germans could read them.',
        ],
        facts: [{ k: 'Prisoners', v: '≈90,000' }, { k: 'Days', v: '5' }, { k: 'Grunwald', v: '1410' }],
      }],
    },
    pl: {
      kicker: 'Prusy Wschodnie',
      headline: 'Niemcy rozbijają rosyjską armię pod Tannenbergiem',
      lines: [
        'Rosja weszła do Prus Wschodnich szybciej, niż Niemcy się spodziewali. Potem jej dwie armie straciły ze sobą kontakt.',
        'Niemcy okrążyli jedną z nich w pięć dni i wzięli około 90 tysięcy jeńców. Jej dowódca, generał Samsonow, odebrał sobie życie.',
      ],
      date: '26–30 sierpnia 1914',
      where: { name: 'Olsztynek' },
      more: [{
        label: 'Nazwa nieprzypadkowa',
        paras: [
          'Bitwa toczyła się koło Olsztynka, na terenie dzisiejszej Polski. Niemcy nazwali ją od pobliskiego Stębarka (Tannenberg), żeby „pomścić” klęskę Krzyżaków pod Grunwaldem w 1410 roku.',
          'Rosjanie nadawali rozkazy przez radio bez szyfrowania, więc Niemcy po prostu je czytali.',
        ],
        facts: [{ k: 'Jeńcy', v: '≈90 tys.' }, { k: 'Dni', v: '5' }, { k: 'Grunwald', v: '1410' }],
      }],
    },
  },
  {
    en: {
      id: 'wwi-marne-taxis', type: 'really', era: 'wwi', y: 1914.68,
      kicker: 'Paris · The Marne',
      claim: 'Paris sent soldiers to the front in taxis.',
      verdict: 'True',
      date: '6–7 September 1914',
      where: { name: 'Paris', at: [2.35, 48.86] },
      explain: [
        'With the Germans close to Paris, the army requisitioned about 600 taxis and drove a few thousand reinforcements to the Marne overnight.',
        'Most troops still went by train, so the taxis didn’t win the battle. But they became France’s favourite symbol of a city that refused to fall.',
      ],
      source: 'Wikipedia: First Battle of the Marne; Renault Taxi de la Marne',
    },
    pl: {
      kicker: 'Paryż · Marna',
      claim: 'Paryż wysłał żołnierzy na front taksówkami.',
      verdict: 'Prawda',
      date: '6–7 września 1914',
      where: { name: 'Paryż' },
      explain: [
        'Gdy Niemcy byli już blisko Paryża, wojsko zarekwirowało około 600 taksówek i w jedną noc przewiozło nad Marnę kilka tysięcy żołnierzy.',
        'Większość wojsk i tak jechała pociągami, więc to nie taksówki wygrały bitwę. Ale stały się ulubionym francuskim symbolem miasta, które nie dało się zdobyć.',
      ],
    },
  },
  {
    en: {
      id: 'wwi-gas-quiz', type: 'quiz', era: 'wwi', y: 1915.3,
      kicker: 'Quick quiz · Gas',
      question: 'Where did Germany launch the first large, deadly chlorine gas attack?',
      options: ['Verdun', 'Ypres', 'The Somme', 'Gallipoli'],
      answer: 1,
      explain: 'Ypres, in Belgium, on 22 April 1915. A green-yellow cloud drifted over French and Algerian troops, who had no masks. Three months earlier Germany had tried tear-gas shells near Bolimów in Poland, but in the winter cold the gas barely worked.',
      where: { name: 'Ypres', at: [2.88, 50.85] },
      source: 'Wikipedia: Second Battle of Ypres; Battle of Bolimów; Chemical weapons in World War I',
    },
    pl: {
      kicker: 'Szybki quiz · Gaz',
      question: 'Gdzie Niemcy przeprowadzili pierwszy wielki, zabójczy atak chlorem?',
      options: ['Verdun', 'Ypres', 'Somma', 'Gallipoli'],
      explain: 'Pod Ypres w Belgii, 22 kwietnia 1915 roku. Zielonożółta chmura spłynęła na francuskich i algierskich żołnierzy, którzy nie mieli masek. Trzy miesiące wcześniej Niemcy próbowali pocisków z gazem łzawiącym pod Bolimowem, ale w zimowym mrozie gaz prawie nie działał.',
      where: { name: 'Ypres' },
    },
  },
  {
    en: {
      id: 'wwi-gallipoli', type: 'story', era: 'wwi', y: 1915.31,
      kicker: 'Dardanelles · Ottoman Empire',
      headline: 'The landings at Gallipoli turn into an eight-month trap',
      lines: [
        'The Allies wanted to knock the Ottoman Empire out of the war and open a sea route to Russia. They landed on the Gallipoli peninsula on 25 April 1915.',
        'They got inland but never broke through. The last Allied troops left in January 1916.',
      ],
      date: 'April 1915 – January 1916',
      where: { name: 'Gallipoli', at: [26.4, 40.2] },
      source: 'Wikipedia: Gallipoli campaign; Anzac Day; Mustafa Kemal Atatürk',
      more: [{
        label: 'What it left behind',
        paras: [
          'Australia and New Zealand still mark 25 April as Anzac Day, a founding moment for both countries.',
          'On the other side, a young Ottoman officer made his name holding the heights: Mustafa Kemal, later Atatürk, founder of modern Turkey.',
        ],
        facts: [{ k: 'Landings', v: '25 Apr 1915' }, { k: 'Evacuated', v: 'Jan 1916' }, { k: 'Republic of Turkey', v: '1923' }],
      }],
    },
    pl: {
      kicker: 'Dardanele · Imperium Osmańskie',
      headline: 'Desant na Gallipoli zamienia się w ośmiomiesięczną pułapkę',
      lines: [
        'Alianci chcieli wyeliminować Turcję z wojny i otworzyć drogę morską do Rosji. 25 kwietnia 1915 roku wylądowali na półwyspie Gallipoli.',
        'Ruszyli w głąb lądu, ale nie przełamali obrony. Ostatnie oddziały aliantów wycofały się w styczniu 1916 roku.',
      ],
      date: 'kwiecień 1915 – styczeń 1916',
      where: { name: 'Gallipoli' },
      more: [{
        label: 'Co po nim zostało',
        paras: [
          'Australia i Nowa Zelandia do dziś obchodzą 25 kwietnia jako Anzac Day, jeden z momentów założycielskich obu krajów.',
          'Po drugiej stronie wzgórz sławę zdobył młody oficer osmański, Mustafa Kemal, później zwany Atatürkiem, twórca nowoczesnej Turcji.',
        ],
        facts: [{ k: 'Desant', v: '25 kwi 1915' }, { k: 'Ewakuacja', v: 'sty 1916' }, { k: 'Republika Turcji', v: '1923' }],
      }],
    },
  },
  {
    en: {
      id: 'wwi-armenian-genocide', type: 'story', era: 'wwi', y: 1915.32, sober: true,
      kicker: 'Ottoman Empire',
      headline: 'The Armenian genocide',
      lines: [
        'On 24 April 1915, Ottoman authorities arrested hundreds of Armenian community leaders in Constantinople. Most were later killed.',
        'Over the following months, Armenians across Anatolia were deported on death marches into the Syrian desert, massacred, or left to starve.',
      ],
      date: 'From 24 April 1915',
      where: { name: 'Anatolia', at: [38.0, 39.0] },
      source: 'Wikipedia: Armenian genocide; Casualties of the Armenian genocide',
      more: [{
        label: 'What we know',
        paras: [
          'Estimates of the dead range from about 600,000 to 1.5 million people.',
          'The word “genocide” was coined in 1944 by Raphael Lemkin, a Polish-Jewish lawyer, who cited the fate of the Armenians among his examples. Turkey still rejects the term for these events.',
        ],
      }],
    },
    pl: {
      kicker: 'Imperium Osmańskie',
      headline: 'Ludobójstwo Ormian',
      lines: [
        '24 kwietnia 1915 roku władze osmańskie aresztowały w Konstantynopolu setki przywódców społeczności ormiańskiej. Większość z nich zamordowano.',
        'W kolejnych miesiącach Ormian z całej Anatolii wypędzano w marszach śmierci na pustynię syryjską, mordowano albo zostawiano na śmierć głodową.',
      ],
      date: 'od 24 kwietnia 1915',
      where: { name: 'Anatolia' },
      more: [{
        label: 'Co wiemy',
        paras: [
          'Szacunki liczby ofiar wahają się od około 600 tysięcy do 1,5 miliona ludzi.',
          'Słowo „ludobójstwo” ukuł w 1944 roku Rafał Lemkin, polsko-żydowski prawnik, który wśród przykładów wymieniał los Ormian. Turcja do dziś odrzuca to określenie.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'wwi-lusitania', type: 'story', era: 'wwi', y: 1915.35,
      kicker: 'Off the coast of Ireland',
      headline: 'A U-boat sinks the Lusitania',
      lines: [
        'A German submarine torpedoed the British liner off Ireland. She sank in about 18 minutes.',
        '1,198 people died, 128 of them American. The US was outraged, but stayed out of the war for almost two more years.',
      ],
      date: '7 May 1915',
      where: { name: 'Off Kinsale, Ireland', at: [-8.55, 51.42] },
      source: 'Wikipedia: Sinking of the RMS Lusitania',
      more: [{
        label: 'The argument that followed',
        paras: [
          'Germany said the ship carried munitions, and it did carry rifle ammunition and shell casings. Britain called the sinking murder of civilians.',
          'After more sinkings, Germany promised in 1916 to stop attacking passenger ships without warning. Breaking that promise in 1917 helped bring America in.',
        ],
        facts: [{ k: 'Dead', v: '1,198' }, { k: 'Americans', v: '128' }, { k: 'Sank in', v: '≈18 min' }],
      }],
    },
    pl: {
      kicker: 'U wybrzeży Irlandii',
      headline: 'Niemiecki U-Boot zatapia Lusitanię',
      lines: [
        'Niemiecki okręt podwodny storpedował brytyjski liniowiec u wybrzeży Irlandii. Statek poszedł na dno w około 18 minut.',
        'Zginęło 1198 osób, w tym 128 Amerykanów. Ameryka była wściekła, ale trzymała się z dala od wojny jeszcze prawie dwa lata.',
      ],
      date: '7 maja 1915',
      where: { name: 'U wybrzeży Kinsale, Irlandia' },
      more: [{
        label: 'Spór, który wybuchł',
        paras: [
          'Niemcy twierdzili, że statek wiózł amunicję, i rzeczywiście miał na pokładzie naboje karabinowe i łuski pocisków. Brytyjczycy mówili o mordzie na cywilach.',
          'Po kolejnych zatopieniach Niemcy obiecały w 1916 roku, że nie będą atakować statków pasażerskich bez ostrzeżenia. Złamanie tej obietnicy w 1917 roku pomogło wciągnąć Amerykę do wojny.',
        ],
        facts: [{ k: 'Zginęło', v: '1198' }, { k: 'Amerykanów', v: '128' }, { k: 'Zatonął w', v: '≈18 min' }],
      }],
    },
  },
  {
    en: {
      id: 'wwi-verdun', type: 'numbers', era: 'wwi', y: 1916.14,
      kicker: 'Verdun · France',
      value: 302, unit: 'days',
      headline: 'The Battle of Verdun',
      lines: [
        'Germany’s commander Erich von Falkenhayn later claimed the aim was to make France “bleed white” defending a city it could not give up.',
        'Both sides bled. By December the front was almost back where it started.',
      ],
      date: '21 February – 18 December 1916',
      where: { name: 'Verdun', at: [5.38, 49.16] },
      source: 'Wikipedia: Battle of Verdun',
      more: [{
        label: 'The cost',
        paras: [
          'Estimates of French and German casualties together run to around 700,000 killed, wounded and missing.',
          'About 70% of the French army rotated through Verdun at some point, so almost every French family knew someone who had been there.',
        ],
      }],
    },
    pl: {
      kicker: 'Verdun · Francja',
      unit: 'dni',
      headline: 'Bitwa pod Verdun',
      lines: [
        'Niemiecki dowódca Erich von Falkenhayn twierdził później, że chodziło o to, by Francja „wykrwawiła się” w obronie miasta, którego nie mogła oddać.',
        'Wykrwawiły się obie strony. W grudniu front stał niemal tam, gdzie na początku.',
      ],
      date: '21 lutego – 18 grudnia 1916',
      where: { name: 'Verdun' },
      more: [{
        label: 'Cena',
        paras: [
          'Łączne straty Francuzów i Niemców szacuje się na około 700 tysięcy zabitych, rannych i zaginionych.',
          'Przez Verdun przeszło około 70% francuskiej armii, więc niemal każda francuska rodzina znała kogoś, kto tam był.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'wwi-act-5-november', type: 'story', era: 'wwi', y: 1916.85,
      kicker: 'Warsaw · Occupied Poland',
      headline: 'Two emperors announce a Kingdom of Poland, with no king',
      lines: [
        'Germany and Austria-Hungary had taken Russian Poland. On 5 November 1916 they proclaimed a Polish kingdom on it.',
        'There was no king, no fixed borders and no real government. What they wanted was Polish recruits for their armies.',
      ],
      date: '5 November 1916',
      where: { name: 'Warsaw', at: [21.01, 52.23] },
      source: 'Wikipedia: Act of 5th November; Kingdom of Poland (1917–1918)',
      more: [{
        label: 'Why it still mattered',
        paras: [
          'Few Poles volunteered. But the act put the “Polish question” back on the table, and Russia, France and later the US had to answer it.',
          'Its Regency Council would hand power to Piłsudski in November 1918.',
        ],
      }],
    },
    pl: {
      kicker: 'Warszawa · okupacja',
      headline: 'Dwaj cesarze ogłaszają Królestwo Polskie. Bez króla',
      lines: [
        'Niemcy i Austro-Węgry zajęły zabór rosyjski. 5 listopada 1916 roku ogłosiły na jego terenie Królestwo Polskie.',
        'Nie było króla, granic ani prawdziwego rządu. Chodziło o polskiego rekruta do ich armii.',
      ],
      date: '5 listopada 1916',
      where: { name: 'Warszawa' },
      more: [{
        label: 'Dlaczego to i tak było ważne',
        paras: [
          'Ochotników zgłosiło się niewielu. Ale akt przywrócił „sprawę polską” na stół i Rosja, Francja, a potem USA musiały się do niej odnieść.',
          'Powołana na jego mocy Rada Regencyjna w listopadzie 1918 roku przekazała władzę Piłsudskiemu.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'wwi-zimmermann', type: 'really', era: 'wwi', y: 1917.05,
      kicker: 'Berlin · Mexico City',
      claim: 'Germany offered Mexico Texas, New Mexico and Arizona.',
      verdict: 'True',
      date: 'January 1917',
      where: { name: 'Mexico City', at: [-99.13, 19.43] },
      explain: [
        'Foreign minister Arthur Zimmermann sent a coded telegram: if the US entered the war, Mexico should attack it, and Germany would help it win back land it had lost to the US in the 1840s.',
        'British codebreakers read it and passed it on. Published in March 1917, it helped push America into the war in April.',
      ],
      source: 'Wikipedia: Zimmermann Telegram',
    },
    pl: {
      kicker: 'Berlin · Meksyk',
      claim: 'Niemcy obiecały Meksykowi Teksas, Nowy Meksyk i Arizonę.',
      verdict: 'Prawda',
      date: 'styczeń 1917',
      where: { name: 'Meksyk' },
      explain: [
        'Minister spraw zagranicznych Arthur Zimmermann wysłał zaszyfrowany telegram: jeśli USA przystąpią do wojny, Meksyk ma je zaatakować, a Niemcy pomogą mu odzyskać ziemie utracone na rzecz USA w latach 40. XIX wieku.',
        'Brytyjscy kryptolodzy go odczytali i przekazali dalej. Opublikowany w marcu 1917 roku, pomógł wciągnąć Amerykę do wojny w kwietniu.',
      ],
    },
  },
  {
    en: {
      id: 'wwi-russia-1917', type: 'timeline', era: 'wwi', y: 1917.2,
      kicker: 'Drag through 1917',
      headline: 'Russia: from tsar to Bolsheviks in eight months',
      start: 1917.12, end: 1918.6,
      ticks: [
        { t: 1917.17, label: 'Mar 17' }, { t: 1917.5, label: 'Jul' }, { t: 1917.84, label: 'Nov' },
        { t: 1918.17, label: 'Mar 18' }, { t: 1918.54, label: 'Jul' },
      ],
      where: { name: 'Petrograd', at: [30.32, 59.94] },
      source: 'Wikipedia: Russian Revolution; February Revolution; October Revolution; Treaty of Brest-Litovsk',
      events: [
        { date: '8 Mar 1917', t: 1917.18, title: 'Bread riots in Petrograd', text: 'Women queuing for bread start a strike. Within days soldiers join them. (In Russia’s old calendar this was February, hence the “February Revolution”.)' },
        { date: '15 Mar 1917', t: 1917.2, title: 'The tsar abdicates', text: 'Nicholas II gives up the throne. 300 years of Romanov rule end.' },
        { date: '16 Apr 1917', t: 1917.29, title: 'Lenin comes home', text: 'Germany lets him cross its territory in a sealed train, hoping he will take Russia out of the war.' },
        { date: '7 Nov 1917', t: 1917.85, title: 'The Bolsheviks seize power', text: 'They storm the Winter Palace in Petrograd: the “October Revolution”, by the old calendar.' },
        { date: '3 Mar 1918', t: 1918.17, title: 'Peace of Brest-Litovsk', text: 'Russia quits the war and gives up Poland, the Baltics and Ukraine to German control.' },
        { date: '17 Jul 1918', t: 1918.54, title: 'The Romanovs are shot', text: 'The former tsar and his family are killed in Yekaterinburg. Civil war is already raging.' },
      ],
    },
    pl: {
      kicker: 'Rok 1917 na osi czasu',
      headline: 'Rosja: od cara do bolszewików w osiem miesięcy',
      ticks: [{ label: 'mar 17' }, { label: 'lip' }, { label: 'lis' }, { label: 'mar 18' }, { label: 'lip' }],
      where: { name: 'Piotrogród' },
      events: [
        { date: '8 mar 1917', title: 'Bunt chlebowy w Piotrogrodzie', text: 'Kobiety stojące w kolejkach po chleb zaczynają strajk. Po kilku dniach dołączają żołnierze. (Według starego kalendarza był to luty, stąd „rewolucja lutowa”.)' },
        { date: '15 mar 1917', title: 'Car abdykuje', text: 'Mikołaj II zrzeka się tronu. Kończy się 300 lat rządów Romanowów.' },
        { date: '16 kwi 1917', title: 'Lenin wraca', text: 'Niemcy przepuszczają go przez swoje terytorium w zaplombowanym wagonie, licząc, że wyprowadzi Rosję z wojny.' },
        { date: '7 lis 1917', title: 'Bolszewicy przejmują władzę', text: 'Szturmują Pałac Zimowy w Piotrogrodzie. Według starego kalendarza to „rewolucja październikowa”.' },
        { date: '3 mar 1918', title: 'Pokój brzeski', text: 'Rosja wychodzi z wojny i oddaje Niemcom kontrolę nad ziemiami polskimi, krajami bałtyckimi i Ukrainą.' },
        { date: '17 lip 1918', title: 'Romanowowie rozstrzelani', text: 'Były car i jego rodzina zostają zamordowani w Jekaterynburgu. Wojna domowa trwa już w najlepsze.' },
      ],
    },
  },
  {
    en: {
      id: 'wwi-fourteen-points', type: 'story', era: 'wwi', y: 1918.02,
      kicker: 'Washington',
      headline: 'Point 13: an independent Poland with access to the sea',
      lines: [
        'In January 1918 US President Woodrow Wilson set out his Fourteen Points for a fair peace.',
        'The thirteenth called for an independent Polish state with free and secure access to the sea. For Poles it was a promise in black and white.',
      ],
      date: '8 January 1918',
      where: { name: 'Washington, D.C.', at: [-77.04, 38.9] },
      source: 'Wikipedia: Fourteen Points',
      more: [{
        label: 'How it played out',
        paras: [
          '“Access to the sea” became the Polish Corridor to the Baltic, with Gdańsk made a Free City next to it.',
          'Germany resented the corridor bitterly, and Hitler would use it as a pretext in 1939.',
        ],
      }],
    },
    pl: {
      kicker: 'Waszyngton',
      headline: 'Punkt 13: niepodległa Polska z dostępem do morza',
      lines: [
        'W styczniu 1918 roku prezydent USA Woodrow Wilson przedstawił czternaście punktów sprawiedliwego pokoju.',
        'Trzynasty mówił o niepodległym państwie polskim z wolnym i bezpiecznym dostępem do morza. Dla Polaków była to obietnica czarno na białym.',
      ],
      date: '8 stycznia 1918',
      where: { name: 'Waszyngton' },
      more: [{
        label: 'Jak to wyszło w praktyce',
        paras: [
          '„Dostęp do morza” przybrał postać korytarza do Bałtyku, a obok Gdańsk stał się Wolnym Miastem.',
          'Niemcy nie mogli tego korytarza przeboleć, a w 1939 roku Hitler użył go jako pretekstu.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'wwi-flu', type: 'numbers', era: 'wwi', y: 1918.5, sober: true,
      kicker: 'The 1918 pandemic',
      value: 500, unit: 'million infected',
      headline: 'About a third of the world’s population caught the 1918 flu',
      lines: [
        'It spread in waves from 1918, carried by troop ships and crowded camps. Unusually, it killed many healthy young adults.',
        'Estimates of the dead range from 17 to 50 million, and some go higher.',
      ],
      date: '1918–1920',
      where: { name: 'Worldwide', at: [10, 30] },
      source: 'Wikipedia: Spanish flu',
      more: [{
        label: 'Why “Spanish”?',
        paras: [
          'It almost certainly didn’t start in Spain. Spain was neutral, so its newspapers weren’t censored and reported the outbreak openly, while countries at war kept quiet.',
          'The name stuck to the country that told the truth about it.',
        ],
      }],
    },
    pl: {
      kicker: 'Pandemia 1918',
      unit: 'mln zakażonych',
      headline: 'Na grypę w 1918 roku zachorowała mniej więcej jedna trzecia ludzkości',
      lines: [
        'Od 1918 roku szła falami, roznoszona przez transportowce wojskowe i zatłoczone obozy. Wyjątkowo często zabijała zdrowych młodych dorosłych.',
        'Liczbę ofiar szacuje się na 17 do 50 milionów, a niektóre szacunki są jeszcze wyższe.',
      ],
      date: '1918–1920',
      where: { name: 'Cały świat' },
      more: [{
        label: 'Dlaczego „hiszpanka”?',
        paras: [
          'Prawie na pewno nie zaczęła się w Hiszpanii. Hiszpania była neutralna, więc jej gazety nie podlegały cenzurze i otwarcie pisały o epidemii, podczas gdy kraje walczące milczały.',
          'Nazwa przylgnęła do kraju, który powiedział prawdę.',
        ],
      }],
    },
  },
  {
    en: {
      id: 'wwi-deaths-quiz', type: 'quiz', era: 'wwi', y: 1918.8,
      kicker: 'Quick quiz · The cost',
      question: 'Roughly how many soldiers died in the First World War?',
      options: ['About 1 million', 'About 3 million', 'About 9 million', 'About 30 million'],
      answer: 2,
      explain: 'Around 9 million, with estimates up to about 11 million. Millions of civilians died too. Over 2 million Germans, nearly 1.4 million French and close to a million from the British Empire were among the soldiers killed.',
      where: { name: 'Douaumont Ossuary, Verdun', at: [5.43, 49.21] },
      source: 'Wikipedia: World War I casualties',
    },
    pl: {
      where: { name: 'Ossuarium w Douaumont, Verdun' },
      kicker: 'Szybki quiz · Cena',
      question: 'Ilu mniej więcej żołnierzy zginęło w I wojnie światowej?',
      options: ['Około 1 miliona', 'Około 3 milionów', 'Około 9 milionów', 'Około 30 milionów'],
      explain: 'Około 9 milionów, a według niektórych szacunków nawet 11 milionów. Zginęły też miliony cywilów. Wśród poległych żołnierzy było ponad 2 miliony Niemców, prawie 1,4 miliona Francuzów i blisko milion żołnierzy Imperium Brytyjskiego.',
    },
  },
  {
    en: {
      id: 'wwi-which-first', type: 'swipe', era: 'wwi', mode: 'first', y: 1918.85,
      kicker: 'Which came first?',
      headline: 'The Great War: which came first?',
      where: { name: 'Europe', at: [14.0, 48.0] },
      source: 'Wikipedia: Gallipoli campaign; Sinking of the RMS Lusitania; Battle of Verdun; Battle of the Somme; February Revolution; American entry into World War I; Battle of Tannenberg; Zimmermann Telegram',
      items: [
        { text: 'Lusitania sinks | Gallipoli landings', answer: false, note: 'The Gallipoli landings came first, on 25 April 1915. The Lusitania sank on 7 May 1915.' },
        { text: 'Verdun begins | The Somme begins', answer: true, note: 'Verdun began on 21 February 1916. The Somme began on 1 July 1916, partly to take pressure off Verdun.' },
        { text: 'USA joins the war | The tsar abdicates', answer: false, note: 'Nicholas II abdicated on 15 March 1917. The US declared war on 6 April 1917.' },
        { text: 'Tannenberg | Zimmermann Telegram', answer: true, note: 'Tannenberg was in August 1914. The Zimmermann Telegram was sent in January 1917.' },
      ],
    },
    pl: {
      where: { name: 'Europa' },
      kicker: 'Co było wcześniej?',
      headline: 'Wielka Wojna: co było wcześniej?',
      items: [
        { text: 'Zatonięcie Lusitanii | Desant na Gallipoli', note: 'Desant na Gallipoli był pierwszy, 25 kwietnia 1915 roku. Lusitania zatonęła 7 maja 1915 roku.' },
        { text: 'Początek Verdun | Początek bitwy nad Sommą', note: 'Verdun zaczęło się 21 lutego 1916 roku. Bitwa nad Sommą 1 lipca 1916 roku, po części po to, by odciążyć Verdun.' },
        { text: 'USA wchodzą do wojny | Abdykacja cara', note: 'Mikołaj II abdykował 15 marca 1917 roku. USA wypowiedziały wojnę 6 kwietnia 1917 roku.' },
        { text: 'Tannenberg | Telegram Zimmermanna', note: 'Tannenberg to sierpień 1914 roku. Telegram Zimmermanna wysłano w styczniu 1917 roku.' },
      ],
    },
  },
  {
    en: {
      id: 'wwi-poland-returns', type: 'story', era: 'wwi', y: 1918.86,
      kicker: 'Warsaw',
      headline: 'Poland returns to the map after 123 years',
      lines: [
        'On 11 November 1918, the day the war ended in the west, the Regency Council in Warsaw handed command of the army to Józef Piłsudski.',
        'Poland had been carved up by Russia, Prussia and Austria in 1795. Now all three empires had collapsed at once.',
      ],
      date: '11 November 1918',
      where: { name: 'Warsaw', at: [21.01, 52.23] },
      source: 'Wikipedia: Second Polish Republic; National Independence Day (Poland)',
      more: [{
        label: 'Not finished yet',
        paras: [
          'Independence day was only the start. Poland’s borders were fought over for three more years: with Ukrainians, Germans, Czechs, Lithuanians and, above all, Soviet Russia.',
          '11 November is now Poland’s National Independence Day.',
        ],
        facts: [{ k: 'Partitioned', v: '1795' }, { k: 'Returned', v: '1918' }, { k: 'Years gone', v: '123' }],
      }],
    },
    pl: {
      kicker: 'Warszawa',
      headline: 'Polska wraca na mapę po 123 latach',
      lines: [
        '11 listopada 1918 roku, w dniu, w którym na zachodzie skończyła się wojna, Rada Regencyjna w Warszawie przekazała Józefowi Piłsudskiemu dowództwo nad wojskiem.',
        'W 1795 roku Polskę rozebrały Rosja, Prusy i Austria. Teraz wszystkie trzy imperia runęły naraz.',
      ],
      date: '11 listopada 1918',
      where: { name: 'Warszawa' },
      more: [{
        label: 'To jeszcze nie koniec',
        paras: [
          'Dzień niepodległości był dopiero początkiem. O granice walczono jeszcze przez trzy lata: z Ukraińcami, Niemcami, Czechami, Litwinami, a przede wszystkim z Rosją sowiecką.',
          '11 listopada to dziś Narodowe Święto Niepodległości.',
        ],
        facts: [{ k: 'Rozbiór', v: '1795' }, { k: 'Powrót', v: '1918' }, { k: 'Lat niewoli', v: '123' }],
      }],
    },
  },
  {
    en: {
      id: 'wwi-mexico-chain', type: 'chain', era: 'wwi', y: 1914.3,
      kicker: 'Mexico, 1910–1917',
      headline: 'Mexico’s revolution starts with one rigged election and topples three presidents',
      where: { name: 'Mexico City', at: [-99.13, 19.43] },
      source: 'Wikipedia: Mexican Revolution; Porfirio Díaz; Francisco I. Madero; United States occupation of Veracruz; Constitution of Mexico',
      links: [
        { date: 'Nov 1910', text: 'Porfirio Díaz, in power for over three decades, rigs another election. The loser, Francisco Madero, calls an uprising for 20 November.' },
        { date: 'May 1911', text: 'Rebels under Pancho Villa and Pascual Orozco take Ciudad Juárez. Díaz resigns and sails into exile in France.' },
        { date: 'Feb 1913', text: 'General Victoriano Huerta turns on President Madero. Madero is arrested and shot days later.' },
        { date: 'Apr 1914', text: 'US Marines occupy the port of Veracruz. Squeezed by rebels from north and south, Huerta resigns in July.' },
        { date: 'Feb 1917', text: 'A new constitution promises land reform, workers’ rights and national ownership of oil and minerals. It is still in force.' },
      ],
    },
    pl: {
      kicker: 'Meksyk, 1910–1917',
      headline: 'Rewolucja w Meksyku zaczyna się od sfałszowanych wyborów i obala trzech prezydentów',
      where: { name: 'Meksyk' },
      links: [
        { date: 'lis 1910', text: 'Porfirio Díaz, rządzący od ponad trzydziestu lat, znów fałszuje wybory. Przegrany Francisco Madero wzywa do powstania 20 listopada.' },
        { date: 'maj 1911', text: 'Rebelianci Pancha Villi i Pascuala Orozca zdobywają Ciudad Juárez. Díaz ustępuje i odpływa na emigrację do Francji.' },
        { date: 'lut 1913', text: 'Generał Victoriano Huerta zdradza prezydenta Madero. Madero zostaje aresztowany i kilka dni później zastrzelony.' },
        { date: 'kwi 1914', text: 'Amerykańscy marines zajmują port Veracruz. Huerta, przyciśnięty przez rebeliantów z północy i południa, w lipcu ustępuje.' },
        { date: 'lut 1917', text: 'Nowa konstytucja obiecuje reformę rolną, prawa pracownicze i narodową własność ropy i kopalin. Obowiązuje do dziś.' },
      ],
    },
  },
  {
    en: {
      id: 'wwi-panama', type: 'numbers', era: 'wwi', y: 1914.62,
      kicker: 'Panama Canal',
      value: 13000, unit: 'km shorter',
      headline: 'New York to San Francisco by sea, once the Panama Canal opened',
      lines: [
        'Before the canal, ships went all the way round Cape Horn: about 22,500 km. Through Panama it was about 9,500 km.',
        'It opened on 15 August 1914, as Europe went to war. The first official ship through was a cargo steamer, the SS Ancon.',
      ],
      date: '15 August 1914',
      where: { name: 'Panama Canal', at: [-79.68, 9.08] },
      source: 'Wikipedia: Panama Canal; SS Ancon (1902)',
      more: [{
        label: 'The cost',
        paras: [
          'France tried first, in the 1880s, and gave up. Yellow fever and malaria killed thousands of its workers.',
          'The United States took over in 1904 and finished the job in ten years, after a campaign against the mosquitoes that spread the diseases.',
        ],
        facts: [{ k: 'Length', v: '82 km' }, { k: 'Opened', v: '15 Aug 1914' }, { k: 'Handed to Panama', v: '31 Dec 1999' }],
      }],
    },
    pl: {
      kicker: 'Kanał Panamski',
      unit: 'km krócej',
      headline: 'Tyle krótsza stała się droga morska z Nowego Jorku do San Francisco po otwarciu Kanału Panamskiego',
      lines: [
        'Wcześniej statki opływały całą Amerykę Południową wokół przylądka Horn: około 22 500 km. Przez Panamę wychodziło około 9500 km.',
        'Kanał otwarto 15 sierpnia 1914 roku, gdy Europa szła na wojnę. Pierwszym oficjalnym statkiem był parowiec towarowy SS Ancon.',
      ],
      date: '15 sierpnia 1914',
      where: { name: 'Kanał Panamski' },
      more: [{
        label: 'Cena',
        paras: [
          'Pierwsi próbowali Francuzi w latach 80. XIX wieku i się poddali. Żółta febra i malaria zabiły tysiące robotników.',
          'Stany Zjednoczone przejęły budowę w 1904 roku i skończyły ją w dziesięć lat, po wojnie z komarami roznoszącymi choroby.',
        ],
        facts: [{ k: 'Długość', v: '82 km' }, { k: 'Otwarcie', v: '15 sie 1914' }, { k: 'Oddany Panamie', v: '31 gru 1999' }],
      }],
    },
  },
  {
    en: {
      id: 'wwi-chinese-labour', type: 'really', era: 'wwi', y: 1917.6,
      kicker: 'Western Front · France',
      claim: 'About 140,000 Chinese workers served on the Western Front.',
      verdict: 'True',
      explain: [
        'Britain and France recruited them, mostly in northern China, from 1916. They dug trenches, unloaded ships, mended roads and worked in factories.',
        'Many stayed after the Armistice to clear unexploded shells and rebury the dead. Hundreds lie in a Chinese cemetery at Noyelles-sur-Mer.',
      ],
      date: '1916–1920',
      where: { name: 'Noyelles-sur-Mer', at: [1.71, 50.18] },
      source: 'Wikipedia: Chinese Labour Corps; China during World War I',
      more: [{
        label: 'Why China joined',
        paras: [
          'China declared war on Germany in August 1917. It hoped to win back Shandong, the German concession Japan had seized in 1914, at the peace table.',
          'It got a seat at the table, but not Shandong. That story continues in 1919.',
        ],
      }],
    },
    pl: {
      kicker: 'Front zachodni · Francja',
      claim: 'Na froncie zachodnim pracowało około 140 tysięcy Chińczyków.',
      verdict: 'Prawda',
      explain: [
        'Od 1916 roku werbowali ich Brytyjczycy i Francuzi, głównie w północnych Chinach. Kopali okopy, rozładowywali statki, naprawiali drogi i pracowali w fabrykach.',
        'Wielu zostało po rozejmie, żeby rozbrajać niewybuchy i przenosić groby poległych. Setki z nich leżą na chińskim cmentarzu w Noyelles-sur-Mer.',
      ],
      date: '1916–1920',
      where: { name: 'Noyelles-sur-Mer' },
      more: [{
        label: 'Po co Chiny weszły do wojny',
        paras: [
          'Chiny wypowiedziały wojnę Niemcom w sierpniu 1917 roku. Liczyły, że przy stole pokojowym odzyskają Szantung, niemiecką koncesję zajętą w 1914 roku przez Japonię.',
          'Miejsce przy stole dostały, Szantungu nie. Ciąg dalszy w 1919 roku.',
        ],
      }],
    },
  },
];

import type { CardData } from '../types';

const stories: CardData[] = [
  {
    id: 'wwi-sarajevo',
    type: 'story',
    era: 'wwi',
    kicker: 'Sarajevo · Bosnia',
    headline: 'Archduke Franz Ferdinand is shot in Sarajevo',
    lines: [
      'The heir to the Austro-Hungarian throne survived a bomb that morning.',
      'Then his driver took a wrong turn, stopped to reverse, and a 19-year-old called Gavrilo Princip was standing right there.',
    ],
    date: '28 June 1914',
    source: 'Wikipedia: Assassination of Archduke Franz Ferdinand',
    more: [
      {
        label: 'What happened',
        paras: [
          'Austria-Hungary had annexed Bosnia in 1908. Young Bosnian nationalists wanted it joined with Serbia instead, and six of them lined the Archduke’s route, armed with help from a Serbian secret society, the Black Hand.',
          'The first bomb bounced off his car and wounded people in the one behind. After a reception at the town hall, he decided to visit them in hospital. Nobody told his driver about the new route.',
          'The car turned into the wrong street and stopped. Princip fired twice, killing Franz Ferdinand and his wife Sophie.',
        ],
      },
      {
        label: 'Why it matters',
        paras: [
          'Austria-Hungary blamed Serbia and declared war on 28 July, exactly a month later.',
          'Alliances did the rest. Within a week Russia, Germany, France and Britain were at war too.',
        ],
        facts: [
          { k: 'Princip’s age', v: '19' },
          { k: 'Sentence', v: '20 years' },
          { k: 'Died in prison', v: '1918' },
        ],
      },
    ],
  },
  {
    id: 'wwii-westerplatte',
    type: 'story',
    era: 'wwii',
    kicker: 'Westerplatte · Danzig',
    headline: 'Germany invades Poland. World War II begins',
    lines: [
      'At 4:45 a.m. the German battleship Schleswig-Holstein opened fire on Westerplatte, a Polish army depot on a strip of land in Danzig harbour.',
      'German troops crossed Poland’s borders the same morning.',
    ],
    date: '1 September 1939',
    source: 'Wikipedia: Battle of Westerplatte; Invasion of Poland',
    more: [
      {
        label: 'What happened',
        paras: [
          'After WWI, Danzig (Gdańsk) became a Free City under the League of Nations. Poland was allowed a small military depot there, at Westerplatte.',
          'The Schleswig-Holstein had sailed in a week earlier on an official “courtesy visit”. Then it opened fire at point-blank range.',
          'About 200 Polish soldiers under Major Henryk Sucharski were expected to last 12 hours. They held out for seven days.',
        ],
      },
      {
        label: 'Why it matters',
        paras: [
          'Britain and France declared war on Germany on 3 September.',
          'On 17 September the Soviet Union invaded Poland from the east, as secretly agreed with Hitler a month earlier. By early October, Poland was occupied and divided between them.',
        ],
        facts: [
          { k: 'Defenders', v: '≈200' },
          { k: 'Held out', v: '7 days' },
          { k: 'Soviet invasion', v: '17 Sep 1939' },
        ],
      },
    ],
  },
  {
    id: 'latecw-gdansk',
    type: 'story',
    era: 'latecw',
    kicker: 'Lenin Shipyard · Gdańsk',
    headline: 'A shipyard strike gives birth to Solidarity',
    lines: [
      'Communist Poland fired crane operator Anna Walentynowicz, five months before her retirement.',
      'Her co-workers walked out. Two weeks later the regime signed away something unheard of in the Soviet bloc: a free trade union.',
    ],
    date: '14–31 August 1980',
    source: 'Wikipedia: Gdańsk Agreement; Solidarity (Polish trade union)',
    more: [
      {
        label: 'What happened',
        paras: [
          'The strike began on 14 August 1980. Lech Wałęsa, an electrician who had been fired from the shipyard in 1976, climbed over the fence to join it and became its leader.',
          'Strikes spread along the coast. A joint strike committee drew up 21 demands, and the first was trade unions independent of the Communist Party.',
          'On 31 August the government gave in and signed the Gdańsk Agreement.',
        ],
      },
      {
        label: 'Why it matters',
        paras: [
          'Solidarity grew to about 10 million members, roughly a third of Poland’s working-age population.',
          'The regime crushed it with martial law in December 1981. But in 1989 it had to sit down with Solidarity at the Round Table, and communism in Poland ended there.',
        ],
        facts: [
          { k: 'Demands', v: '21' },
          { k: 'Members', v: '≈10 million' },
          { k: 'Wałęsa’s Nobel', v: '1983' },
        ],
      },
    ],
  },
];

const extras: Record<string, CardData> = {
  wwiTruth: {
    id: 'wwi-truefalse',
    type: 'swipe',
    era: 'wwi',
    mode: 'truefalse',
    kicker: 'True or false',
    headline: 'The Great War: true or false?',
    source: 'Wikipedia: Christmas truce; Tanks in World War I; Armistice of 11 November 1918',
    items: [
      { text: 'At Christmas 1914, British and German soldiers met in no man’s land and swapped gifts.', answer: true, note: 'True. Unofficial truces broke out along parts of the front. Commanders made sure it didn’t happen again.' },
      { text: 'The United States fought in the war from the start.', answer: false, note: 'False. The US declared war on Germany in April 1917, almost three years in.' },
      { text: 'Tanks were first used in battle during WWI.', answer: true, note: 'True. British tanks first went into action on the Somme on 15 September 1916.' },
      { text: 'Poland fought in WWI as an independent country.', answer: false, note: 'False. Poland didn’t exist. Poles were drafted into the Russian, German and Austro-Hungarian armies and sometimes fought each other.' },
      { text: 'The fighting stopped at 11 a.m. on 11 November 1918.', answer: true, note: 'True. The armistice was signed at about 5 a.m., and men kept dying until 11.' },
    ],
  },
  westernFront: {
    id: 'wwi-western-front',
    type: 'map',
    era: 'wwi',
    kicker: 'France · Belgium',
    headline: 'Four years on the Western Front',
    base: 'westernFront',
    source: 'Wikipedia: Western Front (World War I); Hindenburg Line; Spring Offensive; Hundred Days Offensive',
    frames: [
      {
        label: 'Late 1914',
        caption: 'Germany’s rush on Paris is stopped at the Marne. Both sides dig in from the Channel to Switzerland.',
        line: [[2.75,51.13],[2.88,50.85],[2.78,50.29],[2.85,49.85],[3.0,49.58],[3.32,49.38],[4.03,49.26],[4.8,49.2],[5.38,49.18],[5.5,48.92],[5.75,48.95],[6.05,48.9],[6.4,48.65],[6.95,48.2],[7.0,47.85],[7.15,47.5]],
      },
      {
        label: 'Spring 1917',
        caption: 'Germany pulls back to the shorter, fortified Hindenburg Line. After nearly three years, the front has barely moved.',
        line: [[2.75,51.13],[2.88,50.85],[2.78,50.29],[3.05,50.12],[3.29,49.85],[3.43,49.48],[4.03,49.26],[4.8,49.2],[5.38,49.18],[5.5,48.92],[5.75,48.95],[6.05,48.9],[6.4,48.65],[6.95,48.2],[7.0,47.85],[7.15,47.5]],
      },
      {
        label: 'July 1918',
        caption: 'Germany’s last gamble, the Spring Offensive, punches deep bulges toward Amiens and back to the Marne.',
        tone: 'accent',
        line: [[2.75,51.13],[2.88,50.83],[2.65,50.66],[2.78,50.29],[2.6,49.98],[2.5,49.86],[2.57,49.65],[2.95,49.5],[3.15,49.25],[3.4,49.05],[3.75,49.08],[4.03,49.26],[4.8,49.2],[5.38,49.18],[5.5,48.92],[5.75,48.95],[6.05,48.9],[6.4,48.65],[6.95,48.2],[7.0,47.85],[7.15,47.5]],
      },
      {
        label: '11 Nov 1918',
        caption: 'The Allied Hundred Days Offensive pushes Germany back toward its border. The guns stop at 11 a.m.',
        line: [[3.72,51.05],[3.85,50.75],[3.95,50.45],[4.35,50.1],[4.94,49.7],[5.4,49.45],[5.85,49.1],[6.05,48.9],[6.4,48.65],[6.95,48.2],[7.0,47.85],[7.15,47.5]],
      },
    ],
    more: [
      {
        label: 'Why it barely moved',
        paras: [
          'Machine guns, barbed wire and artillery made defending far easier than attacking. Charging across no man’s land usually meant walking into crossfire.',
          'Battles like Verdun and the Somme each lasted months and cost hundreds of thousands of casualties, for a few miles of mud.',
        ],
        facts: [
          { k: 'Front length', v: '≈700 km' },
          { k: 'Verdun', v: '10 months' },
          { k: 'Somme', v: '4½ months' },
        ],
      },
    ],
  },
  hitlerMajority: {
    id: 'interwar-no-majority',
    type: 'really',
    era: 'interwar',
    kicker: 'Weimar Germany',
    claim: 'Hitler never won a majority in a free election.',
    verdict: 'True',
    date: '30 January 1933',
    explain: [
      'The Nazis’ best result in a free election was 37.3%, in July 1932.',
      'He became chancellor because President Hindenburg appointed him. Conservative politicians were sure they could control him.',
      'Less than two months later, the Enabling Act let him make laws without parliament.',
    ],
    source: 'Wikipedia: July 1932 German federal election; Enabling Act of 1933',
  },
  marks: {
    id: 'interwar-hyperinflation',
    type: 'numbers',
    era: 'interwar',
    kicker: 'Weimar Germany',
    value: 4.2,
    decimals: 1,
    unit: 'trillion marks',
    headline: 'The price of one US dollar in Germany',
    lines: [
      'In 1914 a dollar cost 4.2 marks. Same digits. Twelve more zeros.',
      'Prices rose so fast that people spent their wages the moment they got them.',
    ],
    date: 'November 1923',
    source: 'Wikipedia: Hyperinflation in the Weimar Republic',
    more: [
      {
        label: 'How it happened',
        paras: [
          'Germany had paid for WWI largely by borrowing, then owed huge reparations after it.',
          'In January 1923, France and Belgium occupied the Ruhr, Germany’s industrial heartland, after missed payments. The government paid striking workers by printing money.',
          'It ended in November 1923 with a new currency, the Rentenmark. One Rentenmark was worth one trillion old marks.',
        ],
      },
    ],
  },
  wwiiTimeline: {
    id: 'wwii-timeline',
    type: 'timeline',
    era: 'wwii',
    kicker: 'Drag through the war',
    headline: 'Six years in one slide',
    start: 1939.6,
    end: 1945.75,
    source: 'Wikipedia: Timeline of World War II',
    events: [
      { date: '1 Sep 1939', t: 1939.67, title: 'Germany invades Poland', text: 'Britain and France declare war two days later.' },
      { date: '17 Sep 1939', t: 1939.71, title: 'The USSR invades from the east', text: 'Poland is carved up under the Nazi–Soviet pact.' },
      { date: '22 Jun 1940', t: 1940.47, title: 'France surrenders', text: 'Six weeks of fighting. Britain is left alone in the west.' },
      { date: '22 Jun 1941', t: 1941.47, title: 'Germany invades the USSR', text: 'Operation Barbarossa: the biggest invasion in history.' },
      { date: '7 Dec 1941', t: 1941.93, title: 'Japan attacks Pearl Harbor', text: 'The United States enters the war.' },
      { date: '2 Feb 1943', t: 1943.09, title: 'Germans surrender at Stalingrad', text: 'The turning point in the east.' },
      { date: '6 Jun 1944', t: 1944.43, title: 'D-Day', text: 'Allied troops land in Normandy.' },
      { date: '1 Aug 1944', t: 1944.58, title: 'The Warsaw Uprising begins', text: 'The Polish Home Army fights for 63 days, alone.' },
      { date: '8 May 1945', t: 1945.35, title: 'Germany surrenders', text: 'Victory in Europe.' },
      { date: '6 & 9 Aug 1945', t: 1945.6, title: 'Hiroshima and Nagasaki', text: 'The only nuclear weapons ever used in war.' },
      { date: '2 Sep 1945', t: 1945.67, title: 'Japan signs its surrender', text: 'The war is over.' },
    ],
  },
  atomQuiz: {
    id: 'wwii-atom-quiz',
    type: 'quiz',
    era: 'wwii',
    kicker: 'Quick quiz',
    question: 'Which city was hit by the first atomic bomb used in war?',
    options: ['Nagasaki', 'Hiroshima', 'Tokyo', 'Kokura'],
    answer: 1,
    explain: 'Hiroshima, on 6 August 1945. Three days later the second bomb was meant for Kokura, but smoke and cloud hid the city, so the plane flew on to Nagasaki.',
    source: 'Wikipedia: Atomic bombings of Hiroshima and Nagasaki',
  },
  spaceRace: {
    id: 'earlycw-space-race',
    type: 'chain',
    era: 'earlycw',
    kicker: 'The space race',
    headline: 'One beeping ball to the Moon in 12 years',
    source: 'Wikipedia: Sputnik 1; NASA; Vostok 1; Apollo 11',
    links: [
      { date: '4 Oct 1957', text: 'The USSR launches Sputnik 1, the first artificial satellite. Americans can pick up its beep on their own radios.' },
      { date: '29 Jul 1958', text: 'Rattled, the United States creates NASA.' },
      { date: '12 Apr 1961', text: 'Yuri Gagarin becomes the first human in space. Another Soviet first.' },
      { date: '25 May 1961', text: 'Kennedy asks Congress to commit to landing a man on the Moon before the decade is out.' },
      { date: '20 Jul 1969', text: 'Apollo 11 lands. Neil Armstrong and Buzz Aldrin walk on the Moon.' },
    ],
  },
  senateQuiz: {
    id: 'latecw-senate-quiz',
    type: 'quiz',
    era: 'latecw',
    kicker: 'Quick quiz · Poland 1989',
    question: 'Poland’s June 1989 election was only partly free. How many of the 100 Senate seats did Solidarity win?',
    options: ['51', '65', '99', '100'],
    answer: 2,
    explain: '99. The last seat went to an independent businessman. In the Sejm only 35% of seats were open to a free vote, and Solidarity won every one of them.',
    source: 'Wikipedia: 1989 Polish parliamentary election',
  },
};

export const sampleCards: CardData[] = [
  stories[0],
  extras.wwiTruth,
  extras.westernFront,
  extras.hitlerMajority,
  extras.marks,
  stories[1],
  extras.wwiiTimeline,
  extras.atomQuiz,
  extras.spaceRace,
  stories[2],
  extras.senateQuiz,
];

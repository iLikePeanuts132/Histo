import type { CardData } from '../types';

export const wwii: CardData[] = [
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
    where: { name: 'Westerplatte, Gdańsk', at: [18.67, 54.41] },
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
    id: 'wwii-timeline',
    type: 'timeline',
    era: 'wwii',
    kicker: 'Drag through the war',
    headline: 'Six years in one slide',
    start: 1939.6,
    end: 1945.75,
    source: 'Wikipedia: World War II; Warsaw Uprising',
    events: [
      { date: '1 Sep 1939', t: 1939.67, title: 'Germany invades Poland', text: 'Britain and France declare war two days later.' },
      { date: '17 Sep 1939', t: 1939.71, title: 'The USSR invades from the east', text: 'Poland is carved up under the Nazi–Soviet pact.' },
      { date: '22 Jun 1940', t: 1940.47, title: 'France signs an armistice', text: 'After six weeks of fighting, France signs with Germany. Britain, its Commonwealth allies and the Free French keep fighting.' },
      { date: '22 Jun 1941', t: 1941.47, title: 'Germany invades the USSR', text: 'Operation Barbarossa: the biggest invasion in history.' },
      { date: '7 Dec 1941', t: 1941.93, title: 'Japan attacks Pearl Harbor', text: 'The United States enters the war.' },
      { date: '2 Feb 1943', t: 1943.09, title: 'Germans surrender at Stalingrad', text: 'The turning point in the east.' },
      { date: '6 Jun 1944', t: 1944.43, title: 'D-Day', text: 'Allied troops land in Normandy.' },
      { date: '1 Aug 1944', t: 1944.58, title: 'The Warsaw Uprising begins', text: 'The Home Army leads 63 days of fighting, with limited help from outside.' },
      { date: '8 May 1945', t: 1945.35, title: 'Germany surrenders', text: 'Victory in Europe.' },
      { date: '6 & 9 Aug 1945', t: 1945.6, title: 'Hiroshima and Nagasaki', text: 'The only nuclear weapons ever used in war.' },
      { date: '2 Sep 1945', t: 1945.67, title: 'Japan signs its surrender', text: 'The war is over.' },
    ],
    more: [
      {
        label: 'Two wars in one',
        paras: [
          'In Europe, Germany and its allies fought Britain, the Soviet Union, the United States and many others. In Asia and the Pacific, Japan fought China from 1937, then the US and Britain from 1941.',
          'The two wars only fully merged after Pearl Harbor, when Germany declared war on the United States on 11 December 1941.',
        ],
        facts: [
          { k: 'In Europe', v: '5 yrs 8 mo' },
          { k: 'US at war', v: '3 yrs 9 mo' },
          { k: 'Ends', v: '2 Sep 1945' },
        ],
      },
    ],
  },
  {
    id: 'wwii-atom-quiz',
    type: 'quiz',
    era: 'wwii',
    kicker: 'Quick quiz',
    question: 'Which city was hit by the first atomic bomb used in war?',
    options: ['Nagasaki', 'Hiroshima', 'Tokyo', 'Kokura'],
    answer: 1,
    explain: 'Hiroshima, on 6 August 1945. Three days later the second bomb was meant for Kokura, but smoke and cloud hid the city, so the plane flew on to Nagasaki.',
    where: { name: 'Hiroshima', at: [132.46, 34.39] },
    source: 'Wikipedia: Atomic bombings of Hiroshima and Nagasaki',
    more: [
      {
        label: 'What followed',
        paras: [
          'The Soviet Union declared war on Japan on 8 August and invaded Manchuria the next day.',
          'Japan announced its surrender on 15 August and signed it on 2 September 1945.',
          'Estimates of the dead vary widely. By the end of 1945, the two bombs had killed somewhere between 150,000 and 246,000 people, most of them civilians.',
        ],
      },
    ],
  },
];

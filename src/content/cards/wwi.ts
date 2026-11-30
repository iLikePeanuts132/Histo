import type { CardData } from '../types';

export const wwi: CardData[] = [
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
    where: { name: 'Sarajevo', at: [18.41, 43.86] },
    source: 'Wikipedia: Assassination of Archduke Franz Ferdinand; Sophie, Duchess of Hohenberg',
    more: [
      {
        label: 'What happened',
        paras: [
          'Austria-Hungary had annexed Bosnia in 1908. Young Bosnian nationalists wanted it free of Vienna and joined with Serbia, and six of them lined the Archduke’s route, armed with help from a Serbian secret society, the Black Hand.',
          'The first bomb bounced off his car and wounded people in the one behind. After a reception at the town hall, he decided to visit them in hospital. Nobody told his driver about the new route.',
          'The car turned into the wrong street and stopped. Princip fired twice, killing Franz Ferdinand and his wife Sophie.',
        ],
      },
      {
        label: 'Bad timing',
        paras: [
          '28 June is Vidovdan, a Serbian national holiday marking the Battle of Kosovo in 1389. A Habsburg heir parading through Sarajevo that day looked like a provocation.',
          'Habsburg rules put Sophie below Franz Ferdinand in rank, so their children could not inherit the throne. On military visits she could appear beside him.',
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
    id: 'wwi-truefalse',
    type: 'swipe',
    era: 'wwi',
    mode: 'truefalse',
    kicker: 'True or false',
    headline: 'The Great War: true or false?',
    where: { name: 'The Western Front', at: [2.88, 50.85] },
    source: 'Wikipedia: Christmas truce; Tanks in World War I; Armistice of 11 November 1918',
    items: [
      { text: 'At Christmas 1914, British and German soldiers met in no man’s land and swapped gifts.', answer: true, note: 'True. Unofficial truces broke out along parts of the front. Smaller truces followed in 1915 despite orders against them.' },
      { text: 'The United States fought in the war from the start.', answer: false, note: 'False. The US declared war on Germany in April 1917, almost three years in.' },
      { text: 'Tanks were first used in battle during WWI.', answer: true, note: 'True. British tanks first went into action on the Somme on 15 September 1916.' },
      { text: 'Poland fought in WWI as an independent country.', answer: false, note: 'False. Poland didn’t exist. Poles were drafted into the Russian, German and Austro-Hungarian armies and sometimes fought each other.' },
      { text: 'The armistice took effect on the Western Front at 11 a.m. on 11 November 1918.', answer: true, note: 'True. The armistice was signed at about 5 a.m., and men kept dying until 11.' },
    ],
  },
  {
    id: 'wwi-western-front',
    type: 'map',
    era: 'wwi',
    kicker: 'France · Belgium',
    headline: 'Four years on the Western Front',
    base: 'westernFront',
    where: { name: 'Verdun', at: [5.38, 49.16] },
    source: 'Wikipedia: Western Front (World War I); Hindenburg Line; German spring offensive; Hundred Days Offensive',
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
      {
        label: 'What broke the deadlock',
        paras: [
          'By 1918 the Allies had learned to combine artillery, infantry, tanks and aircraft in one plan, and fresh American troops were arriving by the hundred thousand.',
          'Germany, short of food and men after its spring offensive failed, could not replace its losses. Its generals told the Kaiser the war was lost.',
        ],
      },
    ],
  },
];

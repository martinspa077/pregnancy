import type { Achievement, BabySize, HospitalBagItem, LocalizedString, Meditation, WeekContent } from './types';

const RAW_SIZES: Record<number, BabySize> = {
  4: { fruit: { es: 'una semilla de amapola', en: 'a poppy seed' }, cm: 0.2, g: 0 },
  5: { fruit: { es: 'una semilla de sésamo', en: 'a sesame seed' }, cm: 0.3, g: 0 },
  6: { fruit: { es: 'una lenteja', en: 'a lentil' }, cm: 0.6, g: 0 },
  7: { fruit: { es: 'un arándano', en: 'a blueberry' }, cm: 1.0, g: 1 },
  8: { fruit: { es: 'una frambuesa', en: 'a raspberry' }, cm: 1.6, g: 1 },
  9: { fruit: { es: 'una uva', en: 'a grape' }, cm: 2.3, g: 2 },
  10: { fruit: { es: 'una fresa', en: 'a strawberry' }, cm: 3.1, g: 4 },
  11: { fruit: { es: 'un higo', en: 'a fig' }, cm: 4.1, g: 7 },
  12: { fruit: { es: 'una ciruela', en: 'a plum' }, cm: 5.4, g: 14 },
  13: { fruit: { es: 'un limón', en: 'a lemon' }, cm: 7.4, g: 23 },
  14: { fruit: { es: 'un durazno', en: 'a peach' }, cm: 8.7, g: 43 },
  15: { fruit: { es: 'una manzana', en: 'an apple' }, cm: 10.1, g: 70 },
  16: { fruit: { es: 'una palta', en: 'an avocado' }, cm: 11.6, g: 100 },
  17: { fruit: { es: 'una pera', en: 'a pear' }, cm: 13.0, g: 140 },
  18: { fruit: { es: 'un pimiento', en: 'a bell pepper' }, cm: 14.2, g: 190 },
  19: { fruit: { es: 'un mango', en: 'a mango' }, cm: 15.3, g: 240 },
  20: { fruit: { es: 'una banana', en: 'a banana' }, cm: 25.6, g: 300 },
  21: { fruit: { es: 'una zanahoria', en: 'a carrot' }, cm: 26.7, g: 360 },
  22: { fruit: { es: 'una papaya', en: 'a papaya' }, cm: 27.8, g: 430 },
  23: { fruit: { es: 'una berenjena', en: 'an eggplant' }, cm: 28.9, g: 500 },
  24: { fruit: { es: 'un choclo', en: 'an ear of corn' }, cm: 30.0, g: 600 },
  25: { fruit: { es: 'una coliflor', en: 'a cauliflower' }, cm: 34.6, g: 660 },
  26: { fruit: { es: 'una lechuga', en: 'a lettuce head' }, cm: 35.6, g: 760 },
  27: { fruit: { es: 'una manzana grande', en: 'a large apple' }, cm: 36.6, g: 875 },
  28: { fruit: { es: 'una berenjena grande', en: 'a large eggplant' }, cm: 37.6, g: 1005 },
  29: { fruit: { es: 'una calabaza pequeña', en: 'a small squash' }, cm: 38.6, g: 1150 },
  30: { fruit: { es: 'un repollo', en: 'a cabbage' }, cm: 39.9, g: 1320 },
  31: { fruit: { es: 'un coco', en: 'a coconut' }, cm: 41.1, g: 1500 },
  32: { fruit: { es: 'una piña', en: 'a pineapple' }, cm: 42.4, g: 1700 },
  33: { fruit: { es: 'un ananá pequeño', en: 'a small pineapple' }, cm: 43.7, g: 1920 },
  34: { fruit: { es: 'un melón', en: 'a cantaloupe' }, cm: 45.0, g: 2150 },
  35: { fruit: { es: 'una piña grande', en: 'a large pineapple' }, cm: 46.2, g: 2380 },
  36: { fruit: { es: 'una papaya grande', en: 'a large papaya' }, cm: 47.4, g: 2620 },
  37: { fruit: { es: 'una acelga', en: 'a swiss chard bunch' }, cm: 48.6, g: 2860 },
  38: { fruit: { es: 'un puerro', en: 'a leek' }, cm: 49.8, g: 3080 },
  39: { fruit: { es: 'una sandía pequeña', en: 'a small watermelon' }, cm: 50.7, g: 3290 },
  40: { fruit: { es: 'una sandía', en: 'a watermelon' }, cm: 51.2, g: 3460 },
};

export const SIZES: Record<number, BabySize> = (() => {
  const filled: Record<number, BabySize> = { ...RAW_SIZES };
  for (let w = 4; w <= 40; w++) {
    if (!filled[w]) filled[w] = filled[w - 1] || RAW_SIZES[4];
  }
  return filled;
})();

export const WEEKS: Record<number, WeekContent> = {
  24: {
    eyebrow: { es: 'Segundo trimestre · viabilidad fetal cerca', en: 'Second trimester · viability nears' },
    title: {
      es: 'El bebé ya distingue tu voz de las otras',
      en: 'Your baby can pick out your voice from others',
    },
    development: {
      es: 'Esta semana se forman las papilas gustativas, los pulmones desarrollan los bronquíolos y la médula ósea empieza a producir glóbulos rojos. La piel todavía es traslúcida pero ya tiene pestañas y cejas finas.',
      en: 'Taste buds form this week, the lungs develop bronchioles, and the marrow starts producing red cells. Skin is still translucent but lashes and fine brows are in.',
    },
    body: {
      es: 'Tu útero llega un poco por encima del ombligo. Pueden aparecer contracciones de Braxton-Hicks: irregulares, indoloras, normales. Si son rítmicas y dolorosas, llamá a tu obstetra.',
      en: 'Your uterus sits just above the belly button. Braxton-Hicks contractions — irregular and painless — may begin. If they become rhythmic or painful, call your OB.',
    },
    symptoms: [
      { es: 'Acidez después de comer', en: 'Heartburn after meals' },
      { es: 'Calambres en las piernas (sobre todo de noche)', en: 'Leg cramps (especially at night)' },
      { es: 'Sensación de hinchazón en pies', en: 'Foot swelling' },
      { es: 'Movimientos del bebé más nítidos', en: 'Sharper baby kicks' },
    ],
    nutrition: {
      es: 'Esta semana priorizá hierro y vitamina C juntos: lentejas + cítricos, espinaca + pimiento. Si tenés acidez, comé porciones pequeñas y evitá acostarte hasta 2hs después.',
      en: 'Pair iron with vitamin C this week: lentils + citrus, spinach + bell pepper. If heartburn hits, eat smaller portions and wait 2 hours before lying down.',
    },
    exercise: {
      es: 'Caminata de 25–30 minutos a paso moderado. Yoga prenatal: postura del gato-vaca y mariposa reclinada alivian la zona lumbar y abren la pelvis.',
      en: 'Walk 25–30 minutes at a moderate pace. Prenatal yoga: cat-cow and reclined butterfly relieve the low back and open the pelvis.',
    },
    emotions: {
      es: 'Es común sentirte más conectada con la panza, pero también ansiosa por lo que viene. Hablale al bebé en voz alta — desde esta semana te escucha.',
      en: "It's common to feel more connected, but also anxious about what's ahead. Talk to your baby out loud — they hear you starting this week.",
    },
    meditation: 'med-conectar',
    checklist: [
      { es: 'Agendar curva de tolerancia a la glucosa (entre semana 24 y 28)', en: 'Schedule glucose tolerance test (week 24–28)' },
      { es: 'Revisar suplementación de hierro con el obstetra', en: 'Review iron supplements with your OB' },
      { es: 'Empezar a investigar lugares de parto', en: 'Start researching delivery locations' },
    ],
    milestone: { es: 'Viabilidad fetal cerca', en: 'Viability approaches' },
  },
  12: {
    eyebrow: { es: 'Fin del primer trimestre', en: 'End of first trimester' },
    title: { es: 'Pasaste el umbral del primer trimestre', en: 'You crossed the first trimester threshold' },
    development: {
      es: 'El bebé ya tiene todos los órganos formados y empieza la maduración. Aparece el reflejo de chupar y los dedos ya tienen uñas.',
      en: 'All major organs are formed — now they mature. The suck reflex appears and fingertips already have nails.',
    },
    body: {
      es: 'Las náuseas suelen empezar a bajar. La energía vuelve. Puede aparecer la línea alba en el abdomen.',
      en: 'Nausea usually starts easing. Energy returns. The linea alba may appear on the abdomen.',
    },
    symptoms: [
      { es: 'Menos náuseas', en: 'Less nausea' },
      { es: 'Más energía', en: 'More energy' },
      { es: 'Senos más sensibles', en: 'Tender breasts' },
    ],
    nutrition: { es: 'Sumá pescados grasos con bajo mercurio (sardinas, salmón) por el DHA. Mantené el ácido fólico hasta semana 14.', en: 'Add low-mercury fatty fish (sardines, salmon) for DHA. Keep folic acid through week 14.' },
    exercise: { es: 'Buen momento para retomar ejercicio suave si lo dejaste. Caminatas, natación, yoga prenatal.', en: 'Good moment to resume light exercise. Walking, swimming, prenatal yoga.' },
    emotions: { es: 'Es común sentir alivio + culpa por sentirte aliviada. Es normal.', en: "Feeling relief + guilt for feeling relieved is common. It's normal." },
    meditation: 'med-respirar',
    checklist: [
      { es: 'Ecografía de translucencia nucal (entre semana 11 y 14)', en: 'Nuchal translucency scan (weeks 11–14)' },
      { es: 'Análisis de sangre del primer trimestre', en: 'First-trimester blood tests' },
      { es: 'Compartir la noticia si querés', en: 'Share the news if you like' },
    ],
    milestone: { es: 'Fin del primer trimestre', en: 'End of first trimester' },
  },
  20: {
    eyebrow: { es: 'La mitad del camino', en: 'Halfway there' },
    title: { es: 'Mitad del embarazo. Mucho ya pasó, mucho falta', en: 'Halfway through. So much done, so much to come' },
    development: {
      es: 'El bebé pesa unos 300g y mide ~25cm. Ya patea con fuerza suficiente para que lo sientas con claridad. Esta semana suele hacerse la ecografía morfológica.',
      en: 'About 300g and 25cm. Kicks are strong enough that you feel them clearly. The morphology scan is usually this week.',
    },
    body: {
      es: 'Tu útero alcanza el ombligo. Aparece la "panza" claramente. Puede haber dolor en los ligamentos redondos.',
      en: 'Your uterus reaches the belly button. The bump shows clearly. Round ligament pain may appear.',
    },
    symptoms: [
      { es: 'Movimientos claros del bebé', en: 'Clear baby movements' },
      { es: 'Dolor de ligamentos redondos', en: 'Round ligament pain' },
      { es: 'Pelo y uñas crecen más rápido', en: 'Faster hair and nail growth' },
    ],
    nutrition: { es: 'Calcio y vitamina D en foco: lácteos, sardinas, vegetales de hoja verde + sol.', en: 'Focus on calcium and vitamin D: dairy, sardines, leafy greens + sun.' },
    exercise: { es: 'Pilates prenatal, natación. Evitá ejercicios boca arriba a partir de ahora.', en: 'Prenatal pilates, swimming. Avoid lying on your back from now on.' },
    emotions: { es: 'Es un hito grande. Permitite celebrarlo en pequeño.', en: 'A big milestone. Celebrate it quietly.' },
    meditation: 'med-conectar',
    checklist: [
      { es: 'Ecografía morfológica (semana 20–22)', en: 'Anatomy scan (weeks 20–22)' },
      { es: 'Empezar a pensar el nombre', en: 'Start thinking about the name' },
    ],
    milestone: { es: 'Mitad del embarazo 🎉', en: 'Halfway! 🎉' },
  },
};

export function weekContent(w: number): WeekContent {
  if (WEEKS[w]) return WEEKS[w];
  return {
    eyebrow: { es: `Semana ${w} de 40`, en: `Week ${w} of 40` },
    title: {
      es: 'Tu bebé sigue creciendo cada día',
      en: 'Your baby keeps growing every day',
    },
    development: {
      es: 'Esta semana continúa el desarrollo de órganos y sistemas. Los detalles específicos varían, pero cada día suma.',
      en: 'Organs and systems keep developing this week. Specifics vary, but every day counts.',
    },
    body: {
      es: 'Tu cuerpo sigue acomodándose al crecimiento del bebé. Es normal sentir cambios día a día.',
      en: 'Your body keeps adapting. Daily changes are normal.',
    },
    symptoms: [
      { es: 'Cambios de energía', en: 'Energy shifts' },
      { es: 'Sensibilidad emocional', en: 'Emotional sensitivity' },
    ],
    nutrition: { es: 'Mantené una dieta balanceada y la hidratación.', en: 'Keep a balanced diet and stay hydrated.' },
    exercise: { es: 'Movimiento suave: caminatas, estiramientos.', en: 'Gentle movement: walks, stretches.' },
    emotions: { es: 'Cada semana trae algo nuevo. Estás haciendo lo mejor que podés.', en: "Every week brings something new. You're doing your best." },
    meditation: 'med-respirar',
    checklist: [],
    milestone: null,
  };
}

export const MILESTONES: Record<number, LocalizedString> = {
  4: { es: 'Confirmación de embarazo', en: 'Pregnancy confirmed' },
  8: { es: 'Primer latido visible', en: 'First visible heartbeat' },
  12: { es: 'Fin del 1er trimestre', en: 'End of 1st trimester' },
  16: { es: 'Podés conocer el sexo', en: 'Sex may be revealed' },
  20: { es: 'Mitad del embarazo', en: 'Halfway there' },
  24: { es: 'Viabilidad fetal', en: 'Fetal viability' },
  28: { es: 'Tercer trimestre', en: 'Third trimester' },
  32: { es: 'Pulmones casi listos', en: 'Lungs nearly ready' },
  36: { es: 'A término temprano', en: 'Early term' },
  40: { es: '¡Fecha probable de parto!', en: 'Expected due date!' },
};

export const MEDITATIONS: Meditation[] = [
  { id: 'med-respirar', title: { es: 'Respiración 4-7-8', en: '4-7-8 breathing' }, dur: 300, trimester: 1, cat: 'breath', author: { es: 'Julieta Núñez', en: 'Julieta Núñez' }, color: '#6B5FE0' },
  { id: 'med-calma', title: { es: 'Calmar la ansiedad matinal', en: 'Easing morning anxiety' }, dur: 600, trimester: 1, cat: 'anxiety', author: { es: 'Sofía Maldonado', en: 'Sofía Maldonado' }, color: '#51C0B8' },
  { id: 'med-dormir', title: { es: 'Dormir profundo en el 2do tri', en: 'Deep sleep · 2nd tri' }, dur: 720, trimester: 2, cat: 'sleep', author: { es: 'Tomás Reyes', en: 'Tomás Reyes' }, color: '#393D9A' },
  { id: 'med-conectar', title: { es: 'Conectar con el bebé', en: 'Connect with your baby' }, dur: 480, trimester: 2, cat: 'connect', author: { es: 'Mariana Roca', en: 'Mariana Roca' }, color: '#E89072' },
  { id: 'med-parto', title: { es: 'Preparar el parto', en: 'Preparing for birth' }, dur: 900, trimester: 3, cat: 'birth', author: { es: 'Lucía Vidal', en: 'Lucía Vidal' }, color: '#9F87C9' },
  { id: 'med-afirm', title: { es: 'Afirmaciones para la mamá', en: 'Affirmations for mom' }, dur: 180, trimester: 0, cat: 'affirm', author: { es: 'Bloom', en: 'Bloom' }, color: '#F2B559' },
];

export const ACHIEVEMENTS: Achievement[] = [
  { id: 'streak7', title: { es: 'Constante', en: 'Consistent' }, sub: { es: '7 días de check-in', en: '7 day streak' }, icon: '🔥', xp: 50, unlocked: true },
  { id: 'zen10', title: { es: 'Zen total', en: 'Fully zen' }, sub: { es: '10 meditaciones', en: '10 meditations' }, icon: '🧘', xp: 80, unlocked: true },
  { id: 'writer20', title: { es: 'Escritora', en: 'Writer' }, sub: { es: '20 entradas de diario', en: '20 journal entries' }, icon: '📓', xp: 60, unlocked: false },
  { id: 'move5', title: { es: 'En movimiento', en: 'In motion' }, sub: { es: '5 rutinas registradas', en: '5 routine logs' }, icon: '💪', xp: 50, unlocked: false },
  { id: 'nutri15', title: { es: 'Nutrición consciente', en: 'Mindful nutrition' }, sub: { es: '15 días de tips', en: '15 days of tips' }, icon: '🥗', xp: 60, unlocked: false },
  { id: 'first', title: { es: 'Primer trimestre', en: 'First trimester' }, sub: { es: 'Llegaste a semana 13', en: 'Reached week 13' }, icon: '🌱', xp: 100, unlocked: true },
  { id: 'half', title: { es: 'A mitad de camino', en: 'Halfway through' }, sub: { es: 'Llegaste a semana 20', en: 'Reached week 20' }, icon: '🎉', xp: 120, unlocked: true },
  { id: 'viab', title: { es: 'Viabilidad', en: 'Viability' }, sub: { es: 'Llegaste a semana 24', en: 'Reached week 24' }, icon: '⭐', xp: 120, unlocked: true },
  { id: 'thirdtri', title: { es: 'Tercer trimestre', en: 'Third trimester' }, sub: { es: 'Llegaste a semana 28', en: 'Reached week 28' }, icon: '🌟', xp: 150, unlocked: false },
];

export const HOSPITAL_BAG: HospitalBagItem[] = [
  { id: 'hb1', cat: 'mom', text: { es: 'Camisones cómodos × 2', en: 'Comfy nightgowns × 2' } },
  { id: 'hb2', cat: 'mom', text: { es: 'Bombachas descartables', en: 'Disposable underwear' } },
  { id: 'hb3', cat: 'mom', text: { es: 'Toallas higiénicas postparto', en: 'Postpartum pads' } },
  { id: 'hb4', cat: 'mom', text: { es: 'Corpiño de lactancia', en: 'Nursing bra' } },
  { id: 'hb5', cat: 'mom', text: { es: 'Crema para pezones', en: 'Nipple cream' } },
  { id: 'hb6', cat: 'mom', text: { es: 'Documento + carnet prenatal', en: 'ID + prenatal record' } },
  { id: 'hb7', cat: 'baby', text: { es: 'Bodies talle recién nacido × 3', en: 'Newborn bodysuits × 3' } },
  { id: 'hb8', cat: 'baby', text: { es: 'Pañales recién nacido × 12', en: 'Newborn diapers × 12' } },
  { id: 'hb9', cat: 'baby', text: { es: 'Manta para el alta', en: 'Going-home blanket' } },
  { id: 'hb10', cat: 'baby', text: { es: 'Sillita de auto instalada', en: 'Car seat installed' } },
  { id: 'hb11', cat: 'partner', text: { es: 'Cargador de celular largo', en: 'Long phone charger' } },
  { id: 'hb12', cat: 'partner', text: { es: 'Snacks y agua', en: 'Snacks and water' } },
  { id: 'hb13', cat: 'partner', text: { es: 'Cámara o celular cargado', en: 'Camera or charged phone' } },
];

export const TIPS: LocalizedString[] = [
  { es: 'Tomá agua antes de levantarte de la cama. Ayuda con las náuseas.', en: 'Drink water before getting out of bed. It helps with nausea.' },
  { es: 'Si tenés acidez, dormí con la cabecera un poco elevada.', en: 'For heartburn, sleep with the head of the bed slightly raised.' },
  { es: 'Tu bebé escucha desde semana 18. Hablale, leele, cantale.', en: 'Your baby hears starting week 18. Talk, read, sing to them.' },
  { es: '5 minutos de respiración 4-7-8 bajan el cortisol más que un café.', en: '5 minutes of 4-7-8 breathing lowers cortisol more than a coffee.' },
];

export function fruitGlyph(week: number): string {
  const fruits = ['🌱', '🫐', '🍓', '🍋', '🍑', '🍎', '🥑', '🌽', '🥬', '🍍', '🍈', '🍉'];
  const i = Math.min(fruits.length - 1, Math.floor(((week - 4) / 36) * fruits.length));
  return fruits[Math.max(0, i)];
}

export function trimester(week: number): 1 | 2 | 3 {
  return week <= 13 ? 1 : week <= 27 ? 2 : 3;
}

export type Lang = 'es' | 'en';
export type LocalizedString = { es: string; en: string };

export type BabySize = {
  fruit: LocalizedString;
  cm: number;
  g: number;
};

export type WeekContent = {
  eyebrow: LocalizedString;
  title: LocalizedString;
  development: LocalizedString;
  body: LocalizedString;
  symptoms: LocalizedString[];
  nutrition: LocalizedString;
  exercise: LocalizedString;
  emotions: LocalizedString;
  meditation: string;
  checklist: LocalizedString[];
  milestone: LocalizedString | null;
};

export type Meditation = {
  id: string;
  title: LocalizedString;
  dur: number;
  trimester: number;
  cat: 'breath' | 'anxiety' | 'sleep' | 'connect' | 'birth' | 'affirm';
  author: LocalizedString;
  color: string;
};

export type Achievement = {
  id: string;
  title: LocalizedString;
  sub: LocalizedString;
  icon: string;
  xp: number;
  unlocked: boolean;
};

export type HospitalBagItem = {
  id: string;
  cat: 'mom' | 'baby' | 'partner';
  text: LocalizedString;
};

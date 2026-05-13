export const FONTS = {
  serif: 'DMSerifDisplay-Regular',
  bodyThin: 'IBMPlexSans-Thin',
  bodyExtraLight: 'IBMPlexSans-ExtraLight',
  bodyLight: 'IBMPlexSans-Light',
  body: 'IBMPlexSans-Regular',
  bodyItalic: 'IBMPlexSans-Italic',
  bodyMedium: 'IBMPlexSans-Medium',
  bodySemiBold: 'IBMPlexSans-SemiBold',
  bodyBold: 'IBMPlexSans-Bold',
} as const;

export const FONT_ASSETS = {
  [FONTS.serif]: require('../assets/fonts/DMSerifDisplay-Regular.ttf'),
  [FONTS.bodyThin]: require('../assets/fonts/IBMPlexSans-Thin.ttf'),
  [FONTS.bodyExtraLight]: require('../assets/fonts/IBMPlexSans-ExtraLight.ttf'),
  [FONTS.bodyLight]: require('../assets/fonts/IBMPlexSans-Light.ttf'),
  [FONTS.body]: require('../assets/fonts/IBMPlexSans-Regular.ttf'),
  [FONTS.bodyItalic]: require('../assets/fonts/IBMPlexSans-Italic.ttf'),
  [FONTS.bodyMedium]: require('../assets/fonts/IBMPlexSans-Medium.ttf'),
  [FONTS.bodySemiBold]: require('../assets/fonts/IBMPlexSans-SemiBold.ttf'),
  [FONTS.bodyBold]: require('../assets/fonts/IBMPlexSans-Bold.ttf'),
};

export type PaletteName = 'blush' | 'sage' | 'lilac' | 'clinical';

type ShadowStyle = {
  shadowColor: string;
  shadowOpacity: number;
  shadowRadius: number;
  shadowOffset: { width: number; height: number };
  elevation: number;
  boxShadow?: string;
};

export type ThemeColors = {
  appNavy: string;
  appNavyDeep: string;
  appTeal: string;
  appCyan: string;
  appCoral: string;
  appCoralSoft: string;
  appRose: string;
  appRoseSoft: string;
  appCream: string;
  appBlush: string;
  appSand: string;
  appAmber: string;
  bgPage: string;
  bgSurface: string;
  bgTint: string;
  bgCard: string;
  text1: string;
  text2: string;
  text3: string;
  textOnDark: string;
  borderSoft: string;
  border: string;
  gradHeart: readonly [string, string];
  gradWarm: readonly [string, string, string];
  gradNight: readonly [string, string, string];
  shadowSoft: ShadowStyle;
  shadowCard: ShadowStyle;
  shadowPop: ShadowStyle;
};

const NAVY = '#393D9A';
const NAVY_DEEP = '#2A2D72';
const TEAL = '#51C0B8';
const CYAN = '#00CCFF';
const AMBER = '#F2B559';

const BASE_LIGHT = {
  appNavy: NAVY,
  appNavyDeep: NAVY_DEEP,
  appTeal: TEAL,
  appCyan: CYAN,
  appAmber: AMBER,
  bgSurface: '#FFFFFF',
  bgCard: '#FFFFFF',
  text1: '#1F2030',
  text2: '#575760',
  text3: '#8A8A95',
  textOnDark: '#F4EFE8',
  borderSoft: '#EFE6DC',
  border: '#E3D9CC',
  gradHeart: [NAVY, TEAL] as const,
  gradNight: ['#1A1A35', '#2A2D72', NAVY] as const,
  shadowSoft: {
    shadowColor: 'rgba(86,40,20,0.18)',
    shadowOpacity: 1,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
    boxShadow: '0 2px 14px rgba(86,40,20,0.06), 0 1px 3px rgba(86,40,20,0.04)',
  },
  shadowCard: {
    shadowColor: 'rgba(86,40,20,0.18)',
    shadowOpacity: 1,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 6 },
    elevation: 5,
    boxShadow: '0 8px 28px rgba(86,40,20,0.08), 0 2px 6px rgba(86,40,20,0.04)',
  },
  shadowPop: {
    shadowColor: NAVY,
    shadowOpacity: 0.18,
    shadowRadius: 28,
    shadowOffset: { width: 0, height: 14 },
    elevation: 10,
    boxShadow: '0 20px 50px rgba(57,61,154,0.18)',
  },
};

const PALETTES_LIGHT: Record<PaletteName, ThemeColors> = {
  blush: {
    ...BASE_LIGHT,
    appCoral: '#E89072',
    appCoralSoft: '#F6C9B4',
    appRose: '#E8A4B8',
    appRoseSoft: '#F7D6DF',
    appCream: '#FBF6F0',
    appBlush: '#F6E5DA',
    appSand: '#EFE6DC',
    bgPage: '#FBF6F0',
    bgTint: '#F6E5DA',
    gradWarm: ['#F6C9B4', '#F7D6DF', '#E1EFEC'] as const,
  },
  sage: {
    ...BASE_LIGHT,
    appCoral: '#6FA995',
    appCoralSoft: '#C9DECF',
    appRose: '#8FB0A4',
    appRoseSoft: '#DAE7DF',
    appCream: '#F4F2EC',
    appBlush: '#DBE7DF',
    appSand: '#EFE6DC',
    bgPage: '#F4F2EC',
    bgTint: '#DBE7DF',
    gradWarm: ['#C9DECF', '#DBE7DF', '#E9E1D6'] as const,
  },
  lilac: {
    ...BASE_LIGHT,
    appCoral: '#9F87C9',
    appCoralSoft: '#D9CCE8',
    appRose: '#B595D1',
    appRoseSoft: '#E7DAF0',
    appCream: '#F6F1F9',
    appBlush: '#E7DAF0',
    appSand: '#EFE6DC',
    bgPage: '#F6F1F9',
    bgTint: '#E7DAF0',
    gradWarm: ['#D9CCE8', '#E7DAF0', '#F6E1EB'] as const,
  },
  clinical: {
    ...BASE_LIGHT,
    appCoral: TEAL,
    appCoralSoft: '#C8E8E5',
    appRose: '#6B7CD9',
    appRoseSoft: '#D6DCF5',
    appCream: '#F4F8FB',
    appBlush: '#E1EFF0',
    appSand: '#EFE6DC',
    bgPage: '#F4F8FB',
    bgTint: '#E1EFF0',
    gradWarm: ['#C8E8E5', '#D6DCF5', '#EAE5F2'] as const,
  },
};

function withDark(light: ThemeColors): ThemeColors {
  return {
    ...light,
    bgPage: '#14132A',
    bgSurface: '#1F1E3A',
    bgTint: '#2A2848',
    bgCard: '#232246',
    text1: '#F4EFE8',
    text2: '#B6B2C9',
    text3: '#807C9A',
    borderSoft: 'rgba(255,255,255,0.06)',
    border: 'rgba(255,255,255,0.10)',
    shadowSoft: {
      ...light.shadowSoft,
      shadowColor: 'rgba(0,0,0,0.6)',
      boxShadow: '0 2px 14px rgba(0,0,0,0.3)',
    },
    shadowCard: {
      ...light.shadowCard,
      shadowColor: 'rgba(0,0,0,0.6)',
      boxShadow: '0 8px 28px rgba(0,0,0,0.4)',
    },
  };
}

const PALETTES_DARK: Record<PaletteName, ThemeColors> = {
  blush: withDark(PALETTES_LIGHT.blush),
  sage: withDark(PALETTES_LIGHT.sage),
  lilac: withDark(PALETTES_LIGHT.lilac),
  clinical: withDark(PALETTES_LIGHT.clinical),
};

export function getPalette(name: PaletteName, dark: boolean): ThemeColors {
  return dark ? PALETTES_DARK[name] : PALETTES_LIGHT[name];
}

export const RADII = {
  sm: 6,
  md: 12,
  card: 20,
  lg: 24,
  xl: 32,
  pill: 100,
  full: 9999,
} as const;

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  '3xl': 32,
  '4xl': 40,
} as const;

export const COMPANION_COLORS = [
  '#51C0B8',
  '#E89072',
  '#9F87C9',
  '#6BB5E8',
  '#7FC8A9',
  '#E5B658',
] as const;

export function shadeHex(hex: string, amount: number): string {
  const c = hex.replace('#', '');
  const n = parseInt(c, 16);
  let r = (n >> 16) + Math.round(amount * 2.55);
  let g = ((n >> 8) & 0xff) + Math.round(amount * 2.55);
  let b = (n & 0xff) + Math.round(amount * 2.55);
  r = Math.max(0, Math.min(255, r));
  g = Math.max(0, Math.min(255, g));
  b = Math.max(0, Math.min(255, b));
  return '#' + [r, g, b].map((x) => x.toString(16).padStart(2, '0')).join('');
}

export function hexAlpha(hex: string, alpha: number): string {
  const a = Math.max(0, Math.min(255, Math.round(alpha * 255)));
  return hex + a.toString(16).padStart(2, '0').toUpperCase();
}

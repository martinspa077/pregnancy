import Svg, { Circle, Line, Path, Polygon, Polyline, Rect } from 'react-native-svg';

export type IconName =
  | 'home'
  | 'calendar'
  | 'flower'
  | 'book'
  | 'user'
  | 'chevron-left'
  | 'chevron-right'
  | 'chevron-down'
  | 'chevron-up'
  | 'plus'
  | 'minus'
  | 'check'
  | 'play'
  | 'pause'
  | 'bell'
  | 'heart'
  | 'sparkle'
  | 'leaf'
  | 'moon'
  | 'sun'
  | 'droplet'
  | 'foot'
  | 'wind'
  | 'lock'
  | 'photo'
  | 'arrow-right'
  | 'settings'
  | 'globe'
  | 'shield'
  | 'briefcase'
  | 'list'
  | 'mic'
  | 'sparkles-2'
  | 'baby'
  | 'fork'
  | 'edit'
  | 'pen'
  | 'cloud'
  | 'trophy'
  | 'star';

type Props = {
  name: IconName;
  size?: number;
  color?: string;
  stroke?: number;
};

export function Icon({ name, size = 22, color = 'currentColor', stroke = 1.7 }: Props) {
  const c = color === 'currentColor' ? '#1F2030' : color;
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: c,
    strokeWidth: stroke,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };

  switch (name) {
    case 'home':
      return (
        <Svg {...common}>
          <Path d="M3 11l9-8 9 8" />
          <Path d="M5 10v10h14V10" />
          <Path d="M10 20v-6h4v6" />
        </Svg>
      );
    case 'calendar':
      return (
        <Svg {...common}>
          <Rect x={3} y={5} width={18} height={16} rx={2} />
          <Path d="M3 9h18M8 3v4M16 3v4" />
        </Svg>
      );
    case 'flower':
      return (
        <Svg {...common}>
          <Circle cx={12} cy={12} r={2.5} />
          <Path d="M12 9.5C12 7 13 5 14.5 5s2 1 2 2.5-1 2.5-2.5 2.5" />
          <Path d="M14.5 14.5C17 14.5 19 15.5 19 17s-1 2-2.5 2-2.5-1-2.5-2.5" />
          <Path d="M9.5 14.5C9.5 17 8.5 19 7 19s-2-1-2-2.5 1-2.5 2.5-2.5" />
          <Path d="M9.5 9.5C7 9.5 5 8.5 5 7s1-2 2.5-2 2.5 1 2.5 2.5" />
        </Svg>
      );
    case 'book':
      return (
        <Svg {...common}>
          <Path d="M4 5a2 2 0 012-2h12v18H6a2 2 0 01-2-2V5z" />
          <Path d="M9 7h6M9 11h6M9 15h4" />
        </Svg>
      );
    case 'user':
      return (
        <Svg {...common}>
          <Circle cx={12} cy={8} r={4} />
          <Path d="M4 21c0-4 4-7 8-7s8 3 8 7" />
        </Svg>
      );
    case 'chevron-left':
      return (
        <Svg {...common}>
          <Polyline points="15 6 9 12 15 18" />
        </Svg>
      );
    case 'chevron-right':
      return (
        <Svg {...common}>
          <Polyline points="9 6 15 12 9 18" />
        </Svg>
      );
    case 'chevron-down':
      return (
        <Svg {...common}>
          <Polyline points="6 9 12 15 18 9" />
        </Svg>
      );
    case 'chevron-up':
      return (
        <Svg {...common}>
          <Polyline points="6 15 12 9 18 15" />
        </Svg>
      );
    case 'plus':
      return (
        <Svg {...common}>
          <Line x1={12} y1={5} x2={12} y2={19} />
          <Line x1={5} y1={12} x2={19} y2={12} />
        </Svg>
      );
    case 'minus':
      return (
        <Svg {...common}>
          <Line x1={5} y1={12} x2={19} y2={12} />
        </Svg>
      );
    case 'check':
      return (
        <Svg {...common}>
          <Polyline points="5 12 10 17 19 7" />
        </Svg>
      );
    case 'play':
      return (
        <Svg {...common}>
          <Polygon points="6 4 20 12 6 20" fill={c} stroke="none" />
        </Svg>
      );
    case 'pause':
      return (
        <Svg {...common}>
          <Rect x={6} y={5} width={4} height={14} fill={c} stroke="none" />
          <Rect x={14} y={5} width={4} height={14} fill={c} stroke="none" />
        </Svg>
      );
    case 'bell':
      return (
        <Svg {...common}>
          <Path d="M6 8a6 6 0 1112 0v5l2 3H4l2-3V8z" />
          <Path d="M10 19a2 2 0 004 0" />
        </Svg>
      );
    case 'heart':
      return (
        <Svg {...common}>
          <Path d="M12 20s-7-4.4-9-9.2C1.5 6.8 4 4 7 4c2 0 3.5 1 5 3 1.5-2 3-3 5-3 3 0 5.5 2.8 4 6.8C19 15.6 12 20 12 20z" />
        </Svg>
      );
    case 'sparkle':
      return (
        <Svg {...common}>
          <Path d="M12 3l1.8 5L19 9.6 14 12l-2 5-2-5L5 9.6 10.2 8z" />
        </Svg>
      );
    case 'leaf':
      return (
        <Svg {...common}>
          <Path d="M20 4S16 16 4 20c0 0 4-12 16-16z" />
          <Path d="M4 20l8-8" />
        </Svg>
      );
    case 'moon':
      return (
        <Svg {...common}>
          <Path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z" />
        </Svg>
      );
    case 'sun':
      return (
        <Svg {...common}>
          <Circle cx={12} cy={12} r={4} />
          <Path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </Svg>
      );
    case 'droplet':
      return (
        <Svg {...common}>
          <Path d="M12 3s7 7 7 12a7 7 0 11-14 0c0-5 7-12 7-12z" />
        </Svg>
      );
    case 'foot':
      return (
        <Svg {...common}>
          <Path d="M9 21c-2 0-3-1.5-3-3s1-3 3-3 3 1.5 3 3 0 3-3 3z" />
          <Circle cx={7} cy={8} r={1.5} />
          <Circle cx={10} cy={5} r={1.5} />
          <Circle cx={13} cy={6} r={1.5} />
          <Circle cx={15.5} cy={9} r={1.5} />
        </Svg>
      );
    case 'wind':
      return (
        <Svg {...common}>
          <Path d="M3 8h11a3 3 0 100-6" />
          <Path d="M3 12h17a3 3 0 110 6" />
          <Path d="M3 16h7a3 3 0 010 6" />
        </Svg>
      );
    case 'lock':
      return (
        <Svg {...common}>
          <Rect x={5} y={11} width={14} height={10} rx={2} />
          <Path d="M8 11V8a4 4 0 018 0v3" />
        </Svg>
      );
    case 'photo':
      return (
        <Svg {...common}>
          <Rect x={3} y={5} width={18} height={14} rx={2} />
          <Circle cx={9} cy={11} r={1.6} fill={c} />
          <Path d="M21 17l-5-5-9 7" />
        </Svg>
      );
    case 'arrow-right':
      return (
        <Svg {...common}>
          <Line x1={5} y1={12} x2={19} y2={12} />
          <Polyline points="13 6 19 12 13 18" />
        </Svg>
      );
    case 'settings':
      return (
        <Svg {...common}>
          <Circle cx={12} cy={12} r={3} />
          <Path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 11-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 11-4 0v-.09a1.65 1.65 0 00-1-1.51 1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 11-2.83-2.83l.06-.06A1.65 1.65 0 005.5 15a1.65 1.65 0 00-1.51-1H3a2 2 0 110-4h.09a1.65 1.65 0 001.51-1 1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 112.83-2.83l.06.06A1.65 1.65 0 009 4.6a1.65 1.65 0 001-1.51V3a2 2 0 114 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 112.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82 1.65 1.65 0 001.51 1H21a2 2 0 110 4h-.09a1.65 1.65 0 00-1.51 1z" />
        </Svg>
      );
    case 'globe':
      return (
        <Svg {...common}>
          <Circle cx={12} cy={12} r={9} />
          <Path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18" />
        </Svg>
      );
    case 'shield':
      return (
        <Svg {...common}>
          <Path d="M12 22s7-3 7-10V5l-7-3-7 3v7c0 7 7 10 7 10z" />
        </Svg>
      );
    case 'briefcase':
      return (
        <Svg {...common}>
          <Rect x={3} y={7} width={18} height={13} rx={2} />
          <Path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2" />
        </Svg>
      );
    case 'list':
      return (
        <Svg {...common}>
          <Line x1={8} y1={6} x2={21} y2={6} />
          <Line x1={8} y1={12} x2={21} y2={12} />
          <Line x1={8} y1={18} x2={21} y2={18} />
          <Circle cx={4} cy={6} r={1} fill={c} />
          <Circle cx={4} cy={12} r={1} fill={c} />
          <Circle cx={4} cy={18} r={1} fill={c} />
        </Svg>
      );
    case 'mic':
      return (
        <Svg {...common}>
          <Rect x={9} y={3} width={6} height={12} rx={3} />
          <Path d="M5 11a7 7 0 0014 0M12 18v3" />
        </Svg>
      );
    case 'sparkles-2':
      return (
        <Svg {...common}>
          <Path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8" />
        </Svg>
      );
    case 'baby':
      return (
        <Svg {...common}>
          <Circle cx={12} cy={9} r={5} />
          <Path d="M9 9c1 1 5 1 6 0M9 13c1 1 5 1 6 0" />
          <Path d="M12 14v8M8 22h8" />
        </Svg>
      );
    case 'fork':
      return (
        <Svg {...common}>
          <Path d="M8 3v8a2 2 0 002 2v8M8 7h4M16 3v8M16 11a2 2 0 002 2v8" />
        </Svg>
      );
    case 'edit':
      return (
        <Svg {...common}>
          <Path d="M4 20h4l11-11-4-4L4 16v4z" />
        </Svg>
      );
    case 'pen':
      return (
        <Svg {...common}>
          <Path d="M4 20l4-1 12-12-3-3L5 16l-1 4z" />
        </Svg>
      );
    case 'cloud':
      return (
        <Svg {...common}>
          <Path d="M7 18a4 4 0 010-8 6 6 0 0111-1 4 4 0 011 8H7z" />
        </Svg>
      );
    case 'trophy':
      return (
        <Svg {...common}>
          <Path d="M8 4h8v6a4 4 0 11-8 0V4z" />
          <Path d="M16 6h3v2a3 3 0 01-3 3M8 6H5v2a3 3 0 003 3" />
          <Path d="M10 18h4v4h-4z" />
        </Svg>
      );
    case 'star':
      return (
        <Svg {...common}>
          <Polygon points="12 2 15 9 22 9.5 17 14.5 18.5 22 12 18.2 5.5 22 7 14.5 2 9.5 9 9" />
        </Svg>
      );
    default:
      return (
        <Svg {...common}>
          <Circle cx={12} cy={12} r={9} />
        </Svg>
      );
  }
}

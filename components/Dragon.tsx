import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
  cancelAnimation,
} from 'react-native-reanimated';
import Svg, {
  Circle,
  Defs,
  Ellipse,
  G,
  LinearGradient,
  Path,
  RadialGradient,
  Stop,
  Text as SvgText,
} from 'react-native-svg';

import { shadeHex } from '@/theme/tokens';

export type DragonState = 'happy' | 'excited' | 'sleep' | 'worried' | 'love';

type Props = {
  size?: number;
  color?: string;
  accent?: string;
  state?: DragonState;
  bob?: boolean;
};

export function Dragon({
  size = 140,
  color = '#51C0B8',
  accent = '#F6C9B4',
  state = 'happy',
  bob = false,
}: Props) {
  const dark = shadeHex(color, -22);
  const light = shadeHex(color, 18);
  const accentDark = shadeHex(accent, -18);
  const cheek = '#F6A8B4';

  const bodyId = `bodyGrad-${color.slice(1)}`;
  const bellyId = `bellyGrad-${accent.slice(1)}`;
  const wingId = `wingGrad-${color.slice(1)}`;

  const offset = useSharedValue(0);
  useEffect(() => {
    if (!bob) {
      offset.value = 0;
      return;
    }
    offset.value = withRepeat(
      withTiming(-6, { duration: 2000, easing: Easing.inOut(Easing.ease) }),
      -1,
      true,
    );
    return () => {
      cancelAnimation(offset);
    };
  }, [bob, offset]);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: offset.value }],
  }));

  return (
    <Animated.View style={[styles.glow, { width: size, height: size }, animStyle]}>
      <Svg viewBox="0 0 200 200" width={size} height={size}>
        <Defs>
          <LinearGradient id={bodyId} x1="50%" y1="0%" x2="50%" y2="100%">
            <Stop offset="0%" stopColor={light} />
            <Stop offset="100%" stopColor={color} />
          </LinearGradient>
          <LinearGradient id={bellyId} x1="50%" y1="0%" x2="50%" y2="100%">
            <Stop offset="0%" stopColor="#FFFFFF" stopOpacity={0.8} />
            <Stop offset="100%" stopColor={accent} />
          </LinearGradient>
          <RadialGradient id={wingId} cx="30%" cy="30%" rx="80%" ry="80%">
            <Stop offset="0%" stopColor={light} />
            <Stop offset="100%" stopColor={dark} />
          </RadialGradient>
        </Defs>

        {/* tail */}
        <Path
          d="M 60 150 Q 30 158 25 132 Q 20 110 38 108 Q 30 122 45 130 Q 52 138 60 150 Z"
          fill={dark}
          opacity={0.85}
        />

        {/* wings */}
        <G transform="translate(40 78)">
          <Path
            d="M 0 18 Q -22 -2 -38 12 Q -32 32 -10 38 Q 0 30 0 18 Z"
            fill={`url(#${wingId})`}
            stroke={dark}
            strokeWidth={1.5}
          />
          <Path d="M -28 14 Q -22 22 -14 30" stroke={light} strokeWidth={1.5} fill="none" opacity={0.7} />
        </G>
        <G transform="translate(160 78)">
          <Path
            d="M 0 18 Q 22 -2 38 12 Q 32 32 10 38 Q 0 30 0 18 Z"
            fill={`url(#${wingId})`}
            stroke={dark}
            strokeWidth={1.5}
          />
          <Path d="M 28 14 Q 22 22 14 30" stroke={light} strokeWidth={1.5} fill="none" opacity={0.7} />
        </G>

        {/* feet */}
        <Ellipse cx={80} cy={172} rx={13} ry={8} fill={dark} />
        <Ellipse cx={120} cy={172} rx={13} ry={8} fill={dark} />
        {[73, 80, 87, 113, 120, 127].map((cx, i) => (
          <Circle
            key={cx}
            cx={cx}
            cy={i === 1 || i === 4 ? 176 : 174}
            r={2.2}
            fill={accentDark}
            opacity={0.7}
          />
        ))}

        {/* body */}
        <Path
          d="M 100 50 C 60 50, 42 90, 50 130 C 56 162, 80 172, 100 172 C 120 172, 144 162, 150 130 C 158 90, 140 50, 100 50 Z"
          fill={`url(#${bodyId})`}
          stroke={dark}
          strokeWidth={1.5}
        />

        {/* belly */}
        <Ellipse cx={100} cy={130} rx={32} ry={32} fill={`url(#${bellyId})`} opacity={0.95} />
        <Path
          d="M 100 100 Q 102 130 100 158"
          stroke={accentDark}
          strokeWidth={1}
          fill="none"
          opacity={0.35}
        />

        {/* spikes */}
        <G fill={dark}>
          <Path d="M 100 46 L 96 36 L 100 38 L 104 36 Z" />
          <Path d="M 115 50 L 113 42 L 117 42 L 119 47 Z" />
          <Path d="M 85 50 L 81 47 L 87 42 L 87 50 Z" />
        </G>

        {/* cheeks */}
        {state !== 'sleep' && (
          <G opacity={0.65}>
            <Ellipse cx={68} cy={118} rx={9} ry={6} fill={cheek} />
            <Ellipse cx={132} cy={118} rx={9} ry={6} fill={cheek} />
          </G>
        )}

        <Eyes state={state} />
        <Mouth state={state} />
        <Extras state={state} />
      </Svg>
    </Animated.View>
  );
}

function Eyes({ state }: { state: DragonState }) {
  if (state === 'sleep') {
    return (
      <G fill="none" stroke="#1F2030" strokeWidth={2.5} strokeLinecap="round">
        <Path d="M 78 102 Q 84 108 90 102" />
        <Path d="M 110 102 Q 116 108 122 102" />
      </G>
    );
  }
  if (state === 'worried') {
    return (
      <G>
        <Path
          d="M 76 92 Q 84 88 92 92"
          stroke="#1F2030"
          strokeWidth={2.2}
          fill="none"
          strokeLinecap="round"
        />
        <Path
          d="M 108 92 Q 116 88 124 92"
          stroke="#1F2030"
          strokeWidth={2.2}
          fill="none"
          strokeLinecap="round"
        />
        <Ellipse cx={84} cy={106} rx={4.5} ry={6} fill="#1F2030" />
        <Ellipse cx={116} cy={106} rx={4.5} ry={6} fill="#1F2030" />
        <Circle cx={86} cy={104} r={1.5} fill="#fff" />
        <Circle cx={118} cy={104} r={1.5} fill="#fff" />
      </G>
    );
  }
  if (state === 'excited') {
    return (
      <G fill="none" stroke="#1F2030" strokeWidth={3} strokeLinecap="round">
        <Path d="M 78 100 Q 84 92 90 100" />
        <Path d="M 110 100 Q 116 92 122 100" />
      </G>
    );
  }
  if (state === 'love') {
    return (
      <G fill="#E89072">
        <Path d="M 84 100 m -5 -2 a 3 3 0 0 1 5 0 a 3 3 0 0 1 5 0 q 0 4 -5 8 q -5 -4 -5 -8 Z" />
        <Path d="M 116 100 m -5 -2 a 3 3 0 0 1 5 0 a 3 3 0 0 1 5 0 q 0 4 -5 8 q -5 -4 -5 -8 Z" />
      </G>
    );
  }
  return (
    <G>
      <Ellipse cx={84} cy={106} rx={5.5} ry={7} fill="#1F2030" />
      <Ellipse cx={116} cy={106} rx={5.5} ry={7} fill="#1F2030" />
      <Circle cx={86.5} cy={103} r={2.2} fill="#fff" />
      <Circle cx={118.5} cy={103} r={2.2} fill="#fff" />
      <Circle cx={83} cy={108} r={0.8} fill="#fff" />
      <Circle cx={115} cy={108} r={0.8} fill="#fff" />
    </G>
  );
}

function Mouth({ state }: { state: DragonState }) {
  if (state === 'sleep') {
    return (
      <Path
        d="M 96 134 Q 100 138 104 134"
        stroke="#1F2030"
        strokeWidth={1.8}
        fill="none"
        strokeLinecap="round"
      />
    );
  }
  if (state === 'worried') {
    return (
      <Path
        d="M 92 138 Q 100 132 108 138"
        stroke="#1F2030"
        strokeWidth={2}
        fill="none"
        strokeLinecap="round"
      />
    );
  }
  if (state === 'excited') {
    return (
      <G>
        <Path d="M 90 132 Q 100 146 110 132 Z" fill="#1F2030" />
        <Path d="M 95 138 Q 100 142 105 138" fill="#E89072" />
      </G>
    );
  }
  return (
    <G>
      <Path
        d="M 92 132 Q 100 142 108 132"
        stroke="#1F2030"
        strokeWidth={2.2}
        fill="none"
        strokeLinecap="round"
      />
      <Path
        d="M 96 138 Q 100 140 104 138"
        stroke="#E89072"
        strokeWidth={1.5}
        fill="none"
        strokeLinecap="round"
      />
    </G>
  );
}

function Extras({ state }: { state: DragonState }) {
  if (state === 'sleep') {
    return (
      <G fill="#393D9A" opacity={0.85}>
        <SvgText x={148} y={64} fontSize={22} fontWeight="400">
          z
        </SvgText>
        <SvgText x={160} y={46} fontSize={14} fontWeight="400">
          z
        </SvgText>
      </G>
    );
  }
  if (state === 'excited') {
    return (
      <G fill="#F2B559">
        <Path d="M 152 56 l 2 -8 l 2 8 l 8 2 l -8 2 l -2 8 l -2 -8 l -8 -2 z" />
        <Path d="M 38 70 l 1.5 -5 l 1.5 5 l 5 1.5 l -5 1.5 l -1.5 5 l -1.5 -5 l -5 -1.5 z" />
        <Path d="M 165 130 l 1.5 -5 l 1.5 5 l 5 1.5 l -5 1.5 l -1.5 5 l -1.5 -5 l -5 -1.5 z" />
      </G>
    );
  }
  if (state === 'love') {
    return (
      <G fill="#E89072">
        <Path d="M 148 60 m -5 -2 a 4 4 0 0 1 5 0 a 4 4 0 0 1 5 0 q 0 5 -5 9 q -5 -4 -5 -9 Z" />
        <Path d="M 40 80 m -3 -1 a 2.5 2.5 0 0 1 3 0 a 2.5 2.5 0 0 1 3 0 q 0 3 -3 6 q -3 -3 -3 -6 Z" />
      </G>
    );
  }
  return <View />;
}

const styles = StyleSheet.create({
  glow: {
    shadowColor: '#393D9A',
    shadowOpacity: 0.25,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 6,
    boxShadow: '0 8px 16px rgba(57,61,154,0.25)',
  },
});

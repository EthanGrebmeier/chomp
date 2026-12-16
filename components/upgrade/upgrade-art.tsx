import { Image, StyleSheet, Text, View } from 'react-native';
import Svg, { G, Path } from 'react-native-svg';

// Static version of the Chomp 2.0 Welcome illustration.
const letters = [
  { letter: 'C', angle: -34 },
  { letter: 'h', angle: -18.5 },
  { letter: 'o', angle: -3 },
  { letter: 'm', angle: 14.5 },
  { letter: 'p', angle: 33 },
].map(({ letter, angle }) => {
  const radians = (angle * Math.PI) / 180;
  return {
    letter,
    left: 0.5 + Math.sin(radians) * 0.58 - 0.14,
    top: 0.74 - Math.cos(radians) * 0.58 - 0.15,
    rotate: `${angle - (letter === 'p' ? 10 : 0)}deg` as `${number}deg`,
  };
});

export function UpgradeArt({ width, font }: { width: number; font?: string }) {
  const scale = width / 360;
  const size = 276 * scale;
  return (
    <View style={{ width, height: 320 * scale }} accessibilityElementsHidden>
      <Svg width={width} height={320 * scale} viewBox="0 0 360 320">
        <G
          fill="none"
          stroke="#fff4d9"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <Path
            strokeWidth={3.2}
            d="M44 47 L47 55 52 58 60 59 53 63 50 67 49 76 45 68 41 64 34 63 41 59 44 54 44 47
                 M315 40 l-4 13 -2 14 M299 46 l12 8 11 6 M298 59 l13 -5 13 -6
                 M329 234 l1 7 4 4 6 2 -6 1 -5 4 -3 6 -1 -8 -7 -6 6 -1 3 -3 2 -6
                 M32 234 l4 20 M25 241 l18 7 M26 251 l15 -14
                 M130 276 l-3 16 M120 282 l16 4"
          />
          <G transform="translate(54 155) rotate(-18) scale(0.72) translate(-50 -50)">
            <Path
              strokeWidth={5.6}
              d="M38 27 L31 26 28 27 24 27 19 30 14 35 11 40 9 44 8 51 9 56
      M10 62 L12 68 15 71 18 76 24 81 29 84 36 87 42 87 46 89 53 88
        58 89 66 87 73 84 77 80 82 77 87 70 89 64 92 58 91 52 92 48
        90 41 86 36 84 33 78 29 73 28 63 28
      M49 26 L48 18 46 14 41 10
      M30 17 L37 19 47 25 40 30 34 37 43 34 49 30 53 36 60 40 57 33
        54 26 61 21 68 19"
            />
            <Path strokeWidth={3.8} d="M20 56 L20 50 22 46 25 43" />
          </G>
          <G transform="translate(308 153) rotate(-16) scale(0.78) translate(-50 -50)">
            <Path
              strokeWidth={5.6}
              d="M60 33 L56 31 49 30 43 32 38 37 35 43 31 48 28 54 23 61 19 70
        15 76 11 86 10 91 14 91 22 88 27 85 36 81 40 78 47 75 55 69
        60 67 65 62 70 58 73 52 72 47 70 42 67 39 62 35
      M59 32 L54 24 52 19 53 15 56 12 61 13 64 18 66 24 68 15 72 9 76 7
        80 9 81 13 79 20 76 26 84 22 90 22 93 26 91 30 86 33 76 35 67 39"
            />
            <Path
              strokeWidth={3.8}
              d="M36 42 l6 3 4 5 M24 61 l5 3 2 3 M56 68 l-3 -6 -5 -4"
            />
          </G>
          <G transform="translate(89 252) rotate(16) scale(0.78) translate(-50 -50)">
            <Path
              strokeWidth={5.6}
              d="M24 32 L25 25 30 19 34 15 42 12 47 12 53 13 59 17 63 22 67 27
        73 30 82 32 88 36 92 42 93 49 92 54 88 61 83 66 81 71 79 78
        75 84 70 87 63 89 58 89 52 87 45 83 39 81 30 81 23 82 16 80
        11 76 8 70 7 65 9 58 12 54 18 49 21 45 23 39
      M42 34 L49 32 55 32 61 35 66 40 68 45 69 52 67 59 63 64 58 67
        51 69 44 68 39 66 34 61 31 55 31 49 32 44 36 39"
            />
            <Path strokeWidth={3.8} d="M40 50 L41 46 44 43" />
          </G>
          <G transform="translate(281 252) rotate(-12) scale(0.8) translate(-50 -50)">
            <Path
              strokeWidth={5.6}
              d="M20 50 L25 41 32 34 36 32 42 25 49 21 55 16 65 12 71 9
        79 8 85 10 89 14 91 21 90 29 87 35 85 41 80 47 77 53
        70 60 67 64 60 69 55 74 49 77 42 82 33 86 28 89 20 91
        14 90 10 87 8 82 8 75 11 69 12 65 17 56
      M24 44 L31 45 37 49 42 56 M41 28 L47 30 51 33 56 40
      M59 16 L65 19 69 22 72 27"
            />
            <Path strokeWidth={3.8} d="M27 78 l6 -3 6 -5 M45 67 l3 -3" />
          </G>
        </G>
      </Svg>
      <View
        style={{
          position: 'absolute',
          left: 42 * scale,
          top: 13 * scale,
          width: size,
          height: size,
        }}
      >
        <Image
          source={require('../../assets/images/splash-icon.png')}
          resizeMode="contain"
          style={{
            position: 'absolute',
            width: size * 0.42,
            height: size * 0.48,
            left: size * 0.29,
            top: size * 0.39,
            tintColor: '#fff4d9',
          }}
        />
        {letters.map(({ letter, left, top, rotate }) => (
          <Text
            key={letter}
            allowFontScaling={false}
            style={[
              styles.letter,
              {
                fontFamily: font,
                left: size * left,
                top: size * top,
                width: size * 0.28,
                fontSize: size * 0.22,
                lineHeight: size * 0.3,
                transform: [{ rotate }],
              },
            ]}
          >
            {letter}
          </Text>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  letter: {
    position: 'absolute',
    textAlign: 'center',
    color: '#fff4d9',
    letterSpacing: -0.6,
  },
});

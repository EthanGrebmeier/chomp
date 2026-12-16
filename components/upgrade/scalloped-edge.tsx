import Svg, { Path } from 'react-native-svg';

export function ScallopedEdge() {
  return (
    <Svg
      width="100%"
      height={22}
      viewBox="0 0 360 22"
      preserveAspectRatio="none"
      style={{ marginTop: -1 }}
    >
      <Path
        fill="#3344e0"
        d="M0 0H360V3Q337.5 37 315 3Q292.5 37 270 3Q247.5 37 225 3Q202.5 37 180 3Q157.5 37 135 3Q112.5 37 90 3Q67.5 37 45 3Q22.5 37 0 3Z"
      />
    </Svg>
  );
}

import type { ColorValue } from "react-native";
import Svg, { Path } from "react-native-svg";
import { withUniwind } from "uniwind";

const ThemedPath = withUniwind(Path);

export function T3Wordmark(props: {
  readonly height: number;
  readonly color?: ColorValue;
  readonly colorClassName?: string;
}) {
  const aspectRatio = 96 / 44;
  return (
    <Svg
      accessibilityLabel="T67"
      height={props.height}
      width={props.height * aspectRatio}
      viewBox="16 43 96 44"
    >
      <ThemedPath
        d="M16 43H46V53H36V87H25V53H16ZM80 43V53H65Q60 53 60 59V60H71Q81 60 81 70V77Q81 87 71 87H59Q49 87 49 77V59Q49 43 65 43ZM60 69V77H70V69ZM84 43H112V53L98 87H86L100 53H84Z"
        color={props.color}
        colorClassName={props.colorClassName}
        fill="currentColor"
      />
    </Svg>
  );
}

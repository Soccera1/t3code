import type { SVGProps } from "react";

export function T3Wordmark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} viewBox="16 43 96 44" xmlns="http://www.w3.org/2000/svg">
      <g fill="currentColor">
        <path d="M16 43H46V53H36V87H25V53H16Z" />
        <path
          className="six"
          d="M80 43V53H65Q60 53 60 59V60H71Q81 60 81 70V77Q81 87 71 87H59Q49 87 49 77V59Q49 43 65 43ZM60 69V77H70V69Z"
        />
        <path className="seven" d="M84 43H112V53L98 87H86L100 53H84Z" />
      </g>
    </svg>
  );
}

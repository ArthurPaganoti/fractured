import type { SVGProps } from "react";

export default function ZabbixIcon(properties: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...properties}>
      <path
        fillRule="evenodd"
        d="M0 0h24v24H0Zm5.5 4.5v3h8.4L5 16.9v2.6h13.5v-3H9.6l8.9-9.4V4.5Z"
      />
    </svg>
  );
}

import type { SVGProps } from "react";

export default function ValkeyIcon(properties: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...properties}>
      <path
        fillRule="evenodd"
        d="m12 0 10.4 6v12L12 24 1.6 18V6Zm0 4.2a4.3 4.3 0 0 0-1.6 8.3v7.3L12 21l1.6-1.2v-1.6l-1.1-1 1.1-1v-1.3l-1.1-1 1.1-1v-.4A4.3 4.3 0 0 0 12 4.2m0 2.3a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6"
      />
    </svg>
  );
}

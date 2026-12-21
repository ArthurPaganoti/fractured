import type { SVGProps } from "react";

export default function LinkedinIcon(properties: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...properties}>
      <path
        fillRule="evenodd"
        d="M3.5 0h17A3.5 3.5 0 0 1 24 3.5v17a3.5 3.5 0 0 1-3.5 3.5h-17A3.5 3.5 0 0 1 0 20.5v-17A3.5 3.5 0 0 1 3.5 0m1.7 9.2v10h3.2v-10Zm1.6-5.1a1.85 1.85 0 1 0 0 3.7 1.85 1.85 0 0 0 0-3.7m3.9 5.1v10h3.2V14c0-1.5.5-2.4 1.8-2.4 1.2 0 1.6.9 1.6 2.3v5.3h3.2v-6c0-2.9-1.4-4.3-3.8-4.3-1.4 0-2.3.6-2.8 1.4V9.2Z"
      />
    </svg>
  );
}

import type { SVGProps } from "react";

export default function MailIcon(properties: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...properties}>
      <path
        fillRule="evenodd"
        d="M0 3.5h24v17H0ZM2.6 6l9.4 7.1L21.4 6Zm19 2.6L12 15.8 2.4 8.6V18h19.2Z"
      />
    </svg>
  );
}

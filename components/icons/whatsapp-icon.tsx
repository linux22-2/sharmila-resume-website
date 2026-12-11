import * as React from "react";

function WhatsAppIcon(props: React.SVGProps<SVGSVGElement> | undefined) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="80"
      height="80"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="icon icon-tabler mb-4 icons-tabler-filled icon-tabler-brand-whatsapp"
      {...props}
    >
      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
      <path d="M12 2a10 10 0 0 1 8.59 15.13l1.39 4.53a1 1 0 0 1 -1.24 1.24l-4.53 -1.39a10 10 0 1 1 -4.21 -19.51zm-3.66 6.22a1.1 1.1 0 0 0 -.8 .42a3.34 3.34 0 0 0 -.54 2.02c0 1.48 .69 2.95 1.88 4.28c1.19 1.33 2.75 2.28 4.4 2.68a3.23 3.23 0 0 0 2.04 -.13a1.1 1.1 0 0 0 .62 -.67l.31 -.84a1 1 0 0 0 -.45 -1.23l-1.56 -.82a1 1 0 0 0 -1.16 .19l-.52 .54a.4 .4 0 0 1 -.51 .05a7.2 7.2 0 0 1 -2.35 -2.12a.4 .4 0 0 1 .02 -.51l.5 -.56a1 1 0 0 0 .12 -1.17l-.92 -1.51a1 1 0 0 0 -.86 -.46z" />
    </svg>
  );
}

export default WhatsAppIcon;
"use client";

import { getCalApi } from "@calcom/embed-react";
import { useEffect } from "react";

const CAL_LINK = "tlhalefangntshilane/30min";
const CAL_CONFIG = {
  layout: "month_view",
  useSlotsViewOnSmallScreen: "true",
} as const;

let calInitialized = false;

export default function CalFloatingButton() {
  useEffect(() => {
    if (calInitialized) return;
    calInitialized = true;

    (async function () {
      const cal = await getCalApi({ namespace: "30min" });
      cal("ui", { hideEventTypeDetails: false, layout: "month_view" });
    })();
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-[90] print:hidden">
      <button
        type="button"
        data-cal-link={CAL_LINK}
        data-cal-namespace="30min"
        data-cal-config={JSON.stringify(CAL_CONFIG)}
        className="relative inline-flex h-10 md:h-12 overflow-hidden rounded-lg p-[1px] focus:outline-none"
      >
        <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]" />
        <span className="inline-flex h-full w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-slate-950 px-7 text-sm font-medium text-white backdrop-blur-3xl">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            className="shrink-0"
          >
            <path d="M0 0h24v24H0z" fill="none" />
            <g fill="none">
              <path
                fill="currentColor"
                d="m3 7.66l.01-.36a4 4 0 0 1 3.84-3.84h10.28a4 4 0 0 1 3.85 4.2v.09a1 1 0 0 1-.96.96H3.96a1 1 0 0 1-.95-.96z"
                opacity=".2"
              />
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="M11 3.46h1.98c3.77 0 5.66 0 6.83 1.17s1.17 3.06 1.17 6.83v1.97c0 3.77 0 5.66-1.17 6.83s-3.06 1.17-6.83 1.17H11c-3.77 0-5.66 0-6.83-1.17S3 17.2 3 13.43v-1.97C3 7.69 3 5.8 4.18 4.63S7.24 3.46 11 3.46m-3.32-1.7v3.4m8.68-3.4v3.4m4.2 3.54H3.83m7.09 4.07h5.98m-5.98 4.17h5.98"
              />
              <path
                fill="currentColor"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="M7.52 13.2a.43.43 0 1 1 0-.87a.43.43 0 0 1 0 .87m0 4.17a.43.43 0 1 1 0-.87a.43.43 0 0 1 0 .87"
              />
            </g>
          </svg>
          Book my Cal
        </span>
      </button>
    </div>
  );
}

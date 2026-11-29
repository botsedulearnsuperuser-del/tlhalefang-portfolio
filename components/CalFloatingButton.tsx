"use client";

import { getCalApi } from "@calcom/embed-react";
import { useEffect } from "react";

let calInitialized = false;

export default function CalFloatingButton() {
  useEffect(() => {
    if (calInitialized) return;
    calInitialized = true;

    (async function () {
      const cal = await getCalApi({ namespace: "30min" });
      cal("floatingButton", {
        calLink: "tlhalefangntshilane/30min",
        config: {
          layout: "month_view",
          useSlotsViewOnSmallScreen: "true",
        },
      });
      cal("ui", { hideEventTypeDetails: false, layout: "month_view" });
    })();
  }, []);

  return null;
}

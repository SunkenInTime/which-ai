import type { VariantModule } from "@/lib/gallery-types";
import { StaticHtmlPageView } from "@/components/gallery/static-html-page";
import page1 from "@/variants/with-juice/gpt-6.2-astra/source/1/page";
import page2 from "@/variants/with-juice/gpt-6.2-astra/source/2/page";
import page3 from "@/variants/with-juice/gpt-6.2-astra/source/3/page";
import page4 from "@/variants/with-juice/gpt-6.2-astra/source/4/page";
import page5 from "@/variants/with-juice/gpt-6.2-astra/source/5/page";
import "@/generated/scoped-variant-css/with-juice/gpt-6.2-astra/source/1/page.css";
import "@/generated/scoped-variant-css/with-juice/gpt-6.2-astra/source/2/page.css";
import "@/generated/scoped-variant-css/with-juice/gpt-6.2-astra/source/3/page.css";
import "@/generated/scoped-variant-css/with-juice/gpt-6.2-astra/source/4/page.css";
import "@/generated/scoped-variant-css/with-juice/gpt-6.2-astra/source/5/page.css";

const pages = { "1": page1, "2": page2, "3": page3, "4": page4, "5": page5 } as const;

const variant: VariantModule = {
  render({ iteration }) {
    return <StaticHtmlPageView key={iteration} page={pages[iteration]} iteration={iteration} />;
  },
};

export default variant;

import type { VariantModule } from "@/lib/gallery-types";
import { StaticHtmlPageView } from "@/variants/without-design-skill/juice-1/static-html-page";
import page1 from "@/variants/without-design-skill/juice-1/source/1/page";
import page2 from "@/variants/without-design-skill/juice-1/source/2/page";
import page3 from "@/variants/without-design-skill/juice-1/source/3/page";
import page4 from "@/variants/without-design-skill/juice-1/source/4/page";
import page5 from "@/variants/without-design-skill/juice-1/source/5/page";
import "@/generated/scoped-variant-css/without-design-skill/juice-1/source/1/page.css";
import "@/generated/scoped-variant-css/without-design-skill/juice-1/source/2/page.css";
import "@/generated/scoped-variant-css/without-design-skill/juice-1/source/3/page.css";
import "@/generated/scoped-variant-css/without-design-skill/juice-1/source/4/page.css";
import "@/generated/scoped-variant-css/without-design-skill/juice-1/source/5/page.css";

const pages = { "1": page1, "2": page2, "3": page3, "4": page4, "5": page5 } as const;

const variant: VariantModule = {
  render({ iteration }) {
    return <StaticHtmlPageView key={iteration} page={pages[iteration]} iteration={iteration} />;
  },
};

export default variant;

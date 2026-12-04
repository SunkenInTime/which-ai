import type { VariantModule } from "@/lib/gallery-types";
import Page1 from "@/variants/with-juice/fable-5.2/source/app/1/page";
import Page2 from "@/variants/with-juice/fable-5.2/source/app/2/page";
import Page3 from "@/variants/with-juice/fable-5.2/source/app/3/page";
import Page4 from "@/variants/with-juice/fable-5.2/source/app/4/page";
import Page5 from "@/variants/with-juice/fable-5.2/source/app/5/page";
// Each page's styles.css, scoped to that page by scripts/import-static-html.mjs (docs/benchmarks/with-juice).
import "@/generated/scoped-variant-css/with-juice/fable-5.2/source/1/page.css";
import "@/generated/scoped-variant-css/with-juice/fable-5.2/source/2/page.css";
import "@/generated/scoped-variant-css/with-juice/fable-5.2/source/3/page.css";
import "@/generated/scoped-variant-css/with-juice/fable-5.2/source/4/page.css";
import "@/generated/scoped-variant-css/with-juice/fable-5.2/source/5/page.css";

const pages = { "1": Page1, "2": Page2, "3": Page3, "4": Page4, "5": Page5 } as const;

// Each page was its own root layout (<html><body>{page}</body></html>); these two divs stand in for <html> and <body>,
// where page.css put their rules. The layouts' design switcher isn't rendered: the gallery has its own.
const variant: VariantModule = {
  render({ iteration }) {
    const Page = pages[iteration];
    return (
      <div key={iteration} data-source-html={iteration}>
        <div data-source-body="">
          <Page />
        </div>
      </div>
    );
  },
};

export default variant;

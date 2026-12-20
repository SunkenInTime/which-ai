import type { VariantModule } from "@/lib/gallery-types";
import RootLayout from "@/variants/with-design-skill/gemini-helium/source/app/layout";
import Layout1 from "@/variants/with-design-skill/gemini-helium/source/app/1/layout";
import Layout2 from "@/variants/with-design-skill/gemini-helium/source/app/2/layout";
import Layout3 from "@/variants/with-design-skill/gemini-helium/source/app/3/layout";
import Layout4 from "@/variants/with-design-skill/gemini-helium/source/app/4/layout";
import Layout5 from "@/variants/with-design-skill/gemini-helium/source/app/5/layout";
import Page1 from "@/variants/with-design-skill/gemini-helium/source/app/1/page";
import Page2 from "@/variants/with-design-skill/gemini-helium/source/app/2/page";
import Page3 from "@/variants/with-design-skill/gemini-helium/source/app/3/page";
import Page4 from "@/variants/with-design-skill/gemini-helium/source/app/4/page";
import Page5 from "@/variants/with-design-skill/gemini-helium/source/app/5/page";

const pages = {
  "1": [Layout1, Page1],
  "2": [Layout2, Page2],
  "3": [Layout3, Page3],
  "4": [Layout4, Page4],
  "5": [Layout5, Page5],
} as const;

const variant: VariantModule = {
  render({ iteration }) {
    const [Layout, Page] = pages[iteration];
    return (
      <RootLayout>
        <Layout>
          <Page />
        </Layout>
      </RootLayout>
    );
  },
};

export default variant;

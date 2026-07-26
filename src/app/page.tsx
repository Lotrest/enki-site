import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Pricing } from "@/components/sections/Pricing";
import { Advantages } from "@/components/sections/Advantages";
import { Documents } from "@/components/sections/Documents";
import { Articles } from "@/components/sections/Articles";
import { Memberships } from "@/components/sections/Memberships";
import { Contacts } from "@/components/sections/Contacts";
import { JsonLd } from "@/components/JsonLd";
import { organizationJsonLd } from "@/lib/seo";

export default function Home() {
  return (
    <>
      <JsonLd data={organizationJsonLd()} />
      <Hero />
      <About />
      <Services />
      <Pricing />
      <Contacts />
      <Advantages />
      <Documents />
      <Articles />
      <Memberships />
    </>
  );
}

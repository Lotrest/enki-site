import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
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
      <Services />
      <Contacts />
      <Advantages />
      <Documents />
      <Articles />
      <Memberships />
    </>
  );
}

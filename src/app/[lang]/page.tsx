import { notFound } from "next/navigation";
import { getDictionary, isValidLocale } from "@/i18n";
import { StructuredData } from "@/components/StructuredData";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { WhyNow } from "@/components/WhyNow";
import { Services } from "@/components/Services";
import { PhotoEstimate } from "@/components/PhotoEstimate";
import { Process } from "@/components/Process";
import { CasesSection } from "@/components/CasesSection";
import { MasterProfile } from "@/components/MasterProfile";
import { B2BSection } from "@/components/B2BSection";
import { ReviewsSection } from "@/components/ReviewsSection";
import { FaqSection } from "@/components/FaqSection";
import { ContactsSection } from "@/components/ContactsSection";
import { Footer } from "@/components/Footer";
import { StickyMobileBar } from "@/components/StickyMobileBar";

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) {
    notFound();
  }

  const dict = getDictionary(lang);

  return (
    <>
      <StructuredData lang={lang} dict={dict} />
      <Header lang={lang} dict={dict} />
      <main>
        <Hero lang={lang} dict={dict} />
        <WhyNow dict={dict} />
        <Services dict={dict} />
        <PhotoEstimate dict={dict} />
        <Process dict={dict} />
        <CasesSection dict={dict} />
        <MasterProfile dict={dict} />
        <B2BSection dict={dict} />
        <ReviewsSection dict={dict} />
        <FaqSection dict={dict} />
        <ContactsSection lang={lang} dict={dict} />
      </main>
      <Footer lang={lang} dict={dict} />
      <StickyMobileBar dict={dict} />
    </>
  );
}

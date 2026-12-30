import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Legal } from "@/components/legal";
import { isLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { LEGAL_NAME } from "@/lib/site";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const l = isLocale(locale) ? locale : "de";
  return pageMeta(
    l,
    l === "en" ? "Imprint" : "Impressum",
    l === "en"
      ? `${LEGAL_NAME}, Munich, Germany. Information and enquiry service for loose diamonds.`
      : `${LEGAL_NAME}, München, Deutschland. Informations- und Anfrageangebot für lose Diamanten.`,
    "/impressum",
  );
}

export default async function ImpressumPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  if (locale === "en") {
    return (
      <Legal title="Imprint">
        <h2>Provider</h2>
        <p>{LEGAL_NAME}<br />Munich<br />Germany</p>
        <p>Email: <a href="mailto:info@fatlum.diamonds">info@fatlum.diamonds</a></p>
        <p>This website (Fatlum Diamonds) is an information and enquiry service for loose diamonds from {LEGAL_NAME} in Munich.</p>
        <h2>Contact</h2>
        <p>For enquiries, notices and complaints, please write to <a href="mailto:info@fatlum.diamonds">info@fatlum.diamonds</a>.</p>
        <h2>Dispute resolution</h2>
        <p>{LEGAL_NAME} is not obliged to take part in dispute resolution proceedings before a consumer arbitration board. Please send enquiries and complaints to <a href="mailto:info@fatlum.diamonds">info@fatlum.diamonds</a>.</p>
      </Legal>
    );
  }
  return (
    <Legal title="Impressum">
      <h2>Anbieter</h2>
      <p>{LEGAL_NAME}<br />München<br />Deutschland</p>
      <p>E-Mail: <a href="mailto:info@fatlum.diamonds">info@fatlum.diamonds</a></p>
      <p>Diese Website (Fatlum Diamonds) ist ein Informations- und Anfrageangebot für lose Diamanten von {LEGAL_NAME} in München.</p>
      <h2>Kontakt</h2>
      <p>Für Anfragen, Mitteilungen und Beschwerden schreiben Sie bitte an <a href="mailto:info@fatlum.diamonds">info@fatlum.diamonds</a>.</p>
      <h2>Streitschlichtung</h2>
      <p>{LEGAL_NAME} ist nicht verpflichtet, an einem Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen. Anfragen und Beschwerden richten Sie bitte an <a href="mailto:info@fatlum.diamonds">info@fatlum.diamonds</a>.</p>
    </Legal>
  );
}
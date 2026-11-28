import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Legal } from "@/components/legal";
import { isLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const l = isLocale(locale) ? locale : "de";
  return pageMeta(
    l,
    l === "en" ? "Terms and conditions" : "Allgemeine Geschäftsbedingungen",
    l === "en"
      ? "Terms for the Fatlum Diamonds website and for enquiries to Fatlum in Munich."
      : "Bedingungen für die Website Fatlum Diamonds und für Anfragen an Fatlum in München.",
    "/agb",
  );
}

export default async function TermsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  if (locale === "en") {
    return (
      <Legal title="Terms and conditions">
        <h2>1. Scope</h2>
        <p>These terms apply to the use of the Fatlum Diamonds website and to enquiries sent through it to Fatlum, Munich, and, where agreed, to contracts for loose diamonds subsequently concluded with Fatlum. Any conflicting terms of the customer apply only if Fatlum has expressly agreed to them.</p>
        <h2>2. No contract is concluded through the website</h2>
        <p>The website is for information and for non-binding enquiries. Stone presentations, filters, comparison and an enquiry labelled as a reservation are non-binding and do not constitute an offer. No selling prices are shown for the stones. A request list or a message sent through the contact form is not an order, not a binding reservation, and does not form a contract. Nothing is paid on this website, and no contract is concluded on it.</p>
        <h2>3. Example stones</h2>
        <p>Stones marked as examples, for instance with the EXAMPLE label, with item numbers in the FD-EX- series or with sample certificate numbers, are sample data. They are not an offer and not goods that can be bought or reserved with binding effect through this website.</p>
        <h2>4. Offer and contract</h2>
        <p>Fatlum answers enquiries with an individual offer, which is in principle non-binding, or with a note on the next steps. A contract is formed only when Fatlum expressly accepts an order, or when the customer accepts a binding offer from Fatlum in the manner stated in that offer, for example by email. The offer states the stone, the certificate, the price and the delivery. Until then, either side may end the enquiry without giving reasons.</p>
        <h2>5. Prices</h2>
        <p>The binding price, any surcharges and the VAT treatment appear only in the individual offer. No selling prices are shown on the website.</p>
        <h2>6. Payment</h2>
        <p>There is no payment on this website. The method of payment, due date and other payment terms are agreed in the individual contract.</p>
        <h2>7. Delivery and collection</h2>
        <p>Goods are delivered by insured shipment or collected in Munich by appointment, as stated in the offer. There is no sale without an appointment. Delivery times are those stated in the offer.</p>
        <h2>8. Retention of title</h2>
        <p>The goods remain Fatlum’s property until they have been paid for in full.</p>
        <h2>9. Withdrawal</h2>
        <p>Using the website, comparing stones or sending an enquiry does not form a contract, and no right of withdrawal arises from that alone. If a distance contract is later concluded, Fatlum will provide any required information on the right of withdrawal with the offer or the contract confirmation. The individual offer is decisive.</p>
        <h2>10. Liability</h2>
        <p>Fatlum’s liability for intent and gross negligence, for injury to life, body or health, and under the German Product Liability Act remains unaffected. Otherwise Fatlum is liable only for a breach of material contractual duties, and only for the damage that is typically foreseeable.</p>
        <h2>11. Final provisions</h2>
        <p>The law of the Federal Republic of Germany applies, excluding the UN Convention on Contracts for the International Sale of Goods. Mandatory consumer-protection rules of the country in which the customer is habitually resident remain unaffected. If the customer is a merchant, a legal entity under public law or a special public-law fund, the courts in Munich have jurisdiction, where the law allows it.</p>
        <p>If any provision is invalid, the remainder of the contract stays in effect.</p>
      </Legal>
    );
  }
  return (
    <Legal title="Allgemeine Geschäftsbedingungen">
      <h2>1. Geltungsbereich</h2>
      <p>Diese Bedingungen gelten für die Nutzung der Website Fatlum Diamonds und für Anfragen, die über diese Website an Fatlum, München, gerichtet werden, sowie – soweit vereinbart – für Verträge über lose Diamanten, die anschließend mit Fatlum geschlossen werden. Abweichende Bedingungen des Kunden gelten nur, wenn Fatlum ihnen ausdrücklich zugestimmt hat.</p>
      <h2>2. Kein Vertragsschluss über die Website</h2>
      <p>Die Website dient der Information und der unverbindlichen Anfrage. Darstellungen von Steinen, Filter, Vergleich und eine als Reservierung bezeichnete Anfrage sind unverbindlich und stellen kein Angebot dar. Für die Steine werden keine Verkaufspreise angezeigt. Eine Anfrageliste oder eine Nachricht über das Kontaktformular ist keine Bestellung, keine verbindliche Reservierung und führt nicht zum Vertragsschluss. Auf dieser Website wird nicht gezahlt und kein Vertrag geschlossen.</p>
      <h2>3. Beispielsteine</h2>
      <p>Steine, die als Beispiel gekennzeichnet sind, etwa mit der Kennzeichnung EXAMPLE, mit Artikelnummern der Reihe FD-EX- oder mit Beispiel-Zertifikatsnummern, sind Musterdaten. Sie sind kein Angebot und keine Ware, die über diese Website gekauft oder verbindlich reserviert werden kann.</p>
      <h2>4. Angebot und Vertrag</h2>
      <p>Fatlum beantwortet Anfragen mit einem individuellen, grundsätzlich unverbindlichen Angebot oder mit einer Mitteilung zu den weiteren Schritten. Ein Vertrag kommt erst zustande, wenn Fatlum eine Bestellung ausdrücklich annimmt oder der Kunde ein verbindliches Angebot von Fatlum in der dort genannten Form annimmt, etwa per E-Mail. Das Angebot nennt den Stein, das Zertifikat, den Preis und die Lieferung. Bis dahin kann jede Seite die Anfrage ohne Angabe von Gründen beenden.</p>
      <h2>5. Preise</h2>
      <p>Verbindliche Preise, etwaige Zuschläge und die umsatzsteuerliche Behandlung ergeben sich ausschließlich aus dem individuellen Angebot. Auf der Website stehen keine Verkaufspreise.</p>
      <h2>6. Zahlung</h2>
      <p>Auf dieser Website findet keine Zahlung statt. Zahlungsart, Fälligkeit und sonstige Zahlungsbedingungen werden im jeweiligen Vertrag vereinbart.</p>
      <h2>7. Lieferung und Abholung</h2>
      <p>Die Lieferung erfolgt durch versicherten Versand oder durch Abholung in München nach Vereinbarung eines Termins, wie es im Angebot festgehalten ist. Ein Verkauf ohne Termin findet nicht statt. Lieferzeiten ergeben sich aus dem Angebot.</p>
      <h2>8. Eigentumsvorbehalt</h2>
      <p>Die Ware bleibt bis zur vollständigen Zahlung Eigentum von Fatlum.</p>
      <h2>9. Widerruf</h2>
      <p>Durch die Nutzung der Website, einen Vergleich oder das Absenden einer Anfrage kommt kein Vertrag zustande; ein Widerrufsrecht entsteht dadurch nicht. Wird später ein Fernabsatzvertrag geschlossen, teilt Fatlum die gegebenenfalls erforderliche Widerrufsbelehrung mit dem Angebot oder der Vertragsbestätigung mit. Maßgeblich ist das individuelle Angebot.</p>
      <h2>10. Haftung</h2>
      <p>Die Haftung von Fatlum für Vorsatz und grobe Fahrlässigkeit, für Schäden aus der Verletzung des Lebens, des Körpers oder der Gesundheit und nach dem Produkthaftungsgesetz bleibt unberührt. Im Übrigen haftet Fatlum nur bei Verletzung wesentlicher Vertragspflichten, begrenzt auf den typischerweise vorhersehbaren Schaden.</p>
      <h2>11. Schlussbestimmungen</h2>
      <p>Es gilt das Recht der Bundesrepublik Deutschland unter Ausschluss des UN-Kaufrechts. Zwingende Verbraucherschutzvorschriften des Staates, in dem der Kunde seinen gewöhnlichen Aufenthalt hat, bleiben unberührt. Ist der Kunde Kaufmann, eine juristische Person des öffentlichen Rechts oder ein öffentlich-rechtliches Sondervermögen, ist – soweit gesetzlich zulässig – München Gerichtsstand.</p>
      <p>Sollte eine Bestimmung unwirksam sein, bleibt der übrige Vertrag wirksam.</p>
    </Legal>
  );
}

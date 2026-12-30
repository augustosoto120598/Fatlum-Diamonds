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
    l === "en" ? "Privacy policy" : "Datenschutzerklärung",
    l === "en"
      ? "Privacy notice for enquiries to Fatlum Diamonds."
      : "Datenschutzhinweise für Anfragen bei Fatlum Diamonds.",
    "/datenschutz",
  );
}

export default async function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  if (locale === "en") {
    return (
      <Legal title="Privacy policy">
        <h2>1. Controller</h2>
        <p>The controller for the processing of personal data on this website (Fatlum Diamonds) is:</p>
        <p>{LEGAL_NAME}<br />Munich<br />Germany<br />Email: <a href="mailto:info@fatlum.diamonds">info@fatlum.diamonds</a></p>
        <h2>2. Overview</h2>
        <p>This website provides information about loose diamonds and accepts non-binding enquiries, including an enquiry labelled as a reservation. There is no online purchase, no payment, and no selling prices are shown. Comparing selected stones and sending a reservation request are also non-binding and do not form a contract.</p>
        <h2>3. Enquiries and contact form</h2>
        <p>You can send us a message or a diamond enquiry through the contact form and the request list. We collect:</p>
        <ul>
          <li>required details: name, email address, consent and, on the contact form, the message; for a stone enquiry, also the selected diamonds (including item number, shape, weight, colour, clarity and certificate details)</li>
          <li>optional details: telephone number, company, message</li>
          <li>where relevant, a note that the enquiry is a reservation request</li>
        </ul>
        <p>A hidden field is used only to deter automated messages and is not used for correspondence.</p>
        <p>The legal bases are Article 6(1)(b) GDPR (steps prior to entering into a contract, at your request) and Article 6(1)(a) GDPR (consent given by ticking the relevant box). You may withdraw consent at any time with effect for the future by writing to us.</p>
        <p>We store the details so that we can reply and prepare an individual offer. Where configured, the data is stored with Supabase in the tables <code>diamond_requests</code> and <code>diamond_request_items</code>. The catalogue may be loaded from the <code>diamond_stones</code> table on the server; that does not require any of your personal data. If Supabase is not available or contains no active stones, a built-in fallback catalogue is loaded. Stones marked as examples are sample data.</p>
        <p>If the email service Resend is configured, {LEGAL_NAME} receives a notification at info@fatlum.diamonds, and you receive a confirmation at the address you provided. If Resend is not configured, the enquiry is stored only, provided the database is available.</p>
        <p>The data is kept for as long as it is needed to handle the enquiry. If a contract is later concluded, statutory retention duties may require a longer period.</p>
        <h2>4. Cookies and local storage</h2>
        <p>This website uses no tracking, analytics or advertising cookies, and it does not set cookies that would be required to operate the site. The language (German or English) comes from the path in the address, not from a cookie.</p>
        <p>The following may be stored in your browser:</p>
        <ul>
          <li>the request list (localStorage, key <code>fatlum-diamonds-request</code>)</li>
          <li>the comparison list of selected stones (localStorage, key <code>fatlum-diamonds-compare</code>); a comparison can also be shared through the address bar</li>
        </ul>
        <p>You can delete this data at any time in your browser settings.</p>
        <h2>5. Hosting</h2>
        <p>The site is hosted by Hostinger. When you visit, server log files may record, among other things, your IP address, the time, the address requested and the browser type. This is done for secure operation and to detect misuse (Article 6(1)(f) GDPR). The data is kept only for as long as those purposes require.</p>
        <h2>6. Sending email</h2>
        <p>Notifications and confirmations are sent, where configured, through Resend. Processing for the {LEGAL_NAME} account is set up in the European Union (region eu-west-1). The recipients are {LEGAL_NAME} (info@fatlum.diamonds) and, for a confirmation, the person who submitted the form.</p>
        <h2>7. Email mailbox</h2>
        <p>The mailbox for info@fatlum.diamonds is hosted at IONOS. Replies to enquiries may be handled there.</p>
        <h2>8. Fonts</h2>
        <p>The typefaces Inter and Cormorant Garamond are hosted on this site itself. They are not loaded from Google Fonts or any other external font service when you visit the site.</p>
        <h2>9. No payment, no tracking, no metal-price feed, no 3D service</h2>
        <p>No payment providers are connected. No analytics or advertising services, and no social-media plugins that collect data when you visit the page, are used. This website does not call any metal-price services and does not load an external 3D configurator. A link to the Fatlum Jewelry ring configurator opens the sister site; processing there is described in the Fatlum Jewelry privacy policy.</p>
        <h2>10. Your rights</h2>
        <p>You have the right of access, rectification, erasure, restriction of processing, data portability and objection to processing based on legitimate interests, and the right to withdraw consent. To exercise these rights, write to <a href="mailto:info@fatlum.diamonds">info@fatlum.diamonds</a>.</p>
        <p>You also have the right to lodge a complaint with a data-protection supervisory authority. In particular:</p>
        <p>Bayerisches Landesamt für Datenschutzaufsicht (BayLDA)<br />Promenade 18<br />91522 Ansbach<br />Germany<br /><a href="https://www.lda.bayern.de">https://www.lda.bayern.de</a></p>
        <h2>11. Provision of data</h2>
        <p>Without the details that are required in each case (in particular name, email address and consent, and, depending on the form, the message or the request list) we cannot handle your enquiry. Optional details help us reply, but they are not mandatory.</p>
      </Legal>
    );
  }
  return (
    <Legal title="Datenschutzerklärung">
      <h2>1. Verantwortlicher</h2>
      <p>Verantwortlich für die Datenverarbeitung auf dieser Website (Fatlum Diamonds) ist:</p>
      <p>{LEGAL_NAME}<br />München<br />Deutschland<br />E-Mail: <a href="mailto:info@fatlum.diamonds">info@fatlum.diamonds</a></p>
      <h2>2. Überblick</h2>
      <p>Diese Website informiert über lose Diamanten und nimmt unverbindliche Anfragen entgegen, einschließlich einer als Reservierung bezeichneten Anfrage. Es gibt keinen Online-Kauf, keine Zahlung und keine dargestellten Verkaufspreise. Ein Vergleich ausgewählter Steine und eine Reservierungsanfrage sind ebenfalls unverbindlich und begründen keinen Vertrag.</p>
      <h2>3. Anfragen und Kontaktformular</h2>
      <p>Über das Kontaktformular und die Anfrageliste können Sie uns eine Nachricht oder eine Diamantanfrage senden. Dabei erheben wir:</p>
      <ul>
        <li>Pflichtangaben: Name, E-Mail-Adresse, Einwilligung und, beim Kontaktformular, die Nachricht; bei einer Steinanfrage außerdem die ausgewählten Diamanten (unter anderem Artikelnummer, Form, Gewicht, Farbe, Reinheit und Zertifikatsangaben)</li>
        <li>freiwillige Angaben: Telefonnummer, Firma, Nachricht</li>
        <li>gegebenenfalls den Hinweis, dass es sich um eine Reservierungsanfrage handelt</li>
      </ul>
      <p>Ein verstecktes Feld dient ausschließlich dem Schutz vor automatisierten Nachrichten und wird nicht zur Kommunikation verwendet.</p>
      <p>Rechtsgrundlagen sind Art. 6 Abs. 1 lit. b DSGVO (vorvertragliche Schritte auf Ihre Anfrage) und Art. 6 Abs. 1 lit. a DSGVO (Einwilligung, die Sie über das entsprechende Kästchen erteilen). Die Einwilligung können Sie jederzeit mit Wirkung für die Zukunft widerrufen, indem Sie uns schreiben.</p>
      <p>Die Angaben werden gespeichert, damit wir Ihnen antworten und ein individuelles Angebot erstellen können. Die Speicherung erfolgt, sofern eingerichtet, bei Supabase in den Tabellen <code>diamond_requests</code> und <code>diamond_request_items</code>. Der Katalog kann serverseitig aus der Tabelle <code>diamond_stones</code> geladen werden; dafür werden keine personenbezogenen Daten von Ihnen benötigt. Ist Supabase nicht erreichbar oder enthält sie keine aktiven Steine, wird ein hinterlegter Ersatzkatalog geladen. Steine, die als Beispiel gekennzeichnet sind, sind Musterdaten.</p>
      <p>Ist der E-Mail-Dienst Resend eingerichtet, erhält {LEGAL_NAME} eine Benachrichtigung an info@fatlum.diamonds, und Sie erhalten eine Bestätigung an die angegebene Adresse. Ist Resend nicht eingerichtet, wird die Anfrage nur gespeichert, sofern die Datenbank erreichbar ist.</p>
      <p>Die Daten werden so lange aufbewahrt, wie es zur Bearbeitung der Anfrage erforderlich ist. Kommt später ein Vertrag zustande, können gesetzliche Aufbewahrungspflichten eine längere Speicherung verlangen.</p>
      <h2>4. Cookies und lokale Speicherung</h2>
      <p>Diese Website verwendet keine Tracking-, Analyse- oder Werbe-Cookies und setzt keine Cookies, die für den Betrieb der Seite erforderlich wären. Die Sprache (Deutsch oder Englisch) ergibt sich aus dem Pfad der Adresse, nicht aus einem Cookie.</p>
      <p>Im Browser können liegen:</p>
      <ul>
        <li>die Anfrageliste (localStorage, Schlüssel <code>fatlum-diamonds-request</code>)</li>
        <li>die Vergleichsliste ausgewählter Steine (localStorage, Schlüssel <code>fatlum-diamonds-compare</code>); ein Vergleich kann außerdem über die Adresszeile geteilt werden</li>
      </ul>
      <p>Sie können diese Daten jederzeit in den Einstellungen Ihres Browsers löschen.</p>
      <h2>5. Hosting</h2>
      <p>Die Website wird bei Hostinger betrieben. Beim Aufruf können in Server-Logdateien unter anderem IP-Adresse, Zeitpunkt, aufgerufene Adresse und Browsertyp festgehalten werden. Das dient dem sicheren Betrieb und der Missbrauchserkennung (Art. 6 Abs. 1 lit. f DSGVO). Die Angaben werden nur so lange aufbewahrt, wie es für diese Zwecke erforderlich ist.</p>
      <h2>6. E-Mail-Versand</h2>
      <p>Benachrichtigungen und Bestätigungen werden, sofern eingerichtet, über Resend versendet. Die Verarbeitung für das Konto von {LEGAL_NAME} ist in der Europäischen Union eingerichtet (Region eu-west-1). Empfänger sind {LEGAL_NAME} (info@fatlum.diamonds) und, bei einer Bestätigung, die Person, die das Formular abgeschickt hat.</p>
      <h2>7. E-Mail-Postfach</h2>
      <p>Das Postfach von info@fatlum.diamonds wird bei IONOS betrieben. Antworten auf Anfragen können dort weiterbearbeitet werden.</p>
      <h2>8. Schriften</h2>
      <p>Die Schriftarten Inter und Cormorant Garamond liegen auf dem eigenen Server. Beim Aufruf der Seite werden keine Schriften von Google Fonts oder einem anderen externen Schriftdienst nachgeladen.</p>
      <h2>9. Keine Zahlung, kein Tracking, keine Marktnotizen, kein 3-D-Dienst</h2>
      <p>Es sind keine Zahlungsdienstleister angebunden. Es werden keine Analyse- oder Werbedienste und keine Social-Media-Plugins eingesetzt, die beim Besuch der Seite Daten erheben. Diese Website ruft keine Metallpreisdienste auf und lädt keinen externen 3-D-Konfigurator. Ein Link zum Ringkonfigurator von Fatlum Jewelry führt auf die Schwesterseite; für die dortige Verarbeitung gilt die Datenschutzerklärung von Fatlum Jewelry.</p>
      <h2>10. Ihre Rechte</h2>
      <p>Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch gegen eine Verarbeitung, die auf berechtigten Interessen beruht, sowie das Recht, eine erteilte Einwilligung zu widerrufen. Zur Ausübung dieser Rechte schreiben Sie an <a href="mailto:info@fatlum.diamonds">info@fatlum.diamonds</a>.</p>
      <p>Sie haben außerdem das Recht, sich bei einer Datenschutzaufsichtsbehörde zu beschweren. Zuständig ist insbesondere:</p>
      <p>Bayerisches Landesamt für Datenschutzaufsicht (BayLDA)<br />Promenade 18<br />91522 Ansbach<br /><a href="https://www.lda.bayern.de">https://www.lda.bayern.de</a></p>
      <h2>11. Bereitstellung der Daten</h2>
      <p>Ohne die jeweils erforderlichen Angaben (insbesondere Name, E-Mail-Adresse und Einwilligung sowie, je nach Formular, Nachricht oder Anfrageliste) können wir Ihre Anfrage nicht bearbeiten. Freiwillige Angaben erleichtern uns die Antwort, sind aber nicht zwingend.</p>
    </Legal>
  );
}

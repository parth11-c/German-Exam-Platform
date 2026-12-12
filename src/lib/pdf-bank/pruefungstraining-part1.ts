import type { TelcB1ExamContent } from '@/types/exam';

export interface PruefungstrainingBlueprint {
  num: number;
  title: string;
  subtitle: string;
  description: string;
  content: TelcB1ExamContent;
}

const LV1_INSTRUCTION =
  'Lesen Sie zuerst die zehn Überschriften. Lesen Sie dann die fünf Texte und entscheiden Sie, welcher Text (1–5) am besten zu welcher Überschrift (a–j) passt.';
const LV2_INSTRUCTION =
  'Lesen Sie den folgenden Text und entscheiden Sie, welche Lösung (a, b oder c) richtig ist.';
const LV3_INSTRUCTION =
  'Lesen Sie zuerst die zehn Situationen (11–20) und dann die zwölf Anzeigen (a–l). Welche Anzeige passt zu welcher Situation? Sie können jede Anzeige nur einmal verwenden. Wenn keine Anzeige passt, wählen Sie X.';
const SB1_INSTRUCTION =
  'Lesen Sie den folgenden Text und entscheiden Sie, welches Wort (a, b oder c) in die Lücken 21–30 passt.';
const SB2_INSTRUCTION =
  'Lesen Sie den folgenden Text und entscheiden Sie, welches Wort aus dem Kasten (a–o) in die Lücken 31–40 passt. Jedes Wort darf nur einmal verwendet werden.';
const HV1_INSTRUCTION =
  'Sie hören nun fünf kurze Texte. Dazu sollen Sie fünf Aufgaben lösen. Sie hören diese Texte nur einmal. Entscheiden Sie beim Hören, ob die Aussagen 41–45 richtig oder falsch sind.';
const HV2_INSTRUCTION =
  'Sie hören nun ein Gespräch. Dazu sollen Sie zehn Aufgaben lösen. Sie hören das Gespräch zweimal. Entscheiden Sie beim Hören, ob die Aussagen 46–55 richtig oder falsch sind.';
const HV3_INSTRUCTION =
  'Sie hören nun fünf kurze Texte. Dazu sollen Sie fünf Aufgaben lösen. Sie hören jeden Text zweimal. Entscheiden Sie beim Hören, ob die Aussagen 56–60 richtig oder falsch sind.';

export const PRUEFUNGSTRAINING_PART1: PruefungstrainingBlueprint[] = [
  // =========================================================================
  // PT-01: Prüfungstraining Kapitel 1 (Übungstest: Schule, Klima & Fahrradkurier)
  // =========================================================================
  {
    num: 1,
    title: 'telc Deutsch B1 · Prüfungstraining 1 (Übungstest)',
    subtitle: 'Schulen in Laubach, Klimawandel & Ferienwohnung',
    description:
      'Kompletter Übungstest aus dem Cornelsen Prüfungstraining B1 (Kapitel 1): Lesen, Sprachbausteine, Hören (Rauchverbot & Fahrradkurier) und Brief an Tobias.',
    content: {
      lv1: {
        instruction: LV1_INSTRUCTION,
        headlines: [
          { id: 'a', text: 'Sprachkenntnisse bei der Polizei wichtig' },
          { id: 'b', text: '50.000 Euro Strafe für Jugendliche' },
          { id: 'c', text: 'Pädagogen kritisieren Computerspiele' },
          { id: 'd', text: 'Schüler müssen umziehen' },
          { id: 'e', text: 'Deutschkurse an der Volkshochschule' },
          { id: 'f', text: 'Ferien vorbei und schulfrei' },
          { id: 'g', text: 'Kauf von Killerspielen für Jugendliche kein Problem' },
          { id: 'h', text: 'Berufsorientierte Sprachkurse für ausländische Arbeitslose' },
          { id: 'i', text: 'Computerspiele sind nicht nur negativ' },
          { id: 'j', text: 'Polizeibeamte sollen Fremdsprachen lernen' },
        ],
        items: [
          {
            itemNumber: 1,
            label: 'Text 1',
            body: 'Laubach. Wenn nach den Ferien am Montag die Schule wieder anfängt, bleibt es an zwei Schulen in Laubach still. Die Schulen werden vollständig renoviert. Zu viel Asbest befindet sich noch in der Bausubstanz, das kann zu Gesundheitsproblemen bei den 300 Schülern und Lehrern führen. Trotzdem haben die Schüler der beiden Schulen Unterricht. Die Kinder werden auf andere Schulen im Umland verteilt. Die Elternvertreter sind zufrieden. Auch wenn die nächste Zeit für die Schüler eine Belastung sein wird, ist es wichtig, dass es keinen Unterrichtsausfall gibt.',
            correctOption: 'd',
            explanation:
              'Because of asbestos renovations, the students are being moved to other nearby schools ("auf andere Schulen im Umland verteilt") — no classes are canceled, so they aren’t getting extra days off.',
          },
          {
            itemNumber: 2,
            label: 'Text 2',
            body: 'Wiesbaden. Ältere ausländische Arbeitslose sollen wieder eine Chance auf dem Arbeitsmarkt bekommen. In einem bundesweit einmaligen Projekt, an dem viele Firmen und Betriebe teilnehmen, sollen sie sich die sprachlichen Anforderungen spezieller Berufe aneignen. Die normalen Sprachkurse, zum Beispiel an der Volkshochschule, helfen meistens nicht weiter, da die speziellen Fachbegriffe für den jeweiligen Beruf hier nicht gelernt werden. Firmen und Betriebe geben bekannt, wo eine Stelle neu besetzt werden soll und welche sprachlichen Anforderungen dafür verlangt werden. Dann werden Kandidaten gesucht und in einem dreimonatigen Lehrgang für die Tätigkeit sprachlich qualifiziert. Zurzeit gibt es einen Lehrgang Handwerk mit rund 15 Teilnehmern aus sechs Ländern.',
            correctOption: 'h',
            explanation:
              'The project trains older unemployed migrants in job-specific German vocabulary needed by real companies — unlike general Volkshochschule courses.',
          },
          {
            itemNumber: 3,
            label: 'Text 3',
            body: 'Düsseldorf. Die Verbraucherzentrale in Nordrhein-Westfalen hat einen Test durchgeführt, ob Jugendliche gefährliche Computerspiele einfach kaufen können. Ein 14-jähriger Junge und ein 16-jähriges Mädchen konnten in 16 von 30 Versuchen in Köln und Umgebung Spiele mit Altersbeschränkung kaufen, darunter auch Killerspiele, in denen es hauptsächlich um das Töten von Gegnern geht. Nach Angaben der Verbraucherzentrale kann ein Händler eine Strafe bis zu 50.000 Euro bekommen, wenn er Jugendlichen ein erst ab 18 Jahren zugelassenes Spiel verkauft.',
            correctOption: 'g',
            explanation:
              'Underage teens successfully bought restricted 18+ games in 16 out of 30 store checks — and the 50,000 € fine applies to the store owner, not the teens.',
          },
          {
            itemNumber: 4,
            label: 'Text 4',
            body: 'Frankfurt. Nur wenige Polizisten in Frankfurt haben einen ausländischen Pass. Und das in einer Stadt, in der 170 Nationalitäten wohnen. Die hessische Polizei möchte die Zahl der Migranten bei der Polizei deutlich erhöhen. „Wenn die Beamten die Sprache ihres Gegenübers sprechen, trägt dies zur Deeskalation bei“, so ein Sprecher des hessischen Innenministeriums. Mit Pressearbeit bei fremdsprachigen Medien und Vorträgen in Schulen versucht die Polizei, Ausländer für den Polizeidienst zu interessieren.',
            correctOption: 'a',
            explanation:
              'Frankfurt police are actively recruiting officers with migration backgrounds because speaking citizens’ languages helps de-escalate situations.',
          },
          {
            itemNumber: 5,
            label: 'Text 5',
            body: 'Berlin. Auf einer Tagung in Berlin äußerten sich Pädagogen kritisch über die öffentliche Debatte zu Computerspielen. So würden die Medien meistens ein schlechtes Bild von Computerspielen vermitteln. Dabei habe die Beschäftigung mit Computerspielen viele positive Aspekte. Durch die PC-Nutzung würden Fähigkeiten gefördert, zum Beispiel durch die Verwendung von Symbolen. Kinder, die es lernen, solche Symbole zu verstehen, würden sich auch in weiteren Lernprozessen leichter tun. Viele Computerspiele würden Logik, Gedächtnis- und Erinnerungsfähigkeit trainieren. Positiv wäre die Beschäftigung der Kinder mit Computerspielen auch für Motorik und Koordinationsfähigkeit.',
            correctOption: 'i',
            explanation:
              'Educators push back against one-sided negative media coverage and highlight how games build logic, memory, and motor coordination.',
          },
        ],
      },
      lv2: {
        instruction: LV2_INSTRUCTION,
        articleTitle: 'Reiseverhalten und Klimawandel',
        articleParagraphs: [
          'Berlin/Freiburg. In den Köpfen der Touristen ist die Klimaveränderung angekommen, aber kaum bei ihrem Reiseverhalten. Diese These wird durch die neuen Winterkataloge deutscher Reiseveranstalter indirekt bestätigt. Ein Umdenken zu mehr Klimaschutz ist dort nicht zu finden, stattdessen werden in ihren Programmen immer mehr Fernreisen angeboten. Diese Urlaubsziele sind meistens nur durch lange Flüge mit einem hohen Ausstoß von klimaschädlichem Kohlendioxid erreichbar. „Der Kunde ist sich des Problems bewusst, er will aber selbst nicht verzichten“, beobachtet Rolf Pfeifer vom Verband Forum anders reisen in Freiburg.',
          'Jamaika, Mauritius, Pauschaltouren in die Südsee – die Liste der Katalogneuheiten lässt sich noch lange fortsetzen. „Es gibt zurzeit einen Trend zu Fernreisen. Dass die Touristen auf der einen Seite die Umweltprobleme erkannt haben, aber sich auf der anderen Seite trotzdem nur wenig umweltfreundlich verhalten, ist dabei kein rein touristisches Phänomen“, sagt Prof. Martin Lohmann, Tourismusforscher aus Kiel, der auf die „vielen neuen Autos mit den starken Motoren“ hinweist.',
          '„Es gibt immer noch zu wenig Angebote für klimabewusstes Reisen“, meint auch Rolf Pfeifer. Die Kunden würden sich aber schon dafür interessieren: Fünf bis zehn Prozent der Deutschen würden gern klimabewusst reisen, vermutet der Experte. Die im Forum anders reisen vereinten 140 kleineren Veranstalter, die solche Touren verkaufen, bedienen jedoch nur etwa ein bis zwei Prozent des deutschen Reisemarktes.',
          'Für Rolf Pfeifer wäre es wichtig, dass Klimaschutzprojekte wie Atmosfair konkret gefördert werden. Bei Atmosfair bezahlen Reisende freiwillig je nach der Dauer ihres Fluges eine Summe, die für den Klimaschutz in Entwicklungsländern genutzt wird.',
          'Der Experte vom Forum anders reisen wäre froh, wenn insgesamt weniger geflogen würde, vor allem bei Kurz- und Mittelstrecken. Aber auch viele Flüge in die Ferne würden ohne jeden tieferen Grund angetreten: „Wer am Meer in einer All-inclusive-Anlage in der Dominikanischen Republik Urlaub macht, der soll mir mal erklären, warum er dann nicht lieber nach Südspanien oder in die Türkei fährt.“',
        ],
        items: [
          {
            itemNumber: 6,
            prompt: 'Das Forum anders reisen in Freiburg',
            options: [
              { id: 'a', text: 'hat auf dem Reisemarkt noch wenig Bedeutung.' },
              { id: 'b', text: 'bietet 140 verschiedene Reisen an.' },
              { id: 'c', text: 'hat zu wenig Angebote für umweltfreundliches Reisen.' },
            ],
            correctOption: 'a',
            explanation:
              'Paragraph 3 says the 140 operators in Forum anders reisen only serve around 1–2% of the German travel market — so their market share is still tiny.',
          },
          {
            itemNumber: 7,
            prompt: 'Die Touristen haben verstanden, dass das Klima sich ändert.',
            options: [
              { id: 'a', text: 'Trotzdem hat das für ihre Urlaubspläne nur wenig Konsequenzen.' },
              { id: 'b', text: 'Deshalb verzichten sie immer mehr auf Fernreisen.' },
              { id: 'c', text: 'Deshalb wollen sie anders reisen.' },
            ],
            correctOption: 'a',
            explanation:
              'Tourists know about climate change ("in den Köpfen angekommen"), yet they still refuse to give up long-haul flights ("kaum bei ihrem Reiseverhalten").',
          },
          {
            itemNumber: 8,
            prompt: 'Rolf Pfeifer versteht nicht, warum',
            options: [
              { id: 'a', text: 'auf Kurz- und Mittelstrecken so wenig geflogen wird.' },
              { id: 'b', text: 'Fernreisen interessant sind, wenn man nur am Strand liegt.' },
              { id: 'c', text: 'man immer nur nach Südspanien und in die Türkei fliegt.' },
            ],
            correctOption: 'b',
            explanation:
              'He asks why someone flies all the way to an all-inclusive beach resort in the Dominican Republic instead of going closer to southern Spain or Turkey.',
          },
          {
            itemNumber: 9,
            prompt: 'Martin Lohmann ist der Meinung, dass',
            options: [
              { id: 'a', text: 'die Touristen sich gern umweltschädliche Autos für den Urlaub kaufen.' },
              { id: 'b', text: 'die Touristen den Trend zu Fernreisen erkannt haben.' },
              { id: 'c', text: 'die Touristen auf die Umwelt nicht genug achten.' },
            ],
            correctOption: 'c',
            explanation:
              'Lohmann notes people recognize environmental problems yet behave "nur wenig umweltfreundlich" (not eco-friendly enough), pointing to high-powered cars too.',
          },
          {
            itemNumber: 10,
            prompt: 'Bei Atmosfair kann man',
            options: [
              { id: 'a', text: 'für die Klimaverschmutzung, die durch den Flug verursacht wird, einen Geldbetrag zahlen.' },
              { id: 'b', text: 'den Preis für das Flugticket den Entwicklungsländern spenden.' },
              { id: 'c', text: 'Klimaschutzprojekte anmelden.' },
            ],
            correctOption: 'a',
            explanation:
              'Travelers voluntarily pay an offset amount based on flight length, which funds climate protection in developing countries.',
          },
        ],
      },
      lv3: {
        instruction: LV3_INSTRUCTION,
        ads: [
          {
            id: 'a',
            title: 'Nachhilfekreis Bauer',
            body: 'Einzelunterricht zu Hause möglich · Alle Fächer und Klassenstufen · Alle Schularten',
            contact: 'www.nachhilfe.bauer.de',
          },
          {
            id: 'b',
            title: 'Kurierdienst Express',
            body: '24 Stunden-Service. Wir transportieren innerhalb von Frankfurt und Umgebung Pakete und alle Ihre Unterlagen schnell und zuverlässig.',
            contact: 'Alfred-Brehm-Platz 8, 60316 Frankfurt',
          },
          {
            id: 'c',
            title: 'Möbel-Ankauf (privat)',
            body: 'Kaufe Möbel, von privat, auch beschädigt oder angestrichen. Suche Nähtischchen und alte Kommoden.',
            contact: 'Tel.: 0178/1266886',
          },
          {
            id: 'd',
            title: 'SPEDITION KOCH',
            body: 'Preiswert und zuverlässig · Private und gewerbliche Umzüge · Schrank- und Küchenmontagen · Handwerkerservice · Stadt-, Nah- und Fernbereich',
            contact: 'Tel.: 069/854777',
          },
          {
            id: 'e',
            title: 'Hanau. Schöne 3-Zi-Whg im Neubau',
            body: '87 m², mit kl. Balkon und Aufzug, ruhiges Wohnviertel, Nähe S- und U-Bahn, Miete € 620 + NK + Kt, sofort frei.',
            contact: 'Tel.: 0169/543432',
          },
          {
            id: 'f',
            title: 'Heusenstamm. 3ZKB, 75 m²',
            body: 'EG, 560 € + NK, renoviert, Laminat, 10 Minuten vom Einkaufszentrum entfernt.',
            contact: 'Tel.: 0610/46692',
          },
          {
            id: 'g',
            title: 'Wohnzimmermöbel abzugeben',
            body: 'Couchtisch und viele andere Wohnzimmermöbel wegen Umzug abzugeben, fast wie neu.',
            contact: 'Tel.: 411 01 50',
          },
          {
            id: 'h',
            title: 'Spanierin sucht Nachhilfe in Deutsch',
            body: 'Grundkenntnisse vorhanden. Bitte Zuschriften an diese Zeitung unter XYF 230034.',
          },
          {
            id: 'i',
            title: 'Single-Treff · Bist du immer noch allein?',
            body: 'Bei uns findest du bestimmt einen neuen Partner oder eine nette Freundschaft. Wenn du auf Kontakte klickst, kannst auch jemanden finden, der am Abend etwas mit dir unternimmt. Schnell registrieren. Es kostet dich nichts.',
            contact: 'www.nicht-mehr-alleine-sein.de',
          },
          {
            id: 'j',
            title: 'Fremdspracheninstitut Lingua',
            body: 'Neue Kurse – alle Stufen: Französisch – Italienisch – Spanisch. Termine nach Vereinbarung, auch am Wochenende. Außerdem: Sprachreisen nach Frankreich und Spanien in Kooperation mit Günstigflieger.de.',
          },
          {
            id: 'k',
            title: 'Kino Ost – Filme, die man nicht vergisst!',
            body: 'Samstag/Sonntag 20.00: Roman Polanski: Tanz der Vampire · Dienstag 20.00 Uhr: Louis Malle: Fahrstuhl zum Schafott · Mittwoch 20.00: Ingmar-Bergmann-Reihe: Das Lächeln einer Sommernacht',
          },
          {
            id: 'l',
            title: 'Finde kostenlos einen Tanzpartner oder eine Tanzpartnerin',
            body: 'Egal für welchen Tanzstil – hier bist Du richtig! Auf www.tanzmitmir.net treffen sich täglich hunderte Leute, die einen Tanzpartner suchen.',
          },
        ],
        items: [
          {
            itemNumber: 11,
            text: 'Ihre Schwester mag südamerikanische Tänze und möchte gern Leute kennen lernen, mit denen sie tanzen gehen kann.',
            correctOption: 'l',
            explanation: 'Ad L matches dancers for any dance style ("egal für welchen Tanzstil").',
          },
          {
            itemNumber: 12,
            text: 'Sie sind neu in Frankfurt und suchen jemanden, mit dem Sie ins Kino gehen können.',
            correctOption: 'i',
            explanation: 'Ad I lets you meet people who want to go out and do something together in the evening.',
          },
          {
            itemNumber: 13,
            text: 'Sie wollen schnell wichtige Papiere an Ihre Familie in Polen schicken.',
            correctOption: 'x',
            explanation: 'Trap! Courier ad B only delivers within Frankfurt and surroundings — not internationally to Poland.',
          },
          {
            itemNumber: 14,
            text: 'Sie suchen eine ruhige, helle 3-Zimmerwohnung mit guter Anbindung an öffentliche Verkehrsmittel. Sie möchten aber keine Wohnung im Erdgeschoss.',
            correctOption: 'e',
            explanation: 'Ad E is a quiet 3-room flat near S-/U-Bahn with an elevator (unlike F, which is ground floor "EG").',
          },
          {
            itemNumber: 15,
            text: 'Sie wollen mit Ihren Freunden ins Kino gehen. Da heute ein schöner warmer Sommertag ist, möchten Sie einen Film im Freien sehen.',
            correctOption: 'x',
            explanation: 'Decoy! Ad K mentions a movie titled "Das Lächeln einer Sommernacht", NOT an open-air cinema.',
          },
          {
            itemNumber: 16,
            text: 'Sie sind gerade umgezogen und suchen Möbel für Ihr Wohnzimmer.',
            correctOption: 'g',
            explanation: 'Ad G offers living room furniture ("Couchtisch und andere Wohnzimmermöbel abzugeben") — unlike C, which wants to BUY.',
          },
          {
            itemNumber: 17,
            text: 'Sie haben im letzten Urlaub eine nette Spanierin kennen gelernt und möchten deswegen schnell Spanisch lernen. Sie haben nur samstags Zeit.',
            correctOption: 'j',
            explanation: 'Lingua offers Spanish courses on weekends too ("auch am Wochenende"). (Ad H is a Spanish woman looking for German tutoring.)',
          },
          {
            itemNumber: 18,
            text: 'Der Sohn Ihres Bruders steht vor dem Abitur und hat Probleme mit Englisch.',
            correctOption: 'a',
            explanation: 'Nachhilfekreis Bauer covers all school subjects and grade levels ("alle Fächer und Klassenstufen").',
          },
          {
            itemNumber: 19,
            text: 'Sie ziehen nächstes Wochenende um. Da Sie kein Auto haben, um Ihre Möbel zu transportieren, suchen Sie eine Firma, die Ihnen beim Umzug hilft.',
            correctOption: 'd',
            explanation: 'Spedition Koch handles private moves ("Private und gewerbliche Umzüge").',
          },
          {
            itemNumber: 20,
            text: 'Sie wollen Ihre Italienischkenntnisse verbessern und suchen einen Kurs in Italien.',
            correctOption: 'x',
            explanation: 'Lingua (Ad J) teaches Italian locally and only runs trips to France and Spain — not Italy.',
          },
        ],
      },
      sb1: {
        instruction: SB1_INSTRUCTION,
        textTitle: 'Liebe Nicole (Neuer Job)',
        paragraphs: [
          'Liebe Nicole,\nvielen Dank für deine lieben Geburtstagsgrüße. Schade, dass du nicht zu meiner Party kommen [[21]]. Es hätte dir bestimmt Spaß gemacht, so viele Leute von früher [[22]].',
          'Weißt du, was mein schönstes Geschenk war? Ich habe endlich einen Job! Ich habe dir ja in [[23]] letzten Brief geschrieben, dass ich viele Bewerbungen verschickt habe. Vor zwei Wochen [[24]] ich zu einem Bewerbungsgespräch bei einem Möbelhaus eingeladen und stell [[25]] vor, sie haben mich genommen!',
          'Jetzt arbeite ich seit drei Wochen als Verkäuferin. Der Chef und die Kollegen sind sehr [[26]], die Kunden auch, [[27]] sie manchmal etwas anstrengend sein können.',
          'Und ich habe auch schon Erfolge. Eine Kundin, [[28]] ich letzte Woche ein Bett verkauft habe, möchte sich jetzt auch eine Couch kaufen.',
          'Das Gehalt finde ich auch o.k. Ich bekomme sogar eine Provision, [[29]] ich etwas verkaufe.\nNicole, wann sehen wir uns mal? Hast du am Wochenende Zeit? Ich könnte zu [[30]] kommen.\nLiebe Grüße\nSabine',
        ],
        items: [
          {
            itemNumber: 21,
            options: [
              { id: 'a', text: 'konntest' },
              { id: 'b', text: 'konnte' },
              { id: 'c', text: 'konntet' },
            ],
            correctOption: 'a',
            explanation: 'Subject is informal "du", so the past modal verb takes "-st": "du kommen konntest".',
          },
          {
            itemNumber: 22,
            options: [
              { id: 'a', text: 'wiedergesehen' },
              { id: 'b', text: 'wiedersehen' },
              { id: 'c', text: 'wiederzusehen' },
            ],
            correctOption: 'c',
            explanation: 'After "Es macht Spaß...", German needs "zu + infinitive" — and with separable "wiedersehen", "zu" splits in the middle: "wiederzusehen".',
          },
          {
            itemNumber: 23,
            options: [
              { id: 'a', text: 'meine' },
              { id: 'b', text: 'meinem' },
              { id: 'c', text: 'meinen' },
            ],
            correctOption: 'b',
            explanation: '"der Brief" is masculine; static "in" (Where?) triggers Dative -> "in meinem letzten Brief".',
          },
          {
            itemNumber: 24,
            options: [
              { id: 'a', text: 'werde' },
              { id: 'b', text: 'wurde' },
              { id: 'c', text: 'würde' },
            ],
            correctOption: 'b',
            explanation: '"Vor zwei Wochen" (two weeks ago) requires past passive: "ich wurde ... eingeladen" (I was invited).',
          },
          {
            itemNumber: 25,
            options: [
              { id: 'a', text: 'dich' },
              { id: 'b', text: 'dir' },
              { id: 'c', text: 'sich' },
            ],
            correctOption: 'b',
            explanation: 'Fixed expression "sich etwas vorstellen" puts the person in Dative: "stell dir vor!" (imagine!).',
          },
          {
            itemNumber: 26,
            options: [
              { id: 'a', text: 'nett' },
              { id: 'b', text: 'nette' },
              { id: 'c', text: 'netten' },
            ],
            correctOption: 'a',
            explanation: 'Adjectives after "sein" without a following noun never take an ending: "sind sehr nett".',
          },
          {
            itemNumber: 27,
            options: [
              { id: 'a', text: 'aber' },
              { id: 'b', text: 'obwohl' },
              { id: 'c', text: 'trotzdem' },
            ],
            correctOption: 'b',
            explanation: 'The verb "können" sits at the very end, proving it’s a subordinate clause — only "obwohl" (although) kicks the verb to the end.',
          },
          {
            itemNumber: 28,
            options: [
              { id: 'a', text: 'die' },
              { id: 'b', text: 'dem' },
              { id: 'c', text: 'der' },
            ],
            correctOption: 'c',
            explanation: 'You sell something TO someone (Dative): feminine "die Kundin" becomes "der" in Dative -> "Eine Kundin, der ich ... verkauft habe".',
          },
          {
            itemNumber: 29,
            options: [
              { id: 'a', text: 'wenn' },
              { id: 'b', text: 'wann' },
              { id: 'c', text: 'wie' },
            ],
            correctOption: 'a',
            explanation: '"Whenever / if I sell something" is conditional "wenn" ("wann" is only for questions/time).',
          },
          {
            itemNumber: 30,
            options: [
              { id: 'a', text: 'dich' },
              { id: 'b', text: 'du' },
              { id: 'c', text: 'dir' },
            ],
            correctOption: 'c',
            explanation: '"zu" ALWAYS takes Dative — so "du" becomes "dir": "zu dir kommen".',
          },
        ],
      },
      sb2: {
        instruction: SB2_INSTRUCTION,
        textTitle: 'Ferienwohnung in Bacharach am Rhein',
        paragraphs: [
          'Anzeige: Ferienwohnung in Bacharach am Rhein für max. 4 Personen mit Rheinblick in Bacharach-Medenscheid zu vermieten. Wohnraum: 55 m², Wohnzimmer mit zwei Schlafgelegenheiten, 1 Schlafzimmer, gut ausgestattete Küche, 1 Badezimmer, Terrasse, 4 Fahrräder, ab 300 € pro Woche. Familie Schneider, Frankfurter Straße 12, 55422 Bacharach.',
          'Sehr geehrter Herr Schneider,\nwir haben Ihre [[31]] in der Süddeutschen Zeitung gelesen und interessieren uns sehr [[32]] die Ferienwohnung. Wir sind vier Personen, zwei Erwachsene und zwei Kinder im Alter von 4 und 6 Jahren, und [[33]] gern in den ersten beiden Septemberwochen zu Ihnen kommen. In diesem Zusammenhang haben wir noch einige Fragen:',
          'Es ist möglich, [[34]] wir dieses Jahr ohne Auto in den Urlaub fahren. Ist Ihr Ferienhaus gut vom Bahnhof zu erreichen? Gibt es gute Verkehrsverbindungen von Bacharach [[35]] Medenscheid?',
          '[[36]] würden wir gern wissen, [[37]] die Fahrräder, die in Ihrer Anzeige genannt werden, im Mietpreis enthalten sind.\nEs wäre schön, wenn Sie uns schnell antworten könnten, [[38]] wir unseren Urlaub planen können. Vor allem die Kinder freuen sich schon [[39]].\nÜber eine [[40]] Antwort würden wir uns sehr freuen. Herzlichen Dank für Ihre Bemühungen.\nMit freundlichen Grüßen\nHans Albrecht',
        ],
        wordBank: [
          { id: 'a', word: 'FÜR' },
          { id: 'b', word: 'NACH' },
          { id: 'c', word: 'MÜSSTEN' },
          { id: 'd', word: 'BESSER' },
          { id: 'e', word: 'ÜBER' },
          { id: 'f', word: 'OB' },
          { id: 'g', word: 'WÜRDEN' },
          { id: 'h', word: 'AUSSERDEM' },
          { id: 'i', word: 'DASS' },
          { id: 'j', word: 'ANZEIGE' },
          { id: 'k', word: 'UND' },
          { id: 'l', word: 'DAMIT' },
          { id: 'm', word: 'VIEL' },
          { id: 'n', word: 'BALDIGE' },
          { id: 'o', word: 'SEHR' },
        ],
        items: [
          { itemNumber: 31, correctOption: 'j', explanation: 'After "Ihre", a feminine noun is needed — "Anzeige" (ad/listing) is the only noun in the bank.' },
          { itemNumber: 32, correctOption: 'a', explanation: 'Fixed verb+preposition pair: "sich interessieren für" (+ Akkusativ).' },
          { itemNumber: 33, correctOption: 'g', explanation: 'Polite wish uses Konjunktiv II: "wir würden gern kommen" (we would like to come).' },
          { itemNumber: 34, correctOption: 'i', explanation: '"Es ist möglich, dass..." introduces a factual "that" clause.' },
          { itemNumber: 35, correctOption: 'b', explanation: 'Directions to place/town names without articles always use "nach": "von Bacharach nach Medenscheid".' },
          { itemNumber: 36, correctOption: 'h', explanation: '"Außerdem" (in addition / besides) smoothly adds the next question.' },
          { itemNumber: 37, correctOption: 'f', explanation: 'Indirect yes/no question ("Sind die Fahrräder enthalten?") starts with "ob" (= whether/if).' },
          { itemNumber: 38, correctOption: 'l', explanation: '"damit" (= so that) expresses purpose — replying quickly so they can plan the trip.' },
          { itemNumber: 39, correctOption: 'o', explanation: '"sich sehr freuen" (= to look forward to something very much); "viel" cannot modify a verb alone here.' },
          { itemNumber: 40, correctOption: 'n', explanation: 'Between feminine "eine" and "Antwort", we need the adjective ending in "-e": "eine baldige Antwort" (a prompt reply).' },
        ],
      },
      hv1: {
        instruction: HV1_INSTRUCTION,
        maxPlaysStrict: 1,
        audioUrl: '',
        transcript:
          'Sprecherin 1 (Aufgabe 41): Seit das Rauchverbot in Restaurants gilt, gehe ich endlich wieder gern essen. Mich hat immer der Rauch gestört, wenn am Nachbartisch Zigaretten angezündet wurden. Ich finde es sehr angenehm, dass das jetzt aufhört. Hoffentlich bleiben die Politiker hart und ändern das Gesetz nicht wieder.\n\nSprecherin 2 (Aufgabe 42): Für mich als kleine Kneipenbesitzerin ist die neue Regelung eine Katastrophe. Ich fürchte wirklich um meine Existenz. Seit dem Rauchverbot haben wir 30 Prozent weniger Gäste am Abend, weil viele Raucher einfach zu Hause bleiben.\n\nSprecher 3 (Aufgabe 43): Am Anfang meckern natürlich viele Leute über neue Vorschriften. Aber ich bin sicher: Irgendwann werden sie es auch gut finden, dass es Gesetze gibt, die die Gesundheit schützen. Man braucht eben ein bisschen Geduld.\n\nSprecher 4 (Aufgabe 44): Dass man in Restaurants nicht rauchen darf, finde ich nicht so schlimm. Aber in Kneipen nicht rauchen? Das gehört für mich einfach dazu! Und ich werde mich bestimmt nicht allein in einen kleinen Raucherraum setzen, während meine Freunde draußen sitzen.\n\nSprecherin 5 (Aufgabe 45): In unserem Lokal merken wir den Unterschied deutlich. Früher sind viele Gäste nach dem Essen noch länger geblieben und haben bei einem Glas Wein eine geraucht. Das ist jetzt nicht mehr so, die meisten gehen gleich nach dem Essen nach Hause.',
        items: [
          {
            itemNumber: 41,
            speaker: 'Aussage 41',
            statement: 'Die Frau möchte, dass der Protest gegen das Rauchverbot aufhört.',
            correctOption: 'F',
            explanation: 'She wants the SMOKE ("der Rauch") to stop — not the protest!',
          },
          {
            itemNumber: 42,
            speaker: 'Aussage 42',
            statement: 'Die Frau hat Angst, durch das Rauchverbot weniger Geld zu verdienen.',
            correctOption: 'R',
            explanation: 'She fears losing her livelihood ("fürchte um meine Existenz") with 30% fewer guests.',
          },
          {
            itemNumber: 43,
            speaker: 'Aussage 43',
            statement: 'Der Mann findet, dass es einige Zeit braucht, bis das Rauchverbot akzeptiert wird.',
            correctOption: 'R',
            explanation: 'He says "irgendwann" (eventually/after some time) people will appreciate health-protection laws.',
          },
          {
            itemNumber: 44,
            speaker: 'Aussage 44',
            statement: 'Der Mann findet das Gesetz nicht so schlimm, weil es Raucherräume gibt.',
            correctOption: 'F',
            explanation: 'He dislikes the pub ban AND refuses to sit inside a smoking room ("werde mich nicht in einen Raucherraum setzen").',
          },
          {
            itemNumber: 45,
            speaker: 'Aussage 45',
            statement: 'Die Frau denkt, das Verhalten der Gäste hat sich seit dem Rauchverbot nicht geändert.',
            correctOption: 'F',
            explanation: 'Guests DO behave differently now — they leave straight after eating instead of staying longer.',
          },
        ],
      },
      hv2: {
        instruction: HV2_INSTRUCTION,
        maxPlaysStrict: 2,
        audioUrl: '',
        transcript:
          'Moderatorin: Hallo Oliver, du arbeitest als Fahrradkurier in Berlin. Seid ihr immer schneller und billiger als normale Kurierdienste?\n\nOliver: Naja, nicht immer, aber auf kurzen Strecken in der Innenstadt bringen wir Sachen tatsächlich sehr preiswert und schnell von A nach B.\n\nModeratorin: Der Versand von Daten per E-Mail hat Sie also nicht arbeitslos gemacht?\n\nOliver: Nein, überhaupt nicht! Originale, Verträge, Schlüssel oder dringende Päckchen lassen sich eben nicht mailen. Bei jeder Firma bekommen wir am Empfang natürlich eine Unterschrift, dass alles angekommen ist.\n\nModeratorin: Wer arbeitet denn in eurer Firma?\n\nOliver: Bei meinem Arbeitgeber arbeiten vor allem studentische Angestellte, die sich das Studium finanzieren. Ich selbst bin als Festangestellter dort und muss mindestens 30 Stunden die Woche arbeiten, manchmal auch mal mehr.\n\nModeratorin: Und wie wird man bezahlt – nach Stunden?\n\nOliver: Nein, wir alle werden nach Aufträgen bezahlt. Wenn man genug Aufträge fährt, kann man so 1.500 bis 1.700 Euro brutto verdienen.\n\nModeratorin: Fährst du nicht 70 bis 120 Kilometer am Tag? Ist das Radfahren nicht wahnsinnig anstrengend?\n\nOliver: Die Strecke an sich macht mir gar nichts aus, ich bin topfit. Aber anstrengend sind die Stopps zwischendurch, ständig absteigen, Treppen hochlaufen, warten.\n\nModeratorin: Wie ist die Stimmung im Team?\n\nOliver: Es ist eine nette Gemeinschaft, es gibt einen guten Zusammenhalt. Die einzelnen Kuriere helfen sich untereinander.\n\nModeratorin: Und was ist die größte Gefahr im Straßenverkehr? Die vielen Autos?\n\nOliver: Ach, man kann nicht sagen, dass nur die Autos schuld sind. Es gibt überall schwarze Schafe und jeder hat auch mal einen schlechten Tag.\n\nModeratorin: Bleiben die Leute lange, oder bricht der Kontakt zu den älteren Kollegen ab?\n\nOliver: Vielen fällt die Trennung vom Job und der Szene schwer, deswegen halten sie auch später oft noch Kontakt zu den alten Kollegen.',
        items: [
          { itemNumber: 46, statement: 'Fahrradkuriere sind immer schneller und billiger als andere Kurierdienste.', correctOption: 'F', explanation: 'He says they are fast and cheap on SHORT routes — not "always".' },
          { itemNumber: 47, statement: 'Trotz Internet gibt es noch genug Arbeit für Fahrradkuriere.', correctOption: 'R', explanation: 'Oliver answers "Nein" when asked if email made couriers jobless.' },
          { itemNumber: 48, statement: 'Die Fahrradkuriere müssen jede Lieferung unterschreiben.', correctOption: 'F', explanation: 'Reversal! Couriers RECEIVE a signature at reception — they don’t sign themselves.' },
          { itemNumber: 49, statement: 'In seiner Firma arbeiten vor allem Studenten.', correctOption: 'R', explanation: 'He says "vor allem studentische Angestellte" work at his company.' },
          { itemNumber: 50, statement: 'Oliver arbeitet nicht mehr als 30 Stunden pro Woche.', correctOption: 'F', explanation: 'He works AT LEAST ("mindestens") 30 hours a week, sometimes more.' },
          { itemNumber: 51, statement: 'Je mehr Stunden er arbeitet, desto mehr verdient er.', correctOption: 'F', explanation: 'They are paid per delivery ("nach Aufträgen"), not by the hour.' },
          { itemNumber: 52, statement: 'Er findet es anstrengend, jeden Tag 70 bis 120 Kilometer Rad zu fahren.', correctOption: 'F', explanation: 'The cycling is fine — it’s the frequent stops in between ("die Stopps zwischendurch") that tire him out.' },
          { itemNumber: 53, statement: 'Ihm gefällt, dass er sich gut mit seinen Kollegen versteht.', correctOption: 'R', explanation: 'He praises the friendly community ("nette Gemeinschaft, guter Zusammenhalt").' },
          { itemNumber: 54, statement: 'Die größte Gefahr sieht er in den vielen Autos auf der Straße.', correctOption: 'F', explanation: 'He refuses to single out cars — says every road user has bad apples.' },
          { itemNumber: 55, statement: 'Zwischen den alten und den jungen Kollegen gibt es wenig Kontakt.', correctOption: 'F', explanation: 'Younger riders often stay in touch with older colleagues even after leaving the job.' },
        ],
      },
      hv3: {
        instruction: HV3_INSTRUCTION,
        maxPlaysStrict: 2,
        audioUrl: '',
        transcript:
          'Durchsage 1 (Aufgabe 56): Liebe Kundinnen und Kunden, an unserer Fleischtheke haben wir heute ein besonderes Angebot für Sie: frische Steaks von Rind oder Schwein für nur 4,99 Euro pro Kilo – aber nur solange der Vorrat heute reicht!\n\nSprecher 2 (Aufgabe 57): Und hier der Wetterbericht: Der Samstag beginnt mit Wolken und leichtem Regen. Am Nachmittag klart es auf und die Sonne lässt sich wieder sehen. Am Abend bleibt es trocken und mild bei Temperaturen zwischen 20 und 25 Grad.\n\nSprecher 3 (Aufgabe 58): Verkehrsservice: Die A8 Richtung Stuttgart ist bis einschließlich Samstag früh wegen Bauarbeiten gesperrt. Im Moment melden die Autofahrer auf der Umleitung mehrere Kilometer Stau.\n\nSprecher 4 (Aufgabe 59): Guten Tag, hier spricht Holzmann. Leider bin ich diese Woche geschäftlich unterwegs. Wir müssen den Termin am Donnerstag also leider auf nächste Woche verschieben. Bitte rufen Sie mich zurück.\n\nSprecher 5 (Aufgabe 60): Für alle Rockfans in der Region: Das Konzert der „Ärzte“ am kommenden Freitag ist leider restlos ausverkauft. Wer aber noch einen Monat warten kann, der sollte sich den Hessentag in Homburg vormerken, denn dort tritt die Band am 15. September auf.',
        items: [
          { itemNumber: 56, speaker: 'Durchsage 56', statement: 'Bis Samstag sind Steaks von Rind und Schwein im Angebot.', correctOption: 'F', explanation: 'The steak deal is ONLY TODAY ("heute"), not until Saturday.' },
          { itemNumber: 57, speaker: 'Durchsage 57', statement: 'Am Samstagabend soll es gutes Wetter geben.', correctOption: 'R', explanation: 'By afternoon/evening it clears up to sunny 20–25 °C.' },
          { itemNumber: 58, speaker: 'Durchsage 58', statement: 'Auf der A8 werden das ganze Wochenende Staus erwartet.', correctOption: 'F', explanation: 'Closure ends early Saturday morning — traffic jams are happening right now, not all weekend.' },
          { itemNumber: 59, speaker: 'Durchsage 59', statement: 'Herr Holzmann hat diese Woche keine Zeit.', correctOption: 'R', explanation: 'He is away on business this week and asks to reschedule.' },
          { itemNumber: 60, speaker: 'Durchsage 60', statement: 'Es gibt in vier Wochen noch ein Konzert der „Ärzte“.', correctOption: 'R', explanation: 'Wait one month ("einen Monat warten") for their next gig at Hessentag.' },
        ],
      },
      sa: {
        scenarioTitle: 'Einladung zur Party in Wien (Tobias)',
        senderName: 'Tobias',
        senderSubject: 'Neue Wohnung & Party in Wien',
        incomingMessage:
          'Wien, den ...\nLiebe/r ...,\nerinnerst du dich an den schönen Urlaub am Bodensee? Ich wollte dir schon die ganze Zeit schreiben, hatte aber wenig Zeit. Jetzt hat es endlich geklappt.\nWie geht es dir? Bei mir läuft alles super. Ich bin inzwischen mit dem Studium fertig und hoffe, dass ich bald eine Arbeit finde.\nUnd das Beste: Ich habe endlich eine größere Wohnung gefunden. Und das möchte ich feiern. Hast du Lust, mich zu besuchen und mitzufeiern?\nDie Party findet am Samstag, dem 5. September statt. Für Essen und Trinken ist gesorgt. Du brauchst nichts mitzubringen, außer vielleicht Musik aus deinem Land. Wir wollen ja auch tanzen!\nUnd wenn du schon mal in Wien bist, kannst du auch etwas länger bleiben. Schlafen kannst du bei mir, Platz gibt es genug. Überleg es dir, ich würde mich sehr freuen, dich wiederzusehen. Meine neue Adresse ist Linzer Straße 400, 1140 Wien. Und am Sonntag könnte ich dir Wien zeigen, die Stadt wird dir bestimmt gefallen.\nLass bald etwas von dir hören!\nViele Grüße\nTobias',
        instruction: 'Antworten Sie Ihrem Bekannten. Schreiben Sie in Ihrem Brief etwas zu allen vier Punkten:',
        leitpunkte: [
          'dass Sie gern kommen möchten',
          'ob Sie noch jemanden mitbringen können',
          'was Sie mitbringen möchten: Musik? Sonst etwas?',
          'wie Sie sich auf einen Besuch Wiens vorbereiten können',
        ],
        closingNote: 'Vergessen Sie Datum und Anrede nicht, und schreiben Sie auch eine passende Einleitung und einen passenden Schluss.',
        register: 'informal',
        targetWordsMin: 120,
        targetWordsMax: 160,
        sampleResponse:
          'Frankfurt, den 10. August 20...\n\nLieber Tobias,\n\nvielen Dank für deinen Brief! Ich habe mich sehr darüber gefreut. Natürlich erinnere ich mich noch gut an unseren Urlaub am Bodensee. Herzlichen Glückwunsch zum Studienabschluss und zur neuen Wohnung!\n\nGerne komme ich am Samstag, dem 5. September zu deiner Party nach Wien. Ich wollte dich aber fragen, ob ich vielleicht meine Freundin Lisa mitbringen kann. Sie ist sehr nett und möchte Wien auch gern kennen lernen.\n\nMusik aus meinem Heimatland bringe ich sehr gern mit, ich habe tolle CDs zum Tanzen. Außerdem möchte ich dir eine kleine Überraschung für deine neue Wohnung schenken. Hast du vielleicht einen Wunsch?\n\nWie kann ich mich am besten auf Wien vorbereiten? Kannst du mir einen guten Reiseführer empfehlen? Ich freue mich schon riesig darauf, dich bald wiederzusehen!\n\nBis bald und viele liebe Grüße\nTom',
      },
      oral: {
        part1Topics: ['Name & Wohnort', 'Beruf/Studium', 'Deutschlernen', 'Hobbys'],
        part2Topic: 'Mobilität & Urlaub: Urlaubsziele und Verkehrsmittel',
        part2Prompt: 'Fassen Sie die wichtigsten Aussagen zu Urlaubszielen und Verkehrsmitteln zusammen und erzählen Sie, wie und wo Sie am liebsten Urlaub machen.',
        part3Scenario: 'Sie und Ihre Nachbarin / Ihr Nachbar möchten beim kommenden Straßenfest einen Stand organisieren.',
        part3Points: ['Was verkaufen?', 'Wer mietet den Stand?', 'Einkauf & Preise', 'Wann anfangen?'],
      },
    },
  },

  // =========================================================================
  // PT-02: Prüfungstraining Modelltest 1 (PDF pp. 123–134)
  // =========================================================================
  {
    num: 2,
    title: 'telc Deutsch B1 · Prüfungstraining 2 (Modelltest 1)',
    subtitle: 'Singen, Zahle was du willst & Babysitter',
    description:
      'Modelltest 1 aus Cornelsen Prüfungstraining B1: Leseverstehen (Singen, Zahle was du willst, Anzeigen), Sprachbausteine (Erik im Krankenhaus, Babysitter), Hörverstehen & Brief an Thomas.',
    content: {
      lv1: {
        instruction: LV1_INSTRUCTION,
        headlines: [
          { id: 'a', text: 'Durch Sport und gesunde Ernährung fit auch im Alter' },
          { id: 'b', text: 'Nicht jeder kann singen' },
          { id: 'c', text: 'Freizeitangebote für Familien' },
          { id: 'd', text: 'Sportliche Angebote für Ältere sollen verbessert werden' },
          { id: 'e', text: 'Durch Sport im Alter keine Krankheiten mehr' },
          { id: 'f', text: 'Singen ist gut für die Gesundheit' },
          { id: 'g', text: 'Freizeitverhalten der Österreicher stark verändert' },
          { id: 'h', text: 'Immer mehr ältere Menschen besuchen Sportvereine' },
          { id: 'i', text: 'Familienurlaub an mehr als siebzig Orten' },
          { id: 'j', text: 'Nichts tun gewinnt immer mehr an Bedeutung' },
        ],
        items: [
          {
            itemNumber: 1,
            label: 'Text 1',
            body: 'Will man gesund und fröhlich sein, gibt es dafür ein einfaches und kostenloses Rezept: Singen. Wer singt, stärkt sein Abwehrsystem. Dies haben Wissenschaftler der Universität Frankfurt am Main nachgewiesen. Bei Sängern, die nur eine Stunde gesungen hatten, zeigten die Blutproben bereits erstaunliche Veränderungen: Die Konzentration von Immunglobulin A sowie Kortisol hatte sich erhöht – ein klares Zeichen für die Steigerung der Abwehrfähigkeit des Körpers. Psychologen weisen darauf hin, dass Singen auch Lebensmut und Selbstvertrauen steigert. Wer behauptet, er könne nicht singen, hat höchstwahrscheinlich unrecht. Fast jeder hat musikalische Begabung: Auch das Singen unter der Dusche hat seine Wirkung!',
            correctOption: 'f',
            explanation: 'Scientists proved singing boosts the immune system and confidence — even singing in the shower helps!',
          },
          {
            itemNumber: 2,
            label: 'Text 2',
            body: 'Auch ältere Menschen, die bisher wenig für ihre Gesundheit getan haben, können durch Sport und vernünftige Ernährung etwas gegen Krankheiten im Alter tun. „Dafür bin ich schon zu alt“, eine Ausrede, zu der viele gerne greifen, wurde jetzt widerlegt. In einer Studie, die vom New York Presbyterian Hospital / Weill Cornell Medical Center durchgeführt wurde, konnten die Wissenschaftler beweisen, dass auch Menschen, die älter als 65 Jahre sind, ihre Gesundheit verbessern können. Das Rezept ist sehr einfach: Sie müssen nur mehr Sport treiben und auf eine vernünftige Ernährung achten. Man kann auch mit 60 oder 70 Jahren die typischen Krankheiten des Alters vermeiden oder zumindest abschwächen.',
            correctOption: 'a',
            explanation: 'Both exercise AND sensible eating help older adults stay fit and reduce age-related illnesses (not "zero illnesses", which makes E too extreme).',
          },
          {
            itemNumber: 3,
            label: 'Text 3',
            body: 'Die Sommerferien stehen vor der Tür und viele Eltern, Kinder und Jugendliche suchen noch einen Ort, wo sie die wunderbarsten Tage des Jahres verbringen können. Um hierbei zu helfen, hat das Amt für Kinder, Jugendliche und Familien des Kreises Warendorf eine Broschüre herausgegeben, in der Angebote und Aktivitäten von mehr als siebzig verschiedenen Organisationen vorgestellt werden. Die einzelnen Veranstalter organisieren die Freizeitaktivitäten selbstständig. Das Ferienfreizeitheft kann man bei dem oben genannten Amt in Warendorf oder im Internet unter der Adresse www.kreis-warendorf.de bestellen.',
            correctOption: 'i',
            explanation: 'The brochure lists holiday activities from more than 70 different organizations ("mehr als siebzig") for families and kids.',
          },
          {
            itemNumber: 4,
            label: 'Text 4',
            body: 'Die Menschen werden immer älter und eine gesunde Lebensweise mit Freizeitsport wird immer wichtiger. Der Sportbund Leverkusen (SBL) hat eine Umfrage zum Thema „Sport der Älteren“ (über 50 Jahre) durchgeführt. 58 Prozent der Befragten gaben an, dass sie aktiv Sport treiben, 80 Prozent davon ein- bis zweimal wöchentlich. Walking und Jogging stehen mit 26 Prozent an der Spitze der Skala der beliebtesten Sportarten. Es folgen Radfahren, Badminton, Schwimmen, Tennis und Gymnastik. Damit ältere Menschen größeres Interesse am Sport haben und sich auch für die Vereinsarbeit interessieren, muss ein attraktives und wohnortnahes Angebot zur Verfügung stehen. Das haben die Vereine erkannt.',
            correctOption: 'd',
            explanation: 'Clubs realized they must offer attractive, local sports programs to get more older adults joining.',
          },
          {
            itemNumber: 5,
            label: 'Text 5',
            body: 'Österreichische Wissenschaftler haben festgestellt, dass die Freizeit immer wichtiger wird. Die Österreicher scheinen in ihrer Freizeit vor allem erholungsbedürftig zu sein. Endlich einmal lange ausschlafen, einfach nichts tun oder nur vor sich hinträumen, sind laut einer repräsentativen Umfrage des Instituts für Freizeitforschung heute wichtiger als früher. Wer jetzt glaubt, die Österreicher würden nur noch faul auf dem Sofa liegen, hat allerdings unrecht. Fernsehen, Radiohören und Lesen gehören nach wie vor zu den beliebtesten Freizeitaktivitäten. Auch beim Sport und dem Besuch von Kulturveranstaltungen konnten die Freizeitforscher eine Steigerung feststellen.',
            correctOption: 'g',
            explanation: 'The survey covers ALL shifts in Austrian leisure habits — resting more PLUS increased sports and cultural visits.',
          },
        ],
      },
      lv2: {
        instruction: LV2_INSTRUCTION,
        articleTitle: 'Zahle, was du willst',
        articleSubtitle: 'Preis-Experiment bei vielen Kunden beliebt',
        articleParagraphs: [
          'Gut haben die fünf Studenten im persischen Restaurant Kish in Frankfurt zu Mittag gegessen. Restaurantbesitzer Feily schaut nach: Nur 25 Euro liegen auf dem Tisch – dabei kosten allein die Getränke mehr als halb so viel. Früher mussten die Studenten wesentlich mehr zahlen. „Hauptsache, die Gäste sind zufrieden“, sagt er und freut sich trotzdem.',
          'Bei Feily dürfen die Mittagsgäste selbst entscheiden, wie viel sie zahlen. Das Restaurant macht mit bei dem Preis-Experiment „Zahle, was du willst“, wobei jeder Kunde selbst bestimmt, was er zahlt. „Zahle, was du willst“ ist ein zweiwöchiges Projekt von Wirtschaftsforschern der Johann-Wolfgang-Goethe-Universität. Der Kunde kann risikolos einen neuen Anbieter testen und in Abhängigkeit seiner Zufriedenheit den Preis festlegen. Für den Anbieter besteht dann die Chance, auf diese Weise neue Kunden zu gewinnen.',
          'Das Projekt startet mit zunächst drei Projektpartnern: dem persischen Restaurant Kish sowie zwei Friseursalons. Alle waren von der Idee überzeugt: „Wir glauben an unsere Produkte und unser Können, sodass wir keine Angst haben, dass zu wenig bezahlt wird. Wir akzeptieren jeden Preis, weil wir unseren Kunden vertrauen.“',
          'Feily hat die Aktion deutlich mehr Gäste gebracht, 70 Prozent der neuen Kunden wollen das Restaurant erneut besuchen. Feily sagt offen, dass sein Mittagstisch keinen Gewinn abwirft. Ihm ist es aber wichtiger, dass sein Restaurant bekannter wird und die Kunden wiederkommen. Am Ende würde, wenn man alles zusammenzählt, die richtige Summe herauskommen. „Durch die Aktion habe ich auch abends mehr Gäste, und da gelten die normalen Preise.“',
          'Beim Frankfurter Projekt „Zahle, was du willst“ freuten sich auch die teilnehmenden Friseure über neue Kunden. In den Wochen zuvor konnte kaum ein neuer Gast begrüßt werden. „Das hat sie sehr gut gemacht“, lobt eine Kundin ihre Friseurin. Obwohl Waschen, Schneiden und Fönen eigentlich 40 Euro kosten, will sie nur 20 Euro zahlen. Sie würde sonst auch nicht mehr zahlen und außerdem wäre sie arbeitslos.',
          'In der Gastronomie gibt es schon mehrjährige Erfahrungen. Seit seiner Gründung im April 2005 entscheiden die Gäste im Wiener Restaurant Deewan über die Höhe der Rechnungen. Auch ein Berliner Weingeschäft überlässt den Preis seinen Kunden. Und die Fans der britischen Band Radiohead durften im Herbst selbst entscheiden, wie viel sie im Internet für das Download des neuen Albums In Rainbows bezahlen.',
        ],
        items: [
          {
            itemNumber: 6,
            prompt: 'Das Projekt „Zahle, was du willst“ ist für die teilnehmenden Betriebe interessant,',
            options: [
              { id: 'a', text: 'weil die Betriebe den Wissenschaftlern der Universität vertrauen.' },
              { id: 'b', text: 'weil die Kunden die Anbieter und die Anbieter die Kunden testen können.' },
              { id: 'c', text: 'weil sie hoffen, dadurch neue Kunden zu bekommen.' },
            ],
            correctOption: 'c',
            explanation: 'Businesses join for the chance to win new customers ("auf diese Weise neue Kunden zu gewinnen").',
          },
          {
            itemNumber: 7,
            prompt: 'Der Restaurantbesitzer Feily ist mit den 25 Euro zufrieden,',
            options: [
              { id: 'a', text: 'weil die Studenten keine teuren Getränke bestellt haben.' },
              { id: 'b', text: 'weil die Studenten zum ersten Mal sein Restaurant besucht haben.' },
              { id: 'c', text: 'obwohl die Studenten viel mehr konsumiert haben.' },
            ],
            correctOption: 'c',
            explanation: 'Normally they would have paid much more (drinks alone cost over half of 25 €), yet Feily is happy as long as guests are satisfied.',
          },
          {
            itemNumber: 8,
            prompt: 'Das Restaurant Kish',
            options: [
              { id: 'a', text: 'bietet auch abends preiswertes Essen an.' },
              { id: 'b', text: 'hat durch das Projekt mehr Besucher bekommen.' },
              { id: 'c', text: 'hat durch das Projekt weniger Gewinn gemacht.' },
            ],
            correctOption: 'b',
            explanation: 'It brought noticeably more guests at lunch AND in the evening (when regular prices apply!).',
          },
          {
            itemNumber: 9,
            prompt: 'In den teilnehmenden Friseursalons',
            options: [
              { id: 'a', text: 'gab es vor dem Projekt wenig neue Kunden.' },
              { id: 'b', text: 'wurden bei dem Projekt vor allem Kunden bedient, die arbeitslos sind.' },
              { id: 'c', text: 'kostet Waschen, Schneiden und Föhnen jetzt nur noch 20 Euro.' },
            ],
            correctOption: 'a',
            explanation: 'In the weeks before the project, hardly any new customers came in ("kaum ein neuer Gast begrüßt werden").',
          },
          {
            itemNumber: 10,
            prompt: 'Das Projekt „Zahle, was du willst“',
            options: [
              { id: 'a', text: 'gibt es inzwischen auch für Internetnutzung.' },
              { id: 'b', text: 'hat zwei Wochen gedauert.' },
              { id: 'c', text: 'wurde bereits 2005 in Frankfurt durchgeführt.' },
            ],
            correctOption: 'b',
            explanation: 'Paragraph 2 explicitly calls it a two-week project ("ein zweiwöchiges Projekt"). (2005 was Restaurant Deewan in Vienna, not Frankfurt.)',
          },
        ],
      },
      lv3: {
        instruction: LV3_INSTRUCTION,
        ads: [
          { id: 'a', title: 'Sommerbaden im Panoramabad mit großem Außenbecken', body: 'Schwimmen bis Mitternacht mit Cocktailbar während der Sommermonate immer samstags bis 1.00 Uhr.', contact: 'Panoramabad, Plauener Straße 60, 37085 Göttingen' },
          { id: 'b', title: 'Katze entlaufen', body: 'Wer hat unsere Matia gesehen? Schwarz-weiße Katze, grüne Augen, trägt rotes Halsband, entlaufen Nähe Botanischer Garten. Bitte melden!', contact: 'Tel.: 0551 59 48 52 / 0172 8588477' },
          { id: 'c', title: 'Partyservice Finecatering', body: 'Buffets von 10 bis 100 Personen · Feinste Salate, Hochzeitsservice, Messe-Service, Betriebsfeiern', contact: 'Hanauer Landstraße 111, 37073 Göttingen, Tel.: 0551 78821' },
          { id: 'd', title: 'Der Tierladen · Alles für Ihren Hund und Ihre Katze', body: 'Ist Ihr Tier krank? Wir kümmern uns um diätgerechtes Futter. Öffnungszeiten Mo–Fr 9.00–18.30 Uhr, Sa 9.00–14.00 Uhr.', contact: 'Bebelstr. 15, Tel.: 730108' },
          { id: 'e', title: 'Mitfahrzentrale Zentrum', body: 'Fahrgemeinschaften bilden · Benzinkosten teilen · Gemeinsam zur Arbeit · Gemeinsam in den Urlaub. Auch regelmäßige Fahrten nach Frankreich und Italien.', contact: 'Tel.: 0551 111333' },
          { id: 'f', title: 'Wellness Bad am Forsthaus', body: 'Erlebnisbad mit Whirlpools, Außenbecken, Sonnenstudio und Gastronomie · Planschbecken für Nichtschwimmer · Täglich 9.00–20.00 Uhr.', contact: 'Forsthausstr. 27, 37073 Göttingen' },
          { id: 'g', title: 'URLAUBSANGEBOTE (www.urlaub.de)', body: 'Hilfe bei der Urlaubsplanung? Nutzen Sie unsere Datenbank mit attraktiven Reiseangeboten für Ihren Urlaub in Deutschland. Städteurlaub – Urlaub in den Bergen – Urlaub am Wasser – Küsten und Inseln – Flüsse – Seen.' },
          { id: 'h', title: 'Partyfun · Partyzubehör von Eltern für Eltern', body: 'Alles für Ihre Kinderparty: Kostüme, Geschenke-Tische, Partykoffer und Zauberkoffer ab 15 € und vieles mehr.', contact: 'Alte Gasse 12, 37081 Göttingen' },
          { id: 'i', title: 'Autoglas-Service', body: 'Ihr Partner für Autoglas im Landkreis Göttingen. Sie haben das Auto – wir haben die passenden Scheiben. Einbau sofort.', contact: 'Ischenröder Str. 13, 37310 Gleichen, Tel.: 05592 8130' },
          { id: 'j', title: 'Auto-Service Check (ab 25 Euro)', body: 'Ölstand · Kühlwasser · Stoßdämpfer · Bremsen · Mo–Fr 7.30–16.00 Uhr', contact: 'Flörsheimer Straße 44, Tel.: 0551 94422' },
          { id: 'k', title: 'Flüge in alle Welt (www.fliegweg.de)', body: 'Unsere Angebote nach dem 1.8. (Ende der Sommerferien): New York ab € 400, Toronto ab € 419, Mallorca ab € 99, Paris ab € 99. Tarife für Hin- und Rückflug. Alle Flüge ab Frankfurt/Main.' },
          { id: 'l', title: 'Kätzchen gesucht', body: 'Wir suchen für unseren kleinen Tim (3 Jahre alt) ein liebes Kätzchen. Wir haben eine große Wohnung und Erfahrung mit Haustieren.', contact: 'Tel.: 34 67 99' },
        ],
        items: [
          { itemNumber: 11, text: 'Sie wollen in Urlaub fahren und vorher Ihr Auto noch überprüfen lassen.', correctOption: 'j', explanation: 'Ad J offers an Auto-Service Check (oil, coolant, brakes, shocks) before a trip.' },
          { itemNumber: 12, text: 'Sie suchen einen günstigen Flug von Frankfurt nach Mallorca.', correctOption: 'k', explanation: 'Ad K flies from Frankfurt/Main to Mallorca from €99.' },
          { itemNumber: 13, text: 'Sie möchten in Urlaub fahren und haben niemanden, der sich um Ihre Katzen kümmert.', correctOption: 'x', explanation: 'No cat-sitting service exists: L wants to adopt a kitten, B lost a cat, and D sells pet food.' },
          { itemNumber: 14, text: 'Ihre Schwester heiratet und Sie haben die Organisation für das Festessen übernommen. Sie suchen Hilfe für die Vorbereitung und Lieferung des Essens.', correctOption: 'c', explanation: 'Partyservice Finecatering offers buffets and wedding catering ("Hochzeitsservice").' },
          { itemNumber: 15, text: 'Es ist ein schöner Sommerabend. Nach einem Kinobesuch möchten Sie noch schwimmen gehen.', correctOption: 'a', explanation: 'Panoramabad stays open late ("Schwimmen bis Mitternacht ... bis 1.00 Uhr"), whereas F closes at 20:00.' },
          { itemNumber: 16, text: 'Ihr Hund ist krank und braucht besonderes Futter.', correctOption: 'd', explanation: 'Der Tierladen provides special diet food for sick pets ("diätgerechtes Futter").' },
          { itemNumber: 17, text: 'Sie haben auf einem Spaziergang eine schwarz-weiße Katze gefunden, die nicht mehr nach Hause findet. Sie suchen den Besitzer, um die Katze zurückzugeben.', correctOption: 'b', explanation: 'Ad B is looking for a lost black-and-white cat named Matia.' },
          { itemNumber: 18, text: 'Der Sohn Ihrer Nachbarin feiert nächstes Wochenende Kindergeburtstag. Für das Fest suchen Sie noch eine Idee für eine Überraschung.', correctOption: 'h', explanation: 'Partyfun rents party & magic boxes ("Zauberkoffer") for kids’ birthdays.' },
          { itemNumber: 19, text: 'Morgen fangen die Schulferien an und Sie möchten günstig von Frankfurt nach Paris reisen.', correctOption: 'x', explanation: 'Watch the date trap! Ad K flights only start AFTER summer holidays ("nach dem 1.8. / Ende der Sommerferien"), and rideshare E is based in Göttingen.' },
          { itemNumber: 20, text: 'Sie möchten in den Sommerferien Urlaub auf einer deutschen Insel machen und suchen Angebote und Tipps.', correctOption: 'g', explanation: 'urlaub.de lists German holiday deals including coasts and islands ("Küsten und Inseln").' },
        ],
      },
      sb1: {
        instruction: SB1_INSTRUCTION,
        textTitle: 'Liebe Nicole (Im Krankenhaus)',
        paragraphs: [
          'Liebe Nicole,\ndanke für deine lieben Grüße. Ja, ich [[21]] auch nie gedacht, dass ich [[22]] einmal aus dem Krankenhaus schreiben muss.',
          'Du wolltest wissen, was passiert ist. Ich habe zu Weihnachten ein [[23]] Rennrad geschenkt bekommen und musste es natürlich sofort [[24]]. Ich [[25]] in den Wald gefahren und wollte mal sehen, wie schnell ich fahren kann. Irgendwie habe ich nicht aufgepasst, bin ausgerutscht und hingefallen. Das linke Bein hat mir unglaublich wehgetan. [[26]] Krankenhaus haben sie festgestellt, dass das Bein gebrochen war. Gestern [[27]] es operiert.',
          'Jetzt liege ich hier und muss Tabletten nehmen, [[28]] das Bein immer noch wehtut.\nAber am Wochenende kann ich nach Hause. Ich werde einen Gips bekommen und es [[29]] noch einige Zeit dauern, bis ich wieder normal laufen kann.\nWenn du Lust hast, besuche mich doch mal. Ich langweile [[30]] schrecklich.\nBis bald und liebe Grüße\nErik',
        ],
        items: [
          { itemNumber: 21, options: [{ id: 'a', text: 'hätte' }, { id: 'b', text: 'würde' }, { id: 'c', text: 'wäre' }], correctOption: 'a', explanation: '"haben" forms Konjunktiv II with "hätte": "ich hätte ... nie gedacht" (I never would have thought).' },
          { itemNumber: 22, options: [{ id: 'a', text: 'dir' }, { id: 'b', text: 'dich' }, { id: 'c', text: 'ihnen' }], correctOption: 'a', explanation: 'You write TO someone -> Dative "dir" ("dass ich dir ... schreiben muss").' },
          { itemNumber: 23, options: [{ id: 'a', text: 'neue' }, { id: 'b', text: 'neuen' }, { id: 'c', text: 'neues' }], correctOption: 'c', explanation: '"das Rennrad" is neuter singular with "ein" -> strong neuter "-es": "ein neues Rennrad".' },
          { itemNumber: 24, options: [{ id: 'a', text: 'ausprobieren' }, { id: 'b', text: 'ausprobiert' }, { id: 'c', text: 'auszuprobieren' }], correctOption: 'a', explanation: 'After modal verb "musste", the second verb stays in bare infinitive (no "zu"): "ausprobieren".' },
          { itemNumber: 25, options: [{ id: 'a', text: 'habe' }, { id: 'b', text: 'bin' }, { id: 'c', text: 'wurde' }], correctOption: 'b', explanation: '"fahren" as movement from A to B uses "sein" in Perfekt: "Ich bin ... gefahren".' },
          { itemNumber: 26, options: [{ id: 'a', text: 'in das' }, { id: 'b', text: 'in den' }, { id: 'c', text: 'im' }], correctOption: 'c', explanation: 'Static location ("at the hospital") uses "in" + Dative of "das Krankenhaus": "im Krankenhaus".' },
          { itemNumber: 27, options: [{ id: 'a', text: 'wird' }, { id: 'b', text: 'wurde' }, { id: 'c', text: 'worden' }], correctOption: 'b', explanation: '"Gestern" (yesterday) calls for past passive: "Gestern wurde es operiert" (it was operated on).' },
          { itemNumber: 28, options: [{ id: 'a', text: 'denn' }, { id: 'b', text: 'weil' }, { id: 'c', text: 'trotzdem' }], correctOption: 'b', explanation: 'The verb "wehtut" is at the end, so it must be subordinate "weil" (because) — "denn" keeps the verb in slot 2.' },
          { itemNumber: 29, options: [{ id: 'a', text: 'wird' }, { id: 'b', text: 'wirst' }, { id: 'c', text: 'werde' }], correctOption: 'a', explanation: '3rd-person singular subject "es" takes "wird": "es wird noch einige Zeit dauern".' },
          { itemNumber: 30, options: [{ id: 'a', text: 'sich' }, { id: 'b', text: 'mir' }, { id: 'c', text: 'mich' }], correctOption: 'c', explanation: 'Reflexive "sich langweilen" with "ich" takes Akkusativ "mich": "Ich langweile mich".' },
        ],
      },
      sb2: {
        instruction: SB2_INSTRUCTION,
        textTitle: 'Babysitter gesucht (Claudia Berger)',
        paragraphs: [
          'Anzeige: Babysitter gesucht. Brauche dringend eine liebe Person, die auf meine Tochter (fast 4) vormittags und manchmal abends aufpasst. Erfahrung sehr wichtig. Zuschriften an: Anja Groß, Heimchenweg 4, 35094 Lahntal.',
          'Sehr geehrte Frau Groß,\nich habe Ihre Anzeige im Göttinger Tageblatt gelesen und interessiere mich sehr [[31]] den Babysitterjob. Zurzeit studiere ich Pädagogik und habe schon [[32]] Erfahrung mit Kindern. Zuhause habe ich ein bis zweimal die Woche [[33]] die Tochter meiner Schwester (Zwillinge, 3 Jahre alt) aufgepasst. [[34]] habe ich einmal im Monat abends bei zwei anderen Familien als Babysitter gearbeitet. Ich bin flexibel, [[35]] es um Arbeitszeiten geht.',
          'Natürlich [[36]] ich noch gern wissen, für welche Uhrzeiten genau Sie jemanden suchen und was für Lohnvorstellungen Sie haben.\nFalls Sie Interesse [[37]], würde ich mich freuen, wenn Sie sich bei mir melden würden. Dann könnten wir einen Termin [[38]], um uns kennen zu lernen.\nSie erreichen mich [[39]] per E-Mail unter claudia-berger@t-online.de oder telefonisch unter 0172 / 334 56 89. Am [[40]] bin ich abends nach 20 Uhr zu erreichen.\nViele Grüße\nClaudia Berger',
        ],
        wordBank: [
          { id: 'a', word: 'AN' },
          { id: 'b', word: 'ANTWORTEN' },
          { id: 'c', word: 'AUF' },
          { id: 'd', word: 'AUSSERDEM' },
          { id: 'e', word: 'BESTEN' },
          { id: 'f', word: 'AUSMACHEN' },
          { id: 'g', word: 'ENTWEDER' },
          { id: 'h', word: 'FÜR' },
          { id: 'i', word: 'HABEN' },
          { id: 'j', word: 'MELDEN' },
          { id: 'k', word: 'SEHR' },
          { id: 'l', word: 'VIEL' },
          { id: 'm', word: 'WEIL' },
          { id: 'n', word: 'WENN' },
          { id: 'o', word: 'WÜRDE' },
        ],
        items: [
          { itemNumber: 31, correctOption: 'h', explanation: 'Fixed pair: "sich interessieren für" (+ Akkusativ).' },
          { itemNumber: 32, correctOption: 'l', explanation: '"viel Erfahrung" = a lot of experience with children.' },
          { itemNumber: 33, correctOption: 'c', explanation: 'Separable verb "aufpassen auf" (+ Akkusativ) -> "auf die Tochter aufgepasst".' },
          { itemNumber: 34, correctOption: 'd', explanation: '"Außerdem" (in addition) adds another babysitting experience before the verb "habe".' },
          { itemNumber: 35, correctOption: 'n', explanation: '"wenn es um Arbeitszeiten geht" = when it comes to working hours.' },
          { itemNumber: 36, correctOption: 'o', explanation: 'Polite question uses "würde ... gern wissen" (would like to know).' },
          { itemNumber: 37, correctOption: 'i', explanation: '"Falls Sie Interesse haben" (plural polite "Sie" -> haben).' },
          { itemNumber: 38, correctOption: 'f', explanation: 'Collocation: "einen Termin ausmachen" (to arrange an appointment).' },
          { itemNumber: 39, correctOption: 'g', explanation: '"entweder ... oder" = either by email or by phone.' },
          { itemNumber: 40, correctOption: 'e', explanation: 'Fixed phrase: "am besten" (= best / easiest way to reach me).' },
        ],
      },
      hv1: {
        instruction: HV1_INSTRUCTION,
        maxPlaysStrict: 1,
        audioUrl: '',
        transcript:
          'Sprecherin 1 (Aufgabe 41): Beim Einkaufen schaue ich zuerst, woher das Gemüse und das Obst kommen. Lebensmittel aus der eigenen Region sind einfach frischer, schmecken besser und schaden der Umwelt weniger, weil sie nicht um die halbe Welt geflogen werden.\n\nSprecher 2 (Aufgabe 42): Ehrlich gesagt mache ich mir über Kalorien, Vitamine oder Bio-Siegel überhaupt keine Gedanken. Ich esse einfach das, worauf ich gerade Hunger habe, meistens schnell etwas auf dem Weg nach Hause.\n\nSprecherin 3 (Aufgabe 43): Fleisch esse ich höchstens zweimal im Monat, und dann kaufe ich bewusst Bio-Fleisch vom Bauernhof. Das hat eine super Qualität, ist überhaupt nicht ungesund und den Tieren geht es dort viel besser.\n\nSprecher 4 (Aufgabe 44): Ich koche abends fast immer frisch mit viel Gemüse, Salat und Fisch. Mir schmeckt gesundes Essen einfach viel besser als Fertiggerichte, danach fühle ich mich fit und wach.\n\nSprecherin 5 (Aufgabe 45): Viele denken, gesund kochen sei furchtbar teuer. Das stimmt aber gar nicht! Saisonales Gemüse vom Wochenmarkt, Kartoffeln und Linsen kosten weniger als eine Tiefkühlpizza oder Fast Food.',
        items: [
          { itemNumber: 41, speaker: 'Aussage 41', statement: 'Die Sprecherin findet es wichtig, Lebensmittel aus der Region zu kaufen.', correctOption: 'R', explanation: 'She actively checks origin labels and prefers local food because it’s fresher and greener.' },
          { itemNumber: 42, speaker: 'Aussage 42', statement: 'Für den Sprecher ist gesunde Ernährung ein wichtiges Thema.', correctOption: 'F', explanation: 'He says he doesn’t care at all about calories, vitamins, or organic labels.' },
          { itemNumber: 43, speaker: 'Aussage 43', statement: 'Die Sprecherin findet auch Bio-Fleisch ungesund.', correctOption: 'F', explanation: 'She says organic farm meat has great quality and is NOT unhealthy at all.' },
          { itemNumber: 44, speaker: 'Aussage 44', statement: 'Der Sprecher isst gern gesund.', correctOption: 'R', explanation: 'He cooks fresh vegetables and fish most evenings and prefers healthy food to ready meals.' },
          { itemNumber: 45, speaker: 'Aussage 45', statement: 'Die Sprecherin findet, dass gesunde Ernährung nur etwas für Leute mit viel Geld ist.', correctOption: 'F', explanation: 'She directly disagrees: seasonal market veggies and lentils are cheaper than fast food!' },
        ],
      },
      hv2: {
        instruction: HV2_INSTRUCTION,
        maxPlaysStrict: 2,
        audioUrl: '',
        transcript:
          'Moderator: Frau Gisela Brandtner, Sie arbeiten als Meteorologin bei einer großen Versicherung. Haben Sie schon in Deutschland studiert?\n\nGisela: Nein, ich habe Meteorologie in Wien und ein Jahr in der Schweiz studiert. Danach hatte ich gleich gute Chancen, denn Wetterexperten werden überall gesucht. Um meinen Arbeitsplatz mache ich mir wirklich keine Sorgen.\n\nModerator: Wie sieht ein typischer Arbeitstag bei Ihnen aus?\n\nGisela: Einen festen Ablauf gibt es kaum, jeder Tag bringt neue Überraschungen. Wenn irgendwo ein schwerer Sturm oder Hochwasser droht, müssen wir sofort Analysen erstellen. Feuer bekämpfe ich natürlich nicht selbst draußen mit dem Schlauch, aber wir liefern den Einsatzkräften wichtige Wind- und Wetterdaten. Die meiste Zeit sitze ich allerdings am Computer und werte Satellitenbilder aus.\n\nModerator: Macht Ihnen diese Mischung Spaß?\n\nGisela: Ja, genau deshalb liebe ich meinen Beruf – es wird nie langweilig, weil immer neue Aufgaben auf dem Tisch liegen.\n\nModerator: War das schon Ihre erste Stelle?\n\nGisela: Nein, direkt nach der Uni habe ich zuerst auf einer Wetterstation in den Alpen gearbeitet, bevor ich später für ein Projekt ans Institut der Feuerwehr gewechselt bin.\n\nModerator: Gibt es auch etwas, das Sie nervt? Viele Wissenschaftler hassen ja den Papierkram.\n\nGisela: Ach, die Berichte am Ende eines Projekts gehören einfach dazu, das stört mich überhaupt nicht.\n\nModerator: Und wie war damals die Zeit auf der Wetterstation oben auf dem Berg?\n\nGisela: Das war eine fantastische, spannende Erfahrung mit viel Schnee und Sonne. Nur für Ausflüge in die Täler oder Städte hatten wir leider fast keine Zeit, weil die Messungen rund um die Uhr liefen.',
        items: [
          { itemNumber: 46, statement: 'Gisela hat im Ausland studiert.', correctOption: 'R', explanation: 'She studied in Vienna (Austria) and Switzerland.' },
          { itemNumber: 47, statement: 'Sie macht sich keine Sorgen, arbeitslos zu werden.', correctOption: 'R', explanation: 'Weather experts are in high demand, so she doesn’t worry about her job security.' },
          { itemNumber: 48, statement: 'Ihr Arbeitstag ist immer gleich.', correctOption: 'F', explanation: 'She says there is no fixed routine — every day brings new surprises.' },
          { itemNumber: 49, statement: 'Sie hilft, Brände zu löschen.', correctOption: 'F', explanation: 'She explicitly says she doesn’t fight fires herself; she only supplies wind/weather data.' },
          { itemNumber: 50, statement: 'Gisela arbeitet viel am Computer.', correctOption: 'R', explanation: 'Most of her time is spent at the computer analyzing satellite data.' },
          { itemNumber: 51, statement: 'Sie arbeitet gern in ihrem Beruf, weil es immer neue Aufgaben gibt.', correctOption: 'R', explanation: 'She loves the job because new tasks keep it from ever getting boring.' },
          { itemNumber: 52, statement: 'Giselas erste Arbeit war am Institut der Feuerwehr.', correctOption: 'F', explanation: 'Her FIRST job was at an Alpine weather station; the fire institute came later.' },
          { itemNumber: 53, statement: 'Ihr gefällt nicht, dass sie oft Berichte schreiben muss.', correctOption: 'F', explanation: 'Writing reports doesn’t bother her at all ("stört mich überhaupt nicht").' },
          { itemNumber: 54, statement: 'Die Arbeit auf der Wetterstation war sehr interessant.', correctOption: 'R', explanation: 'She calls it a fantastic, exciting experience.' },
          { itemNumber: 55, statement: 'Während ihrer Arbeit auf der Wetterstation hat sie viele spannende Ausflüge gemacht.', correctOption: 'F', explanation: 'Round-the-clock measurements left almost zero time for excursions.' },
        ],
      },
      hv3: {
        instruction: HV3_INSTRUCTION,
        maxPlaysStrict: 2,
        audioUrl: '',
        transcript:
          'Sprecher 1 (Aufgabe 56): Herzlichen Glückwunsch an alle Gewinner unseres Sommer-Gewinnspiels! Der erste Preis geht nach Schweden, doch die übrigen fünf Sachpreise verschicken wir an Gewinner in Deutschland und Österreich.\n\nSprecher 2 (Aufgabe 57): Fahrgastinformation der U-Bahn: Wegen Bauarbeiten an den Gleisen endet die Linie U3 heute bereits am Hauptbahnhof. Die Station Südbahnhof wird bis morgen früh nicht angefahren. Bitte nutzen Sie den Ersatzbus.\n\nSprecher 3 (Aufgabe 58): Letzter Aufruf für alle Passagiere des Lufthansa-Fluges LH 199 nach Stuttgart: Bitte begeben Sie sich sofort zum Ausgang B14, das Flugzeug ist zum Einsteigen bereit.\n\nSprecher 4 (Aufgabe 59): Guten Tag, hier spricht Lohmann vom Lieferservice. Ich stehe gerade mit Ihrem Paket vor der Baustelle in der Bahnhofstraße und komme hier einfach nicht weiter. Könnten Sie mir kurz erklären, wie ich fahren muss?\n\nSprecherin 5 (Aufgabe 60): Mit unserer kostenlosen Kundenkarte genießen Sie jeden Tag Vorteile: Sie sammeln bei jedem Einkauf Punkte und erhalten ab 200 Euro Einkaufswert im Monat einen Einkaufsgutschein per Post.',
        items: [
          { itemNumber: 56, speaker: 'Durchsage 56', statement: 'Alle Preise gehen nach Skandinavien.', correctOption: 'F', explanation: 'Only the 1st prize goes to Sweden; the other 5 go to Germany and Austria.' },
          { itemNumber: 57, speaker: 'Durchsage 57', statement: 'Die U-Bahn fährt heute nicht zum Südbahnhof.', correctOption: 'R', explanation: 'Due to track work, U3 stops at Hauptbahnhof and skips Südbahnhof today.' },
          { itemNumber: 58, speaker: 'Durchsage 58', statement: 'Fluggäste, die nach Stuttgart fliegen, sollen zum Ausgang 199 gehen.', correctOption: 'F', explanation: 'Number swap! 199 is the FLIGHT number (LH 199) — the gate is B14.' },
          { itemNumber: 59, speaker: 'Durchsage 59', statement: 'Herr Lohmann hat Probleme, den Weg zu finden.', correctOption: 'R', explanation: 'He is stuck at roadworks and asks for directions.' },
          { itemNumber: 60, speaker: 'Durchsage 60', statement: 'Mit der Kundenkarte kann man wöchentlich für 200 € einkaufen.', correctOption: 'F', explanation: '€200 is the MONTHLY spending threshold for a voucher — not a weekly shopping limit.' },
        ],
      },
      sa: {
        scenarioTitle: 'Geburtstag in Deutschland (Thomas)',
        senderName: 'Thomas',
        senderSubject: 'Geburtstag & Einladung',
        incomingMessage:
          'Hamburg, den ...\nLiebe/r ...,\ndanke für deinen Brief. Ich habe mich darüber sehr gefreut. Du fragst, wie man bei uns Geburtstag feiert.\nDer Geburtstag spielt bei uns eine große Rolle. Es gibt aber keine feste Regeln, wie er gefeiert wird. Natürlich gibt es Leute, die keinen Geburtstag feiern. Meistens macht man aber eine Party und lädt viele Leute ein, nicht nur die nähere Familie. Auf der Arbeit sammeln oft die Kollegen Geld und kaufen zusammen ein Geschenk.\nWichtig sind meistens die Kindergeburtstage. Die Eltern organisieren oft eine richtige Party mit großem Programm, der Geburtstagskuchen darf natürlich auch nicht fehlen.\nDann gibt es noch die runden Geburtstage, also wenn man 30, 40, 50 ... wird. Die feiert man meistens auch ganz groß.\nFeiert man bei euch auch Geburtstag? Und was sind eigentlich die wichtigsten Feste bei euch?\nUnd übrigens: Ich feiere nächsten Monat meinen Geburtstag und möchte dich herzlich einladen!\nLiebe Grüße\nThomas',
        instruction: 'Antworten Sie Thomas. Schreiben Sie in Ihrem Brief etwas zu den folgenden vier Punkten:',
        leitpunkte: [
          'was die wichtigsten Feste in Ihrem Land sind',
          'dass Sie gern zum Geburtstag von Thomas kommen',
          'wie man bei Ihnen Geburtstag feiert',
          'was Ihr Lieblingsfest ist',
        ],
        closingNote: 'Vergessen Sie Datum und Anrede nicht und schreiben Sie auch eine passende Einleitung und einen passenden Schluss.',
        register: 'informal',
        targetWordsMin: 120,
        targetWordsMax: 160,
        sampleResponse:
          'Berlin, den 14. Mai 20...\n\nLieber Thomas,\n\nvielen Dank für deinen interessanten Brief und die tolle Einladung! Ich komme sehr gern zu deinem Geburtstag nächsten Monat. Sag mir bitte noch Bescheid, an welchem Tag genau du feierst und was ich mitbringen soll.\n\nBei uns feiert man Geburtstage ganz ähnlich wie in Deutschland, besonders bei Kindern gibt es große Partys mit Kuchen und Spielen. Erwachsene laden oft Freunde ins Restaurant oder nach Hause ein.\n\nDie wichtigsten Feste in meinem Heimatland sind das Neujahrsfest und die Familienfeste im Frühling, bei denen wir gemeinsam traditionelle Gerichte kochen. Mein absolutes Lieblingsfest ist aber das Lichterfest im Herbst, weil überall Laternen brennen und die ganze Familie zusammenkommt.\n\nIch freue mich schon sehr auf deine Feier!\n\nBis bald und viele Grüße\nAlex',
      },
      oral: {
        part1Topics: ['Name & Herkunft', 'Familie & Wohnen', 'Sprachen & Beruf'],
        part2Topic: 'Internetnutzung & Online-Shopping',
        part2Prompt: 'Beschreiben Sie die wichtigsten Zahlen zur Internetnutzung und sprechen Sie über Ihre eigenen Erfahrungen beim Online-Einkauf.',
        part3Scenario: 'Sie möchten zu zweit am nächsten Wochenende einen Fahrradausflug machen.',
        part3Points: ['Wohin fahren?', 'Wie viele Kilometer pro Tag?', 'Übernachtung?', 'Wer kümmert sich um was?'],
      },
    },
  },

  // =========================================================================
  // PT-03: Prüfungstraining Modelltest 2 (PDF pp. 139–150)
  // =========================================================================
  {
    num: 3,
    title: 'telc Deutsch B1 · Prüfungstraining 3 (Modelltest 2)',
    subtitle: 'Verkehr, Geschäftsideen & Reklamation',
    description:
      'Modelltest 2 aus Cornelsen Prüfungstraining B1: Leseverstehen (Sicherheit, Wiener Café, Anzeigen), Sprachbausteine (Sessel-Reklamation, Partyraum), Hörverstehen & Brief an Melanie.',
    content: {
      lv1: {
        instruction: LV1_INSTRUCTION,
        headlines: [
          { id: 'a', text: 'Zu wenig Sicherheit in U- und S-Bahn' },
          { id: 'b', text: 'Mehr Sicherheit im Verkehr' },
          { id: 'c', text: 'Eine SMS sagt mehr als ihr Text' },
          { id: 'd', text: 'Hilfe für junge Fahranfänger' },
          { id: 'e', text: 'Der Umwelt zuliebe das Auto stehen lassen und Geld sparen' },
          { id: 'f', text: 'Eine Studie zeigt: Männer benutzen ihr Handy weniger als Frauen' },
          { id: 'g', text: 'Angebote für Unfallfahrer' },
          { id: 'h', text: 'Telefonieren mit dem Handy – bald auch in der U-Bahn möglich' },
          { id: 'i', text: 'Zahl der Verkehrsunfälle auf europäischen Straßen gesunken' },
          { id: 'j', text: 'Verkehrsunternehmen unzufrieden mit Klimaschutzprogramm' },
        ],
        items: [
          {
            itemNumber: 1,
            label: 'Text 1',
            body: 'Die Europäische Union plant, ab 2011 für Neuwagen eine Lichtpflicht am Tage einzuführen. Alle Pkws, die ab 2011 gebaut werden, sollen serienmäßig mit sogenannten Tagfahrleuchten, also zusätzlichen Lampen mit geringem Stromverbrauch, ausgestattet werden. Diese schalten sich beim Starten des Fahrzeugs automatisch ein. Von der neuen EU-Verordnung erhofft man sich eine Senkung der Zahl von Verkehrstoten. In einigen europäischen Ländern wie z. B. Italien, Dänemark, Finnland, Estland und Schweden wurde die Lichtpflicht schon eingeführt.',
            correctOption: 'b',
            explanation: 'Daytime running lights aim to reduce road fatalities ("Senkung der Zahl von Verkehrstoten") — they haven’t dropped EU-wide yet (so not I).',
          },
          {
            itemNumber: 2,
            label: 'Text 2',
            body: 'Etwa 130.000 junge Menschen jährlich werden zu stolzen Führerscheinbesitzern. Doch leider sind es gerade die Fahranfänger, die ein erhöhtes Unfallrisiko haben. Sie überschätzen gerne ihr eigenes Fahrvermögen und beurteilen kritische Situationen oft falsch. So gibt es leider an jedem Wochenende tödliche Unfälle von jungen Menschen. Das Bundesland Bayern startet deshalb den Modellversuch „Zweite Phase der Fahrausbildung“. Es handelt sich um freiwillige Fortbildungsseminare in Fahrschulen, in denen u. a. Sicherheitsübungen durchgeführt werden, um das Problembewusstsein gerade junger Fahranfänger im Straßenverkehr zu erhöhen.',
            correctOption: 'd',
            explanation: 'Bavaria is launching voluntary follow-up training seminars to help young new drivers avoid risky mistakes.',
          },
          {
            itemNumber: 3,
            label: 'Text 3',
            body: 'Der Verband Deutscher Verkehrsunternehmen (VDV) kritisiert, dass die Bundesregierung beim Klimaschutz das große Potenzial des öffentlichen Personennahverkehrs (ÖPNV) nicht beachtet. So würden im Klimaschutzprogramm der Regierung Busse und Bahnen gar nicht erwähnt. „Busse und Bahnen produzieren für die gleiche Leistung etwa zwei Drittel weniger CO2 als der Pkw“, so ein Sprecher des Verbandes. Wenn nur ein Prozent des Autoverkehrs vom ÖPNV übernommen würde, könnte man über eine Million Tonnen Kohlendioxid einsparen.',
            correctOption: 'j',
            explanation: 'The public-transit association (VDV) criticizes the government’s climate plan for ignoring buses and trains.',
          },
          {
            itemNumber: 4,
            label: 'Text 4',
            body: 'München – Um den Fahrgästen in der U-Bahn ein größeres Gefühl von Sicherheit zu geben, sollen auch Anrufe mit dem Handy aus der U-Bahn möglich werden. Im Gegensatz zur S-Bahn funktionieren Handys unter der Erde zurzeit nicht. Die Stadt wird in den nächsten Jahren Installationen in Auftrag geben, damit man auch aus der U-Bahn mit dem Handy telefonieren kann. Jahrelang war man gegen Handys in der U-Bahn, da sich über 60 % der Fahrgäste durch das Handy gestört fühlten. Neuere Umfragen haben aber gezeigt, dass der Wunsch der Fahrgäste nach Sicherheit wichtiger ist als das Bedürfnis nach Ruhe.',
            correctOption: 'h',
            explanation: 'Munich plans new installations over the next years so passengers will soon be able to call from underground U-Bahn stations.',
          },
          {
            itemNumber: 5,
            label: 'Text 5',
            body: 'Ein Psychologe hat Handy-Kurznachrichten von Männern und Frauen untersucht. Er kam zu dem Ergebnis, dass die SMS das Geschlecht der Absender verraten. Frauen und Männer kommunizieren per SMS unterschiedlich. Für das männliche Geschlecht sind eher kurze, sarkastische Nachrichten typisch, während weibliche Mitteilungen meist länger und emotionaler sind. Auch wenn Nachrichten zwischen Personen gleichen Geschlechts verschickt werden, verfassen Männer untereinander viel kürzere SMS. Sie passen sich aber an, wenn der Empfänger eine Frau ist, und versenden dann längere Nachrichten.',
            correctOption: 'c',
            explanation: 'The style of a text message reveals the sender’s gender ("das Geschlecht der Absender verraten") — it doesn’t say men text less overall.',
          },
        ],
      },
      lv2: {
        instruction: LV2_INSTRUCTION,
        articleTitle: 'Geschäftsidee: Wiener Café in Australien & Modische Computermaus',
        articleParagraphs: [
          '„Kreativ arbeiten und leben wollte ich als Kind schon“, erzählt Elna Trauner, in Wien geboren, heute Chefin einer Kaffeerösterei mit Coffeeshop in Castlemaine in Australien. In den 80er Jahren entdeckte sie ihr Interesse am Gastgewerbe. 1989 trat Edmund Schärf in ihr Leben – geboren in Baden bei Wien, mit fünf Jahren nach Australien emigriert – und auf Urlaub in Wien. Beide verliebten sich sofort und ein halbes Jahr später flog Elna zu ihrer großen Liebe nach Melbourne.',
          'Die beiden heirateten in Wien, danach begann Elna in Melbourne Designs für Kunstkarten und Briefpapier zu entwerfen. „2001 war das Geburtsjahr meines Sohnes Dorian und einer neuen Geschäftsidee: Edmund und ich wollten die Wiener Kaffeehauskultur nach Australien bringen.“ Das Paar fand ein altes Krankenhaus in Castlemaine. Edmund ging nach Österreich, um das Kaffeerösten zu lernen. Währenddessen entwickelte sie Logo und Verpackungen für das Label Coffee Basics. „In unserer Kaffee-Boutique gibt es Kaffeebücher, Kaffeegeschirr und außerdem Guglhupf, Apfelstrudel, Würstel. Damit bieten wir etwas an, was es hier sonst nicht gibt.“ Coffee Basics beschäftigt derzeit vier Mitarbeiter.',
          'Gute Geschäftsideen können auch aus einem Spaß heraus entstehen. Während eines Praktikums in einer Bank bemalten die damaligen Wirtschaftsstudenten Dirk Ruenz und Patrick Strumpf nach einer Firmenfeier sämtliche Computermäuse ihrer Abteilung mit Farbe. Doch am nächsten Morgen trafen sie nicht auf verärgerte, sondern auf erfreute Arbeitskollegen; die bunten Mäuse hatten ihnen gut gefallen. So war die Idee für die Herstellung von Computermäusen in ungewohnten Farben und Formen geboren.',
          '2003 gründeten Strumpf und Ruenz die Firma „Pat Says Now“ mit Hauptsitz in Zürich und einer Filiale in Deutschland. Mit verschiedenen Aktionen machen sie im Raum Zürich immer wieder auf ihr Unternehmen aufmerksam. Auf eine Demonstration gegen graue Mäuse in der Bahnhofstraße im vergangenen Jahr folgte vor kurzem die Herstellung der teuersten Computermaus der Welt. Das mit Brillanten versetzte Stück aus Weißgold wird der Firma vermutlich einen Platz im Guinness-Buch der Rekorde einbringen.',
        ],
        items: [
          {
            itemNumber: 6,
            prompt: 'Elna Trauner ging nach Australien,',
            options: [
              { id: 'a', text: 'weil ihr Freund dort lebte.' },
              { id: 'b', text: 'weil sie schon als Kind dort gelebt hatte.' },
              { id: 'c', text: 'weil sie sich dort verliebt hatte.' },
            ],
            correctOption: 'a',
            explanation: 'They fell in love in Vienna, and six months later she flew to Melbourne to join her partner Edmund who lived there.',
          },
          {
            itemNumber: 7,
            prompt: 'In der Kaffee-Boutique',
            options: [
              { id: 'a', text: 'arbeitet die ganze Familie mit.' },
              { id: 'b', text: 'gibt es viele Sachen, die man in Österreich nicht finden kann.' },
              { id: 'c', text: 'können die Gäste auch essen.' },
            ],
            correctOption: 'c',
            explanation: 'They serve Austrian treats like Guglhupf, apple strudel, and sausages ("Würstel").',
          },
          {
            itemNumber: 8,
            prompt: 'Um die Geschäftsidee Realität werden zu lassen,',
            options: [
              { id: 'a', text: 'stellte Elna Kaffeegeschirr und Kunstkarten her.' },
              { id: 'b', text: 'teilten sich beide die Arbeit auf.' },
              { id: 'c', text: 'musste das Paar in Österreich ein Diplom machen.' },
            ],
            correctOption: 'b',
            explanation: 'Edmund went to Austria to learn coffee roasting while Elna designed logos and packaging.',
          },
          {
            itemNumber: 9,
            prompt: 'Die Geschäftsidee, modische Computermäuse herzustellen,',
            options: [
              { id: 'a', text: 'entstand in einer Abteilung einer Bank.' },
              { id: 'b', text: 'hat den Studenten mehr Spaß gemacht als ihr Praktikum.' },
              { id: 'c', text: 'gefiel vielen Mitarbeitern.' },
            ],
            correctOption: 'a',
            explanation: 'They painted all the mice in their bank department as a joke during an internship — and that sparked the company.',
          },
          {
            itemNumber: 10,
            prompt: 'Während verschiedener Aktionen in Zürich',
            options: [
              { id: 'a', text: 'machen Strumpf und Ruenz Werbung für ihre Firma.' },
              { id: 'b', text: 'wurde die teuerste Computermaus der Welt gezeigt.' },
              { id: 'c', text: 'wurde vorgeschlagen, die Geschäftsidee in das Guinness-Buch der Rekorde aufzunehmen.' },
            ],
            correctOption: 'a',
            explanation: 'They repeatedly draw attention to ("machen ... auf ihr Unternehmen aufmerksam") their firm with publicity stunts in Zurich.',
          },
        ],
      },
      lv3: {
        instruction: LV3_INSTRUCTION,
        ads: [
          { id: 'a', title: 'Kreatives Zeichnen', body: 'Unsere Kreativkurse laden zum experimentellen Gestalten ein. Sie können Ihre Kenntnisse auffrischen. Bei gutem Wetter auch im Freien. Bitte mitbringen: Skizzen- und Zeichenblock.', contact: 'Institut für kreative Gestaltung, Tel.: 030/60203456' },
          { id: 'b', title: 'Aufbaukurs II (VHS Berlin Mitte)', body: 'Ausbau des Melodiespiels anhand von Melodien aus der zeitgenössischen Gitarrenmusik. Übungen im Solospiel und im Akkord-Melodiespiel. Voraussetzung: Spielpraxis.', contact: 'Di 19.30–21.00 Uhr' },
          { id: 'c', title: 'Großzügige 7-Zimmerwohnung über 2 Etagen', body: 'auf schönem ehemaligem Bauernhof in Dorfmitte. Miete 600 € zzgl. NK, Falkensee.', contact: 'Kontakt: 03322 92367' },
          { id: 'd', title: 'Nachmieter gesucht, ab sofort', body: '1-Zi + Wokü., ca. 55 m², Laminat, Blk. 475 € + NK/Kt. 5 Minuten bis zur Fußgängerzone.', contact: 'Tel.: 030/6544325' },
          { id: 'e', title: 'Musikhaus Schneider – das große Fachgeschäft', body: 'Gitarren, Bässe, Zubehör, Klaviere, Keyboards, Musikelektronik. Verkauf und Vermietung von Licht- und Tonanlagen.', contact: 'Mainzer Straße 111, 10715 Berlin' },
          { id: 'f', title: 'Gitarre (Dr. Hochs Konservatorium)', body: 'Das erste Kennenlernen des Gitarrenspiels · Vermittlung von elementaren Notenkenntnissen, leichten Akkorden, einfachen Melodien · Anfänge der Liedbegleitung. Sa + So 10.00–16.30.', contact: 'Bundesallee 73, 12161 Berlin, Tel.: 030/7187465' },
          { id: 'g', title: 'Trekking und Co', body: 'Ihr Fachgeschäft für Outdoor und Reiseartikel: Bekleidung – Bergsport – Campingmöbel – Fahrradtaschen – Rucksäcke – Schlafsäcke. Sonderangebot: Fahrrad-Reparatursets.', contact: 'Karl-Marx-Str. 5, 12055 Berlin' },
          { id: 'h', title: 'Klang-Werkstatt', body: 'Miteinander Instrumente bauen und Musik machen. Vermittlung von Musikpädagogen und Musiklehrern für verschiedene Instrumente, auch Hausbesuche.', contact: 'Klangwerkstatt@webmail.de' },
          { id: 'i', title: 'Schuhmacher Meisterbetrieb', body: 'Reparaturen · Schuhe weiten · Lederfärben · Näharbeiten aller Art · Taschen und Lederarbeiten · Mo–Fr 9.00–18.30 Uhr, Sa 9–14 Uhr.', contact: 'Stichstraße 17, Berlin Spandau, Tel.: 030/25242322' },
          { id: 'j', title: 'Bürofläche gesucht', body: 'Suche ab sofort repräsentative Bürofläche in zentraler Lage, 60–80 m² + Parkplatz, direkt vom Eigentümer.', contact: 'Markus Lorsch, 0172 3345271 / lorsch@webmail.de' },
          { id: 'k', title: 'Freizeit-Kreativ Urlaubskurse', body: 'Fremdsprachenkurse, Theater-, Klavier- und Musikkurse aller Art, Zeichenkurse, mit und ohne Vorkenntnisse, für Jugendliche und Erwachsene in der Toscana und an verschiedenen Urlaubsorten in Deutschland.', contact: 'Freizeit-Kreativ@xs4all.de' },
          { id: 'l', title: 'Berlin Neukölln · 1-Zi-App. möbliert', body: 'Für drei bis sechs Monate zu vermieten. Dusche/WC, Single-Kü., Miete 220 € + 100 € NK, U- und S-Bahn in der Nähe.', contact: 'Zeitwohnzentrale, Tel.: 0172/435 67 89' },
        ],
        items: [
          { itemNumber: 11, text: 'Ihr Sohn hat schon mehrere Bands mit der Gitarre begleitet und sucht einen Kurs, in dem er das Melodiespiel lernt.', correctOption: 'b', explanation: 'Aufbaukurs II trains melody playing ("Ausbau des Melodiespiels") and requires band/playing experience.' },
          { itemNumber: 12, text: 'Sie möchten Ihrer Tochter zum Geburtstag ein Musikinstrument schenken.', correctOption: 'e', explanation: 'Musikhaus Schneider sells guitars, pianos, keyboards, and more.' },
          { itemNumber: 13, text: 'Ihr Freund sucht eine kleine, verkehrsgünstig gelegene Wohnung mit Balkon.', correctOption: 'd', explanation: 'Ad D offers a 1-room flat with balcony ("Blk.") 5 minutes from the pedestrian zone.' },
          { itemNumber: 14, text: 'Sie haben von Ihren Schwiegereltern ein Klavier geerbt und möchten Klavier spielen lernen. Sie möchten Unterricht zu Hause.', correctOption: 'h', explanation: 'Klang-Werkstatt matches private music teachers for various instruments including home visits ("auch Hausbesuche").' },
          { itemNumber: 15, text: 'Sie wollen sich selbstständig machen und suchen Büroräume in guter Lage.', correctOption: 'x', explanation: 'Watch out! Ad J ("Suche ... Bürofläche") is someone else LOOKING for an office, not renting one out!' },
          { itemNumber: 16, text: 'Sie haben sich teure Sportschuhe gekauft, die Ihnen doch zu eng sind. Sie möchten sie weiten lassen.', correctOption: 'i', explanation: 'Schuhmacher Meisterbetrieb explicitly lists "Schuhe weiten" (stretching shoes).' },
          { itemNumber: 17, text: 'Sie möchten zeichnen lernen. Sie sind Anfänger. Gerne würden Sie den Kurs mit einem Ferienaufenthalt verbinden.', correctOption: 'k', explanation: 'Ad K offers drawing courses for beginners ("ohne Vorkenntnisse") in Tuscany & German holiday spots (unlike A, which refreshes existing skills).' },
          { itemNumber: 18, text: 'Ihr Geschäftskollege ist für einige Monate in Deutschland und sucht für diese Zeit eine Wohnung.', correctOption: 'l', explanation: 'Ad L rents a furnished 1-room apartment specifically for 3 to 6 months.' },
          { itemNumber: 19, text: 'Sie möchten in die Berge fahren und suchen gute Wanderschuhe.', correctOption: 'g', explanation: 'Trekking und Co is the outdoor & mountain-sports specialist ("Bergsport") for hiking gear.' },
          { itemNumber: 20, text: 'Sie möchten mit Ihrer Familie eine Wohnung auf dem Land kaufen.', correctOption: 'x', explanation: 'Trap! Ad C is a large farmhouse apartment FOR RENT ("Miete 600 €"), not for sale!' },
        ],
      },
      sb1: {
        instruction: SB1_INSTRUCTION,
        textTitle: 'Reklamation (Zwei Sessel)',
        paragraphs: [
          'Sehr geehrte Damen und Herren,\nam 2. Mai 2013 habe ich telefonisch bei [[21]] zwei Sessel bestellt. Sie wollten mir die Ware im Laufe des Monats Mai zuschicken. Inzwischen sind über zwei [[22]] vergangen und die Sessel [[23]] immer noch nicht angekommen.',
          'Am 30. Juni telefonierte ich mit [[24]] Serviceabteilung und es wurde mir gesagt, dass es Probleme wegen [[25]] Streiks beim Hersteller der Möbel gibt. Sie sagten mir, dass die Ware aber spätestens Ende Juni bei mir sein [[26]].',
          'Jetzt haben wir Mitte Juli und ich habe die Sessel immer noch nicht bekommen, [[27]] ich letzte Woche erneut telefonisch reklamiert habe.\nBis jetzt war ich mit dem Service, [[28]] Sie bieten, immer sehr [[29]]. Bitte schicken Sie mir die Sessel innerhalb der nächsten zwei Wochen, [[30]] muss ich leider von meinem Kaufvertrag zurücktreten.\nMit freundlichen Grüßen\nGerhard Roth',
        ],
        items: [
          { itemNumber: 21, options: [{ id: 'a', text: 'euch' }, { id: 'b', text: 'ihnen' }, { id: 'c', text: 'sie' }], correctOption: 'b', explanation: '"bei" ALWAYS takes Dative -> formal "bei Ihnen".' },
          { itemNumber: 22, options: [{ id: 'a', text: 'Monat' }, { id: 'b', text: 'Monate' }, { id: 'c', text: 'Monaten' }], correctOption: 'b', explanation: 'Subject plural Nominative after "über zwei": "zwei Monate sind vergangen".' },
          { itemNumber: 23, options: [{ id: 'a', text: 'sind' }, { id: 'b', text: 'haben' }, { id: 'c', text: 'waren' }], correctOption: 'a', explanation: 'Movement verb "ankommen" forms present Perfekt with "sein": "sind ... angekommen".' },
          { itemNumber: 24, options: [{ id: 'a', text: 'seiner' }, { id: 'b', text: 'Ihrer' }, { id: 'c', text: 'ihrer' }], correctOption: 'b', explanation: 'Formal letter to a company ("mit" + Dative feminine "die Abteilung") -> capitalized "mit Ihrer Serviceabteilung".' },
          { itemNumber: 25, options: [{ id: 'a', text: 'einen' }, { id: 'b', text: 'einer' }, { id: 'c', text: 'eines' }], correctOption: 'c', explanation: '"wegen" takes Genitive; masculine "der Streik" uses "eines Streiks".' },
          { itemNumber: 26, options: [{ id: 'a', text: 'wäre' }, { id: 'b', text: 'werden' }, { id: 'c', text: 'würde' }], correctOption: 'c', explanation: 'Reported future/promise in Konjunktiv II for singular "die Ware": "bei mir sein würde".' },
          { itemNumber: 27, options: [{ id: 'a', text: 'aber' }, { id: 'b', text: 'deswegen' }, { id: 'c', text: 'obwohl' }], correctOption: 'c', explanation: 'Verb "habe" is pushed to the end, so it’s a subordinate clause of contrast -> "obwohl" (even though).' },
          { itemNumber: 28, options: [{ id: 'a', text: 'das' }, { id: 'b', text: 'den' }, { id: 'c', text: 'dem' }], correctOption: 'b', explanation: 'Relative pronoun referring to masculine "der Service" as Akkusativ object of "bieten": "den Sie bieten".' },
          { itemNumber: 29, options: [{ id: 'a', text: 'zufrieden' }, { id: 'b', text: 'zufriedener' }, { id: 'c', text: 'am zufriedensten' }], correctOption: 'a', explanation: '"sehr" always takes the base adjective form (never comparative/superlative): "sehr zufrieden".' },
          { itemNumber: 30, options: [{ id: 'a', text: 'oder' }, { id: 'b', text: 'sonst' }, { id: 'c', text: 'und' }], correctOption: 'b', explanation: '"sonst" (= otherwise) fits before the inverted verb "muss ich..." ("sonst muss ich zurücktreten").' },
        ],
      },
      sb2: {
        instruction: SB2_INSTRUCTION,
        textTitle: 'Partyraumvermietung (Julia Dahlmann)',
        paragraphs: [
          'Anzeige: Partyraumvermietung im Nachbarschaftszentrum Amendestraße. Suchen Sie einen Partyraum für Geburtstagsfeiern, Betriebsfeiern, Afterwork-Partys usw.? Geeignet für ca. 100 Personen mit Küche, Herd, Geschirr, Besteck, Kühlschrank, Geschirrspüler. Discoanlage vorinstalliert. Bringen Sie Ihre Verpflegung selber mit! Amendestr. 41, 15409 Berlin.',
          'Sehr geehrte Damen und Herren,\nin der Zeitung haben wir Ihre Anzeige „Partyraumvermietung“ gelesen. Mein Freund und ich haben [[31]] September Geburtstag [[32]] suchen für eine gemeinsame Geburtstagsparty am Samstag, den 6. September einen Partyraum. Essen und Trinken würden wir selbst mitbringen. Ideal finden wir, [[33]] es eine Discoanlage gibt.',
          'In diesem Zusammenhang haben wir [[34]] eine Frage: Muss der Raum schon in der Nacht von Samstag auf Sonntag saubergemacht werden oder ist das auch am Sonntag [[35]]?',
          'Wir würden gern mit Ihnen einen Termin vereinbaren, [[36]] wir den Raum besichtigen können. Dann können wir auch [[37]] den Preis sprechen. Leider konnten wir Sie heute telefonisch nicht erreichen, [[38]] bitten wir Sie auf diesem Weg den Partyraum für den 6. September zu reservieren.\n[[39]] der Raum an diesem Tag nicht mehr frei sein, würde uns auch der 13. oder 20. September [[40]]. Wir sind am besten unter der Nummer 0171 / 432 27 89 erreichbar. Vielen Dank!\nMit freundlichen Grüßen\nJulia Dahlmann',
        ],
        wordBank: [
          { id: 'a', word: 'WANN' },
          { id: 'b', word: 'DASS' },
          { id: 'c', word: 'DESHALB' },
          { id: 'd', word: 'FÜR' },
          { id: 'e', word: 'GEHEN' },
          { id: 'f', word: 'IM' },
          { id: 'g', word: 'MEHR' },
          { id: 'h', word: 'MÖGLICH' },
          { id: 'i', word: 'NOCH' },
          { id: 'j', word: 'PASSEN' },
          { id: 'k', word: 'SCHON' },
          { id: 'l', word: 'UND' },
          { id: 'm', word: 'ÜBER' },
          { id: 'n', word: 'WEIL' },
          { id: 'o', word: 'SOLLTE' },
        ],
        items: [
          { itemNumber: 31, correctOption: 'f', explanation: 'Months ALWAYS take "im" (= in dem): "im September".' },
          { itemNumber: 32, correctOption: 'l', explanation: '"und" links two verbs sharing the subject "wir": "haben ... Geburtstag und suchen ...".' },
          { itemNumber: 33, correctOption: 'b', explanation: '"Ideal finden wir, dass..." introduces a statement with the verb "gibt" at the end.' },
          { itemNumber: 34, correctOption: 'i', explanation: '"noch eine Frage" = one more / another question.' },
          { itemNumber: 35, correctOption: 'h', explanation: '"oder ist das auch am Sonntag möglich?" = or is that also possible on Sunday?' },
          { itemNumber: 36, correctOption: 'a', explanation: '"einen Termin vereinbaren, wann wir den Raum besichtigen können" = when we can view the room.' },
          { itemNumber: 37, correctOption: 'm', explanation: 'Fixed pair: "sprechen über" (+ Akkusativ) -> "über den Preis sprechen".' },
          { itemNumber: 38, correctOption: 'c', explanation: '"deshalb" (= therefore) puts the verb "bitten" right after it as a consequence.' },
          { itemNumber: 39, correctOption: 'o', explanation: 'Inverted conditional ("Sollte der Raum nicht frei sein, ...") = "Should the room not be free...".' },
          { itemNumber: 40, correctOption: 'j', explanation: '"würde uns ... passen" = those dates would suit us.' },
        ],
      },
      hv1: {
        instruction: HV1_INSTRUCTION,
        maxPlaysStrict: 1,
        audioUrl: '',
        transcript:
          'Sprecherin 1 (Aufgabe 41): Letztes Wochenende war ich auf einem tollen Open-Air-Konzert für den Regenwald. Ich finde es wirklich klasse, dass immer mehr Musiker solche Umweltkonzerte organisieren – so erreichen sie junge Leute viel besser als Politiker.\n\nSprecher 2 (Aufgabe 42): Wenn ich mir die Nachrichten über das Klima ansehe, wird mir ganz schlecht. Die Politik redet seit zwanzig Jahren nur, und geändert hat sich fast nichts. Ich glaube ehrlich gesagt nicht mehr daran, dass wir die Umweltprobleme noch rechtzeitig in den Griff bekommen.\n\nSprecher 3 (Aufgabe 43): Klar verbrauchen wir viel Energie, aber ich bin da optimistisch. Mit Solaranlagen, Windkraft und modernen Häusern können wir das Energieproblem auf jeden Fall lösen – die Technik dafür haben wir schon!\n\nSprecherin 4 (Aufgabe 44): Viele klagen über den ganzen Plastikmüll, aber greifen im Supermarkt trotzdem zu dreifach verpacktem Gemüse. Wenn wir beim Einkaufen kurz nachdenken und eigene Taschen mitnehmen, spart jeder eine Menge Müll.\n\nSprecherin 5 (Aufgabe 45): Bei mir zu Hause drehe ich beim Zähneputzen immer sofort den Wasserhahn zu, und ich dusche lieber kurz, statt jeden Tag die Badewanne vollzumachen. Jeder Liter Wasser zählt!',
        items: [
          { itemNumber: 41, speaker: 'Aussage 41', statement: 'Die Frau findet es gut, dass es immer mehr Konzerte für die Umwelt gibt.', correctOption: 'R', explanation: 'She thinks it’s great ("wirklich klasse") that musicians hold environmental concerts.' },
          { itemNumber: 42, speaker: 'Aussage 42', statement: 'Der Mann ist pessimistisch, was den Umweltschutz betrifft.', correctOption: 'R', explanation: 'He says he no longer believes we can solve environmental problems in time.' },
          { itemNumber: 43, speaker: 'Aussage 43', statement: 'Der Mann findet, dass man das Energieproblem lösen kann.', correctOption: 'R', explanation: 'He is optimistic: solar, wind, and modern tech can definitely solve it.' },
          { itemNumber: 44, speaker: 'Aussage 44', statement: 'Die Frau ist der Meinung, dass man beim Einkaufen nachdenken sollte.', correctOption: 'R', explanation: 'She says thinking briefly while shopping and bringing own bags saves a lot of waste.' },
          { itemNumber: 45, speaker: 'Aussage 45', statement: 'Die Frau versucht nicht, Wasser zu sparen.', correctOption: 'F', explanation: 'Opposite! She turns off the tap while brushing and takes short showers to save every liter.' },
        ],
      },
      hv2: {
        instruction: HV2_INSTRUCTION,
        maxPlaysStrict: 2,
        audioUrl: '',
        transcript:
          'Moderator: Teresa und Dennis, ihr habt beide einen Englischkurs im Internet gemacht. Teresa, warst du komplette Anfängerin?\n\nTeresa: Nein, überhaupt nicht, ich hatte in der Schule schon einige Jahre Englisch und konnte bereits einfache Gespräche führen. Aber ich wollte meine Grammatik und mein Hörverständnis verbessern.\n\nModerator: Wie hat dir der Online-Kurs gefallen?\n\nTeresa: Die ersten zwei Monate war alles super spannend und abwechslungsreich. Aber danach wiederholten sich die Übungen ständig, sodass es mir irgendwann zu langweilig wurde. Nach fünf Monaten habe ich dann aufgehört.\n\nModerator: Hat dir der Kurs denn trotzdem etwas gebracht?\n\nTeresa: Ehrlich gesagt kaum. Wenn ich heute spreche, merke ich keinen großen Unterschied zu vorher. Mir fehlt beim Lernen am Computer einfach der direkte Kontakt zu echten Menschen – man klickt nur passiv Antworten an. Trotzdem würde ich Online-Sprachschulen nicht komplett ablehnen: Wer beruflich wenig Zeit hat und sehr diszipliniert ist, für den kann das gut funktionieren.\n\nModerator: Dennis, wie war es bei dir?\n\nDennis: Am Anfang ging es mir genau wie Teresa – ich wusste gar nicht, wie ich mich allein zu Hause motivieren sollte und fand es etwas trocken. Aber ich habe durchgehalten und mir täglich kleine Ziele gesetzt. Heute spreche ich viel flüssiger und verstehe englische Filme ohne Untertitel! Trotzdem stimmt es: Internetkurse passen nicht zu jedem Lerntyp. Manche brauchen einfach ein Klassenzimmer. Ich jedenfalls mache nächste Woche mit dem nächsten Online-Kurs weiter!',
        items: [
          { itemNumber: 46, statement: 'Teresa konnte schon etwas Englisch, als sie mit dem Internetkurs begann.', correctOption: 'R', explanation: 'She had several years of school English and could already hold simple conversations.' },
          { itemNumber: 47, statement: 'Teresa fand den Sprachkurs von Anfang an langweilig.', correctOption: 'F', explanation: 'The first two months were exciting; boredom only hit later when exercises repeated.' },
          { itemNumber: 48, statement: 'Nach fünf Monaten hat sie mit dem Kurs aufgehört.', correctOption: 'R', explanation: 'She explicitly says she quit after five months.' },
          { itemNumber: 49, statement: 'Nach dem Kurs konnte sie viel besser Englisch als vorher.', correctOption: 'F', explanation: 'She says she notices hardly any difference ("kaum einen Unterschied") compared to before.' },
          { itemNumber: 50, statement: 'Sie findet Lernen am Computer zu passiv.', correctOption: 'R', explanation: 'She criticizes just passively clicking answers without real human contact.' },
          { itemNumber: 51, statement: 'Sie empfiehlt niemandem, an einer Online-Sprachschule zu lernen.', correctOption: 'F', explanation: 'She says it CAN work well for busy, disciplined learners — she doesn’t rule it out for everyone.' },
          { itemNumber: 52, statement: 'Dennis hatte am Anfang dieselben Probleme wie Teresa.', correctOption: 'R', explanation: 'He struggled with motivation at first just like Teresa.' },
          { itemNumber: 53, statement: 'Sein Englisch ist jetzt viel besser geworden.', correctOption: 'R', explanation: 'He speaks much more fluently and watches English movies without subtitles.' },
          { itemNumber: 54, statement: 'Er findet, dass Internetkurse nicht für jeden das Richtige sind.', correctOption: 'R', explanation: 'He agrees online courses don’t fit every learning style.' },
          { itemNumber: 55, statement: 'Dennis möchte weiter Englisch lernen.', correctOption: 'R', explanation: 'He starts the next online course next week.' },
        ],
      },
      hv3: {
        instruction: HV3_INSTRUCTION,
        maxPlaysStrict: 2,
        audioUrl: '',
        transcript:
          'Sprecher 1 (Aufgabe 56): Die Wetteraussichten für das kommende Wochenende: Im Süden bleibt es mild und trocken, doch im Nordosten fallen die Temperaturen auf unter null Grad, dort kann es am Samstag und Sonntag sogar kräftig schneien.\n\nSprecher 2 (Aufgabe 57): Guten Tag, hier ist Computer-Service Müller. Ihr Laptop ist leider noch nicht ganz fertig, da ein Ersatzteil erst am Freitag geliefert wird. Sie können den Computer also erst am Montag ab 10 Uhr bei uns abholen.\n\nSprecher 3 (Aufgabe 58): Frische-Angebot in unserer Obstabteilung: Heute erhalten Sie spanische Orangen im Zwei-Kilo-Netz für nur 1,94 Euro statt sonst 2,99 Euro!\n\nSprecherin 4 (Aufgabe 59): Eine wichtige Durchsage der Polizei: Auf einem Parkplatz an der B27 wurde eine Tasche mit lebenswichtigen Medikamenten gefunden. Der Besitzer oder die Besitzerin möchte sich bitte dringend bei der Polizeiwache melden.\n\nSprecher 5 (Aufgabe 60): Achtung auf der A9 Richtung München: Zwischen der Ausfahrt Nürnberg-Nord und Nürnberg-Fischbach kommt Ihnen ein Falschfahrer entgegen! Bitte fahren Sie äußerst rechts und überholen Sie nicht.',
        items: [
          { itemNumber: 56, speaker: 'Durchsage 56', statement: 'Im Nordosten kann es am Wochenende schneien.', correctOption: 'R', explanation: 'Forecast predicts freezing temperatures and snow in the northeast this weekend.' },
          { itemNumber: 57, speaker: 'Durchsage 57', statement: 'Sie können den Computer am Freitag abholen.', correctOption: 'F', explanation: 'The spare part arrives Friday — pickup isn’t until MONDAY at 10 a.m.' },
          { itemNumber: 58, speaker: 'Durchsage 58', statement: 'Orangen kosten heute 1,94 Euro.', correctOption: 'R', explanation: 'Today’s special price for a 2 kg net of oranges is 1.94 €.' },
          { itemNumber: 59, speaker: 'Durchsage 59', statement: 'Die Polizei sucht den Besitzer eines Medikaments.', correctOption: 'R', explanation: 'Police found a bag of vital medication and are searching for its owner.' },
          { itemNumber: 60, speaker: 'Durchsage 60', statement: 'In Nürnberg kommt Ihnen ein Fahrzeug entgegen.', correctOption: 'R', explanation: 'Wrong-way driver ("Falschfahrer") reported near Nürnberg on the A9.' },
        ],
      },
      sa: {
        scenarioTitle: 'Katzenproblem bei Melanie',
        senderName: 'Melanie',
        senderSubject: 'Probleme mit Martin wegen der Katze',
        incomingMessage:
          'Jena, den ...\nLiebe/r ...,\ndanke für deinen Brief. Ja es stimmt, wir haben seit vier Wochen ein Problem und das Problem heißt Katze. Ich weiß nicht, was ich machen soll.\nAlso pass auf: Martin hatte vor vier Wochen die Idee, eine Katze zu kaufen. Ich hatte nichts dagegen, weil ich Tiere ja mag. Leider aber nicht so sehr wie Martin – er erlaubt der Katze alles: Sie darf im Bett schlafen, sie geht in meinen Kleiderschrank, sie liegt auf dem Tisch ... Wenn ich etwas sage, wird er sauer und redet nicht mehr mit mir.\nIch halte das nicht mehr aus! Auf der anderen Seite finde ich es eigentlich dumm, sich wegen einer Katze zu streiten. Als ob es keine anderen Probleme im Leben gibt. Aber manchmal finde ich es so schlimm, dass ich mich frage, wen er eigentlich mehr mag, die Katze oder mich.\nKomm uns doch mal besuchen. Vielleicht kannst du ja mit ihm sprechen.\nAlles Liebe und hoffentlich bis bald\nMelanie',
        instruction: 'Antworten Sie Ihrer Freundin. Schreiben Sie in Ihrem Brief etwas zu den folgenden vier Punkten:',
        leitpunkte: [
          'was Sie von Martins Verhalten halten',
          'ob Sie schon mal Haustiere gehabt haben',
          'was Sie in Melanies Situation machen würden',
          'dass Sie gern zu Besuch kommen möchten',
        ],
        closingNote: 'Vergessen Sie Datum und Anrede nicht und schreiben Sie auch eine passende Einleitung und einen passenden Schluss.',
        register: 'informal',
        targetWordsMin: 120,
        targetWordsMax: 160,
        sampleResponse:
          'Weimar, den 22. Juni 20...\n\nLiebe Melanie,\n\nvielen Dank für deinen Brief. Es tut mir wirklich leid zu hören, dass ihr euch wegen der Katze so oft streitet!\n\nIch finde Martins Verhalten ehrlich gesagt etwas übertrieben. Natürlich ist ein neues Haustier süß, aber man muss klare Regeln aufstellen, damit sich beide Partner zu Hause wohlfühlen – im Kleiderschrank und auf dem Esstisch hat eine Katze wirklich nichts verloren.\n\nAls Kind hatte ich selbst einen Hund. Am Anfang wollte er auch immer aufs Sofa springen, aber wir haben ihm liebevoll seinen eigenen Platz gezeigt, und das hat prima funktioniert.\n\nAn deiner Stelle würde ich in einer ruhigen Minute noch einmal mit Martin sprechen und zusammen feste Grenzen für die Katze vereinbaren. Gern komme ich euch am nächsten Wochenende besuchen und helfe ein bisschen als Vermittler.\n\nAlles Liebe und bis bald\nSandra',
      },
      oral: {
        part1Topics: ['Name & Herkunft', 'Wohnen & Familie', 'Hobbys'],
        part2Topic: 'Fernsehen: Vor- und Nachteile',
        part2Prompt: 'Vergleichen Sie die beiden Stellungnahmen zum Thema Fernsehen und erzählen Sie, wie oft und was Sie gern sehen.',
        part3Scenario: 'Der Sohn Ihrer Freundin feiert am Wochenende seinen 10. Geburtstag im Garten.',
        part3Points: ['Wann genau & wen einladen?', 'Geschenk & Spiele?', 'Essen & Getränke?', 'Was bei schlechtem Wetter?'],
      },
    },
  },

  // =========================================================================
  // PT-04: Prüfungstraining Modelltest 3 (PDF pp. 155–166)
  // =========================================================================
  {
    num: 4,
    title: 'telc Deutsch B1 · Prüfungstraining 4 (Modelltest 3)',
    subtitle: 'Film, Fernbeziehung & Rügen',
    description:
      'Modelltest 3 aus Cornelsen Prüfungstraining B1: Leseverstehen (Arbeitsrecht, Kino, Fernbeziehung), Sprachbausteine (Portemonnaie verloren, Deutsch auf Rügen), Hörverstehen & Wohnungsservice Zürich.',
    content: {
      lv1: {
        instruction: LV1_INSTRUCTION,
        headlines: [
          { id: 'a', text: 'Die Zahl der Filmtheater geht zurück' },
          { id: 'b', text: 'Erfolg für den deutschen Film' },
          { id: 'c', text: 'Studenten zufrieden, auch wenn es kein Geld gibt' },
          { id: 'd', text: 'Tipps bei der Jobsuche' },
          { id: 'e', text: 'Vater und Sohn zusammen im Film' },
          { id: 'f', text: 'Wenig Lust auf Kino' },
          { id: 'g', text: 'Deutsche Filme werden immer teurer' },
          { id: 'h', text: 'Junge Menschen verdienen nicht gut' },
          { id: 'i', text: 'Probleme am Arbeitsplatz – was tun?' },
          { id: 'j', text: 'Grönemeyer möchte wieder Kino machen' },
        ],
        items: [
          {
            itemNumber: 1,
            label: 'Text 1',
            body: 'Der Ratgeber der Verbraucherzentralen „ABC des Arbeitsrechts“ gibt schnelle Hilfe bei juristischen Streitigkeiten am Arbeitsplatz. Von A wie Abfindung bis Z wie Zwischenzeugnis, hier findet der Leser Erklärungen zu allen wichtigen Stichwörtern im Zusammenhang mit Konfliktpunkten im Job. So können Arbeitnehmer das Arbeitsrecht besser kennen lernen. Man findet dort auch Informationen zu aktuellen Entwicklungen wie Teilzeitarbeit, Altersteilzeit oder das Job-Aktiv-Gesetz. Alle, die nicht genau wissen, wie man sich in Konfliktsituationen im Job verhält, sollten sich diesen Ratgeber besorgen.',
            correctOption: 'i',
            explanation: 'This handbook helps employees navigate workplace conflicts and labor law.',
          },
          {
            itemNumber: 2,
            label: 'Text 2',
            body: 'Viele hatten auf die Verfilmung von Patrick Süskinds Roman „Das Parfüm – die Geschichte eines Mörders“ gewartet. Nun kann man ein erstes Fazit ziehen: 20 Tage nach dem Start haben 3,5 Millionen Besucher den Film in den deutschen Kinos gesehen. Auch in Österreich und der Schweiz gab es hohe Zuschauerzahlen, die den Erfolg des Filmes bestätigten. „Das Parfüm“ war einer der teuersten deutschen Filme aller Zeiten, sein Budget lag bei 50 Millionen Euro. Allgemein sieht die Zukunft des deutschen Films gut aus. So hat er in diesem Jahr mit einem Marktanteil von 25,8 Prozent so viel Geld eingespielt wie noch nie.',
            correctOption: 'b',
            explanation: '3.5 million viewers in 20 days and a record 25.8% market share show huge success for German cinema.',
          },
          {
            itemNumber: 3,
            label: 'Text 3',
            body: 'Der Sänger Herbert Grönemeyer, der bereits 1981 eine Hauptrolle in dem Film „Das Boot“ spielte, würde gern wieder als Schauspieler in einem Film mitwirken. Im letzten Jahr war er bereits in einer kleineren Rolle als Arzt im Joy-Division-Film „Control“ zu sehen. Da seine Kinder inzwischen erwachsen seien, habe er auch nicht mehr das Problem, Musik und Vaterrolle in Einklang zu bringen, so Grönemeyer. Der 51-Jährige hat inzwischen als Sänger aus der eigenen Familie Konkurrenz bekommen. Sein Sohn Felix war mit seiner Band bereits auf der Grönemeyer-CD „Mensch“ zu hören.',
            correctOption: 'j',
            explanation: 'Singer Herbert Grönemeyer wants to act in films again (his son sang on his CD, not in a movie together — so not E).',
          },
          {
            itemNumber: 4,
            label: 'Text 4',
            body: 'Studenten in Deutschland sehen in einem Praktikum eine sinnvolle Abwechslung zum Studienalltag, die die künftigen Jobchancen erheblich verbessert. Nach einer Umfrage des Hochschul-Informations-Systems hat mehr als die Hälfte der deutschen Studenten im letzten Jahr ein Praktikum absolviert. Die Zufriedenheit der Praktikanten war wesentlich höher als bisher angenommen, die Bewertung der Praktika war bei drei Vierteln der Studenten positiv ausgefallen. Doch die finanziellen Bedingungen lassen zu wünschen übrig: Nur jede dritte Stelle wurde bezahlt, 68 Prozent der Praktikanten erhielten kein Geld.',
            correctOption: 'c',
            explanation: 'Three-quarters of interns gave positive ratings even though 68% received no pay!',
          },
          {
            itemNumber: 5,
            label: 'Text 5',
            body: 'Basel. Der Schweizer Verband Pro Cinema hat Zahlen veröffentlicht, die für die Kinobranche enttäuschend sind. Danach kamen im vergangenen Jahr 7,8 Prozent weniger Kinobesucher in die Basler Filmtheater. Auf der anderen Seite hat die Zahl der Kinos in Basel zugenommen, so gibt es in Basel jetzt ein neues Multiplexkino mit acht Kinosälen und 2300 Besucherplätzen. Noch im Herbst hatte man angenommen, dass die Zahl der Kinobesucher in Basel ansteigen würde. Bei den Zahlen für die ganze Schweiz zeigt sich ein noch größerer Besucherrückgang.',
            correctOption: 'f',
            explanation: 'Cinema attendance dropped across Basel and Switzerland (the number of theaters actually GREW, ruling out A!).',
          },
        ],
      },
      lv2: {
        instruction: LV2_INSTRUCTION,
        articleTitle: 'Für Überstunden bleibt viel Zeit',
        articleSubtitle: 'Immer mehr Paare führen nicht ganz freiwillig eine Fernbeziehung – das kann funktionieren',
        articleParagraphs: [
          'Von Montag bis Freitag arbeiten. Konferenzen, Geschäftsreisen, Meetings und Überstunden. Am Freitag gilt dann der erste Gedanke am Morgen dem nahen Wochenende – und damit dem Partner in der Ferne. Vorfreude, Wiedersehen und Abschied – mit diesen gemischten Gefühlen leben nach Schätzungen von Experten rund zehn bis zwölf Prozent aller deutschen Paare im Alter zwischen 20 und 60 Jahren. Wissenschaftler betrachten Fernbeziehungen vor allem als Konstruktionen, die aus der Not geboren sind, als Lebensformen auf Zeit. Schuld daran ist in erster Linie die Flexibilität, die immer mehr von den Arbeitgebern gefordert wird.',
          'Fernbeziehungen werden fast immer aus praktischen Gründen geführt, weil es nicht anders geht. Distanz auf Zeit hat auch Vorteile. Wer eine Fernbeziehung führt, hat beides: Da zu Hause niemand wartet, der wegen der späten Stunde schimpft, hat man viel Zeit für den Job und für unbeschränkte Überstunden. Andererseits bietet die Fernbeziehung die Möglichkeit auf eine Liebe, die vom Alltag und Beruf nicht gestört wird. Dem Partner gehört das ganze Wochenende.',
          'Fernbeziehungen haben aber auch Nachteile: Sie kosten Zeit und Geld und werfen immer wieder Fragen auf: Ist der Partner noch treu? Was macht er gerade? Unter der Woche weiß man nicht viel von ihm. Fernbeziehungen verkürzen das Privatleben auf ein Minimum, weil der Partner in der Ferne das einzige Ziel ist, an das man denkt, von Montag bis Freitag. Häufige Folge sind viel zu hohe Erwartungen an die Wochenenden. Deshalb leben Fernbeziehungen vor allem vom Telefon. Es gibt Paare, die mehrmals am Tag zum Hörer greifen, um alles direkt miteinander besprechen zu können. Wenn der Partner wieder mal keine Zeit hat, weil Termine dazwischenkommen, ist der andere enttäuscht. Dann kommt es schnell zu Krisen.',
          '„Paare sollten von Anfang an versuchen, klug zu sein“, so eine Karriereberaterin. „Wer unter der Woche nur arbeitet, weckt Erwartungen, die niemand erfüllen kann.“ Sie rät, in der Woche bewusst etwas Schönes für sich selbst zu tun und dies auch zu genießen. „Gehen Sie aus! Das ist auch gut für die Beziehung.“ Und am Wochenende? „Schaffen Sie sich Inseln. Tun Sie etwas, das Ihnen beiden gut tut. Und überlegen Sie immer wieder: Was ist eigentlich das ‚Wir‘? Welche Erwartungen gibt es ans gemeinsame Leben?“',
        ],
        items: [
          {
            itemNumber: 6,
            prompt: 'Die meisten Menschen führen eine Fernbeziehung,',
            options: [
              { id: 'a', text: 'damit sie ungestört Geschäftsreisen machen können.' },
              { id: 'b', text: 'weil es der Beruf verlangt.' },
              { id: 'c', text: 'weil sie eine neue Lebensform suchen.' },
            ],
            correctOption: 'b',
            explanation: 'Long-distance relationships are usually forced by job flexibility demands ("Flexibilität, die von den Arbeitgebern gefordert wird").',
          },
          {
            itemNumber: 7,
            prompt: 'Paare in Fernbeziehungen',
            options: [
              { id: 'a', text: 'haben mehr Zeit für ihr Privatleben.' },
              { id: 'b', text: 'sind oft unsicher, was den Partner betrifft.' },
              { id: 'c', text: 'verkürzen das Privatleben nur auf das Telefonieren.' },
            ],
            correctOption: 'b',
            explanation: 'Because they see little of each other during the week, doubts arise ("Ist der Partner noch treu? Was macht er gerade?").',
          },
          {
            itemNumber: 8,
            prompt: 'Damit eine Fernbeziehung funktioniert, ist es wichtig,',
            options: [
              { id: 'a', text: 'auch während der Woche Spaß zu haben.' },
              { id: 'b', text: 'mit dem Partner wie auf einer Insel zu leben.' },
              { id: 'c', text: 'unter der Woche eine Arbeit zu finden, die angenehm ist.' },
            ],
            correctOption: 'a',
            explanation: 'The advisor recommends enjoying nice activities for yourself during the week ("Gehen Sie aus!").',
          },
          {
            itemNumber: 9,
            prompt: 'Es kann Probleme geben,',
            options: [
              { id: 'a', text: 'weil der Partner nicht immer am Wochenende Zeit hat.' },
              { id: 'b', text: 'weil man am Telefon nicht gut über Probleme sprechen kann.' },
              { id: 'c', text: 'weil man zu viel vom anderen erwartet.' },
            ],
            correctOption: 'c',
            explanation: 'Working all week creates unrealistically high expectations for the weekend ("viel zu hohe Erwartungen").',
          },
          {
            itemNumber: 10,
            prompt: 'Positiv an einer Fernbeziehung kann sein,',
            options: [
              { id: 'a', text: 'dass man abends auf niemanden warten muss.' },
              { id: 'b', text: 'dass man Arbeit und Beziehung gut voneinander trennen kann.' },
              { id: 'c', text: 'dass man länger verliebt bleibt.' },
            ],
            correctOption: 'b',
            explanation: 'Weekdays belong fully to work, and the weekend belongs purely to love undisturbed by daily routine.',
          },
        ],
      },
      lv3: {
        instruction: LV3_INSTRUCTION,
        ads: [
          { id: 'a', title: 'Schreibwerkstatt für Jugendliche ab 14 Jahren', body: 'An diesem Tag wollen wir unsere eigenen Figuren entwickeln, die ihre Geschichte schreiben, wenn wir sie nur lassen. Bringt Eure Lieblingsfiguren aus Filmen oder Büchern mit! Samstag, 8. November 2008, 14–18 Uhr in der StadtBibliothek Köln. Eintritt frei!' },
          { id: 'b', title: 'Castillo · Deutsche und spanische Küche', body: 'Dienstags: Paellatag · Mittwochs: Schnitzeltag · Freitags: Fisch-Spezialitäten · Samstags und sonntags: Tapasabend mit Live-Musik. Öffnungszeiten: Di–So 18–24 Uhr, Mo Ruhetag.', contact: 'Hamburger Str. 24, 50668 Köln' },
          { id: 'c', title: 'La petit France', body: 'Deutsche und französische Küche. Wir suchen ab sofort Koch/Köchin und Küchenhilfe zur Unterstützung unseres Teams am Wochenende. Gute Bezahlung.', contact: 'Zuschriften an: Off. YX 4560' },
          { id: 'd', title: 'Alhambra. Spezialitäten aus Spanien', body: 'Wein, Schinken, Käse, Wurst und regelmäßig frischer Fisch. Jeden Tag wechselnde Fertiggerichte zum Mitnehmen. CDs und Bücher aus Spanien. Mo–Fr 12–20 Uhr, Sa 12–18 Uhr.', contact: 'Kurze Str. 12, 42799 Leichlingen' },
          { id: 'e', title: 'Wer verkauft DVDs?', body: 'Suche folgende Filme: Bibi Blocksberg, Snow Dogs, Rudolph mit der roten Nase und Freaky Friday.', contact: 'Tel.: 0221 / 50317068' },
          { id: 'f', title: 'All-in Versicherungen', body: 'Voll- und Teilzeitkräfte zur telefonischen Angebotserstellung in unseren Servicezeiten Mo–So 8.00–24.00 Uhr gesucht. Angenehme Telefonstimme und gute Computerkenntnisse.', contact: 'ccc-Personalservice, Rabinstr. 115, 53111 Bonn' },
          { id: 'g', title: 'SHERLOCK HOLMES BUCHHANDLUNG', body: 'Mehr als 2000 deutschsprachige Kriminalromane, Kinderkrimis, True-Crime-Werke, Sekundärliteratur. Bestellungen auch per Telefon oder online.', contact: 'Koblenzer Str. 12, 50968 Köln, www.sherlockholmes-buchhandlung.de' },
          { id: 'h', title: 'Tele-Logistic Import/Export', body: 'Arbeiten Sie gern selbstständig? Arbeiten Sie gern mit Zahlen? Für unseren Ein- und Verkauf brauchen wir engagierte Mitarbeiter. Kenntnisse in Word und Excel sind von Vorteil.', contact: 'Eisenacher Straße 9, 65191 Wiesbaden' },
          { id: 'i', title: 'Wellness-Hotel sucht Hotelfachmann / -fachfrau', body: 'Für ein Wellness-Hotel mit angeschlossenem Restaurant suchen wir ab sofort Personal. Aufgaben: Empfang unserer Gäste (auch Nachtdienste), Gästekorrespondenz.', contact: 'Frau Bauer, Goethestr. 8, 50858 Köln, Tel.: 0221/385555' },
          { id: 'j', title: 'Antiquariat am Marktplatz', body: 'Wir suchen noch Bücher aller Art, vor allem Kinderbücher, Romane, Krimis. Haben Sie Bücher, die Sie gelesen haben und nicht mehr brauchen? Wir machen Ihnen einen guten Preis.', contact: 'Am Marktplatz 1, Tel.: 0221/45 67 892' },
          { id: 'k', title: 'Sind Sie unsicher beim Lesen und Schreiben?', body: 'Kurse für alle Menschen, die besser lesen und schreiben lernen wollen. Haben Sie Mut. Lernen Sie gemeinsam mit anderen, die dieselben Probleme haben.', contact: 'Stiftung Lesen und Schreiben, Tel.: 0221/886984' },
          { id: 'l', title: 'Restaurant Buchholz', body: 'Café – Restaurant mit Sommergarten. Öffnungszeiten Mo–So 10–24 Uhr. Durchgehend warme Küche.', contact: 'Alsstr. 38, 53227 Bonn' },
        ],
        items: [
          { itemNumber: 11, text: 'Ihre Tochter hat morgen Geburtstag und Sie suchen ein Geschenk für sie. Sie liest gern, hauptsächlich Krimis.', correctOption: 'g', explanation: 'Sherlock Holmes Buchhandlung specializes in over 2,000 crime novels.' },
          { itemNumber: 12, text: 'Sie möchten mit Freunden am Wochenende essen gehen. Da das Wetter schön werden soll, möchten Sie draußen sitzen.', correctOption: 'l', explanation: 'Restaurant Buchholz has a garden terrace ("mit Sommergarten").' },
          { itemNumber: 13, text: 'Ihre Bekannte sucht eine Arbeit, bei der sie nicht den ganzen Tag am Schreibtisch sitzen muss. Sie hat Erfahrungen im Tourismus und findet es wichtig, Kontakt zu Menschen zu haben.', correctOption: 'i', explanation: 'The wellness hotel needs front-desk guest reception — hospitality work with people.' },
          { itemNumber: 14, text: 'Sie haben bemerkt, dass ein Kollege Schwierigkeiten beim Lesen und Schreiben hat, und möchten ihm helfen.', correctOption: 'k', explanation: 'Ad K offers adult literacy courses ("besser lesen und schreiben lernen").' },
          { itemNumber: 15, text: 'Sie möchten mit einem Geschäftsfreund am Mittwochmittag spanisch essen gehen.', correctOption: 'x', explanation: 'Trap! Castillo (Ad B) only opens in the EVENING (18–24 Uhr) and serves Schnitzel on Wednesdays!' },
          { itemNumber: 16, text: 'Ihre Kinder sind älter geworden und möchten ihre alten Kinderbücher verschenken oder verkaufen.', correctOption: 'j', explanation: 'Antiquariat am Marktplatz buys used children’s books for a good price.' },
          { itemNumber: 17, text: 'Ein Bekannter hat in Frankreich eine Ausbildung zum Koch abgeschlossen und sucht eine Arbeit. Da er tagsüber Deutsch lernt, kann er nur abends arbeiten. Am Wochenende macht er eine Fortbildung.', correctOption: 'x', explanation: 'Ad C specifically needs a cook FOR THE WEEKEND ("am Wochenende"), when he has training!' },
          { itemNumber: 18, text: 'Sie möchten für Ihre Freunde einen Abend mit spanischer Musik und spanischem Essen veranstalten. Da Sie nur wenig Zeit für die Vorbereitung haben, wollen Sie nicht selbst kochen.', correctOption: 'd', explanation: 'Alhambra sells ready-to-take Spanish dishes PLUS Spanish music CDs!' },
          { itemNumber: 19, text: 'Sie suchen eine Bürotätigkeit. Sie können gut rechnen und am Computer arbeiten. Sie möchten aber keinen Job, bei dem Sie viel telefonieren müssen.', correctOption: 'h', explanation: 'Tele-Logistic wants number-savvy Word/Excel staff — unlike F, which is pure phone sales.' },
          { itemNumber: 20, text: 'Ihr Sohn hat zusammen mit seinem Freund ein Drehbuch für einen kurzen Film geschrieben. Die beiden möchten gern einen Kurs besuchen, in dem sie mehr über das Schreiben lernen.', correctOption: 'a', explanation: 'Schreibwerkstatt is a creative writing workshop for teens 14+.' },
        ],
      },
      sb1: {
        instruction: SB1_INSTRUCTION,
        textTitle: 'Liebe Jasmin (Portemonnaie verloren)',
        paragraphs: [
          'Liebe Jasmin,\nwie geht es dir? Bist du gestern gut nach Hause gekommen? Es war ein [[21]] Abend!',
          'Jasmin, ich habe versucht, dich telefonisch [[22]] erreichen, leider ohne Erfolg, [[23]] schreibe ich dir schnell. [[24]] ich gestern nach Hause gekommen [[25]], war mein Portemonnaie weg. Kannst du [[26]] vielleicht noch erinnern, ob ich es in meine Tasche gesteckt habe, nachdem ich bezahlt hatte? Ich war heute schon in der Disco, sie haben nichts [[27]]. An [[28]] Bar neben uns standen doch zwei komische Männer. Denkst du, dass einer von [[29]] das Portemonnaie genommen haben könnte?',
          'Ich hatte zum Glück nicht so viel Geld dabei, aber alle Papiere! Ich werde noch zum Fundbüro gehen, vielleicht hat jemand dort das Portemonnaie abgegeben. Sag mir bitte schnell Bescheid, ob du dich [[30]] irgendetwas erinnern kannst.\nLiebe Grüße\nOlivia',
        ],
        items: [
          { itemNumber: 21, options: [{ id: 'a', text: 'schöne' }, { id: 'b', text: 'schöner' }, { id: 'c', text: 'schönes' }], correctOption: 'b', explanation: '"der Abend" is masculine with "ein" -> Nominative masculine takes "-er": "ein schöner Abend".' },
          { itemNumber: 22, options: [{ id: 'a', text: 'um zu' }, { id: 'b', text: 'damit' }, { id: 'c', text: 'zu' }], correctOption: 'c', explanation: 'After "versucht", a plain infinitive clause needs "zu" (not "um zu"): "telefonisch zu erreichen".' },
          { itemNumber: 23, options: [{ id: 'a', text: 'deshalb' }, { id: 'b', text: 'wegen' }, { id: 'c', text: 'weshalb' }], correctOption: 'a', explanation: '"deshalb" (= therefore) connects cause to result and puts the verb "schreibe" right next in slot 2.' },
          { itemNumber: 24, options: [{ id: 'a', text: 'Als' }, { id: 'b', text: 'Wenn' }, { id: 'c', text: 'Wie' }], correctOption: 'a', explanation: 'Single event in the past ("yesterday when I got home") ALWAYS uses "Als".' },
          { itemNumber: 25, options: [{ id: 'a', text: 'habe' }, { id: 'b', text: 'bin' }, { id: 'c', text: 'war' }], correctOption: 'b', explanation: 'Movement verb "kommen" forms Perfekt with "sein": "nach Hause gekommen bin".' },
          { itemNumber: 26, options: [{ id: 'a', text: 'dich' }, { id: 'b', text: 'dir' }, { id: 'c', text: 'sich' }], correctOption: 'a', explanation: '"sich erinnern" uses Akkusativ reflexive pronoun -> "du" needs "dich".' },
          { itemNumber: 27, options: [{ id: 'a', text: 'fanden' }, { id: 'b', text: 'finden' }, { id: 'c', text: 'gefunden' }], correctOption: 'c', explanation: 'Present Perfekt ("sie haben") needs Partizip II at the end: "gefunden".' },
          { itemNumber: 28, options: [{ id: 'a', text: 'der' }, { id: 'b', text: 'dem' }, { id: 'c', text: 'die' }], correctOption: 'a', explanation: 'Feminine "die Bar" in static location ("at the bar" -> Dative) becomes "der": "An der Bar".' },
          { itemNumber: 29, options: [{ id: 'a', text: 'den' }, { id: 'b', text: 'ihnen' }, { id: 'c', text: 'sie' }], correctOption: 'b', explanation: '"von" ALWAYS takes Dative plural -> "einer von ihnen" (one of them).' },
          { itemNumber: 30, options: [{ id: 'a', text: 'an' }, { id: 'b', text: 'auf' }, { id: 'c', text: 'über' }], correctOption: 'a', explanation: 'Fixed pair: "sich erinnern an" (+ Akkusativ).' },
        ],
      },
      sb2: {
        instruction: SB2_INSTRUCTION,
        textTitle: 'Deutsch lernen auf Rügen (Anna Mischkina)',
        paragraphs: [
          'Anzeige: Lernen Sie Deutsch in Deutschland! Deutsch lernen auf der Urlaubsinsel Rügen · kleine Gruppen · alle Stufen (auch Prüfungsvorbereitung) · Freizeitprogramm, Ausflüge in die Umgebung · Unterkunft in Gastfamilien. Sprachschule Rügen, Königsstraße 12.',
          'Sehr geehrte Damen und Herren,\nich habe Ihre Anzeige in der Ostsee-Zeitung gelesen und hätte gern nähere Informationen [[31]] Ihren Kursen. [[32]] ich in einem Monat die Zertifikatsprüfung Deutsch ablegen werde, suche ich einen Kurs für Fortgeschrittene, [[33]] interessiert mich Kommunikation im Beruf.',
          'Sie schreiben in Ihrer Anzeige, [[34]] die Teilnehmer in Gastfamilien [[35]] können. In diesem Zusammenhang würde ich [[36]] wissen, ob es auch die Möglichkeit gibt, preiswerte Zimmer in einer Pension oder in einem Hotel zu mieten.',
          '[[37]] habe ich noch eine Frage zu Ihrem Freizeitprogramm. [[38]] Aktivitäten genau sind geplant? Steht auch der [[39]] der Insel Hiddensee auf dem Programm? Ich habe gelesen, dass es dort wunderschöne Naturlandschaften gibt.\nIch würde mich freuen, wenn Sie mir Ihren Katalog zuschicken [[40]], zusammen mit einigen touristischen Informationen zu Rügen.\nVielen Dank im Voraus für Ihre Bemühungen.\nMit freundlichen Grüßen\nAnna Mischkina',
        ],
        wordBank: [
          { id: 'a', word: 'LEBEN' },
          { id: 'b', word: 'BESUCH' },
          { id: 'c', word: 'DA' },
          { id: 'd', word: 'DASS' },
          { id: 'e', word: 'DENN' },
          { id: 'f', word: 'DÜRFTEN' },
          { id: 'g', word: 'SEHR' },
          { id: 'h', word: 'WOHNEN' },
          { id: 'i', word: 'KÖNNTEN' },
          { id: 'j', word: 'ZUM SCHLUSS' },
          { id: 'k', word: 'AUF' },
          { id: 'l', word: 'WELCHE' },
          { id: 'm', word: 'VOR ALLEM' },
          { id: 'n', word: 'GERN' },
          { id: 'o', word: 'ZU' },
        ],
        items: [
          { itemNumber: 31, correctOption: 'o', explanation: 'Fixed pair: "Informationen zu" (+ Dative) -> "Informationen zu Ihren Kursen".' },
          { itemNumber: 32, correctOption: 'c', explanation: '"Da" (= since/because) starts a reason clause and sends the verb "werde" to the end.' },
          { itemNumber: 33, correctOption: 'm', explanation: '"vor allem" (= above all / especially) highlights workplace communication.' },
          { itemNumber: 34, correctOption: 'd', explanation: '"Sie schreiben, dass..." introduces reported information with "können" at the end.' },
          { itemNumber: 35, correctOption: 'h', explanation: '"in Gastfamilien wohnen" = to stay/live with host families.' },
          { itemNumber: 36, correctOption: 'n', explanation: '"würde ich gern wissen" = I would like to know.' },
          { itemNumber: 37, correctOption: 'j', explanation: '"Zum Schluss" (= Finally / In closing) introduces her final question.' },
          { itemNumber: 38, correctOption: 'l', explanation: '"Welche Aktivitäten ...?" = Which activities exactly are planned?' },
          { itemNumber: 39, correctOption: 'b', explanation: 'Masculine noun after "der": "der Besuch der Insel Hiddensee" (the visit to Hiddensee).' },
          { itemNumber: 40, correctOption: 'i', explanation: 'Polite request in Konjunktiv II: "wenn Sie mir Ihren Katalog zuschicken könnten".' },
        ],
      },
      hv1: {
        instruction: HV1_INSTRUCTION,
        maxPlaysStrict: 1,
        audioUrl: '',
        transcript:
          'Sprecherin 1 (Aufgabe 41): Bei uns hat vor zwei Monaten ein schickes neues Fitnessstudio aufgemacht, gleich um die Ecke. Ich war zweimal zum Probetraining da, aber die Verträge sind mir viel zu teuer. Lieber jogge ich kostenlos im Park.\n\nSprecherin 2 (Aufgabe 42): Egal wie stressig meine Woche im Büro ist: Am Dienstagabend und am Samstagvormittag reserviere ich mir fest jeweils zwei Stunden für Schwimmen und Tennis. Das ist für mich die beste Erholung.\n\nSprecher 3 (Aufgabe 43): Ohne ein klares Ziel verliere ich schnell die Lust am Training. Deshalb melde ich mich jedes Jahr für einen Halbmarathon an – dann weiß ich genau, wofür ich laufe.\n\nSprecherin 4 (Aufgabe 44): Ich sitze im Büro den ganzen Tag vor dem Bildschirm, da brauche ich abends einfach Bewegung! Drei Abende die Woche fahre ich mit dem Rad eine große Runde am Fluss entlang.\n\nSprecher 5 (Aufgabe 45): Manche quälen sich im Sportverein, nur um abzunehmen. Für mich zählt aber in erster Linie, dass Sport Spaß macht – sonst hält man das ohnehin nicht lange durch.',
        items: [
          { itemNumber: 41, speaker: 'Aussage 41', statement: 'Die Sprecherin trainiert regelmäßig in dem neuen Fitnessstudio.', correctOption: 'F', explanation: 'She only tried it twice; it’s too expensive so she jogs in the park instead.' },
          { itemNumber: 42, speaker: 'Aussage 42', statement: 'Die Sprecherin nimmt sich für Sport viel Zeit.', correctOption: 'R', explanation: 'She sets aside two hours twice a week no matter how busy work gets.' },
          { itemNumber: 43, speaker: 'Aussage 43', statement: 'Für den Sprecher ist es wichtig, ein Ziel zu haben.', correctOption: 'R', explanation: 'Without a clear goal like a half-marathon, he loses motivation.' },
          { itemNumber: 44, speaker: 'Aussage 44', statement: 'Die Sprecherin bewegt sich nicht gern.', correctOption: 'F', explanation: 'She actually craves movement after desk work and cycles three evenings a week!' },
          { itemNumber: 45, speaker: 'Aussage 45', statement: 'Der Sprecher findet, dass Sport Spaß machen muss.', correctOption: 'R', explanation: 'He says fun comes first, otherwise nobody sticks with it.' },
        ],
      },
      hv2: {
        instruction: HV2_INSTRUCTION,
        maxPlaysStrict: 2,
        audioUrl: '',
        transcript:
          'Moderator: Frau Wulf, eine aktuelle Studie zeigt, dass viele Lehrerinnen und Lehrer überlastet sind. Fühlt sich wirklich schon jeder Zweite gesundheitlich schlecht?\n\nFrau Wulf: Nein, so schlimm ist es nicht ganz – rund ein Drittel der Befragten klagt über regelmäßige Erschöpfung, aber die Mehrheit fühlt sich zum Glück noch fit genug für den Schulalltag.\n\nModerator: Was überrascht junge Lehrkräfte denn am meisten?\n\nFrau Wulf: Viele haben sich den Beruf ganz anders vorgestellt. Sie dachten, sie würden hauptsächlich Wissen vermitteln, und merken dann erst, wie viel Erziehungsarbeit und Organisation dahintersteckt. Hinzu kommt der Ärger mit manchen Eltern: Viele Kolleginnen und Kollegen sind mit der fehlenden Unterstützung der Eltern wirklich unzufrieden.\n\nModerator: Bereitet das Studium auf solche Konflikte vor?\n\nFrau Wulf: Leider viel zu wenig! In der Ausbildung lernt man Theorie, aber kaum praktischen Umgang mit schwierigen Klassen.\n\nModerator: Gibt es Bundesländer, in denen es deutlich leichter ist?\n\nFrau Wulf: Eigentlich nicht – ob in Bayern, Berlin oder Hamburg, die Arbeitsbelastung ist überall ziemlich ähnlich hoch. Und man muss ehrlich sagen: Auch in vielen anderen Berufen in der Wirtschaft hat der Stress in den letzten Jahren stark zugenommen.\n\nModerator: Wann arbeiten Lehrer denn meistens – ist nachmittags wirklich frei?\n\nFrau Wulf: Das ist ein altes Vorurteil! Die meisten nehmen viel Korrekturarbeit und Unterrichtsvorbereitung mit nach Hause bis spät in den Abend. Selbst die großen Sommerferien reichen oft nicht zur echten Erholung, zumal wir ja keine vollen drei Monate frei haben, sondern einen Teil für Konferenzen nutzen.\n\nModerator: Helfen da Ganztagsschulen?\n\nFrau Wulf: Nein, im Gegenteil: In Ganztagsschulen ist der Unterricht oft noch anstrengender, weil die Kinder nachmittags müde sind. Und wenn manche Politiker jetzt vorschlagen, wieder samstags Unterricht zu machen, halte ich das für eine ganz schlechte Idee – das Wochenende braucht jeder zur Erholung!',
        items: [
          { itemNumber: 46, statement: 'Die Hälfte aller Lehrer fühlt sich nicht gut.', correctOption: 'F', explanation: 'Only about a third ("ein Drittel") report exhaustion, not half.' },
          { itemNumber: 47, statement: 'Viele Lehrer haben sich ihren Beruf anders vorgestellt.', correctOption: 'R', explanation: 'They expected to mostly teach facts, not handle so much upbringing and admin.' },
          { itemNumber: 48, statement: 'Viele Lehrer sind mit den Eltern unzufrieden.', correctOption: 'R', explanation: 'Many teachers are frustrated by the lack of parental support.' },
          { itemNumber: 49, statement: 'Die Lehrer werden während ihrer Ausbildung zu wenig auf die Probleme vorbereitet.', correctOption: 'R', explanation: 'University covers theory, not practical handling of tough classes.' },
          { itemNumber: 50, statement: 'Es gibt Bundesländer, in denen der Lehrerberuf nicht so anstrengend ist.', correctOption: 'F', explanation: 'She says workload is similarly high across all states.' },
          { itemNumber: 51, statement: 'Auch in anderen Berufen hat der Stress zugenommen.', correctOption: 'R', explanation: 'She notes stress has risen across many other professions too.' },
          { itemNumber: 52, statement: 'Viele Lehrer nehmen zu viel Arbeit mit nach Hause.', correctOption: 'R', explanation: 'Most take grading and lesson prep home late into the evening.' },
          { itemNumber: 53, statement: 'Die Lehrer erholen sich gut, weil sie drei Monate Ferien haben.', correctOption: 'F', explanation: 'They don’t get a full three months off, and holidays aren’t enough to fully recover.' },
          { itemNumber: 54, statement: 'In Ganztagsschulen ist der Unterricht leichter.', correctOption: 'F', explanation: 'Full-day schools are MORE tiring because kids get worn out in the afternoon.' },
          { itemNumber: 55, statement: 'Frau Wulf findet Unterricht am Samstag keine schlechte Idee.', correctOption: 'F', explanation: 'She calls Saturday classes a VERY bad idea ("ganz schlechte Idee").' },
        ],
      },
      hv3: {
        instruction: HV3_INSTRUCTION,
        maxPlaysStrict: 2,
        audioUrl: '',
        transcript:
          'Sprecher 1 (Aufgabe 56): Willkommen im Open-Air-Kino am See! Falls es Ihnen heute Abend kühl wird: Am Eingang können Sie kostenlos warme Decken ausleihen, und an unserem Kiosk gibt es Getränke und Snacks.\n\nSprecherin 2 (Aufgabe 57): Hier ist die Zahnarztpraxis Dr. Klein. Unsere Sprechzeiten sind Montag, Dienstag und Donnerstag von 8 bis 18 Uhr, am Mittwoch und Freitag sind wir nur vormittags von 8 bis 12 Uhr für Sie da.\n\nSprecher 3 (Aufgabe 58): Gleis 12, Einfahrt des Regionalexpress nach Eisenhüttenstadt. Bitte beachten Sie: Der Zug nach Cottbus fährt heute abweichend von Gleis 14.\n\nSprecherin 4 (Aufgabe 59): Liebe Fahrgäste Richtung Ostbahnhof: Dieser Zug endet leider wegen eines technischen Defekts hier am Alexanderplatz. Bitte steigen Sie in die nächste S-Bahn auf Gleis 2 um.\n\nSprecher 5 (Aufgabe 60): Gartentipps im Lokalradio: Am kommenden Samstag und Sonntag zeigt unsere Gärtnerin im Stadtpark kostenlos, wie Sie Balkonpflanzen richtig schneiden und pflegen.',
        items: [
          { itemNumber: 56, speaker: 'Durchsage 56', statement: 'Im Open-Air-Kino kann man Decken und Getränke bekommen.', correctOption: 'R', explanation: 'Blankets are free at the entrance and drinks are sold at the kiosk.' },
          { itemNumber: 57, speaker: 'Durchsage 57', statement: 'Die Praxis ist jeden Nachmittag geöffnet, außer am Mittwoch.', correctOption: 'F', explanation: 'It’s closed on FRIDAY afternoon too ("Mittwoch und Freitag nur vormittags").' },
          { itemNumber: 58, speaker: 'Durchsage 58', statement: 'Der Zug nach Eisenhüttenstadt fährt von Gleis 12.', correctOption: 'R', explanation: 'Platform 12 is announced for the Regionalexpress to Eisenhüttenstadt.' },
          { itemNumber: 59, speaker: 'Durchsage 59', statement: 'Am Ostbahnhof müssen Sie umsteigen.', correctOption: 'F', explanation: 'You must change at Alexanderplatz — NOT Ostbahnhof.' },
          { itemNumber: 60, speaker: 'Durchsage 60', statement: 'Am Wochenende gibt es Pflanzentipps.', correctOption: 'R', explanation: 'Free balcony plant care tips take place Saturday and Sunday in the city park.' },
        ],
      },
      sa: {
        scenarioTitle: 'Zimmer auf Zeit in Zürich',
        senderName: 'Wohnungsservice Zürich',
        senderSubject: 'Anfrage: Möbliertes Zimmer in Zürich',
        incomingMessage:
          'Anzeige: Wohnungsservice Zürich\n• Suchen Sie ein Zuhause – ein Zimmer oder eine Wohnung – auf Zeit?\n• Möchten Sie Ihre Wohnung für einige Zeit untervermieten?\n• Suchen Sie einen Mieter oder Mitbewohner?\nWir vermitteln seit zwei Jahrzehnten befristet Privatwohnungen.\nWohnungsservice Zürich, Baumackerstrasse 29, 8050 Zürich, Schweiz.',
        instruction: 'Sie suchen für einen Monat ein Zimmer in Zürich. Schreiben Sie an den Wohnungsservice zu allen vier Punkten:',
        leitpunkte: [
          'Zeitraum, für den Sie ein Zimmer suchen (Wann? Wie lange?)',
          'Preise und Kosten?',
          'Bad? Küche? Waschmaschine?',
          'Fragen Sie nach weiteren Details (z. B. Einrichtung, Garage, Balkon …)',
        ],
        closingNote: 'Vergessen Sie Datum und Anrede nicht und schreiben Sie auch eine passende Einleitung und einen passenden Schluss.',
        register: 'semi-formal',
        targetWordsMin: 120,
        targetWordsMax: 160,
        sampleResponse:
          'München, den 3. Oktober 20...\n\nSehr geehrte Damen und Herren,\n\nich habe Ihre Anzeige mit großem Interesse gelesen. Da ich bald beruflich in der Schweiz zu tun habe, suche ich für genau einen Monat, vom 1. bis zum 30. November, ein ruhiges Zimmer in Zürich.\n\nKönnten Sie mir bitte mitteilen, wie hoch die monatliche Miete inklusive Nebenkosten ist und ob ich eine Kaution bezahlen muss? Außerdem würde ich gern wissen, ob das Zimmer ein eigenes Bad hat und ob ich eine Küche sowie eine Waschmaschine mitbenutzen kann.\n\nSchließlich habe ich noch ein paar Fragen zur Ausstattung: Ist das Zimmer komplett möbliert mit Schreibtisch und Internetanschluss, und gibt es vielleicht einen Balkon oder einen Parkplatz für mein Auto?\n\nÜber eine baldige Antwort würde ich mich sehr freuen. Vielen Dank im Voraus!\n\nMit freundlichen Grüßen\nMartin Weber',
      },
      oral: {
        part1Topics: ['Name & Herkunft', 'Arbeit/Studium', 'Sprachen'],
        part2Topic: 'Essen und Trinken in Deutschland',
        part2Prompt: 'Fassen Sie die Grafiken zum Pro-Kopf-Verbrauch von Lebensmitteln und Getränken zusammen und berichten Sie über Essgewohnheiten in Ihrem Land.',
        part3Scenario: 'Eine Mitarbeiterin geht nächsten Monat in den Ruhestand und Sie planen eine kleine Abschiedsfeier.',
        part3Points: ['Wann & wo?', 'Geschenk & Musik?', 'Wer bezahlt?', 'Wer wird eingeladen?'],
      },
    },
  },
];

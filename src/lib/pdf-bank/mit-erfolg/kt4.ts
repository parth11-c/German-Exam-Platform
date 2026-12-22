import {
  ME_HV1_INSTRUCTION_SHORT,
  ME_HV2_INSTRUCTION,
  ME_HV3_INSTRUCTION_SHORT,
  ME_LV1_INSTRUCTION_SHORT,
  ME_LV2_INSTRUCTION,
  ME_LV3_INSTRUCTION_SHORT,
  ME_SB1_INSTRUCTION_SHORT,
  ME_SB2_INSTRUCTION_SHORT,
  type MitErfolgBlueprint,
} from './types';

export const MIT_ERFOLG_KT4: MitErfolgBlueprint = {
  num: 4,
  variant: 'kurztest',
  key: 'kt4',
  title: 'telc Deutsch B1 · Kurztest 4 (Wohnen & Nachbarschaft)',
  subtitle: 'Kurztest (60% Format) · Stadtgarten, WG & Wohnungsbesichtigung',
  description:
    'Originaler B1-Kurztest im Format Mit Erfolg: 3 LV1-Texte, 3 LV2-Fragen, 6 LV3-Situationen, 6+6 SB-Lücken, 12 Hörverstehens-Aufgaben mit Audio und formelle E-Mail an Herr Lindner (3 Leitpunkte). 135 Punkte.',
  content: {
    lv1: {
      instruction: ME_LV1_INSTRUCTION_SHORT,
      headlines: [
        { id: 'a', text: 'Supermarkt eröffnet neues Gemüsefeld auf seinem Parkdeck' },
        { id: 'b', text: 'Nachbarschaftsgärten erobern die Dächer der Stadt' },
        { id: 'c', text: 'Immer mehr Menschen teilen sich ein Auto im Viertel' },
        { id: 'd', text: 'Freiwillige reparieren kaputte Haushaltsgeräte kostenlos' },
        { id: 'e', text: 'Neue Werkstatt verkauft günstige gebrauchte Waschmaschinen' },
        { id: 'f', text: 'Großstädte bauen kostenlose Parkhäuser für Berufspendler' },
      ],
      items: [
        {
          itemNumber: 1,
          label: 'Text 1',
          body: 'Bremen. Wo früher nur graue Betonflächen lagen, wachsen inzwischen Tomaten, Kräuter und Sonnenblumen. Auf drei flachen Schuldächern und dem Dach einer älteren Wohnanlage haben Bewohnervereine gemeinsame Hochbeete angelegt. Über 80 Familien gießen und ernten dort zusammen, tauschen Tipps zur Pflanzenpflege aus und sitzen abends bei Limonade beisammen. Auch Kinder aus der Nachbarschaft helfen regelmäßig beim Aussäen und lernen dabei viel über Natur und Ernährung. Die Stadt unterstützt die Projekte finanziell, denn begrünte Dächer kühlen die Viertel im Sommer spürbar ab und bieten Insekten neuen Lebensraum. Für nächstes Jahr liegen bereits zwölf weitere Bewerbungen vor.',
          correctOption: 'b',
          explanation:
            'Residents turned flat city rooftops into shared community gardens with raised beds, earning city support for cooling the neighborhood.',
        },
        {
          itemNumber: 2,
          label: 'Text 2',
          body: 'Augsburg. Ein defekter Toaster oder eine Kaffeemaschine, die plötzlich nicht mehr heizt, landet heute nicht mehr sofort im Müll. Jeden zweiten Samstag öffnen in vier Stadtteilzentren sogenannte Reparatur-Cafés ihre Türen für alle Anwohner. Ehrenamtliche Elektriker und Hobbybastler schauen sich die mitgebrachten Geräte gemeinsam mit den Besitzern an und helfen bei der Reparatur. Die Arbeit selbst kostet nichts; nur für benötigte Ersatzteile zahlen die Besucher einen kleinen Betrag. Bei Kaffee und selbst gebackenem Kuchen lernen viele Teilnehmer nebenbei, wie man kleinere Schäden künftig selbst beheben kann, und schonen dabei gleichzeitig Umwelt und Geldbeutel.',
          correctOption: 'd',
          explanation:
            'Volunteers help residents repair broken household appliances for free at local Repair Cafés (visitors only pay for spare parts).',
        },
        {
          itemNumber: 3,
          label: 'Text 3',
          body: 'Hannover. Wer nur gelegentlich für einen Großeinkauf oder einen Wochenendausflug einen Wagen benötigt, schafft sich in der Innenstadt immer seltener ein eigenes Auto an. Nach aktuellen Zahlen lokaler Mobilitätsanbieter nutzen in diesem Jahr rund 28 Prozent mehr Haushalte als im Vorjahr ein gemeinsames Fahrzeug aus dem Carsharing-Angebot. Die Kleinwagen und Transporter stehen fest reserviert an kleinen Stationen direkt im Wohnviertel und lassen sich jederzeit per Smartphone stundenweise buchen. Versicherung, Wartung und Reinigung sind im Preis bereits enthalten. Dadurch sparen die Nutzer Geld und auf den Straßen werden spürbar mehr Parkplätze für Anwohner und Fahrräder frei.',
          correctOption: 'c',
          explanation:
            'Usage of neighborhood car-sharing stations rose by 28%, letting residents book cars by the hour instead of owning one.',
        },
      ],
    },

    lv2: {
      instruction: ME_LV2_INSTRUCTION,
      articleTitle: 'Nicht nur für Studierende: Warum WGs wieder boomen',
      articleSubtitle: 'Immer mehr Berufstätige und ältere Menschen teilen sich eine Wohnung',
      articleSource: 'Wohnjournal',
      articleParagraphs: [
        'Früher galt eine Wohngemeinschaft fast ausschließlich als günstige Lösung für die ersten Semester an der Universität. Sobald der erste richtige Arbeitsvertrag unterschrieben war, zogen die meisten jungen Erwachsenen in ihre eigene Einzimmerwohnung. Dieses Bild hat sich in den letzten Jahren stark verändert. In Großstädten wie Köln, Leipzig oder Stuttgart entscheiden sich heute deutlich mehr Berufstätige ganz bewusst dafür, weiter mit anderen unter einem Dach zu leben.',
        'Der wichtigste Grund sind natürlich die steigenden Mieten. Eine ruhige Wohnung mit Balkon und guter Verkehrsanbindung ist für eine einzelne Person oft kaum noch bezahlbar. Wer sich dagegen eine große Altbauwohnung mit zwei Mitbewohnern teilt, spart nicht nur bei der Kaltmiete, sondern auch bei Strom, Heizung und Internet. Viele Berufstätige betonen außerdem, dass sie nach einem langen Arbeitstag gern in eine Wohnung zurückkommen, in der jemand da ist, mit dem man kurz plaudern oder zusammen kochen kann.',
        'Neu ist vor allem, dass sich das Modell längst nicht mehr auf Zwanzigjährige beschränkt. Auch Menschen über sechzig entdecken die WG wieder – entweder unter Gleichaltrigen oder als gemischte Wohngemeinschaft mit Jüngeren. Die Älteren bringen oft eine große, gemütliche Wohnung ein und schätzen die Gesellschaft im Alltag sowie gelegentliche Hilfe beim Einkaufen. Gleichzeitig profitieren alle von klaren Absprachen: Während die einen abends lieber Ruhe haben, genießen die anderen ein gemeinsames Frühstück am Sonntag.',
        'Damit das Zusammenleben langfristig harmonisch bleibt, rät die Wohnberaterin Katja Reuter dazu, wichtige Fragen schon vor dem Einzug offen zu klären. „Über Geld, Putzpläne und Übernachtungsbesuch spricht man besser in Ruhe, bevor es Ärger gibt“, erklärt sie. Ebenso wichtig sei es, regelmäßige Treffen am Küchentisch einzuplanen, damit kleine Probleme frühzeitig angesprochen werden können. Wo Respekt und Ehrlichkeit stimmen, funktioniert eine WG in jedem Alter.',
      ],
      items: [
        {
          itemNumber: 6,
          prompt: 'Warum wohnen heute mehr Berufstätige in einer WG?',
          options: [
            { id: 'a', text: 'Weil es in Großstädten kaum noch Einzimmerwohnungen gibt.' },
            { id: 'b', text: 'Weil sie Kosten sparen und nicht allein wohnen möchten.' },
            { id: 'c', text: 'Weil ihre Arbeitgeber ihnen WG-Zimmer direkt vermitteln.' },
          ],
          correctOption: 'b',
          explanation:
            'Paragraph 2 states that rising rents drive people to split rent and utility bills, and many also enjoy having someone to chat or cook with after work.',
        },
        {
          itemNumber: 7,
          prompt: 'Was sagt der Text über ältere Menschen in Wohngemeinschaften?',
          options: [
            { id: 'a', text: 'Sie dürfen nur mit anderen Menschen über sechzig zusammenleben.' },
            { id: 'b', text: 'Sie ziehen meist in günstige Wohnheime in Universitätsnähe um.' },
            { id: 'c', text: 'Sie schätzen die Gemeinschaft und profitieren von klaren Regeln.' },
          ],
          correctOption: 'c',
          explanation:
            'Paragraph 3 notes seniors live either with peers or in mixed-age WGs, valuing everyday company while everyone benefits from clear agreements.',
        },
        {
          itemNumber: 8,
          prompt: 'Was empfiehlt die Wohnberaterin Katja Reuter?',
          options: [
            { id: 'a', text: 'Alltagsthemen schon vor dem Einzug ehrlich zu besprechen.' },
            { id: 'b', text: 'Einen festen Putzplan erst nach dem ersten Streit einzuführen.' },
            { id: 'c', text: 'Freunde niemals über Nacht in der WG übernachten zu lassen.' },
          ],
          correctOption: 'a',
          explanation:
            'In paragraph 4, Katja Reuter advises openly discussing money, cleaning schedules, and overnight guests before moving in to prevent conflict.',
        },
      ],
    },

    lv3: {
      instruction: ME_LV3_INSTRUCTION_SHORT,
      ads: [
        {
          id: 'a',
          title: 'Möbeltaxi & Umzugshilfe Nord',
          body: 'Großer Transporter inklusive zwei kräftiger Helfer für Transporte und kleine Umzüge im Stadtgebiet. Auch kurzfristig am Samstag buchbar! Faire Abrechnung pro Stunde ohne versteckte Zuschläge.',
          contact: 'Tel. 040 / 882 14 90',
        },
        {
          id: 'b',
          title: 'Grüner Balkon & Urlaubsgießdienst',
          body: 'Wir bepflanzen Balkonkästen mit Kräutern und Sommerblumen und kümmern uns während Ihrer Abwesenheit zuverlässig um das Gießen. Beratung vor Ort kostenlos.',
          contact: 'balkonpflege-stadt@post.de',
        },
        {
          id: 'c',
          title: 'Nachbarschafts-Tauschbörse am Markt',
          body: 'Jeden ersten Samstag im Monat von 10 bis 14 Uhr: Geben Sie gut erhaltene Bücher, Geschirr oder Kleidung kostenlos weiter und nehmen Sie etwas Neues mit. Kein Verkauf, keine Standgebühr!',
          contact: 'Bürgerhaus Mitte, Saal 2',
        },
        {
          id: 'd',
          title: 'Allround-Service Brandt – Kleinreparaturen',
          body: 'Sie brauchen Hilfe beim Aufhängen von Lampen, Regalen oder Vorhangstangen? Wir reparieren außerdem tropfende Wasserhähne und lockere Türgriffe. Flexible Termine auch abends ab 18 Uhr.',
          contact: 'Tel. 0171 / 34 09 221',
        },
        {
          id: 'e',
          title: 'BoxRaum – Trockene Lagerräume mieten',
          body: 'Sie renovieren oder gehen für mehrere Monate ins Ausland? Unsere sauberen, beheizten Abteile (2 bis 12 m²) schützen Möbel und Kartons sicher. Zutritt täglich von 6 bis 22 Uhr.',
          contact: 'www.boxraum-mieten.de',
        },
        {
          id: 'f',
          title: 'Helles WG-Zimmer in ruhiger Lage',
          body: 'In unserer Berufstätigen-WG wird ab 1. Mai ein 18 m² großes Zimmer frei. Große Wohnküche, sonniger Südbalkon, Straßenbahn 3 Minuten entfernt. Gesucht wird eine ruhige Nichtraucherin / ein ruhiger Nichtraucher.',
          contact: 'wg-lindenhof@web.de',
        },
        {
          id: 'g',
          title: 'Fahrradservice Kette & Speiche',
          body: 'Platter Reifen, kaputtes Licht oder neue Bremsbeläge? Bei Abgabe vor 10 Uhr ist Ihr Rad noch am selben Tag abholbereit. Auch E-Bike-Checks. Sonntag geschlossen.',
          contact: 'Gartenstraße 19',
        },
        {
          id: 'h',
          title: 'GlanzWerk – Treppenhaus & Büros',
          body: 'Professionelle Reinigung von Treppenhäusern, Schaufenstern und Arztpraxen für Hausverwaltungen und Firmen. Keine Aufträge für private Wohnungen.',
          contact: 'info@glanzwerk-team.de',
        },
      ],
      items: [
        {
          itemNumber: 11,
          text: 'Nach Ihrem Einzug möchten Sie zwei Deckenlampen montieren lassen und einen tropfenden Küchenhahn reparieren. Sie haben aber erst nach 18 Uhr Zeit.',
          correctOption: 'd',
          explanation:
            'Ad d offers small repairs (lamps, dripping faucets) and specifically mentions flexible evening appointments after 18:00.',
        },
        {
          itemNumber: 12,
          text: 'Ihr Bruder arbeitet ab Herbst für ein halbes Jahr in Wien und sucht einen trockenen, sicheren Platz für sein Sofa und zehn Umzugskartons.',
          correctOption: 'e',
          explanation:
            'Ad e rents dry, heated storage units (2–12 m²) ideal for renovations or staying abroad.',
        },
        {
          itemNumber: 13,
          text: 'Sie haben online einen gebrauchten Kleiderschrank in einem anderen Stadtteil gekauft und brauchen am Samstag einen Lieferwagen mit Tragehilfe.',
          correctOption: 'a',
          explanation:
            'Ad a provides a van plus two helpers for city furniture transport and specifically allows Saturday bookings.',
        },
        {
          itemNumber: 14,
          text: 'Eine Freundin fängt bald eine neue Stelle an. Sie möchte nicht allein wohnen und sucht ein ruhiges Zimmer in einer WG mit Balkon und guter Bahnanbindung.',
          correctOption: 'f',
          explanation:
            'Ad f advertises an 18 m² room in a quiet professionals’ flat-share with a south-facing balcony, 3 minutes from the tram.',
        },
        {
          itemNumber: 15,
          text: 'Beim Aufräumen haben Sie viele alte Teller und Romane aussortiert. Sie möchten die Sachen nicht verkaufen, sondern kostenlos an Nachbarn weitergeben.',
          correctOption: 'c',
          explanation:
            'Ad c is a monthly neighborhood swap event for books, dishes, and clothes with no selling and no fee.',
        },
        {
          itemNumber: 16,
          text: 'Frau Demir arbeitet Vollzeit und sucht eine Haushaltshilfe, die zweimal pro Woche ihre private Dreizimmerwohnung saugt und wischt.',
          correctOption: 'x',
          explanation:
            'No ad matches. Ad h only cleans stairwells, shop windows, and offices for companies and explicitly excludes private apartments ("Keine Aufträge für private Wohnungen").',
        },
      ],
    },

    sb1: {
      instruction: ME_SB1_INSTRUCTION_SHORT,
      textTitle: 'Endlich angekommen in der neuen Wohnung!',
      paragraphs: [
        'Liebe Tanja,',
        'es ist endlich geschafft: Am letzten Wochenende habe ich meine neue Wohnung [[21]] Freiburg bezogen! Die zwei Zimmer sind wunderbar hell, weil den ganzen Nachmittag die Sonne hereinscheint. Die Wohnung liegt zwar im dritten Stock, [[22]] sie hat zum Glück einen Aufzug und einen schönen Balkon mit Blick auf den Innenhof.',
        'Die Nachbarn wirken bisher total freundlich. Gestern [[23]] ich mich schon mit dem Paar von nebenan im Café getroffen, und die beiden haben mir sofort gute Tipps fürs Viertel gegeben. Außerdem liegt der kleine Stadtpark gleich um die Ecke, [[24]] ich morgens vor der Arbeit eine Runde joggen gehen kann.',
        'Nur das Wohnzimmer sieht noch etwas leer aus, [[25]] mein bestelltes Sofa erst nächste Woche geliefert wird. Zum Glück habe ich schon zwei Klappstühle für den Balkon. Hast du am nächsten Samstag Lust, mich [[26]] besuchen und mit mir anzustoßen?',
        'Herzliche Grüße\nLukas',
      ],
      items: [
        {
          itemNumber: 21,
          options: [
            { id: 'a', text: 'nach' },
            { id: 'b', text: 'in' },
            { id: 'c', text: 'zu' },
          ],
          correctOption: 'b',
          explanation:
            'Static location inside a city takes the preposition "in" (+ Dative): "eine Wohnung in Freiburg". "nach" is used for direction/movement to a city.',
        },
        {
          itemNumber: 22,
          options: [
            { id: 'a', text: 'aber' },
            { id: 'b', text: 'obwohl' },
            { id: 'c', text: 'damit' },
          ],
          correctOption: 'a',
          explanation:
            'The clause "sie hat zum Glück ..." keeps the finite verb in position 2, and contrasts with "zwar im dritten Stock". Only the coordinating conjunction "aber" fits both grammar and meaning ("zwar ..., aber ...").',
        },
        {
          itemNumber: 23,
          options: [
            { id: 'a', text: 'werde' },
            { id: 'b', text: 'bin' },
            { id: 'c', text: 'habe' },
          ],
          correctOption: 'c',
          explanation:
            'All reflexive verbs (here "sich treffen mit") form the Perfekt tense with the auxiliary "haben", not "sein": "Gestern habe ich mich ... getroffen".',
        },
        {
          itemNumber: 24,
          options: [
            { id: 'a', text: 'wohin' },
            { id: 'b', text: 'wo' },
            { id: 'c', text: 'dort' },
          ],
          correctOption: 'b',
          explanation:
            'A relative clause referring to a static place ("der Stadtpark") with the verb at the end ("... gehen kann") requires "wo". "wohin" expresses direction and "dort" does not introduce a subordinate clause.',
        },
        {
          itemNumber: 25,
          options: [
            { id: 'a', text: 'trotzdem' },
            { id: 'b', text: 'deshalb' },
            { id: 'c', text: 'weil' },
          ],
          correctOption: 'c',
          explanation:
            'The verb "wird" sits at the end of the clause, so a subordinating conjunction giving a reason is needed: "weil mein bestelltes Sofa erst nächste Woche geliefert wird".',
        },
        {
          itemNumber: 26,
          options: [
            { id: 'a', text: 'zu' },
            { id: 'b', text: 'für' },
            { id: 'c', text: 'mit' },
          ],
          correctOption: 'a',
          explanation:
            'The expression "Lust haben" takes an infinitive clause with "zu": "Hast du Lust, mich zu besuchen?".',
        },
      ],
    },

    sb2: {
      instruction: ME_SB2_INSTRUCTION_SHORT,
      textTitle: 'Anfrage wegen eines Umzugstermins',
      paragraphs: [
        'Sehr geehrte Damen und Herren,',
        'ich ziehe Ende Oktober innerhalb der Stadt um und möchte mich [[31]] Ihre freien Termine und ungefähren Preise informieren. Könnten Sie mir bitte sagen, [[32]] am Samstag, dem 24. Oktober, noch ein Transporter mit zwei Helfern verfügbar ist?',
        'Ich benötige den Umzugsservice [[33]] eine Zweizimmerwohnung mit rund 60 Quadratmetern im ersten Stock; ein Aufzug ist vorhanden. Neben etwa zwanzig Kartons müssen ein Bett, ein Schreibtisch, ein Sofa und ein kleiner Kleiderschrank transportiert werden. Außerdem habe ich auf Ihrer Internetseite gelesen, [[34]] Sie auch stabile Umzugskartons günstig verleihen.',
        'Bitte teilen Sie mir möglichst bald ein schriftliches Angebot mit, [[35]] ich den Termin frühzeitig fest reservieren kann. [[36]] es am gewünschten Wochenende bei Ihnen nicht mehr klappen sollte, käme für mich auch der Freitag davor ab 14 Uhr infrage.',
        'Vielen Dank im Voraus für Ihre schnelle Rückmeldung!',
        'Mit freundlichen Grüßen\nDavid Neumann',
      ],
      wordBank: [
        { id: 'a', word: 'bis' },
        { id: 'b', word: 'damit' },
        { id: 'c', word: 'dafür' },
        { id: 'd', word: 'dass' },
        { id: 'e', word: 'falls' },
        { id: 'f', word: 'für' },
        { id: 'g', word: 'ob' },
        { id: 'h', word: 'ohne' },
        { id: 'i', word: 'über' },
        { id: 'j', word: 'während' },
      ],
      items: [
        {
          itemNumber: 31,
          correctOption: 'i',
          explanation:
            'Fixed verb-preposition pair: "sich informieren über" (+ Accusative) = to ask for information about.',
        },
        {
          itemNumber: 32,
          correctOption: 'g',
          explanation:
            'Indirect yes/no question ("Könnten Sie sagen, ...") requires "ob" ("whether / if").',
        },
        {
          itemNumber: 33,
          correctOption: 'f',
          explanation:
            'Expressing what the moving service is needed for takes "für" (+ Accusative): "für eine Zweizimmerwohnung".',
        },
        {
          itemNumber: 34,
          correctOption: 'd',
          explanation:
            'Introducing a factual statement after "lesen" ("I read that ...") uses the subordinating conjunction "dass" with the verb at the end.',
        },
        {
          itemNumber: 35,
          correctOption: 'b',
          explanation:
            'Expressing purpose ("so that I can reserve the date early") requires "damit" (+ verb-final word order).',
        },
        {
          itemNumber: 36,
          correctOption: 'e',
          explanation:
            'Introducing a conditional possibility at the start of the sentence ("In case it doesn’t work out ...") uses "falls".',
        },
      ],
    },

    hv1: {
      instruction: ME_HV1_INSTRUCTION_SHORT,
      maxPlaysStrict: 1,
      audioUrl: '/audio/me-kt4-hv1.m4a',
      transcript:
        'Moderator: Willkommen zu unserer Hörerrunde! Heute fragen wir Sie: Wohnen Sie lieber in einer großen Stadt oder in einem kleinen Dorf?\n\nSprecher 1 (Aufgabe 41): Vor drei Jahren bin ich aus der Innenstadt in ein kleines Dorf mit achthundert Einwohnern gezogen – und ich bereue es keinen einzigen Tag. Morgens höre ich Vögel statt Straßenbahn, im Sommer sitzen wir abends im Garten und die Nachbarn grüßen sich noch persönlich. Zur Arbeit pendle ich dreißig Minuten mit dem Regionalzug. Den Lärm der Großstadt vermisse ich wirklich überhaupt nicht.\n\nSprecherin 2 (Aufgabe 42): Für mich gibt es nichts Besseres als die Großstadt. Ich arbeite oft bis spät, und hier kann ich sogar um halb neun noch schnell einkaufen gehen oder spontan ins Kino laufen. Besonders praktisch finde ich, dass ich alles mit dem Fahrrad oder der U-Bahn erreiche. Ein eigenes Auto würde sich für mich gar nicht lohnen, das spart mir jeden Monat viel Geld und Stress bei der Parkplatzsuche.\n\nSprecher 3 (Aufgabe 43): Ehrlich gesagt lebe ich nicht aus Romantik auf dem Land, sondern vor allem wegen des Geldes. Für eine Dreizimmerwohnung im Zentrum hätte ich fast doppelt so viel Miete zahlen müssen wie hier draußen für mein kleines Reihenhaus mit Terrasse. Natürlich fehlen mir manchmal gemütliche Cafés oder Konzerte um die Ecke, und zum Einkaufen brauche ich immer das Auto. Trotzdem ist das Dorf für mich finanziell einfach die vernünftigere Wahl.',
      items: [
        {
          itemNumber: 41,
          speaker: 'Sprecher 1',
          statement: 'Der Sprecher möchte bald wieder zurück in die Großstadt ziehen.',
          correctOption: 'F',
          explanation:
            'False. He says he does not regret moving to the village for a single day and does not miss city noise at all.',
        },
        {
          itemNumber: 42,
          speaker: 'Sprecherin 2',
          statement: 'Die Sprecherin findet es praktisch, dass sie in der Stadt kein Auto braucht.',
          correctOption: 'R',
          explanation:
            'True. She reaches everything by bike or subway, says owning a car wouldn’t pay off, and appreciates saving money and parking stress.',
        },
        {
          itemNumber: 43,
          speaker: 'Sprecher 3',
          statement: 'Der Sprecher wohnt auf dem Land, weil dort die Mieten günstiger sind.',
          correctOption: 'R',
          explanation:
            'True. He lives in the village mainly for financial reasons: a city apartment would have cost nearly twice as much rent.',
        },
      ],
    },

    hv2: {
      instruction: ME_HV2_INSTRUCTION,
      maxPlaysStrict: 2,
      audioUrl: '/audio/me-kt4-hv2.m4a',
      transcript:
        'Nora: Guten Morgen, Jonas! Du siehst ziemlich müde aus. Hast du schlecht geschlafen?\n\nJonas: Allerdings! Über mir sind am Wochenende neue Mieter eingezogen, und gestern Nacht bis halb zwei ging es dort richtig laut zu. Ständig wurden Möbel gerückt und Musik gehört.\n\nNora: Ohje, das ist anstrengend. Hast du denn direkt die Polizei gerufen oder beim Vermieter angerufen?\n\nJonas: Nein, auf keinen Fall! Ich will doch keinen Streit gleich am ersten Tag. Vielleicht war es ja nur der Umzugsstress und es wird jetzt ruhiger. Aber heute Morgen habe ich mich gefragt, welche Zeiten eigentlich in unserer Hausordnung stehen.\n\nNora: Da kann ich dir helfen, ich habe sie letzte Woche erst gelesen. Die Nachtruhe beginnt bei uns abends um zweiundzwanzig Uhr und geht bis morgens um sechs Uhr. In dieser Zeit muss man wirklich Zimmerlautstärke einhalten.\n\nJonas: Und wie sieht es am Wochenende mit Bohren oder Hämmern aus? Am Sonntagmittag habe ich nämlich noch einen Akkubohrer aus dem dritten Stock gehört.\n\nNora: Das geht eigentlich gar nicht. Laut Hausordnung gilt am Sonntag den ganzen Tag Ruhezeit – auch nachmittags darf man keine lauten Arbeiten machen. Nur an Werktagen darf man zwischen acht und zwanzig Uhr bohren, abgesehen von der kurzen Mittagsruhe.\n\nJonas: Gut zu wissen. Trotzdem möchte ich nicht sofort ausziehen, denn die Wohnung ist hell, die Miete stimmt und das Viertel gefällt mir super. Ich dachte, ich backe vielleicht einfach einen kleinen Kuchen und stelle mich morgen freundlich vor.\n\nNora: Das ist eine richtig gute Idee! Meistens reicht ein kurzes, nettes Gespräch, damit die neuen Nachbarn überhaupt merken, wie hellhörig dieses Altbauhaus ist.\n\nJonas: Kommst du morgen kurz mit hoch? Und vorher schauen wir zusammen noch einmal auf die genaue Hausordnung unten am schwarzen Brett im Flur.\n\nNora: Klar, mache ich gern! Dann sind wir sicher, was wirklich drinsteht, und klären das ganz entspannt.',
      items: [
        {
          itemNumber: 46,
          statement: 'Jonas konnte nachts nicht gut schlafen, weil seine neuen Nachbarn laut waren.',
          correctOption: 'R',
          explanation:
            'True. His new upstairs neighbors moved furniture and played music until 1:30 a.m., keeping him awake.',
        },
        {
          itemNumber: 47,
          statement: 'Jonas hat wegen des Lärms schon gestern Nacht die Polizei gerufen.',
          correctOption: 'F',
          explanation:
            'False. When Nora asks if he called the police or the landlord, Jonas clearly replies "Nein, auf keinen Fall!" because he wants to avoid conflict.',
        },
        {
          itemNumber: 48,
          statement: 'In dem Haus beginnt die Nachtruhe um 22 Uhr und endet um 6 Uhr.',
          correctOption: 'R',
          explanation:
            'True. Nora read the house rules last week and confirms quiet hours run from 22:00 to 6:00.',
        },
        {
          itemNumber: 49,
          statement: 'Am Sonntag darf man nachmittags laut bohren und hämmern.',
          correctOption: 'F',
          explanation:
            'False. According to the house rules, all of Sunday is a quiet day — no loud work is allowed even in the afternoon.',
        },
        {
          itemNumber: 50,
          statement: 'Jonas möchte wegen der Nachbarn möglichst schnell eine neue Wohnung suchen.',
          correctOption: 'F',
          explanation:
            'False. He explicitly says he does not want to move out because the apartment is bright, affordable, and in a great neighborhood.',
        },
        {
          itemNumber: 51,
          statement: 'Nora und Jonas wollen morgen gemeinsam mit den Nachbarn sprechen.',
          correctOption: 'R',
          explanation:
            'True. Nora agrees to check the house rules on the bulletin board with him and go upstairs together tomorrow to talk calmly.',
        },
      ],
    },

    hv3: {
      instruction: ME_HV3_INSTRUCTION_SHORT,
      maxPlaysStrict: 2,
      audioUrl: '/audio/me-kt4-hv3.m4a',
      transcript:
        'Text 1 (Aufgabe 56): Automatische Paketbenachrichtigung: Ihre Sendung konnte heute nicht persönlich übergeben werden und liegt ab sofort für Sie in der Paketbox Hauptstraße 14 bereit. Die Anlage ist rund um die Uhr geöffnet. Bitte holen Sie Ihr Paket mit dem zugesendeten QR-Code innerhalb von sieben Tagen ab. Danach wird die Sendung automatisch an den Absender zurückgeschickt.\n\nText 2 (Aufgabe 57): Guten Tag, hier ist Sanitärbetrieb Weber wegen der Reparatur in Ihrem Badezimmer. Unser Monteur Herr Bergmann kann wie besprochen am Donnerstag zwischen neun und elf Uhr zu Ihnen kommen, um das tropfende Ventil auszutauschen. Falls zu dieser Zeit niemand zu Hause ist, rufen Sie uns bitte bis Mittwochmittag kurz zurück, damit wir einen neuen Termin finden.\n\nText 3 (Aufgabe 58): Liebe Bürgerinnen und Bürger, bitte beachten Sie die Verkehrsmeldung für dieses Wochenende: Wegen des Herbststraßenfestes bleibt die gesamte Bahnhofstraße von Freitag sechzehn Uhr bis Sonntag zweiundzwanzig Uhr für den Autoverkehr gesperrt. Die Buslinie 14 wird in diesem Zeitraum über die Ringstraße umgeleitet und fährt dort alle Ersatzhaltestellen regelmäßig an. Fahrradfahrer werden gebeten, im Festbereich abzusteigen und ihr Rad zu schieben.',
      items: [
        {
          itemNumber: 56,
          speaker: 'Text 1',
          statement: 'Sie müssen das Paket spätestens am nächsten Werktag abholen.',
          correctOption: 'F',
          explanation:
            'False. The message says you have seven days ("innerhalb von sieben Tagen") to collect the parcel from the 24/7 locker.',
        },
        {
          itemNumber: 57,
          speaker: 'Text 2',
          statement: 'Der Handwerker kommt am Donnerstagvormittag in die Wohnung.',
          correctOption: 'R',
          explanation:
            'True. The plumber confirms Herr Bergmann will arrive on Thursday between 9:00 and 11:00 a.m.',
        },
        {
          itemNumber: 58,
          speaker: 'Text 3',
          statement: 'Die Buslinie 14 fährt am Wochenende überhaupt nicht.',
          correctOption: 'F',
          explanation:
            'False. Bus line 14 still runs regularly — it is simply detoured via Ringstraße with replacement stops.',
        },
      ],
    },

    sa: {
      scenarioTitle: 'Wohnungsbesichtigung anfragen (Herr Lindner)',
      senderName: 'Herr Lindner',
      senderSubject: '2-Zimmer-Wohnung in der Neustadt (54 m²)',
      incomingMessage:
        'Wohnungsangebot (Anzeige):\n\nHelle 2-Zimmer-Wohnung in der Neustadt, 54 m², 2. Obergeschoss mit kleinem Balkon und Einbauküche. Die Kaltmiete beträgt 680 Euro monatlich. Einzug ist ab dem 1. des nächsten Monats möglich.\n\nBei Interesse senden Sie bitte eine kurze E-Mail an den Vermieter:\nHerr Markus Lindner\nm.lindner@wohnung-neustadt.de',
      instruction:
        'Sie haben diese Anzeige gelesen und interessieren sich für die Wohnung. Schreiben Sie eine höfliche E-Mail an Herrn Lindner. Gehen Sie auf alle drei Punkte ein:',
      leitpunkte: [
        'Bitten Sie um einen Termin für eine Wohnungsbesichtigung.',
        'Stellen Sie sich kurz vor (Beruf, Haushaltsgröße, gewünschtes Einzugsdatum).',
        'Stellen Sie eine konkrete Frage zur Wohnung oder zu den Nebenkosten.',
      ],
      closingNote:
        'Achten Sie auf eine passende Anrede, einen passenden Betreff und eine höfliche Grußformel. Schreiben Sie ca. 80–120 Wörter.',
      register: 'semi-formal',
      targetWordsMin: 80,
      targetWordsMax: 120,
      sampleResponse:
        'Betreff: Anfrage zur 2-Zimmer-Wohnung in der Neustadt\n\nSehr geehrter Herr Lindner,\n\nIhre Anzeige für die 2-Zimmer-Wohnung in der Neustadt gefällt mir sehr gut. Gern möchte ich mir die Wohnung ansehen. Hätten Sie am Donnerstag oder Freitag ab 17 Uhr Zeit für einen Besichtigungstermin?\n\nKurz zu mir: Ich heiße Samira Keller, bin 29 Jahre alt und arbeite als Physiotherapeutin. Ich lebe allein, rauche nicht und möchte ab dem 1. des nächsten Monats einziehen.\n\nNoch eine Frage: Wie hoch sind die monatlichen Nebenkosten, und gehört ein Kellerraum dazu?\n\nVielen Dank im Voraus! Ich freue mich auf Ihre Antwort.\n\nMit freundlichen Grüßen\nSamira Keller',
    },

    oral: {
      part1Topics: [
        'Name & Wohnort',
        'Aktuelle Wohnsituation (Wohnung, Haus oder WG)',
        'Beruf, Ausbildung & Alltag',
        'Nachbarschaft & Freizeit',
      ],
      part2Topic: 'Wohnen in der Großstadt oder auf dem Dorf?',
      part2Prompt:
        'Fassen Sie die wichtigsten Aussagen der Sprecher zum Wohnen in der Stadt und auf dem Land zusammen. Berichten Sie anschließend über Ihre eigenen Erfahrungen und sagen Sie, wo Sie selbst am liebsten wohnen möchten.',
      part3Scenario:
        'In Ihrem Wohnhaus sind zwei neue Familien eingezogen. Sie möchten gemeinsam mit einer Nachbarin / einem Nachbarn ein kleines Willkommensfest im Innenhof organisieren.',
      part3Points: [
        'Wann soll das Fest stattfinden (Tag und Uhrzeit)?',
        'Was gibt es zu essen und zu trinken, und wer besorgt es?',
        'Wie informieren Sie die anderen Bewohner im Haus?',
        'Was machen Sie, wenn es am Festtag regnet?',
      ],
    },
  },
};

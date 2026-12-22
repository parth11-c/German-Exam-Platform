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

export const MIT_ERFOLG_KT1: MitErfolgBlueprint = {
  num: 1,
  variant: 'kurztest',
  key: 'kt1',
  title: 'telc Deutsch B1 · Kurztest 1 (Ehrenamt & Alltag)',
  subtitle: 'Kurztest (60% Format) · Spenden, Beruf & Familie Weber',
  description:
    'Originaler B1-Kurztest im Format Mit Erfolg: 3 LV1-Texte, 3 LV2-Fragen, 6 LV3-Situationen, 6+6 SB-Lücken, 12 Hörverstehens-Aufgaben mit Audio und E-Mail an Familie Weber (3 Leitpunkte). 135 Punkte.',
  content: {
    lv1: {
      instruction: ME_LV1_INSTRUCTION_SHORT,
      headlines: [
        { id: 'a', text: 'Immer mehr Menschen entdecken das Backen zu Hause wieder' },
        { id: 'b', text: 'Kostenlose Kleidung für Familien nur noch am Wochenende' },
        { id: 'c', text: 'Bäckereiketten verkaufen jetzt auch Mehl aus der Region' },
        { id: 'd', text: 'Umfrage: Mehr junge Erwachsene wohnen länger im Elternhaus' },
        { id: 'e', text: 'Winteraktion: Bürger sammeln warme Sachen und Lebensmittel' },
        { id: 'f', text: 'Jugendliche ziehen wegen niedriger Mieten häufiger um' },
      ],
      items: [
        {
          itemNumber: 1,
          label: 'Text 1',
          body: 'Marburg. Mit Beginn der kalten Jahreszeit startet der Verein „Wärme teilen“ erneut seine jährliche Spendenaktion für Menschen in Not. An zwei Sammelstellen in der Innenstadt können Bürgerinnen und Bürger von Montag bis Samstag gut erhaltene Winterjacken, Schals, Wolldecken und haltbare Lebensmittel abgeben. Alle Spenden werden noch in derselben Woche sortiert und kostenlos an bedürftige Familien sowie Obdachlosenunterkünfte verteilt. Laut den ehrenamtlichen Organisatoren war die Hilfsbereitschaft schon im letzten Jahr überraschend groß. Wer keine Sachspenden vorbeibringen kann, darf die Aktion auch mit einem kleinen Geldbetrag unterstützen.',
          correctOption: 'e',
          explanation:
            'The text describes a winter charity drive ("Wärme teilen") where citizens donate warm clothing, blankets, and non-perishable food. Drop-off runs Monday to Saturday, so headline "b" (weekends only) is false.',
        },
        {
          itemNumber: 2,
          label: 'Text 2',
          body: 'Bamberg. In vielen Küchen duftet es wieder nach frischem Brot und traditionellem Rührkuchen. Immer mehr Menschen verzichten am Wochenende auf den schnellen Einkauf im Supermarkt und greifen selbst zu Mehl, Hefe und Backform. Besonders junge Erwachsene interessieren sich für alte Familienrezepte und Sauerteig, berichten lokale Koch- und Nachbarschaftsvereine. Die monatlichen Backkurse in der VHS sind oft schon Wochen vorher ausgebucht. Viele Teilnehmer sagen, dass ihnen das gemeinsame Kneten und Backen hilft, nach einer stressigen Arbeitswoche zur Ruhe zu kommen und bewusst Zeit mit Freunden zu verbringen.',
          correctOption: 'a',
          explanation:
            'More people are baking bread and traditional cakes at home using old recipes and sourdough, and local baking courses are booked out — matching headline "a". Bakery chains selling regional flour ("c") is never mentioned.',
        },
        {
          itemNumber: 3,
          label: 'Text 3',
          body: 'Hannover. Eine aktuelle Erhebung des Instituts für Alltagsforschung zeigt, dass junge Erwachsene zwischen 18 und 26 Jahren heute deutlich länger bei ihren Eltern leben als noch vor zehn Jahren. Als Hauptgründe nennen die Befragten vor allem die hohen Mieten in größeren Städten sowie längere Ausbildungs- und Studienzeiten. Überraschend ist ein zweites Ergebnis der Befragung: Drei Viertel derjenigen, die noch zu Hause wohnen, beschreiben das Zusammenleben als entspannt und harmonisch. Viele schätzen die gegenseitige Unterstützung im Alltag und teilen sich gemeinsam die Kosten für Einkäufe und Haushalt.',
          correctOption: 'd',
          explanation:
            'The survey reports that young adults aged 18–26 are staying with their parents significantly longer because of high rents and longer training/study periods — matching headline "d" and contradicting "f".',
        },
      ],
    },
    lv2: {
      instruction: ME_LV2_INSTRUCTION,
      articleTitle: 'Ausbildung mit Plan',
      articleSubtitle: 'Wie Jugendliche heute den passenden Beruf finden',
      articleSource: 'Aus der Rubrik „Arbeit und Alltag“',
      articleParagraphs: [
        'In Deutschland gibt es mehr als 300 verschiedene duale Ausbildungsberufe – doch genau diese große Auswahl überfordert viele Schülerinnen und Schüler. Früher fragten Jugendliche oft ihre Eltern oder Nachbarn und entschieden sich dann für einen Betrieb im eigenen Ort. Heute finden sie im Internet unzählige Webseiten, kurze Videos und Berichte in sozialen Netzwerken. Viele Jugendliche erklären jedoch, dass ihnen die vielen Informationen die Entscheidung nicht leichter machen, sondern oft noch größere Unsicherheit auslösen.',
        'Eine Beratungsstelle in Münster hat deshalb im vergangenen Jahr ein neues Projekt getestet. Statt dicke Broschüren zu verteilen, luden die Berater Jugendliche der neunten und zehnten Klasse direkt in kleine Betriebe der Region ein. Zwei Tage lang begleiteten die Schülerinnen und Schüler Auszubildende in einer Fahrradwerkstatt, einem Zahnlabor oder einer Eventagentur. Ohne Eltern oder Lehrkräfte im Raum konnten sie ehrliche Fragen zu den täglichen Aufgaben, den Arbeitszeiten und dem Gehalt stellen.',
        'Das Ergebnis überraschte selbst die Organisatoren: Fast zwei Drittel der Teilnehmenden gaben anschließend an, dass sich ihr Bild von mindestens einem Beruf völlig verändert habe. Einige Jugendliche, die zuvor unbedingt an der Universität studieren wollten, entdeckten, wie kreativ und gut bezahlt eine technische Ausbildung sein kann. Andere merkten umgekehrt, dass ihr Traumberuf aus dem Internet im wirklichen Alltag ganz anders aussieht. Gerade diese ehrlichen Einblicke halfen vielen, sich nicht mehr von falschen Vorstellungen leiten zu lassen und neue Berufe in Ruhe zu vergleichen.',
        'Fachleute raten dazu, praktische Erfahrungen nicht auf ein einziges Schulpraktikum zu beschränken. Kurze Schnuppertage in den Ferien und offene Gespräche mit Auszubildenden geben jungen Menschen deutlich mehr Sicherheit bei der Berufswahl. Auch für kleinere Firmen lohnt sich der Aufwand: Die Hälfte der beteiligten Betriebe erhielt innerhalb eines halben Jahres Bewerbungen von früheren Besuchern.',
      ],
      items: [
        {
          itemNumber: 6,
          prompt: 'Warum fällt vielen Jugendlichen die Berufswahl heute schwer?',
          options: [
            { id: 'a', text: 'Es gibt kaum noch duale Ausbildungsplätze in Deutschland.' },
            { id: 'b', text: 'Eltern verbieten ihnen oft die Arbeit in einem Handwerk.' },
            { id: 'c', text: 'Das große Informationsangebot sorgt für Unsicherheit.' },
          ],
          correctOption: 'c',
          explanation:
            'Paragraph 1 states that the huge amount of choices and online information often causes even greater uncertainty rather than making the decision easier ("oft noch größere Unsicherheit auslösen").',
        },
        {
          itemNumber: 7,
          prompt: 'Was war bei dem Projekt in Münster anders als früher?',
          options: [
            { id: 'a', text: 'Die Jugendlichen begleiteten Auszubildende direkt im Alltag.' },
            { id: 'b', text: 'Die Eltern durften den ganzen Tag im Betrieb mitarbeiten.' },
            { id: 'c', text: 'Die Berater verteilten besonders ausführliche Broschüren.' },
          ],
          correctOption: 'a',
          explanation:
            'Paragraph 2 explains that instead of handing out thick brochures, advisors invited students to spend two days shadowing apprentices directly at local businesses without parents or teachers present.',
        },
        {
          itemNumber: 8,
          prompt: 'Welchen Vorteil hatten die teilnehmenden Betriebe?',
          options: [
            { id: 'a', text: 'Sie mussten keine langen Bewerbungsgespräche mehr führen.' },
            { id: 'b', text: 'Viele Jugendliche bewarben sich später um einen Platz.' },
            { id: 'c', text: 'Die Schule bezahlte einen Teil der Ausbildungsvergütung.' },
          ],
          correctOption: 'b',
          explanation:
            'Paragraph 4 notes that half of the participating companies received applications from former visitors within six months ("Die Hälfte der beteiligten Betriebe erhielt innerhalb eines halben Jahres Bewerbungen").',
        },
      ],
    },
    lv3: {
      instruction: ME_LV3_INSTRUCTION_SHORT,
      ads: [
        {
          id: 'a',
          title: 'Nachhilfe in Mathematik & Physik',
          body: 'Studentin (Lehramt) hilft Schülerinnen und Schülern der Klassen 7 bis 10. Geduldige Erklärungen, Hausaufgabenhilfe und Prüfungsvorbereitung. Unterricht nur online per Video oder bei mir in der Südstadt (dienstags und donnerstags ab 16 Uhr). 18 Euro pro Stunde.',
          contact: 'Kontakt: lena.hofmann@nachhilfe-mail.de',
        },
        {
          id: 'b',
          title: 'Fahrradwerkstatt „Ritzelwerk“',
          body: 'Große Auswahl an geprüften gebrauchten City- und Tourenrädern für Damen, Herren und Jugendliche. Auch E-Bike-Check und schnelle Reifenreparatur ohne Termin. Geöffnet Mo–Sa von 9 bis 18 Uhr.',
          contact: 'Bahnhofstraße 44 · Tel. 0421 / 88 21 09',
        },
        {
          id: 'c',
          title: 'Zuverlässige Kinderbetreuung am Abend',
          body: 'Erfahrene Erzieherin (29) bietet liebevolle Betreuung für Kinder ab 2 Jahren an Freitag- und Samstagabenden. Gerne lese ich vor, spiele und bringe die Kleinen ins Bett. Leider keine Betreuung an Wochentagen tagsüber möglich. Raum Nordstadt.',
          contact: 'Tel. 0176 / 543 21 09',
        },
        {
          id: 'd',
          title: 'Garten- & Balkonpflege',
          body: 'Zwei freundliche Helfer übernehmen regelmäßig Rasenmähen, Heckenschneiden, Laubfegen und das Gießen Ihrer Pflanzen – besonders für Senioren und Berufstätige. Eigene Geräte vorhanden. Faire Pauschale nach Absprache. Einsätze vor allem samstags.',
          contact: 'Tel. 0152 / 390 14 78',
        },
        {
          id: 'e',
          title: 'Klavier- & Gitarrenunterricht',
          body: 'Für Anfänger jeden Alters: In entspannter Atmosphäre lernen Sie Notenlesen und Ihre Lieblingssongs. Einzelunterricht einmal pro Woche, auch samstagvormittags. Erste Probestunde kostenlos!',
          contact: 'Musikstudio Harmonie · Schillerweg 8',
        },
        {
          id: 'f',
          title: 'Umzugshilfe & Möbeltransport',
          body: 'Transporter mit Fahrer und einem Helfer für Wohnungsumzüge, Möbelabholungen oder Kellerentrümpelung. Auch kurzfristig unter der Woche buchbar. Abrechnung nach Stunden, inkl. Decken und Gurten.',
          contact: 'Tel. 0160 / 712 45 33',
        },
        {
          id: 'g',
          title: 'Ehrenamtliche Helfer fürs Tierheim gesucht',
          body: 'Das Tierheim „Pfotenhoffnung“ sucht volljährige Tierfreunde, die dienstags und freitags nachmittags mit unseren Hunden spazieren gehen oder bei der Fütterung der Katzen helfen. Keine Bezahlung, aber viel Dankbarkeit! Kurze Einführung am ersten Tag.',
          contact: 'tierheim-pfotenhoffnung@beispiel.org',
        },
        {
          id: 'h',
          title: 'Kochkurs: Schnelle Feierabendküche',
          body: 'An vier Abenden (mittwochs, 18:30–21:00 Uhr) lernen Sie einfache, gesunde Gerichte für den Alltag – vegetarisch und mit Fleisch. Zutaten inklusive. Kleine Gruppe (max. 10 Personen) in der Lehrküche der Volkshochschule.',
          contact: 'Anmeldung bis Freitag unter www.vhs-stadt.de',
        },
      ],
      items: [
        {
          itemNumber: 11,
          text: 'Ihr 14-jähriger Sohn braucht Hilfe in Mathe. Sie suchen eine Lehrkraft, die dienstags zu Ihnen nach Hause kommt.',
          correctOption: 'x',
          explanation:
            'No ad matches. Ad "a" offers math tutoring for grades 7–10 on Tuesdays, but explicitly ONLY online via video or at the tutor’s place in the Südstadt ("nur online per Video oder bei mir in der Südstadt") — not home visits.',
        },
        {
          itemNumber: 12,
          text: 'Ihre Mutter ist 76 und kann ihren kleinen Garten nicht mehr allein pflegen. Sie suchen jemanden, der das regelmäßig übernimmt.',
          correctOption: 'd',
          explanation:
            'Ad "d" specifically offers regular garden care (mowing, trimming hedges, raking leaves) with own tools, aimed especially at seniors ("besonders für Senioren und Berufstätige").',
        },
        {
          itemNumber: 13,
          text: 'Sie möchten endlich ein Instrument lernen, haben aber nur am Samstagvormittag Zeit und möchten es erst einmal ausprobieren.',
          correctOption: 'e',
          explanation:
            'Ad "e" offers piano and guitar lessons for beginners of any age, explicitly available on Saturday mornings ("auch samstagvormittags") with a free trial lesson ("Erste Probestunde kostenlos!").',
        },
        {
          itemNumber: 14,
          text: 'Sie kaufen am Donnerstag ein großes Sofa im Möbelhaus und brauchen jemanden mit einem Auto, der es in Ihre Wohnung bringt.',
          correctOption: 'f',
          explanation:
            'Ad "f" provides a van with driver and helper for furniture pickups ("Möbelabholungen"), also available on short notice during the week ("unter der Woche buchbar").',
        },
        {
          itemNumber: 15,
          text: 'Sie möchten am Samstagabend ins Theater gehen und suchen eine zuverlässige Person, die auf Ihren dreijährigen Sohn aufpasst.',
          correctOption: 'c',
          explanation:
            'Ad "c" is from an experienced childcare worker offering babysitting for children aged 2+ on Friday and Saturday evenings ("an Freitag- und Samstagabenden").',
        },
        {
          itemNumber: 16,
          text: 'Sie haben am Freitagnachmittag frei, mögen Tiere sehr und möchten in Ihrer Freizeit kostenlos mithelfen.',
          correctOption: 'g',
          explanation:
            'Ad "g" looks for unpaid volunteers on Tuesday and Friday afternoons ("dienstags und freitags nachmittags", "Keine Bezahlung") to walk dogs and feed cats at the animal shelter.',
        },
      ],
    },
    sb1: {
      instruction: ME_SB1_INSTRUCTION_SHORT,
      textTitle: 'Ein kleines Café im Viertel',
      paragraphs: [
        'Liebe Miriam,',
        'wie geht es dir? Es ist schon lange her, dass wir uns zuletzt gesehen haben. Heute schreibe ich dir, [[21]] ich dir eine große Neuigkeit erzählen möchte: Nächsten Monat eröffne ich endlich mein eigenes kleines Café hier im Viertel!',
        'Seit über einem Jahr habe ich nach einem [[22]] Raum gesucht, und vor vier Wochen hatte ich endlich Glück. Der Laden liegt [[23]] einer ruhigen Seitenstraße und hat sogar zwei kleine Tische auf dem Gehweg. Zurzeit streiche ich die Wände und baue die Regale auf. Das kostet viel Kraft, [[24]] es macht mir auch riesigen Spaß.',
        'Ab dem ersten Mai [[25]] ich morgens frischen Kaffee, selbst gebackene Kuchen und einfache Sandwiches verkaufen. Außerdem möchte ich ein Regal mit gebrauchten Büchern aufstellen, die meine Gäste mitnehmen dürfen.',
        'Hast du Lust, zur Eröffnung vorbeizukommen? Ich würde mich sehr [[26]] deinen Besuch freuen!',
        'Herzliche Grüße\nTanja',
      ],
      items: [
        {
          itemNumber: 21,
          options: [
            { id: 'a', text: 'denn' },
            { id: 'b', text: 'deshalb' },
            { id: 'c', text: 'weil' },
          ],
          correctOption: 'c',
          explanation:
            'The conjugated verb "möchte" stands at the very end of the clause, which requires a subordinating conjunction: only "weil" (because) sends the verb to the end.',
        },
        {
          itemNumber: 22,
          options: [
            { id: 'a', text: 'passende' },
            { id: 'b', text: 'passenden' },
            { id: 'c', text: 'passender' },
          ],
          correctOption: 'b',
          explanation:
            '"Raum" is masculine ("der Raum"), and "nach" requires dative. After "einem" in dative masculine singular, the adjective always takes "-en": "nach einem passenden Raum".',
        },
        {
          itemNumber: 23,
          options: [
            { id: 'a', text: 'in' },
            { id: 'b', text: 'auf' },
            { id: 'c', text: 'zu' },
          ],
          correctOption: 'a',
          explanation:
            'For a static location inside a street, German always uses "in" (+ dative): "in einer ruhigen Seitenstraße".',
        },
        {
          itemNumber: 24,
          options: [
            { id: 'a', text: 'obwohl' },
            { id: 'b', text: 'sondern' },
            { id: 'c', text: 'aber' },
          ],
          correctOption: 'c',
          explanation:
            'The verb "macht" stays in position 2, expressing a contrast without a preceding negation — so "aber" (but) is the only correct choice ("obwohl" is verb-final; "sondern" requires a negative before it).',
        },
        {
          itemNumber: 25,
          options: [
            { id: 'a', text: 'willst' },
            { id: 'b', text: 'will' },
            { id: 'c', text: 'wollen' },
          ],
          correctOption: 'b',
          explanation:
            'With the subject "ich" directly after the verb, the first-person singular form of "wollen" is "will".',
        },
        {
          itemNumber: 26,
          options: [
            { id: 'a', text: 'auf' },
            { id: 'b', text: 'für' },
            { id: 'c', text: 'bei' },
          ],
          correctOption: 'a',
          explanation:
            'Looking forward to a future event uses the fixed pair "sich freuen auf" (+ accusative): "auf deinen Besuch freuen".',
        },
      ],
    },
    sb2: {
      instruction: ME_SB2_INSTRUCTION_SHORT,
      textTitle: 'Abschiedsabend für Herrn Berger',
      paragraphs: [
        'Lieber Stefan,',
        'vielen Dank für deine Nachricht! Ich finde es eine tolle Idee, dass wir für Herrn Berger einen kleinen Abschiedsabend organisieren. Nach zwölf gemeinsamen Jahren in unserer Abteilung hat er das wirklich [[31]].',
        'Da viele Kolleginnen und Kollegen am Donnerstag erst spät Feierabend haben, wäre mir Freitagabend lieber. [[32]] könnten wir einen Tisch in der Pizzeria gegenüber reservieren – dort waren wir im Sommer schon einmal und alle fanden das Essen sehr gut.',
        '[[33]] du möchtest, kann ich mich um die Karte und ein kleines Geschenk kümmern. Ich weiß, dass Herr Berger gern [[34]] den Bergen wandert, vielleicht sammeln wir für einen Gutschein aus dem Outdoor-Laden?',
        'Schick mir doch bitte bis Mittwoch eine kurze Liste mit den Namen aller Personen, die mitkommen, [[35]] ich genau planen kann, wie viele Plätze wir brauchen. Ich freue mich schon auf den Abend und hoffe, dass er eine schöne [[36]] für Herrn Berger wird!',
        'Viele Grüße\nKatrin',
      ],
      wordBank: [
        { id: 'a', word: 'WENN' },
        { id: 'b', word: 'OB' },
        { id: 'c', word: 'VERDIENT' },
        { id: 'd', word: 'AUSSERDEM' },
        { id: 'e', word: 'OHNE' },
        { id: 'f', word: 'ÜBERRASCHUNG' },
        { id: 'g', word: 'DAMIT' },
        { id: 'h', word: 'NACH' },
        { id: 'i', word: 'IN' },
        { id: 'j', word: 'WEGEN' },
      ],
      items: [
        {
          itemNumber: 31,
          correctOption: 'c',
          explanation:
            '"hat er das wirklich verdient" requires the past participle of "verdienen" (to deserve/earn) to complete the Perfekt tense.',
        },
        {
          itemNumber: 32,
          correctOption: 'd',
          explanation:
            '"Außerdem" (in addition / besides) connects the suggestion nicely and sits in position 1 before the inverted verb "könnten wir".',
        },
        {
          itemNumber: 33,
          correctOption: 'a',
          explanation:
            'A polite conditional offer uses "wenn" (if) with the verb "möchtest" at the end: "Wenn du möchtest, kann ich mich ... kümmern."',
        },
        {
          itemNumber: 34,
          correctOption: 'i',
          explanation:
            'Hiking in the mountains is always expressed with static "in" + dative plural: "in den Bergen wandern".',
        },
        {
          itemNumber: 35,
          correctOption: 'g',
          explanation:
            '"damit" (so that) introduces a purpose clause and sends the conjugated verb "kann" to the end.',
        },
        {
          itemNumber: 36,
          correctOption: 'f',
          explanation:
            'After "eine schöne", we need a feminine singular noun — "Überraschung" (surprise) is the only noun in the word bank.',
        },
      ],
    },
    hv1: {
      instruction: ME_HV1_INSTRUCTION_SHORT,
      maxPlaysStrict: 1,
      audioUrl: '/audio/me-kt1-hv1.m4a',
      transcript:
        'Moderator: Willkommen bei unserer Straßenumfrage! Heute haben wir drei Menschen gefragt: Wie sieht für Sie der perfekte Urlaub aus?\n\nSprecherin 1 (Aufgabe 41): Früher bin ich jeden Sommer weit weggeflogen und lag an vollen Stränden in der Sonne. Am Ende war ich oft müder als vorher. Seit drei Jahren miete ich mit meinem Partner lieber eine kleine Holzhütte im Schwarzwald. Wir kochen zusammen, lesen viel und machen lange Spaziergänge im Wald, ohne ständig aufs Handy zu schauen. Genau so fühle ich mich danach wirklich erholt.\n\nSprecher 2 (Aufgabe 42): Zwei Tage am selben Ort zu bleiben, wird mir schnell langweilig. Deshalb mache ich am liebsten Städtereisen. Ich gehe in Museen, probiere neue Gerichte auf kleinen Märkten und fotografiere alte Gebäude. Für teure Hotels gebe ich dabei kaum Geld aus, weil ich eigentlich nur ein sauberes Bett brauche. Ich reise immer mit kleinem Handgepäck und entdecke jeden Herbst gern eine andere europäische Stadt.\n\nSprecher 3 (Aufgabe 43): Seit wir zwei kleine Kinder haben, sieht mein Traumurlaub ganz anders aus als früher. Am liebsten fahren wir auf einen Bauernhof in der Nähe der Küste. Die Kinder können morgens beim Füttern der Kaninchen helfen oder Pony reiten, und meine Frau und ich trinken in Ruhe unseren Kaffee. Wir sitzen dafür lieber vier Stunden im Auto, als mit zwei Kindern am Flughafen auf einen verspäteten Flug zu warten.',
      items: [
        {
          itemNumber: 41,
          speaker: 'Sprecherin 1',
          statement: 'Die Sprecherin verbringt ihren Urlaub am liebsten ruhig in der Natur.',
          correctOption: 'R',
          explanation:
            'She prefers renting a small cabin in the Black Forest for quiet walks, reading, and relaxing without her phone instead of crowded beaches.',
        },
        {
          itemNumber: 42,
          speaker: 'Sprecher 2',
          statement: 'Der Sprecher gibt im Urlaub besonders viel Geld für teure Hotels aus.',
          correctOption: 'F',
          explanation:
            'He explicitly says he hardly spends any money on expensive hotels ("Für teure Hotels gebe ich dabei kaum Geld aus") because he only needs a clean bed.',
        },
        {
          itemNumber: 43,
          speaker: 'Sprecher 3',
          statement: 'Der Sprecher reist mit seinen Kindern lieber mit dem Auto als mit dem Flugzeug.',
          correctOption: 'R',
          explanation:
            'He says he would rather sit in the car for four hours than wait at the airport for a delayed flight with two small children.',
        },
      ],
    },
    hv2: {
      instruction: ME_HV2_INSTRUCTION,
      maxPlaysStrict: 2,
      audioUrl: '/audio/me-kt1-hv2.m4a',
      transcript:
        'Lukas: Hallo Hannah, hast du kurz Zeit? Ich muss mit jemandem reden, der sich schon entschieden hat.\nHannah: Klar, Lukas, setz dich! Was ist los? Geht es um die Schule nach der zehnten Klasse?\nLukas: Genau. Meine Eltern meinen, ich sollte unbedingt weitermachen und das Abitur machen. Aber ehrlich gesagt habe ich keine Lust mehr, noch zwei Jahre lang nur im Klassenzimmer zu sitzen und für Klausuren zu lernen.\nHannah: Das kann ich total gut verstehen. Mir ging es mit sechzehn genau gleich. Ich wollte damals auch am liebsten sofort raus aus der Schule und etwas Praktisches machen.\nLukas: Echt? Du warst doch immer so gut in der Schule! Und jetzt machst du eine Ausbildung als Mediengestalterin.\nHannah: Stimmt, ich habe das Abitur dann trotzdem gemacht, bevor ich in der Agentur angefangen habe. Und heute bin ich ehrlich froh darüber, weil ich dadurch einfach mehr Zeit hatte herauszufinden, was ich wirklich will.\nLukas: Ich weiß nur, dass ich gern praktisch arbeite und endlich mein eigenes Geld verdienen möchte. In einer Bank oder einem Versicherungsbüro kann ich mir die Arbeit jedenfalls nicht vorstellen.\nHannah: Musst du ja auch nicht. Aber bevor du dich fest entscheidest, solltest du unbedingt einen Termin bei der Berufsberatung machen. Dort kannst du verschiedene Berufe vergleichen und sogar Ideen für kurze Praktika bekommen.\nLukas: Meinst du wirklich, die kennen dort nicht nur die üblichen Büroberufe?\nHannah: Auf jeden Fall! Mir haben sie damals sogar die Adresse von meiner jetzigen Agentur gegeben. Wenn du möchtest, können wir nächsten Dienstagnachmittag nach deiner Schule zusammen hingehen.\nLukas: Das wäre super! Ich bringe meine Zeugnisse mit, und dann schauen wir mal, welche Möglichkeiten es gibt.',
      items: [
        {
          itemNumber: 46,
          speaker: 'Gespräch',
          statement: 'Lukas möchte auf jeden Fall nach der zehnten Klasse das Abitur machen.',
          correctOption: 'F',
          explanation:
            'Only his parents think he should do the Abitur; Lukas himself says he does not feel like sitting in a classroom for two more years.',
        },
        {
          itemNumber: 47,
          speaker: 'Gespräch',
          statement: 'Lukas möchte im Beruf später gern praktisch arbeiten und eigenes Geld verdienen.',
          correctOption: 'R',
          explanation:
            'Lukas explicitly states that he likes working practically and finally wants to earn his own money.',
        },
        {
          itemNumber: 48,
          speaker: 'Gespräch',
          statement: 'Hannah hatte früher ähnliche Zweifel wie Lukas.',
          correctOption: 'R',
          explanation:
            'Hannah tells him she felt exactly the same at age 16 and also wanted to leave school right away to do something practical.',
        },
        {
          itemNumber: 49,
          speaker: 'Gespräch',
          statement: 'Hannah arbeitet heute als Lehrerin an einer Berufsschule.',
          correctOption: 'F',
          explanation:
            'She is training as a media designer ("Mediengestalterin") at an agency — not working as a teacher.',
        },
        {
          itemNumber: 50,
          speaker: 'Gespräch',
          statement: 'Hannah empfiehlt Lukas, einen Termin bei der Berufsberatung zu machen.',
          correctOption: 'R',
          explanation:
            'Hannah advises him to definitely book an appointment at career counseling ("Berufsberatung") before making his final decision.',
        },
        {
          itemNumber: 51,
          speaker: 'Gespräch',
          statement: 'Lukas lehnt Hannahs Angebot ab, ihn zur Beratung zu begleiten.',
          correctOption: 'F',
          explanation:
            'Lukas enthusiastically accepts ("Das wäre super!") and says he will bring his school certificates along next Tuesday afternoon.',
        },
      ],
    },
    hv3: {
      instruction: ME_HV3_INSTRUCTION_SHORT,
      maxPlaysStrict: 2,
      audioUrl: '/audio/me-kt1-hv3.m4a',
      transcript:
        'Text 1 (Aufgabe 56): Achtung am Gleis 3 in Augsburg Hauptbahnhof. Der Regionalexpress RE 9 nach Ulm, planmäßige Abfahrt 14 Uhr 22, hat wegen einer Signalstörung voraussichtlich 15 Minuten Verspätung. Fahrgäste in Richtung Donauwörth oder Ingolstadt steigen bitte nicht hier ein, sondern wechseln sofort zu Gleis 7. Dort fährt der Regionalzug um 14 Uhr 28 ab. Wir bitten um Ihr Verständnis.\n\nText 2 (Aufgabe 57): Guten Tag, Sie sind mit dem automatischen Informationsdienst des Stadtmuseums verbunden. Unsere Ausstellungen sind von Dienstag bis Sonntag jeweils von 10 bis 18 Uhr geöffnet. Montags bleibt das Museum geschlossen. Bitte beachten Sie unseren besonderen Service: An jedem ersten Donnerstag im Monat haben wir bis 21 Uhr geöffnet, und der Eintritt ist den ganzen Tag frei. Führungen für Gruppen können Sie bequem auf unserer Internetseite buchen.\n\nText 3 (Aufgabe 58): Und hier der aktuelle Verkehrsservice für den Feierabend. Auf der A8 zwischen München und Stuttgart gibt es in Höhe Zusmarshausen wegen einer Baustelle sechs Kilometer Stau. Bitte planen Sie etwa zwanzig Minuten mehr Fahrzeit ein. Auf der B17 in Richtung Süden bei Königsbrunn blockiert ein defekter Lastwagen die rechte Spur. Auf der A96 in Richtung Lindau läuft der Verkehr dagegen ohne Probleme.',
      items: [
        {
          itemNumber: 56,
          speaker: 'Durchsage',
          statement: 'Reisende nach Donauwörth müssen auf dem Gleis 3 warten.',
          correctOption: 'F',
          explanation:
            'Passengers traveling toward Donauwörth or Ingolstadt are told NOT to wait on track 3, but to switch immediately to track 7 (14:28 departure).',
        },
        {
          itemNumber: 57,
          speaker: 'Telefonansage',
          statement: 'Einmal im Monat kann man das Museum abends kostenlos besuchen.',
          correctOption: 'R',
          explanation:
            'On the first Thursday of every month, the museum stays open until 21:00 and admission is free all day.',
        },
        {
          itemNumber: 58,
          speaker: 'Verkehrsfunk',
          statement: 'Auf der Autobahn A96 in Richtung Lindau gibt es derzeit einen langen Stau.',
          correctOption: 'F',
          explanation:
            'The 6-kilometer jam is on the A8 near Zusmarshausen; on the A96 toward Lindau, traffic is flowing smoothly ("ohne Probleme").',
        },
      ],
    },
    sa: {
      scenarioTitle: 'Einladung zum Hoffest von Familie Weber',
      senderName: 'Familie Weber',
      senderSubject: 'Kleines Hoffest am nächsten Samstag',
      incomingMessage:
        'Liebe Nachbarin, lieber Nachbar,\n\nwie Sie vielleicht schon gemerkt haben, ist der Sommer fast da – und das möchten wir gemeinsam mit dem ganzen Haus feiern! Am Samstag, dem 16. Mai, veranstalten wir ab 15 Uhr ein kleines Hoffest unten im Garten. Es gibt Getränke, einen Grill und viel Platz zum Plaudern.\n\nSchreiben Sie uns doch kurz, ob Sie Zeit haben! Wir freuen uns auch, wenn jede Familie eine Kleinigkeit mitbringt. Außerdem suchen wir noch zwei helfende Hände beim Aufbauen der Tische ab 13 Uhr.\n\nHerzliche Grüße\nFamilie Weber (Erdgeschoss)',
      instruction:
        'Schreiben Sie eine E-Mail an Familie Weber. Beantworten Sie dabei alle drei Leitpunkte und achten Sie auf eine passende Anrede und einen passenden Schluss.',
      leitpunkte: [
        'Bedanken Sie sich für die Einladung und sagen Sie zu oder ab.',
        'Schreiben Sie, was Sie zum Essen oder Trinken mitbringen können.',
        'Fragen Sie, ob Sie noch beim Aufbauen helfen sollen.',
      ],
      closingNote: 'Schreiben Sie 80 bis 120 Wörter.',
      register: 'semi-formal',
      targetWordsMin: 80,
      targetWordsMax: 120,
      sampleResponse:
        'Liebe Familie Weber,\n\nvielen herzlichen Dank für die nette Einladung zum Hoffest! Ich finde es eine wunderbare Idee, den Sommer gemeinsam mit allen Nachbarn zu begrüßen, und komme am Samstag, dem 16. Mai, sehr gern vorbei.\n\nZum Essen kann ich einen großen Kartoffelsalat und einen frischen Apfelkuchen mitbringen. Falls noch Getränke fehlen, kaufe ich natürlich auch gern etwas Apfelschorle oder Mineralwasser ein.\n\nAußerdem möchte ich fragen, ob ich Sie schon ab 13 Uhr beim Aufbauen der Tische und Stühle unterstützen soll. Geben Sie mir einfach kurz Bescheid, wenn Sie noch Hilfe brauchen.\n\nIch freue mich schon auf einen schönen Nachmittag!\n\nHerzliche Grüße\nSabine Keller',
    },
    oral: {
      part1Topics: [
        'Name, Wohnort und Beruf oder Ausbildung',
        'Familie und Alltag am Wochenende',
        'Hobbys, Ehrenamt und wie Sie Ihre Freizeit verbringen',
        'Sprachen lernen und Erfahrungen im Ausland',
      ],
      part2Topic: 'Ehrenamtliche Arbeit im Alltag',
      part2Prompt:
        'Sprechen Sie etwa 1,5 Minuten über das Thema „Ehrenamtliche Arbeit“. Berichten Sie von eigenen Erfahrungen oder von Menschen, die Sie kennen. Welche Vor- und Nachteile sehen Sie beim Ehrenamt? Anschließend beantworten Sie Fragen Ihres Gesprächspartners.',
      part3Scenario:
        'In Ihrem Viertel möchten Sie gemeinsam mit Ihrem Gesprächspartner bzw. Ihrer Gesprächspartnerin einen Nachbarschafts-Flohmarkt und eine Spendenaktion für bedürftige Familien organisieren. Planen Sie die Veranstaltung zusammen.',
      part3Points: [
        'Wann und wo soll die Aktion stattfinden?',
        'Welche Sachen sollen gesammelt oder verkauft werden?',
        'Wie informieren Sie die Nachbarinnen und Nachbarn?',
        'Wer übernimmt welche Aufgaben am Veranstaltungstag?',
      ],
    },
  },
};

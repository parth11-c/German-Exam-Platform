import type { MitErfolgBlueprint } from './types';
import {
  ME_HV1_INSTRUCTION_SHORT,
  ME_HV2_INSTRUCTION,
  ME_HV3_INSTRUCTION_SHORT,
  ME_LV1_INSTRUCTION_SHORT,
  ME_LV2_INSTRUCTION,
  ME_LV3_INSTRUCTION_SHORT,
  ME_SB1_INSTRUCTION_SHORT,
  ME_SB2_INSTRUCTION_SHORT,
} from './types';

export const MIT_ERFOLG_KT3: MitErfolgBlueprint = {
  num: 3,
  variant: 'kurztest',
  key: 'kt3',
  title: 'telc Deutsch B1 · Kurztest 3 (Sprache & Bildung)',
  subtitle: 'Kurztest (60% Format) · Bibliothek, Studium & Stipendium',
  description:
    'Originaler B1-Kurztest im Format Mit Erfolg: 3 LV1-Texte, 3 LV2-Fragen, 6 LV3-Situationen, 6+6 SB-Lücken, 12 Hörverstehens-Aufgaben mit Audio und formelle E-Mail an Frau Hoffmann (3 Leitpunkte). 135 Punkte.',
  content: {
    lv1: {
      instruction: ME_LV1_INSTRUCTION_SHORT,
      headlines: [
        { id: 'a', text: 'Bibliotheken schließen ihre Lesesäle für immer' },
        { id: 'b', text: 'Reparaturhilfe statt Neukauf: Ehrenamtliche flicken Fahrräder' },
        { id: 'c', text: 'Kostenpflichtiger Privatunterricht an der Universität' },
        { id: 'd', text: 'Mehr als nur Bücher: Stadtbüchereien verleihen jetzt auch Geräte' },
        { id: 'e', text: 'Neue Fahrradwege verbinden Campus und Innenstadt' },
        { id: 'f', text: 'Abends gemeinsam Sprachen üben im Universitätsviertel' },
      ],
      items: [
        {
          itemNumber: 1,
          label: 'Text 1',
          body: 'Wer heute eine öffentliche Bibliothek besucht, findet dort längst nicht mehr nur Romane und Zeitungen. In immer mehr Städten können Besucherinnen und Besucher mit ihrem normalen Büchereiausweis auch Bohrmaschinen, Nähmaschinen oder moderne E-Reader kostenlos ausleihen. Die Leiterin der Stadtbücherei in Oldenburg erklärt, dass die Regale im Lesesaal weiterhin gut besucht sind, die neue „Bibliothek der Dinge“ aber besonders junge Erwachsene anzieht. Viele Menschen möchten Geräte, die sie nur zweimal im Jahr brauchen, nicht teuer kaufen. Ein kurzer Online-Check zeigt sofort, ob der gewünschte Gegenstand frei ist.',
          correctOption: 'd',
          explanation:
            'The text explains that public libraries now lend tools, sewing machines, and e-readers in addition to books ("Bibliothek der Dinge"). Option (a) is wrong because the reading rooms remain open and well visited.',
        },
        {
          itemNumber: 2,
          label: 'Text 2',
          body: 'Platte Reifen, quietschende Bremsen oder kaputtes Licht: Wer mit seinem Fahrrad ein Problem hat, muss nicht sofort ein neues Rad bestellen. Im Stadtteil Ehrenfeld öffnen zweimal im Monat freiwillige Helferinnen und Helfer eine kleine Reparaturwerkstatt im Nachbarschaftshaus. Dort zeigen erfahrene Schrauber den Gästen, wie man kleinere Schäden selbst beheben kann. Das Werkzeug liegt kostenlos bereit, nur Ersatzteile wie Schläuche bezahlt man zum Einkaufspreis. Während man auf die nächste freie Werkbank wartet, gibt es Kaffee und Kuchen gegen eine kleine Spende.',
          correctOption: 'b',
          explanation:
            'Volunteers in a neighborhood repair café help residents fix broken bicycles instead of buying new ones, teaching DIY repairs with free tools.',
        },
        {
          itemNumber: 3,
          label: 'Text 3',
          body: 'Vokabeln allein reichen oft nicht aus, wenn man eine neue Sprache sicher sprechen möchte. Aus diesem Grund organisiert der Studierendenrat seit diesem Semester jeden Mittwochabend ein offenes Sprachtandem in der Cafeteria neben dem Hörsaalgebäude. Das Prinzip ist einfach: Zwei Personen mit verschiedenen Muttersprachen setzen sich zusammen und unterhalten sich eine halbe Stunde auf Deutsch und danach eine halbe Stunde auf Spanisch, Arabisch oder Französisch. Eine Anmeldung ist nicht nötig, und die Teilnahme kostet keinen Cent. Viele Gäste nutzen die Abende auch, um neue Freundschaften zu schließen.',
          correctOption: 'f',
          explanation:
            'The student council hosts free Wednesday-evening language-tandem sessions near the lecture hall so participants can practice speaking together. Option (c) contradicts the text because participation is free and informal.',
        },
      ],
    },

    lv2: {
      instruction: ME_LV2_INSTRUCTION,
      articleTitle: 'Deutsch lernen am Küchentisch',
      articleSubtitle: 'Wie ein Intensivkurs in einer Gastfamilie den Alltag verändert',
      articleSource: 'Campus & Sprache Magazin',
      articleParagraphs: [
        'Als Miriam Navarro aus Valencia für vier Wochen einen Intensivkurs in Mainz buchte, rechnete sie vor allem mit dicken Grammatikbüchern und strengen Regeln. Die größte Überraschung erlebte die 24-Jährige jedoch nicht im Klassenzimmer, sondern abends bei Familie Brandt am Küchentisch. „Im Kurs haben wir wichtige Strukturen geübt, aber das echte Alltagsdeutsch habe ich beim Frühstück und beim Kochen gelernt“, erzählt sie. Wörter, die in keinem Lehrbuch standen, kamen dort ganz natürlich vor.',
        'Der Tagesablauf war fest geplant: Von neun bis dreizehn Uhr saß Miriam mit sieben anderen Teilnehmenden in einer kleinen Gruppe in der Sprachschule. Nachmittags ging sie oft mit ihrer Gastmutter einkaufen oder half beim Backen. Die erste Woche fand Miriam ziemlich anstrengend. Ihr Kopf bekam kaum eine Pause, weil sie plötzlich von morgens bis abends nur noch Deutsch hörte und sprach.',
        'Besonders dankbar ist sie für eine Regel ihrer Gastfamilie: Wenn Miriam nach einem Wort suchte, wechselten die Brandts nicht einfach ins Englische. Stattdessen erklärten sie den Begriff langsam mit einfachen Beispielen oder zeigten auf den Gegenstand. „Am Anfang war das manchmal frustrierend, aber nach drei Wochen musste ich im Kopf nicht mehr jeden Satz übersetzen“, sagt sie. Eines Morgens merkte sie sogar, dass sie auf Deutsch geträumt hatte.',
        'Finanziell war das Zimmer in der Gastfamilie etwas teurer als ein freies WG-Zimmer. Da Frühstück und Abendessen aber im Preis enthalten waren und Miriam viel seltener in Cafés saß, sparte sie am Ende Zeit und Geld. Anderen Sprachschülerinnen und Sprachschülern rät sie, von Anfang an neugierig zu bleiben und kleine Fehler einfach zu akzeptieren: „Wer perfekt sprechen will, bevor er den Mund aufmacht, verpasst die schönsten Gespräche.“',
      ],
      items: [
        {
          itemNumber: 6,
          prompt: 'Was hat Miriam während ihres Aufenthalts in Mainz besonders überrascht?',
          options: [
            { id: 'a', text: 'Dass der Unterricht am Vormittag sehr viele Grammatikregeln enthielt.' },
            { id: 'b', text: 'Dass sie außerhalb des Kurses besonders viel Alltagsdeutsch lernte.' },
            { id: 'c', text: 'Dass die Gastfamilie zu Hause fast immer Englisch mit ihr sprach.' },
          ],
          correctOption: 'b',
          explanation:
            'Paragraph 1 states that Miriam’s biggest surprise happened at her host family’s kitchen table, where she picked up real everyday German outside the classroom.',
        },
        {
          itemNumber: 7,
          prompt: 'Wie beschreibt Miriam die erste Woche bei ihrer Gastfamilie?',
          options: [
            { id: 'a', text: 'Sie war anstrengend, weil sie kaum Pausen vom Deutschsprechen hatte.' },
            { id: 'b', text: 'Sie war langweilig, weil nachmittags kein Programm stattfand.' },
            { id: 'c', text: 'Sie war teuer, weil sie jeden Abend in einem Café essen musste.' },
          ],
          correctOption: 'a',
          explanation:
            'Paragraph 2 notes that her first week was exhausting because her brain barely had a break from hearing and speaking German from morning until night.',
        },
        {
          itemNumber: 8,
          prompt: 'Was empfiehlt Miriam anderen Sprachschülerinnen und Sprachschülern?',
          options: [
            { id: 'a', text: 'Vor dem Kurs eine eigene Wohngemeinschaft im Zentrum zu mieten.' },
            { id: 'b', text: 'Beim Sprechen keine Angst vor kleinen Fehlern zu haben.' },
            { id: 'c', text: 'Bei schwierigen Wörtern sofort ins Englische zu wechseln.' },
          ],
          correctOption: 'b',
          explanation:
            'In the final paragraph, Miriam advises learners to stay curious and accept small mistakes from the start, warning that waiting for perfection means missing great conversations.',
        },
      ],
    },

    lv3: {
      instruction: ME_LV3_INSTRUCTION_SHORT,
      ads: [
        {
          id: 'a',
          title: 'Sprachcafé Hafenblick',
          body: 'Lust auf entspanntes Deutschsprechen? Jeden Mittwoch von 18:30 bis 20:30 Uhr treffen wir uns in kleiner Runde zum freien Gespräch (Niveau B1 bis C1). Ohne Anmeldung, völlig kostenlos – Tee und Wasser sind inklusive!',
          contact: 'Kulturtreff Hafenstraße 14 · www.sprachcafe-hafenblick.de',
        },
        {
          id: 'b',
          title: 'Nachhilfezentrum Klartext',
          body: 'Individuelle Lernhilfe in Mathematik, Physik und Deutsch für Schülerinnen und Schüler der Klassen 5 bis 12. Termine am Nachmittag, kleine Gruppen oder Einzelunterricht. Erste Probestunde gratis.',
          contact: 'Tel. 0421 / 88 41 20 · Lindenallee 9',
        },
        {
          id: 'c',
          title: 'Volkshochschule Nord: Prüfungstraining B1',
          body: 'Vierwöchiger Abendkurs (Dienstag und Donnerstag, 18:00–20:15 Uhr) zur gezielten Vorbereitung auf die Prüfung telc Deutsch B1. Mit kompletten Modelltests, Hörübungen und persönlicher Korrektur Ihrer Briefe.',
          contact: 'Anmeldung unter www.vhs-nord.example',
        },
        {
          id: 'd',
          title: 'Werkstatt & Verleih „Schrauben & Lesen“',
          body: 'Mitglieder leihen am Wochenende kostenlos Bohrmaschinen, Nähmaschinen und Campingausrüstung. Jeden Samstag von 11 bis 15 Uhr offene Heimwerker-Runde mit Tipps vom Tischler.',
          contact: 'Südplatz 3 · info@schrauben-lesen.example',
        },
        {
          id: 'e',
          title: 'Bücherkiste Antiquariat',
          body: 'Wir kaufen und verkaufen gut erhaltene Studienbücher, Wörterbücher und deutsche Romane zu fairen Preisen. Einfach während der Öffnungszeiten vorbeikommen oder Bücher in unserer kostenlosen Annahmebox abgeben.',
          contact: 'Universitätsstraße 27 · Mo–Sa 10–18 Uhr',
        },
        {
          id: 'f',
          title: 'WG-Zimmer auf Zeit in Uninähe',
          body: 'Helles, voll möbliertes Zimmer (16 m²) mit kleinem Balkon von 1. Juli bis 31. August zur Zwischenmiete frei. 420 € warm inklusive WLAN, nur 5 Gehminuten zum Campus. Ideal für Sommerkurs-Teilnehmende.',
          contact: 'Nachricht an sommer-wg@mail.example',
        },
        {
          id: 'g',
          title: 'Übersetzungsdienst Lindner',
          body: 'Amtlich beglaubigte Übersetzungen von Hochschulzeugnissen, Geburtsurkunden und Arbeitsreferenzen in zwölf Sprachen. Schneller Express-Service innerhalb von 48 Stunden möglich.',
          contact: 'Tel. 030 / 412 77 90 · www.lindner-uebersetzungen.example',
        },
        {
          id: 'h',
          title: 'Kinder-Leseclub im Stadtteilhaus',
          body: 'Jeden Samstagvormittag lesen Ehrenamtliche spannende Geschichten für Kinder von 6 bis 10 Jahren vor. Danach wird gebastelt. Eltern können währenddessen gemütlich im Gartencafé sitzen.',
          contact: 'Stadtteilhaus West · Parkweg 6',
        },
      ],
      items: [
        {
          itemNumber: 11,
          text: 'Ihr Bekannter möchte vor seiner telc-B1-Prüfung gezielt Aufgaben üben und Rückmeldungen zu seinen Briefen bekommen.',
          correctOption: 'c',
          explanation:
            'Ad (c) offers a 4-week evening prep course specifically for telc Deutsch B1 with mock tests and personal feedback on writing tasks.',
        },
        {
          itemNumber: 12,
          text: 'Eine Studentin braucht nur für die Sommerferien im Juli und August ein möbliertes Zimmer nahe der Universität.',
          correctOption: 'f',
          explanation:
            'Ad (f) advertises a furnished 16 m² sublet room available strictly from 1 July to 31 August, five minutes on foot from campus.',
        },
        {
          itemNumber: 13,
          text: 'Ihre Kollegin sucht ein Wochenendseminar für Fotografie, bei dem sie lernt, bessere Porträts zu machen.',
          correctOption: 'x',
          explanation:
            'None of the ads (a–h) offer a photography or portrait workshop, so X is the correct choice.',
        },
        {
          itemNumber: 14,
          text: 'Ein ausländischer Bewerber muss sein Hochschulzeugnis offiziell ins Deutsche übersetzen lassen.',
          correctOption: 'g',
          explanation:
            'Ad (g) provides officially certified translations ("amtlich beglaubigte Übersetzungen") of university diplomas and certificates.',
        },
        {
          itemNumber: 15,
          text: 'Ihr Nachbar möchte seine alten Lehrbücher aus dem Studium günstig weiterverkaufen.',
          correctOption: 'e',
          explanation:
            'Ad (e) explicitly buys and sells used university textbooks ("Wir kaufen und verkaufen gut erhaltene Studienbücher").',
        },
        {
          itemNumber: 16,
          text: 'Eine Freundin arbeitet in der Woche tagsüber und sucht eine kostenlose Gruppe, in der sie abends frei Deutsch sprechen kann.',
          correctOption: 'a',
          explanation:
            'Ad (a) is a free Wednesday-evening German conversation café (18:30–20:30) with open discussion and no registration needed.',
        },
      ],
    },

    sb1: {
      instruction: ME_SB1_INSTRUCTION_SHORT,
      textTitle: 'E-Mail aus Hamburg',
      paragraphs: [
        'Liebe Clara,',
        'endlich habe ich wieder etwas Ruhe und kann dir von meinem Sommerpraktikum in Hamburg erzählen! Seit Anfang Juli arbeite ich für sechs Wochen in [[21]] kleinen Museum für Stadtgeschichte direkt am Hafen. Am ersten Tag war ich ziemlich nervös, aber das ganze Team [[22]] mich sofort freundlich begrüßt.',
        'Meine Aufgaben sind wirklich abwechslungsreich: Vormittags helfe ich dabei, alte Fotos zu sortieren, und nachmittags begleite ich Schulgruppen, [[23]] Fragen zur Hamburger Geschichte haben. Besonders spannend finde ich eine neue Ausstellung über Schiffe aus aller Welt, [[24]] im September eröffnet wird.',
        '[[25]] die Arbeit manchmal anstrengend ist, macht sie mir großen Spaß. Und nach Feierabend fahre ich oft mit dem Fahrrad an die Elbe, [[26]] mich dort mit zwei anderen Praktikanten zu treffen.',
        'Wie sehen deine Pläne für den August aus? Schreib mir doch bald mal wieder!',
        'Liebe Grüße\nLukas',
      ],
      items: [
        {
          itemNumber: 21,
          options: [
            { id: 'a', text: 'einen' },
            { id: 'b', text: 'einer' },
            { id: 'c', text: 'einem' },
          ],
          correctOption: 'c',
          explanation:
            '"Museum" is neuter (das Museum), and the static location after "in" requires Dative: "in einem kleinen Museum".',
        },
        {
          itemNumber: 22,
          options: [
            { id: 'a', text: 'hat' },
            { id: 'b', text: 'ist' },
            { id: 'c', text: 'wird' },
          ],
          correctOption: 'a',
          explanation:
            'The verb "begrüßen" (to greet) takes a direct object and forms the Perfekt tense with "haben": "hat mich ... begrüßt".',
        },
        {
          itemNumber: 23,
          options: [
            { id: 'a', text: 'den' },
            { id: 'b', text: 'die' },
            { id: 'c', text: 'dem' },
          ],
          correctOption: 'b',
          explanation:
            'The relative pronoun refers to the plural noun "Schulgruppen" and is the subject of the relative clause, so Nominative plural "die" is required.',
        },
        {
          itemNumber: 24,
          options: [
            { id: 'a', text: 'die' },
            { id: 'b', text: 'der' },
            { id: 'c', text: 'das' },
          ],
          correctOption: 'a',
          explanation:
            'The relative pronoun refers to the feminine singular noun "Ausstellung" (die Ausstellung) as the subject, so "die" is correct.',
        },
        {
          itemNumber: 25,
          options: [
            { id: 'a', text: 'Weil' },
            { id: 'b', text: 'Trotzdem' },
            { id: 'c', text: 'Obwohl' },
          ],
          correctOption: 'c',
          explanation:
            'There is a contrast between the work being tiring and still being fun, and the verb "ist" sits at the end of the clause. Only the subordinating concessive conjunction "Obwohl" (although) fits.',
        },
        {
          itemNumber: 26,
          options: [
            { id: 'a', text: 'für' },
            { id: 'b', text: 'um' },
            { id: 'c', text: 'ohne' },
          ],
          correctOption: 'b',
          explanation:
            'Purpose before "zu + infinitive" always uses "um": "um mich dort ... zu treffen" (in order to meet there).',
        },
      ],
    },

    sb2: {
      instruction: ME_SB2_INSTRUCTION_SHORT,
      textTitle: 'Gemeinsame Lerngruppe',
      paragraphs: [
        'Hallo Samira,',
        'vielen Dank [[31]] deine gute Idee! Ich finde auch, dass wir vor der Abschlussprüfung unbedingt gemeinsam lernen sollten. Allein zu Hause fehlt mir oft die Motivation, und [[32]] einer Gruppe macht es einfach mehr Spaß.',
        'Von mir aus können wir uns jeden Donnerstagabend treffen, [[33]] ich da keine anderen Kurse habe. Passt dir 18 Uhr in der Stadtbibliothek? Dort gibt es im zweiten Stock ruhige Arbeitsräume, [[34]] man auch leise diskutieren darf.',
        'Am besten bereitet jede Person ein kleines Thema vor, [[35]] wir die Zeit gut nutzen. Ich könnte zum Beispiel die Grammatik wiederholen und einen kurzen Lesetext mitbringen. Wenn du möchtest, frage ich noch David und Hannah, ob sie Lust [[36]], mitzumachen. Zu viert können wir dann auch die mündliche Prüfung üben.',
        'Gib mir einfach kurz Bescheid, dann reserviere ich den Raum für nächste Woche und bringe Kaffee für die Pause mit!',
        'Bis bald\nJonas',
      ],
      wordBank: [
        { id: 'a', word: 'DAMIT' },
        { id: 'b', word: 'OBWOHL' },
        { id: 'c', word: 'IN' },
        { id: 'd', word: 'HABEN' },
        { id: 'e', word: 'WO' },
        { id: 'f', word: 'AUF' },
        { id: 'g', word: 'FÜR' },
        { id: 'h', word: 'WANN' },
        { id: 'i', word: 'WEIL' },
        { id: 'j', word: 'SIND' },
      ],
      items: [
        {
          itemNumber: 31,
          correctOption: 'g',
          explanation:
            'Fixed expression "vielen Dank für + Akkusativ": "vielen Dank für deine gute Idee".',
        },
        {
          itemNumber: 32,
          correctOption: 'c',
          explanation:
            'The noun phrase "einer Gruppe" is Dative singular after the preposition "in" meaning inside/as part of a group: "in einer Gruppe".',
        },
        {
          itemNumber: 33,
          correctOption: 'i',
          explanation:
            'The clause gives the reason why Thursday evening works, with the verb "habe" at the end — requiring "WEIL" (because).',
        },
        {
          itemNumber: 34,
          correctOption: 'e',
          explanation:
            '"Arbeitsräume" is a place, so the relative adverb "WO" (where) introduces what is allowed there.',
        },
        {
          itemNumber: 35,
          correctOption: 'a',
          explanation:
            'Preparing a short topic has a clear goal (using the time well), so the purpose conjunction "DAMIT" (so that) is needed.',
        },
        {
          itemNumber: 36,
          correctOption: 'd',
          explanation:
            'The fixed German idiom for "to feel like / want to" is "Lust haben": "ob sie Lust haben, mitzumachen".',
        },
      ],
    },

    hv1: {
      instruction: ME_HV1_INSTRUCTION_SHORT,
      maxPlaysStrict: 1,
      audioUrl: '/audio/me-kt3-hv1.m4a',
      transcript:
        'Moderatorin: Willkommen zu unserem Stadtradio! Heute fragen wir unsere Hörerinnen und Hörer: Kann eine Lern-App den Unterricht in einer Sprachschule ersetzen? Hören Sie drei Meinungen.\n\nSprecherin 1 (Aufgabe 41): Ich lerne seit einem Jahr Schwedisch mit einer App und bin sehr zufrieden damit. Auf dem Weg zur Arbeit übe ich jeden Morgen zwanzig Minuten Vokabeln und Hörverständnis. Das ist praktisch, weil ich durch meine Schichtarbeit keinen festen Abendkurs besuchen kann. Allerdings merke ich, dass mir das freie Sprechen fehlt. Deshalb treffe ich mich zusätzlich einmal im Monat mit einer Bekannten aus Stockholm zum Kaffee.\n\nSprecher 2 (Aufgabe 42): Für mich kommt nur ein richtiger Kurs im Klassenraum infrage. Zu Hause am Handy werde ich viel zu schnell abgelenkt und verschiebe die Übungen auf morgen. In der Gruppe habe ich feste Termine, und unsere Lehrerin erklärt sofort, warum eine Grammatikregel so funktioniert. Außerdem lachen wir oft zusammen – das hilft mir enorm beim Lernen.\n\nSprecherin 3 (Aufgabe 43): Ehrlich gesagt finde ich die Kombination am besten. Neue Wörter und einfache Übungen mache ich zwischendurch auf dem Tablet, denn so kann ich mein eigenes Tempo wählen. Aber wenn es um schwierige Fragen oder um die richtige Aussprache geht, brauche ich unbedingt eine Lehrkraft und echte Gespräche. Eine App allein reicht meiner Meinung nach ab einem höheren Niveau nicht mehr aus.',
      items: [
        {
          itemNumber: 41,
          speaker: 'Sprecherin 1',
          statement: 'Die Frau besucht neben der App jede Woche einen Abendkurs.',
          correctOption: 'F',
          explanation:
            'She explicitly says her shift work prevents her from attending a regular evening course ("keinen festen Abendkurs besuchen kann"). She only meets a friend from Stockholm once a month.',
        },
        {
          itemNumber: 42,
          speaker: 'Sprecher 2',
          statement: 'Der Mann lernt lieber in einer Gruppe, weil ihm dort feste Termine helfen.',
          correctOption: 'R',
          explanation:
            'He prefers a classroom course because he gets distracted on his phone at home, whereas the group gives him fixed class times ("feste Termine").',
        },
        {
          itemNumber: 43,
          speaker: 'Sprecherin 3',
          statement: 'Die Frau glaubt, dass Apps allein für jedes Sprachniveau genügen.',
          correctOption: 'F',
          explanation:
            'She favors combining apps with classroom learning and states that an app alone is not enough at higher levels ("ab einem höheren Niveau nicht mehr aus").',
        },
      ],
    },

    hv2: {
      instruction: ME_HV2_INSTRUCTION,
      maxPlaysStrict: 2,
      audioUrl: '/audio/me-kt3-hv2.m4a',
      transcript:
        'Frau Keller: Guten Tag, Tarek! Kommen Sie rein. Sie hatten mir geschrieben, dass Sie Fragen zu unserem Sommerstipendium haben?\n\nTarek: Ja, genau. Vielen Dank für den Termin, Frau Keller. Ich studiere im dritten Semester Maschinenbau und möchte im August gern einen Intensivkurs in München besuchen. Der Kurs dauert vier Wochen.\n\nFrau Keller: Sehr gut, genau für solche einmonatigen Sommerkurse ist das Programm gedacht. Haben Sie denn schon die Sprachvoraussetzung geprüft?\n\nTarek: Ich habe letzte Woche meine Prüfung für Deutsch B1 bestanden. Reicht das schon aus, oder braucht man für die Bewerbung mindestens C1?\n\nFrau Keller: Keine Sorge, B1 reicht völlig aus! Natürlich dürfen sich auch Studierende mit B2 oder C1 bewerben, aber wir fördern ganz bewusst auch Teilnehmende, die ihr Mittelstufendeutsch ausbauen wollen.\n\nTarek: Das freut mich sehr. Wie genau unterstützt das Stipendium die Teilnehmenden finanziell?\n\nFrau Keller: Wenn Sie ausgewählt werden, übernimmt die Stiftung die gesamten Kursgebühren direkt an der Sprachschule. Zusätzlich bekommen Sie einen Zuschuss von 350 Euro für die Unterkunft. Die Reisekosten nach München und die Verpflegung müssen Sie allerdings selbst bezahlen.\n\nTarek: Das ist trotzdem eine große Hilfe. Und wie schicke ich meine Bewerbung ein? Kann ich den Antrag mit den Zeugnissen einfach per Post an Ihr Büro schicken?\n\nFrau Keller: Nein, seit diesem Jahr akzeptieren wir keine Papierunterlagen mehr. Sie laden Ihren Lebenslauf, ein kurzes Motivationsschreiben und Ihr Sprachzertifikat direkt in unserem Online-Portal hoch.\n\nTarek: Gut zu wissen! Bis wann muss alles hochgeladen sein?\n\nFrau Keller: Der letzte Termin ist der 31. März um 24 Uhr. Bitte warten Sie nicht bis zur letzten Minute, falls die Technik einmal Probleme macht.\n\nTarek: Und wann erfahre ich, ob es geklappt hat? Schon eine Woche danach?\n\nFrau Keller: Leider dauert es etwas länger. Die Kommission trifft sich Mitte April, und alle Bewerberinnen und Bewerber erhalten spätestens Ende April eine E-Mail mit der Entscheidung.\n\nTarek: Alles klar, vielen Dank für die genaue Auskunft, Frau Keller!',
      items: [
        {
          itemNumber: 46,
          statement: 'Tarek interessiert sich für einen einmonatigen Sprachkurs im Sommer.',
          correctOption: 'R',
          explanation:
            'Tarek says he wants to attend a four-week ("vier Wochen") intensive course in Munich in August, and Frau Keller confirms the program targets one-month summer courses.',
        },
        {
          itemNumber: 47,
          statement: 'Für das Stipendium muss man bereits das Sprachniveau C1 haben.',
          correctOption: 'F',
          explanation:
            'Frau Keller reassures Tarek that B1 is completely sufficient ("B1 reicht völlig aus"); C1 is not required.',
        },
        {
          itemNumber: 48,
          statement: 'Das Stipendium übernimmt die Kursgebühren und einen Teil der Wohnkosten.',
          correctOption: 'R',
          explanation:
            'The foundation pays the full tuition fees plus a 350 € housing allowance ("einen Zuschuss von 350 Euro für die Unterkunft"); only travel and meals are self-paid.',
        },
        {
          itemNumber: 49,
          statement: 'Tarek muss alle Bewerbungsunterlagen per Post einreichen.',
          correctOption: 'F',
          explanation:
            'Paper applications are no longer accepted; all documents must be uploaded directly to the online portal.',
        },
        {
          itemNumber: 50,
          statement: 'Die Bewerbungsfrist endet am letzten Tag im März.',
          correctOption: 'R',
          explanation:
            'The final deadline is 31 March at midnight ("der 31. März um 24 Uhr"), the last day of March.',
        },
        {
          itemNumber: 51,
          statement: 'Die Zusage oder Absage erfährt Tarek schon eine Woche nach der Frist.',
          correctOption: 'F',
          explanation:
            'The committee meets in mid-April and sends results by the end of April — about four weeks after the deadline, not one week.',
        },
      ],
    },

    hv3: {
      instruction: ME_HV3_INSTRUCTION_SHORT,
      maxPlaysStrict: 2,
      audioUrl: '/audio/me-kt3-hv3.m4a',
      transcript:
        'Text 1 (Aufgabe 56): Achtung, eine wichtige Durchsage für alle Fluggäste des Fluges LH 418 nach München. Wegen eines technischen Checks verzögert sich der Abflug um rund dreißig Minuten. Außerdem hat sich der Abflugbereich geändert: Bitte begeben Sie sich nicht zu Gate B12, sondern direkt zu Gate C4. Das Einsteigen beginnt voraussichtlich um 14 Uhr 40. Vielen Dank für Ihr Verständnis.\n\nText 2 (Aufgabe 57): Guten Tag, hier spricht Frau Bergmann von der Buchhandlung Morgenstern. Sie haben sich für die Autorenlesung mit Sabine Wagner am Donnerstagabend angemeldet. Da die Bahn an diesem Tag streikt, mussten wir den Termin leider um einen Tag auf Freitag um 19 Uhr verschieben. Ihre reservierten Eintrittskarten behalten natürlich ihre Gültigkeit. Falls Sie am Freitag nicht kommen können, erstatten wir den Preis bis Donnerstagmittag an unserer Kasse.\n\nText 3 (Aufgabe 58): Willkommen beim Ansagedienst des Hallenbads Ost. Hier unsere aktuellen Öffnungszeiten für die Weihnachtstage: Am 24. und 25. Dezember bleibt das Bad ganztägig geschlossen. Am zweiten Weihnachtstag, dem 26. Dezember, öffnen wir die Schwimmhalle für Sie von 10 bis 16 Uhr. Bitte beachten Sie, dass unser Saunabereich an diesem Tag ebenfalls geschlossen bleibt. Ab dem 27. Dezember gelten wieder die normalen Zeiten.',
      items: [
        {
          itemNumber: 56,
          speaker: 'Text 1',
          statement: 'Die Passagiere nach München müssen zu einem anderen Gate gehen.',
          correctOption: 'R',
          explanation:
            'The announcement clearly tells passengers for flight LH 418 to Munich to go to Gate C4 instead of Gate B12.',
        },
        {
          itemNumber: 57,
          speaker: 'Text 2',
          statement: 'Bereits reservierte Karten für die Lesung bleiben für Freitag gültig.',
          correctOption: 'R',
          explanation:
            'Even though the reading moved from Thursday to Friday at 19:00, Frau Bergmann confirms that reserved tickets remain valid ("behalten natürlich ihre Gültigkeit").',
        },
        {
          itemNumber: 58,
          speaker: 'Text 3',
          statement: 'Am 26. Dezember können Besucher im Hallenbad Ost die Sauna nutzen.',
          correctOption: 'F',
          explanation:
            'The swimming hall is open from 10:00 to 16:00 on 26 December, but the sauna explicitly remains closed ("dass unser Saunabereich an diesem Tag ebenfalls geschlossen bleibt").',
        },
      ],
    },

    sa: {
      scenarioTitle: 'E-Mail an Frau Hoffmann (Stipendium für einen Deutschkurs)',
      senderName: 'Frau Hoffmann',
      senderSubject: 'Ihre Anfrage zum Sommerkurs und Stipendium',
      incomingMessage:
        'Sehr geehrte Bewerberin, sehr geehrter Bewerber,\n\nvielen Dank für Ihr Interesse an unserem vierwöchigen Deutsch-Intensivkurs in Deutschland sowie an unserem Teilstipendium.\n\nDamit wir Ihre Bewerbung bearbeiten können, brauchen wir noch einige Informationen von Ihnen. Bitte schreiben Sie uns, warum Sie Deutsch lernen, was Sie von unserem Kurs erwarten und weshalb Sie eine finanzielle Unterstützung benötigen.\n\nIch freue mich auf Ihre Antwort.\n\nMit freundlichen Grüßen\nKatja Hoffmann\nSprachinstitut Brückenbau',
      instruction:
        'Antworten Sie Frau Hoffmann. Schreiben Sie eine höfliche E-Mail und gehen Sie auf alle drei Punkte ein:',
      leitpunkte: [
        'was Sie von dem Sprachkurs in Deutschland erwarten',
        'warum Sie finanzielle Unterstützung brauchen',
        'warum Sie Deutsch lernen',
      ],
      closingNote:
        'Vergessen Sie eine passende Anrede, eine kurze Einleitung und eine passende Grußformel nicht.',
      register: 'semi-formal',
      targetWordsMin: 80,
      targetWordsMax: 120,
      sampleResponse:
        'Sehr geehrte Frau Hoffmann,\n\nvielen Dank für Ihre freundliche E-Mail. Gerne beantworte ich Ihre Fragen zu meiner Bewerbung für den Intensivkurs im August.\n\nIch lerne seit zwei Jahren Deutsch, weil ich ab nächstem Jahr in Deutschland eine Ausbildung in der Informatik machen möchte. Deshalb sind gute Sprachkenntnisse für meine Zukunft sehr wichtig.\n\nVon dem Kurs erwarte ich vor allem viel Sprechpraxis in kleinen Gruppen sowie interessante Informationen über den Alltag und die Arbeitswelt in Deutschland.\n\nLeider kann ich die vollen Kursgebühren momentan nicht allein bezahlen, da ich neben dem Studium nur in Teilzeit arbeite. Eine finanzielle Unterstützung würde mir sehr helfen.\n\nÜber eine positive Rückmeldung würde ich mich sehr freuen.\n\nMit freundlichen Grüßen\nMateo Silva',
    },

    oral: {
      part1Topics: [
        'Name, Herkunft und Wohnort',
        'Studium, Ausbildung oder Beruf',
        'Erfahrungen beim Deutschlernen',
        'Freizeit und Bibliotheken / Lesen',
      ],
      part2Topic: 'Sprachen lernen: Apps oder Sprachschule?',
      part2Prompt:
        'Fassen Sie kurz zusammen, welche Vor- und Nachteile Sprachlern-Apps und der Unterricht in einer Sprachschule haben. Berichten Sie dann von Ihren eigenen Erfahrungen beim Lernen von Fremdsprachen.',
      part3Scenario:
        'Sie und Ihre Lernpartnerin / Ihr Lernpartner möchten für den nächsten Monat eine gemeinsame Prüfungsvorbereitungsgruppe für Deutsch B1 organisieren.',
      part3Points: [
        'Wann und wie oft treffen?',
        'Welcher Ort eignet sich (Bibliothek, Café, online)?',
        'Welche Aufgaben und Themen zusammen üben?',
        'Wer bringt welche Materialien mit?',
      ],
    },
  },
};

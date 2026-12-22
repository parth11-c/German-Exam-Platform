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

export const MIT_ERFOLG_KT2: MitErfolgBlueprint = {
  num: 2,
  variant: 'kurztest',
  key: 'kt2',
  title: 'telc Deutsch B1 · Kurztest 2 (Beruf & Gesundheit)',
  subtitle: 'Kurztest (60% Format) · Arbeitswelt, Fitness & Herr Baumann',
  description:
    'Originaler B1-Kurztest im Format Mit Erfolg: 3 LV1-Texte, 3 LV2-Fragen, 6 LV3-Situationen, 6+6 SB-Lücken, 12 Hörverstehens-Aufgaben mit Audio und E-Mail an Herr Baumann (3 Leitpunkte). 135 Punkte.',
  content: {
    lv1: {
      instruction: ME_LV1_INSTRUCTION_SHORT,
      headlines: [
        { id: 'a', text: 'Kurze Bewegungspausen machen Büroarbeit gesünder' },
        { id: 'b', text: 'Rentner unterstützen Jugendliche beim Lernen' },
        { id: 'c', text: 'Ärzte warnen: Nachtarbeit bald ganz verboten' },
        { id: 'd', text: 'Feste Schlafenszeiten helfen bei Schichtarbeit' },
        { id: 'e', text: 'Immer mehr Senioren machen noch einmal das Abitur' },
        { id: 'f', text: 'Stehpulte ersetzen alle Schreibtische im Büro' },
      ],
      items: [
        {
          itemNumber: 1,
          label: 'Text 1',
          body: 'Wer regelmäßig früh morgens oder spät in der Nacht arbeitet, leidet oft unter Müdigkeit und Konzentrationsproblemen. Eine neue Untersuchung aus Bremen zeigt jedoch, dass Schichtarbeiter ihren Schlaf deutlich verbessern können. Besonders wichtig sind regelmäßige Zeiten für das Zubettgehen, auch am Wochenende, sowie ein völlig abgedunkeltes und kühles Schlafzimmer. Außerdem raten Schlafmediziner, in den letzten drei Stunden vor dem Schlafen keinen Kaffee mehr zu trinken und auf schwere Mahlzeiten zu verzichten. Ein generelles Verbot von Nachtschichten halten die Fachleute für nicht realistisch, da Krankenhäuser, Pflegeheime und viele Betriebe rund um die Uhr Personal brauchen.',
          correctOption: 'd',
          explanation:
            'The text explains that regular bedtimes ("regelmäßige Zeiten für das Zubettgehen"), a dark cool room, and avoiding coffee help shift workers sleep better. It explicitly rejects banning night shifts (so c is wrong).',
        },
        {
          itemNumber: 2,
          label: 'Text 2',
          body: 'In einem neuen Projekt in Mannheim treffen sich erfahrene Ruheständler einmal pro Woche mit Schülerinnen und Schülern aus der achten und neunten Klasse. Die älteren Menschen bringen viel Geduld und Zeit mit, helfen bei den Hausaufgaben und üben gemeinsam für Klassenarbeiten. Auch beim Schreiben von Bewerbungen für einen Ausbildungsplatz stehen sie den Jugendlichen mit praktischen Tipps zur Seite. Die Schule berichtet, dass sich nicht nur die Noten, sondern auch das Selbstvertrauen vieler Kinder spürbar verbessert haben. Für die Freiwilligen selbst ist die Aufgabe eine schöne Gelegenheit, aktiv zu bleiben und neue Kontakte zu knüpfen.',
          correctOption: 'b',
          explanation:
            'Retired volunteers ("erfahrene Ruheständler") meet 8th- and 9th-grade students weekly to help with homework, test prep, and job applications — not to take the Abitur themselves (so e is wrong).',
        },
        {
          itemNumber: 3,
          label: 'Text 3',
          body: 'Viele Angestellte verbringen fast den ganzen Arbeitstag im Sitzen vor dem Computer. Rückenschmerzen und verspannte Schultern gehören deshalb zu den häufigsten Beschwerden im Büroalltag. Arbeitsmediziner empfehlen, nicht erst nach Feierabend Sport zu treiben, sondern schon während der Arbeitszeit kleine Pausen einzulegen. Wer einmal pro Stunde kurz aufsteht, die Schultern kreist oder zum Fenster geht, entlastet die Muskulatur sofort. Auch ein Wechsel zwischen Sitzen und Stehen tut dem Körper gut. Komplette Umbaumaßnahmen sind dafür meist gar nicht nötig – oft reichen schon ein richtig eingestellter Stuhl und ein paar Minuten Bewegung.',
          correctOption: 'a',
          explanation:
            'Doctors recommend short movement breaks once an hour during work to relieve back and shoulder tension. Major office renovations like replacing every desk with a standing desk are not required (so f is wrong).',
        },
      ],
    },
    lv2: {
      instruction: ME_LV2_INSTRUCTION,
      articleTitle: 'Vom Fehlschlag zur Traumausbildung',
      articleSubtitle: 'Wie Jonas nach vielen Absagen doch noch seinen Ausbildungsplatz fand',
      articleSource: 'Ausbildungs-Journal Süd',
      articleParagraphs: [
        'Nach dem Schulabschluss wollte Jonas Weber unbedingt eine Ausbildung zum Mechatroniker beginnen. Sein erster Plan sah einfach aus: Er schrieb abends schnell eine allgemeine Bewerbung am Computer und schickte genau denselben Text an zwanzig verschiedene Betriebe in seiner Region. Doch die erhofften Einladungen blieben aus. Innerhalb von sechs Wochen erhielt er fünfzehn Absagen und von den übrigen fünf Firmen hörte er überhaupt nichts mehr.',
        'Frustriert ging Jonas zur Berufsberatung der Agentur für Arbeit. Dort schaute sich eine Beraterin seine Unterlagen genau an und fand sofort mehrere Probleme. Im Anschreiben hatte er weder erklärt, warum er sich für den jeweiligen Betrieb interessierte, noch seine praktischen Erfahrungen aus einem Schulpraktikum erwähnt. Außerdem enthielt der Lebenslauf zwei Rechtschreibfehler und ein sehr altes Foto aus der Grundschulzeit.',
        'Mit Hilfe der Beraterin änderte Jonas seine Strategie komplett. Er rief zuerst bei drei kleineren Werkstätten in seiner Nähe an und erkundigte sich nach freien Stellen. Danach passte er jede einzelne Bewerbung genau an die Firma an, ließ die Texte von seiner Schwester Korrektur lesen und machte ein aktuelles Bewerbungsfoto. Schon nach zehn Tagen bekam er zwei Einladungen zu Vorstellungsgesprächen.',
        'Beim Gespräch in einer mittelständischen Maschinenbaufirma war Jonas zwar ziemlich nervös, konnte aber mit seiner ehrlichen Begeisterung für Technik punkten. Der Ausbildungsleiter bot ihm ein dreitägiges Probearbeiten an. Dort zeigte Jonas, dass er pünktlich ist, gut im Team arbeitet und auch bei schwierigen Aufgaben nicht sofort aufgibt. Am Ende der Woche unterschrieb er seinen Ausbildungsvertrag.',
        'Heute befindet sich Jonas bereits im zweiten Lehrjahr und ist mit seiner Entscheidung sehr zufrieden. Sein wichtigster Rat an andere Schulabgänger lautet: lieber wenige sorgfältig geschriebene Bewerbungen abschicken als viele Massenmails. Und wenn man einmal nicht weiterkommt, sollte man sich rechtzeitig professionelle Unterstützung holen.',
      ],
      items: [
        {
          itemNumber: 6,
          prompt: 'Warum bekam Jonas anfangs keine Einladung zu einem Vorstellungsgespräch?',
          options: [
            { id: 'a', text: 'Er hatte in der Schule überhaupt keine guten Noten.' },
            { id: 'b', text: 'In seiner Region gab es keine freien Ausbildungsplätze.' },
            { id: 'c', text: 'Er verschickte fehlerhafte und sehr allgemeine Bewerbungen.' },
          ],
          correctOption: 'c',
          explanation:
            'Paragraphs 1–2 show he sent the exact same generic text to twenty companies, left out relevant details, had two spelling mistakes in his CV, and used an old photo from primary school.',
        },
        {
          itemNumber: 7,
          prompt: 'Wie gelang es Jonas schließlich, ein Vorstellungsgespräch zu bekommen?',
          options: [
            { id: 'a', text: 'Er schrieb individuelle Texte und ließ sie vorher prüfen.' },
            { id: 'b', text: 'Seine Schwester stellte ihn in einer großen Firma direkt ein.' },
            { id: 'c', text: 'Die Berufsberatung rief persönlich bei allen Werkstätten an.' },
          ],
          correctOption: 'a',
          explanation:
            'Paragraph 3 says Jonas called three smaller workshops himself, tailored every application to the company, had his sister proofread them, and used a new photo.',
        },
        {
          itemNumber: 8,
          prompt: 'Was überzeugte den Ausbildungsleiter beim Probearbeiten besonders?',
          options: [
            { id: 'a', text: 'Jonas arbeitete allein deutlich schneller als die anderen Azubis.' },
            { id: 'b', text: 'Jonas war zuverlässig, teamfähig und gab nicht schnell auf.' },
            { id: 'c', text: 'Jonas brachte schon ein abgeschlossenes Studium in Technik mit.' },
          ],
          correctOption: 'b',
          explanation:
            'Paragraph 4 says that during the three-day trial work Jonas proved he was punctual ("pünktlich"), a good team player ("gut im Team arbeitet"), and persistent on hard tasks ("nicht sofort aufgibt").',
        },
      ],
    },
    lv3: {
      instruction: ME_LV3_INSTRUCTION_SHORT,
      ads: [
        {
          id: 'a',
          title: 'Rückenfit nach Feierabend',
          body: 'Abendkurs (Di & Do, 18:30–19:30 Uhr) speziell für Berufstätige, die viel sitzen. Sanfte Übungen für Rücken, Nacken und Schultern. Kein Abo nötig, 10er-Karte für 85 €.',
          contact: 'Studio Vitalis, Bergstraße 14',
        },
        {
          id: 'b',
          title: 'Fahrradwerkstatt & E-Bike-Service',
          body: 'Reparatur innerhalb von 24 Stunden, kostenlose Sicherheitsprüfung für Bremsen und Licht. Neu: Gebrauchte Cityräder mit 1 Jahr Garantie. Mo–Fr 9–18 Uhr, Sa 9–13 Uhr.',
          contact: 'Radl-Treff Lindau',
        },
        {
          id: 'c',
          title: 'Bewerbungstraining am Wochenende',
          body: 'Intensiv-Workshop für junge Erwachsene und Berufseinsteiger. Wir prüfen Ihren Lebenslauf, schreiben gemeinsam das Anschreiben und üben echte Vorstellungsgespräche vor der Kamera. Samstag 10–16 Uhr, max. 8 Teilnehmer.',
          contact: 'Karriere-Werkstatt Süd',
        },
        {
          id: 'd',
          title: 'Schichtfrei genießen: Yoga für Frühaufsteher',
          body: 'Jeden Montag, Mittwoch und Freitag von 6:30 bis 7:30 Uhr entspanntes Morgen-Yoga im hellen Gartenstudio. Für Anfänger und Fortgeschrittene. Probestunde gratis!',
          contact: 'Zentrum Ruhepunkt',
        },
        {
          id: 'e',
          title: 'Computerhilfe bei Ihnen zu Hause',
          body: 'Wir lösen WLAN-Probleme, richten Drucker ein, sichern Ihre Urlaubsfotos und erklären Smartphone-Funktionen geduldig und ohne Fachchinesisch. Faire Abrechnung im 30-Minuten-Takt.',
          contact: 'Tel. 0152 / 847 22 10',
        },
        {
          id: 'f',
          title: 'Englisch für den Beruf (Abendkurs B1/B2)',
          body: 'Telefonieren, E-Mails formulieren und souverän an Meetings teilnehmen. Kleine Gruppen mit Muttersprachlern. Start: 12. Oktober, immer dienstags 19:00–20:30 Uhr.',
          contact: 'Sprachschule Kontor',
        },
        {
          id: 'g',
          title: 'Gesund kochen in der Mittagspause',
          body: 'Schnelle, günstige Rezepte für das Büro – auch vegetarisch und vegan. Im Online-Kurs bekommen Sie jede Woche 5 Ideen zum Vorbereiten („Meal Prep“) sowie Einkaufslisten zum Ausdrucken. Nur 19 € im Monat.',
          contact: 'www.buerokueche-fit.de',
        },
        {
          id: 'h',
          title: 'Praxis für Physiotherapie am Bahnhof',
          body: 'Krankengymnastik, Massagen nach Sportverletzungen und manuelle Therapie. Termine auch früh ab 7 Uhr oder bis 19 Uhr. Alle Kassen und Privatpatienten. Rezept erforderlich.',
          contact: 'Tel. 089 / 44 12 90',
        },
      ],
      items: [
        {
          itemNumber: 11,
          text: 'Ihr Kollege hat sich beim Fußballspielen am Knie verletzt. Er hat ein Rezept vom Arzt und sucht eine Behandlung, die er nach der Arbeit wahrnehmen kann.',
          correctOption: 'h',
          explanation:
            'Ad h offers physiotherapy and massages for sports injuries, requires a doctor’s prescription ("Rezept erforderlich"), and has appointments until 19:00 after work.',
        },
        {
          itemNumber: 12,
          text: 'Eine Freundin arbeitet den ganzen Tag im Büro am Laptop und hat ständig Nackenschmerzen. Sie möchte nach der Arbeit trainieren, aber keinen langen Vertrag unterschreiben.',
          correctOption: 'a',
          explanation:
            'Ad a targets office workers who sit all day, helps with back, neck, and shoulder pain in the evening (18:30–19:30), and requires no subscription ("Kein Abo nötig", 10-session card).',
        },
        {
          itemNumber: 13,
          text: 'Sie möchten ein altes Rennrad für sich günstig verkaufen und suchen dafür einen Fahrradladen, der gebrauchte Räder ankauft.',
          correctOption: 'x',
          explanation:
            'No ad matches. Ad b repairs bicycles and sells used city bikes ("Gebrauchte Cityräder"), but it does not say it buys used racing bikes from customers.',
        },
        {
          itemNumber: 14,
          text: 'Ihre Nichte ist bald mit der Schule fertig und möchte sich für ein Praktikum bewerben. Vor dem Gespräch hat sie große Angst und will üben.',
          correctOption: 'c',
          explanation:
            'Ad c is a weekend application workshop for young adults that reviews CVs, drafts cover letters, and practices real job interviews on camera.',
        },
        {
          itemNumber: 15,
          text: 'Ein Freund isst im Büro oft nur teures Fast Food zu Mittag, weil ihm abends die Zeit fehlt. Er sucht einfache Rezepte, die er selbst vorbereiten kann.',
          correctOption: 'g',
          explanation:
            'Ad g provides fast, affordable online office recipes each week with "Meal Prep" ideas and printable shopping lists.',
        },
        {
          itemNumber: 16,
          text: 'Ihr Vater hat vor Kurzem einen neuen Drucker und ein Smartphone gekauft, weiß aber nicht, wie er beide Geräte richtig einrichtet. Jemand soll zu ihm kommen.',
          correctOption: 'e',
          explanation:
            'Ad e offers in-home tech support ("bei Ihnen zu Hause"), sets up printers, and explains smartphone features patiently without jargon.',
        },
      ],
    },
    sb1: {
      instruction: ME_SB1_INSTRUCTION_SHORT,
      textTitle: 'E-Mail an Katja',
      paragraphs: [
        'Liebe Katja,',
        'wie geht es dir? Ich wollte dir kurz schreiben, [[21]] ich gestern endlich einen tollen Kurs in der Nähe meiner Wohnung gefunden habe. Ab nächster Woche gehe ich jeden Dienstag- und Donnerstagabend zum Schwimm- und Fitnesstraining im neuen Stadtbad.',
        'Eigentlich hatte ich Angst, dass ich nach einem langen Arbeitstag zu müde [[22]], aber die Trainerin hat mir sehr Mut gemacht. In unserer Gruppe trainieren nur zehn Personen, und die meisten sind ungefähr in unserem Alter. Zuerst machen wir zwanzig Minuten leichte Übungen [[23]] Wasser, und danach schwimmen wir verschiedene Bahnen.',
        'Ich hoffe, dass ich dadurch bald wieder fitter werde und weniger Rückenschmerzen habe. Ich habe von [[24]] Kollegin den Tipp bekommen, immer gleich die Sporttasche mit zur Arbeit zu nehmen, damit ich abends nicht erst nach Hause fahren muss. Das ist wirklich eine gute Idee!',
        'Hast du vielleicht Lust, [[25]] Kurs zusammen mit mir zu besuchen? Am ersten Abend darf man kostenlos mitmachen. Sag mir bitte bis Freitag Bescheid, [[26]] ich dich dann direkt anmelden kann.',
        'Viele Grüße\nHannah',
      ],
      items: [
        {
          itemNumber: 21,
          options: [
            { id: 'a', text: 'weil' },
            { id: 'b', text: 'denn' },
            { id: 'c', text: 'trotzdem' },
          ],
          correctOption: 'a',
          explanation:
            'The conjugated verb "habe" is at the end of the clause, so you need a subordinating conjunction: "weil" (because). "denn" keeps the verb in position 2.',
        },
        {
          itemNumber: 22,
          options: [
            { id: 'a', text: 'habe' },
            { id: 'b', text: 'bin' },
            { id: 'c', text: 'sein' },
          ],
          correctOption: 'b',
          explanation:
            'A "dass"-clause needs a conjugated verb at the end. With the adjective "müde", the correct verb for "ich" is "bin".',
        },
        {
          itemNumber: 23,
          options: [
            { id: 'a', text: 'am' },
            { id: 'b', text: 'ins' },
            { id: 'c', text: 'im' },
          ],
          correctOption: 'c',
          explanation:
            'This describes a static location inside the water (dative: "in dem" → "im Wasser"), not a movement into the water ("ins") or beside it ("am").',
        },
        {
          itemNumber: 24,
          options: [
            { id: 'a', text: 'meine' },
            { id: 'b', text: 'meiner' },
            { id: 'c', text: 'meinen' },
          ],
          correctOption: 'b',
          explanation:
            'The preposition "von" always takes the dative case. Feminine "die Kollegin" becomes "meiner Kollegin" in dative.',
        },
        {
          itemNumber: 25,
          options: [
            { id: 'a', text: 'diesen' },
            { id: 'b', text: 'dieser' },
            { id: 'c', text: 'diesem' },
          ],
          correctOption: 'a',
          explanation:
            '"besuchen" takes a direct object in the accusative case. Masculine "der Kurs" becomes "diesen Kurs".',
        },
        {
          itemNumber: 26,
          options: [
            { id: 'a', text: 'ob' },
            { id: 'b', text: 'obwohl' },
            { id: 'c', text: 'damit' },
          ],
          correctOption: 'c',
          explanation:
            '"damit" expresses purpose ("so that I can register you directly"). Neither "ob" (whether) nor "obwohl" (although) fits the meaning.',
        },
      ],
    },
    sb2: {
      instruction: ME_SB2_INSTRUCTION_SHORT,
      textTitle: 'Antwort von Katja: Handwerkermarkt am Wochenende',
      paragraphs: [
        'Liebe Hannah,',
        'vielen Dank für deine Nachricht! Dein neuer Kurs klingt wirklich super. Bevor wir uns [[31]] Dienstag im Schwimmbad treffen, wollte ich dir noch von unserem Ausflug am vergangenen Sonntag erzählen.',
        'Mein Bruder und ich sind morgens nach Rothenburg gefahren, [[32]] jedes Jahr ein großer Handwerkermarkt stattfindet. Auf dem Marktplatz gab es viele kleine Stände mit Keramik, Holzspielzeug, selbstgemachter Seife und warmen Wollsocken. Schon früh waren sehr viele Besucher unterwegs, [[33]] das Wetter am Anfang ziemlich kühl war.',
        'Besonders gut hat mir ein Stand mit handgefertigten Taschen gefallen. Dort konnte man dem Verkäufer direkt bei der Arbeit zusehen. Ich habe mir eine dunkelblaue Tasche gekauft, [[34]] ich schon lange eine stabile Tasche für das Büro gesucht habe. Danach haben wir in einem kleinen Café frisch gebackenen Apfelkuchen gegessen und Kaffee getrunken.',
        'Wenn du möchtest, können wir [[35]] Jahr zusammen dorthin fahren. Es lohnt sich wirklich! Und am Freitag schicke ich dir noch eine kurze Nachricht [[36]] dem Schwimmkurs.',
        'Bis ganz bald und liebe Grüße\nKatja',
      ],
      wordBank: [
        { id: 'a', word: 'am' },
        { id: 'b', word: 'an' },
        { id: 'c', word: 'dass' },
        { id: 'd', word: 'denn' },
        { id: 'e', word: 'nächsten' },
        { id: 'f', word: 'nächstes' },
        { id: 'g', word: 'obwohl' },
        { id: 'h', word: 'vor' },
        { id: 'i', word: 'weil' },
        { id: 'j', word: 'wo' },
      ],
      items: [
        {
          itemNumber: 31,
          correctOption: 'a',
          explanation:
            'Days of the week always use the preposition "am" ("am Dienstag").',
        },
        {
          itemNumber: 32,
          correctOption: 'j',
          explanation:
            'Refers back to the place Rothenburg: "wo jedes Jahr ein großer Handwerkermarkt stattfindet" (where a large craft market takes place every year).',
        },
        {
          itemNumber: 33,
          correctOption: 'g',
          explanation:
            'Shows contrast with the verb "war" at the end: "obwohl das Wetter ... kühl war" (although the weather was rather cool).',
        },
        {
          itemNumber: 34,
          correctOption: 'i',
          explanation:
            'Gives the reason for buying the bag, with the conjugated verb "habe" at the end: "weil ich schon lange ... gesucht habe". ("denn" would require verb position 2.)',
        },
        {
          itemNumber: 35,
          correctOption: 'f',
          explanation:
            '"das Jahr" is neuter, so the time expression is "nächstes Jahr" (not masculine "nächsten").',
        },
        {
          itemNumber: 36,
          correctOption: 'h',
          explanation:
            'Katja says she will send a quick message on Friday *before* Tuesday’s swimming course: "vor dem Schwimmkurs" (dative).',
        },
      ],
    },
    hv1: {
      instruction: ME_HV1_INSTRUCTION_SHORT,
      maxPlaysStrict: 1,
      audioUrl: '/audio/me-kt2-hv1.m4a',
      transcript: `Moderator: Willkommen zu unserer heutigen Hörerumfrage! Unser Thema lautet: Arbeiten im Homeoffice oder lieber direkt im Büro? Wir haben auf der Straße mit drei Berufstätigen gesprochen.

Sprecher 1 (Aufgabe 41): Also, ich arbeite seit zwei Jahren dreimal pro Woche von zu Hause aus und möchte das nicht mehr missen. Früher musste ich jeden Morgen fast eine Stunde mit der S-Bahn fahren. Jetzt spare ich diese Zeit komplett und kann morgens sogar in Ruhe mit meinen Kindern frühstücken. Natürlich ist der Kontakt zu den Kollegen manchmal etwas schwieriger, aber dafür treffe ich mich ja zweimal in der Woche im Büro mit meinem Team.

Sprecherin 2 (Aufgabe 42): Ganz ehrlich, für mich ist das Homeoffice nichts. Ich habe zu Hause einfach kein eigenes Arbeitszimmer und sitze dann den ganzen Tag am Küchentisch. Außerdem lenkt mich dort alles Mögliche ab – die Waschmaschine, die Post oder der Nachbar, der kurz klingelt. Im Büro kann ich mich viel besser konzentrieren, und wenn ich abends die Tür schließe, habe ich wirklich Feierabend.

Sprecherin 3 (Aufgabe 43): Ich finde, beide Seiten haben Vorteile. Für schwierige Texte oder Rechnungen bleibe ich gern daheim, weil ich dort meine Ruhe habe. Aber sobald wir ein neues Projekt planen, ist es mir wichtig, dass alle im selben Raum sitzen. Da entstehen einfach bessere Ideen als in einem Videoanruf. Ein reines Homeoffice ohne feste Bürotage würde ich also nicht annehmen.`,
      items: [
        {
          itemNumber: 41,
          speaker: 'Sprecher 1',
          statement: 'Der Sprecher findet, dass man im Homeoffice mehr Zeit für die Familie hat.',
          correctOption: 'R',
          explanation:
            'He saves nearly an hour of commuting each morning and says he can now calmly have breakfast with his children.',
        },
        {
          itemNumber: 42,
          speaker: 'Sprecherin 2',
          statement: 'Die Sprecherin arbeitet lieber zu Hause, weil sie dort ein ruhiges Büro hat.',
          correctOption: 'F',
          explanation:
            'She says the opposite: she has no separate study at home, works at the kitchen table, gets distracted, and concentrates much better in the office.',
        },
        {
          itemNumber: 43,
          speaker: 'Sprecherin 3',
          statement: 'Die Sprecherin möchte am liebsten gar nicht mehr ins Büro fahren.',
          correctOption: 'F',
          explanation:
            'She likes a mix — working from home for quiet tasks, but meeting in the office to plan new projects — and says she would not accept 100% remote work without fixed office days.',
        },
      ],
    },
    hv2: {
      instruction: ME_HV2_INSTRUCTION,
      maxPlaysStrict: 2,
      audioUrl: '/audio/me-kt2-hv2.m4a',
      transcript: `Miriam: Hallo Stefan! Schön, dass du Zeit für einen Kaffee hast. Ich habe gehört, du machst seit letztem Herbst eine Weiterbildung neben dem Beruf. Wie läuft es denn bisher?

Stefan: Hallo Miriam! Ja, das stimmt. Seit Oktober besuche ich dreimal pro Woche eine Abendschule für Projektmanagement. Ehrlich gesagt ist das manchmal ganz schön anstrengend, aber es macht mir auch richtig Spaß.

Miriam: Wahnsinn, dreimal pro Woche! Arbeitest du denn weiterhin Vollzeit in deiner Firma?

Stefan: Nein, das hätte ich nicht geschafft. Ich habe meine Arbeitszeit auf vier Tage pro Woche reduziert. Am Montag bis Donnerstag bin ich ganz normal im Büro, und der Freitag ist jetzt mein Lerntag. Mein Chef hat das zum Glück sofort unterstützt.

Miriam: Das klingt fair. Und musst du den Kurs selbst bezahlen? So eine Weiterbildung ist doch sicher ziemlich teuer.

Stefan: Nicht ganz. Die Kursgebühren teilen wir uns: Meine Firma übernimmt die Hälfte, weil sie das Thema für unsere Abteilung braucht, und den Rest bezahle ich selbst. Die Bücher und Prüfungsgebühren kommen allerdings noch dazu.

Miriam: Wann findest du denn überhaupt Zeit für die Hausaufgaben und für die Prüfungsvorbereitung?

Stefan: Das klappt meistens am Freitagvormittag in der Stadtbibliothek. Zu Hause lenkt mich mein Handy zu sehr ab. Am Wochenende versuche ich eigentlich frei zu haben, damit ich meine Freunde sehe und ein bisschen Sport mache.

Miriam: Und hast du das Gefühl, dass sich der ganze Aufwand wirklich lohnt?

Stefan: Auf jeden Fall! Ich lerne nicht nur für die Theorie, sondern kann viele Beispiele direkt bei der Arbeit ausprobieren. Außerdem hat meine Abteilungsleiterin schon angedeutet, dass ich nach dem Abschluss im Sommer ein eigenes kleines Team übernehmen könnte.

Miriam: Oh, das ist ja eine großartige Nachricht! Dann drücke ich dir fest die Daumen für deine Abschlussprüfung.

Stefan: Danke dir, Miriam! Wenn du willst, gebe ich dir gern das Programm der Schule mit – vielleicht ist ja auch etwas für dich dabei.`,
      items: [
        {
          itemNumber: 46,
          statement: 'Stefan besucht seit Oktober einen Kurs für Projektmanagement.',
          correctOption: 'R',
          explanation:
            'Stefan says: "Seit Oktober besuche ich dreimal pro Woche eine Abendschule für Projektmanagement."',
        },
        {
          itemNumber: 47,
          statement: 'Stefan arbeitet während der Weiterbildung weiterhin fünf Tage pro Woche im Büro.',
          correctOption: 'F',
          explanation:
            'He reduced his hours to four days per week (Monday to Thursday) and uses Friday as his study day.',
        },
        {
          itemNumber: 48,
          statement: 'Stefans Arbeitgeber bezahlt die gesamten Kosten für den Kurs und die Bücher.',
          correctOption: 'F',
          explanation:
            'His company pays only half of the course fees. Stefan pays the other half plus the books and exam fees.',
        },
        {
          itemNumber: 49,
          statement: 'Stefan lernt freitags am liebsten in der Stadtbibliothek.',
          correctOption: 'R',
          explanation:
            'He says homework and exam prep work best on Friday mornings in the city library because his phone distracts him at home.',
        },
        {
          itemNumber: 50,
          statement: 'Stefan hat an den Wochenenden überhaupt keine Zeit für Hobbys oder Freunde.',
          correctOption: 'F',
          explanation:
            'He specifically says he tries to keep weekends free to see his friends and do some sports.',
        },
        {
          itemNumber: 51,
          statement: 'Nach der Weiterbildung hat Stefan gute Chancen auf mehr Verantwortung im Beruf.',
          correctOption: 'R',
          explanation:
            'His department head has already hinted that he could take over his own small team after graduating in summer.',
        },
      ],
    },
    hv3: {
      instruction: ME_HV3_INSTRUCTION_SHORT,
      maxPlaysStrict: 2,
      audioUrl: '/audio/me-kt2-hv3.m4a',
      transcript: `Text 1 (Aufgabe 56): Guten Tag, hier spricht Frau Lindner von der Zahnarztpraxis Dr. Keller. Sie hatten für morgen, Mittwoch, um neun Uhr dreißig einen Kontrolltermin vereinbart. Leider ist Doktor Keller heute erkrankt, deshalb müssen wir diesen Termin absagen. Wir haben für Sie einen neuen Termin am nächsten Dienstag um vierzehn Uhr fünfzehn reserviert. Falls Ihnen diese Zeit nicht passt, rufen Sie uns bitte bis Donnerstagvormittag unter der Nummer null vier null, fünf eins acht zwei drei zurück. Vielen Dank für Ihr Verständnis!

Text 2 (Aufgabe 57): Und hier noch die Gewinnzahlen aus unserem heutigen Radio-Frühstücksquiz auf Radio Welle Süd! Zu gewinnen gibt es zwei Eintrittskarten für das Sommerkonzert in Stuttgart. Unsere heutige Gewinnerzahl für die erste Runde ist die siebenhundertachtundvierzig. Für alle, die mitspielen möchten: Schicken Sie einfach das Lösungswort per SMS an die acht zwei zwei null null, oder rufen Sie uns in den nächsten zehn Minuten im Studio an. Die Gewinner werden noch vor neun Uhr live angerufen.

Text 3 (Aufgabe 58): Liebe Fahrgäste auf dem Bodensee, bitte beachten Sie folgende Änderung im Fahrplan der Autofähre zwischen Konstanz und Meersburg: Wegen Wartungsarbeiten am Anleger in Meersburg fährt heute Abend das letzte Schiff aus Konstanz bereits um zweiundzwanzig Uhr fünfzehn ab und nicht wie gewohnt um dreiundzwanzig Uhr. Ab morgen früh um sechs Uhr verkehren alle Fähren wieder nach dem normalen Plan. Reisende nach Meersburg können ab dreiundzwanzig Uhr den Ersatzbus nehmen.`,
      items: [
        {
          itemNumber: 56,
          speaker: 'Text 1',
          statement: 'Der Kontrolltermin wurde auf nächsten Dienstagvormittag verschoben.',
          correctOption: 'F',
          explanation:
            'The new appointment is next Tuesday at 14:15 ("vierzehn Uhr fünfzehn"), which is in the afternoon, not the morning.',
        },
        {
          itemNumber: 57,
          speaker: 'Text 2',
          statement: 'Die heutige Gewinnerzahl für die erste Runde lautet 748.',
          correctOption: 'R',
          explanation:
            'The host announces the winning number for the first round as "siebenhundertachtundvierzig" (748).',
        },
        {
          itemNumber: 58,
          speaker: 'Text 3',
          statement: 'Die letzte Autofähre aus Konstanz fährt heute Abend früher als normal.',
          correctOption: 'R',
          explanation:
            'Because of maintenance work in Meersburg, the last ferry from Konstanz leaves at 22:15 instead of the usual 23:00.',
        },
      ],
    },
    sa: {
      scenarioTitle: 'E-Mail an Herrn Baumann (Sportverletzung & Dienstreise)',
      senderName: 'Herr Baumann',
      senderSubject: 'Gute Besserung und Dienstreise nach Nürnberg',
      incomingMessage:
        'Liebe Kollegin / lieber Kollege,\n\nich habe heute Morgen von Frau Weber gehört, dass Sie wegen einer Sportverletzung nicht ins Büro kommen konnten. Das tut mir sehr leid! Wie geht es Ihnen denn jetzt?\n\nAußerdem sollten wir kurz besprechen, was mit der geplanten Dienstreise nach Nürnberg nächste Woche passiert. Falls Sie noch nicht reisen können, müssen wir eine Lösung finden. Wenn Sie möchten, können Sie mir auch kurz schreiben, wie der Unfall passiert ist.\n\nViele Grüße\nThomas Baumann',
      instruction:
        'Schreiben Sie eine E-Mail an Herrn Baumann. Vergessen Sie nicht die Anrede, den Gruß und alle drei Leitpunkte. Schreiben Sie etwa 80–120 Wörter.',
      leitpunkte: [
        'wie es Ihnen jetzt geht',
        'was mit der geplanten Dienstreise passiert',
        'wie die Sportverletzung passiert ist',
      ],
      closingNote:
        'Achten Sie auf eine höfliche, halbformelle Anrede („Lieber Herr Baumann,“) und einen passenden Schlussgruß („Viele Grüße“ / „Mit freundlichen Grüßen“).',
      register: 'semi-formal',
      targetWordsMin: 80,
      targetWordsMax: 120,
      sampleResponse:
        'Lieber Herr Baumann,\n\nvielen Dank für Ihre freundliche Nachricht und die guten Wünsche! Mir geht es heute schon etwas besser, aber ich habe noch leichte Schmerzen im rechten Knöchel und muss das Bein noch einige Tage ruhig halten.\n\nDie Verletzung ist am Sonntag beim Joggen im Park passiert. Ich bin auf einem nassen Weg ausgerutscht und leider umgeknickt. Zum Glück ist nichts gebrochen, aber der Arzt hat mir eine Woche Ruhe empfohlen.\n\nZur geplanten Dienstreise nach Nürnberg nächste Woche: Ich kann voraussichtlich noch nicht selbst fahren. Deshalb würde ich vorschlagen, dass Frau Weber den Termin übernimmt oder ich per Videoanruf teilnehme.\n\nViele Grüße\nDaniela Krug',
    },
    oral: {
      part1Topics: [
        'Name, Herkunft und Wohnort',
        'Beruf, Ausbildung oder Studium',
        'Arbeitsalltag und Arbeitsweg',
        'Gesundheit, Ernährung und Sport',
        'Sprachen lernen',
        'Freizeit und Wochenende',
      ],
      part2Topic: 'Gesund bleiben im Berufsalltag',
      part2Prompt:
        'Sprechen Sie über eine Situation aus Ihrem Alltag oder Berufsleben: Wie achten Sie bei der Arbeit auf Ihre Gesundheit (z. B. Pausen, Bewegung, Ernährung oder Schlaf)? Was finden Sie dabei schwierig? Tauschen Sie sich danach mit Ihrem Gesprächspartner aus.',
      part3Scenario:
        'Ein Kollege aus Ihrer Abteilung hatte einen kleinen Sportunfall und bleibt für einige Tage zu Hause. Sie möchten ihn gemeinsam besuchen und ein kleines Geschenk mitbringen. Planen Sie zusammen den Besuch.',
      part3Points: [
        'Wann und wie hinfahren?',
        'Was mitbringen (z. B. Obst, Buch oder Karte)?',
        'Wer informiert die anderen Kollegen?',
        'Wie lange dort bleiben?',
      ],
    },
  },
};

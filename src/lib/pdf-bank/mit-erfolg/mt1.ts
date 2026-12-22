import {
  ME_HV1_INSTRUCTION_FULL,
  ME_HV2_INSTRUCTION,
  ME_HV3_INSTRUCTION_FULL,
  ME_LV1_INSTRUCTION_FULL,
  ME_LV2_INSTRUCTION,
  ME_LV3_INSTRUCTION_FULL,
  ME_SB1_INSTRUCTION_FULL,
  ME_SB2_INSTRUCTION_FULL,
  type MitErfolgBlueprint,
} from './types';

export const MIT_ERFOLG_MT1: MitErfolgBlueprint = {
  num: 1,
  variant: 'modelltest',
  key: 'mt1',
  title: 'telc Deutsch B1 · Modelltest 1 (Umwelt & Freizeit)',
  subtitle: 'Kompletter Modelltest · Vereine, Frisbee & Brief an Lena',
  description:
    'Vollständiger originaler B1-Modelltest im Format Mit Erfolg: Lesen (1–20), Sprachbausteine (21–40), Hörverstehen mit Audio (41–60) und Brief an Lena (4 Leitpunkte). 225 Punkte.',
  content: {
    lv1: {
      instruction: ME_LV1_INSTRUCTION_FULL,
      headlines: [
        { id: 'a', text: 'Konzerte und Ausstellungen können das Wohlbefinden stärken' },
        { id: 'b', text: 'Elterninitiative rettet städtisches Hallenbad vor der Schließung' },
        { id: 'c', text: 'Studie: Neue Zugstrecken verbinden alle Hauptstädte Europas' },
        { id: 'd', text: 'Städte-Ranking: Hohe Lebensqualität vor allem in Mittel- und Nordeuropa' },
        { id: 'e', text: 'Kulturbesuche ersetzen in Skandinavien den Arzttermin' },
        { id: 'f', text: 'Digitaler Atlas zeigt globale Entwicklungen interaktiv auf dem Bildschirm' },
        { id: 'g', text: 'Stadt baut ein komplett neues Erlebnisbad für Familien' },
        { id: 'h', text: 'Gedruckte Weltatlanten werden an Schulen ab sofort verboten' },
        { id: 'i', text: 'Bahnreisen in Europa gelten laut neuer Untersuchung als am sichersten' },
        { id: 'j', text: 'München erreicht im europäischen Städte-Vergleich den ersten Platz' },
      ],
      items: [
        {
          itemNumber: 1,
          label: 'Text 1',
          body: 'Lüneburg. Lange sah es so aus, als müsste das kleine Hallenbad im Stadtteil Kaltenmoor aus Kostengründen endgültig schließen. Für viele Grundschulen und Familien wäre das ein großer Verlust gewesen. Doch eine Gruppe engagierter Eltern gründete vor einem Jahr einen Förderverein und startete eine Spendenkampagne. Rund 180 Bürgerinnen, Bürger und lokale Geschäfte unterstützten die Aktion mit Geld und freiwilliger Arbeit. Am Wochenende wurden die Umkleideräume frisch gestrichen und kleine Schäden behoben. Die Stadt hat nun beschlossen, den Betrieb für mindestens zehn weitere Jahre zu sichern. Ab Oktober können Kinder dort wieder schwimmen lernen.',
          correctOption: 'b',
          explanation:
            'Parents formed a support association ("Förderverein"), raised donations, and renovated the existing indoor pool with volunteers to prevent its closure — they did not build a brand-new water park (distractor g).',
        },
        {
          itemNumber: 2,
          label: 'Text 2',
          body: 'Basel. Wie sicher reist man eigentlich innerhalb Europas? Ein unabhängiges Verkehrsinstitut hat die Unfalldaten der letzten zehn Jahre für Strecken bis zu tausend Kilometer verglichen. Untersucht wurden Pkw-Fahrten, Linienflüge und Fernzüge. Das Ergebnis überrascht viele Menschen, die beim Fliegen oft ein mulmiges Gefühl haben: Sowohl das Flugzeug als auch die Eisenbahn gehören zu den sichersten Verkehrsmitteln überhaupt. Betrachtet man jedoch das Risiko pro gefahrenem Personenkilometer auf Mittelstrecken, schneidet die Bahn noch etwas besser ab als der Flugverkehr und deutlich besser als das Auto. Experten betonen aber, dass moderne Sicherheitskontrollen in allen Bereichen wirken.',
          correctOption: 'i',
          explanation:
            'The Basel institute compares cars, flights, and trains on European routes up to 1,000 km and concludes rail travel has the lowest risk per passenger-kilometer ("schneidet die Bahn noch etwas besser ab"). It is not about new rail lines linking all capitals (distractor c).',
        },
        {
          itemNumber: 3,
          label: 'Text 3',
          body: 'Wien. In einer aktuellen Umfrage bewerteten rund 18.000 Einwohnerinnen und Einwohner in dreißig europäischen Großstädten ihren Alltag. Entscheidende Kriterien waren ein zuverlässiger Nahverkehr, saubere Parks, gute Luftqualität und erreichbare Kulturangebote. Ganz oben auf der Liste stehen vor allem Städte in Österreich, der Schweiz, Dänemark und Deutschland. Wien sicherte sich den ersten Platz, knapp gefolgt von Kopenhagen und Zürich. Unter den deutschen Teilnehmern schnitt München auf Rang sechs am besten ab, während Hamburg und Freiburg ebenfalls in den Top zehn landeten. Viele Befragte lobten vor allem gut ausgebaute Radwege und sichere Fußgängerzonen.',
          correctOption: 'd',
          explanation:
            'Cities in Austria, Switzerland, Denmark, and Germany lead the ranking (Vienna #1, Copenhagen #2, Zurich #3, Munich #6). Distractor j is wrong because Munich placed sixth, not first.',
        },
        {
          itemNumber: 4,
          label: 'Text 4',
          body: 'Uppsala. Macht ein regelmäßiger Abend im Theater oder im Museum tatsächlich gesünder? Forschende aus Schweden und Norwegen haben über acht Jahre hinweg Daten von mehr als zwölftausend Erwachsenen ausgewertet. Personen, die mindestens zweimal im Monat ein Konzert, eine Ausstellung oder eine Lesung besuchten, berichteten deutlich häufiger über guten Schlaf und weniger Alltagsstress. Auch die allgemeine Lebenszufriedenheit lag in dieser Gruppe höher. Die Studienleiter weisen allerdings ausdrücklich darauf hin, dass kulturelle Aktivitäten keine medizinische Behandlung ersetzen können. Bei ernsthaften Beschwerden bleibe der Besuch in einer Arztpraxis unverzichtbar.',
          correctOption: 'a',
          explanation:
            'The Scandinavian study found regular concert, museum, and reading visits correlate with better sleep, less stress, and higher life satisfaction. Distractor e is far too extreme because the researchers stress culture cannot replace medical care.',
        },
        {
          itemNumber: 5,
          label: 'Text 5',
          body: 'Leipzig. Ein Kartografie-Institut hat einen neuen kostenlosen Weltatlas fürs Internet vorgestellt. Anders als klassische Kartenwerke lässt sich die Anwendung direkt im Browser bedienen und ständig aktualisieren. Nutzerinnen und Nutzer können historische Grenzen neben aktuellen Satellitenbildern einblenden oder Daten zu Klima, Wasserverbrauch und Bevölkerungsdichte per Klick vergleichen. Besonders Lehrkräfte loben die Möglichkeit, eigene Unterrichtsbeispiele einfach abzuspeichern und auf dem Whiteboard zu zeigen. Gedruckte Atlanten verschwinden deshalb aber nicht aus den Klassenzimmern: Viele Schulen nutzen beide Formen parallel, um Schülerinnen und Schülern unterschiedliche Arten des Lernens anzubieten.',
          correctOption: 'f',
          explanation:
            'The free online atlas lets users interactively view and compare historical borders, satellite imagery, climate data, and population density in the browser. Distractor h is wrong because printed atlases are still used alongside the digital version.',
        },
      ],
    },
    lv2: {
      instruction: ME_LV2_INSTRUCTION,
      articleTitle: 'Mehr als ein Spiel im Park: Ultimate Frisbee und der „Spirit of the Game“',
      articleSubtitle: 'Wie eine Wurfsportart ohne Schiedsrichter weltweit Fans begeistert',
      articleSource: 'Freizeit & Sport Magazin',
      articleParagraphs: [
        'Wer an einem sonnigen Nachmittag über eine Stadtwiese geht, sieht oft Menschen, die sich eine bunte Plastikscheibe zuwerfen. Was viele für ein harmloses Strandspiel halten, ist längst ein schneller und anspruchsvoller Mannschaftssport. Ultimate Frisbee entstand Ende der 1960er-Jahre an einer Schule in New Jersey in den USA. Eine Gruppe von Schülern warf zunächst aus Spaß nach dem Unterricht eine Scheibe auf dem Schulparkplatz hin und her und entwickelte daraus nach und nach feste Regeln, die Elemente aus Fußball, Basketball und American Football verbanden. In den folgenden Jahrzehnten verbreitete sich die Sportart über Universitäten auch in Europa und zählt heute weltweit Millionen Spielerinnen und Spieler.',
        'Gespielt wird im Freien meist mit zwei Teams zu je sieben Personen auf einem rund hundert Meter langen Rasenfeld. An beiden Enden gibt es eine Endzone. Ein Punkt entsteht immer dann, wenn eine Person die Scheibe innerhalb der gegnerischen Endzone sicher fängt. Wichtig ist dabei eine besondere Regel: Wer die Scheibe in der Hand hält, darf nicht damit weiterlaufen. Ein Fuß muss fest am Boden bleiben, und innerhalb von zehn Sekunden muss die Scheibe zu einem Mitspieler oder einer Mitspielerin geworfen werden. Körperkontakt ist streng verboten, weshalb auch Menschen unterschiedlichen Alters und verschiedener Fitness gut zusammenspielen können.',
        'Das Ungewöhnlichste an Ultimate Frisbee fällt Zuschauern meist erst auf den zweiten Blick auf: Auf dem gesamten Spielfeld gibt es keinen Schiedsrichter – nicht einmal bei Weltmeisterschaften. Wenn jemand glaubt, dass ein Regelverstoß passiert ist, ruft die Person laut „Foul“ und das Spiel wird sofort unterbrochen. Danach besprechen die beiden beteiligten Spieler ruhig und sachlich, was genau geschehen ist, und suchen gemeinsam nach einer fairen Lösung. Können sie sich einmal nicht einigen, geht die Scheibe zurück an den letzten Werfer und das Match wird fortgesetzt.',
        'Grundlage dieses Systems ist der sogenannte „Spirit of the Game“. Damit ist gemeint, dass gegenseitiger Respekt, Ehrlichkeit und Freude an der Bewegung wichtiger sind als ein Sieg um jeden Preis. Nach jedem Spiel bleiben beide Teams zusammen auf dem Rasen und bilden einen gemischten Kreis, den „Spirit Circle“. Dort lobt man gelungene Aktionen des Gegners und spricht offen über schwierige Szenen. Außerdem bewerten die Mannschaften die Fairness des jeweils anderen Teams auf einem Bogen. So kann bei einem Turnier sogar eine Mannschaft, die alle Spiele verloren hat, den begehrten Fair-Play-Preis gewinnen.',
        'Auch in Deutschland wächst die Begeisterung seit Jahren, besonders in Hochschulstädten und immer mehr Breitensportvereinen. Beliebt sind vor allem gemischte Teams, in denen Frauen und Männer gemeinsam antreten. Der Freiburger Trainer Jonas Beck erklärt, warum gerade Anfänger schnell bleiben: „Man braucht keine teure Ausrüstung. Gute Laufschuhe und eine einzige Scheibe für zehn bis fünfzehn Euro reichen völlig aus. Außerdem lernt man sofort Teamgeist, denn allein kann auf diesem Feld niemand gewinnen.“',
      ],
      items: [
        {
          itemNumber: 6,
          prompt: 'Ultimate Frisbee wurde zuerst ...',
          options: [
            { id: 'a', text: 'von amerikanischen Schülern auf einem Parkplatz erfunden.' },
            { id: 'b', text: 'in europäischen Sportvereinen als Alternative zum Fußball entwickelt.' },
            { id: 'c', text: 'von Universitätsteams in Deutschland für Wettbewerbe entworfen.' },
          ],
          correctOption: 'a',
          explanation:
            'Paragraph 1 states that students at a school in New Jersey (USA) invented the game while throwing a disc on a school parking lot in the late 1960s.',
        },
        {
          itemNumber: 7,
          prompt: 'Im Text steht über die Spielregeln, dass die Spielerinnen und Spieler ...',
          options: [
            { id: 'a', text: 'die Scheibe beim Laufen höchstens zehn Sekunden lang behalten dürfen.' },
            { id: 'b', text: 'die Scheibe aus dem Stehen innerhalb von zehn Sekunden abgeben müssen.' },
            { id: 'c', text: 'die gegnerische Mannschaft leicht berühren dürfen, um die Scheibe zu holen.' },
          ],
          correctOption: 'b',
          explanation:
            'Paragraph 2 explains players cannot run while holding the disc (one foot stays planted) and must pass it within ten seconds. Physical contact is strictly forbidden.',
        },
        {
          itemNumber: 8,
          prompt: 'Wenn es auf dem Spielfeld ein Problem oder ein Foul gibt, ...',
          options: [
            { id: 'a', text: 'entscheidet der Trainer der Gastmannschaft über den nächsten Wurf.' },
            { id: 'b', text: 'muss der Spieler sofort für zehn Minuten auf der Bank sitzen.' },
            { id: 'c', text: 'klären die beteiligten Spieler die Situation selbstständig im Gespräch.' },
          ],
          correctOption: 'c',
          explanation:
            'There are no referees even at world championships — after someone calls "Foul", the two involved players calmly discuss the incident and agree on a fair solution (paragraph 3).',
        },
        {
          itemNumber: 9,
          prompt: 'Was passiert beim sogenannten „Spirit Circle“ nach dem Spiel?',
          options: [
            { id: 'a', text: 'Die Gewinnermannschaft erklärt den Verlierern ihre besten Taktiken.' },
            { id: 'b', text: 'Beide Teams sprechen gemeinsam über faire und schwierige Spielmomente.' },
            { id: 'c', text: 'Alle Spieler wählen den besten Torschützen des gesamten Turniers.' },
          ],
          correctOption: 'b',
          explanation:
            'In paragraph 4, both teams gather in a mixed circle after the match to praise good plays and talk openly about difficult moments.',
        },
        {
          itemNumber: 10,
          prompt: 'Warum ist Ultimate Frisbee laut Jonas Beck besonders für Anfänger attraktiv?',
          options: [
            { id: 'a', text: 'Man braucht nur wenig Ausrüstung und lernt schnell im Team zusammenzuspielen.' },
            { id: 'b', text: 'Frauen und Männer trainieren stets in getrennten und ruhigen Gruppen.' },
            { id: 'c', text: 'Der Verein bezahlt allen neuen Mitgliedern die Schuhe und die Kleidung.' },
          ],
          correctOption: 'a',
          explanation:
            'Coach Jonas Beck points out you only need running shoes and one inexpensive disc, and players quickly develop team spirit because nobody can win alone (paragraph 5).',
        },
      ],
    },
    lv3: {
      instruction: ME_LV3_INSTRUCTION_FULL,
      ads: [
        {
          id: 'a',
          title: 'Reparatur-Café Oststadt',
          body: 'Kaputte Lampe, Toaster oder altes Radio? Werfen Sie es nicht weg! Unsere ehrenamtlichen Helfer reparieren kleine Elektrogeräte und Alltagsdinge gemeinsam mit Ihnen – kostenlos (Spende willkommen). Jeden 1. Samstag im Monat, 14–18 Uhr.',
          contact: 'Bürgerhaus Ost, Parkweg 4',
        },
        {
          id: 'b',
          title: 'Gartenhilfe auf Zeit (Student)',
          body: 'Zuverlässiger Biologiestudent übernimmt Rasenmähen, Heckenschneiden und das Bepflanzen von Balkonkästen. Auch für kleinere Gärten. Nur samstags und sonntags, 14 € pro Stunde.',
          contact: 'Tel.: 0151 / 4829 104',
        },
        {
          id: 'c',
          title: 'Kinderbetreuung Sonnenschein',
          body: 'Erfahrene Erzieherin betreut liebevoll Kinder von 1 bis 6 Jahren abends und am Wochenende bei Ihnen zu Hause. Beste Referenzen vorhanden. Keine Hausaufgabenhilfe.',
          contact: 'betreuung-sonnenschein@mail.de',
        },
        {
          id: 'd',
          title: 'Umwelt-Workshop: Plastikfrei leben',
          body: 'Tagesseminar an der VHS Zentrum, Samstag 10–16 Uhr. Praktische Ideen für verpackungsfreies Einkaufen, Kochen und natürliche Reinigungsmittel im Haushalt. Kursgebühr: 25 € inkl. Begleitheft.',
          contact: 'www.vhs-zentrum-online.de',
        },
        {
          id: 'e',
          title: 'Sportverein Grün-Weiß – Probetraining',
          body: 'Neue gemischte Anfängergruppen für Volleyball, Badminton und Ultimate Frisbee. Training dienstags und donnerstags ab 18:30 Uhr. Die ersten drei Termine sind kostenlos und ohne Mitgliedschaft.',
          contact: 'Sporthalle Süd, Lindenstr. 22',
        },
        {
          id: 'f',
          title: 'Hundesitter gesucht (tierlieb)',
          body: 'Freundliche Familie sucht eine zuverlässige Person, die von Montag bis Freitag morgens (7:30–8:30 Uhr) mit unserem ruhigen Labrador spazieren geht. 12 € pro Spaziergang.',
          contact: 'Tel.: 0176 / 9034 218',
        },
        {
          id: 'g',
          title: 'Fahrradwerkstatt Radklar',
          body: 'Schnelle Profi-Reparatur, Bremsencheck und Reifenwechsel. Mo–Fr 9–18 Uhr, Sa 9–13 Uhr. Außerdem verkaufen wir geprüfte gebrauchte Stadträder mit sechs Monaten Garantie.',
          contact: 'Bahnhofstraße 19',
        },
        {
          id: 'h',
          title: 'Ferienhaus an der Ostsee (mit Hund)',
          body: 'Gemütliches Holzhaus mit 2 Schlafzimmern in Strandnähe (Mecklenburg). Hunde herzlich willkommen, eingezäunter Garten, zwei Fahrräder inklusive. Noch frei im September und Oktober.',
          contact: 'www.ostsee-holzhaus-urlaub.de',
        },
        {
          id: 'i',
          title: 'Kochkurs: Vegetarisch & saisonal',
          body: 'Vier Abendtermine (immer mittwochs, 18–21 Uhr) im Küchenstudio Nord. Wir kochen frische, fleischlose Gerichte mit regionalem Gemüse für den Alltag. 85 € inkl. Zutaten.',
          contact: 'anmeldung@kuechenstudio-nord.de',
        },
        {
          id: 'j',
          title: 'Nachbarschaftsbörse „Tausch & Leih“',
          body: 'Kostenlose Online-Plattform für Ihren Stadtteil: Leihen Sie Bohrmaschinen, Nähmaschinen, Leitern oder Campingausrüstung einfach von Nachbarn aus, statt alles neu zu kaufen. Auch Büchertausch möglich!',
          contact: 'www.tausch-und-leih-lokal.de',
        },
        {
          id: 'k',
          title: 'WG-Zimmer in Altbauwohnung',
          body: 'Helles 18-m²-Zimmer in Flussnähe, freundliche 3er-WG (Nichtraucher, vegetarische Küche), ab sofort frei, 410 € warm. Keine Haustiere erlaubt.',
          contact: 'wg-flussblick@mail.de',
        },
        {
          id: 'l',
          title: 'Sprachcafé International',
          body: 'Lockere Gesprächsrunden auf Deutsch, Englisch, Spanisch und Französisch – jeden Freitag von 17 bis 19 Uhr in der Stadtbibliothek. Eintritt frei, keine Anmeldung und keine Prüfungen. Kaffee und Tee gegen kleine Spende.',
          contact: 'Stadtbibliothek, Lesecafé EG',
        },
      ],
      items: [
        {
          itemNumber: 11,
          text: 'Ein Kollege möchte zu Hause weniger Müll produzieren und sucht einen Wochenend-Workshop mit praktischen Tipps zum Einkaufen ohne Plastik.',
          correctOption: 'd',
          explanation: 'Ad d is a Saturday VHS workshop on plastic-free living with practical shopping and household tips.',
        },
        {
          itemNumber: 12,
          text: 'Sie möchten mit Freunden eine Teamsportart ausprobieren, bevor Sie einem Verein beitreten. Sie haben dienstags abends Zeit.',
          correctOption: 'e',
          explanation: 'Ad e offers three free trial sessions without membership on Tuesdays and Thursdays starting at 18:30.',
        },
        {
          itemNumber: 13,
          text: 'Ihr Toaster funktioniert nicht mehr. Sie möchten ihn nicht wegwerfen, sondern an einem Samstagnachmittag gemeinsam mit Helfern kostenlos reparieren.',
          correctOption: 'a',
          explanation: 'Ad a (Reparatur-Café) explicitly repairs small appliances like toasters free of charge with volunteers on Saturday afternoons (14–18).',
        },
        {
          itemNumber: 14,
          text: 'Eine Freundin zieht in Ihre Stadt und sucht dringend ein Zimmer in einer Wohngemeinschaft. Ihre kleine Katze möchte sie unbedingt mitbringen.',
          correctOption: 'x',
          explanation: 'Trap! Ad k offers a bright WG room, but explicitly states "Keine Haustiere erlaubt" (no pets allowed). No ad matches.',
        },
        {
          itemNumber: 15,
          text: 'Sie kochen gern und wollen lernen, wie man gesunde fleischlose Gerichte mit regionalem Gemüse zubereitet. Sie haben nur unter der Woche abends Zeit.',
          correctOption: 'i',
          explanation: 'Ad i is a vegetarian and seasonal cooking course held on Wednesday evenings (18–21).',
        },
        {
          itemNumber: 16,
          text: 'Ihr Bruder braucht für einen Nachmittag eine Bohrmaschine, um zwei Regale aufzuhängen. Er möchte sich aber kein neues Werkzeug kaufen.',
          correctOption: 'j',
          explanation: 'Ad j is a free neighborhood platform where you can borrow drills and other tools instead of buying them.',
        },
        {
          itemNumber: 17,
          text: 'Sie möchten im Herbst eine Woche mit Ihrem Partner und Ihrem Hund am Meer in Norddeutschland verbringen.',
          correctOption: 'h',
          explanation: 'Ad h is a Baltic Sea cottage available in September and October where dogs are explicitly welcome.',
        },
        {
          itemNumber: 18,
          text: 'Sie suchen einen Deutschkurs mit Abschlusszertifikat, weil Sie nächsten Monat an der Universität beginnen wollen.',
          correctOption: 'x',
          explanation: 'Trap! Ad l is only an informal conversation café with no registration and no exams/certificates ("keine Prüfungen"). No ad matches.',
        },
        {
          itemNumber: 19,
          text: 'Ihre Großmutter braucht jemanden, der am Samstagmorgen in ihrem kleinen Garten die Hecke schneidet.',
          correctOption: 'b',
          explanation: 'Ad b is a biology student who cuts hedges and mows lawns on Saturdays and Sundays.',
        },
        {
          itemNumber: 20,
          text: 'Eine Freundin möchte sich vor dem Beginn ihrer Vorlesungen etwas Geld dazuverdienen, indem sie von Montag bis Freitag morgens mit einem Hund spazieren geht.',
          correctOption: 'f',
          explanation: 'Ad f seeks a dog walker for Monday–Friday mornings (7:30–8:30) and pays €12 per walk.',
        },
      ],
    },
    sb1: {
      instruction: ME_SB1_INSTRUCTION_FULL,
      textTitle: 'E-Mail von Katrin (Neue Urlaubspläne)',
      paragraphs: [
        'Liebe Jana,\nwie geht es dir? Endlich komme ich dazu, dir von meinen neuen Urlaubsplänen zu erzählen. Eigentlich wollte ich im August wie jedes Jahr ans Mittelmeer fliegen, [[21]] dort ist es mir in den letzten Sommern einfach viel zu heiß geworden. Deshalb habe ich mich vor ein paar Tagen [[22]] entschieden, dieses Mal in den Norden zu fahren.',
        'Zwei Wochen lang möchte ich mit einer Freundin an der Ostseeküste und danach in Südschweden wandern gehen. Wir freuen uns schon sehr [[23]], endlich wieder frische Seeluft zu atmen und ruhige Wälder zu entdecken. Die Zugtickets [[24]] wir bereits gestern Abend gebucht, weil es ein wirklich günstiges Angebot gab.',
        'Natürlich brauchen wir noch gute Regenjacken und bequeme Wanderschuhe. Eine Kollegin, [[25]] schon oft in Schweden Urlaub gemacht hat, hat uns geraten, auch abends warme Pullover einzupacken. Selbst im Sommer kann es dort nach Sonnenuntergang ziemlich kühl [[26]].',
        'Wir mieten kleine Ferienhütten direkt am Waldrand, [[27]] wir morgens sofort loslaufen können. Hoffentlich spielt das Wetter mit! Ich werde dir auf jeden Fall viele Fotos [[28]] und vielleicht eine schöne Postkarte schreiben.',
        'Und was hast du [[29]] den Sommer geplant? Wenn du Anfang September wieder zurück bist, können wir uns gern auf einen Kaffee treffen. Ich würde mich freuen, dich bald [[30]].\nHerzliche Grüße\nKatrin',
      ],
      items: [
        {
          itemNumber: 21,
          options: [
            { id: 'a', text: 'oder' },
            { id: 'b', text: 'aber' },
            { id: 'c', text: 'denn' },
          ],
          correctOption: 'b',
          explanation: 'The sentence contrasts her original plan (fly to the Mediterranean) with why she changed her mind ("but it has become much too hot there") -> "aber".',
        },
        {
          itemNumber: 22,
          options: [
            { id: 'a', text: 'damit' },
            { id: 'b', text: 'darauf' },
            { id: 'c', text: 'dafür' },
          ],
          correctOption: 'c',
          explanation: 'Fixed verb + preposition: "sich für etwas entscheiden" (to decide in favor of something) -> pronominal adverb "dafür".',
        },
        {
          itemNumber: 23,
          options: [
            { id: 'a', text: 'darauf' },
            { id: 'b', text: 'darüber' },
            { id: 'c', text: 'daran' },
          ],
          correctOption: 'a',
          explanation: 'Looking forward to a future event uses "sich freuen auf" -> "darauf" (+ zu-infinitive clause).',
        },
        {
          itemNumber: 24,
          options: [
            { id: 'a', text: 'sind' },
            { id: 'b', text: 'haben' },
            { id: 'c', text: 'werden' },
          ],
          correctOption: 'b',
          explanation: '"bereits gestern Abend ... gebucht" requires the Perfekt past tense with auxiliary "haben" (transitive verb "buchen" never takes "sein").',
        },
        {
          itemNumber: 25,
          options: [
            { id: 'a', text: 'die' },
            { id: 'b', text: 'der' },
            { id: 'c', text: 'den' },
          ],
          correctOption: 'a',
          explanation: 'Relative pronoun referring to feminine "Eine Kollegin" as the subject of the relative clause -> nominative "die".',
        },
        {
          itemNumber: 26,
          options: [
            { id: 'a', text: 'worden' },
            { id: 'b', text: 'wird' },
            { id: 'c', text: 'werden' },
          ],
          correctOption: 'c',
          explanation: 'After modal verb "kann", the second verb at the end of the clause must be in the infinitive form: "kühl werden".',
        },
        {
          itemNumber: 27,
          options: [
            { id: 'a', text: 'obwohl' },
            { id: 'b', text: 'damit' },
            { id: 'c', text: 'trotzdem' },
          ],
          correctOption: 'b',
          explanation: 'This is a purpose clause ("so that we can start walking right away in the morning") with the verb at the end -> "damit".',
        },
        {
          itemNumber: 28,
          options: [
            { id: 'a', text: 'schicken' },
            { id: 'b', text: 'zu schicken' },
            { id: 'c', text: 'schicke' },
          ],
          correctOption: 'a',
          explanation: 'Future tense "werde" takes a bare infinitive without "zu": "Ich werde dir viele Fotos schicken".',
        },
        {
          itemNumber: 29,
          options: [
            { id: 'a', text: 'bei' },
            { id: 'b', text: 'nach' },
            { id: 'c', text: 'für' },
          ],
          correctOption: 'c',
          explanation: 'Planning FOR a time period uses "für" + Akkusativ: "für den Sommer geplant".',
        },
        {
          itemNumber: 30,
          options: [
            { id: 'a', text: 'wiedersehen' },
            { id: 'b', text: 'wiederzusehen' },
            { id: 'c', text: 'wiedergesehen' },
          ],
          correctOption: 'b',
          explanation: 'After "Ich würde mich freuen...", German requires "zu + infinitive"; for separable verb "wiedersehen", "zu" goes between prefix and stem -> "wiederzusehen".',
        },
      ],
    },
    sb2: {
      instruction: ME_SB2_INSTRUCTION_FULL,
      textTitle: 'E-Mail von Miriam an Sabine (Umzugshilfe)',
      paragraphs: [
        'Liebe Sabine,\nes gibt tolle Neuigkeiten: Letzte Woche habe ich endlich den Mietvertrag für meine neue Wohnung unterschrieben! Sie liegt im dritten Stock eines ruhigen Altbaus und hat sogar einen kleinen Balkon. Eigentlich hatte ich nicht [[31]] gerechnet, so schnell etwas Passendes zu finden, [[32]] der Wohnungsmarkt zurzeit wirklich schwierig ist.',
        'Der Umzug findet schon am nächsten Samstag statt. Die meisten Kartons sind [[33]] fertig gepackt, aber die schweren Möbel kann ich unmöglich [[34]] tragen. Mein Bruder hat mir versprochen, dass er mit einem großen Transporter kommt. Er [[35]] allerdings noch zwei kräftige Helfer für das Sofa und die Waschmaschine.',
        'Zum Glück gibt es vor dem neuen Haus einen kleinen Parkplatz im Innenhof, sodass wir nicht weit laufen müssen. Die Schlüssel habe ich gestern vom Vermieter bekommen, und die Küche ist bereits eingebaut. Das spart uns eine Menge Zeit und Nerven.',
        'Hättest du an diesem Tag vielleicht Zeit und Lust, uns zu unterstützen? Wir wollen pünktlich um neun Uhr [[36]]. Natürlich musst du nicht den ganzen Tag bleiben – zwei oder drei Stunden wären schon eine riesige Hilfe. [[37]] der Arbeit gibt es für alle Pizza, kalte Getränke und selbst gebackenen Kuchen.',
        'Sag mir bitte bis Mittwoch kurz [[38]], [[39]] du kommen kannst, damit ich besser planen kann. Ich würde mich sehr freuen, [[40]] es klappt!\nLiebe Grüße\nMiriam',
      ],
      wordBank: [
        { id: 'a', word: 'BESCHEID' },
        { id: 'b', word: 'OB' },
        { id: 'c', word: 'SCHON' },
        { id: 'd', word: 'SEIT' },
        { id: 'e', word: 'WEIL' },
        { id: 'f', word: 'DAMIT' },
        { id: 'g', word: 'WIE' },
        { id: 'h', word: 'WENN' },
        { id: 'i', word: 'MUSS' },
        { id: 'j', word: 'NACH' },
        { id: 'k', word: 'BRAUCHT' },
        { id: 'l', word: 'ÜBER' },
        { id: 'm', word: 'ALLEIN' },
        { id: 'n', word: 'DENN' },
        { id: 'o', word: 'ANFANGEN' },
      ],
      items: [
        { itemNumber: 31, correctOption: 'f', explanation: 'Fixed verb + preposition "mit etwas rechnen" (to expect something) becomes pronominal adverb "damit" before the zu-infinitive clause.' },
        { itemNumber: 32, correctOption: 'e', explanation: 'Because the verb "ist" sits at the end of the clause, we need the subordinating conjunction "weil" (unlike "denn", which uses position 0).' },
        { itemNumber: 33, correctOption: 'c', explanation: 'Most boxes are ALREADY packed -> "sind schon fertig gepackt".' },
        { itemNumber: 34, correctOption: 'm', explanation: 'She cannot possibly carry the heavy furniture ALONE -> "unmöglich allein tragen".' },
        { itemNumber: 35, correctOption: 'k', explanation: 'A transitive verb is needed for the direct object "zwei kräftige Helfer" -> "Er braucht" (modal "muss" cannot stand alone here).' },
        { itemNumber: 36, correctOption: 'o', explanation: 'After modal verb "wollen", we need the infinitive "anfangen" (to start punctually at nine o’clock).' },
        { itemNumber: 37, correctOption: 'j', explanation: 'Pizza, drinks, and cake come AFTER the moving work -> "Nach der Arbeit" (+ Dativ).' },
        { itemNumber: 38, correctOption: 'a', explanation: 'Fixed idiomatic phrase "Bescheid sagen" means "to let someone know".' },
        { itemNumber: 39, correctOption: 'b', explanation: 'Indirect yes/no question ("Kannst du kommen?") is introduced by "ob" (whether/if).' },
        { itemNumber: 40, correctOption: 'h', explanation: 'Conditional phrase "Ich würde mich sehr freuen, wenn es klappt!" (I would be very happy if it works out).' },
      ],
    },
    hv1: {
      instruction: ME_HV1_INSTRUCTION_FULL,
      maxPlaysStrict: 1,
      audioUrl: '/audio/me-mt1-hv1.m4a',
      transcript:
        'Moderatorin: Liebe Hörerinnen und Hörer, willkommen bei unserer Straßenumfrage. Heute fragen wir fünf Passantinnen und Passanten: Welche Rolle spielt der Beruf im heutigen Leben?\n\nSprecher 1 (Aufgabe 41): Also für mich ist die Arbeit mehr als nur Geldverdienen. Klar bekomme ich nicht das höchste Gehalt, aber ich habe ein großartiges Team. Wenn man morgens ins Büro kommt, mit den Kollegen lacht und gemeinsam Probleme löst, vergeht der Tag viel schneller. Ohne diese gute Stimmung im Team würde mir der Job nur halb so viel Spaß machen.\n\nSprecherin 2 (Aufgabe 42): Früher habe ich oft fünfzig oder sechzig Stunden pro Woche gearbeitet, weil ich dachte, nur so macht man Karriere. Irgendwann hatte ich aber kaum noch Kraft für meine Familie und meine Hobbys. Seit letztem Jahr arbeite ich nur noch zweiunddreißig Stunden an vier Tagen. Das passt viel besser zu meinem Leben, und diese ständigen Überstunden möchte ich auf keinen Fall zurück.\n\nSprecher 3 (Aufgabe 43): Ich bin ganz ehrlich: Mein Beruf ist nicht mein größtes Hobby. Wichtig ist für mich vor allem, dass ich am Monatsende die Miete zahlen, etwas Geld für Notfälle zurücklegen und meinen Kindern eine sichere Zukunft bieten kann. Wenn die Familie finanziell abgesichert ist, bin ich zufrieden. Meine Freizeit verbringe ich dann lieber im Garten oder beim Sport.\n\nSprecherin 4 (Aufgabe 44): Ich arbeite drei Tage pro Woche von zu Hause aus und zwei Tage in der Firma. Diese Mischung finde ich ideal. Im Homeoffice spare ich jeden Tag fast zwei Stunden Pendelzeit und kann mich bei ruhigen Aufgaben sogar besser konzentrieren. Ich glaube wirklich nicht, dass man heute noch jeden Tag im Büro sitzen muss, um gute Arbeit zu leisten.\n\nSprecher 5 (Aufgabe 45): Manche denken ja, nach der Ausbildung oder dem Studium hat man alles gelernt, was man für den Beruf braucht. Das stimmt heute überhaupt nicht mehr. Neue Programme und neue Arbeitsweisen kommen fast jedes Jahr dazu. Wer neugierig bleibt und regelmäßig Weiterbildungen macht, hat es im Berufsleben deutlich leichter und bleibt langfristig motiviert.',
      items: [
        {
          itemNumber: 41,
          speaker: 'Sprecher 1',
          statement: 'Der Sprecher findet, dass gute Kollegen für die Zufriedenheit im Beruf wichtig sind.',
          correctOption: 'R',
          explanation: 'He says laughing with great colleagues and solving problems together makes the job enjoyable — without that good team mood, it would only be half as fun.',
        },
        {
          itemNumber: 42,
          speaker: 'Sprecherin 2',
          statement: 'Die Sprecherin möchte am liebsten sechzig Stunden pro Woche arbeiten, um schnell Karriere zu machen.',
          correctOption: 'F',
          explanation: 'She USED to work 50–60 hours, but now she works 32 hours over four days and definitely does not want constant overtime back.',
        },
        {
          itemNumber: 43,
          speaker: 'Sprecher 3',
          statement: 'Der Sprecher arbeitet vor allem deshalb, weil er seiner Familie finanzielle Sicherheit bieten will.',
          correctOption: 'R',
          explanation: 'He openly states his priority is paying rent, saving for emergencies, and giving his children a financially secure future.',
        },
        {
          itemNumber: 44,
          speaker: 'Sprecherin 4',
          statement: 'Die Sprecherin glaubt, dass man nur im Büro erfolgreich arbeiten kann.',
          correctOption: 'F',
          explanation: 'She prefers working three days from home and explicitly says you do NOT need to sit in the office every day to do good work.',
        },
        {
          itemNumber: 45,
          speaker: 'Sprecher 5',
          statement: 'Der Sprecher denkt, dass man nach der Ausbildung nichts Neues mehr lernen muss.',
          correctOption: 'F',
          explanation: 'He argues the exact opposite: software and workflows keep changing, so ongoing training ("Weiterbildungen") is essential.',
        },
      ],
    },
    hv2: {
      instruction: ME_HV2_INSTRUCTION,
      maxPlaysStrict: 2,
      audioUrl: '/audio/me-mt1-hv2.m4a',
      transcript:
        'Moderator: Guten Abend zu unserer Reihe „Menschen im Alltag“. Heute begrüße ich Sabine Richter aus Hannover. Frau Richter, Sie lenken fast jeden Tag einen großen Bus. War das schon immer Ihr Traumberuf?\n\nFrau Richter: Nein, gar nicht! Nach der Schule habe ich eine Ausbildung zur Einzelhandelskauffrau gemacht und viele Jahre im Kaufhaus gearbeitet. Erst mit rund dreißig Jahren, vor etwa zwölf Jahren, merkte ich, dass ich gern draußen unterwegs bin. So bin ich zum Busfahren gekommen.\n\nModerator: Fahren Sie hauptsächlich in der Stadt oder auch lange Strecken?\n\nFrau Richter: Von Montag bis Freitag fahre ich Stadtbusse in Hannover, meistens durchs Zentrum. Und ein- bis zweimal im Monat übernehme ich am Wochenende eine Fahrt im Fernverkehr, zum Beispiel nach Hamburg oder Leipzig. Diese Abwechslung gefällt mir sehr.\n\nModerator: Müssen Sie bei Ihrer Arbeit sehr früh aufstehen?\n\nFrau Richter: Das wechselt jede Woche zwischen Früh- und Spätschicht. In der Frühschichtwoche beginnt mein Dienst um halb fünf Uhr morgens, da klingelt der Wecker um halb vier. In der Spätschicht fange ich nachmittags an und bin gegen Mitternacht wieder zu Hause.\n\nModerator: Im Berufsverkehr ist es oft hektisch. Sind die Fahrgäste trotzdem freundlich?\n\nFrau Richter: Zum Glück ja! Viele denken, Busfahrer haben nur Ärger. Aber sicher neunzig Prozent der Fahrgäste sind sehr höflich. Viele sagen morgens „Guten Morgen“, und die Stammgäste begrüßen mich sogar mit Namen. Schlechte Laune bleibt die Ausnahme.\n\nModerator: Wie gehen Sie mit schwierigem Wetter um?\n\nFrau Richter: Bei starkem Regen, nassem Laub oder Schnee heißt es: Ruhe bewahren und besonders vorsichtig fahren. Der Bremsweg eines Busses ist bei Glätte viel länger als beim Auto. Lieber komme ich drei Minuten später an der Haltestelle an, als irgendein Risiko für die Fahrgäste einzugehen.\n\nModerator: Ist die Ausbildung für den Busführerschein nicht sehr teuer?\n\nFrau Richter: Doch, wenn man sie allein bezahlt, kommt schnell eine hohe Summe zusammen. Bei mir haben die städtischen Verkehrsbetriebe die gesamte Ausbildung und den Führerschein übernommen. Bedingung war nur, dass ich danach mindestens drei Jahre dort bleibe – inzwischen bin ich längst viel länger dabei.\n\nModerator: Wenn Sie Verspätung haben, fallen Ihre Pausen dann aus?\n\nFrau Richter: Auf keinen Fall! Es gibt strenge gesetzliche Regeln zu Lenk- und Ruhezeiten. Selbst bei zehn Minuten Verspätung muss ich meine vorgeschriebene Pause machen, denn sonst leidet die Konzentration und die Sicherheit der Fahrgäste steht immer an erster Stelle.\n\nModerator: Was machen Sie in Ihren Pausen an der Endhaltestelle?\n\nFrau Richter: Am liebsten gehe ich in unseren Aufenthaltsraum, trinke einen heißen Kaffee und plaudere kurz mit den anderen Fahrerinnen und Fahrern. Wir tauschen uns über Umleitungen aus, lachen zusammen, und dann geht es entspannt weiter.\n\nModerator: Könnten Sie sich vorstellen, irgendwann zurück ins Büro zu wechseln?\n\nFrau Richter: Bloß nicht! Den ganzen Tag am Bildschirm wäre mir viel zu langweilig. Ich brauche Bewegung und tägliche Begegnungen mit Menschen.\n\nModerator: Es gibt noch deutlich weniger Frauen als Männer am Steuer. Was raten Sie jungen Frauen?\n\nFrau Richter: Probiert es einfach einmal aus! Viele Betriebe bieten Schnuppertage oder ein Praktikum an. Man braucht keine große Muskelkraft, moderne Busse lenken sich leicht. Ich habe meinen Wechsel keinen Tag bereut.\n\nModerator: Vielen Dank für das Gespräch, Frau Richter, und gute Fahrt!',
      items: [
        {
          itemNumber: 46,
          statement: 'Sabine Richter arbeitet schon seit ihrer Jugend als Busfahrerin.',
          correctOption: 'F',
          explanation: 'She first trained as a retail clerk ("Einzelhandelskauffrau") and only switched to driving buses about 12 years ago, around age 30.',
        },
        {
          itemNumber: 47,
          statement: 'Am Wochenende übernimmt Frau Richter gelegentlich Fahrten im Fernverkehr.',
          correctOption: 'R',
          explanation: 'She drives city buses Mon–Fri and takes a long-distance coach trip ("Fahrt im Fernverkehr") once or twice a month on weekends.',
        },
        {
          itemNumber: 48,
          statement: 'Frau Richter beginnt ihre Frühschicht jeden Tag um fünf Uhr morgens.',
          correctOption: 'F',
          explanation: 'Early and late shifts alternate every week — and when she has early shift, she starts at 4:30 a.m. ("halb fünf"), not 5:00 every day.',
        },
        {
          itemNumber: 49,
          statement: 'Die meisten Fahrgäste verhalten sich ihr gegenüber unhöflich.',
          correctOption: 'F',
          explanation: 'She says roughly 90% of passengers are polite ("ausgesprochen höflich") and regular riders even greet her by name.',
        },
        {
          itemNumber: 50,
          statement: 'Bei starkem Regen oder Schnee fährt sie besonders vorsichtig.',
          correctOption: 'R',
          explanation: 'She explicitly explains she stays calm and drives extra carefully in rain, wet leaves, or snow because buses need longer braking distances.',
        },
        {
          itemNumber: 51,
          statement: 'Frau Richter muss die gesamte Ausbildung zur Busfahrerin selbst bezahlen.',
          correctOption: 'F',
          explanation: 'Her municipal transport employer paid for her training and bus license on the condition she stay at least three years.',
        },
        {
          itemNumber: 52,
          statement: 'Wenn ein Bus Verspätung hat, muss sie trotzdem die vorgeschriebenen Pausen machen.',
          correctOption: 'R',
          explanation: 'Strict driving-time laws require her to take her mandatory breaks even when running ten minutes late.',
        },
        {
          itemNumber: 53,
          statement: 'In ihrer Pause trinkt sie am liebsten Kaffee mit anderen Fahrerinnen und Fahrern.',
          correctOption: 'R',
          explanation: 'She likes going to the break room for a hot coffee and a short chat with fellow drivers.',
        },
        {
          itemNumber: 54,
          statement: 'Sie möchte in Zukunft lieber in einem Büro arbeiten.',
          correctOption: 'F',
          explanation: 'She laughs off desk work ("bloß nicht!") because sitting in front of a screen all day would bore her.',
        },
        {
          itemNumber: 55,
          statement: 'Frau Richter empfiehlt jungen Frauen, diesen Beruf einfach einmal auszuprobieren.',
          correctOption: 'R',
          explanation: 'She encourages young women to attend a trial day or internship ("Probiert es einfach einmal aus!").',
        },
      ],
    },
    hv3: {
      instruction: ME_HV3_INSTRUCTION_FULL,
      maxPlaysStrict: 2,
      audioUrl: '/audio/me-mt1-hv3.m4a',
      transcript:
        'Text 1 (Aufgabe 56): Achtung am Bahnsteig: Eine Information zum ICE 512 von München nach Berlin, planmäßige Abfahrt 14 Uhr 10. Dieser Zug hat heute voraussichtlich zwanzig Minuten Verspätung und fährt ausnahmsweise von Gleis 7 ab, nicht von Gleis 9. Bitte beachten Sie außerdem: Das Bordbistro ist heute wegen eines technischen Defekts geschlossen. Kalte und warme Getränke erhalten Sie stattdessen am mobilen Verkaufswagen in Wagen 4.\n\nText 2 (Aufgabe 57): Husten, Schnupfen oder rauer Hals? In der Linden-Apotheke direkt neben dem Hauptbahnhof gibt es an diesem Freitag und Samstag zwanzig Prozent Rabatt auf unsere neuen Kräutertees und Lutschpastillen bei Erkältungen. Unser Team berät Sie gern kostenlos und persönlich. Kommen Sie vorbei – wir sind am Samstag durchgehend bis 16 Uhr für Sie da.\n\nText 3 (Aufgabe 58): Guten Tag, hier ist die telefonische Familien- und Alltagsberatung. Im Moment sprechen alle unsere Beraterinnen und Berater mit anderen Ratsuchenden. Bitte bleiben Sie kurz in der Leitung, der nächste freie Platz wird sofort für Sie geschaltet. Wir sind von Montag bis Freitag zwischen 9 und 18 Uhr erreichbar. Ihr Anruf ist aus allen Netzen vollkommen kostenfrei und selbstverständlich anonym.\n\nText 4 (Aufgabe 59): Liebe Mitglieder des Tennisclubs Blau-Gold, hier eine kurze Nachricht für morgen früh: Wegen des starken Regens in der Nacht sind die Außenplätze 1 und 2 bis mittags leider nicht bespielbar. Ihre gebuchten Stunden fallen aber nicht aus – wir haben für Sie ab 10 Uhr die Plätze in unserer Halle A reserviert. Bitte bestätigen Sie Ihre neue Zeit bis heute Abend um 19 Uhr kurz auf unserer Internetseite.\n\nText 5 (Aufgabe 60): Hallo, hier ist Tobias. Ich rufe wegen unserer Wanderung am Samstag an. Der Wetterbericht sagt, dass es erst gegen Mittag richtig sonnig wird. Deshalb schlage ich vor, wir treffen uns nicht schon um neun, sondern erst um halb elf an der Bushaltestelle am Stadtpark. Ich bringe eine Thermoskanne Tee und belegte Brote für uns beide mit. Wenn du magst, kannst du einfach ein paar Äpfel oder Kekse einpacken. Bis Samstag!',
      items: [
        {
          itemNumber: 56,
          speaker: 'Text 1',
          statement: 'Der ICE nach Berlin fährt heute ausnahmsweise von Gleis 7 ab.',
          correctOption: 'R',
          explanation: 'The announcement states ICE 512 departs exceptionally from track 7 instead of track 9.',
        },
        {
          itemNumber: 57,
          speaker: 'Text 2',
          statement: 'In der Linden-Apotheke bekommt man die ganze nächste Woche Rabatt auf alle Medikamente.',
          correctOption: 'F',
          explanation: 'The 20% discount applies only this Friday and Saturday, and only on herbal teas and cold lozenges — not all medications for a whole week.',
        },
        {
          itemNumber: 58,
          speaker: 'Text 3',
          statement: 'Anruferinnen und Anrufer müssen für die Beratung nichts bezahlen.',
          correctOption: 'R',
          explanation: 'The recording explicitly says calls are completely free of charge from all networks ("vollkommen kostenfrei").',
        },
        {
          itemNumber: 59,
          speaker: 'Text 4',
          statement: 'Wegen des schlechten Wetters fallen morgen alle Tennisstunden komplett aus.',
          correctOption: 'F',
          explanation: 'Lessons are NOT canceled — players move inside to Hall A starting at 10:00 a.m.',
        },
        {
          itemNumber: 60,
          speaker: 'Text 5',
          statement: 'Die Freunde treffen sich am Samstag später als ursprünglich geplant.',
          correctOption: 'R',
          explanation: 'Tobias suggests moving the meeting from 9:00 to 10:30 because the sun comes out later.',
        },
      ],
    },
    sa: {
      scenarioTitle: 'Nachricht von Lena (Umwelt, Hobbys & gemeinsames Kochen)',
      senderName: 'Lena',
      senderSubject: 'Neues Kochprojekt & Wochenende im Grünen',
      incomingMessage:
        'Köln, den 14. Mai\n\nLiebe/r ...,\n\nwie geht es dir? Wir haben schon eine Weile nichts voneinander gehört, deshalb dachte ich, ich schreibe dir endlich mal wieder!\n\nBei mir hat sich in den letzten Monaten einiges verändert. Ich versuche jetzt, im Alltag viel mehr auf die Umwelt zu achten. Statt mit dem Auto fahre ich fast überall mit dem Fahrrad hin, und ich kaufe mein Gemüse auf dem Wochenmarkt – ganz ohne Plastikverpackung. Außerdem habe ich ein tolles neues Hobby entdeckt: Ich backe und koche total gern vegetarische Gerichte mit frischen Sachen aus der Region.\n\nWas machst du eigentlich gerade so in deiner Freizeit? Achtest du auch manchmal auf Umweltthemen, oder findest du das im Alltag eher schwierig? Und hättest du nicht Lust, uns bald mal wieder zu treffen und zusammen etwas Leckeres zu kochen?\n\nIch freue mich schon sehr auf deine Antwort!\n\nLiebe Grüße\nLena',
      instruction: 'Antworten Sie Ihrer Freundin Lena. Schreiben Sie in Ihrem Brief etwas zu allen vier Punkten:',
      leitpunkte: [
        'warum Sie sich gerade für umweltfreundliches Leben interessieren (oder nicht)',
        'welche Hobbys Sie in Ihrer Freizeit haben',
        'was Sie gern gemeinsam mit Lena kochen möchten',
        'wann und wo Sie sich treffen können',
      ],
      closingNote:
        'Überlegen Sie sich eine passende Reihenfolge der Punkte, schreiben Sie Datum und Anrede sowie eine gute Einleitung und einen passenden Schluss.',
      register: 'informal',
      targetWordsMin: 120,
      targetWordsMax: 180,
      sampleResponse:
        'Hamburg, den 17. Mai\n\nLiebe Lena,\n\nvielen Dank für deine liebe Nachricht! Ich habe mich riesig gefreut, wieder von dir zu hören. Toll, dass du so konsequent auf die Umwelt achtest!\n\nMir ist Umweltschutz in letzter Zeit auch viel wichtiger geworden, weil ich merke, wie viel Müll man jeden Tag produziert. Ich nehme jetzt immer Stofftaschen zum Einkaufen mit und benutze für den Weg zur Arbeit fast nur noch die U-Bahn.\n\nIn meiner Freizeit treffe ich mich gern mit Freunden im Park zum Frisbee-Spielen und lerne außerdem ein bisschen Gitarre. Das macht mir nach einem langen Arbeitstag richtig viel Spaß.\n\nDeine Idee mit dem gemeinsamen Kochen finde ich super! Wie wäre es mit einer großen Gemüselasagne oder frischem Thai-Curry mit Zutaten vom Markt? Ich bringe gern die Gewürze und einen Obstsalat als Nachtisch mit.\n\nHast du am nächsten Samstag um 17 Uhr Zeit? Du kannst gern zu mir kommen, denn meine Küche ist ziemlich groß. Schreib mir kurz, ob dir der Termin passt!\n\nBis bald und ganz liebe Grüße\nAlex',
    },
    oral: {
      part1Topics: [
        'Name, Herkunft und Wohnort',
        'Beruf, Studium oder Ausbildung',
        'Sprachen und Deutschlernen',
        'Freizeit, Sport und Hobbys',
      ],
      part2Topic: 'Beruf & Freizeit: Wie wichtig ist die Arbeit im Leben?',
      part2Prompt:
        'Berichten Sie über Ihren Text / Ihre Aussage zum Thema Arbeit und Freizeit. Erzählen Sie anschließend, wie Sie persönlich Beruf und Erholung miteinander verbinden.',
      part3Scenario:
        'Sie und Ihre Gesprächspartnerin / Ihr Gesprächspartner möchten am kommenden Wochenende einen freiwilligen Aufräumtag im Stadtpark mit anschließendem Picknick organisieren.',
      part3Points: [
        'Wann genau treffen und wie lange aufräumen?',
        'Welches Material (Handschuhe, Müllsäcke) wird gebraucht?',
        'Was bringen alle für das Picknick mit?',
        'Wie informieren wir Nachbarn und Freunde?',
      ],
    },
  },
};

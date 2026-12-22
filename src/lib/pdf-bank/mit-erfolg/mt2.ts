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

export const MIT_ERFOLG_MT2: MitErfolgBlueprint = {
  num: 2,
  variant: 'modelltest',
  key: 'mt2',
  title: 'telc Deutsch B1 · Modelltest 2 (Zukunft & Reisen)',
  subtitle: 'Kompletter Modelltest · Fastfood, Urlaubsreisen & Brief an Daniel',
  description:
    'Vollständiger originaler B1-Modelltest im Format Mit Erfolg: Lesen (1–20), Sprachbausteine (21–40), Hörverstehen mit Audio (41–60) und Brief an Daniel (4 Leitpunkte). 225 Punkte.',
  content: {
    // =========================================================================
    // LESEVERSTEHEN TEIL 1 (Aufgaben 1–5)
    // =========================================================================
    lv1: {
      instruction: ME_LV1_INSTRUCTION_FULL,
      headlines: [
        { id: 'a', text: 'Neues Gesellschaftsjahr für alle ab sofort Pflicht' },
        { id: 'b', text: 'Kaffeekonsum im Büro führt häufig zu Konflikten' },
        { id: 'c', text: 'Wichtiger Tunnel in den Alpen wegen Wartung wochenlang gesperrt' },
        { id: 'd', text: 'Studie zeigt: Handy vor dem Einschlafen verschlechtert die Nachtruhe' },
        { id: 'e', text: 'Retter und Pflegekräfte genießen in Deutschland das höchste Ansehen' },
        { id: 'f', text: 'Autobahnverbindung in Bayern bleibt das ganze Jahr über geschlossen' },
        { id: 'g', text: 'Mehr als nur Wachmacher: Welche Rolle Kaffee am Arbeitsplatz spielt' },
        { id: 'h', text: 'Politik streitet über einen freiwilligen Dienst für die Gemeinschaft' },
        { id: 'i', text: 'Schlafprobleme lassen sich nur mit Medikamenten erfolgreich behandeln' },
        { id: 'j', text: 'Ärzte und Ingenieure verlieren deutlich an Beliebtheit bei Jugendlichen' },
      ],
      items: [
        {
          itemNumber: 1,
          label: 'Text 1',
          body: 'Garmisch. Autofahrerinnen und Autofahrer auf dem Weg in den Süden müssen ab Mitte April viel Geduld mitbringen. Der rund vier Kilometer lange Ammer-Tunnel wird für sechs Wochen vollständig gesperrt, damit Fachleute die Lüftungsanlage, die Notbeleuchtung und die Sicherheitskameras gründlich überprüfen und modernisieren können. Nach Angaben der Straßenmeisterei sind solche Arbeiten alle zehn Jahre zwingend notwendig, um Brände und Unfälle künftig besser zu verhindern. Der gesamte Verkehr wird während dieser Zeit über zwei Bergstraßen umgeleitet. Besonders an den Wochenenden rechnen die Behörden mit erheblichen Verzögerungen. Für Berufspendler richten die Gemeinden zusätzliche Busverbindungen ein, damit die Fahrzeit zur Arbeit einigermaßen planbar bleibt. Anfang Juni soll der Tunnel wieder freigegeben werden.',
          correctOption: 'c',
          explanation:
            'The Ammer-Tunnel is closed for six weeks so technicians can inspect and modernize ventilation, emergency lighting, and cameras. Option (f) is wrong because it is closed for six weeks, not all year.',
        },
        {
          itemNumber: 2,
          label: 'Text 2',
          body: 'Frankfurt. Welche Berufe schätzen die Menschen in Deutschland am meisten? Ein Meinungsforschungsinstitut hat dazu mehr als 2.500 Erwachsene aller Altersgruppen befragt. Ganz oben auf der Liste stehen seit Jahren die Feuerwehrleute, dicht gefolgt von Notfallsanitätern und Pflegekräften in Krankenhäusern und Altenheimen. Rund acht von zehn Befragten gaben an, dass sie vor Menschen, die täglich anderen helfen oder Leben retten, den größten Respekt haben. Auf den nächsten Plätzen folgen Handwerker und Lehrkräfte. Deutlich weniger Vertrauen genießen dagegen Tätigkeiten in der Finanzbranche oder in der Werbung. Viele Teilnehmer wünschten sich, dass die besonders angesehenen sozialen Berufe künftig auch spürbar besser bezahlt und durch mehr Personal entlastet werden.',
          correctOption: 'e',
          explanation:
            'Firefighters, paramedics, and care workers top the respect ranking (eight out of ten respondents respect them most). Option (j) mentions doctors, engineers, and teenagers, none of which are the core finding.',
        },
        {
          itemNumber: 3,
          label: 'Text 3',
          body: 'Stuttgart. Soll der Staat junge Menschen stärker zu sozialem Engagement ermutigen? Über ein mögliches freiwilliges Gemeinschaftsjahr nach der Schule wird im Landtag derzeit lebhaft diskutiert. Befürworter schlagen vor, dass Schulabgängerinnen und Schulabgänger zwölf Monate in Pflegeeinrichtungen, im Naturschutz oder in Sportvereinen mitarbeiten können – gegen ein faires Taschengeld und gute Berufsorientierung. So könnten Jugendliche Verantwortung übernehmen und neue Erfahrungen außerhalb des Klassenzimmers sammeln. Kritiker warnen jedoch davor, dass ein solches Programm die reguläre Ausbildung verzögert und fehlende Fachkräfte in Krankenhäusern nicht dauerhaft ersetzen darf. Außerdem sei noch unklar, wie die zusätzlichen Kosten für Unterkunft und Betreuung finanziert werden sollen.',
          correctOption: 'h',
          explanation:
            'Politicians are actively debating a voluntary community year ("freiwilliges Gemeinschaftsjahr"), including both arguments for and against it. Option (a) wrongly claims a mandatory service is starting immediately.',
        },
        {
          itemNumber: 4,
          label: 'Text 4',
          body: 'Leipzig. Wer abends noch lange auf sein Smartphone oder Tablet schaut, findet am nächsten Morgen seltener erholt aus dem Bett. Zu diesem Ergebnis kommt eine aktuelle Schlafstudie, an der über 1.200 Berufstätige teilgenommen haben. Die Forschenden ließen eine Gruppe eine Stunde vor dem Schlafengehen auf alle Bildschirme verzichten, während die andere Gruppe ihre Geräte wie gewohnt weiter nutzte. Nach vier Wochen schliefen die Teilnehmer ohne Bildschirm deutlich schneller ein und wachten nachts spürbar seltener auf. Die Wissenschaftler empfehlen deshalb einfache Abendroutinen: ein gedrucktes Buch lesen, leise Musik hören oder kurz spazieren gehen. Medikamente seien in den meisten Fällen überhaupt nicht nötig, um die Schlafqualität spürbar zu verbessern.',
          correctOption: 'd',
          explanation:
            'The study directly compares people who avoid screens an hour before bed with those who keep using them and finds much better sleep without screens. Option (i) contradicts the text directly ("Medikamente seien ... überhaupt nicht nötig").',
        },
        {
          itemNumber: 5,
          label: 'Text 5',
          body: 'Köln. Morgens ein schneller Espresso, nach dem Mittagessen noch eine Tasse Filterkaffee oder ein Cappuccino mit Hafermilch: Für die meisten Büroangestellten gehört das heiße Getränk fest zum Arbeitsalltag. Eine aktuelle Umfrage unter 900 Unternehmen zeigt jedoch, dass es beim Kaffee längst nicht mehr nur um Koffein geht. Viele Beschäftigte nutzen die kurze Pause an der Kaffeemaschine, um Ideen auszutauschen, neue Kolleginnen kennenzulernen oder kurz durchzuatmen. Einige Firmen investieren deshalb bewusst in ruhige Gemeinschaftsküchen und hochwertige Bohnen aus fairem Handel. Interessanterweise trinken jüngere Teams nachmittags zunehmend entkoffeinierte Varianten oder Kräutertee, damit der Schlaf am Abend nicht darunter leidet.',
          correctOption: 'g',
          explanation:
            'The text explains that office coffee is not just about caffeine — it serves as a social moment for exchanging ideas, meeting colleagues, and unwinding. Option (b) mentions conflicts, which do not appear in the text.',
        },
      ],
    },

    // =========================================================================
    // LESEVERSTEHEN TEIL 2 (Aufgaben 6–10)
    // =========================================================================
    lv2: {
      instruction: ME_LV2_INSTRUCTION,
      articleTitle: 'Schnell, frisch und nicht mehr nur Burger',
      articleSubtitle: 'Warum Fastfood beliebt bleibt – und wie sich moderne Imbisse verändern',
      articleSource: 'Originalbeitrag · Wirtschaft & Alltag',
      articleParagraphs: [
        'Ob am Hauptbahnhof, in der Fußgängerzone oder neben dem Bürogebäude: Fastfood gehört in vielen Städten längst zum normalen Alltag. Obwohl Ernährungsberater seit Jahren vor zu viel Zucker, Fett und Salz warnen, steigt der Umsatz vieler Schnellrestaurants weiter. Der wichtigste Grund dafür ist nicht unbedingt der Geschmack, sondern die fehlende Zeit. Zwischen Terminen, langen Arbeitswegen und Einkäufen möchten viele Menschen mittags schnell etwas Warmes essen, ohne lange auf den Service zu warten oder selbst am Herd zu stehen.',
        'Auch der Preis spielte lange eine zentrale Rolle. Lange Zeit bekam man einen Burger mit Pommes für deutlich weniger Geld als ein Menü im klassischen Gasthaus. Inzwischen hat sich das jedoch verändert: Durch höhere Kosten für Energie, Personal und Zutaten sind auch Schnellgerichte spürbar teurer geworden. Trotzdem bleiben die Gäste treu, denn für Berufstätige und Studierende zählt vor allem die Verlässlichkeit. Man weiß genau, was man bekommt, wie lange man wartet und dass man sein Essen problemlos mitnehmen oder auf dem Weg zur nächsten Bahn essen kann.',
        'Gleichzeitig hat sich das Angebot in den vergangenen Jahren stark gewandelt. Wer heute an Fastfood denkt, sieht nicht mehr nur fettige Burger oder Bratwurst. Moderne Imbisse setzen vermehrt auf frische Salate, warme Gemüse-Bowls, Suppen und vegetarische oder vegane Wraps. Auch wer auf eine ausgewogene Ernährung achtet, findet dort heute problemlos eine passende Mahlzeit für die Mittagspause. Selbst traditionelle Bäckereien und Supermärkte reagieren auf diesen Trend und bieten inzwischen gekühlte Snacks, belegte Vollkornbrote und frisches Obst zum sofortigen Verzehr an. Besonders bei jüngeren Kundinnen und Kunden achten viele Anbieter stärker darauf, woher die Zutaten stammen und ob sie möglichst aus der Region kommen.',
        'Ein weiteres wichtiges Thema ist die Verpackung. Früher landeten Becher, Schachteln und Besteck nach zehn Minuten im nächsten Mülleimer und sorgten für riesige Müllberge in den Innenstädten. Heute testen viele Städte und Restaurants Mehrwegsysteme: Gegen einen kleinen Pfandbetrag erhalten Gäste eine stabile Box, die sie nach dem Essen in teilnehmenden Betrieben wieder abgeben können. Einige Ketten arbeiten außerdem mit digitalen Bestellbildschirmen und eigenen Smartphone-Apps, an denen Kunden ihr Gericht schon vorab auswählen und selbst zusammenstellen können. Das verkürzt die Wartezeit an der Kasse deutlich und spart Personal im direkten Verkauf.',
        'Fachleute gehen davon aus, dass Fastfood in Zukunft nicht verschwinden wird, sich aber weiter an die Wünsche der Gesellschaft anpasst. Die Grenzen zwischen schnellem Imbiss und gesundem Restaurant verschwimmen zunehmend. Für die Verbraucher bedeutet das eine größere Auswahl und mehr Qualität im hektischen Berufsalltag – allerdings bleibt eines gleich: Wer jeden Tag ausschließlich außer Haus isst, gibt am Monatsende deutlich mehr Geld aus als jemand, der regelmäßig selbst kocht.',
      ],
      items: [
        {
          itemNumber: 6,
          prompt: 'Was ist laut dem Text der Hauptgrund dafür, dass viele Menschen Fastfood essen?',
          options: [
            { id: 'a', text: 'Sie finden, dass Fastfood deutlich besser schmeckt als Hausmannskost.' },
            { id: 'b', text: 'Sie haben im hektischen Alltag oft zu wenig Zeit zum Kochen oder Warten.' },
            { id: 'c', text: 'Sie folgen meist den Empfehlungen von Ernährungsberatern in den Medien.' },
          ],
          correctOption: 'b',
          explanation:
            'Paragraph 1 states clearly that the most important reason is not taste but lack of time ("die fehlende Zeit") between appointments, commutes, and errands.',
        },
        {
          itemNumber: 7,
          prompt: 'Was sagt der Artikel über die Preise und die Treue der Gäste?',
          options: [
            { id: 'a', text: 'Obwohl Schnellgerichte teurer wurden, schätzen Gäste Verlässlichkeit und Tempo.' },
            { id: 'b', text: 'Weil die Preise stark sanken, kaufen immer mehr Studierende mehrere Menüs.' },
            { id: 'c', text: 'Da Energie günstiger wurde, bleiben klassische Gasthäuser meistens völlig leer.' },
          ],
          correctOption: 'a',
          explanation:
            'Paragraph 2 explains that fast food has become noticeably more expensive due to energy, staff, and ingredient costs, yet customers stay loyal for reliability, predictable wait times, and takeaway convenience.',
        },
        {
          itemNumber: 8,
          prompt: 'Wie verändern moderne Imbisse ihr Angebot?',
          options: [
            { id: 'a', text: 'Sie verzichten fast vollständig auf warme Gerichte und verkaufen nur Kaffee.' },
            { id: 'b', text: 'Sie beschränken ihre Speisekarte wieder auf klassische Burger und Bratwurst.' },
            { id: 'c', text: 'Sie bieten häufiger frische, pflanzliche Gerichte und regionale Zutaten an.' },
          ],
          correctOption: 'c',
          explanation:
            'Paragraph 3 highlights the shift toward fresh salads, warm vegetable bowls, soups, vegetarian/vegan wraps, and regional ingredients.',
        },
        {
          itemNumber: 9,
          prompt: 'Wie funktionieren die neuen Mehrwegsysteme, die im Text beschrieben werden?',
          options: [
            { id: 'a', text: 'Gäste müssen eigene Töpfe von zu Hause mitbringen, um Essen zu erhalten.' },
            { id: 'b', text: 'Gäste zahlen Pfand für eine feste Box und geben sie später wieder zurück.' },
            { id: 'c', text: 'Gäste erhalten die Verpackung kostenlos, dürfen sie aber nur einmal nutzen.' },
          ],
          correctOption: 'b',
          explanation:
            'Paragraph 4 states guests receive a sturdy box for a small deposit ("gegen einen kleinen Pfandbetrag") and return it afterward at participating businesses.',
        },
        {
          itemNumber: 10,
          prompt: 'Welches Fazit ziehen Fachleute für die Zukunft des Fastfoods?',
          options: [
            { id: 'a', text: 'Fastfood bleibt bestehen, wird sich aber stärker an Kundenwünsche anpassen.' },
            { id: 'b', text: 'Klassische Restaurants werden innerhalb weniger Jahre komplett verschwinden.' },
            { id: 'c', text: 'Täglich auswärts zu essen kostet bald weniger als regelmäßiges Selbstkochen.' },
          ],
          correctOption: 'a',
          explanation:
            'Paragraph 5 concludes that fast food will not disappear, but will keep adapting while the boundary between quick snack shop and healthy restaurant blurs. Self-cooking remains cheaper.',
        },
      ],
    },

    // =========================================================================
    // LESEVERSTEHEN TEIL 3 (Aufgaben 11–20) — exactly TWO 'x' items (12 & 17)
    // =========================================================================
    lv3: {
      instruction: ME_LV3_INSTRUCTION_FULL,
      ads: [
        {
          id: 'a',
          title: 'Fahrradwerkstatt „Kettenreaktion“',
          body: 'Schnelle Reparatur aller Fahrradtypen – von Citybikes bis E-Bikes. Reifenwechsel, Bremsenservice und Inspektion meist noch am selben Tag. Verkauf von gebrauchten Rädern mit Garantie.',
          contact: 'Lindenstraße 28, Mo–Fr 9.00–18.30 Uhr, Sa 9.00–13.00 Uhr',
        },
        {
          id: 'b',
          title: 'Italienisch intensiv im Abendkurs',
          body: 'Lernen Sie Italienisch für Beruf und Urlaub in kleinen Gruppen (max. 8 Personen). Niveau A2/B1. Start: nächster Dienstag, jeweils dienstags und donnerstags von 18.30 bis 20.00 Uhr.',
          contact: 'Sprachenhaus Süd, Tel. 0711 / 482910',
        },
        {
          id: 'c',
          title: 'Kindergeburtstag auf dem Bauernhof',
          body: 'Ein unvergesslicher Nachmittag für Kinder von 5 bis 10 Jahren! Ponys striegeln, Tiere füttern, Stockbrot am Lagerfeuer und Schatzsuche auf der Wiese. Betreuung durch unser Hof-Team inklusive.',
          contact: 'Sonnenhof Meier, www.sonnenhof-meier.de',
        },
        {
          id: 'd',
          title: 'Spanisch für den Urlaub – Wochenend-Workshop',
          body: 'In nur zwei Tagen lernen Sie die wichtigsten Sätze für Hotel, Restaurant und Einkauf in Spanien. Keine Vorkenntnisse nötig. Samstag und Sonntag jeweils 10.00–15.00 Uhr.',
          contact: 'VHS Zentrum, Kurs-Nr. 418',
        },
        {
          id: 'e',
          title: 'Helle 2-Zimmer-Wohnung mit Balkon',
          body: 'Ruhige Dachgeschosswohnung (58 m²), Aufzug vorhanden, Einbauküche, Kellerabteil. Gute Busanbindung zum Bahnhof (8 Min.). Warmmiete 790 €, keine Haustiere erlaubt.',
          contact: 'Anfragen unter: wohnen-west@postmail.de',
        },
        {
          id: 'f',
          title: 'Flughafentransfer rund um die Uhr',
          body: 'Wir bringen Sie sicher und pünktlich zum Flughafen und holen Sie bei Ihrer Rückkehr wieder ab. Großraumfahrzeuge für bis zu 7 Personen mit viel Gepäck. Festpreise auf Anfrage.',
          contact: 'Mobil-Shuttle, Tel. 0171 / 9045123',
        },
        {
          id: 'g',
          title: 'Klavierunterricht für Erwachsene',
          body: 'Erfahrene Musikpädagogin bietet Einzelunterricht für Anfänger und Wiedereinsteiger. Flexible Terminvereinbarung, auch vormittags. Eigenes Instrument zu Hause von Vorteil, aber nicht Pflicht.',
          contact: 'Clara Lindner, Tel. 0711 / 663201',
        },
        {
          id: 'h',
          title: 'Günstige Umzugskartons & Transporter mieten',
          body: 'Alles für Ihren Umzug in Eigenregie: stabile Kartons, Klebeband und Kleintransporter ab 49 € pro Tag. Ohne Fahrer – Führerschein Klasse B genügt.',
          contact: 'Mietbox GmbH, Industriestraße 5',
        },
        {
          id: 'i',
          title: 'Senioren-Smartphone-Treff im Stadtteilhaus',
          body: 'Fragen zu WhatsApp, Fotos, Fahrplan-App oder Online-Sicherheit? Unsere ehrenamtlichen Helfer erklären alles in Ruhe und kostenlos. Jeden Mittwoch von 14.30 bis 16.30 Uhr. Keine Anmeldung nötig.',
          contact: 'Stadtteilhaus Nord, Raum 2',
        },
        {
          id: 'j',
          title: 'Gebrauchtes Sofa & Esstisch zu verschenken',
          body: 'Wegen Wohnungsauflösung geben wir ein dunkelblaues Dreisitzer-Sofa und einen Massivholztisch mit vier Stühlen kostenlos ab. Nur an Selbstabholer bis kommenden Sonntag!',
          contact: 'Tel. 0152 / 7743890',
        },
        {
          id: 'k',
          title: 'Ferienbetreuung für Schulkinder (Osterferien)',
          body: 'Basteln, Ausflüge in den Zoo und Sport in der Turnhalle für Kinder von 6 bis 12 Jahren. Betreuung Montag bis Freitag von 8.00 bis 16.00 Uhr inklusive warmem Mittagessen.',
          contact: 'Jugendclub Mitte, Anmeldung: info@jugendclub-mitte.de',
        },
        {
          id: 'l',
          title: 'Tierpension „Pfotenglück“',
          body: 'Sie fahren in den Urlaub? Wir betreuen Ihren Hund oder Ihre Katze liebevoll in großen Ausläufen und ruhigen Katzenzimmern. Auch tageweise Betreuung am Wochenende möglich.',
          contact: 'Waldweg 14, Tel. 0711 / 882144',
        },
      ],
      items: [
        {
          itemNumber: 11,
          text: 'Ihre siebenjährige Tochter hat bald Geburtstag und liebt Tiere. Sie suchen ein schönes Fest im Freien mit Programm.',
          correctOption: 'c',
          explanation:
            'Ad (c) offers kids’ birthday parties for ages 5–10 on a farm with pony grooming, animal feeding, campfire bread, and a treasure hunt.',
        },
        {
          itemNumber: 12,
          text: 'Sie möchten am Wochenende eine große, schwere Wohnwand abholen und suchen eine Firma mit starken Helfern, die die Möbel für Sie tragen.',
          correctOption: 'x',
          explanation:
            'No matching ad! Ad (h) only rents vans without a driver or moving helpers ("ohne Fahrer", "in Eigenregie"), and Ad (j) is giving away furniture for self-pickup.',
        },
        {
          itemNumber: 13,
          text: 'Sie haben als Kind einmal Klavier gespielt und möchten jetzt nach der Arbeit wieder Unterricht nehmen – am liebsten allein mit einer Lehrerin.',
          correctOption: 'g',
          explanation:
            'Ad (g) provides individual piano lessons for adult beginners and returning players ("Wiedereinsteiger").',
        },
        {
          itemNumber: 14,
          text: 'Die Bremsen an Ihrem E-Bike funktionieren nicht mehr richtig und Sie brauchen möglichst noch heute eine Reparatur.',
          correctOption: 'a',
          explanation:
            'Ad (a) repairs all bike types including e-bikes, explicitly mentioning brake service usually completed the same day.',
        },
        {
          itemNumber: 15,
          text: 'In den nächsten Osterferien müssen beide Eltern arbeiten. Sie suchen ein Tagesprogramm mit Essen für Ihren neunjährigen Sohn.',
          correctOption: 'k',
          explanation:
            'Ad (k) offers Easter holiday childcare for ages 6–12 from 8:00 to 16:00 including a warm lunch.',
        },
        {
          itemNumber: 16,
          text: 'Sie wohnen allein, besitzen kein Haustier und suchen eine ruhige Wohnung mit Balkon, die man bequem mit dem Lift erreicht.',
          correctOption: 'e',
          explanation:
            'Ad (e) is a quiet 2-room apartment with a balcony and elevator ("Aufzug vorhanden"), ideal since pets are not allowed.',
        },
        {
          itemNumber: 17,
          text: 'Ihre Mutter spricht noch gar kein Spanisch und möchte das Land in einem Sprachkurs direkt in Madrid kennenlernen.',
          correctOption: 'x',
          explanation:
            'No matching ad! Ad (d) is a weekend Spanish workshop held locally at the VHS Zentrum, not a language trip in Madrid.',
        },
        {
          itemNumber: 18,
          text: 'Ihr Großvater hat ein neues Handy bekommen und möchte kostenlos lernen, wie man Nachrichten schreibt und Zugzeiten sucht.',
          correctOption: 'i',
          explanation:
            'Ad (i) is a free smartphone help session for seniors covering WhatsApp, photos, and timetable apps ("Fahrplan-App").',
        },
        {
          itemNumber: 19,
          text: 'Sie haben schon Grundkenntnisse in Italienisch und möchten unter der Woche abends in einer kleinen Gruppe weitermachen.',
          correctOption: 'b',
          explanation:
            'Ad (b) is an A2/B1 evening Italian course on Tuesdays and Thursdays in a small group of up to 8 learners.',
        },
        {
          itemNumber: 20,
          text: 'Sie fliegen für zehn Tage nach Portugal und suchen einen zuverlässigen Platz für Ihre Katze während Ihrer Abwesenheit.',
          correctOption: 'l',
          explanation:
            'Ad (l) is a pet boarding house ("Tierpension") offering quiet rooms for cats while owners are on vacation.',
        },
      ],
    },

    // =========================================================================
    // SPRACHBAUSTEINE TEIL 1 (Aufgaben 21–30)
    // =========================================================================
    sb1: {
      instruction: ME_SB1_INSTRUCTION_FULL,
      textTitle: 'Urlaub über den Wolken',
      paragraphs: [
        'Liebe Katja,',
        'gestern Abend habe ich eine tolle Sendung über Reisen in der Zukunft gesehen und musste sofort an dich denken! Weißt du noch, wie wir früher davon geträumt haben, einmal ins All zu fliegen? Mehrere Ingenieure sagten, dass touristische Flüge um die Erde vielleicht schon in zwanzig Jahren möglich sein [[21]].',
        'Stell [[22]] mal vor: Statt nach Mallorca zu fliegen, steigen wir in ein kleines Raumschiff und blicken einfach auf die blauen Ozeane hinunter! Im Moment ist das natürlich noch viel zu teuer. Experten meinen aber, dass die Tickets günstiger werden, [[23]] mehr private Firmen solche Flüge anbieten.',
        'Ein bisschen nervös wäre ich schon. Ich weiß nicht, ob ich mich in der Schwerelosigkeit wohlfühlen [[24]], weil mir sogar auf großen Schiffen manchmal schlecht wird. Aber die Aussicht wäre sicher traumhaft!',
        'Danach habe ich sofort nach Fotos [[25]] Weltraumstation gesucht. Verrückt, wie klein Städte von oben aussehen! Der Astronom, [[26]] Interview ich am besten fand, sagte, dass Reisende nach so einem Flug anders über unsere Erde denken.',
        'Bevor wir überhaupt [[27]] denken, eine Reise ins All zu buchen, sollten wir erst einen normalen Ausflug planen! Wie wäre es im Mai mit einer Wanderung? Ich habe eine Hütte gefunden, in [[28]] wir zwei Nächte bleiben könnten. Sag mir bald Bescheid, [[29]] du Zeit hast. Dann kümmere ich mich sofort [[30]] die Reservierung.',
        'Liebe Grüße\nPetra',
      ],
      items: [
        {
          itemNumber: 21,
          options: [
            { id: 'a', text: 'werden' },
            { id: 'b', text: 'wurden' },
            { id: 'c', text: 'worden' },
          ],
          correctOption: 'a',
          explanation:
            'Future tense (Futur I) with "vielleicht schon in zwanzig Jahren" requires "werden" as the finite verb at the end: "möglich sein werden".',
        },
        {
          itemNumber: 22,
          options: [
            { id: 'a', text: 'dich' },
            { id: 'b', text: 'dir' },
            { id: 'c', text: 'du' },
          ],
          correctOption: 'b',
          explanation:
            'The fixed phrase "sich etwas vorstellen" (to imagine something) requires a dative reflexive pronoun: "Stell dir mal vor!"',
        },
        {
          itemNumber: 23,
          options: [
            { id: 'a', text: 'sobald' },
            { id: 'b', text: 'obwohl' },
            { id: 'c', text: 'trotzdem' },
          ],
          correctOption: 'a',
          explanation:
            'Logically, ticket prices drop as soon as more private firms offer flights ("sobald"). "Obwohl" means although (wrong contrast) and "trotzdem" does not send the verb to the end.',
        },
        {
          itemNumber: 24,
          options: [
            { id: 'a', text: 'werde' },
            { id: 'b', text: 'würde' },
            { id: 'c', text: 'wäre' },
          ],
          correctOption: 'b',
          explanation:
            'A hypothetical feeling ("Ein bisschen nervös wäre ich...") calls for Konjunktiv II with an infinitive: "wohlfühlen würde".',
        },
        {
          itemNumber: 25,
          options: [
            { id: 'a', text: 'der' },
            { id: 'b', text: 'die' },
            { id: 'c', text: 'den' },
          ],
          correctOption: 'a',
          explanation:
            '"die Weltraumstation" is feminine, and "Fotos der Weltraumstation" uses the genitive singular article "der".',
        },
        {
          itemNumber: 26,
          options: [
            { id: 'a', text: 'der' },
            { id: 'b', text: 'dessen' },
            { id: 'c', text: 'deren' },
          ],
          correctOption: 'b',
          explanation:
            'Possessive relative pronoun referring to masculine singular "Der Astronom": "dessen Interview" (whose interview).',
        },
        {
          itemNumber: 27,
          options: [
            { id: 'a', text: 'darüber' },
            { id: 'b', text: 'dafür' },
            { id: 'c', text: 'daran' },
          ],
          correctOption: 'c',
          explanation:
            'Fixed verb-preposition pairing "denken an + Akkusativ" turns into the pronominal adverb "daran" before an infinitive clause: "daran denken, eine Reise zu buchen".',
        },
        {
          itemNumber: 28,
          options: [
            { id: 'a', text: 'die' },
            { id: 'b', text: 'der' },
            { id: 'c', text: 'dem' },
          ],
          correctOption: 'b',
          explanation:
            '"die Hütte" is feminine; staying INSIDE a place ("wo?") triggers dative after "in": "in der wir zwei Nächte bleiben könnten".',
        },
        {
          itemNumber: 29,
          options: [
            { id: 'a', text: 'wenn' },
            { id: 'b', text: 'dass' },
            { id: 'c', text: 'ob' },
          ],
          correctOption: 'c',
          explanation:
            'Indirect yes/no question after "Sag mir doch bald Bescheid": "ob du ... Zeit hast" (whether/if you have time).',
        },
        {
          itemNumber: 30,
          options: [
            { id: 'a', text: 'für' },
            { id: 'b', text: 'über' },
            { id: 'c', text: 'um' },
          ],
          correctOption: 'c',
          explanation:
            'Fixed verb-preposition pairing: "sich kümmern um + Akkusativ" ("ich kümmere mich sofort um die Reservierung").',
        },
      ],
    },

    // =========================================================================
    // SPRACHBAUSTEINE TEIL 2 (Aufgaben 31–40)
    // =========================================================================
    sb2: {
      instruction: ME_SB2_INSTRUCTION_FULL,
      textTitle: 'Anfrage: Winterurlaub in Tirol',
      paragraphs: [
        'Sehr geehrte Damen und Herren,',
        'auf Ihrer Internetseite habe ich Ihr Angebot für eine Skiwoche im Februar entdeckt, das mir sehr gut [[31]]. Deshalb möchte ich mich heute mit einigen Fragen an Sie wenden.',
        'Mein Mann und ich [[32]] gern vom 14. bis 21. Februar ein ruhiges Doppelzimmer mit Balkon und Halbpension buchen. Ist in diesem Zeitraum noch etwas frei? Auf den Fotos wirkt Ihr Haus sehr gemütlich, und besonders der Wellnessbereich hat uns [[33]].',
        'Da wir ohne Auto mit der Bahn anreisen, wollten wir außerdem fragen, ob Sie einen Abholservice vom Bahnhof [[34]]. Falls das möglich ist, würden wir Ihnen unsere genaue Ankunftszeit rechtzeitig [[35]].',
        'Ein weiterer wichtiger Punkt ist der Skipass: Ist die Karte für die Bergbahnen im Paketpreis [[36]] enthalten, oder muss man sie extra an der Talstation kaufen? Zudem wäre ich Ihnen sehr dankbar, wenn Sie uns mitteilen könnten, [[37]] es direkt im Hotel einen Skiverleih gibt.',
        'Mein Mann ist Anfänger und würde gern an einem Kurs teilnehmen. Haben Sie vielleicht eine Empfehlung für eine gute Skischule in der [[38]]? Über ein unverbindliches schriftliches Angebot mit allen Kosten [[39]] ich mich sehr freuen.',
        'Vielen Dank im [[40]] für Ihre Mühe und eine baldige Antwort.',
        'Mit freundlichen Grüßen\nMartin Scholz',
      ],
      wordBank: [
        { id: 'a', word: 'ob' },
        { id: 'b', word: 'Nähe' },
        { id: 'c', word: 'gefällt' },
        { id: 'd', word: 'würden' },
        { id: 'e', word: 'schon' },
        { id: 'f', word: 'mitteilen' },
        { id: 'g', word: 'anbieten' },
        { id: 'h', word: 'würde' },
        { id: 'i', word: 'Voraus' },
        { id: 'j', word: 'überzeugt' },
        { id: 'k', word: 'behalten' },
        { id: 'l', word: 'dass' },
        { id: 'm', word: 'begeistern' },
        { id: 'n', word: 'Ferne' },
        { id: 'o', word: 'später' },
      ],
      items: [
        {
          itemNumber: 31,
          correctOption: 'c',
          explanation:
            'Singular subject "das" (referring to "Ihr Angebot") requires the 3rd-person singular present verb "gefällt" ("das mir sehr gut gefällt").',
        },
        {
          itemNumber: 32,
          correctOption: 'd',
          explanation:
            'Plural subject "Mein Mann und ich" needs plural Konjunktiv II "würden" + infinitive "buchen".',
        },
        {
          itemNumber: 33,
          correctOption: 'j',
          explanation:
            'After "hat uns ..." (Perfekt), we need a past participle meaning convinced/impressed: "überzeugt". (The distractor "begeistern" is an infinitive, not a past participle, so it does not fit grammatically.)',
        },
        {
          itemNumber: 34,
          correctOption: 'g',
          explanation:
            '"einen Abholservice ... anbieten" (to offer a pickup service) matches the plural subject "Sie" (formal).',
        },
        {
          itemNumber: 35,
          correctOption: 'f',
          explanation:
            'After "würden wir Ihnen ... rechtzeitig", we need the infinitive "mitteilen" (to let someone know / inform).',
        },
        {
          itemNumber: 36,
          correctOption: 'e',
          explanation:
            '"schon enthalten" (already included) is the natural adverb before the past participle "enthalten".',
        },
        {
          itemNumber: 37,
          correctOption: 'a',
          explanation:
            'Indirect yes/no question: "mitteilen könnten, ob es direkt im Hotel einen Skiverleih gibt" (whether there is a ski rental).',
        },
        {
          itemNumber: 38,
          correctOption: 'b',
          explanation:
            'Fixed prepositional phrase: "in der Nähe" (nearby / in the vicinity).',
        },
        {
          itemNumber: 39,
          correctOption: 'h',
          explanation:
            'Singular subject "ich" requires Konjunktiv II "würde": "würde ich mich sehr freuen".',
        },
        {
          itemNumber: 40,
          correctOption: 'i',
          explanation:
            'Standard formal email closing formula: "Vielen Dank im Voraus" (Thank you in advance).',
        },
      ],
    },

    // =========================================================================
    // HÖRVERSTEHEN TEIL 1 (Aufgaben 41–45)
    // =========================================================================
    hv1: {
      instruction: ME_HV1_INSTRUCTION_FULL,
      maxPlaysStrict: 1,
      audioUrl: '/audio/me-mt2-hv1.m4a',
      transcript: [
        'Moderator: Willkommen bei unserer Straßenumfrage zum Thema „Wie sieht Ihr ideales Zuhause aus und wie wichtig ist gute Nachbarschaft?“ Hören Sie fünf Meinungen.',
        'Sprecherin 1 (Aufgabe 41): Also, für mich muss eine Wohnung vor allem hell sein. Ich brauche kein riesiges Wohnzimmer, aber große Fenster und einen kleinen Balkon für meine Kräuter. Außerdem möchte ich mein Auto gar nicht jeden Tag benutzen müssen – eine Straßenbahnhaltestelle in fünf Minuten Entfernung ist mir deshalb viel wichtiger als ein eigener Parkplatz.',
        'Sprecher 2 (Aufgabe 42): Früher wohnte ich mitten in der Altstadt, da hatte ich alles direkt vor der Tür. Aber seit zwei Jahren lebe ich mit meiner Frau in einem kleinen Haus am Stadtrand. Klar, der Weg zur Arbeit dauert jetzt zwanzig Minuten länger, aber die Ruhe am Abend und der kleine Garten sind für uns unbezahlbar. Zurück ins Zentrum möchte ich sicher nicht mehr.',
        'Sprecherin 3 (Aufgabe 43): Gute Nachbarn machen für mich ein Viertel erst lebenswert. In unserem Haus gibt es eine gemeinsame Chatgruppe, über die wir Pakete annehmen oder uns Werkzeug leihen. Einmal im Sommer stellen wir Tische in den Hof und grillen zusammen. Man muss nicht mit allen beste Freunde sein, aber ein freundliches „Hallo“ im Treppenhaus ist mir extrem wichtig.',
        'Sprecher 4 (Aufgabe 44): Ich arbeite drei Tage die Woche von zu Hause aus. Deswegen träume ich von einer Wohnung mit einem eigenen Arbeitszimmer, dessen Tür ich abends schließen kann. Momentan steht mein Schreibtisch noch im Schlafzimmer, und das stört mich ziemlich. Eine ruhige Umgebung wäre schön, aber ein Aufzug ist mir eigentlich egal – ich laufe gern Treppen.',
        'Sprecherin 5 (Aufgabe 45): Wenn ich mir etwas wünschen könnte, würde ich in einem Mehrgenerationenhaus wohnen. Ich finde es wunderbar, wenn Familien mit Kindern, Studierende und ältere Menschen unter einem Dach leben und sich im Alltag unterstützen. Die Jüngeren helfen beim Einkaufen, und die Älteren passen vielleicht mal eine Stunde auf ein Kind auf. Leider gibt es solche Projekte in unserer Stadt noch viel zu selten.',
      ].join('\n\n'),
      items: [
        {
          itemNumber: 41,
          speaker: 'Sprecherin 1',
          statement: 'Ein eigener Parkplatz ist für die Sprecherin wichtiger als gute Verkehrsverbindungen.',
          correctOption: 'F',
          explanation:
            'She says the exact opposite: a tram stop within five minutes is MUCH more important to her than having her own parking space.',
        },
        {
          itemNumber: 42,
          speaker: 'Sprecher 2',
          statement: 'Der Sprecher ist mit seinem Umzug an den Stadtrand sehr zufrieden.',
          correctOption: 'R',
          explanation:
            'Although the commute is 20 minutes longer, he calls the quiet evenings and small garden priceless and definitely does not want to move back downtown.',
        },
        {
          itemNumber: 43,
          speaker: 'Sprecherin 3',
          statement: 'Die Sprecherin hilft sich mit ihren Nachbarn im Alltag und feiert manchmal mit ihnen.',
          correctOption: 'R',
          explanation:
            'Neighbors accept parcels and lend tools via a chat group, and once every summer they barbecue together in the courtyard.',
        },
        {
          itemNumber: 44,
          speaker: 'Sprecher 4',
          statement: 'Der Sprecher hat bereits ein getrenntes Arbeitszimmer in seiner jetzigen Wohnung.',
          correctOption: 'F',
          explanation:
            'He dreams of having a separate study — currently his desk is still in his bedroom ("Momentan steht mein Schreibtisch noch im Schlafzimmer").',
        },
        {
          itemNumber: 45,
          speaker: 'Sprecherin 5',
          statement: 'In ihrer Stadt gibt es bereits sehr viele Mehrgenerationenhäuser.',
          correctOption: 'F',
          explanation:
            'She regrets that such multigenerational housing projects are still far too rare in her city ("noch viel zu selten").',
        },
      ],
    },

    // =========================================================================
    // HÖRVERSTEHEN TEIL 2 (Aufgaben 46–55) — 3-speaker family debate
    // =========================================================================
    hv2: {
      instruction: ME_HV2_INSTRUCTION,
      maxPlaysStrict: 2,
      audioUrl: '/audio/me-mt2-hv2.m4a',
      transcript: [
        'Vater: So, ihr beiden, es ist Mitte Mai und wir sollten langsam entscheiden, wohin wir in den Sommerferien fahren. Ich habe gestern Prospekte vom Reisebüro mitgebracht. Mein Vorschlag wäre zwei Wochen Wandern in Südtirol. Frische Bergluft, leckeres Essen und endlich mal Ruhe!',
        'Mutter: Ach, Thomas, wandern waren wir doch schon im letzten Jahr im Allgäu! Wenn ich ehrlich bin, möchte ich diesen Sommer einfach mal am Meer liegen, schwimmen und nicht jeden Morgen um sieben Uhr die Wanderschuhe anziehen.',
        'Sohn: Da bin ich total bei Mama! Berge im Sommer sind mir echt zu langweilig. Und außerdem will ich nicht jeden Tag mit euch durch den Wald laufen. Wie wäre es mit Spanien oder Griechenland? Am besten ein Hotel direkt am Strand.',
        'Vater: Moment mal, Jonas, vergiss nicht, wie heiß es im August in Südspanien ist. Letztes Mal haben wir dort fast vierzig Grad gehabt, da konnte man nachmittags überhaupt nichts unternehmen. Außerdem sind die Flüge in den Ferien extrem teuer geworden.',
        'Mutter: Da hat dein Vater nicht ganz unrecht. Fliegen müssen wir ja nicht unbedingt. Wir könnten mit dem Auto an die Ostsee fahren oder nach Kroatien. An der Ostsee ist das Wasser zwar etwas kühler, aber die Strände sind wunderschön und die Fahrt dauert nicht so lange.',
        'Sohn: Ostsee klingt nicht schlecht, wenn wir dort auch mal etwas anderes machen können als nur im Strandkorb sitzen. Gibt es da einen Surf-Kurs oder so etwas? Letztes Jahr wollte mein Kumpel Paul ja auch mitfahren, weißt du noch?',
        'Vater: Ja, daran erinnere ich mich. Aber Pauls Eltern machen diesmal im Juli Urlaub, und wir können erst in den ersten zwei Augustwochen fahren, weil ich vorher noch ein wichtiges Projekt in der Firma abschließen muss.',
        'Mutter: Schade für Paul, aber dann könnten wir doch in Kroatien schauen. In Istrien gibt es tolle Ferienwohnungen mit Klimaanlage und Pool. Und die Fahrt von hier sind ungefähr sieben Stunden, wenn wir sehr früh morgens losfahren.',
        'Sohn: Oh ja, Kroatien! Ein Kumpel aus meiner Klasse war dort und meinte, das Wasser ist superklar und man kann gut schnorcheln. Aber gibt es in der Ferienwohnung auch gutes WLAN? Sonst drehe ich abends durch.',
        'Vater: Nun übertreib mal nicht, Jonas! Aber gut, ein vernünftiges Internet brauchen wir sowieso, schon allein um Ausflüge zu planen. Was ich an einer Ferienwohnung mag: Wir müssen nicht jeden Abend teuer ins Restaurant gehen, sondern können selbst kochen oder auf dem Balkon grillen.',
        'Mutter: Genau, und wenn wir erst Anfang August fahren, sind die meisten deutschen Ferienwohnungen zwar schon voll, aber vielleicht finden wir noch ein kleines Haus mit zwei Schlafzimmern. Ich schaue heute Abend gleich auf den Buchungsportalen nach.',
        'Vater: Einverstanden – unter einer Bedingung: Wir machen mindestens zwei Tagesausflüge ins Landesinnere oder in eine alte Hafenstadt, damit wir nicht nur am Strand liegen.',
        'Sohn: Okay, deal! Hafenstädte finde ich sogar ziemlich cool, solange es dort gutes Eis gibt. Und einen Tag will ich unbedingt ein Kajak mieten.',
        'Mutter: Super, dann sind wir uns ja fast einig! Ich suche drei Angebote in Istrien raus und wir setzen uns morgen nach dem Abendessen noch einmal zusammen und buchen fest.',
        'Vater: Perfekt. Ach, und diesmal nehmen wir wirklich nicht zu viele Koffer mit – unser Kofferraum ist letztes Jahr schon fast geplatzt!',
      ].join('\n'),
      items: [
        {
          itemNumber: 46,
          statement: 'Der Vater schlägt zuerst einen Wanderurlaub in Südtirol vor.',
          correctOption: 'R',
          explanation:
            'The father opens by proposing two weeks of hiking in South Tyrol ("zwei Wochen Wandern in Südtirol").',
        },
        {
          itemNumber: 47,
          statement: 'Die Mutter war im letzten Sommer ebenfalls am Meer im Urlaub.',
          correctOption: 'F',
          explanation:
            'She says they went hiking in the Allgäu last year ("wandern waren wir doch schon im letzten Jahr im Allgäu") and now wants the sea.',
        },
        {
          itemNumber: 48,
          statement: 'Jonas findet den Vorschlag seines Vaters langweilig und wünscht sich einen Strandurlaub.',
          correctOption: 'R',
          explanation:
            'Jonas agrees with his mother, says mountains in summer are too boring, and suggests Spain or Greece right by the beach.',
        },
        {
          itemNumber: 49,
          statement: 'Der Vater möchte wegen der niedrigen Preise unbedingt nach Südspanien fliegen.',
          correctOption: 'F',
          explanation:
            'He opposes flying to southern Spain because August temperatures hit nearly 40 °C and holiday flights have become extremely expensive.',
        },
        {
          itemNumber: 50,
          statement: 'Die Familie kann bereits im Juli gemeinsam in den Urlaub fahren.',
          correctOption: 'F',
          explanation:
            'The father says they can only travel in the first two weeks of August because he has to finish a work project first.',
        },
        {
          itemNumber: 51,
          statement: 'Die Mutter möchte in Istrien am liebsten in einem großen All-inclusive-Hotel übernachten.',
          correctOption: 'F',
          explanation:
            'She suggests holiday apartments ("Ferienwohnungen") with air conditioning and a pool — not an all-inclusive hotel.',
        },
        {
          itemNumber: 52,
          statement: 'Die Fahrt mit dem Auto nach Istrien dauert etwa sieben Stunden.',
          correctOption: 'R',
          explanation:
            'The mother estimates roughly seven hours by car if they leave very early in the morning.',
        },
        {
          itemNumber: 53,
          statement: 'Der Vater findet es praktisch, dass man in einer Ferienwohnung auch selbst kochen kann.',
          correctOption: 'R',
          explanation:
            'He likes not having to eat at expensive restaurants every night and being able to cook or grill on the balcony.',
        },
        {
          itemNumber: 54,
          statement: 'Jonas ist einverstanden, auch alte Hafenstädte zu besuchen.',
          correctOption: 'R',
          explanation:
            'Jonas replies "Okay, deal! Hafenstädte finde ich sogar ziemlich cool" as long as there is good ice cream.',
        },
        {
          itemNumber: 55,
          statement: 'Die Familie hat die Reise noch während dieses Gesprächs fest gebucht.',
          correctOption: 'F',
          explanation:
            'They haven’t booked yet: the mother will search for three offers tonight and they will decide and book tomorrow after dinner.',
        },
      ],
    },

    // =========================================================================
    // HÖRVERSTEHEN TEIL 3 (Aufgaben 56–60)
    // =========================================================================
    hv3: {
      instruction: ME_HV3_INSTRUCTION_FULL,
      maxPlaysStrict: 2,
      audioUrl: '/audio/me-mt2-hv3.m4a',
      transcript: [
        'Text 1 (Aufgabe 56): Und nun das Wetter für Süddeutschland am kommenden Wochenende: Am Samstag ist es im Norden Bayerns und in Baden-Württemberg meist sonnig bei angenehmen 23 bis 26 Grad. Direkt an den Alpen ziehen am Nachmittag jedoch dunkle Wolken auf, und gegen Abend sind dort einzelne kräftige Gewitter möglich. Der Sonntag bringt dann überall wieder freundliches und trockenes Ausflugswetter.',
        'Text 2 (Aufgabe 57): Liebe Fahrgäste, eine wichtige Durchsage zum S-Bahn-Verkehr: Wegen eines umgestürzten Baumes auf den Gleisen ist die Strecke der Linie S4 zwischen Westkreuz und Neuberg derzeit gesperrt. Es fahren Ersatzbusse im Viertelstundentakt direkt vor dem Bahnhofsvorplatz. Bitte rechnen Sie mit einer Verspätung von etwa zwanzig Minuten. Wir informieren Sie, sobald die Strecke wieder frei ist.',
        'Text 3 (Aufgabe 58): Gute Nachrichten aus dem Naturpark Hochwald: Wie die Parkverwaltung heute mitteilte, leben in den geschützten Wäldern inzwischen wieder mehr als dreißig wilde Luchse – so viele wie seit fünfzig Jahren nicht mehr. Für Besucher werden ab dem kommenden Monat jeden Samstag geführte Wanderungen angeboten, bei denen Ranger über die Tiere berichten. Eine Anmeldung auf der Website des Parks ist erforderlich.',
        'Text 4 (Aufgabe 59): Liebe Gäste aus unserer Partnerstadt Lyon, herzlich willkommen hier im Rathaus! Wir freuen uns sehr, dass Sie die lange Zugreise auf sich genommen haben, um unser diesjähriges Stadtfest mitzufeiern. Bevor wir um 15 Uhr den gemeinsamen Rundgang durch die Altstadt beginnen, laden wir Sie herzlich zu Kaffee, Kuchen und kühlen Getränken in den kleinen Festsaal im ersten Stock ein.',
        'Text 5 (Aufgabe 60): Hallo Sabine, hier ist Martin. Schön, dass du es heute Abend zum Essen schaffst! Es ist ganz leicht zu finden: Wenn du am Bahnhof aussteigst, gehst du links die Bahnhofstraße entlang bis zur großen Ampel. Dort biegst du rechts in die Kastanienallee ein. Nach ungefähr zweihundert Metern siehst du eine Bäckerei auf der linken Seite – direkt dahinter liegt der Parkweg. Meine Hausnummer ist die 18, im zweiten Stock. Bis nachher!',
      ].join('\n\n'),
      items: [
        {
          itemNumber: 56,
          speaker: 'Wetterbericht',
          statement: 'Am Sonntag soll es in ganz Süddeutschland trocken und freundlich bleiben.',
          correctOption: 'R',
          explanation:
            'While Saturday evening may bring thunderstorms near the Alps, Sunday brings pleasant, dry weather everywhere ("überall wieder freundliches und trockenes Ausflugswetter").',
        },
        {
          itemNumber: 57,
          speaker: 'Durchsage S-Bahn',
          statement: 'Wegen Bauarbeiten fahren auf der Linie S4 heute überhaupt keine Busse oder Bahnen.',
          correctOption: 'F',
          explanation:
            'Two details are wrong: the disruption is caused by a fallen tree (not roadworks), and replacement buses run every 15 minutes.',
        },
        {
          itemNumber: 58,
          speaker: 'Nachrichten',
          statement: 'Wer an einer geführten Wanderung im Naturpark teilnehmen möchte, muss sich vorher anmelden.',
          correctOption: 'R',
          explanation:
            'The announcement explicitly states that advance registration on the park website is required ("Eine Anmeldung ... ist erforderlich").',
        },
        {
          itemNumber: 59,
          speaker: 'Begrüßung',
          statement: 'Die Gäste aus Lyon gehen zuerst durch die Altstadt und bekommen danach Kaffee.',
          correctOption: 'F',
          explanation:
            'Order reversed! BEFORE the 15:00 old-town tour begins, guests are invited upstairs for coffee, cake, and cold drinks.',
        },
        {
          itemNumber: 60,
          speaker: 'Anrufbeantworter',
          statement: 'Martins Wohnung befindet sich in der Nähe einer Bäckerei im Parkweg 18.',
          correctOption: 'R',
          explanation:
            'After 200 m down Kastanienallee there is a bakery on the left; Parkweg starts directly behind it, and Martin lives at number 18, second floor.',
        },
      ],
    },

    // =========================================================================
    // SCHRIFTLICHER AUSDRUCK (Brief an Daniel)
    // =========================================================================
    sa: {
      scenarioTitle: 'Alltagsstress & Zeit für Freunde (Daniel)',
      senderName: 'Daniel',
      senderSubject: 'Endlich wieder mal melden!',
      incomingMessage:
        'Köln, den 12. Mai\n\nLiebe/r ...,\n\ntut mir echt leid, dass ich mich so lange nicht gemeldet habe! In den letzten Monaten war bei mir einfach wahnsinnig viel los. In der Firma hatten wir ein großes Projekt mit vielen Überstunden, und gleichzeitig war meine kleine Tochter häufig krank, sodass meine Frau und ich kaum eine ruhige Minute hatten. Abends bin ich meistens nur noch todmüde aufs Sofa gefallen.\n\nJetzt wird es endlich wieder etwas entspannter, und ich habe mich gefragt, wie es dir eigentlich geht! Erzähl doch mal, was bei dir beruflich und privat gerade so passiert.\n\nAußerdem hätte ich riesige Lust, dass wir uns bald mal wieder persönlich treffen – vielleicht auf einen Kaffee oder ein gemeinsames Abendessen am Wochenende? Ich würde mich wirklich sehr freuen!\n\nBis hoffentlich ganz bald!\nLiebe Grüße\nDaniel',
      instruction:
        'Antworten Sie Ihrem Freund Daniel. Schreiben Sie in Ihrer E-Mail / Ihrem Brief etwas zu allen vier Punkten:',
      leitpunkte: [
        'wie Sie auf Daniels Stress in Arbeit und Familie reagieren',
        'was bei Ihnen selbst in den letzten Wochen los war',
        'wie Sie im Alltag selbst am besten abschalten und Stress abbauen',
        'wann und wo Sie sich mit Daniel treffen möchten',
      ],
      closingNote:
        'Vergessen Sie Datum, Anrede, eine passende Einleitung und einen passenden Schluss nicht. Schreiben Sie etwa 120–180 Wörter.',
      register: 'informal',
      targetWordsMin: 120,
      targetWordsMax: 180,
      sampleResponse:
        'Bonn, den 15. Mai\n\nLieber Daniel,\n\nvielen Dank für deine liebe Mail! Ich habe mich riesig gefreut, endlich wieder von dir zu hören. Mach dir bitte überhaupt keine Gedanken wegen der späten Antwort – ich verstehe gut, wie anstrengend Überstunden und ein krankes Kind gleichzeitig sein können. Ich hoffe sehr, dass es deiner Tochter inzwischen wieder richtig gut geht!\n\nBei mir war in den letzten Wochen auch einiges los. Wir sind in eine neue Wohnung umgezogen, und es hat ziemlich lange gedauert, bis alle Kartons ausgepackt waren. Im Büro habe ich außerdem eine neue Kollegin eingearbeitet.\n\nWenn mir alles zu viel wird, gehe ich abends am liebsten ohne Handy am Rhein spazieren oder koche in Ruhe etwas Leckeres. Das hilft mir wirklich schnell, den Kopf frei zu bekommen.\n\nDein Vorschlag mit dem Treffen gefällt mir super! Wie wäre es nächsten Samstag um 18 Uhr in der kleinen Pizzeria am Marktplatz? Gib mir einfach kurz Bescheid, ob das klappt.\n\nIch freue mich schon sehr auf dich!\nHerzliche Grüße\nLukas',
    },

    // =========================================================================
    // MÜNDLICHE PRÜFUNG (Vorbereitung)
    // =========================================================================
    oral: {
      part1Topics: [
        'Familie und Wohnort',
        'Reisen und Urlaubserfahrungen',
        'Arbeit, Studium oder Deutschkurs',
        'Ernährung, Alltag und Entspannung',
      ],
      part2Topic: 'Reisen in der Zukunft & Fastfood im Alltag',
      part2Prompt:
        'Berichten Sie kurz, was in den Texten über modernes Essverhalten und neue Formen des Reisens gesagt wurde. Erzählen Sie dann von Ihren eigenen Gewohnheiten beim Essen unterwegs und Ihrem Traumurlaub.',
      part3Scenario:
        'Sie und Ihre Gesprächspartnerin / Ihr Gesprächspartner möchten gemeinsam einen dreitägigen Kurzurlaub in einer europäischen Stadt organisieren.',
      part3Points: [
        'Welches Reiseziel und welches Verkehrsmittel wählen?',
        'Wo übernachten (Hotel, Ferienwohnung oder Hostel)?',
        'Welche Aktivitäten und Restaurants gemeinsam planen?',
        'Wie hoch ist das Budget und wer bucht was?',
      ],
    },
  },
};

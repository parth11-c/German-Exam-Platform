import type { TelcB1ExamContent } from '@/types/exam';

type HvModule = TelcB1ExamContent['hv1'];

const HV1_INSTRUCTION =
  'Sie hören nun fünf kurze Texte. Dazu sollen Sie fünf Aufgaben lösen. Sie hören diese Texte nur einmal. Entscheiden Sie beim Hören, ob die Aussagen 41–45 richtig oder falsch sind.';

const HV2_INSTRUCTION =
  'Sie hören nun ein Gespräch. Dazu sollen Sie zehn Aufgaben lösen. Sie hören das Gespräch zweimal. Entscheiden Sie beim Hören, ob die Aussagen 46–55 richtig oder falsch sind.';

const HV3_INSTRUCTION =
  'Sie hören nun fünf kurze Texte. Dazu sollen Sie fünf Aufgaben lösen. Sie hören jeden Text zweimal. Entscheiden Sie beim Hören, ob die Aussagen 56–60 richtig oder falsch sind.';

export const HV1_BANK = {
  vater: {
    instruction: HV1_INSTRUCTION,
    maxPlaysStrict: 1,
    audioUrl: '/audio/hv1-vater.m4a',
    transcript:
      'Sprecherin 1 (Aufgabe 41): Mein Vater arbeitet seit über zwanzig Jahren als Tischler und ist jeden Abend völlig erschöpft. Einen neuen Job braucht er zum Glück nicht, aber ich würde ihm so gern einmal einen richtig langen Urlaub schenken.\n\nSprecher 2 (Aufgabe 42): In Mathe und Englisch habe ich oft nur eine Vier, und letzte Woche gab es wieder einen blauen Brief nach Hause. Lernen fällt mir einfach schwer, egal wie lange ich vor den Büchern sitze.\n\nSprecherin 3 (Aufgabe 43): Wenn ich abends in meinem Zimmer für die Prüfung lerne, kommt ständig mein kleiner Bruder rein und fragt irgendetwas. Ich brauche einfach mal eine Stunde absolute Ruhe ohne Unterbrechungen.\n\nSprecher 4 (Aufgabe 44): Mit meinem Vater komme ich prima aus, aber meine Mutter kritisiert wirklich alles, was ich mache: meine Kleidung, meine Freunde und sogar meine Musik. Deshalb streiten wir uns fast jeden Tag.\n\nSprecherin 5 (Aufgabe 45): Klar mag ich meine Eltern, aber am Wochenende unternehme ich tausendmal lieber etwas mit meinen Freundinnen in der Stadt, als zu Hause auf dem Sofa zu sitzen.',
    items: [
      {
        itemNumber: 41,
        speaker: 'Aussage 1',
        statement: 'Die Sprecherin wünscht sich einen Arbeitsplatz für ihren Vater.',
        correctOption: 'F',
        explanation: 'Ihr Vater hat bereits Arbeit; sie möchte ihm lieber einen langen Urlaub schenken.',
      },
      {
        itemNumber: 42,
        speaker: 'Aussage 2',
        statement: 'Der Sprecher ist kein besonders guter Schüler.',
        correctOption: 'R',
        explanation: 'Er sagt, er habe oft nur Vieren und das Lernen falle ihm schwer.',
      },
      {
        itemNumber: 43,
        speaker: 'Aussage 3',
        statement: 'Die Sprecherin möchte nicht immer gestört werden.',
        correctOption: 'R',
        explanation: 'Sie möchte beim Lernen nicht ständig von ihrem Bruder unterbrochen werden.',
      },
      {
        itemNumber: 44,
        speaker: 'Aussage 4',
        statement: 'Der Sprecher versteht sich nicht gut mit seiner Mutter.',
        correctOption: 'R',
        explanation: 'Seine Mutter kritisiert alles und die beiden streiten fast täglich.',
      },
      {
        itemNumber: 45,
        speaker: 'Aussage 5',
        statement: 'Die Sprecherin ist am liebsten mit ihren Eltern zusammen.',
        correctOption: 'F',
        explanation: 'Sie verbringt ihre Freizeit am liebsten mit Freundinnen statt mit den Eltern.',
      },
    ],
  },

  einkaeufeInternet: {
    instruction: HV1_INSTRUCTION,
    maxPlaysStrict: 1,
    audioUrl: '/audio/hv1-einkaeufe-internet.m4a',
    transcript:
      'Sprecher 1 (Aufgabe 41): Hallo, hier ist Pawliczek. Ob Kleidung, Elektronik, Bücher oder sogar Lebensmittel für die ganze Woche – ich gehe überhaupt nicht mehr in normale Geschäfte. Alles wird bequem online bestellt und bis an die Wohnungstür geliefert.\n\nSprecherin 2 (Aufgabe 42): Ich heiße Zimmermann. Früher habe ich gern auf dem Markt mit der Verkäuferin geplaudert, aber ehrlich gesagt fehlt mir heute die Zeit dafür. Wenn ich einkaufe, will ich einfach schnell alles finden, bezahlen und wieder gehen.\n\nSprecherin 3 (Aufgabe 43): Also ich bin Frau Schmidt. Abends nach der Arbeit sind mein Mann und die Kinder ständig im Wohnzimmer, der Fernseher läuft laut und jemand stellt Fragen. Da kann ich mich am Laptop unmöglich auf Online-Bestellungen konzentrieren.\n\nSprecherin 4 (Aufgabe 44): Hier spricht Frau Ruttnigg. Anfangs war ich skeptisch, aber inzwischen bestelle ich Schuhe, Geschenke und Haushaltswaren fast nur noch im Netz. Die Preise sind fair und der Umtausch klappt problemlos – eine wirklich tolle Sache!\n\nSprecher 5 (Aufgabe 45): Guten Tag, Krause mein Name. Für meine Medikamente fahre ich nicht extra mit dem Bus in die nächste Stadt. Ich bestelle meine Tabletten lieber telefonisch bei unserer kleinen Dorfapotheke oder gehe zu Fuß hier um die Ecke.',
    items: [
      {
        itemNumber: 41,
        speaker: 'Aussage 1',
        statement: 'Herr Pawliczek erledigt alle seine Einkäufe im Internet.',
        correctOption: 'R',
        explanation: 'Herr Pawliczek kauft Kleidung, Elektronik, Bücher und Lebensmittel ausschließlich online.',
      },
      {
        itemNumber: 42,
        speaker: 'Aussage 2',
        statement: 'Frau Zimmermann legt beim Einkaufen großen Wert auf persönlichen Kontakt.',
        correctOption: 'F',
        explanation: 'Sie hat keine Zeit für Gespräche mehr und will alles möglichst schnell erledigen.',
      },
      {
        itemNumber: 43,
        speaker: 'Aussage 3',
        statement: 'Frau Schmidt findet zu Hause nicht genug Ruhe, um im Internet einzukaufen.',
        correctOption: 'R',
        explanation: 'Durch Lärm und Fragen der Familie kann sie sich zu Hause nicht auf Online-Bestellungen konzentrieren.',
      },
      {
        itemNumber: 44,
        speaker: 'Aussage 4',
        statement: 'Frau Ruttnigg ist vom Einkaufen im Internet nicht überzeugt.',
        correctOption: 'F',
        explanation: 'Sie hält Online-Shopping für eine tolle Sache mit fairen Preisen und einfachem Umtausch.',
      },
      {
        itemNumber: 45,
        speaker: 'Aussage 5',
        statement: 'Herr Krause kauft seine Medikamente am liebsten in der nächsten Stadt.',
        correctOption: 'F',
        explanation: 'Er nutzt die kleine Apotheke im eigenen Dorf und fährt nicht in die nächste Stadt.',
      },
    ],
  },

  computer: {
    instruction: HV1_INSTRUCTION,
    maxPlaysStrict: 1,
    audioUrl: '/audio/hv1-computer.m4a',
    transcript:
      'Sprecher 1 (Aufgabe 41): Seit zwei Jahren steht in meinem Arbeitszimmer ein neuer Laptop. Abends schaue ich darauf gern Filme an oder schreibe meinen Freunden in Australien.\n\nSprecher 2 (Aufgabe 42): Im Büro arbeite ich acht Stunden am Computer, aber am Wochenende spiele ich zu Hause auf meinem PC auch gerne Schach und plane unsere Urlaubsrouten im Internet.\n\nSprecherin 3 (Aufgabe 43): Wissen Sie, dieses ständige Sitzen vor dem Bildschirm macht mich verrückt! Ich habe mir geschworen, privat keinen eigenen Rechner anzuschaffen – Briefe schreibe ich lieber weiterhin mit der Hand.\n\nSprecherin 4 (Aufgabe 44): Ich mache kein Online-Banking und kaufe nichts mit Kreditkarte im Netz. Man hört ständig von Viren und gestohlenen Daten – diesen Geräten kann man einfach nicht blind vertrauen.\n\nSprecherin 5 (Aufgabe 45): Natürlich stehen heute überall Computer herum, aber ich selbst arbeite als Gärtnerin im Freien und mache auch meine Einkäufe lieber im Laden. Einen Rechner brauche ich im Alltag praktisch nie.',
    items: [
      {
        itemNumber: 41,
        speaker: 'Aussage 1',
        statement: 'Der Sprecher hat zu Hause keinen Computer.',
        correctOption: 'F',
        explanation: 'In seinem Arbeitszimmer zu Hause steht ein Laptop.',
      },
      {
        itemNumber: 42,
        speaker: 'Aussage 2',
        statement: 'Der Sprecher benutzt den Computer nur am Arbeitsplatz.',
        correctOption: 'F',
        explanation: 'Er nutzt seinen PC am Wochenende auch privat für Schach und Urlaubsplanung.',
      },
      {
        itemNumber: 43,
        speaker: 'Aussage 3',
        statement: 'Die Sprecherin lehnt Computer ab.',
        correctOption: 'R',
        explanation: 'Sie möchte privat keinen Rechner und schreibt Briefe lieber per Hand.',
      },
      {
        itemNumber: 44,
        speaker: 'Aussage 4',
        statement: 'Die Sprecherin hat kein großes Vertrauen zu Computern.',
        correctOption: 'R',
        explanation: 'Aus Angst vor Viren und Datenklau meidet sie Online-Banking und Internetkäufe.',
      },
      {
        itemNumber: 45,
        speaker: 'Aussage 5',
        statement: 'Die Sprecherin braucht den Computer im täglichen Leben.',
        correctOption: 'F',
        explanation: 'Als Gärtnerin kommt sie im Alltag praktisch ohne Computer aus.',
      },
    ],
  },

  einzelkind: {
    instruction: HV1_INSTRUCTION,
    maxPlaysStrict: 1,
    audioUrl: '/audio/hv1-einzelkind.m4a',
    transcript:
      'Sprecherin 1 (Aufgabe 41): Mit zwei Schwestern war es bei uns zwar oft laut im Kinderzimmer, aber heute bin ich so dankbar für sie. Allein als Einzelkind hätte ich meine Kindheit bestimmt furchtbar langweilig gefunden.\n\nSprecher 2 (Aufgabe 42): Früher als Kinder haben mein Bruder und ich uns dauernd gestritten. Doch seit wir beide erwachsen sind, telefonieren wir jede Woche, gehen zusammen wandern und helfen uns gegenseitig.\n\nSprecherin 3 (Aufgabe 43): Manchmal fragen mich Freunde, ob ich ohne Geschwister nicht einsam war. Überhaupt nicht! Ich hatte viele Schulfreunde und habe mir eigentlich nie gewünscht, noch eine Schwester zu haben.\n\nSprecherin 4 (Aufgabe 44): Als älteste von vier Geschwistern musste ich schon als kleines Mädchen teilen und Geduld haben. In einer großen Familie lernt man automatisch, Rücksicht auf die anderen zu nehmen.\n\nSprecherin 5 (Aufgabe 45): Mein Bruder ist drei Jahre jünger als ich, aber wir lachen über dieselben Witze und kochen am Wochenende oft gemeinsam. Er ist gleichzeitig mein bester Freund.',
    items: [
      {
        itemNumber: 41,
        speaker: 'Aussage 1',
        statement: 'Die Sprecherin wäre lieber ein Einzelkind.',
        correctOption: 'F',
        explanation: 'Sie ist dankbar für ihre Schwestern und hätte ein Leben als Einzelkind langweilig gefunden.',
      },
      {
        itemNumber: 42,
        speaker: 'Aussage 2',
        statement: 'Der Sprecher hat heute ein gutes Verhältnis zu seinem Bruder.',
        correctOption: 'R',
        explanation: 'Seit sie erwachsen sind, telefonieren sie wöchentlich und gehen zusammen wandern.',
      },
      {
        itemNumber: 43,
        speaker: 'Aussage 3',
        statement: 'Die Sprecherin würde heute gern noch eine Schwester haben.',
        correctOption: 'F',
        explanation: 'Sie war nie einsam und hat sich nie eine Schwester gewünscht.',
      },
      {
        itemNumber: 44,
        speaker: 'Aussage 4',
        statement: 'Die Sprecherin hat schon früh lernen müssen, dass man im Zusammenleben viel Rücksicht nehmen muss.',
        correctOption: 'R',
        explanation: 'Als älteste von vier Geschwistern musste sie schon früh teilen und Rücksicht nehmen.',
      },
      {
        itemNumber: 45,
        speaker: 'Aussage 5',
        statement: 'Die Sprecherin versteht sich sehr gut mit ihrem Bruder.',
        correctOption: 'R',
        explanation: 'Sie kochen oft zusammen und sie bezeichnet ihn als ihren besten Freund.',
      },
    ],
  },

  sportKultur: {
    instruction: HV1_INSTRUCTION,
    maxPlaysStrict: 1,
    audioUrl: '/audio/hv1-sport-kultur.m4a',
    transcript:
      'Sprecher 1 (Aufgabe 41): Ins Museum oder in die Oper zieht es mich wirklich selten. Dafür stehe ich jeden Samstag auf dem Fußballplatz oder fahre fünfzig Kilometer mit dem Rennrad – Bewegung ist mir deutlich wichtiger.\n\nSprecherin 2 (Aufgabe 42): Theaterkarten sind bei uns zwar nicht billig, trotzdem sitze ich mindestens zweimal im Monat im Schauspielhaus. Keine andere Freizeitaktivität begeistert mich so sehr wie gute Theaterstücke.\n\nSprecher 3 (Aufgabe 43): Zu Hause lege ich am liebsten klassische Sinfonien von Mozart oder Beethoven auf. Mit aktueller Pop- oder Elektromusik kann ich leider überhaupt nichts anfangen.\n\nSprecherin 4 (Aufgabe 44): Ich würde ja gern mehr malen oder Galerien besuchen, aber in unserer Kleinstadt gibt es kaum Ausstellungen und für weite Fahrten fehlt mir nach der Arbeit schlicht das Auto.\n\nSprecherin 5 (Aufgabe 45): Momentan arbeite ich fast jedes Wochenende in unserer Apotheke und komme kaum noch in ein Konzert oder Kino. Ich wünsche mir so sehr, dass im nächsten Jahr mehr Zeit dafür bleibt.',
    items: [
      {
        itemNumber: 41,
        speaker: 'Aussage 1',
        statement: 'Der Sprecher interessiert sich mehr für Sport als für Kultur.',
        correctOption: 'R',
        explanation: 'Er geht selten ins Museum, treibt aber regelmäßig Fußball und Radsport.',
      },
      {
        itemNumber: 42,
        speaker: 'Aussage 2',
        statement: 'Die Sprecherin geht so oft sie kann ins Theater.',
        correctOption: 'R',
        explanation: 'Sie besucht mindestens zweimal im Monat das Schauspielhaus.',
      },
      {
        itemNumber: 43,
        speaker: 'Aussage 3',
        statement: 'Der Sprecher hört besonders gern moderne Musik.',
        correctOption: 'F',
        explanation: 'Er hört klassische Musik und kann mit moderner Popmusik wenig anfangen.',
      },
      {
        itemNumber: 44,
        speaker: 'Aussage 4',
        statement: 'Die Sprecherin geht oft in Kunstausstellungen.',
        correctOption: 'F',
        explanation: 'In ihrer Stadt gibt es kaum Ausstellungen und ihr fehlt die Fahrgelegenheit.',
      },
      {
        itemNumber: 45,
        speaker: 'Aussage 5',
        statement: 'Die Sprecherin hätte gerne mehr Zeit für die Kultur.',
        correctOption: 'R',
        explanation: 'Wegen ihrer Wochenendarbeit wünscht sie sich künftig mehr Zeit für Konzerte und Kino.',
      },
    ],
  },

  busArbeit: {
    instruction: HV1_INSTRUCTION,
    maxPlaysStrict: 1,
    audioUrl: '/audio/hv1-bus-arbeit.m4a',
    transcript:
      'Sprecherin 1 (Aufgabe 41): Jeden Morgen eine halbe Stunde im vollen Linienbus stehen, wo man kaum Luft bekommt? Nein danke, auf keinen Fall! Da fahre ich lieber weiterhin selbst mit meinem kleinen Wagen.\n\nSprecherin 2 (Aufgabe 42): Vom Bahnhof bis zu meinem Büro laufe ich zwanzig Minuten durch den Stadtpark. Dieser kurze Spaziergang am Morgen tut mir richtig gut und macht den Kopf frei.\n\nSprecher 3 (Aufgabe 43): Unser Wagen bleibt tagsüber immer bei meiner Frau. Selbst bei starkem Regen nehme ich morgens stets die S-Bahn oder das Fahrrad, ans Steuer setze ich mich auf dem Arbeitsweg grundsätzlich nicht.\n\nSprecher 4 (Aufgabe 44): Seit Anfang des Jahres habe ich eine Jahreskarte für die Straßenbahn und nutze wirklich ausschließlich diese eine Bahnlinie direkt von meiner Haustür bis vor die Firma.\n\nSprecherin 5 (Aufgabe 45): Zwar fährt vor unserer Tür ein Firmenbus ab, aber manchmal nehme ich genauso gern das E-Bike oder bilde mit einer Kollegin aus dem Nachbarort eine Fahrgemeinschaft.',
    items: [
      {
        itemNumber: 41,
        speaker: 'Aussage 1',
        statement: 'Die Sprecherin könnte sich vorstellen, mit dem Bus zur Arbeit zu fahren.',
        correctOption: 'F',
        explanation: 'Sie lehnt den vollen Bus strikt ab und fährt lieber selbst mit dem Auto.',
      },
      {
        itemNumber: 42,
        speaker: 'Aussage 2',
        statement: 'Die Sprecherin findet es gut, dass sie zur Arbeit ein Stück zu Fuß gehen kann.',
        correctOption: 'R',
        explanation: 'Der 20-minütige Spaziergang durch den Park tut ihr morgens richtig gut.',
      },
      {
        itemNumber: 43,
        speaker: 'Aussage 3',
        statement: 'Der Sprecher fährt nie mit dem Auto zur Arbeit.',
        correctOption: 'R',
        explanation: 'Seine Frau hat das Auto; er nimmt immer S-Bahn oder Fahrrad.',
      },
      {
        itemNumber: 44,
        speaker: 'Aussage 4',
        statement: 'Der Sprecher benutzt für den Weg zur Arbeit zurzeit verschiedene Verkehrsmittel.',
        correctOption: 'F',
        explanation: 'Er nutzt aktuell ausschließlich dieselbe Straßenbahnlinie.',
      },
      {
        itemNumber: 45,
        speaker: 'Aussage 5',
        statement: 'Für die Sprecherin ist der Firmenbus die einzige Möglichkeit, zur Arbeit zu kommen.',
        correctOption: 'F',
        explanation: 'Sie nutzt auch ihr E-Bike oder eine Fahrgemeinschaft mit einer Kollegin.',
      },
    ],
  },

  motorrad: {
    instruction: HV1_INSTRUCTION,
    maxPlaysStrict: 1,
    audioUrl: '/audio/hv1-motorrad.m4a',
    transcript:
      'Sprecher 1 (Aufgabe 41): Mit dem Linienbus zur Fabrik fahren? Das würde über eine Stunde dauern und ich müsste zweimal umsteigen – das kommt für mich überhaupt nicht infrage.\n\nSprecherin 2 (Aufgabe 42): Manche Kolleginnen laufen gern morgens ins Büro, aber nach zehn Minuten tun mir schon die Füße weh. Wenn ich kann, nehme ich deshalb sofort den Bus oder das Rad.\n\nSprecher 3 (Aufgabe 43): Meine Frau arbeitet außerhalb der Stadt und braucht unseren PKW täglich. Ich nehme gern das Fahrrad durch den Park und finde diese Aufteilung völlig okay.\n\nSprecherin 4 (Aufgabe 44): Egal ob Frühling oder Herbst: Ich steige morgens auf mein Motorrad und sause in fünfzehn Minuten am ganzen Berufsverkehr vorbei zur Firma – jeden Werktag!\n\nSprecherin 5 (Aufgabe 45): Im Sommer radle ich gern ins Krankenhaus, aber von November bis März ist es mir auf dem Fahrrad viel zu glatt und kalt; dann steige ich auf die U-Bahn um.',
    items: [
      {
        itemNumber: 41,
        speaker: 'Aussage 1',
        statement: 'Der Sprecher könnte sich vorstellen, mit dem Bus zur Arbeit zu fahren.',
        correctOption: 'F',
        explanation: 'Wegen zweimaligen Umsteigens kommt der Bus für ihn überhaupt nicht infrage.',
      },
      {
        itemNumber: 42,
        speaker: 'Aussage 2',
        statement: 'Die Sprecherin geht gern zu Fuß.',
        correctOption: 'F',
        explanation: 'Ihr tun schnell die Füße weh, daher nimmt sie lieber Bus oder Rad.',
      },
      {
        itemNumber: 43,
        speaker: 'Aussage 3',
        statement: 'Der Sprecher findet es in Ordnung, dass seine Frau immer das Auto hat.',
        correctOption: 'R',
        explanation: 'Er fährt gern Fahrrad und findet die Aufteilung völlig okay.',
      },
      {
        itemNumber: 44,
        speaker: 'Aussage 4',
        statement: 'Die Sprecherin fährt jeden Tag mit ihrem Motorrad zur Arbeit.',
        correctOption: 'R',
        explanation: 'Sie nutzt an jedem Werktag ihr Motorrad für den Arbeitsweg.',
      },
      {
        itemNumber: 45,
        speaker: 'Aussage 5',
        statement: 'Die Sprecherin fährt immer mit dem Fahrrad zur Arbeit.',
        correctOption: 'F',
        explanation: 'Im Winter fährt sie wegen Kälte und Glätte mit der U-Bahn statt mit dem Fahrrad.',
      },
    ],
  },

  kinderSchule: {
    instruction: HV1_INSTRUCTION,
    maxPlaysStrict: 1,
    audioUrl: '/audio/hv1-kinder-schule.m4a',
    transcript:
      'Sprecherin 1 (Aufgabe 41): Natürlich wünsche ich mir, dass meine Kinder später einen guten Beruf finden – und dafür braucht man heutzutage nun einmal ordentliche Schulnoten. Deshalb übe ich fast jeden Nachmittag mit ihnen.\n\nSprecher 2 (Aufgabe 42): Ob kleine Probleme in der Klasse oder große Fragen: Kinder müssen spüren, dass Mutter und Vater jederzeit ein offenes Ohr haben und zuverlässig hinter ihnen stehen.\n\nSprecherin 3 (Aufgabe 43): Meine Tochter erzählt mir jeden Abend nach dem Essen ganz ausführlich von ihren Freundinnen und Lehrern. Wir sitzen oft über eine Stunde am Küchentisch und reden über alles.\n\nSprecher 4 (Aufgabe 44): Bei uns gibt es mittags frisches Gemüse statt Tiefkühlpizza, und am Wochenende gehen wir alle gemeinsam schwimmen oder radfahren. Mir liegt die körperliche Gesundheit meiner Kinder sehr am Herzen.\n\nSprecher 5 (Aufgabe 45): Wenn mein Sohn Musik machen oder eine neue Sportart testen will, unterstütze ich ihn sofort. Mir ist wichtig, dass Kinder ihre eigenen Träume ausprobieren können.',
    items: [
      {
        itemNumber: 41,
        speaker: 'Aussage 1',
        statement: 'Für die Sprecherin ist es unwichtig, ob ihre Kinder in der Schule gut sind.',
        correctOption: 'F',
        explanation: 'Gute Schulnoten sind ihr wichtig, daher übt sie fast täglich mit den Kindern.',
      },
      {
        itemNumber: 42,
        speaker: 'Aussage 2',
        statement: 'Der Sprecher findet es wichtig, dass Eltern immer für ihre Kinder da sind.',
        correctOption: 'R',
        explanation: 'Eltern sollten seiner Meinung nach immer ein offenes Ohr haben.',
      },
      {
        itemNumber: 43,
        speaker: 'Aussage 3',
        statement: 'Die Sprecherin glaubt, dass sie mehr mit ihrer Tochter sprechen müsste.',
        correctOption: 'F',
        explanation: 'Die beiden sprechen ohnehin jeden Abend ausführlich miteinander.',
      },
      {
        itemNumber: 44,
        speaker: 'Aussage 4',
        statement: 'Es ist dem Sprecher wichtig, dass seine Kinder gesund leben.',
        correctOption: 'R',
        explanation: 'Er achtet auf frisches Essen und gemeinsame Bewegung am Wochenende.',
      },
      {
        itemNumber: 45,
        speaker: 'Aussage 5',
        statement: 'Der Sprecher möchte, dass sein Kind die eigenen Ideen realisieren kann.',
        correctOption: 'R',
        explanation: 'Er unterstützt seinen Sohn, damit dieser eigene Wünsche und Interessen ausprobieren kann.',
      },
    ],
  },

  urlaub: {
    instruction: HV1_INSTRUCTION,
    maxPlaysStrict: 1,
    audioUrl: '/audio/hv1-urlaub.m4a',
    transcript:
      'Sprecher 1 (Aufgabe 41): Alle meine Schulkameraden flogen im Sommer nach Italien oder ans Meer, während wir immer nur auf dem Bauernhof meines Onkels halfen. Wie sehr habe ich mir damals auch so einen Strandurlaub gewünscht!\n\nSprecher 2 (Aufgabe 42): Drei Wochen lang bei Regen von Hütte zu Hütte laufen, mit schwerem Rucksack und blasigen Füßen – die Wanderferien meiner Eltern fand ich als Jugendlicher einfach schrecklich.\n\nSprecherin 3 (Aufgabe 43): Viele meiner Freundinnen blieben bei ihren Großeltern auf dem Dorf, doch meine Familie hat stattdessen immer ein kleines Ferienhaus an der Ostsee gemietet. Dort waren wir fast jeden August ganz für uns.\n\nSprecherin 4 (Aufgabe 44): Ich wollte so gerne mal eine Radtour mit meinen Eltern machen, aber mein Vater hasste Fahrradfahren, also sind wir leider immer nur mit dem Auto zu Ausflugszielen gefahren.\n\nSprecher 5 (Aufgabe 45): Schon im Januar saßen meine Eltern mit mir am Esstisch vor der großen Landkarte. Jeder durfte Vorschläge machen, wo wir campen könnten – meine Meinung zählte genauso viel.',
    items: [
      {
        itemNumber: 41,
        speaker: 'Aussage 1',
        statement: 'Der Sprecher hätte gern Urlaub wie die anderen Kinder gemacht.',
        correctOption: 'R',
        explanation: 'Er wünschte sich damals denselben Badeurlaub wie seine Schulkameraden.',
      },
      {
        itemNumber: 42,
        speaker: 'Aussage 2',
        statement: 'Dem Sprecher hat der Wanderurlaub nicht so gut gefallen.',
        correctOption: 'R',
        explanation: 'Er fand die Wanderferien mit schwerem Rucksack schrecklich.',
      },
      {
        itemNumber: 43,
        speaker: 'Aussage 3',
        statement: 'Die Sprecherin hat die Ferien bei Verwandten verbracht.',
        correctOption: 'F',
        explanation: 'Ihre Familie mietete ein Ferienhaus an der Ostsee und besuchte keine Verwandten.',
      },
      {
        itemNumber: 44,
        speaker: 'Aussage 4',
        statement: 'Die Sprecherin hat mit ihren Eltern regelmäßig Fahrradausflüge gemacht.',
        correctOption: 'F',
        explanation: 'Ihr Vater mochte kein Radfahren, daher fuhren sie immer mit dem Auto.',
      },
      {
        itemNumber: 45,
        speaker: 'Aussage 5',
        statement: 'Der Sprecher hat den Urlaub mit den Eltern gemeinsam geplant.',
        correctOption: 'R',
        explanation: 'Alle saßen gemeinsam vor der Landkarte und jeder durfte Vorschläge machen.',
      },
    ],
  },

  fremdsprache: {
    instruction: HV1_INSTRUCTION,
    maxPlaysStrict: 1,
    audioUrl: '/audio/hv1-fremdsprache.m4a',
    transcript:
      'Sprecherin 1 (Aufgabe 41): In unserer Kita singen die Vierjährigen jeden Morgen englische Lieder und lernen spielerisch neue Wörter. Ich finde es großartig, wenn Kinder schon ganz früh Kontakt zu einer zweiten Sprache bekommen.\n\nSprecherin 2 (Aufgabe 42): Viele Dreijährige sprechen noch nicht einmal ihre Muttersprache sicher. Wenn man sie dann schon mit einer Fremdsprache überfordert, führt das oft zu Verwirrung und Lernfrust.\n\nSprecher 3 (Aufgabe 43): Ich selbst habe Englisch erst ab der fünften Klasse gelernt und trotzdem später in London studiert. Dass wir im Kindergarten noch keine Fremdsprache hatten, hat mir wirklich überhaupt nicht geschadet.\n\nSprecherin 4 (Aufgabe 44): Im Kindergarten sollten Kinder spielen, basteln und toben. Für den systematischen Fremdsprachenunterricht ist die Grundschule absolut früh genug.\n\nSprecher 5 (Aufgabe 45): Manche Schulen wollen Spanisch schon in der ersten Klasse einführen, dabei brauchen sechsjährige Kinder erst einmal Zeit zum Rechnen und Lesen in ihrer eigenen Sprache. Ich halte frühes Fremdsprachenlernen deshalb für verfrüht.',
    items: [
      {
        itemNumber: 41,
        speaker: 'Aussage 1',
        statement: 'Die Sprecherin ist dagegen, dass Kinder so früh eine Fremdsprache lernen.',
        correctOption: 'F',
        explanation: 'Sie findet das spielerische frühe Sprachenlernen in der Kita großartig.',
      },
      {
        itemNumber: 42,
        speaker: 'Aussage 2',
        statement: 'Die Sprecherin meint, dass das frühe Lernen einer Fremdsprache für viele Kinder Nachteile hat.',
        correctOption: 'R',
        explanation: 'Sie sieht die Gefahr von Verwirrung und Frust, wenn die Muttersprache noch nicht sicher beherrscht wird.',
      },
      {
        itemNumber: 43,
        speaker: 'Aussage 3',
        statement: 'Der Sprecher findet es schade, dass er im Kindergarten keine Fremdsprache lernen konnte.',
        correctOption: 'F',
        explanation: 'Es hat ihm überhaupt nicht geschadet, Englisch erst ab der 5. Klasse zu lernen.',
      },
      {
        itemNumber: 44,
        speaker: 'Aussage 4',
        statement: 'Die Sprecherin meint, dass das Fremdsprachenlernen erst in der Schule beginnen sollte.',
        correctOption: 'R',
        explanation: 'Im Kindergarten soll gespielt werden; für Fremdsprachen ist die Grundschule früh genug.',
      },
      {
        itemNumber: 45,
        speaker: 'Aussage 5',
        statement: 'Der Sprecher ist dagegen, dass Kinder schon früh eine Fremdsprache lernen.',
        correctOption: 'R',
        explanation: 'Kinder sollen sich anfangs auf Lesen und Rechnen in ihrer eigenen Sprache konzentrieren.',
      },
    ],
  },

  handys: {
    instruction: HV1_INSTRUCTION,
    maxPlaysStrict: 1,
    audioUrl: '/audio/hv1-handys.m4a',
    transcript:
      'Sprecherin 1 (Aufgabe 41): Egal ob im Zug, im Café oder sogar im Konzert – ständig klingelt irgendwo ein Mobiltelefon und alle müssen die lauten Privatgespräche mithören. Mich macht das richtig ärgerlich!\n\nSprecher 2 (Aufgabe 42): Privat rufe ich meine Freunde eigentlich nie vom Handy an, dafür ist das Festnetz viel bequemer. Mein Mobiltelefon habe ich wirklich nur geschäftlich für meine Kundentermine.\n\nSprecher 3 (Aufgabe 43): Wenn ich unterwegs bin und meiner Frau etwas Dringendes sagen will, reicht mir eine kurze SMS. Lange Telefonate übers Handy mag ich mit meiner Partnerin überhaupt nicht.\n\nSprecherin 4 (Aufgabe 44): Grundschulkinder brauchen kein Smartphone in der Schultasche. Sie verlieren oft das Interesse am gemeinsamen Spielen und hängen stattdessen nur vor dem kleinen Bildschirm.\n\nSprecher 5 (Aufgabe 45): Alle wollen heute ständig erreichbar sein, aber ich bin heilfroh, dass ich kein Handy besitze! Ohne diesen ständigen Klingelton genieße ich meine Ruhe viel mehr.',
    items: [
      {
        itemNumber: 41,
        speaker: 'Aussage 1',
        statement: 'Die Sprecherin fühlt sich durch Handys gestört.',
        correctOption: 'R',
        explanation: 'Das ständige Klingeln und laute Telefonieren in Zug und Café ärgert sie sehr.',
      },
      {
        itemNumber: 42,
        speaker: 'Aussage 2',
        statement: 'Der Sprecher benutzt das Handy für Gespräche mit Freunden.',
        correctOption: 'F',
        explanation: 'Er nutzt das Handy nur geschäftlich und ruft Freunde über das Festnetz an.',
      },
      {
        itemNumber: 43,
        speaker: 'Aussage 3',
        statement: 'Der Sprecher ruft gerne seine Partnerin mit dem Handy an.',
        correctOption: 'F',
        explanation: 'Er schreibt ihr höchstens eine SMS und mag keine langen Handy-Telefonate.',
      },
      {
        itemNumber: 44,
        speaker: 'Aussage 4',
        statement: 'Die Sprecherin findet Handys für Kinder nicht gut.',
        correctOption: 'R',
        explanation: 'Sie meint, Kinder sollten lieber spielen statt auf den Bildschirm zu schauen.',
      },
      {
        itemNumber: 45,
        speaker: 'Aussage 5',
        statement: 'Der Sprecher hätte auch gern ein Handy.',
        correctOption: 'F',
        explanation: 'Er ist froh, kein Handy zu besitzen und seine Ruhe zu genießen.',
      },
    ],
  },
} satisfies Record<string, HvModule>;

export const HV2_BANK: Record<string, HvModule> = {
  schaefer: {
    instruction: HV2_INSTRUCTION,
    maxPlaysStrict: 2,
    audioUrl: '/audio/hv2-schaefer.m4a',
    transcript:
      'Moderator: Guten Tag, Frau Schäfer! Sie leiten hier in Stuttgart einen besonderen Verein für Hauswirtschaft und Betreuung. Wann haben Sie selbst zum ersten Mal von diesem Verein gehört?\nFrau Schäfer: Hallo! Den Verein gibt es schon seit fünfzehn Jahren, aber ich bin erst vor zwei Jahren über eine Zeitungsanzeige darauf aufmerksam geworden.\nModerator: Und woher kommen die Mitarbeiterinnen Ihres Vereins?\nFrau Schäfer: Unser Verein arbeitet rein regional hier rund um Stuttgart; alle Mitglieder wohnen hier in der Gegend.\nModerator: Was genau sind Ihre Aufgaben in den Familien?\nFrau Schäfer: Unsere Mitglieder sind erfahrene Hausfrauen und Fachkräfte, die in Sachen Putzen, Kochen und Haushaltsorganisation bestens Bescheid wissen.\nModerator: Man hört, dass Sie im Vereinsheim ständig große Partys feiern?\nFrau Schäfer: Nein, im Gegenteil! Dafür bleibt leider gar keine Zeit. Im Vereinsbüro treffen wir uns nur einmal im Monat kurz zur Dienstbesprechung.\nModerator: Aber für Ihre Kunden organisieren Sie Feiern?\nFrau Schäfer: Ja genau! Wer einen runden Geburtstag oder eine Familienfeier zu Hause plant, kann unsere Hilfe bei Einkauf, Buffet und Dekoration buchen.\nModerator: Betreuen Sie auch Kinder?\nFrau Schäfer: Ja, unsere rüstigen Seniorinnen übernehmen sehr zuverlässig die Kinderbetreuung am Vormittag und Nachmittag, wenn Eltern arbeiten müssen.\nModerator: Warum entscheiden sich viele Familien gerade für Ihren Verein?\nFrau Schäfer: Weil wir fest angestellte, geprüfte Kräfte schicken. Viele Eltern sagen mir, dass sie unseren Mitarbeiterinnen deutlich mehr vertrauen als anonymen Internetanzeigen.\nModerator: Wer kann eigentlich Mitglied werden? Braucht man eine abgeschlossene Berufsausbildung?\nFrau Schäfer: Ja, bei uns kann man nur Mitglied werden, wenn man irgendeinen Beruf richtig erlernt hat, damit Zuverlässigkeit und Erfahrung gesichert sind.\nModerator: Wie viel verdienen die Mitarbeiterinnen pro Stunde?\nFrau Schäfer: Unsere Helferinnen erhalten aktuell zwölf Euro netto pro Stunde, nicht nur zehn.\nModerator: Und was zahlen Familien mit geringem Einkommen?\nFrau Schäfer: Komplett kostenlos können wir unseren Dienst leider nicht anbieten, aber Menschen mit wenig Geld erhalten einen spürbaren Rabatt von fünfzig Prozent.',
    items: [
      {
        itemNumber: 46,
        statement: 'Frau Schäfer hat von dem Verein kurz nach der Gründung zum ersten Mal gehört.',
        correctOption: 'F',
        explanation: 'Der Verein existiert seit 15 Jahren; sie hörte erst vor zwei Jahren davon.',
      },
      {
        itemNumber: 47,
        statement: 'Die Mitglieder des Vereins kommen aus ganz Deutschland.',
        correctOption: 'F',
        explanation: 'Der Verein arbeitet rein regional; alle Mitglieder wohnen rund um Stuttgart.',
      },
      {
        itemNumber: 48,
        statement: 'Die Mitglieder des Vereins wissen über Hausarbeit gut Bescheid.',
        correctOption: 'R',
        explanation: 'Es sind erfahrene Fachkräfte für Putzen, Kochen und Haushaltsorganisation.',
      },
      {
        itemNumber: 49,
        statement: 'Im Verein werden oft Feste gefeiert.',
        correctOption: 'F',
        explanation: 'Es gibt im Verein keine Feiern, sondern nur einmal monatlich eine Dienstbesprechung.',
      },
      {
        itemNumber: 50,
        statement: 'Der Verein bietet auch die Organisation von Festen an.',
        correctOption: 'R',
        explanation: 'Kunden können den Verein für die Planung und Ausrichtung privater Feiern buchen.',
      },
      {
        itemNumber: 51,
        statement: 'Der Verein vermittelt Senioren, die tagsüber Kinder betreuen.',
        correctOption: 'R',
        explanation: 'Rüstige Seniorinnen übernehmen die Kinderbetreuung am Vormittag und Nachmittag.',
      },
      {
        itemNumber: 52,
        statement: 'Laut Frau Schäfer vertrauen viele Familien den Mitarbeiterinnen des Vereins mehr als anderen.',
        correctOption: 'R',
        explanation: 'Familien vertrauen den geprüften Kräften des Vereins mehr als fremden Anzeigen.',
      },
      {
        itemNumber: 53,
        statement: 'Vereinsmitglied kann nur werden, wer einen Beruf gelernt hat.',
        correctOption: 'R',
        explanation: 'Voraussetzung für die Mitgliedschaft ist ein abgeschlossener Ausbildungsberuf.',
      },
      {
        itemNumber: 54,
        statement: 'Die Mitarbeiterinnen bekommen für ihre Arbeiten 10 Euro pro Stunde.',
        correctOption: 'F',
        explanation: 'Sie verdienen zwölf Euro pro Stunde, nicht zehn.',
      },
      {
        itemNumber: 55,
        statement: 'Kunden mit wenig Geld zahlen für den Service nichts.',
        correctOption: 'F',
        explanation: 'Sie zahlen 50 Prozent weniger, ganz kostenlos ist der Service aber nicht.',
      },
    ],
  },

  thurnherr: {
    instruction: HV2_INSTRUCTION,
    maxPlaysStrict: 2,
    audioUrl: '/audio/hv2-thurnherr.m4a',
    transcript:
      'Moderatorin: Willkommen im Studio, Herr Thurnherr! Sie leiten eines der größten Reisebüros mitten in Bern. Wie viele junge Leute bewerben sich bei Ihnen jedes Jahr um eine Lehrstelle?\nHerr Thurnherr: Guten Tag! Das Interesse ist enorm: Jährlich möchten weit über hundert junge Menschen eine Ausbildung im Reisebüro beginnen.\nModeratorin: Klingt nach einem Traumberuf! Darf man schon in der Lehrzeit schöne Studienreisen machen?\nHerr Thurnherr: Ja, natürlich! Schon im zweiten Lehrjahr dürfen unsere Auszubildenden bei kurzen Studienreisen mitfahren, um wichtige Urlaubsziele selbst kennenzulernen.\nModeratorin: Ist die Arbeit am Schalter wirklich so entspannt, wie Kunden meinen?\nHerr Thurnherr: Ganz im Gegenteil, die Arbeit ist oft ziemlich anstrengend! Man braucht starke Nerven, wenn Flüge gestrichen werden oder Kunden ungeduldig sind.\nModeratorin: Und wie sieht es mit den Arbeitszeiten aus?\nHerr Thurnherr: Besonders im Sommer vor den Ferien müssen alle Mitarbeiterinnen und Mitarbeiter leider häufig Überstunden machen.\nModeratorin: Lohnt sich der Stress wenigstens finanziell?\nHerr Thurnherr: Ehrlich gesagt sind die Gehälter in unserer Branche eher bescheiden. Reich wird man im Reisebüro leider nicht.\nModeratorin: Was passiert denn später auf einer typischen Studienreise?\nHerr Thurnherr: Da liegen wir nicht am Strand, sondern wir besichtigen von morgens bis abends dutzende Hotels, prüfen die Zimmer und testen die Küche für unsere Kunden.\nModeratorin: Sie wählen Ihre Lehrlinge mit einem Aufnahmetest aus. Was wird im schriftlichen Teil geprüft?\nHerr Thurnherr: Politik steht überhaupt nicht auf dem Plan! Im schriftlichen Test prüfen wir vor allem Geografie, Fremdsprachen und Kopfrechnen.\nModeratorin: Wie viele Jugendliche dürfen jedes Jahr an diesem Eignungstest teilnehmen?\nHerr Thurnherr: Aus den vielen Bewerbungen laden wir jeweils zwanzig Jugendliche zum Eignungstest ein, also deutlich weniger als fünfzig.\nModeratorin: Und was passiert, wenn einem Mitarbeiter bei der Flugbuchung mal ein teurer Tippfehler passiert?\nHerr Thurnherr: Solche Fehler dürfen nicht vom Gehalt abgezogen werden – dafür kommt bei uns grundsätzlich das Reisebüro als Arbeitgeber auf.',
    items: [
      {
        itemNumber: 46,
        statement: 'Herr Thurnherr ist Chef in einem großen Reisebüro in Bern.',
        correctOption: 'R',
        explanation: 'Er leitet eines der größten Reisebüros mitten in Bern.',
      },
      {
        itemNumber: 47,
        statement: 'Jährlich wollen über 100 Personen eine Ausbildung in einem Reisebüro machen.',
        correctOption: 'R',
        explanation: 'Weit über hundert junge Leute möchten pro Jahr die Ausbildung beginnen.',
      },
      {
        itemNumber: 48,
        statement: 'Während der Ausbildung kann man noch keine Studienreisen machen.',
        correctOption: 'F',
        explanation: 'Schon während der Ausbildung dürfen Lehrlinge an kurzen Studienreisen teilnehmen.',
      },
      {
        itemNumber: 49,
        statement: 'Herr Thurnherr meint, die Arbeit in einem Reisebüro sei anstrengend.',
        correctOption: 'R',
        explanation: 'Er bezeichnet den Beruf als ziemlich anstrengend.',
      },
      {
        itemNumber: 50,
        statement: 'In einem Reisebüro muss man oft Überstunden machen.',
        correctOption: 'R',
        explanation: 'Gerade in der Reisesaison fallen häufig Überstunden an.',
      },
      {
        itemNumber: 51,
        statement: 'In einem Reisebüro verdient man gut.',
        correctOption: 'F',
        explanation: 'Die Gehälter in der Reisebranche sind eher bescheiden.',
      },
      {
        itemNumber: 52,
        statement: 'Auf Studienreisen besichtigt man viele Hotels.',
        correctOption: 'R',
        explanation: 'Teilnehmer besichtigen von morgens bis abends zahlreiche Hotels.',
      },
      {
        itemNumber: 53,
        statement: 'Im schriftlichen Teil des Tests wird vor allem politisches Wissen geprüft.',
        correctOption: 'F',
        explanation: 'Geprüft werden Geografie, Fremdsprachen und Rechnen, nicht Politik.',
      },
      {
        itemNumber: 54,
        statement: 'Jährlich können 50 Jugendliche an einem Eignungstest teilnehmen.',
        correctOption: 'F',
        explanation: 'Es werden jedes Jahr nur zwanzig Jugendliche eingeladen.',
      },
      {
        itemNumber: 55,
        statement: 'Das Reisebüro muss für die Fehler der Mitarbeitenden bezahlen.',
        correctOption: 'R',
        explanation: 'Für Buchungsfehler kommt grundsätzlich das Reisebüro selbst auf.',
      },
    ],
  },

  bachinger: {
    instruction: HV2_INSTRUCTION,
    maxPlaysStrict: 2,
    audioUrl: '/audio/hv2-bachinger.m4a',
    transcript:
      'Moderatorin: Hallo Herr Bachinger! Schön, dass Sie heute über Ihr neues Buch über das Leben moderner Väter in Elternzeit sprechen. Haben Sie Ihre Erfahrungen selbst als junger Papa gesammelt?\nHerr Bachinger: Ja, genau! Als unser kleiner Sohn Lukas vor zehn Monaten auf die Welt kam – meine Frau und ich sind übrigens schon seit sechs Jahren verheiratet –, habe ich zwölf Monate Elternzeit genommen.\nModeratorin: Haben Sie das Buch geschrieben, weil die Medien sonst zu wenig über Väter berichten?\nHerr Bachinger: Nein, gar nicht. Die Zeitungen schreiben heute ohnehin schon oft über aktive Väter und moderne Familienmodelle – da braucht es nicht noch mehr Artikel.\nModeratorin: Wie hat Ihr Chef reagiert, als Sie Elternzeit beantragt haben?\nHerr Bachinger: Ich musste überhaupt nicht diskutieren! Mein Abteilungsleiter war sofort begeistert und hat mir viel Erfolg mit dem Kleinen gewünscht.\nModeratorin: War das Kochen, Putzen und Waschen zu Hause eine große Umstellung?\nHerr Bachinger: Für mich war das überhaupt nichts Neues, weil ich schon vor der Ehe zehn Jahre allein gewohnt und meinen Haushalt immer selbst geführt habe.\nModeratorin: Und Ihre Kolleginnen und Kollegen im Büro – waren die traurig ohne Sie?\nHerr Bachinger: Ehrlich gesagt überhaupt nicht! Eine Kollegin vertritt mich perfekt und alle sind im Stress, da vermisst mich bestimmt niemand.\nModeratorin: Hatten Freunde oder Nachbarn Vorurteile gegen Sie als „Hausmann“?\nHerr Bachinger: Nein, ganz im Gegenteil: Alle waren unglaublich hilfsbereit und freundlich – Vorurteile habe ich nie erlebt.\nModeratorin: Haben Sie das Buch speziell für andere werdende Väter geschrieben?\nHerr Bachinger: Eigentlich habe ich es gar nicht für andere Väter verfasst, sondern als persönliches Erinnerungstagebuch für meinen Sohn Lukas, wenn er groß ist.\nModeratorin: Wann möchten Sie wieder in Ihren Beruf einsteigen?\nHerr Bachinger: Erst wenn unser Sohn mit sechs Jahren eingeschult wird! Bis dahin möchte ich ganz für ihn da sein.\nModeratorin: Könnten Sie sich danach Teilzeitarbeit vorstellen?\nHerr Bachinger: Nein, nach der Einschulung möchte ich wieder eine volle Vierzig-Stunden-Stelle annehmen; halbe Tage passen in meinem Ingenieursberuf leider nicht gut.',
    items: [
      {
        itemNumber: 46,
        statement: 'Herr Bachinger hat ein Buch über Väter geschrieben.',
        correctOption: 'R',
        explanation: 'Er stellt im Interview sein neues Buch über das Leben moderner Väter vor.',
      },
      {
        itemNumber: 47,
        statement: 'Herr Bachinger hat vor zehn Monaten geheiratet.',
        correctOption: 'F',
        explanation: 'Vor zehn Monaten wurde sein Sohn geboren; verheiratet ist er seit sechs Jahren.',
      },
      {
        itemNumber: 48,
        statement: 'Herr Bachinger meint, dass die Zeitungen mehr über moderne Familien berichten sollen.',
        correctOption: 'F',
        explanation: 'Er findet, Zeitungen berichten bereits genug darüber.',
      },
      {
        itemNumber: 49,
        statement: 'Herr Bachinger konnte seinen Chef sofort überzeugen.',
        correctOption: 'R',
        explanation: 'Sein Abteilungsleiter war sofort mit der Elternzeit einverstanden.',
      },
      {
        itemNumber: 50,
        statement: 'Hausarbeit war für Herrn Bachinger nichts Neues.',
        correctOption: 'R',
        explanation: 'Er hat zuvor zehn Jahre lang seinen eigenen Haushalt allein geführt.',
      },
      {
        itemNumber: 51,
        statement: 'Seine Kollegen haben ihn anfangs sehr vermisst.',
        correctOption: 'F',
        explanation: 'Er hat eine gute Vertretung und niemand hat ihn vermisst.',
      },
      {
        itemNumber: 52,
        statement: 'Herr Bachinger hat gegen viele Vorurteile kämpfen müssen.',
        correctOption: 'F',
        explanation: 'Alle waren freundlich und hilfsbereit; er hat keine Vorurteile erlebt.',
      },
      {
        itemNumber: 53,
        statement: 'Herr Bachinger hat das Buch für andere Väter geschrieben.',
        correctOption: 'F',
        explanation: 'Er hat es als persönliches Tagebuch für seinen Sohn Lukas geschrieben.',
      },
      {
        itemNumber: 54,
        statement: 'Er will erst wieder arbeiten gehen, wenn sein Sohn in die Schule kommt.',
        correctOption: 'R',
        explanation: 'Bis zur Einschulung seines Sohnes möchte er zu Hause bleiben.',
      },
      {
        itemNumber: 55,
        statement: 'Herr Bachinger meint, dass Teilzeitarbeit für ihn das Beste sei.',
        correctOption: 'F',
        explanation: 'Er möchte später wieder Vollzeit arbeiten, weil Teilzeit in seinem Beruf schlecht passt.',
      },
    ],
  },

  nordsee: {
    instruction: HV2_INSTRUCTION,
    maxPlaysStrict: 2,
    audioUrl: '/audio/hv2-nordsee.m4a',
    transcript:
      'Herr Kühne: Guten Tag, Frau Müller! Schön, dass ich Sie noch kurz vor der Klassenkonferenz sprechen kann.\nLehrerin: Hallo, Herr Kühne! Geht es um unsere Klassenfahrt im Mai?\nHerr Kühne: Ja, genau. Fahren Sie mit Ihrer Klasse wieder an die Nordsee? Und ehrlich gesagt habe ich Ihren Informationsbrief dazu bisher noch nicht erhalten!\nLehrerin: Oh, tut mir leid, Herr Kühne, dann gebe ich Ihnen sofort eine Kopie mit! Nein, diesmal fahren wir auf die Insel Rügen an die Ostsee, nicht an die Nordsee.\nLehrerin: Wir starten pünktlich am Montagmorgen um acht Uhr am Schulhof, nicht schon am Wochenende.\nHerr Kühne: Ich mache mir ein bisschen Sorgen wegen der langen Busfahrt: Unserem Martin wird im Reisebus nämlich leider fast immer übel.\nLehrerin: Gut, dass Sie das sagen, dann setzen wir Martin ganz nach vorne! Auf der Rückfahrt nehmen wir ab dem Festland auch die Fähre; die Schifffahrt dauert allerdings nur gut anderthalb Stunden, also weit weniger als fünf Stunden.\nHerr Kühne: Und wo schlafen die Kinder auf der Insel? Im Hotel?\nLehrerin: Nein, das Gebäude gehört zu keinem Hotelbetrieb, sondern es ist eine ganz moderne Jugendherberge direkt am Wald.\nHerr Kühne: Fahren Sie ganz allein mit den achtundzwanzig Schülerinnen und Schülern?\nLehrerin: Nein, unser Sportlehrer Herr Weber begleitet mich, wir leiten die Fahrt also zu zweit.\nHerr Kühne: Wie viel Taschengeld soll ich Martin mitgeben?\nLehrerin: Ich empfehle höchstens fünfzig Euro für die ganze Woche, mehr brauchen die Kinder wirklich nicht.\nHerr Kühne: Eine Frage noch aus Neugier: Was passiert mit Katerina aus der Nachbarschaft, deren Eltern keine Zeit zum Ausfüllen hatten oder die nicht mitfahren darf?\nLehrerin: Wer nicht mitfährt, besucht während dieser Woche einfach den Unterricht einer Parallelklasse – das funktioniert problemlos.\nHerr Kühne: Und wie regeln Sie das mit dem Rauchen bei den älteren Sechzehnjährigen?\nLehrerin: Da gibt es bei uns gar keine Ausnahme, auch nicht mit schriftlicher Erlaubnis der Eltern: Auf der gesamten Klassenfahrt herrscht absolutes Rauchverbot!',
    items: [
      {
        itemNumber: 46,
        statement: 'Die Lehrerin fährt mit ihrer Klasse an die Nordsee.',
        correctOption: 'F',
        explanation: 'Die Klassenfahrt geht an die Ostsee nach Rügen, nicht an die Nordsee.',
      },
      {
        itemNumber: 47,
        statement: 'Herr Kühne hat den Brief der Lehrerin nicht erhalten.',
        correctOption: 'R',
        explanation: 'Herr Kühne sagt, dass er den Informationsbrief bisher nicht erhalten hat.',
      },
      {
        itemNumber: 48,
        statement: 'Die Klassenfahrt beginnt an einem Samstag.',
        correctOption: 'F',
        explanation: 'Die Fahrt startet am Montagmorgen, nicht am Samstag.',
      },
      {
        itemNumber: 49,
        statement: 'Herrn Kühnes Sohn Martin wird bei Busfahrten oft schlecht.',
        correctOption: 'R',
        explanation: 'Herr Kühne bestätigt, dass Martin im Reisebus häufig übel wird.',
      },
      {
        itemNumber: 50,
        statement: 'Die Fahrt mit dem Schiff dauert fünf bis sechs Stunden.',
        correctOption: 'F',
        explanation: 'Die Überfahrt mit der Fähre dauert nur rund anderthalb Stunden.',
      },
      {
        itemNumber: 51,
        statement: 'Das Haus, in dem die Schüler wohnen, gehört zu einem Hotel.',
        correctOption: 'F',
        explanation: 'Sie übernachten in einer Jugendherberge, nicht in einem Hotel.',
      },
      {
        itemNumber: 52,
        statement: 'Die Klassenfahrt wird von einer Lehrerin und einem Lehrer geleitet.',
        correctOption: 'R',
        explanation: 'Die Lehrerin fährt gemeinsam mit dem Sportlehrer Herrn Weber.',
      },
      {
        itemNumber: 53,
        statement: 'Die Lehrerin empfiehlt, dass die Kinder nicht mehr als 50 Euro Taschengeld mitnehmen.',
        correctOption: 'R',
        explanation: 'Sie empfiehlt maximal fünfzig Euro Taschengeld für die Woche.',
      },
      {
        itemNumber: 54,
        statement: 'Katerina kann entweder mitfahren oder in eine andere Klasse gehen.',
        correctOption: 'R',
        explanation: 'Wer nicht mitfährt, geht in dieser Woche in eine Parallelklasse.',
      },
      {
        itemNumber: 55,
        statement: 'Auf der Klassenfahrt darf nur mit Erlaubnis der Eltern geraucht werden.',
        correctOption: 'F',
        explanation: 'Es herrscht absolutes Rauchverbot, auch wenn Eltern eine Erlaubnis geben würden.',
      },
    ],
  },

  reiter: {
    instruction: HV2_INSTRUCTION,
    maxPlaysStrict: 2,
    audioUrl: '/audio/hv2-reiter.m4a',
    transcript:
      'Moderator: Guten Abend, liebe Hörerinnen und Hörer! Heute spreche ich mit Frau Reiter. Sie steuert seit zwölf Jahren moderne Elektroloks auf Fernstrecken. Frau Reiter, sind Sie eigentlich die einzige Frau in diesem Beruf?\nFrau Reiter: Oh nein, schon lange nicht mehr! In ganz Deutschland arbeiten heute zum Glück mehrere Hundert ausgebildete Lokführerinnen.\nModerator: War das schon mit zehn Jahren Ihr großer Kindheitstraum?\nFrau Reiter: Überhaupt nicht! Mit zehn Jahren wollte ich noch unbedingt Tierärztin oder Fotografin werden.\nModerator: Wie sind Sie dann zur Eisenbahn gekommen?\nFrau Reiter: Direkt nach dem Schulabschluss habe ich mich um eine Lehrstelle als Elektronikerin beworben und tatsächlich einen Platz bei den Verkehrsbetrieben bekommen.\nModerator: Haben Sie danach zuerst in einer Kfz-Werkstatt als Automechanikerin gejobbt?\nFrau Reiter: Nein, nach der Prüfung bin ich direkt in unserem Werk geblieben und habe Straßenbahnen gewartet, bevor ich später die Zusatzausbildung zur Lokführerin machte.\nModerator: Was sagten Ihre Eltern zu dieser eher ungewöhnlichen Berufswahl?\nFrau Reiter: Mein Vater war Eisenbahner und meine Mutter fand einen sicheren Beruf sowieso großartig – beide waren sofort einverstanden und richtig stolz auf mich.\nModerator: Müssen Sie unterwegs selbst kleine Störungen beheben?\nFrau Reiter: Ja, ab und zu klemmt eine Tür oder ein Signalcomputer meldet einen Fehler. Solche kleinen Reparaturen muss man als Lokführerin schnell selbst in den Griff bekommen.\nModerator: Arbeiten Sie gern im Schichtdienst, auch tief in der Nacht?\nFrau Reiter: Ehrlich gesagt überhaupt nicht! Nachtschichten zwischen Mitternacht und vier Uhr morgens fallen mir jedes Mal furchtbar schwer.\nModerator: Macht dieser Beruf sehr müde?\nFrau Reiter: Ja, nach neun Stunden höchster Konzentration vor den Gleisen bin ich abends wirklich oft hundemüde.\nModerator: Sie sind verheiratet – arbeitet Ihr Mann von neun bis fünf im Büro?\nFrau Reiter: Leider gar nicht! Er ist Krankenpfleger im Schichtdienst; manchmal sehen wir uns tagelang nur an der Wohnungstür.\nModerator: Und welche Pläne haben Sie für Ihre berufliche Zukunft?\nFrau Reiter: In den nächsten Jahren möchte ich eine Ausbilderprüfung ablegen, damit ich junge angehende Lokführer und Lokführerinnen unterrichten kann!',
    items: [
      {
        itemNumber: 46,
        statement: 'Frau Reiter ist die einzige Lokführerin in Deutschland.',
        correctOption: 'F',
        explanation: 'Es arbeiten heute mehrere Hundert Lokführerinnen in Deutschland.',
      },
      {
        itemNumber: 47,
        statement: 'Sie wollte schon mit 10 Jahren Lokführerin werden.',
        correctOption: 'F',
        explanation: 'Mit 10 Jahren wollte sie Tierärztin oder Fotografin werden.',
      },
      {
        itemNumber: 48,
        statement: 'Frau Reiter hat nach der Schule eine Lehrstelle als Elektronikerin gefunden.',
        correctOption: 'R',
        explanation: 'Nach der Schule machte sie eine Ausbildung zur Elektronikerin.',
      },
      {
        itemNumber: 49,
        statement: 'Nach der Lehre hat Frau Reiter als Automechanikerin gearbeitet.',
        correctOption: 'F',
        explanation: 'Sie blieb in ihrem Betrieb und wartete Straßenbahnen.',
      },
      {
        itemNumber: 50,
        statement: 'Frau Reiters Eltern waren mit der Berufswahl ihrer Tochter einverstanden.',
        correctOption: 'R',
        explanation: 'Beide Eltern waren von Anfang an einverstanden und stolz auf sie.',
      },
      {
        itemNumber: 51,
        statement: 'Frau Reiter muss manchmal Reparaturen machen.',
        correctOption: 'R',
        explanation: 'Bei kleineren Störungen an Türen oder Systemen greift sie selbst ein.',
      },
      {
        itemNumber: 52,
        statement: 'Frau Reiter macht gerne Nachtdienst.',
        correctOption: 'F',
        explanation: 'Die Nachtschichten fallen ihr überhaupt nicht leicht.',
      },
      {
        itemNumber: 53,
        statement: 'Von der Arbeit ist Frau Reiter oft müde.',
        correctOption: 'R',
        explanation: 'Die hohe Konzentration auf den Gleisen macht sie oft sehr müde.',
      },
      {
        itemNumber: 54,
        statement: 'Der Mann von Frau Reiter hat regelmäßige Arbeitszeiten.',
        correctOption: 'F',
        explanation: 'Er arbeitet als Krankenpfleger ebenfalls im wechselnden Schichtdienst.',
      },
      {
        itemNumber: 55,
        statement: 'Frau Reiter möchte später Lokführer und Lokführerinnen ausbilden.',
        correctOption: 'R',
        explanation: 'Sie plant eine Ausbilderprüfung, um den Nachwuchs zu unterrichten.',
      },
    ],
  },

  uki: {
    instruction: HV2_INSTRUCTION,
    maxPlaysStrict: 2,
    audioUrl: '/audio/hv2-uki.m4a',
    transcript:
      'Moderatorin: Herzlich willkommen, Frau Böck! Sie arbeiten beim Verein UKI. Viele denken, UKI unterstützt einfach alle ausländischen Bürgerinnen und Bürger in Österreich. Stimmt das?\nFrau Böck: Guten Tag! Nein, nicht ganz. Unser Verein wurde speziell als Beratungs- und Bildungszentrum für ausländische Frauen gegründet, nicht pauschal für alle ausländischen Staatsbürger.\nModeratorin: Werden Ihre Kurse vor allem von internationalen Managern finanziert, die an den Kursen teilnehmen?\nFrau Böck: Schön wär’s, aber das stimmt überhaupt nicht! Unsere Teilnehmerinnen sind ganz normale Arbeiterinnen, Mütter und Angestellte, und finanziert werden wir von Stadt und Land.\nModeratorin: Wann finden Ihre Deutschkurse für Berufstätige statt und wie lange dauern sie?\nFrau Böck: Wer tagsüber arbeitet, kommt abends zu uns – ein solcher Abendkurs dauert insgesamt neun Monate.\nModeratorin: Bieten Sie auch etwas für jüngere Teilnehmer an?\nFrau Böck: Ja! Für Jugendliche, die bald eine österreichische Hauptschule besuchen wollen, organisieren wir einen ganz eigenen Deutsch-Vorbereitungskurs.\nModeratorin: Geht es bei UKI nur um die deutsche Sprache oder auch um andere Fächer?\nFrau Böck: Wir haben auch Kurse, die gar nichts mit Deutschlernen zu tun haben – etwa Computerkurse, Gesundheitsberatung und Buchhaltung.\nModeratorin: Unterrichten Ihre Deutschlehrerinnen gleichzeitig auch als Sozialarbeiterinnen?\nFrau Böck: Ja, ganz genau! Alle unsere Deutschlehrerinnen haben auch eine sozialpädagogische Ausbildung und arbeiten gleichzeitig als Sozialarbeiterinnen für unsere Teilnehmerinnen.\nModeratorin: Wobei helfen diese Sozialarbeiter konkret?\nFrau Böck: Wenn jemand Schwierigkeiten mit Behörden, Aufenthaltsgenehmigungen oder Ämtern hat, gehen unsere Sozialarbeiterinnen oft sogar mit oder füllen Anträge aus.\nModeratorin: Bereiten Sie die Frauen auch auf den Arbeitsmarkt vor?\nFrau Böck: Selbstverständlich! In unseren Kursen schreiben wir gemeinsam Lebensläufe und stellen komplette Bewerbungsunterlagen zusammen.\nModeratorin: Sitzen Mütter und ihre Kinder eigentlich zusammen im selben Klassenzimmer?\nFrau Böck: Nein, auf keinen Fall: Während die Frauen konzentriert im Seminarraum lernen, spielen die Kinder nebenan in einer liebevollen Kinderbetreuung.\nModeratorin: Machen neue Gesetze Ihnen Ihre tägliche Arbeit manchmal schwerer?\nFrau Böck: Im Gegenteil – klare gesetzliche Regelungen helfen uns sogar, weil unsere Klientinnen genau wissen, welche Rechte und Kursansprüche sie haben.',
    items: [
      {
        itemNumber: 46,
        statement: 'Das Ziel des Vereins UKI ist, ausländische Bürger in Österreich zu unterstützen.',
        correctOption: 'F',
        explanation: 'UKI richtet sich gezielt an ausländische Frauen, nicht pauschal an alle Bürger.',
      },
      {
        itemNumber: 47,
        statement: 'Der Verein wendet sich besonders an internationale Manager, weil diese den Verein finanziell unterstützen.',
        correctOption: 'F',
        explanation: 'Die Teilnehmerinnen sind keine Manager; finanziert wird der Verein durch öffentliche Gelder.',
      },
      {
        itemNumber: 48,
        statement: 'Die Abendkurse für Berufstätige dauern neun Monate.',
        correctOption: 'R',
        explanation: 'Berufstätige besuchen die Abendkurse über neun Monate.',
      },
      {
        itemNumber: 49,
        statement: 'Es gibt einen speziellen Deutschkurs für Jugendliche, die eine österreichische Hauptschule besuchen wollen.',
        correctOption: 'R',
        explanation: 'Für künftige Hauptschüler wird ein eigener Vorbereitungskurs angeboten.',
      },
      {
        itemNumber: 50,
        statement: 'Es gibt auch Kurse, die nichts mit Deutschlernen zu tun haben.',
        correctOption: 'R',
        explanation: 'Der Verein bietet auch Computer-, Gesundheits- und Buchhaltungskurse an.',
      },
      {
        itemNumber: 51,
        statement: 'Die Deutschlehrer sind gleichzeitig auch Sozialarbeiter.',
        correctOption: 'R',
        explanation: 'Frau Böck bestätigt, dass die Deutschlehrerinnen zugleich als Sozialarbeiterinnen arbeiten.',
      },
      {
        itemNumber: 52,
        statement: 'Sozialarbeiter helfen Ausländern bei Problemen mit Ämtern.',
        correctOption: 'R',
        explanation: 'Sie unterstützen beim Ausfüllen von Anträgen und bei Behördengängen.',
      },
      {
        itemNumber: 53,
        statement: 'Im Kurs werden Papiere für eine Bewerbung vorbereitet.',
        correctOption: 'R',
        explanation: 'Gemeinsam werden Lebensläufe und vollständige Bewerbungspapiere erstellt.',
      },
      {
        itemNumber: 54,
        statement: 'Frauen und Kinder lernen im Unterricht gemeinsam Deutsch.',
        correctOption: 'F',
        explanation: 'Die Kinder werden während des Unterrichts in einem separaten Raum betreut.',
      },
      {
        itemNumber: 55,
        statement: 'Die Gesetze machen die Arbeit von Frau Böck schwerer.',
        correctOption: 'F',
        explanation: 'Klare Gesetze erleichtern die Beratung sogar.',
      },
    ],
  },

  torgau: {
    instruction: HV2_INSTRUCTION,
    maxPlaysStrict: 2,
    audioUrl: '/audio/hv2-torgau.m4a',
    transcript:
      'Moderator: Schönen guten Tag aus Torgau! Unser Gast heute ist Frau Weber vom Tourismusbüro. Frau Weber, warum kommen eigentlich die meisten Urlauber in Ihre Stadt?\nFrau Weber: Hallo! Die meisten Touristen besuchen unsere Stadt wegen der berühmten historischen Sehenswürdigkeiten, vor allem wegen des alten Schlosses Hartenfels und der wunderschönen Renaissance-Altstadt.\nModerator: Direkt beim Schloss gibt es ja auch den neuen Spielpark Hartenfels. Steht der dort schon seit vielen Jahrzehnten?\nFrau Weber: Nein, überhaupt nicht! Wir haben diesen großen Abenteuerspielpark erst letzten Sommer neu eröffnet.\nModerator: Haben Kinder rund um Torgau denn noch viele andere Freizeitparks oder Schwimmbäder?\nFrau Weber: Leider kaum – außerhalb unseres Spielparks gibt es in der direkten Umgebung sonst nur sehr wenige Freizeitmöglichkeiten für Kinder.\nModerator: Was macht den Spielpark Hartenfels denn so besonders im Vergleich zum Spielplatz vor der eigenen Haustür?\nFrau Weber: Wir bieten dort ungewöhnliche Holzlandschaften, Kletterburgen und Wasserläufe – Dinge, die Kinder zu Hause im eigenen Garten eben nicht haben.\nModerator: Dürfen die Kinder dort auch selbst kreativ werden?\nFrau Weber: Unbedingt! Im Holzdorf liegen Werkbänke, Bretter und ungefährliche Holzhämmer bereit, sodass kleine Baumeister unter Anleitung eigene Hütten bauen können.\nModerator: Direkt daneben fließt ein kleiner Bach – ist das Spielen am Wasser gefährlich?\nFrau Weber: Nein, das Wasser ist nur knöcheltief und ganz ruhig; am Bach kann wirklich nichts Schlimmes passieren.\nModerator: Müssen Vater und Mutter beide ununterbrochen neben ihren Kindern stehen?\nFrau Weber: Nein, nicht einmal ein Elternteil muss die ganze Zeit dabeibleiben – schon gar nicht beide zusammen!\nModerator: Ab welchem Alter und bis zu welchem Alter übernehmen Ihre Betreuer die Aufsicht?\nFrau Weber: Kinder zwischen acht und zwölf Jahren werden bei uns stundenweise von pädagogischen Aufsichtspersonen betreut; jüngere Kinder bis sieben Jahre müssen dagegen von den Eltern begleitet werden.\nModerator: Was kostet derzeit die Tageskarte?\nFrau Weber: Zur großen Freude aller Familien ist der Eintritt in den gesamten Spielpark aktuell komplett kostenlos!\nModerator: Und wie gefällt den kleinen Gästen anschließend die historische Führung durch das Schloss?\nFrau Weber: Ehrlich gesagt finden die Kinder die lange Schlossführung meistens ziemlich trocken und langweilig – nur die Erwachsenen hören begeistert zu!',
    items: [
      {
        itemNumber: 46,
        statement: 'Viele Touristen besuchen Torgau wegen seiner historischen Sehenswürdigkeiten.',
        correctOption: 'R',
        explanation: 'Die meisten Besucher kommen wegen Schloss Hartenfels und der historischen Altstadt.',
      },
      {
        itemNumber: 47,
        statement: 'Den Spielpark Hartenfels gibt es schon seit vielen Jahren.',
        correctOption: 'F',
        explanation: 'Der Spielpark wurde erst letzten Sommer neu eröffnet.',
      },
      {
        itemNumber: 48,
        statement: 'Außer dem Spielpark gibt es in der Umgebung viele andere Freizeitmöglichkeiten für Kinder.',
        correctOption: 'F',
        explanation: 'Sonst gibt es in der Umgebung leider nur sehr wenige Freizeitmöglichkeiten für Kinder.',
      },
      {
        itemNumber: 49,
        statement: 'Der Spielpark bietet den Kindern Spielmöglichkeiten, die sie zu Hause nicht haben.',
        correctOption: 'R',
        explanation: 'Die großen Holzlandschaften und Wasserläufe hat man zu Hause nicht.',
      },
      {
        itemNumber: 50,
        statement: 'Die Kinder können im Spielpark auch selbst etwas bauen.',
        correctOption: 'R',
        explanation: 'Im Holzdorf stehen Materialien bereit, um kleine Hütten selbst zu bauen.',
      },
      {
        itemNumber: 51,
        statement: 'Das Spielen am Bach kann für die Kinder gefährlich werden.',
        correctOption: 'F',
        explanation: 'Der Bach ist ganz flach und ruhig, sodass dort nichts passieren kann.',
      },
      {
        itemNumber: 52,
        statement: 'Beide Elternteile müssen auf die Kinder aufpassen.',
        correctOption: 'F',
        explanation: 'Es müssen nicht beide Elternteile gleichzeitig dabeibleiben.',
      },
      {
        itemNumber: 53,
        statement: 'Im Spielpark können Kinder bis zum Alter von sieben Jahren von Aufsichtspersonen betreut werden.',
        correctOption: 'F',
        explanation: 'Betreuung gibt es erst für Kinder ab acht Jahren; jüngere Kinder bis sieben müssen von Eltern begleitet werden.',
      },
      {
        itemNumber: 54,
        statement: 'Der Eintritt in den Spielpark ist zurzeit frei.',
        correctOption: 'R',
        explanation: 'Aktuell ist der Eintritt in den Spielpark komplett kostenlos.',
      },
      {
        itemNumber: 55,
        statement: 'Die Schlossführung bereitet Kindern und Erwachsenen viel Spaß.',
        correctOption: 'F',
        explanation: 'Während Erwachsene begeistert sind, finden Kinder die lange Führung meistens langweilig.',
      },
    ],
  },

  wenger: {
    instruction: HV2_INSTRUCTION,
    maxPlaysStrict: 2,
    audioUrl: '/audio/hv2-wenger.m4a',
    transcript:
      'Moderator: Bei uns im Studio sitzt heute Frau Wenger von der Freiwilligen Feuerwehr. Frau Wenger, war Feuerwehrfrau schon als kleines Mädchen Ihr Traum?\nFrau Wenger: Nein, gar nicht! Eigentlich wollte ich als Kind immer Friseurin werden – erst vor fünf Jahren hat mich mein Freund zu einer Übung mitgenommen.\nModerator: Und heute löschen Sie beide zusammen Brände?\nFrau Wenger: Ja, genau! Mein Freund und ich sind beide aktiv dabei und haben damit eine wunderbare gemeinsame Freizeitbeschäftigung gefunden.\nModeratorin: Mussten Sie privat denn schon einmal bei einer Freundin eingreifen, als deren Wohnung brannte?\nFrau Wenger: Nein, zum Glück hat noch nie die Wohnung einer Freundin gebrannt! Unsere Einsätze waren bisher immer bei fremden Haushalten oder Verkehrsunfällen.\nModerator: Wie gehen Sie vor, wenn bei einem Einsatz plötzlich ein technisches Gerät klemmt?\nFrau Wenger: Da macht niemand etwas auf eigene Faust – Probleme mit Pumpen oder Werkzeugen lösen wir bei uns immer ruhig und gemeinsam im Team.\nModerator: War der Lehrgang zur Feuerwehrfrau leicht zu schaffen?\nFrau Wenger: Ganz und gar nicht! Die körperliche Ausbildung mit schwerem Atemschutzgerät und Leitern war wirklich extrem anstrengend.\nModerator: Passt Ihnen die normale Uniform Ihrer Kollegen denn überhaupt?\nFrau Wenger: Oh ja, inzwischen produziert unser Hersteller spezielle Damengrößen mit perfektem Schnitt; die Zeiten von zu großen Männerjacken sind vorbei.\nModerator: Ihr Pieper kann ja mitten in der Nacht losgehen. Stört Sie diese ständige Bereitschaft?\nFrau Wenger: Überhaupt nicht! Dass ich jederzeit zu Notfällen gerufen werden kann, finde ich spannend und gibt meiner Freizeit einen echten Sinn.\nModerator: Haben Sie als Feuerwehrfrau schon viele schreckliche Verkehrsunfälle erlebt?\nFrau Wenger: Zum Glück noch nicht – in unserer kleinen Ortswehr geht es meistens um umgestürzte Bäume oder Keller unter Wasser.\nModerator: Erwarten Sie von Ihren männlichen Kameraden besondere Rücksicht?\nFrau Wenger: Auf gar keinen Fall möchte ich anders behandelt werden als die Männer – gleiche Rechte, gleiche Pflichten!\nModerator: Wenn jetzt Hörerinnen oder Hörer mitmachen wollen, sollen sie sich direkt bei Ihnen privat melden?\nFrau Wenger: Bitte nicht bei mir persönlich anrufen, sondern einfach jeden ersten Montag im Monat um neunzehn Uhr beim Feuerwehrhaus vorbeikommen!',
    items: [
      {
        itemNumber: 46,
        statement: 'Frau Wenger wollte schon immer als Feuerwehrfrau arbeiten.',
        correctOption: 'F',
        explanation: 'Als Kind wollte sie Friseurin werden und kam erst vor fünf Jahren durch ihren Freund zur Feuerwehr.',
      },
      {
        itemNumber: 47,
        statement: 'Frau Wenger und ihr Freund haben nun eine gemeinsame Freizeitbeschäftigung.',
        correctOption: 'R',
        explanation: 'Beide sind gemeinsam in der Feuerwehr aktiv.',
      },
      {
        itemNumber: 48,
        statement: 'Frau Wenger hat bereits einer Freundin geholfen, deren Wohnung brannte.',
        correctOption: 'F',
        explanation: 'Bei einer Freundin gab es bisher glücklicherweise noch keinen Wohnungsbrand.',
      },
      {
        itemNumber: 49,
        statement: 'Probleme mit Geräten werden im Team gelöst.',
        correctOption: 'R',
        explanation: 'Technische Schwierigkeiten löst die Mannschaft immer gemeinsam.',
      },
      {
        itemNumber: 50,
        statement: 'Die Ausbildung zur Feuerwehrfrau war sehr anstrengend.',
        correctOption: 'R',
        explanation: 'Die praktischen Übungen mit Atemschutz und Leitern waren extrem anstrengend.',
      },
      {
        itemNumber: 51,
        statement: 'Die Kleidung der Feuerwehrleute passt oft nur Männern.',
        correctOption: 'F',
        explanation: 'Es gibt längst passende Damengrößen mit gutem Schnitt.',
      },
      {
        itemNumber: 52,
        statement: 'Dass sie jederzeit zu Notfällen gerufen werden kann, findet Frau Wenger spannend.',
        correctOption: 'R',
        explanation: 'Sie empfindet die ständige Bereitschaft als spannend und sinnvoll.',
      },
      {
        itemNumber: 53,
        statement: 'Als Feuerwehrfrau hat Frau Wenger schon viele Unfälle gesehen.',
        correctOption: 'F',
        explanation: 'Bisher hatte ihre Wehr eher Stürme und Wasser im Keller als viele Unfälle.',
      },
      {
        itemNumber: 54,
        statement: 'Frau Wenger möchte von ihren männlichen Kollegen anders behandelt werden.',
        correctOption: 'F',
        explanation: 'Sie lehnt eine Sonderbehandlung ausdrücklich ab.',
      },
      {
        itemNumber: 55,
        statement: 'Interessenten sollen sich bei Frau Wenger melden.',
        correctOption: 'F',
        explanation: 'Man soll nicht bei ihr anrufen, sondern montags direkt zum Feuerwehrhaus kommen.',
      },
    ],
  },

  wallnerCalletti: {
    instruction: HV2_INSTRUCTION,
    maxPlaysStrict: 2,
    audioUrl: '/audio/hv2-wallner-calletti.m4a',
    transcript:
      'Moderatorin: Liebe Hörerinnen und Hörer, heute begrüßen wir Frau Wallner-Calletti live aus Rom. Sie leben schon recht lange in Italien – sind es jetzt genau fünf Jahre?\nFrau Wallner-Calletti: Nein, inzwischen lebe ich sogar schon seit achtzehn Jahren hier in Rom!\nModeratorin: Wie kam es eigentlich dazu, dass Sie aus Wien weggezogen sind?\nFrau Wallner-Calletti: Eigentlich wollte ich nach dem Studium nur für ein einziges Jahr als Deutschlehrerin an einem italienischen Gymnasium unterrichten – mehr war gar nicht geplant.\nModeratorin: Und dort haben Sie wahrscheinlich beim gemeinsamen Italienischkurs Ihren Mann kennengelernt?\nFrau Wallner-Calletti: Nein, nicht in einem Sprachkurs! Mein späterer Mann war der Bruder einer italienischen Kollegin und lud mich zum Abendessen ein.\nModeratorin: Heute kennen viele Römer Sie als Chefin eines ganz besonderen Lokals...\nFrau Wallner-Calletti: Ja, vor zehn Jahren habe ich mitten in Rom ein echtes Wiener Restaurant eröffnet, mit Schnitzel, Tafelspitz und Apfelstrudel.\nModeratorin: Mussten Sie am Anfang zuerst einmal richtig kochen lernen?\nFrau Wallner-Calletti: Nein, kochen konnte ich schon von meiner Wiener Großmutter perfekt! Das Problem waren anfangs eher die Einkäufe und die Sprache.\nModeratorin: Stimmt es, dass Ihnen inzwischen nebenan auch eine klassische italienische Weinbar gehört?\nFrau Wallner-Calletti: Nein, da hat die Presse etwas verwechselt: Ein Weinlokal besitze ich nicht, mein Restaurant reicht mir völlig aus!\nModeratorin: Hat die italienische Bürokratie Ihnen dabei ständig Steine in den Weg gelegt?\nFrau Wallner-Calletti: Nicht immer – klar gab es ein paar Formulare, aber die meisten Beamten im Rathaus waren freundlich und sehr hilfsbereit.\nModeratorin: Ihre Tochter wächst in Rom auf – welche Sprachen spricht sie?\nFrau Wallner-Calletti: Ich spreche zu Hause konsequent Deutsch mit ihr und mein Mann Italienisch, so lernt sie beide Sprachen von klein auf.\nModeratorin: Planen Sie schon das nächste Projekt, vielleicht eine Filiale des Wiener Café Central in Rom?\nFrau Wallner-Calletti: Ach nein, eine große Kaffeehauskette möchte ich ganz bestimmt nicht eröffnen; mir liegt unsere gemütliche Einzelküche am Herzen.\nModeratorin: Welchen Rat geben Sie Deutschen und Österreichern, die im Ausland ein Lokal eröffnen wollen?\nFrau Wallner-Calletti: Ich bin fest davon überzeugt: Man kann überall auf der Welt Erfolg haben, wenn man fleißig ist und sich ehrlich bemüht!',
    items: [
      {
        itemNumber: 46,
        statement: 'Frau Wallner-Calletti lebt seit fünf Jahren in Italien.',
        correctOption: 'F',
        explanation: 'Sie lebt bereits seit achtzehn Jahren in Rom.',
      },
      {
        itemNumber: 47,
        statement: 'Sie wollte zuerst nur ein Jahr an einem italienischen Gymnasium unterrichten.',
        correctOption: 'R',
        explanation: 'Ursprünglich war nach dem Studium nur ein einziges Jahr in Italien geplant.',
      },
      {
        itemNumber: 48,
        statement: 'Sie hat ihren Mann bei einem Italienischkurs kennengelernt.',
        correctOption: 'F',
        explanation: 'Ihr Mann war der Bruder einer italienischen Kollegin.',
      },
      {
        itemNumber: 49,
        statement: 'Sie eröffnete ein Wiener Restaurant in Rom.',
        correctOption: 'R',
        explanation: 'Sie führt ein Wiener Spezialitätenrestaurant mitten in Rom.',
      },
      {
        itemNumber: 50,
        statement: 'Sie hatte am Anfang große Probleme, da sie das Kochen erst lernen musste.',
        correctOption: 'F',
        explanation: 'Kochen hatte sie bereits perfekt von ihrer Großmutter gelernt.',
      },
      {
        itemNumber: 51,
        statement: 'Frau Wallner-Calletti besitzt inzwischen auch ein italienisches Weinlokal.',
        correctOption: 'F',
        explanation: 'Sie besitzt nur ihr Wiener Restaurant, kein zweites Weinlokal.',
      },
      {
        itemNumber: 52,
        statement: 'Sie hatte immer große Schwierigkeiten mit den Behörden.',
        correctOption: 'F',
        explanation: 'Die meisten Beamten im Rathaus waren freundlich und hilfsbereit.',
      },
      {
        itemNumber: 53,
        statement: 'Ihre Tochter lernt die deutsche und die italienische Sprache.',
        correctOption: 'R',
        explanation: 'Zu Hause spricht die Mutter Deutsch und der Vater Italienisch mit ihr.',
      },
      {
        itemNumber: 54,
        statement: 'Sie möchte bald eine Filiale des Wiener Café Central in Rom eröffnen.',
        correctOption: 'F',
        explanation: 'Sie plant ausdrücklich keine Filiale des Café Central.',
      },
      {
        itemNumber: 55,
        statement: 'Sie glaubt, dass man überall Erfolg haben kann, wenn man sich bemüht.',
        correctOption: 'R',
        explanation: 'Wer fleißig ist und sich bemüht, kann überall erfolgreich sein.',
      },
    ],
  },

  mahler: {
    instruction: HV2_INSTRUCTION,
    maxPlaysStrict: 2,
    audioUrl: '/audio/hv2-mahler.m4a',
    transcript:
      'Frau Bach: Guten Tag, Herr Mahler! Als Personalchef wissen Sie genau, worauf Firmen bei Praktika achten. Dienen Praktika vor allem zur Vorbereitung auf das Hochschulstudium?\nHerr Mahler: Guten Tag, Frau Bach! Nein, das ist ein Missverständnis: Mit einem Praktikum testen junge Leute vor allem den praktischen Berufsalltag in Firmen, nicht den Lernstoff der Universität.\nFrau Bach: Kann man in Ihrem Unternehmen denn verschiedene Bereiche kennenlernen?\nHerr Mahler: Ja, natürlich! Wir bieten jungen Leuten Plätze in den verschiedensten Abteilungen an – vom Marketing bis zur Logistik.\nFrau Bach: Bekommen denn alle Ihre ehemaligen Praktikantinnen und Praktikanten anschließend einen festen Vertrag bei Ihnen?\nHerr Mahler: Leider können wir nicht alle übernehmen, dazu fehlen oft schlicht die offenen Stellen – aber ein gutes Zeugnis für die Zukunft gibt es immer.\nFrau Bach: Achten Sie bei den Bewerbungen vor allem auf glänzende Schulzeugnisse?\nHerr Mahler: Noten schaue ich natürlich an, aber viel wichtiger als das Schulzeugnis ist mir, wie motiviert jemand im kurzen Gespräch wirkt.\nFrau Bach: Was wünschen Sie sich von einem guten Praktikanten im Büroalltag?\nHerr Mahler: Praktikanten sollten nicht nur warten, sondern selbst die Augen aufmachen und merken, wo gerade eine helfende Hand gebraucht wird.\nFrau Bach: Stören frische Ideen von Praktikanten manchmal den gewohnten Ablauf?\nHerr Mahler: Im Gegenteil! Wir freuen uns riesig über neue Impulse und unkonventionelle Vorschläge.\nFrau Bach: Wie wichtig ist Ihnen die Zusammenarbeit mit Kolleginnen und Kollegen?\nHerr Mahler: Teamarbeit steht bei uns ganz oben auf der Liste – Einzelkämpfer haben es schwer.\nFrau Bach: Frau Bach, Sie beraten Studierende – welche typische Umstellung fällt Praktikanten schwer?\nFrau Bach: Viele Praktikanten verhalten sich im Betrieb leider noch genauso wie in der Schule oder im Hörsaal: Sie sitzen still da und warten auf Aufgaben, statt selbst mitzudenken.\nFrau Bach: Stimmt es also, dass gezeigtes Interesse Türen öffnet?\nHerr Mahler: Absolut! Wer viele Fragen stellt und echtes Interesse an unserer Arbeit zeigt, sammelt sofort Pluspunkte.\nFrau Bach: Und Ihr wichtigster Schlusstipp?\nHerr Mahler: Unterstützen Sie das Team vom ersten Tag an mit Fleiß, Pünktlichkeit und guter Laune – dann bleibt das Praktikum für alle ein Gewinn!',
    items: [
      {
        itemNumber: 46,
        statement: 'Mit einem Praktikum können sich Jugendliche auf das Studium vorbereiten.',
        correctOption: 'F',
        explanation: 'Ein Praktikum bereitet auf den praktischen Berufsalltag vor, nicht auf das Studium.',
      },
      {
        itemNumber: 47,
        statement: 'Herrn Mahlers Firma bietet jungen Leuten in verschiedenen Abteilungen ein Praktikum an.',
        correctOption: 'R',
        explanation: 'Praktika sind in unterschiedlichsten Abteilungen von Marketing bis Logistik möglich.',
      },
      {
        itemNumber: 48,
        statement: 'Herrn Mahlers Firma stellt alle Praktikanten nach der Ausbildung ein.',
        correctOption: 'F',
        explanation: 'Nicht alle können übernommen werden, weil manchmal offene Stellen fehlen.',
      },
      {
        itemNumber: 49,
        statement: 'Bei einer Bewerbung ist das Schulzeugnis für Herrn Mahler das Wichtigste.',
        correctOption: 'F',
        explanation: 'Motivation im Gespräch ist ihm viel wichtiger als das reine Schulzeugnis.',
      },
      {
        itemNumber: 50,
        statement: 'Praktikanten sollten selbst erkennen, wo man sie brauchen könnte.',
        correctOption: 'R',
        explanation: 'Sie sollen mitdenken und selbst merken, wo Hilfe benötigt wird.',
      },
      {
        itemNumber: 51,
        statement: 'Herr Mahler meint, dass die Ideen der Praktikanten bei der Arbeit stören.',
        correctOption: 'F',
        explanation: 'Im Gegenteil: Er freut sich über neue Impulse und eigene Ideen.',
      },
      {
        itemNumber: 52,
        statement: 'Herr Mahler legt großen Wert auf Teamarbeit.',
        correctOption: 'R',
        explanation: 'Teamarbeit steht in seiner Abteilung ganz oben.',
      },
      {
        itemNumber: 53,
        statement: 'Nach Frau Bachs Meinung verhalten sich Praktikanten im Betrieb oft wie in der Schule oder an der Universität.',
        correctOption: 'R',
        explanation: 'Frau Bach beobachtet, dass viele passiv auf Aufgaben warten wie in Schule oder Hörsaal.',
      },
      {
        itemNumber: 54,
        statement: 'Für den Praktikanten ist es gut, wenn er Interesse an der Arbeit zeigt.',
        correctOption: 'R',
        explanation: 'Wer Interesse zeigt und Fragen stellt, sammelt sofort Pluspunkte.',
      },
      {
        itemNumber: 55,
        statement: 'Herr Mahler empfiehlt den Praktikanten, das Team mit Fleiß und guter Laune zu unterstützen.',
        correctOption: 'R',
        explanation: 'Fleiß und gute Laune nennt er als wichtigen Schlusstipp.',
      },
    ],
  },

  schuetz: {
    instruction: HV2_INSTRUCTION,
    maxPlaysStrict: 2,
    audioUrl: '/audio/hv2-schuetz.m4a',
    transcript:
      'Moderatorin: Guten Abend, Herr Schütz! Sie steuern Ihr Taxi jetzt schon... wie lange durch unsere Straßen?\nHerr Schütz: Guten Abend! Ach, nächstes Jahr feiere ich mein fünfundzwanzigjähriges Jubiläum hinter dem Steuer – ein richtiger Alter Hase also!\nModeratorin: Vor Ihrem Umzug hierher haben Sie in einer kleinen Kreisstadt gearbeitet. Saßen dort auch viele Geschäftsleute in Ihrem Wagen?\nHerr Schütz: Keineswegs! In jener Kleinstadt fuhren fast nur Rentner zum Arzt oder Familien zum Einkaufen mit – Geschäftsleute hatte ich dort überhaupt keine als Kunden.\nModeratorin: In zwanzig Jahren lernt man tausende Menschen kennen. Hat es bei einer Fahrt vielleicht sogar einmal persönlich gefunkt?\nHerr Schütz: Nein, so etwas passiert wohl nur im Kinofilm – verliebt habe ich mich im Taxi wirklich noch nie.\nModeratorin: Warum schütten manche Fahrgäste auf der Rückbank eigentlich sofort ihr Herz aus?\nHerr Schütz: Weil sie genau wissen: Der Fahrer kennt weder ihre Nachbarn noch ihre Familie, morgen sieht man sich nie wieder.\nModeratorin: Erzählen Männer genauso viel Privates wie Frauen?\nHerr Schütz: Ganz genauso oft! Entgegen dem Klischee plaudern auch männliche Gäste bei mir am liebsten über Liebe, Eheprobleme und Familie statt über Fußball oder Aktien.\nModeratorin: Nutzen Sie auch selbst die Gespräche manchmal für sich?\nHerr Schütz: Nein, ehrlich gesagt bleiben Tipps fast immer aus – da fahre ich meistens doch lieber auf meiner gewohnten Route weiter.\nModeratorin: Was machen Sie eigentlich, um nach langen Schichten wieder fit zu werden? Steht Sport ganz oben?\nHerr Schütz: Ja, ganz eindeutig! Bewegung in der Natur ist für mich die Nummer eins in meiner freien Zeit.\nModeratorin: Gehen Sie dann auch gern ins Hallenbad schwimmen?\nHerr Schütz: Früher ja, aber inzwischen bekomme ich vom Chlorwasser leider rote Augen und entspanne nach der Schicht lieber bei einer langen Radtour durch den Wald.\nModeratorin: Fahren Sie überwiegend nachts oder tagsüber?\nHerr Schütz: Früher mochte ich die Nachtschichten, doch heute steige ich bewusst nur noch bei Tageslicht ein und überlasse die späten Stunden den Kollegen.\nModeratorin: Haben jüngere Kollegen weniger Angst vor nächtlichen Fahrten als Sie?\nHerr Schütz: Überhaupt nicht – nachts im Dunkeln sind auch die jungen Fahrer oft ziemlich nervös.',
    items: [
      {
        itemNumber: 46,
        statement: 'Herr Schütz arbeitet erst seit kurzer Zeit als Taxifahrer.',
        correctOption: 'F',
        explanation: 'Er arbeitet bereits seit fast 25 Jahren als Taxifahrer.',
      },
      {
        itemNumber: 47,
        statement: 'In der Kleinstadt hatte Herr Schütz keine Geschäftsleute als Kunden.',
        correctOption: 'R',
        explanation: 'In der Kleinstadt fuhren fast nur Rentner und Familien mit, keine Geschäftsleute.',
      },
      {
        itemNumber: 48,
        statement: 'Herr Schütz hat sich schon einmal in einen Fahrgast verliebt.',
        correctOption: 'F',
        explanation: 'Im Taxi hat er sich noch nie verliebt.',
      },
      {
        itemNumber: 49,
        statement: 'Die Fahrgäste erzählen viel, weil sie den Taxifahrer nicht kennen.',
        correctOption: 'R',
        explanation: 'Gerade weil er ein Fremder ist, öffnen sich viele Gäste.',
      },
      {
        itemNumber: 50,
        statement: 'Männer sprechen oft über unpersönliche Dinge.',
        correctOption: 'F',
        explanation: 'Männer sprechen im Taxi laut Herrn Schütz am liebsten über sehr persönliche Dinge.',
      },
      {
        itemNumber: 51,
        statement: 'Herr Schütz bekommt von den Fahrgästen manchmal auch einen Tipp.',
        correctOption: 'F',
        explanation: 'Brauchbare Tipps bleiben eigentlich fast immer aus.',
      },
      {
        itemNumber: 52,
        statement: 'In der Freizeit steht Sport für Herrn Schütz an erster Stelle.',
        correctOption: 'R',
        explanation: 'Sport und Bewegung sind in seiner Freizeit die Nummer eins.',
      },
      {
        itemNumber: 53,
        statement: 'Beim Schwimmen kann sich Herr Schütz von einem anstrengenden Tag erholen.',
        correctOption: 'F',
        explanation: 'Vom Chlorwasser bekommt er rote Augen; er erholt sich lieber beim Radfahren.',
      },
      {
        itemNumber: 54,
        statement: 'Herr Schütz hat sich entschieden, nur am Tag Taxi zu fahren.',
        correctOption: 'R',
        explanation: 'Er arbeitet heute bewusst ausschließlich bei Tageslicht.',
      },
      {
        itemNumber: 55,
        statement: 'Nach Meinung von Herrn Schütz haben jüngere Taxifahrer weniger Angst, nachts zu fahren.',
        correctOption: 'F',
        explanation: 'Auch jüngere Fahrer sind nachts oft mindestens genauso nervös.',
      },
    ],
  },

  spitex: {
    instruction: HV2_INSTRUCTION,
    maxPlaysStrict: 2,
    audioUrl: '/audio/hv2-spitex.m4a',
    transcript:
      'Moderatorin: Hallo Herr Maurer! Sie arbeiten bei der Schweizer Pflegeorganisation Spitex. Gibt es ähnliche Dienste eigentlich auch im Ausland, zum Beispiel in Deutschland?\nHerr Maurer: Ja, auch in Deutschland entstehen immer mehr ambulante Pflegedienste, die sich um alte und kranke Menschen kümmern.\nModeratorin: Kümmert sich die Spitex auch im Krankenhaus noch um Patienten?\nHerr Maurer: Ja, oft arbeiten wir schon im Krankenhaus eng mit dem Personal zusammen und versorgen dort alte oder kranke Menschen weiter, bevor sie nach Hause entlassen werden.\nModeratorin: Man sagt, die Spitex habe zwei große Aufgabenbereiche – stimmt das?\nHerr Maurer: Eigentlich sind es mindestens drei ganz verschiedene Bereiche: Krankenpflege, Haushaltshilfe und die persönliche Beratung der Angehörigen.\nModeratorin: Darf jeder Mitarbeiter alle medizinischen Tätigkeiten übernehmen?\nHerr Maurer: Nein! Spritzen geben oder Verbände kontrollieren sind Aufgaben, die ausschließlich eine examinierte Krankenschwester erledigen darf.\nModeratorin: Kommt Ihre Organisation nur zu Seniorinnen und Senioren?\nHerr Maurer: Nein, wir betreuen nicht nur alte Leute, sondern zum Beispiel auch junge Mütter nach einer schweren Operation oder verunglückte Sportler.\nModeratorin: Wie wird das Ganze bezahlt? Übernehmen die Krankenkassen den kompletten Betrag der Spitex direkt als Zuschuss?\nHerr Maurer: Nein, direkt vom Bund oder pauschal von der Kasse bekommt der Verein leider gar kein Geld – wir stellen Rechnungen an Gemeinden und Patienten.\nModeratorin: Zahlen die Krankenkassen denn überhaupt für ambulante Pflege insgesamt viel aus?\nHerr Maurer: Ja, insgesamt geben die Schweizer Krankenkassen heute tatsächlich den größten Teil ihres Budgets für ambulante Dienste wie die Spitex statt für teure Neubauten aus.\nModeratorin: Sind die Stundensätze für die Kunden bezahlbar?\nHerr Maurer: Ja, ich finde den verlangten Preis pro Stunde absolut fair und völlig in Ordnung für die gebotene Facharbeit.\nModeratorin: Ist die Spitex überall in der ganzen Schweiz eine rein private Firma?\nHerr Maurer: Nein, ganz unterschiedlich – meistens handelt es sich um gemeinnützige, von den Gemeinden unterstützte Vereine, keine rein privaten Unternehmen.\nModeratorin: Plant Ihre Organisation künftig, ihre Dienste auch in Deutschland anzubieten?\nHerr Maurer: Nein, unsere schweizerischen Ortsvereine bleiben selbstverständlich hier in der Schweiz tätig.',
    items: [
      {
        itemNumber: 46,
        statement: 'In Deutschland gibt es immer mehr Organisationen, die sich um alte und kranke Menschen kümmern.',
        correctOption: 'R',
        explanation: 'Auch in Deutschland entstehen immer mehr ambulante Dienste für alte und kranke Menschen.',
      },
      {
        itemNumber: 47,
        statement: 'Die Spitex versorgt alte oder kranke Menschen auch im Krankenhaus.',
        correctOption: 'R',
        explanation: 'Sie arbeitet eng mit Kliniken zusammen und betreut Patienten bereits dort.',
      },
      {
        itemNumber: 48,
        statement: 'Die Spitex hat zwei große Aufgabenbereiche.',
        correctOption: 'F',
        explanation: 'Es sind drei Bereiche: Krankenpflege, Haushaltshilfe und Angehörigenberatung.',
      },
      {
        itemNumber: 49,
        statement: 'Es gibt Aufgaben, die nur von einer Krankenschwester gemacht werden dürfen.',
        correctOption: 'R',
        explanation: 'Medizinische Maßnahmen wie Spritzen darf nur eine Krankenschwester durchführen.',
      },
      {
        itemNumber: 50,
        statement: 'Die Spitex kümmert sich nur um alte Leute.',
        correctOption: 'F',
        explanation: 'Sie hilft beispielsweise auch jungen Müttern oder verletzten Sportlern.',
      },
      {
        itemNumber: 51,
        statement: 'Die Spitex bekommt Geld von den Krankenkassen.',
        correctOption: 'F',
        explanation: 'Der Verein erhält keine direkten pauschalen Mittel von Krankenkassen.',
      },
      {
        itemNumber: 52,
        statement: 'Die Krankenkassen geben den größten Teil ihres Geldes für die Spitex aus.',
        correctOption: 'R',
        explanation: 'Die Kassen wenden inzwischen den größten Budgetanteil für ambulante Pflege auf.',
      },
      {
        itemNumber: 53,
        statement: 'Herr Maurer findet den Preis pro Stunde in Ordnung.',
        correctOption: 'R',
        explanation: 'Er hält den Stundensatz für absolut fair und angemessen.',
      },
      {
        itemNumber: 54,
        statement: 'Die Spitex ist in der ganzen Schweiz eine private Organisation.',
        correctOption: 'F',
        explanation: 'Meist handelt es sich um gemeinnützige Vereine mit Gemeindeunterstützung.',
      },
      {
        itemNumber: 55,
        statement: 'In Zukunft betreut die Spitex auch die alten Menschen in Deutschland.',
        correctOption: 'F',
        explanation: 'Die Spitex bleibt auf die Schweiz beschränkt.',
      },
    ],
  },

  kino: {
    instruction: HV2_INSTRUCTION,
    maxPlaysStrict: 2,
    audioUrl: '/audio/hv2-kino.m4a',
    transcript:
      'Moderator: Frau Imbach, Sie betreiben seit Jahren mit viel Herzblut das kleine Programmkino „Freie Filmbühne“ direkt in Burgoberdorf. Stimmt die traurige Nachricht, dass Sie schließen müssen?\nFrau Imbach: Guten Tag! Ja, leider stimmt das: Unser Kino hier in Burgoberdorf muss Ende des Monats tatsächlich seine Türen für immer schließen.\nModerator: Und das gerade jetzt, wo Sie eine Auszeichnung bekommen haben!\nFrau Imbach: Genau! Erst dieses Jahr haben wir zum allerersten Mal überhaupt den Kulturpreis für das beste Kinoprogramm gewonnen.\nModerator: Ihr Saal befindet sich ja in einem hübschen Altbau. War das früher einmal eine alte Dorfschule?\nFrau Imbach: Nein, in diesem Gebäude stand vor fünfzig Jahren eine Textilfabrik – eine Schule war hier nie drin.\nModerator: Was schätzen die Besucher besonders an der Lage rund um das Kino?\nFrau Imbach: Viele finden es schade, dass gleich gegenüber außer Wohnhäusern kaum Cafés liegen – zum etwas Trinken muss man leider erst zwanzig Minuten ins Zentrum laufen.\nModerator: Was soll denn nach dem Abriss auf Ihrem Grundstück entstehen?\nFrau Imbach: Ein Investor baut genau hier moderne Eigentumswohnungen kombiniert mit einem großen Freizeitzentrum.\nModerator: Wie lange wird diese große Baustelle dauern?\nFrau Imbach: Der Architekt rechnet mit mindestens vier bis fünf Jahren Bauzeit – in zwei Jahren sind sie dort sicher noch nicht fertig.\nModerator: Kamen denn zuletzt noch genauso viele Gäste wie in Ihren Anfangsjahren?\nFrau Imbach: Leider nein: Ganz am Anfang waren unsere Säle jeden Abend voll, doch in den letzten Jahren interessieren sich deutlich weniger Leute für unser Programmkino als früher.\nModerator: Möchten Sie mit der „Freien Filmbühne“ einfach an den Stadtrand umziehen?\nFrau Imbach: Nein, ein Umzug kommt für mich leider nicht infrage – dieses besondere Kino gehört einfach hierher in unser altes Haus.\nModerator: Zeigen Sie jetzt vor der endgültigen Schließung überhaupt noch Filme?\nFrau Imbach: Aber klar! Bis zum allerletzten Abend spielen wir jeden Tag unser normales Programm und laden zum Abschiedsfest ein.',
    items: [
      {
        itemNumber: 46,
        statement: 'Das Kino Freie Filmbühne ist in Burgoberdorf.',
        correctOption: 'R',
        explanation: 'Frau Imbach betreibt das Kino in Burgoberdorf.',
      },
      {
        itemNumber: 47,
        statement: 'Die Freie Filmbühne wird geschlossen.',
        correctOption: 'R',
        explanation: 'Das Kino schließt Ende des Monats endgültig.',
      },
      {
        itemNumber: 48,
        statement: 'Die Freie Filmbühne hat dieses Jahr zum ersten Mal einen Preis gewonnen.',
        correctOption: 'R',
        explanation: 'Sie erhielt in diesem Jahr erstmals einen Kulturpreis.',
      },
      {
        itemNumber: 49,
        statement: 'Das Haus, in dem die Freie Filmbühne jetzt ist, war früher eine Schule.',
        correctOption: 'F',
        explanation: 'Früher befand sich in dem Gebäude eine Textilfabrik, keine Schule.',
      },
      {
        itemNumber: 50,
        statement: 'In der Nähe des Kinos kann man etwas trinken gehen.',
        correctOption: 'F',
        explanation: 'Direkt rund um das Kino gibt es keine Lokale; man muss zwanzig Minuten laufen.',
      },
      {
        itemNumber: 51,
        statement: 'Wo jetzt die Freie Filmbühne ist, sollen Wohnungen und ein Freizeitzentrum gebaut werden.',
        correctOption: 'R',
        explanation: 'Geplant sind Eigentumswohnungen zusammen mit einem Freizeitzentrum.',
      },
      {
        itemNumber: 52,
        statement: 'Es wird wahrscheinlich zwei Jahre dauern, bis die neuen Gebäude fertig sind.',
        correctOption: 'F',
        explanation: 'Gerechnet wird mit vier bis fünf Jahren Bauzeit.',
      },
      {
        itemNumber: 53,
        statement: 'Es haben jetzt weniger Leute Interesse an der Freien Filmbühne als am Anfang.',
        correctOption: 'R',
        explanation: 'In den letzten Jahren kamen deutlich weniger Besucher als in den Anfangsjahren.',
      },
      {
        itemNumber: 54,
        statement: 'Frau Imbach möchte, dass die Freie Filmbühne umzieht.',
        correctOption: 'F',
        explanation: 'Ein Umzug kommt für Frau Imbach nicht infrage.',
      },
      {
        itemNumber: 55,
        statement: 'Bis die Freie Filmbühne schließt, werden keine Filme mehr gezeigt.',
        correctOption: 'F',
        explanation: 'Bis zum letzten Tag läuft weiterhin das reguläre Kinoprogramm.',
      },
    ],
  },
};


export const HV3_BANK = {
  georgClaudia: {
    instruction: HV3_INSTRUCTION,
    maxPlaysStrict: 2,
    audioUrl: '/audio/hv3-georg-claudia.m4a',
    transcript:
      'Text 1 (Aufgabe 56): Hallo, hier ist Claudia auf eurem Anrufbeantworter! Wegen der Feier heute Abend bei Georg und mir: Ihr könnt schon ab 18 Uhr 30 vorbeikommen, nicht erst um halb acht. Wir freuen uns auf euch!\n\nText 2 (Aufgabe 57): Hier ist die Wettervorhersage für Österreich: Im Süden Österreichs bleibt es den ganzen Tag über freundlich und sonnig, doch am späten Nachmittag ziehen stürmischer Wind und kräftige Regenschauer auf.\n\nText 3 (Aufgabe 58): Sehr geehrte Fahrgäste im Intercity nach Hamburg: Unser Bordbistro und der Speisewagen befinden sich heute ganz vorne im ersten Wagen hinter der Lokomotive, nicht am Zugende.\n\nText 4 (Aufgabe 59): Eine aktuelle Umfrage zur Haushaltskasse in der Schweiz zeigt: Für ärztliche Vorsorge und Gesundheit geben Schweizer Familien pro Jahr spürbar mehr Geld aus als für Urlaubsreisen.\n\nText 5 (Aufgabe 60): Kulturnachrichten: Der bekannte Tenor startet seine große Herbst-Konzerttournee gleich nächste Woche mit dem allerersten Eröffnungskonzert in der Wiener Stadthalle.',
    items: [
      {
        itemNumber: 56,
        statement: 'Sie sollen um 19:30 Uhr bei Georg und Claudia sein.',
        correctOption: 'F',
        explanation: 'Claudia lädt die Gäste bereits ab 18:30 Uhr ein.',
      },
      {
        itemNumber: 57,
        statement: 'Im südlichen Österreich ist es tagsüber sonnig, später windig und regnerisch.',
        correctOption: 'R',
        explanation: 'Genau diese Wetterentwicklung kündigt der Bericht für Südösterreich an.',
      },
      {
        itemNumber: 58,
        statement: 'Der Speisewagen befindet sich im hinteren Teil des Zuges.',
        correctOption: 'F',
        explanation: 'Der Speisewagen befindet sich ganz vorne direkt hinter der Lokomotive.',
      },
      {
        itemNumber: 59,
        statement: 'Die Schweizer geben für Urlaub mehr Geld aus als für ihre Gesundheit.',
        correctOption: 'F',
        explanation: 'Sie geben für Gesundheit spürbar mehr aus als für Urlaubsreisen.',
      },
      {
        itemNumber: 60,
        statement: 'Der Sänger beginnt seine Konzertreise mit einer Vorstellung in Wien.',
        correctOption: 'R',
        explanation: 'Die Tournee startet mit dem Eröffnungskonzert in der Wiener Stadthalle.',
      },
    ],
  },

  ingolstadt: {
    instruction: HV3_INSTRUCTION,
    maxPlaysStrict: 2,
    audioUrl: '/audio/hv3-ingolstadt.m4a',
    transcript:
      'Text 1 (Aufgabe 56): Achtung, eine Reiseinformation im ICE nach München: Wegen Bauarbeiten müssen Fahrgäste Richtung Regensburg heute bereits in Nürnberg aussteigen und dort in die S-Bahn umsteigen – über Ingolstadt gibt es heute keinen Anschluss nach Regensburg.\n\nText 2 (Aufgabe 57): Hallo, hier ist Clara! Ich habe die bestellten Theaterkarten bereits heute Vormittag für uns alle an der Kasse abgeholt – meine Prüfung findet erst nächste Woche statt.\n\nText 3 (Aufgabe 58): Hier der Straßenbericht: In den Hochlagen des Schwarzwalds sinken die Temperaturen heute Nacht unter null Grad, sodass auf den Straßen morgen früh gefährliche Eisglätte entstehen kann.\n\nText 4 (Aufgabe 59): Liebe Besucher des Musikvereins: Der für heute geplante Liederabend fällt wegen einer Erkältung der Pianistin heute aus und wird auf kommenden Freitag verschoben.\n\nText 5 (Aufgabe 60): Herzlich willkommen im Kaufhaus Krone! Im ersten Untergeschoss finden Sie ab sofort Sportartikel zum halben Preis; Winterjacken und Mäntel führen wir dagegen regulär im dritten Obergeschoss.',
    items: [
      {
        itemNumber: 56,
        statement: 'Sie müssen in Ingolstadt die Regionalbahn nach Regensburg nehmen.',
        correctOption: 'F',
        explanation: 'Der Anschluss nach Regensburg erfolgt heute in Nürnberg, nicht in Ingolstadt.',
      },
      {
        itemNumber: 57,
        statement: 'Clara kann wegen einer Prüfung die Theaterkarten nicht abholen.',
        correctOption: 'F',
        explanation: 'Clara hat die Karten bereits abgeholt; ihre Prüfung ist erst nächste Woche.',
      },
      {
        itemNumber: 58,
        statement: 'Im Schwarzwald können die Straßen morgen glatt werden.',
        correctOption: 'R',
        explanation: 'Wegen Minusgraden droht morgen früh Eisglätte im Schwarzwald.',
      },
      {
        itemNumber: 59,
        statement: 'Der Liederabend findet zu einem späteren Termin statt.',
        correctOption: 'R',
        explanation: 'Der Liederabend wird auf nächsten Freitag verschoben.',
      },
      {
        itemNumber: 60,
        statement: 'Im Untergeschoss gibt es Winterkleidung zum halben Preis.',
        correctOption: 'F',
        explanation: 'Im Untergeschoss gibt es reduzierte Sportartikel; Winterkleidung liegt im dritten Obergeschoss.',
      },
    ],
  },

  fahrer: {
    instruction: HV3_INSTRUCTION,
    maxPlaysStrict: 2,
    audioUrl: '/audio/hv3-fahrer.m4a',
    transcript:
      'Text 1 (Aufgabe 56): Achtung, eine Durchsage im Parkhaus des Einkaufszentrums: Der Fahrer des weißen Wagens mit dem Kennzeichen HB-D 256 möge bitte sofort zum Informationsschalter im Erdgeschoss kommen, da sein Licht noch brennt.\n\nText 2 (Aufgabe 57): Guten Tag, hier spricht das Möbelhaus Brandt auf Ihren Anrufbeantworter. Wir liefern Ihr bestelltes Sofa am Dienstagvormittag zwischen neun und zwölf Uhr; nachmittags sind unsere Monteure leider nicht in Ihrem Stadtteil.\n\nText 3 (Aufgabe 58): Hier der Veranstaltungstipp fürs Wochenende: Genießen Sie die berühmte regionale Küche im historischen Gasthof Lindner direkt an der Hauptstraße gleich neben der großen Esso-Tankstelle.\n\nText 4 (Aufgabe 59): Hier der Kinohinweis des Rex-Theaters: Unser aktueller Erfolgsfilm „Der Komiker“ läuft ab dieser Woche täglich um 20 Uhr im großen Saal, sonntags sogar zweimal um 17 und um 20 Uhr.\n\nText 5 (Aufgabe 60): Und nun der aktuelle Wetterbericht für heute Abend: Bis zum späten Nachmittag bleibt es trocken, doch ab 18 Uhr ziehen dichte Wolken auf und es regnet am Abend kräftig.',
    items: [
      {
        itemNumber: 56,
        statement: 'Der Fahrer des Wagens mit dem Kennzeichen HB-D 256 soll ins Erdgeschoss kommen.',
        correctOption: 'R',
        explanation: 'Der Fahrer soll zum Informationsschalter im Erdgeschoss kommen.',
      },
      {
        itemNumber: 57,
        statement: 'Die Firma liefert das bestellte Sofa am Dienstag ab drei Uhr nachmittags.',
        correctOption: 'F',
        explanation: 'Geliefert wird am Dienstagvormittag zwischen 9 und 12 Uhr.',
      },
      {
        itemNumber: 58,
        statement: 'Der Gasthof Lindner ist neben einer Tankstelle.',
        correctOption: 'R',
        explanation: 'Der Gasthof liegt direkt neben einer Tankstelle an der Hauptstraße.',
      },
      {
        itemNumber: 59,
        statement: 'Der Film „Komiker“ läuft täglich um 20 Uhr.',
        correctOption: 'R',
        explanation: 'Im Rex-Theater läuft der Film täglich um 20 Uhr.',
      },
      {
        itemNumber: 60,
        statement: 'Das Wetter ist am Abend noch gut.',
        correctOption: 'F',
        explanation: 'Ab 18 Uhr ziehen Wolken auf und am Abend regnet es kräftig.',
      },
    ],
  },

  fahrerAlt: {
    instruction: HV3_INSTRUCTION,
    maxPlaysStrict: 2,
    audioUrl: '/audio/hv3-fahrer.m4a',
    transcript:
      'Text 1 (Aufgabe 56): Achtung, eine Durchsage im Parkhaus des Einkaufszentrums: Der Fahrer des weißen Wagens mit dem Kennzeichen HB-D 256 möge bitte sofort zum Informationsschalter im Erdgeschoss kommen, da sein Licht noch brennt.\n\nText 2 (Aufgabe 57): Guten Tag, hier spricht das Möbelhaus Brandt auf Ihren Anrufbeantworter. Wir liefern Ihr bestelltes Sofa am Dienstagvormittag zwischen neun und zwölf Uhr; nachmittags sind unsere Monteure leider nicht in Ihrem Stadtteil.\n\nText 3 (Aufgabe 58): Hier der Veranstaltungstipp fürs Wochenende: Genießen Sie die berühmte regionale Küche im historischen Gasthof Lindner direkt an der Hauptstraße gleich neben der großen Esso-Tankstelle.\n\nText 4 (Aufgabe 59): Hier der Kinohinweis des Rex-Theaters: Unser aktueller Erfolgsfilm „Der Komiker“ läuft ab dieser Woche täglich um 20 Uhr im großen Saal, sonntags sogar zweimal um 17 und um 20 Uhr.\n\nText 5 (Aufgabe 60): Und nun der aktuelle Wetterbericht für heute Abend: Bis zum späten Nachmittag bleibt es trocken, doch ab 18 Uhr ziehen dichte Wolken auf und es regnet am Abend kräftig.',
    items: [
      {
        itemNumber: 56,
        statement: 'Der Fahrer des Wagens mit dem Kennzeichen HB-D 256 soll ins Erdgeschoss kommen.',
        correctOption: 'R',
        explanation: 'Der Fahrer soll zum Informationsschalter im Erdgeschoss kommen.',
      },
      {
        itemNumber: 57,
        statement: 'Die Firma liefert das bestellte Sofa am Dienstagnachmittag zwischen drei und sechs Uhr.',
        correctOption: 'F',
        explanation: 'Geliefert wird bereits am Dienstagvormittag zwischen 9 und 12 Uhr.',
      },
      {
        itemNumber: 58,
        statement: 'Der Gasthof Lindner liegt neben einer Tankstelle.',
        correctOption: 'R',
        explanation: 'Der Gasthof liegt direkt neben einer Tankstelle.',
      },
      {
        itemNumber: 59,
        statement: 'Der Film „Komiker“ wird mehrmals am Tag gezeigt.',
        correctOption: 'R',
        explanation: 'Sonntags wird der Film gleich zweimal (17 Uhr und 20 Uhr) gezeigt.',
      },
      {
        itemNumber: 60,
        statement: 'Für den Abend wird kein Regen erwartet.',
        correctOption: 'F',
        explanation: 'Ab 18 Uhr wird kräftiger Regen erwartet.',
      },
    ],
  },

  innenstadt: {
    instruction: HV3_INSTRUCTION,
    maxPlaysStrict: 2,
    audioUrl: '/audio/hv3-innenstadt.m4a',
    transcript:
      'Text 1 (Aufgabe 56): Achtung, Fahrgäste der Stadtwerke: Wegen einer Baustelle fahren die Straßenbahnen heute nicht zum Marktplatz, aber unsere Pendelbusse bringen Sie alle zehn Minuten kostenlos direkt in die Innenstadt.\n\nText 2 (Aufgabe 57): Liebe Kundinnen und Kunden unseres Einkaufshauses: In fünfzehn Minuten um 20 Uhr schließen wir alle Kassen; bitte begeben Sie sich zügig zur Kasse.\n\nText 3 (Aufgabe 58): Hier spricht die Praxis Dr. Krausch: Unser Doktor ist derzeit noch im Herbsturlaub, ab dem 18. Oktober finden wieder alle gewohnten Sprechstunden statt.\n\nText 4 (Aufgabe 59): Liebe Gäste in der Bäckerei: Unsere kleine Computerkasse hier am Brotregal funktioniert einwandfrei, Sie können Brötchen und Kaffee weiterhin direkt hier bezahlen und müssen nicht extra nebenan anstehen.\n\nText 5 (Aufgabe 60): Verkehrsmeldung zur großen Kunstausstellung: Im Parkhaus direkt neben dem Museum sind zwar fast alle Plätze belegt, aber im nahen Parkhaus am Südring gibt es noch über dreihundert freie Stellplätze.',
    items: [
      {
        itemNumber: 56,
        statement: 'Sie können mit dem Bus in die Innenstadt fahren.',
        correctOption: 'R',
        explanation: 'Pendelbusse fahren im 10-Minuten-Takt kostenlos in die Innenstadt.',
      },
      {
        itemNumber: 57,
        statement: 'Sie können noch eine Stunde durch alle Geschäfte laufen.',
        correctOption: 'F',
        explanation: 'Das Haus schließt bereits in fünfzehn Minuten.',
      },
      {
        itemNumber: 58,
        statement: 'Dr. Krausch ist ab dem 18. Oktober wieder in der Praxis.',
        correctOption: 'R',
        explanation: 'Ab dem 18. Oktober finden wieder normale Sprechstunden statt.',
      },
      {
        itemNumber: 59,
        statement: 'Alle Kunden müssen an der Kasse nebenan bezahlen.',
        correctOption: 'F',
        explanation: 'Die Kasse direkt am Stand funktioniert und man muss nicht nebenan anstehen.',
      },
      {
        itemNumber: 60,
        statement: 'Die Polizei informiert, dass alle Parkhäuser bei der Ausstellung besetzt sind.',
        correctOption: 'F',
        explanation: 'Im Parkhaus am Südring stehen noch über dreihundert freie Plätze zur Verfügung.',
      },
    ],
  },

  prag: {
    instruction: HV3_INSTRUCTION,
    maxPlaysStrict: 2,
    audioUrl: '/audio/hv3-prag.m4a',
    transcript:
      'Text 1 (Aufgabe 56): Achtung am Flughafen, Flugsteig A 14: Unser Nachmittagsflug LH 1402 nach Prag ist bereits einstiegbereit und startet absolut planmäßig und pünktlich um 15 Uhr 20.\n\nText 2 (Aufgabe 57): Sehr geehrte Zugreisende im Eurocity: Im Speisewagen genießen Sie warme Mahlzeiten und Kaffeespezialitäten; kostenloses WLAN für das Internet steht allerdings nur in den Abteilen der ersten Klasse zur Verfügung.\n\nText 3 (Aufgabe 58): Willkommen bei Ihrer Bürgerberatung: Unsere freundlichen Beraterinnen empfangen Sie für ein persönliches Gespräch von Montag bis Freitag durchgehend schon ab acht Uhr morgens.\n\nText 4 (Aufgabe 59): Hier der Radioprogramm-Tipp für morgen: Um 19 Uhr 15 übertragen wir ein klassisches Sinfoniekonzert; unser beliebtes Krimi-Hörspiel „Katzen in der Nacht“ folgt erst kommenden Samstag um 21 Uhr.\n\nText 5 (Aufgabe 60): Fluggastinformation für Ankommende: Aufgrund von starkem Rückenwind? Nein, Entschuldigung – wegen eines späten Starts landet unsere Maschine aus Zürich voraussichtlich zwanzig Minuten später in Leipzig.',
    items: [
      {
        itemNumber: 56,
        statement: 'Ihr Flug nach Prag ist nicht pünktlich.',
        correctOption: 'F',
        explanation: 'Der Flug nach Prag startet planmäßig und pünktlich um 15:20 Uhr.',
      },
      {
        itemNumber: 57,
        statement: 'Im Speisewagen kann man ins Internet gehen.',
        correctOption: 'F',
        explanation: 'Internet gibt es im Zug nur in den Abteilen der ersten Klasse, nicht im Speisewagen.',
      },
      {
        itemNumber: 58,
        statement: 'Montags bis freitags ab 8:00 Uhr kann man sich persönlich beraten lassen.',
        correctOption: 'R',
        explanation: 'Die persönliche Beratung ist wochentags ab 8:00 Uhr geöffnet.',
      },
      {
        itemNumber: 59,
        statement: 'Das Hörspiel „Katzen in der Nacht“ wird morgen um 20:30 Uhr gesendet.',
        correctOption: 'F',
        explanation: 'Es wird erst am kommenden Samstag um 21 Uhr gesendet.',
      },
      {
        itemNumber: 60,
        statement: 'Das Flugzeug landet mit 20 Minuten Verspätung in Leipzig.',
        correctOption: 'R',
        explanation: 'Die Maschine aus Zürich landet zwanzig Minuten später in Leipzig.',
      },
    ],
  },

  hauptbahnhof: {
    instruction: HV3_INSTRUCTION,
    maxPlaysStrict: 2,
    audioUrl: '/audio/hv3-hauptbahnhof.m4a',
    transcript:
      'Text 1 (Aufgabe 56): Wichtige Durchsage der Straßenbahnlinie 2: Wegen einer Demonstration auf der Ringstraße endet die Linie 2 heute ausnahmsweise am Westpark und fährt den Hauptbahnhof leider nicht an.\n\nText 2 (Aufgabe 57): Liebe Badegäste im Stadtbad: Wegen einer privaten Sportveranstaltung am späten Abend bitten wir Sie heute ausnahmsweise schon um einundzwanzig Uhr, die Becken zu verlassen.\n\nText 3 (Aufgabe 58): Information der Wiener Linien: Wer nach Hütteldorf möchte, sollte bitte am Bahnsteig gegenüber in die U-Bahn-Linie U 4 wechseln – unsere S 1 fährt heute ausschließlich bis Meidling.\n\nText 4 (Aufgabe 59): Herzlich willkommen beim Einrichtungsmarkt Wohnglück: Lampen und Teppiche finden Sie in der ersten Etage, Badezimmerspiegel und Armaturen liegen direkt unten im Untergeschoss.\n\nText 5 (Aufgabe 60): Ihre nächste Reisemöglichkeit ab Bahnsteig 5: Die Regionalbahn in Richtung Eilenburg wartet bereits gegenüber am selben Bahnsteig und fährt in genau drei Minuten ab – Sie können also direkt einsteigen.',
    items: [
      {
        itemNumber: 56,
        statement: 'Die Linie 2 fährt zum Hauptbahnhof.',
        correctOption: 'F',
        explanation: 'Wegen einer Demonstration endet die Linie 2 am Westpark und erreicht den Hauptbahnhof heute nicht.',
      },
      {
        itemNumber: 57,
        statement: 'Das Hallenbad schließt heute um 21:00 Uhr.',
        correctOption: 'R',
        explanation: 'Das Bad bittet heute um 21 Uhr alle Gäste aus dem Wasser.',
      },
      {
        itemNumber: 58,
        statement: 'Sie können mit der S1 nach Hütteldorf fahren.',
        correctOption: 'F',
        explanation: 'Die S1 endet in Meidling; nach Hütteldorf fährt die U4.',
      },
      {
        itemNumber: 59,
        statement: 'Badezimmerspiegel finden Sie im Untergeschoss.',
        correctOption: 'R',
        explanation: 'Badezimmerspiegel stehen im Untergeschoss des Einrichtungshauses.',
      },
      {
        itemNumber: 60,
        statement: 'Sie können gleich in Richtung Eilenburg umsteigen.',
        correctOption: 'R',
        explanation: 'Der Anschlusszug nach Eilenburg wartet am selben Bahnsteig und fährt in drei Minuten ab.',
      },
    ],
  },

  griechenland: {
    instruction: HV3_INSTRUCTION,
    maxPlaysStrict: 2,
    audioUrl: '/audio/hv3-griechenland.m4a',
    transcript:
      'Text 1 (Aufgabe 56): Beim großen Sommerrätsel von Radio Panorama verlosen wir heute einen nagelneuen Picknickkorb, ein Wochenende auf dem Bauernhof und einen Sprachkurs – eine Flugreise nach Griechenland gibt es allerdings diesmal nicht im Jackpot.\n\nText 2 (Aufgabe 57): Reisegruppe Weber, bitte beachten Sie am Gleis 3: Im Intercity-Zug nach Aschaffenburg ist der komplette Wagen Nummer acht mit vierundsechzig Sitzplätzen fest für Ihre Gruppe reserviert.\n\nText 3 (Aufgabe 58): Entdecken Sie jetzt unseren neuen Online-Shop: Neben Fahrrädern und Sportbekleidung finden Sie auf unserer Internetseite diese Woche viele preiswerte Sonderangebote für Küchenmaschinen, Mixer und andere Haushaltsgeräte.\n\nText 4 (Aufgabe 59): Hier der aktuelle Wetterhinweis für Pendler: Bereits heute Abend nach Sonnenuntergang bildet sich in allen Flusstälern dichter Nebel mit Sichtweiten unter fünfzig Metern.\n\nText 5 (Aufgabe 60): Hinweis zur Sperrung der Bahnstrecke nach Göttingen: Wegen eines umgestürzten Baums fällt ab Northeim der Zug aus; nehmen Sie ab Bahnhof Northeim bitte direkt unseren bereitstehenden Schienenersatz-Bus.',
    items: [
      {
        itemNumber: 56,
        statement: 'Sie können zwei Flüge nach Griechenland gewinnen.',
        correctOption: 'F',
        explanation: 'Verlost werden Sachpreise und ein Bauernhof-Wochenende, keine Flüge nach Griechenland.',
      },
      {
        itemNumber: 57,
        statement: 'Für Ihre Gruppe ist ein Wagen im Zug nach Aschaffenburg reserviert.',
        correctOption: 'R',
        explanation: 'Wagen Nummer 8 im Zug nach Aschaffenburg ist komplett für die Gruppe reserviert.',
      },
      {
        itemNumber: 58,
        statement: 'Auf der Internetseite kann man auch günstige Angebote für Haushaltsgeräte finden.',
        correctOption: 'R',
        explanation: 'Im Online-Shop gibt es diese Woche Sonderangebote für Haushaltsgeräte.',
      },
      {
        itemNumber: 59,
        statement: 'Erst morgen Abend bildet sich Nebel.',
        correctOption: 'F',
        explanation: 'Dichter Nebel bildet sich bereits heute Abend nach Sonnenuntergang.',
      },
      {
        itemNumber: 60,
        statement: 'Am besten fahren Sie ab Northeim mit dem Bus.',
        correctOption: 'R',
        explanation: 'Wegen der Streckensperrung fährt ab Northeim direkt ein Ersatzbus.',
      },
    ],
  },

  norddeutschland: {
    instruction: HV3_INSTRUCTION,
    maxPlaysStrict: 2,
    audioUrl: '/audio/hv3-norddeutschland.m4a',
    transcript:
      'Text 1 (Aufgabe 56): Der Wetterbericht für Norddeutschland: Morgen bleibt es im ganzen Küstenraum eiskalt und windig bei Höchstwerten um maximal ein bis drei Grad; fünf bis sieben Grad werden erst im milden Rheintal erreicht.\n\nText 2 (Aufgabe 57): Sportnachrichten zur Fußball-Bundesliga: Im direkten Duell gegen den VfB Stuttgart führt der Hamburger SV die ewige Statistik klar an und konnte deutlich häufiger als Stuttgart als Sieger vom Platz gehen.\n\nText 3 (Aufgabe 58): Testen Sie jetzt unser monatliches Wohnmagazin acht Wochen lang kostenlos! Sollten Sie danach nicht rechtzeitig kündigen, bezahlen Sie ab dem dritten Monat automatisch den regulären Abopreis.\n\nText 4 (Aufgabe 59): Liebe Autofahrer in München: Heute Nacht werden zwar auf der Autobahn Richtung Salzburg Blitzer aufgebaut, auf dem Mittleren Ring selbst finden heute jedoch keinerlei Geschwindigkeitskontrollen statt.\n\nText 5 (Aufgabe 60): Hallo, hier ist Jana! Unsere Reservierung für den Partykeller im „Blauen Hirsch“ musste gestrichen werden – deshalb steigen meine Geburtstagsparty und das Buffet ab acht Uhr nun doch im Club-Restaurant „LEO“!',
    items: [
      {
        itemNumber: 56,
        statement: 'In Norddeutschland steigen die Temperaturen morgen auf 5 bis 7 Grad.',
        correctOption: 'F',
        explanation: 'In Norddeutschland werden nur 1 bis 3 Grad erwartet (5–7 Grad nur im Rheintal).',
      },
      {
        itemNumber: 57,
        statement: 'Hamburg hat öfter gewonnen als Stuttgart.',
        correctOption: 'R',
        explanation: 'Hamburg liegt in der direkten Bilanz deutlich vor Stuttgart.',
      },
      {
        itemNumber: 58,
        statement: 'Nach zwei Monaten müssen Sie für die Zeitschrift bezahlen.',
        correctOption: 'R',
        explanation: 'Nach dem kostenlosen zweimonatigen Test wird das Abo kostenpflichtig.',
      },
      {
        itemNumber: 59,
        statement: 'Auf dem Mittleren Ring in München wird die Geschwindigkeit kontrolliert.',
        correctOption: 'F',
        explanation: 'Kontrolliert wird nur Richtung Salzburg, auf dem Mittleren Ring finden keine Messungen statt.',
      },
      {
        itemNumber: 60,
        statement: 'Janas Geburtstagsfest findet nicht im LEO statt.',
        correctOption: 'F',
        explanation: 'Jana feiert nun gerade doch im „LEO“, da das andere Lokal ausfiel.',
      },
    ],
  },

  fuessenHv3: {
    instruction: HV3_INSTRUCTION,
    maxPlaysStrict: 2,
    audioUrl: '/audio/hv3-fuessen.m4a',
    transcript:
      'Text 1 (Aufgabe 56): Achtung, liebe Bahnkunden am Hauptbahnhof: Die nächste Regionalbahn nach Füssen fährt heute absolut planmäßig um elf Uhr sechsundfünfzig von Gleis zwölf ab.\n\nText 2 (Aufgabe 57): Hier spricht die Praxis oder Firma Alpin-Technik: Achtung bei Ihrem Besuch – wir sind letzte Woche umgezogen! Unser Büro liegt jetzt in der Bahnhofsstraße Nummer acht, nicht mehr in der alten Bellmondstraße.\n\nText 3 (Aufgabe 58): Unser Programmtipp im City-Kino: Im gemütlichen Saal im Untergeschoss laufen ausschließlich brandneue Familienfilme in Erstaufführung; Filmklassiker aus alten Jahrzehnten zeigen wir oben im Dachgeschoss.\n\nText 4 (Aufgabe 59): Liebe Fahrgäste auf der Fahrt durch das Allgäu: Im Wagen Nummer drei lädt unser Bordteam Sie herzlich ins Bistro ein; Service direkt an Ihrem Sitzplatz können wir auf dieser Strecke heute leider nicht anbieten.\n\nText 5 (Aufgabe 60): Hallo, hier ist Oma Helga! Mein Koffer steht schon fertig gepackt im Flur und mein Sohn fährt mich gleich vorbei – heute Nachmittag um vier stehe ich pünktlich vor eurer Tür!',
    items: [
      {
        itemNumber: 56,
        statement: 'Der nächste Zug nach Füssen fährt um 11:56 Uhr.',
        correctOption: 'R',
        explanation: 'Die nächste Regionalbahn nach Füssen fährt planmäßig um 11:56 Uhr ab.',
      },
      {
        itemNumber: 57,
        statement: 'Die Firma befindet sich in der Bellmondstraße.',
        correctOption: 'F',
        explanation: 'Die Firma ist umgezogen und liegt jetzt in der Bahnhofsstraße.',
      },
      {
        itemNumber: 58,
        statement: 'Im City-Kino werden im Untergeschoss alte Filme gezeigt.',
        correctOption: 'F',
        explanation: 'Alte Klassiker laufen im Dachgeschoss; im Untergeschoss laufen neue Familienfilme.',
      },
      {
        itemNumber: 59,
        statement: 'Das Zugteam bringt Ihnen Südtiroler Käsespezialitäten an Ihren Platz.',
        correctOption: 'F',
        explanation: 'Es gibt keinen Service am Sitzplatz; Speisen werden nur im Bistro angeboten.',
      },
      {
        itemNumber: 60,
        statement: 'Die Großmutter kann heute nicht kommen.',
        correctOption: 'F',
        explanation: 'Die Großmutter kommt heute Nachmittag um vier Uhr pünktlich zu Besuch.',
      },
    ],
  },

  mannheim: {
    instruction: HV3_INSTRUCTION,
    maxPlaysStrict: 2,
    audioUrl: '/audio/hv3-mannheim.m4a',
    transcript:
      'Text 1 (Aufgabe 56): Achtung, eine Bahnhofsdurchsage auf Gleis zwei: Der Intercity-Express nach Mannheim fährt heute pünktlich um dreizehn Uhr vierzehn ab – bitte steigen Sie jetzt ein.\n\nText 2 (Aufgabe 57): Guten Tag, Sie sind verbunden mit der Zahnarztpraxis Dr. Hoffmann. Unsere Praxis macht bis Freitag Urlaub; in dringenden Notfällen erreichen Sie den zahnärztlichen Notdienst unter 957 30 75 – Dr. Hoffmann selbst ist privat verreist und telefonisch nicht erreichbar.\n\nText 3 (Aufgabe 58): Kinomeldung im Filmhaus Central: Aus technischen Gründen fällt die Nachmittagsvorstellung um achtzehn Uhr fünfzehn aus; der italienische Film „Das Leben ist schön“ wird einmalig erst um einundzwanzig Uhr gezeigt.\n\nText 4 (Aufgabe 59): Regionalwetter für heute Abend: Ab zwanzig Uhr lockern die Wolken endlich auf, es bleibt sternenklar und völlig trocken – erst ab Mittwochmittag ist wieder mit erstem leichtem Schnee zu rechnen.\n\nText 5 (Aufgabe 60): Hallo, hier spricht Katrin! Am einundzwanzigsten bin ich leider beruflich in Frankfurt, aber am dreiundzwanzigsten habe ich den ganzen Nachmittag frei und komme sehr gern zum Kaffee!',
    items: [
      {
        itemNumber: 56,
        statement: 'Der Zug nach Mannheim fährt um 13:14 Uhr ab.',
        correctOption: 'R',
        explanation: 'Die Durchsage kündigt die planmäßige Abfahrt nach Mannheim um 13:14 Uhr an.',
      },
      {
        itemNumber: 57,
        statement: 'Dr. Hoffmann ist im Urlaub unter der Nummer 957 30 75 zu erreichen.',
        correctOption: 'F',
        explanation: 'Unter dieser Nummer erreicht man den Notdienst, Dr. Hoffmann ist im Urlaub nicht erreichbar.',
      },
      {
        itemNumber: 58,
        statement: 'Sie können den Film „Das Leben ist schön“ um 18:15 Uhr im Central sehen.',
        correctOption: 'F',
        explanation: 'Die Vorstellung um 18:15 Uhr fällt aus; der Film läuft erst um 21:00 Uhr.',
      },
      {
        itemNumber: 59,
        statement: 'Heute Abend beginnt es zu schneien.',
        correctOption: 'F',
        explanation: 'Heute Abend bleibt es klar und trocken; Schnee kommt erst später in der Woche.',
      },
      {
        itemNumber: 60,
        statement: 'Katrin hätte am Dreiundzwanzigsten Zeit.',
        correctOption: 'R',
        explanation: 'Katrin hat am 23. den ganzen Nachmittag frei.',
      },
    ],
  },

  nebel: {
    instruction: HV3_INSTRUCTION,
    maxPlaysStrict: 2,
    audioUrl: '/audio/hv3-nebel.m4a',
    transcript:
      'Text 1 (Aufgabe 56): Achtung, eine Straßenmeldung für Südbayern: Zwar liegt heute früh stellenweise noch leichter Morgennebel auf der Autobahn nach München, aber dieser löst sich rasch auf und alle Fahrbahnen sind völlig frei befahrbar.\n\nText 2 (Aufgabe 57): Liebe Besucher unseres Kaufhauses: Besuchen Sie noch bis siebzehn Uhr unsere große Buchabteilung im zweiten Stock – dort signiert heute der beliebte Bestseller-Autor Martin Lindner seinen neuen Roman!\n\nText 3 (Aufgabe 58): Gleisansage am Hauptbahnhof: Der Eurocity nach Wien fährt heute wie angekündigt planmäßig von seinem gewohnten Gleis neun ab; ein Gleiswechsel ist nicht nötig.\n\nText 4 (Aufgabe 59): Liebe Anruferinnen und Anrufer, vielen Dank für Ihr Interesse an unserer Beratung. Steigen Sie bitte am Bahnhof in die Straßenbahnlinie drei Richtung Königsplatz ein – die Haltestelle liegt direkt vor unserer Firma.\n\nText 5 (Aufgabe 60): Guten Tag, hier ist die Praxisgemeinschaft am Ring. Wegen Systemarbeiten nehmen wir heute und morgen leider keine Anrufe an; ab nächsten Montagmorgen um acht Uhr vereinbaren wir wieder neue Termine mit Ihnen!',
    items: [
      {
        itemNumber: 56,
        statement: 'Wegen des Nebels sollte man heute nicht nach München fahren.',
        correctOption: 'F',
        explanation: 'Der leichte Nebel löst sich rasch auf und die Autobahnen nach München sind frei befahrbar.',
      },
      {
        itemNumber: 57,
        statement: 'In der Buchabteilung ist ein berühmter Autor zu Gast.',
        correctOption: 'R',
        explanation: 'In der Buchabteilung signiert ein beliebter Bestseller-Autor seinen neuen Roman.',
      },
      {
        itemNumber: 58,
        statement: 'Der Zug nach Wien fährt heute von einem anderen Bahnsteig ab.',
        correctOption: 'F',
        explanation: 'Der Zug fährt ganz normal von seinem gewohnten Gleis neun ab.',
      },
      {
        itemNumber: 59,
        statement: 'Die Firma ist mit der Straßenbahn in Richtung Königsplatz zu erreichen.',
        correctOption: 'R',
        explanation: 'Die Straßenbahn Richtung Königsplatz hält direkt vor der Firma.',
      },
      {
        itemNumber: 60,
        statement: 'Ab nächsten Montag kann man wieder einen Termin vereinbaren.',
        correctOption: 'R',
        explanation: 'Ab kommendem Montagmorgen vergibt die Praxis wieder neue Termine.',
      },
    ],
  },
} satisfies Record<string, HvModule>;

export type Hv1BankKey = keyof typeof HV1_BANK;
export type Hv2BankKey = keyof typeof HV2_BANK;
export type Hv3BankKey = keyof typeof HV3_BANK;

import type { WritingPrompt } from '@/types/exam';

const SA_CLOSING_BETREFF =
  'Überlegen Sie sich vor dem Schreiben eine passende Reihenfolge der Punkte, einen passenden Betreff, eine passende Anrede, eine passende Einleitung und einen passenden Schluss. Schreiben Sie ca. 120–160 Wörter.';

const SA_CLOSING_DATUM =
  'Überlegen Sie sich vor dem Schreiben eine passende Reihenfolge der Punkte, eine passende Einleitung und einen passenden Schluss. Vergessen Sie nicht Datum und Anrede. Schreiben Sie mindestens 100 Wörter.';

export const SA_BANK = {
  petra: {
    scenarioTitle: 'Urlaubseinladung ins Ferienhaus im Schwarzwald',
    senderName: 'Petra',
    senderSubject: 'Ferienhaus im Schwarzwald – Lust auf einen gemeinsamen Urlaub?',
    incomingMessage:
      'Liebe(r) Freund(in),\n\nich habe eine tolle Überraschung für uns! Stell dir vor, mein Onkel hat mich am Samstag angerufen und mir sein großes Ferienhaus im Schwarzwald für die nächsten Ferien kostenlos angeboten. Ich darf sogar Familie und Freunde einladen!\n\nEs wäre wunderbar, wenn du mit deinen Eltern und Freunden kommen könntest und wir uns alle dort treffen. Bitte schreib mir möglichst schnell zurück, damit wir alles gemeinsam planen können!\n\nHerzliche Grüße\nPetra',
    instruction: 'Antworten Sie Petra auf den Brief. Schreiben Sie etwas zu den folgenden vier Punkten:',
    leitpunkte: [
      'Warum Sie gern nach Deutschland kommen möchten',
      'Wie Sie anreisen wollen',
      'Was Sie gemeinsam machen könnten',
      'Wen Sie mitbringen möchten',
    ],
    closingNote: SA_CLOSING_DATUM,
    register: 'informal',
    targetWordsMin: 100,
    targetWordsMax: 165,
    sampleResponse:
      'Frankfurt, den 15. Juni\n\nLiebe Petra,\n\nvielen Dank für deinen lieben Brief und die großartige Überraschung! Ich habe mich riesig über deine Einladung in den Schwarzwald gefreut.\n\nSehr gern komme ich nach Deutschland, weil ich die grüne Natur im Schwarzwald schon immer einmal kennenlernen wollte und wir uns viel zu lange nicht gesehen haben. Natürlich möchte ich bei dieser Gelegenheit auch mein Deutsch weiter verbessern.\n\nWenn es für dich in Ordnung ist, würde ich gerne meinen Bruder Lukas und meine Freundin Sara mitbringen. Wir planen, gemeinsam mit dem Zug anzureisen, denn das ist bequem und wir müssen keinen Parkplatz suchen.\n\nVor Ort könnten wir lange Wanderungen durch den Wald unternehmen, am See grillen und abends zusammen kochen und Gesellschaftsspiele spielen.\n\nGib mir bitte bald Bescheid, welches Datum für dich am besten passt!\n\nHerzliche Grüße\nAlex',
  },

  eva: {
    scenarioTitle: 'Gratulation zur neuen Journalistenstelle bei VIA',
    senderName: 'Eva',
    senderSubject: 'Meine neue Stelle bei der Zeitschrift VIA',
    incomingMessage:
      'Liebe(r) Freund(in),\n\nwie geht es dir und wie läuft es beim Deutschlernen? Stell dir vor: Ich habe endlich meine Traumstelle als Journalistin bei der Jugendzeitschrift VIA bekommen! Wir schreiben dort viel über Berufe, Ausbildung, Sport und Freizeit.\n\nFür die nächsten Ausgaben bereiten wir eine Serie über Berufswünsche vor. Was ist eigentlich dein Traumberuf? Wenn du möchtest, schicke ich dir gern ein kostenloses Exemplar von VIA.\n\nHerzliche Grüße\nEva',
    instruction: 'Schreiben Sie Ihrer Bekannten Eva einen Antwortbrief, der die folgenden vier Punkte enthält:',
    leitpunkte: [
      'Fortschritte beim Deutschlernen',
      'Auf Evas neue Stelle reagieren',
      'Was es Neues bei Ihnen gibt',
      'Ihr Traumberuf',
    ],
    closingNote: SA_CLOSING_DATUM,
    register: 'informal',
    targetWordsMin: 100,
    targetWordsMax: 165,
    sampleResponse:
      'Köln, den 12. Mai\n\nLiebe Eva,\n\nvielen Dank für deinen schönen Brief! Ich gratuliere dir ganz herzlich zu deiner neuen Stelle bei VIA. Es freut mich sehr für dich, dass du endlich in deinem Traumberuf als Journalistin arbeiten kannst. Über ein Probeheft würde ich mich riesig freuen!\n\nBei mir gibt es auch einige Neuigkeiten: Vor zwei Monaten bin ich in eine größere Wohnung umgezogen und besuche derzeit intensiv einen Deutschkurs. Beim Deutschlernen habe ich schon gute Fortschritte gemacht – ich verstehe im Alltag fast alles und bereite mich gerade auf die B1-Prüfung vor.\n\nMein eigener Traumberuf ist Physiotherapeut, weil ich gern mit Menschen arbeite und ihnen bei der Gesundheit helfen möchte.\n\nIch wünsche dir viel Erfolg in der Redaktion!\n\nHerzliche Grüße\nSamir',
  },

  sophie: {
    scenarioTitle: 'Tipps für die Freizeit in einer neuen Stadt (Würzburg)',
    senderName: 'Sophie',
    senderSubject: 'Grüße aus Würzburg & eine Frage an dich',
    incomingMessage:
      'Liebe(r) Freund(in),\n\nwir haben lange nichts voneinander gehört. Seit zwei Monaten arbeite ich nun in Würzburg. Die Kollegen sind nett und der Job macht mir viel Spaß. Leider kenne ich außerhalb der Firma noch niemanden hier und bin am Wochenende oft allein. Hast du einen Tipp, wie ich neue Leute kennenlernen kann?\n\nAußerdem ist Würzburg wirklich sehenswert – hättest du nicht Lust, mich bald einmal am Wochenende zu besuchen?\n\nViele Grüße\nSophie',
    instruction: 'Antworten Sie Sophie auf ihre E-Mail. Schreiben Sie etwas zu allen vier Punkten:',
    leitpunkte: [
      'Was es Neues bei Ihnen gibt',
      'Was Sie selbst gerne in Ihrer Freizeit machen',
      'Tipps für Sophie',
      'Reaktion auf den Vorschlag',
    ],
    closingNote: SA_CLOSING_BETREFF,
    register: 'informal',
    targetWordsMin: 100,
    targetWordsMax: 165,
    sampleResponse:
      'Betreff: Deine neue Stelle in Würzburg & Besuch\n\nLiebe Sophie,\n\nvielen Dank für deine nette E-Mail! Wie schön, dass du dich in deiner neuen Firma wohlfühlst. Bei mir hat sich in letzter Zeit ebenfalls viel getan: Ich habe letzte Woche meine Weiterbildung abgeschlossen und fange nächsten Monat in einem neuen Betrieb an.\n\nIn meiner Freizeit treffe ich mich am liebsten mit Freunden zum Kochen oder spiele Volleyball im Sportverein. Genau das wäre auch mein Tipp für dich in Würzburg: Melde dich in einem Sportverein, einem Chor oder bei einem VHS-Kochkurs an – dort lernt man sofort nette Leute außerhalb der Arbeit kennen.\n\nDein Vorschlag mit dem Besuch ist fantastisch! Im nächsten Monat habe ich am ersten Wochenende frei und komme dich super gern in Würzburg besuchen.\n\nBis ganz bald und viele Grüße\nNina',
  },

  nadja: {
    scenarioTitle: 'Angebot für einen gemeinsamen Schrebergarten',
    senderName: 'Nadja',
    senderSubject: 'Unser neuer Garten am Stadtrand',
    incomingMessage:
      'Liebe(r) Freund(in),\n\nendlich hat sich unser Traum erfüllt: Wir haben einen großen Garten am Stadtrand gemietet! Weil er so viel Platz bietet, möchten wir dich fragen, ob du den Garten nicht mit uns teilen willst. Die Miete ist günstig. Du könntest Gemüse, Salat und Blumen anpflanzen, wir haben Obstbäume und eine große Wiese zum Entspannen und Grillen. Was meinst du dazu?\n\nAlles Liebe\nDeine Nadja',
    instruction: 'Antworten Sie Nadja auf den Brief. Schreiben Sie etwas zu den folgenden vier Punkten:',
    leitpunkte: [
      'Reaktion auf den Vorschlag',
      'Fragen zum Garten',
      'Weg zum Garten',
      'Was es bei Ihnen Neues gibt',
    ],
    closingNote: SA_CLOSING_BETREFF,
    register: 'informal',
    targetWordsMin: 100,
    targetWordsMax: 165,
    sampleResponse:
      'Betreff: Euer neuer Garten am Stadtrand!\n\nLiebe Nadja,\n\nvielen Dank für deine tolle Nachricht! Deine Idee, den Garten gemeinsam zu nutzen, begeistert mich total. Schon lange wünsche ich mir einen ruhigen Ort im Grünen, um eigenes Gemüse anzubauen und am Wochenende zu grillen.\n\nBevor wir alles festmachen, habe ich noch ein paar Fragen: Wie hoch ist mein Anteil an der Miete genau, gibt es vor Ort Strom und fließendes Wasser und sind Gartengeräte schon vorhanden?\n\nAußerdem wüsste ich gern, wie man den Garten am besten erreicht – fährt dorthin eine Buslinie oder kann man problemlos mit dem Fahrrad hinfahren?\n\nBei mir gibt es übrigens auch Neuigkeiten: Ich arbeite jetzt weniger Stunden im Büro und habe dadurch nachmittags endlich mehr Freizeit für genau solche Projekte!\n\nAlles Liebe\nMarco',
  },

  nicole: {
    scenarioTitle: 'Ratschläge wegen Fernsehkonsum des Bruders',
    senderName: 'Nicole',
    senderSubject: 'Besuch von meinem Bruder – ich brauche deinen Rat',
    incomingMessage:
      'Liebe(r) Freund(in),\n\nmein älterer Bruder lebt normalerweise im Ausland und besucht uns gerade für zwei Monate. Meistens verstehen wir uns gut und gehen schwimmen oder ins Kino. Sobald jedoch Sport im Fernsehen läuft, sitzt er stundenlang vor dem Gerät und will bei schönstem Wetter nicht mehr hinausgehen. Soll ich etwas sagen oder besser schweigen? Hast du vielleicht Tipps für mich?\n\nHerzliche Grüße\nNicole',
    instruction: 'Schreiben Sie Ihrer Bekannten Nicole einen Antwortbrief, der die folgenden vier Punkte enthält:',
    leitpunkte: [
      'Eigene Erfahrungen mit Geschwistern oder Freunden',
      'Tipps für Nicole',
      'Was Sie über den Bruder denken',
      'Was Sie selbst gern gemeinsam mit anderen machen',
    ],
    closingNote: SA_CLOSING_BETREFF,
    register: 'informal',
    targetWordsMin: 100,
    targetWordsMax: 165,
    sampleResponse:
      'Betreff: Besuch deines Bruders und ein kleiner Tipp\n\nLiebe Nicole,\n\nvielen Dank für deinen Brief! Ich verstehe gut, dass du die kurze Zeit mit deinem Bruder nutzen möchtest.\n\nÄhnliche Situationen kenne ich auch von meinem jüngeren Bruder: Wenn ein wichtiges Fußballspiel läuft, vergisst er alles um sich herum. Ich finde das Verhalten deines Bruders aber nicht böse gemeint – Sport im Fernsehen entspannt ihn bestimmt nach einem langen Jahr im Ausland.\n\nMein Rat an dich ist, keinen großen Streit anzufangen. Sprich ruhig mit ihm und macht einfach einen festen Kompromiss: Nach einem Spiel geht ihr zusammen raus, oder ihr schaut eine Übertragung gemeinsam mit Snacks an.\n\nWenn ich selbst Besuch bekomme, koche ich am liebsten zusammen oder wir machen eine kleine Radtour mit Picknick im Park.\n\nHerzliche Grüße\nJulia',
  },

  andreasRoberto: {
    scenarioTitle: 'Tipps für den neuen ausländischen Kollegen im Büro',
    senderName: 'Andreas',
    senderSubject: 'Zurück im Büro & ein neuer Kollege aus Spanien',
    incomingMessage:
      'Liebe(r) Freund(in),\n\nseit dem Urlaub habe ich im Büro sehr viel Arbeit. Während ich weg war, hat bei uns ein neuer Kollege namens Roberto aus Spanien angefangen. Er arbeitet direkt mit mir im selben Büro. Außer mir kennt Roberto hier noch niemanden und ist in der Freizeit oft allein. Meinst du, ich sollte ihn und ein paar Kollegen einmal nach Hause einladen? Was würdest du mir raten?\n\nViele Grüße\nAndreas',
    instruction: 'Antworten Sie Andreas auf seine E-Mail. Schreiben Sie etwas zu allen vier Punkten:',
    leitpunkte: [
      'Vorschlag, wie Andreas seinem Arbeitskollegen helfen kann',
      'Wie Sie am liebsten arbeiten (allein oder mit Kollegen)',
      'Was Sie nach dem Urlaub gemacht haben',
      'Was es bei Ihnen Neues gibt',
    ],
    closingNote: SA_CLOSING_BETREFF,
    register: 'informal',
    targetWordsMin: 100,
    targetWordsMax: 165,
    sampleResponse:
      'Betreff: Dein neuer Kollege Roberto & Neuigkeiten von mir\n\nLieber Andreas,\n\ndanke für deine nette E-Mail! Ich finde deine Idee super, Roberto einzuladen. Lade am besten zwei oder drei lockere Kollegen zum Abendessen ein, zeig ihm ein schönes Café in der Stadt oder nimm ihn mal mit zu deinem Sportverein – so knüpft er schnell Kontakte.\n\nIch selbst arbeite übrigens am liebsten in einem kleinen Team mit netten Kollegen, weil man sich bei schwierigen Aufgaben austauschen kann und die Stimmung viel besser ist.\n\nNach unserem gemeinsamen Urlaub musste ich erst einmal viele liegen gebliebene E-Mails beantworten und meine Wohnung gründlich aufräumen.\n\nBei mir gibt es auch eine Neuigkeit: Letzte Woche habe ich mich für einen Spanischkurs angemeldet, weil mir unsere Reise so gut gefallen hat!\n\nViele Grüße\nTarek',
  },

  annika: {
    scenarioTitle: 'Gemeinsamen Sommerurlaub günstig planen',
    senderName: 'Annika',
    senderSubject: 'Unser Sommerurlaub – Reiseziel und Kosten',
    incomingMessage:
      'Liebe(r) Freund(in),\n\nwie war dein Wochenende? Bei uns hat es leider nur geregnet. Deine Idee, im Sommer gemeinsam zu verreisen, finde ich super! Ich mag sowohl Meer als auch Städtetrips, Hauptsache ich kann Sport treiben. Da ich kürzlich eine teure Autoreparatur hatte, darf der Urlaub nicht viel kosten. Wie können wir möglichst günstig Urlaub machen?\n\nViele Grüße\nAnnika',
    instruction: 'Antworten Sie Annika. Schreiben Sie etwas zu allen vier Punkten:',
    leitpunkte: [
      'Was Sie am Wochenende unternommen haben',
      'Wohin Sie gerne reisen würden',
      'Was Sie im Urlaub gerne machen',
      'Wie man beim Reisen Geld sparen kann',
    ],
    closingNote: SA_CLOSING_BETREFF,
    register: 'informal',
    targetWordsMin: 100,
    targetWordsMax: 165,
    sampleResponse:
      'Betreff: Ideen für unseren gemeinsamen Sommerurlaub\n\nLiebe Annika,\n\nvielen Dank für deinen Brief! Bei uns hat am Wochenende ausnahmsweise die Sonne geschienen, deshalb bin ich mit Freunden am Fluss gewandert und wir haben anschließend Eis gegessen.\n\nFür unseren Sommerurlaub schlage ich die Ostsee oder ein Ferienhaus an der polnischen Küste vor: Dort haben wir Meer, schöne alte Städte in der Nähe und viel Natur zum Radfahren und Schwimmen. Im Urlaub schwimme ich gern morgens im Meer, gehe joggen und probiere abends regionale Spezialitäten.\n\nUm viel Geld zu sparen, sollten wir statt eines Hotels lieber früh ein kleines Apartment mieten oder auf einem schönen Campingplatz zelten. Wenn wir abends selbst kochen und günstige Zugtickets buchen, bleibt die Reise absolut preiswert.\n\nWas hältst du davon?\n\nViele Grüße\nElena',
  },

  iris: {
    scenarioTitle: 'Abschlussfest nach der Deutschprüfung organisieren',
    senderName: 'Iris',
    senderSubject: 'Deutschprüfung geschafft – Party für unseren Kurs!',
    incomingMessage:
      'Liebe(r) Freund(in),\n\nendlich habe ich die Deutschprüfung hinter mir und glaube, sie ist gut gelaufen! Jetzt soll ich für unseren Kurs eine Abschiedsparty organisieren. Ich habe überlegt, dass wir in einem Restaurant feiern könnten, damit niemand selbst kochen muss. Was meinst du dazu? Und welche Musik passt am besten? Schreib mir bald!\n\nLiebe Grüße\nIris',
    instruction: 'Antworten Sie Ihrer Bekannten Iris. Schreiben Sie etwas zu allen vier Punkten:',
    leitpunkte: [
      'Reaktion auf die Prüfung',
      'Wo feiern? Restaurant – Ihre Meinung',
      'Welche Musik',
      'Urlaubspläne',
    ],
    closingNote: SA_CLOSING_BETREFF,
    register: 'informal',
    targetWordsMin: 100,
    targetWordsMax: 165,
    sampleResponse:
      'Betreff: Herzlichen Glückwunsch & Tipps für eure Kursparty\n\nLiebe Iris,\n\nsuper, dass du die Deutschprüfung endlich geschafft hast – herzlichen Glückwunsch dazu! Ich drücke fest die Daumen für ein tolles Ergebnis.\n\nEin Restaurant ist zwar bequem, weil man nichts kochen muss, aber bei uns fanden es alle im Kursraum oder im Park beim Mitbringbüfett viel günstiger und gemütlicher. Jeder bringt ein Gericht aus seiner Heimat mit, und man kann sich länger unterhalten.\n\nBei der Musik hat bei unserem Abschlussfest eine bunte Mischung aus internationalen Hits aus den Heimatländern aller Teilnehmer sowie bekannter deutscher Popmusik für großartige Stimmung gesorgt.\n\nNach dem Kursstress fliege ich übrigens Ende Juli für zwei Wochen nach Griechenland ans Meer, um richtig auszuspannen.\n\nViel Spaß beim Feiern!\n\nLiebe Grüße\nDavid',
  },

  sonja: {
    scenarioTitle: 'Einladung zum Open-Air-Musikfestival in Rüdesheim',
    senderName: 'Sonja',
    senderSubject: 'Musikfestival im Sommer in Rüdesheim',
    incomingMessage:
      'Liebe(r) Freund(in),\n\ndie Sommerferien kommen näher und ich freue mich schon auf deinen Besuch! Ich möchte dich gern zu einem großen Open-Air-Musikfestival nach Rüdesheim (etwa 50 km von Mainz) einladen, wo internationale Bands auftreten. Wollen wir mit dem Zug fahren oder mein Auto nehmen? Übernachten würde ich gern direkt auf dem Festplatz. Willst du noch jemanden mitbringen und was möchtest du sonst noch unternehmen?\n\nHerzliche Grüße\nSonja',
    instruction: 'Antworten Sie Sonja. Schreiben Sie in Ihrem Brief etwas zu allen vier Punkten:',
    leitpunkte: [
      'Was sonst noch machen?',
      'Wie zum Festival reisen?',
      'Jemanden mitbringen?',
      'Übernachten: Reaktion auf Sonjas Vorschlag',
    ],
    closingNote: SA_CLOSING_BETREFF,
    register: 'informal',
    targetWordsMin: 100,
    targetWordsMax: 165,
    sampleResponse:
      'Betreff: Musikfestival in Rüdesheim – ich komme sehr gern!\n\nLiebe Sonja,\n\nvielen Dank für die fantastische Einladung zum Open-Air-Festival nach Rüdesheim! Ich freue mich riesig auf die Konzerte.\n\nAm liebsten sollten wir gemeinsam mit dem Zug dorthin fahren, dann steht niemand im Stau und wir müssen keinen Parkplatz suchen. Wenn es dir recht ist, würde ich sehr gern meinen Cousin Jonas mitbringen, weil er ein riesiger Musikfan ist und sich auf Konzerten super auskennt.\n\nAuf dem Festplatz im Zelt zu übernachten finde ich spannend – direkt unter freiem Himmel spüren wir die ganze Festivalstimmung mit! Am Tag nach den Konzerten könnten wir noch eine kleine Schifffahrt auf dem Rhein machen oder durch die Altstadt von Mainz bummeln.\n\nIch freue mich schon sehr!\n\nHerzliche Grüße\nLukas',
  },

  caroline: {
    scenarioTitle: 'Austauschschülerin kommt zwei Wochen nach Deutschland',
    senderName: 'Caroline',
    senderSubject: 'Besuch einer Schülerin aus deinem Land',
    incomingMessage:
      'Liebe(r) Freund(in),\n\ndu hast lange nicht mehr geschrieben – wie geht es dir? Bald besucht uns eine 16-jährige Austauschschülerin aus deinem Land und bleibt zwei Wochen in Goldbach bei uns. Da wir dein Heimatland selbst noch nicht kennen, brauchen wir deine Hilfe: Worauf sollten wir bei Essen und typischen Gewohnheiten achten und was könnten wir mit ihr unternehmen?\n\nLiebe Grüße\nCaroline',
    instruction: 'Antworten Sie Caroline auf ihre E-Mail. Schreiben Sie etwas zu den folgenden vier Punkten:',
    leitpunkte: [
      'Reaktion auf den Besuch der Schülerin',
      'Vorschlag zu Essen und Trinken',
      'Warum Sie so lange nicht geschrieben haben',
      'Unternehmungen / Programm mit der Schülerin',
    ],
    closingNote: SA_CLOSING_BETREFF,
    register: 'informal',
    targetWordsMin: 100,
    targetWordsMax: 165,
    sampleResponse:
      'Betreff: Tipps für den Besuch eurer Austauschschülerin\n\nLiebe Caroline,\n\ndanke für deine nette Nachricht! Entschuldige bitte, dass ich mich so lange nicht gemeldet habe – ich musste zuletzt für eine wichtige berufliche Prüfung lernen und hatte kaum freie Zeit.\n\nIch finde es wunderbar, dass ihr eine junge Schülerin aus meinem Heimatland bei euch aufnehmt! Beim Essen gibt es ein paar einfache Dinge zu beachten: Bei uns trinken Gäste gern frisch gekochten Tee oder Wasser und essen meist viel frisches Gemüse, Reis und Geflügel statt Schweinefleisch. Ein gemeinsames Abendessen mit leckeren Brötchen und Salaten wird ihr sicher sehr gefallen.\n\nFür das Programm empfehle ich eine gemütliche Stadtführung, einen Ausflug mit anderen Jugendlichen ins Kino oder einen Nachmittag im Zoo oder Schwimmbad.\n\nViel Freude miteinander!\n\nLiebe Grüße\nLeila',
  },

  vera: {
    scenarioTitle: 'Neue Arbeitsstelle und der tägliche Arbeitsweg',
    senderName: 'Vera',
    senderSubject: 'Meine neue Stelle & wie kommst du zur Arbeit?',
    incomingMessage:
      'Liebe(r) Freund(in),\n\nwie geht es dir und deiner Familie? Ich habe endlich eine neue Arbeitsstelle gefunden! Nur der Weg dorthin ist etwas unpraktisch: Zu Fuß ist es zu weit, Fahrradwege fehlen und der Bus fährt nur halbstündlich. Immerhin liegt Daniels Kindergarten gleich neben meiner Firma. Wie kommst du denn zur Arbeit oder zum Kurs? Wollen wir bald zusammen etwas unternehmen?\n\nLiebe Grüße\nVera',
    instruction: 'Antworten Sie Vera. Schreiben Sie etwas zu allen vier Punkten:',
    leitpunkte: [
      'Was es bei Ihnen Neues gibt',
      'Wie Sie zur Arbeit kommen',
      'Was Sie über Veras neue Stelle wissen wollen',
      'Vorschlag für eine gemeinsame Unternehmung',
    ],
    closingNote: SA_CLOSING_BETREFF,
    register: 'informal',
    targetWordsMin: 100,
    targetWordsMax: 165,
    sampleResponse:
      'Betreff: Glückwunsch zur neuen Stelle & unser Treffen\n\nLiebe Vera,\n\nherzlichen Glückwunsch zu deinem neuen Job! Ich freue mich sehr für dich und hoffe, dein Start war erfolgreich.\n\nErzähl doch mal mehr: In welcher Branche arbeitest du jetzt genau, wie viele Stunden pro Woche bist du im Büro und sind deine neuen Kolleginnen und Kollegen freundlich?\n\nBei mir gibt es ebenfalls Neuigkeiten: Seit Mai wohne ich näher am Zentrum und fahre jeden Morgen ganz entspannt in fünfzehn Minuten mit der Straßenbahn zu meinem Deutschkurs und meinem Nebenjob.\n\nAuf ein Treffen habe ich große Lust! Wie wäre es am nächsten Sonntagnachmittag im Stadtpark, sodass Daniel auf dem großen Spielplatz toben kann und wir gemütlich Kaffee trinken?\n\nLiebe Grüße\nMaja',
  },

  jennifer: {
    scenarioTitle: 'Hochzeitseinladung der Schwester Janine im Oktober',
    senderName: 'Jennifer',
    senderSubject: 'Janine heiratet im Oktober!',
    incomingMessage:
      'Liebe(r) Freund(in),\n\nentschuldige die späte Nachricht, bei uns war viel los. Ich habe tolle Neuigkeiten: Meine kleine Schwester Janine heiratet im Oktober ihren Verlobten Eddi, einen sympathischen Hotelkoch! Die offizielle Einladung folgt bald, aber wir planen bereits alles. Gib mir bitte möglichst bald Bescheid, ob du zur Feier kommst und wer dich begleitet.\n\nHerzliche Grüße\nJennifer',
    instruction: 'Antworten Sie Jennifer auf den Brief. Schreiben Sie etwas zu den folgenden vier Punkten:',
    leitpunkte: [
      'Reaktion auf Neuigkeit',
      'Übernachtungsmöglichkeit',
      'Sie möchten zur Hochzeit kommen',
      'Hochzeitsgeschenk',
    ],
    closingNote: SA_CLOSING_DATUM,
    register: 'informal',
    targetWordsMin: 100,
    targetWordsMax: 165,
    sampleResponse:
      'München, den 18. August\n\nLiebe Jennifer,\n\nvielen Dank für deinen schönen Brief! Was für eine wunderbare Neuigkeit – ich freue mich riesig für Janine und Eddi und wünsche den beiden schon jetzt alles Glück für ihre gemeinsame Zukunft.\n\nSehr gern komme ich im Oktober zu ihrer Hochzeitsfeier und bringe meinen Partner Stefan mit. Hättest du vielleicht eine gute Übernachtungsmöglichkeit in der Nähe, oder könntest du uns ein ruhiges Doppelzimmer in einer Pension empfehlen, wo wir zwei Nächte übernachten können?\n\nFür das Hochzeitsgeschenk haben wir an ein edles Kaffeeservice gedacht oder möchten gern zu ihrer Hochzeitsreise beisteuern – sag mir einfach kurz, was Janine und Eddi sich am meisten wünschen.\n\nHerzliche Grüße\nMiriam',
  },

  thomas: {
    scenarioTitle: 'Überraschungsausflug trotz gebrochenen Beins',
    senderName: 'Thomas',
    senderSubject: 'Unser gemeinsamer Ausflug am übernächsten Samstag',
    incomingMessage:
      'Liebe(r) Freund(in),\n\nwie letztes Jahr möchte ich auch diesen Sommer wieder einen gemeinsamen Ausflug für uns alle planen! Leider habe ich mir vor drei Wochen beim Basketball das Bein gebrochen und kann noch nicht weit laufen. Deshalb fahren wir gemütlich mit Bus und Schiff an ein Überraschungsziel! Termin: übernächster Samstag, 9:30 Uhr bei mir. Schreibt mir bitte, ob ihr dabei seid!\n\nHoffentlich bis bald\nThomas',
    instruction: 'Antworten Sie Thomas auf seine E-Mail. Schreiben Sie etwas zu allen vier Punkten:',
    leitpunkte: [
      'Alternativvorschlag für schlechtes Wetter',
      'Einladung annehmen',
      'Was Sie noch über den Ausflug wissen wollen',
      'Auf Sportunfall reagieren',
    ],
    closingNote: SA_CLOSING_BETREFF,
    register: 'informal',
    targetWordsMin: 100,
    targetWordsMax: 165,
    sampleResponse:
      'Betreff: Gute Besserung & Zusage für unseren Ausflug!\n\nLieber Thomas,\n\noje, das tut mir aber leid mit deinem gebrochenen Bein! Ich wünsche dir ganz schnelle und gute Besserung, damit du bald wieder fit bist.\n\nDeine Einladung für den übernächsten Samstag nehme ich selbstverständlich sehr gerne an und stehe pünktlich um 9:30 Uhr vor deiner Tür! Ich hätte nur noch zwei kurze Fragen: Bis wann kehren wir abends ungefähr zurück und sollen wir für unterwegs selbst Essen und Getränke einpacken?\n\nFalls es am Samstag stark regnen sollte, wäre meine Alternative, dass wir zuerst gemeinsam ein interessantes Museum besuchen und den Abend dann bei dir mit Pizza und Filmen verbringen.\n\nBis bald!\n\nHerzliche Grüße\nPaul',
  },

  tamara: {
    scenarioTitle: 'Berufliche Reise und Wiedersehen nach langer Pause',
    senderName: 'Tamara',
    senderSubject: 'Endlich wieder ein Treffen!',
    incomingMessage:
      'Liebe(r) Freund(in),\n\ndu hast dich so lange nicht gemeldet, dass ich mir langsam Sorgen mache – hoffentlich geht es euch gut! Seit Januar habe ich eine neue, interessante, aber auch anstrengende Arbeitsstelle und bin oft geschäftlich unterwegs. Bald reise ich auch in eure Gegend. Hättest du Lust, dass wir uns abends treffen? Ich würde mich auch freuen, deine Familie kennenzulernen!\n\nHerzliche Grüße\nDeine Tamara',
    instruction: 'Antworten Sie Tamara auf ihren Brief. Schreiben Sie etwas zu allen vier Punkten:',
    leitpunkte: [
      'Vorschlag zum Treffen',
      'Jemanden mitbringen',
      'Frage zur neuen Arbeitsstelle',
      'Warum Sie nicht geschrieben haben',
    ],
    closingNote: SA_CLOSING_BETREFF,
    register: 'informal',
    targetWordsMin: 100,
    targetWordsMax: 165,
    sampleResponse:
      'Betreff: Unser Treffen & Neuigkeiten aus den letzten Monaten\n\nLiebe Tamara,\n\nes tut mir wirklich leid, dass ich dir so lange nicht geschrieben habe – bei meiner Arbeit und der Kinderbetreuung war in den letzten Monaten extrem viel los, aber zum Glück sind wir alle gesund.\n\nEs freut mich sehr zu hören, dass deine neue Stelle spannend ist! In welchem Bereich arbeitest du denn jetzt genau und in welche Städte musst du meistens reisen?\n\nAuf ein Treffen mit dir freue ich mich schon riesig! Wie wäre es nächsten Donnerstag um 19 Uhr in dem gemütlichen italienischen Restaurant direkt am Marktplatz? Natürlich bringe ich gern meinen Mann und unsere kleine Tochter mit, damit du meine Familie gleich kennenlernen kannst.\n\nHerzliche Grüße\nSandra',
  },

  jan: {
    scenarioTitle: 'Urlaubsgrüße aus Rom und Austausch über Lieblingsstädte',
    senderName: 'Jan',
    senderSubject: 'Sonnige Grüße aus Rom!',
    incomingMessage:
      'Liebe(r) Freund(in),\n\nich sende dir sonnige Grüße aus meiner Lieblingsstadt Rom! Museen, Plätze, italienisches Essen und gestern Abend sogar ein großartiges Rockkonzert – es ist einfach traumhaft. Leider geht es in drei Tagen schon zurück nach Deutschland. Welche Stadt ist eigentlich deine Lieblingsstadt, welche Pläne hast du für deinen nächsten Urlaub und wollen wir uns bald wiedersehen?\n\nHerzliche Grüße\nJan',
    instruction: 'Antworten Sie Jan auf seine E-Mail. Schreiben Sie etwas zu allen vier Punkten:',
    leitpunkte: [
      'Ihre Lieblingsstadt',
      'Welche Musik Sie mögen',
      'Ihre Pläne für den nächsten Urlaub',
      'Treffen mit Jan?',
    ],
    closingNote: SA_CLOSING_BETREFF,
    register: 'informal',
    targetWordsMin: 100,
    targetWordsMax: 165,
    sampleResponse:
      'Betreff: Deine Grüße aus Rom & mein nächster Urlaub\n\nLieber Jan,\n\nvielen Dank für deine schönen Urlaubsgrüße aus Rom – beim Lesen habe ich richtig Reiselust bekommen!\n\nMeine absolute Lieblingsstadt ist übrigens Wien wegen der schönen historischen Gebäude, der gemütlichen Kaffeehäuser und der Parks. Dass dir das Rockkonzert gefallen hat, passt super, auch wenn ich privat meistens ruhige Popmusik, Jazz oder akustische Gitarrenmusik höre.\n\nFür meinen nächsten Urlaub im Herbst plane ich eine zweiwöchige Zugreise durch Südfrankreich, um neue Orte kennenzulernen und viel am Meer zu entspannen.\n\nNach deiner Rückkehr sollten wir uns unbedingt nächste Woche am Samstag auf einen Kaffee in der Innenstadt treffen, dann kannst du mir all deine Fotos aus Rom zeigen!\n\nHerzliche Grüße\nTobias',
  },

  viktor: {
    scenarioTitle: 'Urlaubsgrüße von Malta & ein Buch als Geschenk',
    senderName: 'Viktor',
    senderSubject: 'Grüße von der Insel Malta',
    incomingMessage:
      'Liebe(r) Freund(in),\n\nsonnige Grüße aus Malta! Katja, die Kinder und ich genießen Strand, Kultur und Ausflüge mit dem Mietwagen. Auch für mein großes Hobby, das Fotografieren, nehme ich mir viel Zeit. Als kleines Geschenk schicke ich dir per Post ein schönes Buch über Malta mit. Bald sind wir zurück – wollen wir uns bald einmal treffen?\n\nBis bald\nViktor',
    instruction: 'Antworten Sie auf diesen Brief von Viktor. Schreiben Sie in Ihrem Brief etwas zu den folgenden vier Punkten:',
    leitpunkte: [
      'Ihre Hobbys',
      'Reaktion auf das Buch',
      'Ihre Pläne für den nächsten Urlaub',
      'Treffen mit Viktor',
    ],
    closingNote: SA_CLOSING_BETREFF,
    register: 'informal',
    targetWordsMin: 100,
    targetWordsMax: 165,
    sampleResponse:
      'Betreff: Vielen Dank für deine Grüße und das Malta-Buch!\n\nLieber Viktor,\n\ndanke für deine sonnigen Zeilen aus Malta! Ich habe mich besonders über das Buch über Malta gefreut, das du mir schickst – auf die vielen Bilder und Tipps bin ich schon riesig gespannt, denn ich war noch nie dort.\n\nNeben meinem Beruf verbringe ich meine Freizeit am liebsten mit Schwimmen, Backen und Gitarrespielen. Vielleicht ist Malta nach deinem Buch sogar ein Ziel für meinen nächsten Sommerurlaub, obwohl ich eigentlich im August zehn Tage in den Schweizer Bergen wandern wollte.\n\nSobald ihr wieder gut zu Hause gelandet seid, lade ich Katja, die Kinder und dich nächsten Sonntag um 15 Uhr herzlich zu Kaffee und Kuchen bei mir ein!\n\nBis ganz bald\nHannah',
  },

  rita: {
    scenarioTitle: 'Bericht von Ritas Hochzeit & Frage nach Hochzeitsbräuchen',
    senderName: 'Rita',
    senderSubject: 'Erinnerungen an unsere Hochzeit & Neuigkeiten von dir',
    incomingMessage:
      'Liebe(r) Freund(in),\n\nschade, dass du bei unserer Hochzeit nicht dabei sein konntest! Mit über 50 Freunden und Verwandten haben wir wunderschön gefeiert, lecker gegessen und lange getanzt. Zu unseren Geldgeschenken suchen Karl und ich noch ein schönes Ziel für die Hochzeitsreise.\n\nWie läuft es denn in deiner neuen Arbeitsstelle? Karl und ich würden uns sehr freuen, wenn du uns bald besuchen würdest!\n\nLiebe Grüße\nRita',
    instruction: 'Antworten Sie Ihrer Bekannten Rita. Schreiben Sie etwas zu den folgenden vier Punkten:',
    leitpunkte: [
      'Ihre neue Arbeitsstelle',
      'Wie man in Ihrem Land heiratet',
      'Vorschlag für Ritas Hochzeitsreise',
      'Rita und Karl besuchen?',
    ],
    closingNote: SA_CLOSING_BETREFF,
    register: 'informal',
    targetWordsMin: 100,
    targetWordsMax: 165,
    sampleResponse:
      'Betreff: Herzliche Glückwünsche zur Hochzeit!\n\nLiebe Rita,\n\nvielen Dank für deinen schönen Brief! Ich gratuliere dir und Karl noch ganz herzlich zu eurer Hochzeit und freue mich, dass das Fest so gelungen war.\n\nIn meiner neuen Firma arbeite ich jetzt seit einem Monat im Kundenservice. Die Kollegen sind hilfsbereit und die Aufgaben machen mir jeden Tag Spaß. In meinem Heimatland feiert man Hochzeiten meistens sehr groß mit der ganzen Verwandtschaft, traditioneller Musik und viel festlichem Essen bis spät in die Nacht.\n\nFür eure Hochzeitsreise empfehle ich euch zwei Wochen in Andalusien in Südspanien: Dort erwarten euch angenehme Temperaturen, traumhafte Strände und kulturelle Städte wie Sevilla.\n\nSehr gern besuche ich dich und Karl am ersten Wochenende im nächsten Monat!\n\nLiebe Grüße\nSamira',
  },

  andreasWohnung: {
    scenarioTitle: 'Umzug in die neue Wohnung & Computernutzung',
    senderName: 'Andreas',
    senderSubject: 'Meine neue Wohnung und Einladung für den Sommer',
    incomingMessage:
      'Liebe(r) Freund(in),\n\nentschuldige mein langes Schweigen, der letzte Monat war vollgepackt. Vor drei Wochen bin ich in eine größere Wohnung umgezogen und fühle mich mit den neuen Möbeln und meinem eigenen kleinen Arbeitszimmer für den Computer rundum wohl. Hast du Lust, mich im Sommer zu besuchen? Und arbeitest du eigentlich selbst viel am Computer?\n\nLiebe Grüße\nAndreas',
    instruction: 'Antworten Sie Andreas auf seinen Brief. Schreiben Sie etwas zu den folgenden vier Punkten:',
    leitpunkte: [
      'Ihre Erfahrungen mit dem Computer',
      'Etwas über Ihre Wohnung',
      'Ob Sie Andreas besuchen möchten',
      'Was es bei Ihnen Neues gibt',
    ],
    closingNote: SA_CLOSING_BETREFF,
    register: 'informal',
    targetWordsMin: 100,
    targetWordsMax: 165,
    sampleResponse:
      'Betreff: Herzlichen Glückwunsch zur neuen Wohnung!\n\nLieber Andreas,\n\ndanke für deinen Brief und alles Gute im neuen Zuhause! Ein eigenes Arbeitszimmer ist wirklich praktisch.\n\nIch selbst sitze beruflich und privat viel am Computer, denn ich schreibe täglich Berichte, lerne mit Online-Programmen Deutsch und schaue abends gerne Filme am Bildschirm.\n\nMeine eigene Wohnung im Stadtzentrum hat zwei helle Zimmer und einen kleinen Balkon, auf dem im Sommer viele Blumen blühen – nur leider fehlt mir manchmal etwas Platz für Besucher. Bei mir gibt es außerdem etwas Schönes Neues: Ich habe mich letzte Woche endlich für einen Schwimmkurs angemeldet.\n\nDeine Einladung für den Sommer nehme ich super gern an! Ich schlage vor, dich Ende Juli für ein verlängertes Wochenende zu besuchen.\n\nLiebe Grüße und bis bald\nStefan',
  },
} satisfies Record<string, WritingPrompt>;

export type SaBankKey = keyof typeof SA_BANK;

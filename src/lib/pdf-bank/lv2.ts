import type { TelcB1ExamContent } from '@/types/exam';

type Lv2Block = TelcB1ExamContent['lv2'];

const LV2_INSTRUCTION =
  'Lesen Sie den Text und die Aufgaben 6–10. Welche Lösung (a, b oder c) ist jeweils richtig?';

export const LV2_BANK: Record<string, Lv2Block> = {
  // 1. Leipzigerin in den USA (PDF pp. 3–4, key p. 13)
  leipzigerin: {
    instruction: LV2_INSTRUCTION,
    articleTitle: 'Leipzigerin geht in den USA auf Sendung',
    articleSubtitle:
      'Drei Monate Praktikum für junge Sachsen im Land der unbegrenzten Möglichkeiten',
    articleParagraphs: [
      'Manchmal fühle ich mich wie ein Missionar, scherzt Ulrike Rudelt. Das Bild vom Deutschen, der Lederhosen trägt, Bier trinkt und Sauerkraut isst, hält sich ihrer Meinung nach in der Öffentlichkeit Amerikas ganz stark und wird vor allem in der Fernsehwerbung ständig wiederholt. Dagegen kämpfe ich, sagt die 25-Jährige selbstbewusst, die derzeit ein dreimonatiges Praktikum am Institute of International Studies in Kalifornien absolviert und so oft es geht über die Heimat erzählt.',
      'An der Uni in Monterey darf die Leipziger Studentin neben dem Hospitieren auch selbst unterrichten. Das Interesse der Studenten und Dozenten an der deutschen Sprache, an Geschichte und Gegenwart Deutschlands ist groß. Richtig in Fahrt kommt Ulrike, wenn es um den Mauerfall geht und darum, wie sich der Osten nach der Wende entwickelt hat. Die Chancen, die ich jetzt habe, hatten meine Eltern nicht, sagt sie. So ging sie nach dem Studium als Au-pair-Mädchen nach England und machte im Rahmen studentischer Austauschprogramme bereits Praktika in den USA und den Niederlanden.',
      'Einen Vorgeschmack vom „American Way of Life“ gab es bereits während des einwöchigen Einführungsseminars in New York, schwärmt Cornelia Schiemenz. Die Stadt pulsiert, und wir hatten jede Menge Spaß. Auf dem Programm standen Ausflüge, und dazu hörten sie jede Menge Vorträge zum Welthandel, Kampf gegen Arbeitslosigkeit, zur wirtschaftlichen Entwicklung der USA und Kriminalitätsbekämpfung. In Denver, wo die Studentin für Kommunikations- und Medienwissenschaft die Arbeit eines TV-Senders kennen lernt, steht sie nach einigen Tagen selbst vor der Kamera und darf Beiträge für den Sender produzieren. Ich bin absolut glücklich, sagt die 23-Jährige.',
      'Antje Kutzer, die dritte Leipzigerin in der Gruppe, hat es nach Los Angeles verschlagen. Nach dem Abitur hat sie Reiseverkehrskauffrau gelernt und in der Reisekette New World Travel erste Erfahrungen gesammelt. Anfangs, erzählt die 23-Jährige, hatte ich großes Heimweh, es sind doch einige Kilometer weg von Leipzig. Doch dann stellte ich mich der Chefin im besten Englisch vor, worauf sie auf Deutsch antwortete, dass es sie wahnsinnig freut, dass ich ihr über die Schulter sehen will.',
      'Die drei Frauen zählen zu den 20 jungen Berufsanfängern aus Ostdeutschland, die unter 2100 Bewerbern der Pall-Mall-Initiative ausgewählt wurden und ein dreimonatiges Praktikum in den Staaten absolvieren. Bei der Auswahl der Praktikanten legt man auch auf Auslandserfahrung Wert. Schließlich geht es nicht darum, dass die Teilnehmer ein paar schöne Wochen im Land der unbegrenzten Möglichkeiten erleben. Die Unternehmen stellen zumeist hohe Anforderungen.',
    ],
    items: [
      {
        itemNumber: 6,
        prompt: 'Die Werbung in den Vereinigten Staaten',
        options: [
          { id: 'a', text: 'beschäftigt sich überhaupt nicht mit Deutschland.' },
          { id: 'b', text: 'zeigt immer wieder dasselbe Bild von Deutschland.' },
          { id: 'c', text: 'zeigt viele unterschiedliche Seiten von Deutschland.' },
        ],
        correctOption: 'b',
        explanation: 'In der US-Fernsehwerbung wird ständig dasselbe Klischeebild von Lederhosen, Bier und Sauerkraut wiederholt.',
      },
      {
        itemNumber: 7,
        prompt: 'Die Eltern von Ulrike Rudelt',
        options: [
          { id: 'a', text: 'arbeiten und lebten lange Jahre in den Niederlanden.' },
          { id: 'b', text: 'hatten nicht die Möglichkeiten wie ihre Tochter.' },
          { id: 'c', text: 'wollen ihre Tochter nun in den USA besuchen.' },
        ],
        correctOption: 'b',
        explanation: 'Ulrike betont ausdrücklich: „Die Chancen, die ich jetzt habe, hatten meine Eltern nicht.“',
      },
      {
        itemNumber: 8,
        prompt: 'Während die Praktikantinnen in New York waren,',
        options: [
          { id: 'a', text: 'bekamen sie eine Stadtführung.' },
          { id: 'b', text: 'besuchten sie einen Sprachkurs.' },
          { id: 'c', text: 'wurden sie über wichtige Themen informiert.' },
        ],
        correctOption: 'c',
        explanation: 'Beim Einführungsseminar hörten sie viele Vorträge zu Welthandel, Arbeitslosigkeit und Wirtschaft.',
      },
      {
        itemNumber: 9,
        prompt: 'Die dritte Leipzigerin, die in die USA gereist ist,',
        options: [
          { id: 'a', text: 'kommt eigentlich aus Österreich.' },
          { id: 'b', text: 'wollte dort ihr Abitur machen und dann studieren.' },
          { id: 'c', text: 'wurde von ihrer neuen Chefin freundlich aufgenommen.' },
        ],
        correctOption: 'c',
        explanation: 'Die Chefin antwortete Antje auf Deutsch und freute sich sehr über ihre Mitarbeit.',
      },
      {
        itemNumber: 10,
        prompt: 'Wer als Praktikantin ins Ausland geht,',
        options: [
          { id: 'a', text: 'braucht schon einige Berufserfahrungen.' },
          { id: 'b', text: 'soll dabei vor allem das Land kennenlernen.' },
          { id: 'c', text: 'soll schon einmal im Ausland gewesen sein.' },
        ],
        correctOption: 'c',
        explanation: 'Bei der Auswahl wird ausdrücklich Wert auf vorherige Auslandserfahrung gelegt.',
      },
    ],
  },

  // 2. Geheimnisse des Schlafes (PDF pp. 16–17, key p. 27)
  schlaf: {
    instruction: LV2_INSTRUCTION,
    articleTitle: 'Geheimnisse des Schlafes',
    articleSubtitle: 'Schlafstörungen – die meisten Ursachen sind harmlos',
    articleParagraphs: [
      'Lange Zeit hat man geglaubt, dass der Schlaf nur so etwas ist wie der kleine Bruder des Todes – ein Zustand, in dem der Körper Energie spart und alles langsamer läuft. Erst in den 50er-Jahren des letzten Jahrhunderts fand man heraus, dass Schlafen etwas sehr Aktives ist und Nacht für Nacht in unterschiedlichen Abschnitten verläuft. Der Schweizer Schlafforscher Alexander Borbély hat diesen Vorgang mit einer Treppe verglichen, über die wir jede Nacht mehrmals gehen.',
      'Zunächst sind wir wach, dann schlafen wir ein und gehen bis tief hinab in den Keller in einen tiefen Schlaf. Danach geht es wieder hoch in einen leichten Schlaf, der von lebhaften, intensiven Träumen und schnellen Augenbewegungen begleitet wird. Daher wird diese Phase auch REM-Schlaf (rapid-eye-movements = schnelle Augenbewegung) genannt. Dieser Abschnitt ist im Gegensatz zu den anderen Phasen mit etwa 20 Minuten sehr kurz, soll aber äußerst wichtig für die psychische Erholung sein.',
      'Damit hat die Wissenschaft aber noch lange nicht alle Probleme des Schlafes gelöst. Erwiesen ist nur: Wir brauchen ihn zur körperlichen Erholung, auch wenn wir ihn manchmal als Zeitverschwendung empfinden – immerhin verbringen wir ein Drittel unseres Lebens mit Schlafen.',
      'Warum können wir aber nicht immer sofort einschlafen, wenn wir müde sind? Tatsächlich klagen viele Menschen in den westlichen Industrienationen über gelegentliche oder dauernde Schlafstörungen. So muss unser Körper, insbesondere das Gehirn, die Eindrücke des Tages erst einmal verarbeiten, damit wir gesund schlafen. Dieses System reagiert so sensibel, dass schon kleine Ursachen – äußere und innere – störend wirken können.',
      'Äußere Ursachen können sein: Lärm, eine ungewohnte Umgebung, ein zu spätes, zu reichliches Essen, Kälte oder Wärme – alles wirkt sich auf unser Wohlbefinden und somit auch auf den Schlaf aus. Als innere Ursachen kommen Schmerzen, Angst oder Ärger über ungelöste Konflikte in Frage.',
      'Erkrankungen beeinflussen den Schlaf, auch Medikamente können eine störende Rolle spielen. Alles, was uns gedanklich stark beschäftigt, kann unseren Schlaf beeinträchtigen. Wer aber nur gelegentlich nachts aufwacht oder auch einmal einige Tage schlecht schläft, braucht sich keine Sorgen zu machen. Ein paar schlaflose Nächte lassen sich schnell wieder nachholen. Eine echte Schlafstörung liegt erst dann vor, wenn unsere Leistungsfähigkeit oder unsere Gesundheit auf Dauer stark beeinträchtigt werden. Dann sollte man auf jeden Fall ärztlichen Rat suchen.',
    ],
    items: [
      {
        itemNumber: 6,
        prompt: 'Der Schweizer Schlafforscher Alexander Borbély',
        options: [
          { id: 'a', text: 'behauptet, dass der gesunde Schlaf gleichmäßig ist.' },
          { id: 'b', text: 'beschäftigt sich seit 50 Jahren mit dem Thema Schlaf.' },
          { id: 'c', text: 'meint, dass es beim Schlaf verschiedene Stufen gibt.' },
        ],
        correctOption: 'c',
        explanation: 'Borbély vergleicht die Schlafphasen mit Stufen einer Treppe, die wir nachts hinab- und hinaufsteigen.',
      },
      {
        itemNumber: 7,
        prompt: 'Während der Leichtschlafphase',
        options: [
          { id: 'a', text: 'erholt man sich nicht gut.' },
          { id: 'b', text: 'träumt man besonders viel.' },
          { id: 'c', text: 'wacht man öfter auf.' },
        ],
        correctOption: 'b',
        explanation: 'Der leichte REM-Schlaf wird von lebhaften, intensiven Träumen begleitet.',
      },
      {
        itemNumber: 8,
        prompt: 'Die Wissenschaft ist heute der Meinung, dass',
        options: [
          { id: 'a', text: 'alle Probleme des Schlafes gelöst sind.' },
          { id: 'b', text: 'der Schlaf der körperlichen Erholung dient.' },
          { id: 'c', text: 'man durch Schlafen viel Zeit verliert.' },
        ],
        correctOption: 'b',
        explanation: 'Erwiesen ist laut Text, dass wir den Schlaf zur körperlichen Erholung brauchen.',
      },
      {
        itemNumber: 9,
        prompt: 'Vor allem die Menschen in westlichen Ländern',
        options: [
          { id: 'a', text: 'klagen darüber, dass sie schlecht schlafen können.' },
          { id: 'b', text: 'können ohne Sorgen und Probleme schlafen.' },
          { id: 'c', text: 'werden beim Schlafen gelegentlich gestört.' },
        ],
        correctOption: 'a',
        explanation: 'Viele Menschen in westlichen Industrienationen klagen über Schlafstörungen.',
      },
      {
        itemNumber: 10,
        prompt: 'Zum Arzt sollen die Menschen gehen, die',
        options: [
          { id: 'a', text: 'längere Zeit sehr schlecht schlafen.' },
          { id: 'b', text: 'manchmal nachts aufwachen.' },
          { id: 'c', text: 'zu viel und zu lange schlafen.' },
        ],
        correctOption: 'a',
        explanation: 'Ärztlicher Rat ist nötig, wenn Leistung und Gesundheit dauerhaft beeinträchtigt sind.',
      },
    ],
  },

  // 3. Die Sendung mit der Maus (PDF pp. 30–31, key p. 41)
  maus: {
    instruction: LV2_INSTRUCTION,
    articleTitle: 'Die Sendung mit der Maus',
    articleSubtitle: 'Eine Ausstellung über die berühmte Fernsehserie',
    articleParagraphs: [
      'SPEYER. Mit dem Fragebogen in der Hand marschieren die Grundschüler durch das Historische Museum in Speyer. „Wie heißt doch noch mal der, der die Maus gezeichnet hat?“, fragt Anna. Lisa entdeckt den Namen neben dem Zeichenpult. „Friedrich Streich“ kritzelt sie auf ihr Blatt – allerdings erst, nachdem sie sich bei einem erwachsenen Ausstellungsbesucher vergewissert hat, dass diese Information auch richtig ist.',
      '„MausOleum“ heißt die Ausstellung im Jungen Museum, die sich mit einem Stück Fernsehgeschichte beschäftigt. Sie zeigt über 30 Jahre von der Geschichte der Sendung mit der Maus. In den farbenfrohen Räumen wird gezeigt, was und wer hinter den Lach- und Sachgeschichten steckt. Eine Weltkarte beweist, dass die Maus international bekannt ist. Kaum ein Land, in dem die beliebte Kindersendung nicht zu sehen ist.',
      'Die orangefarbene Maus erklärt die Welt, indem sie selbstverständlich gewordene Dinge hinterfragt. Mit welchen Mitteln dies geschieht, das zeigt die Ausstellung: Was steckt in einer Parkuhr? Wie funktioniert eine Luftpumpe? Woraus wird Creme gemacht? Wie kommen die Löcher in den Käse? Mit solchen und anderen Fragen verblüfft und fasziniert die Maus auch ihre großen Zuschauer, die sich schlagartig daran erinnern, dass sie einst entschieden neugieriger waren. Wie Detektive gehen die Macher an jede Sendung heran. Deshalb wird zum Beispiel die Parkuhr einfach aufgeschraubt oder das Innere einer Fahrradpumpe gezeigt.',
      'An Vorschlägen, was die Maus erklären könnte, fehlt es nicht. Woche für Woche kommen Briefe aus aller Welt. Einige davon sind auch in der Ausstellung zu lesen. „Liebe Maus“, heißt es da, „wir sind heute an einem Druckzentrum vorbeigefahren. Bitte sage uns doch, wie eine Zeitung gemacht wird!“ Seit 1971 ist die Maus aktiv: Sie reist in die Vergangenheit oder blickt in die Zukunft, sie beantwortet Fragen und lässt Kinder aus verschiedenen Ländern selbst erzählen. Auch schwierige Themen wie Politik sind dank der Maus kinderleicht zu verstehen.',
      'Überall da, wo man in der Ausstellung etwas anfassen und ausprobieren kann, wo kleine und große Geheimnisse gelüftet werden, dort staunen die kleinen Besucher. Bilder werden zum Laufen gebracht, Töne erzeugt und Kameras getestet.',
      'Die Maus ist inzwischen auch bei Künstlern beliebt. Sie ist auf Bildern, Postkarten und Plakaten auf der ganzen Welt zu sehen. Schöner aber sind die kleinen Kunstwerke aus Kinderhand, die die Fernsehmacher im Laufe der Jahre gesammelt haben: gestrickte Mäuse aus Wolle, bunte Bilder auf Papier und sogar ein Puppentheater ganz aus Pappe – alles für die Maus.',
      'Öffnungszeiten: Die Ausstellung in Speyer ist noch bis zum 27. Oktober geöffnet, dienstags bis sonntags von 10 bis 18 Uhr, mittwochs bis 20 Uhr.',
    ],
    items: [
      {
        itemNumber: 6,
        prompt: 'Die Maus',
        options: [
          { id: 'a', text: 'führt Kinder durch das Museum.' },
          { id: 'b', text: 'wird in einer Werbefirma gezeichnet.' },
          { id: 'c', text: 'wurde von Friedrich Streich erfunden.' },
        ],
        correctOption: 'c',
        explanation: 'Neben dem Zeichenpult steht Friedrich Streich als Zeichner und Schöpfer der Maus.',
      },
      {
        itemNumber: 7,
        prompt: 'Das Thema der Ausstellung',
        options: [
          { id: 'a', text: 'ist die Geschichte der Sendung mit der Maus.' },
          { id: 'b', text: 'ist 30 Jahre Junges Museum.' },
          { id: 'c', text: 'sind Kinder aus aller Welt.' },
        ],
        correctOption: 'a',
        explanation: 'Die Ausstellung „MausOleum“ widmet sich der über 30-jährigen Geschichte der Fernsehserie.',
      },
      {
        itemNumber: 8,
        prompt: 'Die Sendung mit der Maus',
        options: [
          { id: 'a', text: 'erhält Post aus der ganzen Welt.' },
          { id: 'b', text: 'hat es schwer, noch neue Themen zu finden.' },
          { id: 'c', text: 'nimmt nur Vorschläge von Kindern an.' },
        ],
        correctOption: 'a',
        explanation: 'Woche für Woche erreichen die Redaktion Briefe mit Themenvorschlägen aus aller Welt.',
      },
      {
        itemNumber: 9,
        prompt: 'Die Ausstellung',
        options: [
          { id: 'a', text: 'erlaubt den Kindern, mit den Ausstellungsstücken zu spielen.' },
          { id: 'b', text: 'erlaubt den Kindern nicht, die Ausstellungsstücke anzufassen.' },
          { id: 'c', text: 'ist nur für Kinder geöffnet.' },
        ],
        correctOption: 'a',
        explanation: 'An vielen Stationen können Besucher Dinge anfassen, ausprobieren und testen.',
      },
      {
        itemNumber: 10,
        prompt: 'Die Maus',
        options: [
          { id: 'a', text: 'erhält von den Kindern Geschenke aus verschiedenen Materialien.' },
          { id: 'b', text: 'gibt es nur auf Postkarten und Plakaten zu kaufen.' },
          { id: 'c', text: 'ist aus Wolle und Papier.' },
        ],
        correctOption: 'a',
        explanation: 'Kinder haben im Laufe der Jahre Kunstwerke aus Wolle, Papier und Pappe geschickt.',
      },
    ],
  },

  // 4. Verheiratet mit Handy und Computer (PDF pp. 44–45, key p. 54)
  handy: {
    instruction: LV2_INSTRUCTION,
    articleTitle: 'Verheiratet mit Handy und Computer',
    articleParagraphs: [
      'Die Woche mit sechzig bis achtzig Arbeitsstunden war für Volkmar Bergmann ganz normal. Der Gründer und Chefingenieur einer Software-Firma hatte von montags bis freitags einen Zwölfstundentag und arbeitete auch an Samstagen und Sonntagen. Das Geschäft ging sehr gut. Die Firma wurde immer größer: 1.100 Mitarbeiterinnen und Mitarbeiter – darauf konnte Volkmar Bergmann wirklich stolz sein.',
      'Die Arbeit machte ihm Spaß, jedenfalls so lange, bis sein Sohn geboren wurde. Auf einmal fing ich an, die Dinge in einem anderen Licht zu sehen, und versuchte aus dem Stress mit Nacht- und Wochenendarbeit herauszukommen. Jahrelang gelang ihm das nicht. Erst als er sich entschlossen hatte, sein Leben vollkommen zu ändern, wurde es besser: Heute arbeitet Bergmann nur 20 Stunden die Woche als Berater für die Firma, die ihm früher einmal gehörte. Er hat Zeit für die Kinder und sagt: „Ich bin zufriedener als jemals zuvor in meinem Leben.“',
      'Glück gehabt! Anderen Vielarbeitern ist eine solche Änderung nicht möglich, sie bleiben mit ihrem Schreibtisch verheiratet. Ein 24-Stunden-Arbeitstag ist der Trend, sagt Bryan E. Robinson, Professor in den USA. Millionen von Arbeitnehmern geben ihre ganze Kraft für ihren Job. Wir leben in einer Welt, die vor allem den Menschen alle Chancen bietet, für die die Arbeit das Wichtigste im Leben ist, den so genannten Workaholics. Diese Menschen können Gutes nur noch in ihrer Arbeit tun. Sie haben längst die Fähigkeit verloren, ein Privatleben zu führen und sich um ihre Familie und die Freunde zu kümmern.',
      'Die Schwierigkeiten der Menschen, die an der Krankheit Workaholismus leiden, nehmen ständig zu. Immer mehr Menschen laufen Gefahr, von ihrer Arbeit regelrecht aufgefressen zu werden. Das Ende dieser Entwicklung lässt sich leicht absehen: Die Mitarbeiter werden häufiger krank, Arbeitsfreude und Motivation nehmen ab, es kommt zu Fehlern und Pannen. Das Familienleben leidet.',
      'Moderne Technik und Medien machen es möglich: Durch das Handy ist man überall und jederzeit erreichbar. Mit Laptops und Mini-Computern ist man unabhängig vom Arbeitsplatz und kann von jedem Ort der Welt aus im Internet surfen oder seine elektronische Post erledigen. Die räumliche Grenze zwischen dem Zuhause und dem Büro besteht für viele nicht mehr. Der Arbeitsplatz wird als Zuhause angesehen und das Zuhause wird zum Arbeitsplatz. Eigentlich waren die neuen Medien dazu gedacht, die Arbeit einfacher zu machen. In Wirklichkeit führen sie dazu, dass die Arbeit immer tiefer in den Bereich der Freizeit eindringt. Ein Privatleben, in dem man von der Arbeit einmal ganz abschalten kann, gibt es schon heute für viele nicht mehr.',
      'Inzwischen gibt es Seminare für Arbeitskranke, in denen die Teilnehmenden lernen sollen, wieder zu leben und nicht nur zu funktionieren. Der Psychologe Ulrich Beer gibt seinen Patienten in einer solchen Situation einen einfachen Rat: Im Kalender müssen genau so viele private wie berufliche Termine stehen – Familie und Beruf sind gleich wichtig.',
    ],
    items: [
      {
        itemNumber: 6,
        prompt: 'Volkmar Bergmann',
        options: [
          { id: 'a', text: 'wollte bei einer anderen Firma arbeiten.' },
          { id: 'b', text: 'wollte mehr Zeit für sein Privatleben haben.' },
          { id: 'c', text: 'wollte nur noch nachts und an Wochenenden arbeiten.' },
        ],
        correctOption: 'b',
        explanation: 'Nach der Geburt seines Sohnes reduzierte er seine Arbeitszeit drastisch, um Zeit für die Kinder zu haben.',
      },
      {
        itemNumber: 7,
        prompt: 'Es gibt viele Menschen,',
        options: [
          { id: 'a', text: 'die gerne einen anderen Schreibtisch hätten.' },
          { id: 'b', text: 'die heute bereits arbeitskrank sind.' },
          { id: 'c', text: 'die pro Woche nur noch 24 Stunden arbeiten.' },
        ],
        correctOption: 'b',
        explanation: 'Immer mehr Menschen leiden unter Workaholismus und werden durch ständige Arbeit krank.',
      },
      {
        itemNumber: 8,
        prompt: 'Durch die moderne Technik',
        options: [
          { id: 'a', text: 'haben die Menschen mehr Zeit für das Privatleben.' },
          { id: 'b', text: 'kann die Arbeit fast überall erledigt werden.' },
          { id: 'c', text: 'wird es in Zukunft immer weniger Arbeit geben.' },
        ],
        correctOption: 'b',
        explanation: 'Handy und Laptop machen Arbeit unabhängig vom Büro an jedem Ort möglich.',
      },
      {
        itemNumber: 9,
        prompt: 'Laut Professor Robinson',
        options: [
          { id: 'a', text: 'wollen viele Menschen weniger arbeiten.' },
          { id: 'b', text: 'kann viel Arbeit den Menschen gut tun.' },
          { id: 'c', text: 'leben viele Menschen nur noch für ihren Beruf.' },
        ],
        correctOption: 'c',
        explanation: 'Millionen Workaholics verlieren laut Robinson die Fähigkeit zum Privatleben und leben nur noch für den Job.',
      },
      {
        itemNumber: 10,
        prompt: 'In Seminaren sollen die Teilnehmer lernen,',
        options: [
          { id: 'a', text: 'kranken Mitarbeitern zu helfen.' },
          { id: 'b', text: 'ein gesundes Verhältnis zur Arbeit zu finden.' },
          { id: 'c', text: 'wie man die Arbeit im Büro besser organisieren kann.' },
        ],
        correctOption: 'b',
        explanation: 'Sie sollen lernen, wieder zu leben und Beruf und Privatleben ins Gleichgewicht zu bringen.',
      },
    ],
  },

  // 5. Computerkurse für Kinder / Krapfenbauer (PDF pp. 57–58, key p. 67)
  computerkurse: {
    instruction: LV2_INSTRUCTION,
    articleTitle: 'Computerkurse sind schon für Kinder spannend',
    articleSubtitle: 'Schreiben, Rechnen, Programme installieren',
    articleParagraphs: [
      'Schaden oder nützen Computer unseren Kindern? Fragen sich viele Eltern. Ein Computerkurs-Veranstalter ist sich ganz sicher: Wenn man den Kindern beibringt, den Computer richtig einzusetzen, ist er sogar eine Lernhilfe. Seit fünf Jahren bietet Franz Krapfenbauer Computerkurse für Kinder zwischen sieben und vierzehn Jahren an und ist von seinen Schülern begeistert. Am liebsten würden die Kinder drei Stunden ohne Pause durcharbeiten – und das, obwohl in seinen Kursen nicht gespielt wird, sondern der Computer als Lernhilfe genutzt wird. Im ersten Kurs lernen die Kinder den Umgang mit dem Betriebssystem und erste Grundzüge der Textverarbeitung.',
      'Das Geheimnis von Krapfenbauer: „Ich erkläre die Programme in der Sprache der Kinder und langweile sie nicht mit technischen Details.“ Sein Talent entdeckte er, als sich seine eigenen Kinder für den PC zu interessieren begannen. Seine Tochter brachte immer mehr Mitschüler zum sonntäglichen PC-Training mit, bis eines Tages klar war: Das muss auf professionelle Beine gestellt werden.',
      'Das Schwierigste war, einen passenden und vor allem kostengünstigen Raum zu finden, denn Geld brachten die Kinderkurse am Anfang sehr wenig ein. Ein Bekannter, der Direktor eines Hotels ist, hatte schließlich die passende Lösung: Die Schulungsräume im Hotel stehen den Kindern nun an den Wochenenden zur Verfügung.',
      'Allgemein rät Krapfenbauer, Kinder so früh wie möglich an den Computer zu lassen, allerdings nur unter Aufsicht und mit den richtigen Programmen. „Beim Computer ist es wie beim Fernseher: Wenn man ihn als Kindermädchen einsetzt, ohne sich darum zu kümmern, was die Kinder damit machen, kann das negative Folgen haben.“ Schon für drei- bis vierjährige Kinder gebe es sehr gute Spielprogramme, die mit Vorschulaufgaben vergleichbar wären. Gerade in der Zeit nach Weihnachten haben Krapfis Kindercomputerkurse Hochsaison.',
      'Die manchmal befürchtete Überforderung der Kinder hat Krapfenbauer noch nicht erlebt. Ganz im Gegenteil: Die Kleinen sind oft gar nicht zu stoppen, wenn sie wieder etwas Neues erlernt haben. Viele Teilnehmer kommen dann auch gern zu den nächsten Kursen. Zeichenprogramme oder Spiele kommen in den Computerkursen höchstens als Belohnung am Rande vor.',
      'Das größte Hindernis auf dem Weg zum Computerexperten ist für die Kinder in manchen Fällen die negative Einstellung der Eltern. Die Erwachsenen kennen oft nur komplizierte Datenbankanwendungen aus dem Büro und können sich gar nicht vorstellen, was man mit dem Computer noch alles machen kann, bedauert Krapfenbauer. Überraschenderweise sind es dann oft die Großeltern, die für Computerkurse das Geld geben, damit ihre Enkelkinder mit dem PC richtig umgehen lernen.',
    ],
    items: [
      {
        itemNumber: 6,
        prompt: 'In den Computerkursen von Franz Krapfenbauer',
        options: [
          { id: 'a', text: 'lernen die Kinder vor allem neue Computerspiele kennen.' },
          { id: 'b', text: 'lernen Kinder ab 14 Jahren das richtige Arbeiten mit dem Computer.' },
          { id: 'c', text: 'werden die Computerprogramme so einfach wie möglich erklärt.' },
        ],
        correctOption: 'c',
        explanation: 'Er erklärt die Programme in der Sprache der Kinder und ohne langweilige technische Details.',
      },
      {
        itemNumber: 7,
        prompt: 'Am Anfang war es für Franz Krapfenbauer schwierig,',
        options: [
          { id: 'a', text: 'einen geeigneten Raum für die Kurse zu finden.' },
          { id: 'b', text: 'genug Kinder für den Computerkurs zu finden.' },
          { id: 'c', text: 'seine Tochter für den Computer zu begeistern.' },
        ],
        correctOption: 'a',
        explanation: 'Das Schwierigste war, einen bezahlbaren Schulungsraum zu bekommen.',
      },
      {
        itemNumber: 8,
        prompt: 'Herr Krapfenbauer meint,',
        options: [
          { id: 'a', text: 'dass auch kleine Kinder mit dem Computer arbeiten sollen.' },
          { id: 'b', text: 'dass Kinder unter vier Jahren zu jung für den Computer seien.' },
          { id: 'c', text: 'dass sich Kinder alleine mit dem Computer beschäftigen sollen.' },
        ],
        correctOption: 'a',
        explanation: 'Er rät dazu, Kinder so früh wie möglich – unter Aufsicht – an passende Lernprogramme heranzuführen.',
      },
      {
        itemNumber: 9,
        prompt: 'Viele Kinder',
        options: [
          { id: 'a', text: 'machen im Kurs ihre Hausaufgaben am Computer.' },
          { id: 'b', text: 'machen nach dem ersten Kurs noch einen weiteren Kurs.' },
          { id: 'c', text: 'probieren im Kurs neue Computerspiele aus.' },
        ],
        correctOption: 'b',
        explanation: 'Im Text heißt es: „Viele Teilnehmer kommen dann auch gern zu den nächsten Kursen.“',
      },
      {
        itemNumber: 10,
        prompt: 'Franz Krapfenbauer erzählt,',
        options: [
          { id: 'a', text: 'dass die Computerkurse oft von den Großeltern bezahlt werden.' },
          { id: 'b', text: 'dass einige Eltern selbst als Computerexperten arbeiten.' },
          { id: 'c', text: 'dass er auch Computerkurse in Büros plant.' },
        ],
        correctOption: 'a',
        explanation: 'Überraschend oft geben die Großeltern das Geld für den PC-Kurs ihrer Enkelkinder.',
      },
    ],
  },

  // 6. Linkshänder (PDF pp. 70–71, key p. 81)
  linkshaender: {
    instruction: LV2_INSTRUCTION,
    articleTitle: 'Das machen wir mit links',
    articleSubtitle:
      'Über eine Million Österreicher sind Linkshänder – und langsam setzen sie sich durch in der Rechtshänder-Welt',
    articleParagraphs: [
      '„Schau, der macht das mit der linken Hand.“ Solche und ähnliche Kommentare hörte der gelernte Porzellanformer Gerhard Spur (51) von Besuchern, die die Porzellanmanufaktur im Wiener Augarten besichtigten und dem Künstler beim Herstellen eines Kunstwerkes zusahen – allerdings nur früher, als nur die rechte Hand die so genannte „schöne Hand“ war, die man zum Arbeiten und Schreiben verwenden durfte. Heute ist es offensichtlich normal, dass jemand mit der linken Hand Vasen aus Porzellan bearbeitet. Gerhard Spur wird jedenfalls nicht mehr bestaunt.',
      'Links arbeiten: Gut 15 Prozent der Menschheit sind Linkshänder. Über die Gründe für Linkshändigkeit ist sich die Wissenschaft nicht einig. Fest steht nur: Wenn Kinder gezwungen werden, statt mit der linken Hand mit der rechten Hand zu schreiben, hat dies schwerwiegende Folgen. „Dies führt zu Knoten im Kopf“, so die Linkshänder-Expertin Johanna Barbara Sattler. Spätestens wenn umgeschulte Kinder mit dem Lesen und Schreiben beginnen, macht sich das Chaos im Kopf bemerkbar. In der Schule ist es mittlerweile verboten, Linkshänder auf rechts umzuschulen. Probleme machen allerdings noch Arbeitsplätze, die nicht für Linkshänder geeignet sind, erklärt Erich Pospischill, Leiter des Arbeitsmedizinischen Zentrums Mödling: Schon die Computermaus auf der falschen Seite führt zu rascherer Ermüdung, weil das Gehirn durch das ständige Umdenken zusätzlich belastet wird.',
      'Lösungen im Betrieb: Die Maschine, an der Slata Tanasic tagtäglich arbeitet, funktioniert von links unten nach rechts oben. Genau verkehrt für die 41-Jährige, die seit 21 Jahren im Seibert-Elektronikwerk arbeitet. „Ich habe gesagt, dass ich mit der Maschine so nicht arbeiten kann. Und das wurde akzeptiert.“ Slata wurde in einen anderen Arbeitsbereich versetzt und macht jetzt Arbeiten, die auch mit der linken Hand möglich sind: Montieren und Vorbereiten der Bauteile.',
      'Eltern können helfen: Bei Kleinkindern lässt sich nicht sofort erkennen, ob sie links- oder rechtshändig sind, sagt die Expertin Sattler: Viele Kinder ahmen zuerst die Tätigkeiten in unserer rechtshändigen Welt nach. Deshalb rät Sattler den Eltern, ihren Kindern beim Herausfinden ihrer Händigkeit zu helfen: Blumen gießen mit einer kleinen Kanne, einen Ball werfen – bei diesen Handlungen greifen Kinder automatisch mit der starken Hand zu. Und dann sollten Eltern bereits erste Konsequenzen ziehen.',
    ],
    items: [
      {
        itemNumber: 6,
        prompt: 'Gerhard Spur',
        options: [
          { id: 'a', text: 'arbeitet heute nur noch mit der rechten Hand.' },
          { id: 'b', text: 'arbeitete früher mit Linkshändern zusammen.' },
          { id: 'c', text: 'stellt seine Kunstwerke mit der linken Hand her.' },
        ],
        correctOption: 'c',
        explanation: 'Gerhard Spur bearbeitet in der Porzellanmanufaktur seine Vasen mit der linken Hand.',
      },
      {
        itemNumber: 7,
        prompt: 'Heute ist wissenschaftlich bewiesen, dass',
        options: [
          { id: 'a', text: 'es eine klare Ursache für Linkshändigkeit gibt.' },
          { id: 'b', text: 'Linkshänder besser im Lesen und Schreiben sind.' },
          { id: 'c', text: 'Linkshändern das Schreiben mit der rechten Hand schadet.' },
        ],
        correctOption: 'c',
        explanation: 'Das Umerziehen auf die rechte Hand führt laut Forschung zu schwerwiegenden Folgen im Gehirn.',
      },
      {
        itemNumber: 8,
        prompt: 'Erich Pospischill meint, dass',
        options: [
          { id: 'a', text: 'es für Linkshänder sehr oft keine geeigneten Arbeitsplätze gibt.' },
          { id: 'b', text: 'Linkshänder vor allem im Computerbereich eingesetzt werden.' },
          { id: 'c', text: 'Linkshänder wesentlich öfter krank sind.' },
        ],
        correctOption: 'a',
        explanation: 'Viele Arbeitsplätze (z. B. Computermaus auf der falschen Seite) sind nicht auf Linkshänder eingerichtet.',
      },
      {
        itemNumber: 9,
        prompt: 'Frau Slata Tanasic',
        options: [
          { id: 'a', text: 'arbeitet seit 41 Jahren in der gleichen Firma.' },
          { id: 'b', text: 'erledigt alle Arbeiten mit der linken Hand.' },
          { id: 'c', text: 'ist seit 21 Jahren bei der gleichen Firma beschäftigt.' },
        ],
        correctOption: 'c',
        explanation: 'Die 41-Jährige arbeitet seit 21 Jahren im Seibert-Elektronikwerk.',
      },
      {
        itemNumber: 10,
        prompt: 'Laut der Linkshänder-Expertin Johanna Sattler',
        options: [
          { id: 'a', text: 'haben Linkshänder meistens auch linkshändige Eltern.' },
          { id: 'b', text: 'kann man Linkshändigkeit bei kleinen Kindern nicht gleich entdecken.' },
          { id: 'c', text: 'sind linkshändige Kinder besonders gut im Ballspielen.' },
        ],
        correctOption: 'b',
        explanation: 'Bei Kleinkindern lässt sich die Händigkeit nicht sofort erkennen, weil sie Rechtshänder nachahmen.',
      },
    ],
  },

  // 7. Philipp Reis (PDF pp. 84–85, key p. 94)
  philippReis: {
    instruction: LV2_INSTRUCTION,
    articleTitle: 'Philipp Reis – der wahre Erfinder des Telefons?',
    articleSubtitle:
      'Erfinder, Lehrer, Familienvater – Auf den Spuren von Philipp Reis besuchte Susanne Müller seinen Geburtsort.',
    articleParagraphs: [
      'Weil sein Vater nie aufgeschrieben habe, was er machte, sei mancher gute Gedanke verloren gegangen, klagt später einmal Karl Reis. Auch gibt es wenige offizielle Berichte und Dokumente über Philipp Reis in Friedrichsdorf und in seiner Geburtsstadt Gelnhausen. Das gilt besonders für das private Leben der Familie Reis, die ab 1852 in unmittelbarer Nähe des berühmten Garnier-Instituts in Friedrichsdorf ein Haus gefunden hatte. Berichte des Sohnes Karl Reis erzählen ein wenig mehr über das Leben des Erfinders. Karl Reis, der beim Tod des Vaters erst elf Jahre alt war, berichtet von einem lieben und gerechten Vater, der sich sehr um seine Frau und seine Kinder gesorgt hat. Wenn der Vater aber seine Experimente machte, vergaß er alles um sich herum.',
      'Philipp Reis lernte bereits als Junge viele technische Maschinen kennen und machte eine Reihe von Experimenten, die er als Lehrer am Garnier-Institut fortsetzte. Er entwickelte eine große Anzahl von technischen Geräten, die im Institut gut verwendet werden konnten. Auf die Schüler machte Philipp Reis einen oft sehr merkwürdigen Eindruck. Verunsichert waren die Schüler besonders dann, wenn Reis Aufsicht hatte, aber selbst im Klassenraum gar nicht anwesend war.',
      'Trotzdem konnte Reis alles hören und wusste, was passiert war. Philipp Reis hatte eine besondere Kamera gebaut, mit der er von seinem Arbeitszimmer aus, in dem er gleichzeitig Experimente durchführte, in die Klassenräume schauen konnte. Ein Draht, der über den Schulhof in sein Arbeitszimmer führte, diente als Vorläufer des späteren Telefons. Bei den Schülern und Lehrern entstand so der Ruf, dass der Reis auf geheimnisvolle Weise alles sehen kann.',
      '1883 schrieb der englische Professor Silvanus Thompson einen Bericht über Reis und nannte ihn den wahren Erfinder des Telefons: Philipp Reis habe das Telefon entwickelt, und nicht Graham Bell oder Thomas Edison. Diese beiden amerikanischen Forscher hätten auch bei ihren Arbeiten zur Entwicklung des Telefons auf Philipp Reis’ Experimente in Deutschland hingewiesen. Seine offizielle Anerkennung als Erfinder des Telefons hat Philipp Reis allerdings nicht mehr erlebt. Im Jahre 1874 ist er in Friedrichsdorf an einer Lungenkrankheit gestorben.',
    ],
    items: [
      {
        itemNumber: 6,
        prompt: 'Heute weiß man, dass Philipp Reis',
        options: [
          { id: 'a', text: 'bei seinen Versuchen die Familie vergaß.' },
          { id: 'b', text: 'seinen Kindern viel über seine Experimente erzählte.' },
          { id: 'c', text: 'sogar mit seiner Familie Experimente machte.' },
        ],
        correctOption: 'a',
        explanation: 'Sein Sohn berichtet: „Wenn der Vater aber seine Experimente machte, vergaß er alles um sich herum.“',
      },
      {
        itemNumber: 7,
        prompt: 'Professor Thompson',
        options: [
          { id: 'a', text: 'hat bei der Entwicklung des Telefons mitgearbeitet.' },
          { id: 'b', text: 'meinte, dass Reis das Telefon erfunden hat.' },
          { id: 'c', text: 'war ein Studienkollege von Philipp Reis.' },
        ],
        correctOption: 'b',
        explanation: 'Thompson bezeichnete Philipp Reis in seinem Bericht als den wahren Erfinder des Telefons.',
      },
      {
        itemNumber: 8,
        prompt: 'Die Schüler von Philipp Reis',
        options: [
          { id: 'a', text: 'konnten ihren Lehrer in seinem Arbeitszimmer sehen.' },
          { id: 'b', text: 'machten in seinem Arbeitszimmer Experimente.' },
          { id: 'c', text: 'wurden von ihrem Lehrer mit einer Kamera beobachtet.' },
        ],
        correctOption: 'c',
        explanation: 'Reis hatte eine besondere Kamera gebaut, mit der er aus seinem Arbeitszimmer ins Klassenzimmer blickte.',
      },
      {
        itemNumber: 9,
        prompt: 'Über das private Leben von Philipp Reis',
        options: [
          { id: 'a', text: 'gibt es nur wenige Berichte aus seiner Familie.' },
          { id: 'b', text: 'kann man im Garnier-Institut viele Berichte finden.' },
          { id: 'c', text: 'kann man in Gelnhausen viel erfahren.' },
        ],
        correctOption: 'a',
        explanation: 'Über das Privatleben der Familie gibt es kaum Dokumente; meist stammen Informationen vom Sohn Karl.',
      },
      {
        itemNumber: 10,
        prompt: 'Philipp Reis',
        options: [
          { id: 'a', text: 'hat viele technische Geräte gebaut.' },
          { id: 'b', text: 'leitete als junger Wissenschaftler das Garnier-Institut.' },
          { id: 'c', text: 'studierte am Garnier-Institut.' },
        ],
        correctOption: 'a',
        explanation: 'Er entwickelte eine große Anzahl technischer Geräte für den Unterricht am Institut.',
      },
    ],
  },

  // 8. Informationsveranstaltungen zur Berufswahl (PDF pp. 97–98, key p. 107)
  berufswahl: {
    instruction: LV2_INSTRUCTION,
    articleTitle: 'Informationsveranstaltungen sind wichtige Grundlagen für die Berufswahl',
    articleParagraphs: [
      'Die Entscheidung, welchen Beruf man erlernen will, ist nicht leicht. Große Firmen bieten spezielle Informationsveranstaltungen für Schülerinnen und Schüler an. Wir haben einen Info-Nachmittag der Bank Credit Suisse in Bern besucht und uns danach bei den Jugendlichen umgehört.',
      '20 Schülerinnen und Schüler kann Irene Leiser um Punkt 13 Uhr zu diesem Info-Nachmittag begrüßen. Die Jugendlichen kommen aus dem ganzen Kanton Bern und haben sich vorher bei der Bank angemeldet. Viermal im Frühling und zwei weitere Male im August werden diese Info-Veranstaltungen bei der Credit Suisse durchgeführt. Sie richten sich vor allem an Schülerinnen und Schüler aus der 8. Klasse. Irene Leiser hat gute Erfahrungen mit diesen Veranstaltungen gemacht: Die Jugendlichen können danach ihre Erwartungen an den Beruf und die Ausbildung an die Realität anpassen.',
      'Im ersten Teil des Nachmittags erklärt Frau Leiser die Hauptaufgaben einer Bank und stellt die Firma vor. Danach treten die Lehrlinge in Aktion: Daniel Sommer und Linda Schmidt sind im zweiten Lehrjahr und erzählen aus ihrem Berufsalltag. Dieser Teil gefällt den Schülerinnen und Schülern besonders gut. Die Jugendlichen identifizieren sich mit den Lehrlingen und sehen, wo sie selber in zwei Jahren beruflich stehen könnten.',
      'Zum Schluss folgen Informationen darüber, welche Voraussetzungen man mitbringen muss und wie man sich bewirbt. Um 16:30 Uhr schließt Frau Leiser die Veranstaltung. Sie ist zufrieden mit dem Nachmittag: Die Gruppe war sehr aufmerksam. Interessierten Schülerinnen und Schülern gibt sie folgenden Tipp: „Gehen Sie auch noch zu anderen Firmen. Fragen Sie dort möglichst viele Lehrlinge und Mitarbeiter nach ihren Erfahrungen!“ Wir haben danach eine Schülerin und einen Schüler befragt, wie sie den Nachmittag erlebt haben:',
      'Tugba Kaptan aus Biel, 8. Klasse: „Mich fasziniert das Umfeld einer Bank. Ich hätte mehr Leute bei der Arbeit sehen wollen, zum Beispiel am Schalter. Aber der Tag hat mir weitergeholfen. Ich habe viele Dinge erfahren, die ich bisher nicht gewusst habe. Solch ein Nachmittag ist ideal, weil da schulfrei ist.“',
      'Alan Blank aus Mühleberg, 8. Klasse: „Die Bank ist eigentlich mein Traumgebiet und bietet mir nach der Lehre viele Entscheidungsmöglichkeiten. Ich habe mich umgeschaut und mich über viele Berufe informiert. Jetzt weiß ich, dass ich eine Lehre in diesem Bereich machen will. Ich suche nach der optimalen Lehrstelle – eine Großbank wäre toll für mich. Was mir persönlich gefehlt hat, ist eine Führung durch den Betrieb.“',
    ],
    items: [
      {
        itemNumber: 6,
        prompt: 'Um Berufe kennenzulernen,',
        options: [
          { id: 'a', text: 'arbeiten Berner Schüler in den Ferien bei großen Firmen.' },
          { id: 'b', text: 'nehmen Berner Schüler an Informationsveranstaltungen von großen Firmen teil.' },
          { id: 'c', text: 'sollen Berner Schüler zweimal jährlich ein Praktikum machen.' },
        ],
        correctOption: 'b',
        explanation: 'Große Firmen wie die Credit Suisse laden Achtklässler zu speziellen Info-Nachmittagen ein.',
      },
      {
        itemNumber: 7,
        prompt: 'Frau Leiser',
        options: [
          { id: 'a', text: 'erzählt aus ihrem Berufsalltag in der Bank.' },
          { id: 'b', text: 'stellt die wichtigsten Aufgaben der Bank vor.' },
          { id: 'c', text: 'zeigt den Jugendlichen die ganze Firma.' },
        ],
        correctOption: 'b',
        explanation: 'Im ersten Teil erklärt Frau Leiser die Hauptaufgaben der Bank (vom Alltag erzählen die Lehrlinge).',
      },
      {
        itemNumber: 8,
        prompt: 'An dem Informationsnachmittag',
        options: [
          { id: 'a', text: 'bekamen die Jugendlichen eine Liste mit Bewerbungstipps.' },
          { id: 'b', text: 'war die Gruppe interessiert und hat gut zugehört.' },
          { id: 'c', text: 'wurden viele Fragen gestellt.' },
        ],
        correctOption: 'b',
        explanation: 'Frau Leiser war zufrieden, denn „die Gruppe war sehr aufmerksam“.',
      },
      {
        itemNumber: 9,
        prompt: 'Tugba Kaptan',
        options: [
          { id: 'a', text: 'fand es gut, dass sie am Schalter arbeiten durfte.' },
          { id: 'b', text: 'fand es schade, dass an diesem Nachmittag die Schule ausgefallen ist.' },
          { id: 'c', text: 'hat viele Informationen bekommen.' },
        ],
        correctOption: 'c',
        explanation: 'Tugba sagt ausdrücklich: „Ich habe viele Dinge erfahren, die ich bisher nicht gewusst habe.“',
      },
      {
        itemNumber: 10,
        prompt: 'Alan Blank',
        options: [
          { id: 'a', text: 'möchte später gern bei einer Bank arbeiten.' },
          { id: 'b', text: 'möchte viele Dinge besser nicht selbst entscheiden.' },
          { id: 'c', text: 'weiß noch nicht, was er machen will.' },
        ],
        correctOption: 'a',
        explanation: 'Für Alan ist klar, dass er eine Lehre im Bankbereich – am liebsten bei einer Großbank – machen möchte.',
      },
    ],
  },

  // 9. Die Angst vor Buchstaben abbauen (PDF pp. 110–111, key p. 120)
  buchstaben: {
    instruction: LV2_INSTRUCTION,
    articleTitle: 'Die Angst vor Buchstaben abbauen',
    articleSubtitle:
      'Etwa 800.000 Menschen in der Schweiz haben zwar die Schule besucht, können aber dennoch nicht richtig lesen und schreiben. Einige holen das Versäumte später nach.',
    articleParagraphs: [
      '„Das Qualifikationsgespräch mit dem Chef sei sehr positiv gewesen“, erzählt Kurt Hunziker seiner Gruppe. „Auch beim Sprechen fühle ich mich heute viel sicherer.“ Der 33-Jährige lächelt und blickt noch etwas unsicher in die Runde. Es hat sich wirklich gelohnt.',
      'Immer wieder Angst: Neben ihm sitzt Sonja Kündig. Seit bald zwei Jahren sind die Teilnehmerinnen und Teilnehmer dieses Kurses damit beschäftigt nachzuholen, was sie alle im Laufe ihres Lebens irgendwann einmal aufgegeben hatten: Lesen und Schreiben. Einmal pro Woche besuchen sie den Kurs, tauschen Erfahrungen aus und motivieren sich gegenseitig.',
      'Wahrheit lange vertuscht: Fast zehn Jahre lang arbeitete Sonja Kündig bei einer Schweizer Großbank. „Ich verstand einfache Texte wie Witze in Zeitschriften. Schreiben aber konnte die heute 45-jährige Mutter zweier Söhne nur gerade mal ihre Adresse.“ Dafür hatte sie einen außergewöhnlichen Sinn für Genauigkeit und ein gutes Gedächtnis für Zahlen. Problematisch wurde es erst, als sie ihren Mann kennenlernte. „Ich hatte furchtbare Angst, ihm die Wahrheit zu sagen. Würde er mich für dumm halten?“',
      'Ihr Mitstreiter Michael Feller schwankt noch immer ständig zwischen Hoffnung und Verzweiflung. Weil seine Eltern häufig den Wohnort wechselten, hatte der 36-Jährige große Probleme in der Schule. „Als ich vor vier Jahren hierher kam, konnte ich gar nichts. Ich schämte mich, lebte sehr zurückgezogen und hatte kaum Bekannte.“ In der Zwischenzeit hat er aufgeholt und kann sich jetzt auch mündlich besser verständigen. Zufrieden ist Michael Feller aber noch nicht: Beim Lesen einer Zeitung oder eines Buches hat er noch immer Probleme. „Manchmal verstehe ich einzelne Wörter nicht, und dann macht es mir Angst. Verzweifelt wirft er in solchen Situationen den Text weg.“',
      'Besseres Selbstwertgefühl: Lese- und Schreibschwächen drücken auf das Selbstwertgefühl, erklärt Silvia Herdeg, Kursleiterin am Verein Lesen und Schreiben für Erwachsene. „In diesen Kursen wird deshalb nicht nur stur Grammatik gelernt. Trainiert wird ein neuer Kommunikationsstil. Die Leute sind erleichtert, dass sie hier mit ihrem Problem nicht alleine sind.“ Einige Teilnehmende haben überhaupt erst nach dem Kurs gewagt, eine anspruchsvollere Stelle zu suchen. Andere haben ihre Unabhängigkeit zurückgewonnen. „Früher habe ich nie mit Kollegen über einen Zeitungsartikel diskutieren können“, erklärt Christian Koller. „Meine Angst war zu groß, ich könnte etwas falsch verstanden haben. Heute rede ich mit.“',
    ],
    items: [
      {
        itemNumber: 6,
        prompt: 'In der Schweiz gibt es etwa 800.000 Menschen, die',
        options: [
          { id: 'a', text: 'als Kind Angst vor der Schule hatten.' },
          { id: 'b', text: 'beim Lesen und Schreiben große Schwierigkeiten haben.' },
          { id: 'c', text: 'erst als Erwachsene Lesen und Schreiben lernen.' },
        ],
        correctOption: 'b',
        explanation: 'Laut Untertitel können rund 800.000 Menschen trotz Schulbesuch nicht richtig lesen und schreiben.',
      },
      {
        itemNumber: 7,
        prompt: 'Sonja Kündig',
        options: [
          { id: 'a', text: 'besitzt die Fähigkeit, sich Zahlen sehr gut zu merken.' },
          { id: 'b', text: 'hat nach dem Kurs eine Stelle bei einer Bank gefunden.' },
          { id: 'c', text: 'lernte ihren Mann im Kurs kennen.' },
        ],
        correctOption: 'a',
        explanation: 'Sie hatte ein außergewöhnliches Gedächtnis für Zahlen und Sinn für Genauigkeit.',
      },
      {
        itemNumber: 8,
        prompt: 'Michael Feller',
        options: [
          { id: 'a', text: 'ist heute mit seinen Lernfortschritten zufrieden.' },
          { id: 'b', text: 'versucht jetzt, trotz Schwierigkeiten längere Texte zu lesen.' },
          { id: 'c', text: 'wechselte den Wohnort, weil er Probleme in der Schule hatte.' },
        ],
        correctOption: 'b',
        explanation: 'Er liest heute Zeitungen und Bücher, auch wenn einzelne Wörter noch Schwierigkeiten machen.',
      },
      {
        itemNumber: 9,
        prompt: 'Die Leiterin des Kurses stellt fest, dass',
        options: [
          { id: 'a', text: 'der Kurs die Teilnehmenden selbstsicherer macht.' },
          { id: 'b', text: 'die Teilnehmenden keinen Grammatikunterricht brauchen.' },
          { id: 'c', text: 'sie selbst einen neuen Kommunikationsstil lernen muss.' },
        ],
        correctOption: 'a',
        explanation: 'Durch den Kurs stärken die Teilnehmenden ihr Selbstwertgefühl und wagen mehr.',
      },
      {
        itemNumber: 10,
        prompt: 'Christian Koller',
        options: [
          { id: 'a', text: 'diskutiert nun auch mit Kollegen über Themen aus der Zeitung.' },
          { id: 'b', text: 'hat noch nie einen Zeitungsartikel gelesen.' },
          { id: 'c', text: 'wurde früher von seinen Kollegen oft ausgelacht.' },
        ],
        correctOption: 'a',
        explanation: 'Er sagt selbst: „Früher habe ich nie mit Kollegen diskutieren können... Heute rede ich mit.“',
      },
    ],
  },

  // 10. Computerprobleme – ein Kinderspiel (PDF pp. 123–124, key p. 133)
  computerprobleme: {
    instruction: LV2_INSTRUCTION,
    articleTitle: 'Computerprobleme – ein Kinderspiel',
    articleSubtitle:
      'Anne und Melanie (beide 6) stehen Erzieherinnen mit Vorschlägen hilfreich zur Seite',
    articleParagraphs: [
      'Sie sind die Problemlöser im Kindergarten an der Munckerstraße. Wenn das Malprogramm spinnt oder plötzlich ein Spiel auftaucht, das keiner kennt, dann rufen die Erzieherinnen nach Anne und Melanie. Die sind zwar erst sechs Jahre alt, aber mit den Computerspielen kennen sie sich aus. „Die Kinder wissen manchmal mehr als wir“, sagt Eva Schilling, Leiterin des Kindergartens. Gelernt haben die beiden ihr Know-how bei „Multimedia-Landschaften für Kinder“, einem Projekt, das das Schulamt zusammen mit dem Studio im Netz gestartet hat.',
      'Im Rahmen dieses Projekts werden in städtischen Kindergärten zwei Wanderstationen mit je drei Multimedia-Computern und einem Farbdrucker installiert. Die Stationen wandern durch 14 Kindergärten, wo sie jeweils für vier Wochen installiert werden. Mit dabei in den Kindergärten: ein ganzer Satz von Spiel-Software.',
      'Vierjährige am Computer? „In Pädagogenkreisen sind viele Berührungsängste da“, weiß Edith Ilg, Fachberaterin für Kindergärten beim Schulamt, „aber wir können uns aus dieser Entwicklung nicht ausklinken. Die Kinder wollen sich mit ihrer Umwelt auseinandersetzen.“ Angefangen hat diese Auseinandersetzung im Studio im Netz – 193 Kinder waren eingeladen, um erste Erfahrungen am Computer zu sammeln. Die Kinder waren absolut begeistert und haben immer wieder gefragt: „Wann gehen wir da wieder hin?“, so Frau Ilg.',
      'Bevor jedoch die Computer in die Kindergärten kamen, waren die Eltern aufzuklären. Bei manchen Eltern löste das Stichwort Computer akute Ängste aus nach dem Motto: Mein fröhliches, gesundes Kind setzt sich vor den Computer und steht sechs Stunden später krank, sprachlos und einsam wieder auf.',
      'Diese Ängste haben sich inzwischen gelegt und die Erfahrung vor Ort zeigt, dass sie weitgehend überflüssig sind. Die Erzieherinnen achten auch darauf, dass die Kinder nie länger als 15 bis 20 Minuten vor den Computern sitzen, und holen vor allem kreative Software auf den Bildschirm.',
      'Das einsame Dämmern vor dem Computer ist wohl ohnehin eher Sache der Erwachsenen – die Kinder spielen immer zu zweit oder zu dritt an der Maschine. Eva Schilling hat beobachtet, dass die Kinder am Computer sehr friedlich miteinander umgehen: Sie helfen sich gegenseitig, es gibt wenig Konflikte. Dabei entwickeln gerade Kinder, die sich sonst nur schwer auf etwas konzentrieren können, plötzlich ungeahnte Konzentrationszeiten. Eva Schilling kann sich deshalb die Computer als Dauereinrichtung im Kindergarten vorstellen.',
    ],
    items: [
      {
        itemNumber: 6,
        prompt: 'Das Schulamt hat ein Projekt gestartet, bei dem',
        options: [
          { id: 'a', text: 'Computer in Kindergärten aufgestellt werden.' },
          { id: 'b', text: 'Computerspiele für Vierjährige entwickelt werden sollen.' },
          { id: 'c', text: 'Kinder neue Farbdrucker ausprobieren sollen.' },
        ],
        correctOption: 'a',
        explanation: 'Mobile Stationen mit je drei Computern werden reihum für vier Wochen in 14 Kindergärten aufgestellt.',
      },
      {
        itemNumber: 7,
        prompt: 'Die Kinder',
        options: [
          { id: 'a', text: 'hatten großen Spaß bei dem Projekt.' },
          { id: 'b', text: 'wollten lieber draußen im Freien spielen.' },
          { id: 'c', text: 'wussten nicht, wann sie ins Studio im Netz gehen sollten.' },
        ],
        correctOption: 'a',
        explanation: 'Sie waren absolut begeistert und fragten immer wieder, wann sie wiederkommen dürften.',
      },
      {
        itemNumber: 8,
        prompt: 'Eltern fürchten, dass',
        options: [
          { id: 'a', text: 'der Computer ihren Kindern schadet.' },
          { id: 'b', text: 'ihre Kinder nicht so früh aufstehen können.' },
          { id: 'c', text: 'ihre Kinder vor dem Computer Angst haben.' },
        ],
        correctOption: 'a',
        explanation: 'Manche Eltern befürchteten, die Kinder würden durch stundenlanges Sitzen krank und einsam werden.',
      },
      {
        itemNumber: 9,
        prompt: 'Die Erzieherinnen',
        options: [
          { id: 'a', text: 'arbeiten jeden Tag 15 bis 20 Minuten am Computer.' },
          { id: 'b', text: 'spielen immer mit zwei oder drei Kindern am Computer.' },
          { id: 'c', text: 'wählen für die Kinder die Software aus.' },
        ],
        correctOption: 'c',
        explanation: 'Sie begrenzen die Nutzungszeit und holen gezielt kreative Software auf den Bildschirm.',
      },
      {
        itemNumber: 10,
        prompt: 'Wenn die Kinder am Computer sitzen, dann',
        options: [
          { id: 'a', text: 'gibt es häufig Streit.' },
          { id: 'b', text: 'hilft ein Kind dem anderen.' },
          { id: 'c', text: 'können sich die meisten nicht lange konzentrieren.' },
        ],
        correctOption: 'b',
        explanation: 'Die Kinder spielen zu zweit oder zu dritt, helfen sich gegenseitig und konzentrieren sich erstaunlich gut.',
      },
    ],
  },

  // 11. Die neue Sir-Karl-Popper-Schule (PDF pp. 149–150, key p. 159 & 194)
  karlPopper: {
    instruction: LV2_INSTRUCTION,
    articleTitle: 'Die neue Sir-Karl-Popper-Schule',
    articleSubtitle: 'Ein Schulversuch für besonders kluge Schüler',
    articleParagraphs: [
      'WIEN. Es ist eine ganz normale Schulstunde – Geschichte – in einer ganz normalen Klasse. Während der Lehrer einen Vortrag über das alte Rom hält, unterhalten sich die Schüler über den Schulball, kritisieren die Kleidung des Lehrers und reichen Zettel unter der Schulbank weiter.',
      'Ganz normale Kinder: „Auch überdurchschnittlich intelligente Kinder sind ganz normale Kinder“, betont Elfriede Wegricht, Psychologin in der Sir-Karl-Popper-Schule, die im vergangenen September ihren Betrieb aufgenommen hat. „Nur weil sie in der Schule gut sind, heißt das nicht, dass sie nicht genauso wie alle anderen Schüler Liebeskummer, Ärger mit den Eltern und andere Pubertätsprobleme haben.“ Der Unterschied bestehe nur darin, dass sich hochbegabte Kinder in ihrer bisherigen Schulkarriere nicht besonders anstrengen mussten und es nicht gewohnt sind, mit ihrer Zeit gut hauszuhalten.',
      'Förderung durch Forderung: Um überdurchschnittlich intelligente Kinder nun entsprechend zu fördern, sieht das Konzept der Sir-Karl-Popper-Schule mehr Fremdsprachen, projektorientiertes Arbeiten in kleinen Klassen und vor allem mehr Eigenverantwortung für die Lernenden vor. Dazu kommt die Förderung der individuellen Fähigkeiten: Wer in einem Fach gut ist und sich besonders für ein Thema interessiert, bekommt Sonderaufgaben und tiefer gehende Unterlagen. Anfangs war der plötzliche Mehraufwand ein Schock für die Schüler, die eine 40-Stunden-Woche zu bewältigen haben. „Aber es ist besser, sie erleben den Schock jetzt als zu Beginn des Studiums“, meint Herr Peters, Lehrer und Schülerbetreuer an der Popper-Schule.',
      'Wer ist hochbegabt? Zielgruppe der Sir-Karl-Popper-Schule sind Kinder, die in mindestens einem Fach hochbegabt sind und überdurchschnittlich gute Ergebnisse haben – das sind etwa zwei bis drei Prozent der Schüler. Nach einer Aufnahmeprüfung wurden von 64 Bewerbern 28 aufgenommen, die auf zwei Klassen aufgeteilt sind und von insgesamt 28 Lehrern betreut werden. Ziel des Schulversuchs sei es laut Peters nicht, besonders kluge Schüler von normalen Kindern zu trennen, sondern Erfahrungen im Umgang mit Überdurchschnittlichen zu sammeln, um die Begabtenförderung später in die Normalschule zu übernehmen.',
    ],
    items: [
      {
        itemNumber: 6,
        prompt: 'Die Psychologin der Popper-Schule meint, dass',
        options: [
          { id: 'a', text: 'besonders intelligente Kinder sich stark von anderen Kindern unterscheiden.' },
          { id: 'b', text: 'besonders intelligente Schüler dieselben Probleme haben wie andere Kinder.' },
          { id: 'c', text: 'besonders intelligente Schüler weniger Probleme im alltäglichen Leben haben.' },
        ],
        correctOption: 'b',
        explanation: 'Sie haben laut Elfriede Wegricht genauso Liebeskummer, Streit mit den Eltern und Pubertätsprobleme.',
      },
      {
        itemNumber: 7,
        prompt: 'Für überdurchschnittlich intelligente Schüler ist typisch, dass sie',
        options: [
          { id: 'a', text: 'auch ohne viel Anstrengung gute Noten haben.' },
          { id: 'b', text: 'nach der Schule immer großen Erfolg im Beruf haben.' },
          { id: 'c', text: 'sich die Zeit zum Lernen besser als andere einteilen können.' },
        ],
        correctOption: 'a',
        explanation: 'Sie mussten sich bisher kaum anstrengen, um relativ gute Ergebnisse zu erreichen.',
      },
      {
        itemNumber: 8,
        prompt: 'Im Unterricht der Popper-Schule sollen die Schüler',
        options: [
          { id: 'a', text: 'immer in einer Fremdsprache miteinander sprechen.' },
          { id: 'b', text: 'in ihren besten Fächern eine spezielle Betreuung bekommen.' },
          { id: 'c', text: 'in kleinen Gruppen schwächeren Schülern helfen.' },
        ],
        correctOption: 'b',
        explanation: 'Wer in einem Fach besonders stark ist, erhält Sonderaufgaben und tiefer gehende Unterlagen.',
      },
      {
        itemNumber: 9,
        prompt: 'Die erste Zeit in der Popper-Schule war für die Schüler schwer, weil',
        options: [
          { id: 'a', text: 'sich ihre Noten plötzlich verschlechterten.' },
          { id: 'b', text: 'sie auf einmal viel mehr Zeit mit Lernen verbringen mussten.' },
          { id: 'c', text: 'sie noch nicht wussten, welche besonderen Talente sie hatten.' },
        ],
        correctOption: 'b',
        explanation: 'Der plötzliche Mehraufwand mit einer 40-Stunden-Woche war zunächst ein Schock.',
      },
      {
        itemNumber: 10,
        prompt: 'In der Popper-Schule werden nur Schüler aufgenommen,',
        options: [
          { id: 'a', text: 'die in mindestens einem Fach sehr gut sind.' },
          { id: 'b', text: 'die mindestens 20 bis 30 Prozent der Aufnahmeprüfung erreichen.' },
          { id: 'c', text: 'die von den insgesamt 28 Lehrern als intelligent beschrieben werden.' },
        ],
        correctOption: 'a',
        explanation: 'Zielgruppe sind Schüler, die mindestens in einem Fach hochbegabt und überdurchschnittlich gut sind.',
      },
    ],
  },

  // 12. Du oder Sie – Sprachliche Regeln am Arbeitsplatz (PDF pp. 171–172, key p. 181)
  duOderSie: {
    instruction: LV2_INSTRUCTION,
    articleTitle: 'Du oder Sie – das ist hier die Frage',
    articleSubtitle: 'Sprachliche Regeln am Arbeitsplatz',
    articleParagraphs: [
      'Häufig erscheint Ingvar Kamprad, Ikea-Gründer und -Besitzer, am Morgen unangemeldet am Hintereingang einer seiner Filialen: „Guten Morgen, ich bin der Ingvar.“ Das schwedische Möbelhaus ist das beste Beispiel für die Du-Kultur am Arbeitsplatz, denn alle Beschäftigten sprechen sich mit „Du“ an. Die Gesellschaft für deutsche Sprache in Wiesbaden hat nun in einer Untersuchung festgestellt, dass mehr als 53 Prozent der befragten Personen alle Arbeitskollegen duzen. Wie zu erwarten, sind es vor allem die 16- bis 29-Jährigen (59 Prozent), die sich lieber schnell duzen. Bei den über 60-Jährigen sank die Zahl auf 14 Prozent.',
      'Warum eigentlich sagt man am Arbeitsplatz immer öfter „Du“? Zum Beispiel pflegen Ikea, Greenpeace und McDonald’s alle das obligatorische „Du“. Damit wollen sie Vertrauen aufbauen und ein familiäres Umfeld schaffen. Gegenüber den Kunden ist man jedoch vorsichtiger geworden. So hat Ikea im Verkaufskatalog statt dem „Du“ wieder das „Sie“ eingeführt. Man hofft, mit „Sie“ mehr Leute – nicht nur jüngere – anzusprechen.',
      'Bis heute üblich ist das „Du“ zum Beispiel in Schweizer Gewerkschaften. Viele Mitglieder sind sogar beleidigt, wenn sie mit „Sie“ angesprochen werden. Es gibt aber auch den umgekehrten Fall, und zwar bei der Polizei: Wer in Deutschland einen Polizisten duzt, riskiert eine Strafe. In der Schweiz hingegen findet man eine Anzeige wegen Duzens eines Beamten übertrieben. „Polizisten werden sowieso kaum mit Du angesprochen“, meint Hanspeter Fäh von der Zürcher Stadtpolizei.',
      'Der Trend zum „Du“ kann jedoch auch als sozialer Druck oder Zwang empfunden werden. Ein „Du“ abzulehnen gilt nämlich als unfreundlich. Das hat Dieter S., Angestellter bei einem Textilgeschäft in Deutschland, erfahren: Ein Gericht entschied, dass er seine Kollegen weiterhin mit „Du“ ansprechen musste.',
      'So sehr das „Du“ in der Gesellschaft auch an Bedeutung gewinnt, das „Sie“ hat immer noch eine feste soziale Basis und kann diese sogar ausbauen. Benimmkurse, in denen man Höflichkeit und die richtigen Umgangsformen lernt, sind heute im Trend; immer mehr Firmen schulen ihre Mitarbeiter in stilvollem Verhalten. Dazu gehören folgende Grundregeln: Die ältere Person bietet der jüngeren das „Du“ an. Oft ist jedoch auch die Stellung entscheidend: Der ältere Mitarbeiter bietet seinem jüngeren Chef nie das „Du“ an.',
    ],
    items: [
      {
        itemNumber: 6,
        prompt: 'Die Firma Ikea benutzt intern das „Du“,',
        options: [
          { id: 'a', text: 'weil das ein Zeichen für eine familiäre Atmosphäre ist.' },
          { id: 'b', text: 'weil sie mehr jüngere Kunden gewinnen will.' },
          { id: 'c', text: 'weil so mehr Leute den Verkaufskatalog lesen.' },
        ],
        correctOption: 'a',
        explanation: 'Durch das obligatorische „Du“ unter Mitarbeitern soll Vertrauen aufgebaut und ein familiäres Umfeld geschaffen werden.',
      },
      {
        itemNumber: 7,
        prompt: 'In der Schweiz',
        options: [
          { id: 'a', text: 'gilt das „Du“ in Gewerkschaften als Beleidigung.' },
          { id: 'b', text: 'werden Polizisten nur selten mit „Du“ angesprochen.' },
          { id: 'c', text: 'wird man bestraft, wenn man zu Beamten „Du“ sagt.' },
        ],
        correctOption: 'b',
        explanation: 'Laut Stadtpolizei Zürich werden Schweizer Polizisten ohnehin kaum geduzt.',
      },
      {
        itemNumber: 8,
        prompt: 'Eine Untersuchung hat gezeigt,',
        options: [
          { id: 'a', text: 'dass 14 Prozent der jüngeren Mitarbeiter das „Sie“ vorziehen.' },
          { id: 'b', text: 'dass besonders jüngere Arbeitskollegen schneller das „Du“ wählen.' },
          { id: 'c', text: 'dass sich alle Arbeitskollegen gern mit „Du“ anreden würden.' },
        ],
        correctOption: 'b',
        explanation: '59 % der 16- bis 29-Jährigen duzen alle Kollegen – deutlich mehr als bei Älteren.',
      },
      {
        itemNumber: 9,
        prompt: 'Durch Kurse können Angestellte',
        options: [
          { id: 'a', text: 'höfliches Verhalten am Arbeitsplatz lernen.' },
          { id: 'b', text: 'ihre Stellung im Arbeitsleben verbessern.' },
          { id: 'c', text: 'neue Trends beim Einrichten des Arbeitsplatzes kennen lernen.' },
        ],
        correctOption: 'a',
        explanation: 'In Benimmkursen erlernen Mitarbeiter Höflichkeit, Umgangsformen und stilvolles Verhalten.',
      },
      {
        itemNumber: 10,
        prompt: 'Probleme am Arbeitsplatz kann es geben,',
        options: [
          { id: 'a', text: 'wenn man das „Sie“ ablehnt.' },
          { id: 'b', text: 'wenn man wegen eines Fehlers vor Gericht muss.' },
          { id: 'c', text: 'wenn man zu den Mitarbeitern „Sie“ sagen will.' },
        ],
        correctOption: 'c',
        explanation: 'Ein „Du“ abzulehnen und stattdessen zu siezen gilt als unfreundlich und führte sogar schon vor Gericht.',
      },
    ],
  },

  // 13. Kinderbetreuerin am Flughafen Kloten (PDF pp. 197–198, key p. 207)
  kloten: {
    instruction: LV2_INSTRUCTION,
    articleTitle: 'Dem Kind zuliebe in Kloten warten',
    articleSubtitle:
      'Auf keinem anderen Flughafen sei der Aufenthalt familienfreundlicher als in Kloten, sagen viele Eltern – dank der 18 Kinderbetreuerinnen.',
    articleParagraphs: [
      '24.000 Kinder aus der ganzen Welt wurden letztes Jahr auf dem Flughafen Zürich-Kloten betreut. Die 18 Mitarbeiterinnen, die sich im Schichtbetrieb ablösen, stehen den Eltern und ihren Kindern täglich von 6.30 bis 22 Uhr mit Rat und Tat zur Seite. Die vielsprachigen Betreuerinnen – viele von ihnen sind ausgebildete Krankenschwestern, Kleinkindererzieherinnen oder Flugbegleiterinnen – verfügen auch über Erste-Hilfe-Kenntnisse. Der Flughafen Zürich-Kloten ist der einzige in Europa, der seinen kleinsten Gästen in beiden Terminals einen eigenen Aufenthaltsraum bietet.',
      'Aufenthalt und Betreuung sind kostenlos. In beiden Räumen stehen vier Wickeltische mit Papierwindeln, eine Küche zum Aufwärmen der Kindermahlzeiten, sechs Bettchen, ein Laufgitter, Nachttöpfe und Toiletten für Kleinkinder zur Verfügung. Außerdem gibt es zahlreiche Stofftierchen, Schaukelpferdchen, Bauklötze, Puppenstuben, einen großen Stall, Bilderbücher, Spiele und vieles mehr.',
      '„Es ist ein Erlebnis für die Kinder, mit Kindern zu spielen, die eine andere Muttersprache sprechen oder aus einem anderen Kulturkreis kommen“, weiß Alice Martin (40). Die ehemalige Kinderschwester, selber Mutter eines sechsjährigen Sohnes, gehört seit 14 Jahren zum Team der Betreuerinnen. Zusammen mit 17 Kolleginnen ist sie abwechselnd in den beiden Kinderspielzimmern der Terminals A und B beschäftigt.',
      'Bevor Alice Martin 1994 von der Flughafendirektion angestellt wurde, war sie viele Jahre auf einer Geburtenabteilung und später noch in einem Behindertenheim beschäftigt. Die Kontakte zu den jetzt von ihr betreuten Kindern seien nicht mehr so intensiv wie früher im Spital oder im Heim, dafür biete ihr die heutige Tätigkeit mehr Abwechslung.',
      'Die kinderliebende Frau reist selber gern und viel. Auch ihre Fremdsprachenkenntnisse kommen ihr hier zugute. Alice Martin spricht neben ihrer Muttersprache Englisch, Französisch und Spanisch. Sehr bereichernd sei, dass sie in ihrer täglichen Arbeit andere Kulturen kennenlerne.',
    ],
    items: [
      {
        itemNumber: 6,
        prompt: 'Die Kinderbetreuerinnen kümmern sich um',
        options: [
          { id: 'a', text: 'Kinder, die auf dem Flughafen warten müssen.' },
          { id: 'b', text: 'Kinder, die im Flugzeug krank wurden.' },
          { id: 'c', text: 'Kinder, die ohne Eltern fliegen müssen.' },
        ],
        correctOption: 'a',
        explanation: 'Sie betreuen Eltern und Kinder während der Wartezeit am Flughafen Zürich-Kloten.',
      },
      {
        itemNumber: 7,
        prompt: 'Der Flughafen Zürich-Kloten ist besonders familienfreundlich,',
        options: [
          { id: 'a', text: 'seit Alice Martin dort arbeitet.' },
          { id: 'b', text: 'weil die Wartezeit kürzer ist als auf anderen Flughäfen.' },
          { id: 'c', text: 'weil es Räume gibt, in denen Kinder spielen können.' },
        ],
        correctOption: 'c',
        explanation: 'Kloten bietet als einziger Flughafen Europas kostenlose Kinder-Aufenthaltsräume in beiden Terminals.',
      },
      {
        itemNumber: 8,
        prompt: 'Frau Alice Martin hat eine Ausbildung als',
        options: [
          { id: 'a', text: 'Flugbegleiterin.' },
          { id: 'b', text: 'Kinderschwester.' },
          { id: 'c', text: 'Pilotin.' },
        ],
        correctOption: 'b',
        explanation: 'Im Text wird die ehemalige Kinderschwester vorgestellt, die zuvor auf einer Geburtenabteilung arbeitete.',
      },
      {
        itemNumber: 9,
        prompt: 'In den Aufenthaltsräumen spielen die Kinder',
        options: [
          { id: 'a', text: 'am liebsten mit 18 Betreuerinnen.' },
          { id: 'b', text: 'am liebsten mit Alice Martin.' },
          { id: 'c', text: 'auch mit Kindern anderer Kulturen und Sprachen.' },
        ],
        correctOption: 'c',
        explanation: 'Für die Kinder ist es ein Erlebnis, mit Gleichaltrigen aus anderen Ländern und Kulturen zu spielen.',
      },
      {
        itemNumber: 10,
        prompt: 'Frau Alice Martin findet',
        options: [
          { id: 'a', text: 'die Arbeit auf dem Flughafen interessant und abwechslungsreich.' },
          { id: 'b', text: 'die Arbeit auf dem Flughafen nicht so vielseitig wie die Arbeit im Spital.' },
          { id: 'c', text: 'die Kontakte zu den Kindern auf dem Flughafen sehr intensiv.' },
        ],
        correctOption: 'a',
        explanation: 'Ihre Arbeit am Flughafen biete ihr viel Abwechslung und sei durch die vielen Kulturen sehr bereichernd.',
      },
    ],
  },

  // 14. Neue Berufe / Raumberaterin (PDF pp. 210–211, key p. 220)
  raumberater: {
    instruction: LV2_INSTRUCTION,
    articleTitle: 'Neue Berufe: Raumberaterin für harmonisches Wohnen',
    articleSubtitle:
      'Räume nach der chinesischen Lehre Feng-Shui zu gestalten, damit sich die Menschen wohl fühlen – das ist der Beruf von Iris Eigenmann',
    articleParagraphs: [
      '„Seit knapp einem Jahr bin ich nun selbstständig und bin voller Energie. So stehe ich jeden Tag mit einem Lächeln auf und gehe abends wieder mit einem Lächeln ins Bett.“ Die diplomierte Raumberaterin Iris Eigenmann ist von ihrem Beruf sichtlich begeistert. Da viele mit dem Wort Feng-Shui nichts anfangen können, bezeichnet sie sich selbst als Raumberaterin für harmonisches Wohnen – aber auch Büros und andere Arbeitsplätze richtet sie so ein, dass sich Menschen in diesen Räumen wohl fühlen können.',
      'Ursprünglich ist Frau Eigenmann gelernte Hochbauzeichnerin und hat jahrelang Bauprojekte geleitet. Diese Erfahrungen mit Architektur und Wohnbau helfen ihr nun sehr bei ihrer Tätigkeit als Raumberaterin. Ihre Arbeit besteht darin, den optimalen Energiefluss eines Wohn- oder Arbeitsumfeldes zu finden. Sie macht individuelle Vorschläge für die Raumanordnung, die Farbwahl der Wände oder für die Verwendung von Baumaterialien. „Ich habe alle Ideen zuerst bei mir zu Hause ausprobiert und war selbst überrascht von der positiven Wirkung“, erzählt sie begeistert.',
      'Eine Raumberaterin arbeitet in der Regel folgendermaßen: Zuerst besprechen die Leute mit Frau Eigenmann, warum sie sich in ihrer Wohnung nicht wohl fühlen und wie sie ihren Wohnraum verbessern möchten. Dann bittet die Beraterin ihre Kunden, ihr einen genauen Plan der Wohnung zu schicken, auf dem sie die Möbelaufstellung und die genaue Ausrichtung des Hauses sehen kann. Daraufhin macht Frau Eigenmann einen detaillierten Wohnungsplan mit ausführlichen Erklärungen. Für die Erstellung eines solchen Planes benötigt sie nach eigener Aussage je nach Größe der Wohnung oder des Gebäudes zwischen einem halben und einem ganzen Tag.',
      'Anschließend geht Iris Eigenmann zu den Leuten nach Hause, um die Situation vor Ort zu analysieren und Verbesserungsmöglichkeiten aufzuzeigen.',
      'Auch immer mehr Firmen suchen Rat bei einer Raumberaterin – meistens dann, wenn das Unternehmen nicht mehr so erfolgreich arbeitet. Iris Eigenmann versucht dann, das Arbeitsumfeld so zu verändern, dass sich Kunden und Angestellte wohler fühlen. Das führt in den meisten Fällen dazu, dass auch die Geschäfte wieder besser gehen. Der Preis für die Raumberatung wird je nach Aufwand mit dem Kunden gemeinsam bestimmt. Das Geld aber ist für Frau Eigenmann weniger wichtig als die Möglichkeit, den Menschen zu helfen und ihre positiven Erfahrungen weiterzugeben.',
      'Das persönliche Ziel der Feng-Shui-Raumberaterin für die Zukunft ist es, vermehrt auch im sozialen Bereich zu wirken – zum Beispiel in Krankenhäusern oder Altersheimen. Sie meint, dass mit einfachen Maßnahmen dort die Lebensqualität der Menschen erheblich verbessert werden könnte.',
    ],
    items: [
      {
        itemNumber: 6,
        prompt: 'Iris Eigenmann',
        options: [
          { id: 'a', text: 'berät Kunden beim Aufstellen von Möbeln in Wohnungen und Büros.' },
          { id: 'b', text: 'hilft Menschen bei der richtigen Berufswahl.' },
          { id: 'c', text: 'zeichnet Pläne für eine große Baufirma.' },
        ],
        correctOption: 'a',
        explanation: 'Als Raumberaterin gestaltet sie Wohnungen und Arbeitsplätze für besseres Wohlbefinden.',
      },
      {
        itemNumber: 7,
        prompt: 'Als Raumberaterin kümmert sich Iris Eigenmann darum,',
        options: [
          { id: 'a', text: 'chinesische Möbel in Europa zu verkaufen.' },
          { id: 'b', text: 'Materialien für neue Bauprojekte zu entwickeln.' },
          { id: 'c', text: 'dass sich Menschen in Wohn- und Arbeitsräumen wohler fühlen.' },
        ],
        correctOption: 'c',
        explanation: 'Ihr Beruf ist es, Wohn- und Arbeitsräume harmonisch einzurichten, damit sich alle wohlfühlen.',
      },
      {
        itemNumber: 8,
        prompt: 'Die Leute, die sich beraten lassen wollen,',
        options: [
          { id: 'a', text: 'laden Frau Eigenmann zuerst in ihre Wohnung ein.' },
          { id: 'b', text: 'besprechen mit Frau Eigenmann zuerst ihre Wünsche.' },
          { id: 'c', text: 'schicken Frau Eigenmann zuerst einen Plan der Wohnung.' },
        ],
        correctOption: 'b',
        explanation: 'Im Ablauf heißt es klar: „Zuerst besprechen die Leute mit Frau Eigenmann, ... wie sie ihren Wohnraum verbessern möchten.“',
      },
      {
        itemNumber: 9,
        prompt: 'Die Firmenkunden von Frau Eigenmann',
        options: [
          { id: 'a', text: 'bezahlen besonders wenig für die Beratung.' },
          { id: 'b', text: 'sind meist erfolgreiche Unternehmen.' },
          { id: 'c', text: 'wollen auch ihre wirtschaftliche Lage verbessern.' },
        ],
        correctOption: 'c',
        explanation: 'Firmen wenden sich an sie, wenn die Geschäfte schlechter laufen und verbessert werden sollen.',
      },
      {
        itemNumber: 10,
        prompt: 'Frau Eigenmann möchte in Zukunft',
        options: [
          { id: 'a', text: 'als Krankenschwester arbeiten.' },
          { id: 'b', text: 'mit ihrer Arbeit das Leben alter und kranker Menschen verbessern.' },
          { id: 'c', text: 'viel Geld verdienen.' },
        ],
        correctOption: 'b',
        explanation: 'Sie plant, verstärkt im sozialen Bereich wie Krankenhäusern und Altersheimen tätig zu werden.',
      },
    ],
  },

  // 15. Abenteuer Weltumrundung / Solarauto (PDF pp. 223–224, key p. 230)
  solarauto: {
    instruction: LV2_INSTRUCTION,
    articleTitle: 'Abenteuer Weltumrundung',
    articleSubtitle:
      'CO₂-Ausstoß: null. Geplante Strecke: einmal um die Welt. Endlich wird der Traum von Louis Palmer wahr: Der Schweizer startet mit seinem Solarauto zur Weltumrundung.',
    articleParagraphs: [
      '„Entwickelt für mich ein Fahrzeug für eine Weltreise, das mit Sonnenenergie fährt“, forderte Louis Palmer Studenten an Schweizer Universitäten auf. Das war vor drei Jahren. Heute ist das Auto fertig: ein dreirädriges Fahrzeug mit zwei Sitzplätzen. Und die Weltreise? Am 3. Juli starten er und sein 7-köpfiges Team in Luzern: Das Auto soll als erstes Solarfahrzeug die Welt umrunden.',
      'Die ganze Welt warte auf revolutionäre Erfindungen für ein umweltbewusstes Auto, sagt der Schweizer: „Ich will darauf aufmerksam machen, dass die technischen Lösungen schon jetzt vorhanden sind.“ Mit 14 Jahren hatte Louis den Entschluss gefasst: Gegen die Veränderung des Klimas muss etwas getan werden. Die Lösung hatte er auch schon: Mit kräftigen Strichen zeichnete er ein Rennauto, verziert mit lachenden Sonnen. „Ich unterteile mein Leben in drei Phasen“, sagt Palmer und lacht über sich selbst: „zwischen 20 und 30 die Welt kennen lernen, zwischen 30 und 40 auf die Welt aufmerksam machen und zwischen 40 und 50 die Welt verändern.“',
      'Phase eins begann mit 23 Jahren: Er zog aus, um 50 Länder auf allen Kontinenten zu bereisen: „Anstatt an die Uni zu gehen, habe ich die Welt studiert.“ Mit dem Fahrrad fuhr er von Kenia nach Kapstadt, mit einem Segelflugzeug überflog er Südamerika und als Fotograf reiste er mehrmals nach Afghanistan.',
      'Phase zwei startete vor drei Jahren: Palmer konnte Studenten von vier Universitäten gewinnen, die für ihn das Auto bauten. Schwierig war es aber, Firmen und private Sponsoren für die finanzielle Unterstützung zu finden, meint Palmer. Doch auch das hat dann schließlich geklappt.',
      'Nun ist Palmer bereit für die Tour. „Ich habe keine Ahnung, was auf uns zukommt“, sagt der erfahrene Globetrotter, der sechs Sprachen spricht. „Ich habe schon etwas Angst, z. B. vor dem Straßenverkehr in Millionenstädten oder unvorhersehbaren Zwischenfällen. Das Schlimmste ist aber, wenn jeder Tag wie der andere ist.“ In den nächsten 16 Monaten wird es dazu nicht kommen.',
    ],
    items: [
      {
        itemNumber: 6,
        prompt: 'Mit 23 Jahren wollte Louis Palmer',
        options: [
          { id: 'a', text: 'für Studenten Reisen nach Südamerika organisieren.' },
          { id: 'b', text: 'mit dem Fahrrad durch 50 verschiedene Länder fahren.' },
          { id: 'c', text: 'viele verschiedene Länder kennen lernen.' },
        ],
        correctOption: 'c',
        explanation: 'Er zog aus, um 50 Länder auf allen Kontinenten zu bereisen und die Welt kennen zu lernen.',
      },
      {
        itemNumber: 7,
        prompt: 'Sein Projekt konnte Palmer realisieren,',
        options: [
          { id: 'a', text: 'weil er einen Preis von einer Universität gewonnen hat.' },
          { id: 'b', text: 'weil er finanzielle Unterstützung von vier Universitäten erhalten hat.' },
          { id: 'c', text: 'weil ihn Firmen und Universitäten unterstützt haben.' },
        ],
        correctOption: 'c',
        explanation: 'Studenten von vier Universitäten bauten das Fahrzeug, während Firmen und Sponsoren es finanzierten.',
      },
      {
        itemNumber: 8,
        prompt: 'Schon als Jugendlicher',
        options: [
          { id: 'a', text: 'baute Louis an einem umweltfreundlichen Auto.' },
          { id: 'b', text: 'wollte Louis etwas für die Umwelt tun.' },
          { id: 'c', text: 'wusste Louis genau, wie er sein Leben einteilen will.' },
        ],
        correctOption: 'b',
        explanation: 'Schon mit 14 Jahren fasste er den Entschluss, dass man etwas gegen den Klimawandel tun muss.',
      },
      {
        itemNumber: 9,
        prompt: 'Palmers Auto',
        options: [
          { id: 'a', text: 'fährt mit alternativer Energie.' },
          { id: 'b', text: 'geht auf eine dreijährige Weltreise.' },
          { id: 'c', text: 'hat genug Platz für sieben Personen.' },
        ],
        correctOption: 'a',
        explanation: 'Das Fahrzeug nutzt Sonnenenergie und stößt kein CO₂ aus.',
      },
      {
        itemNumber: 10,
        prompt: 'Louis Palmer',
        options: [
          { id: 'a', text: 'hat für die Weltreise sechs Sprachen gelernt.' },
          { id: 'b', text: 'möchte mit seinem Auto nicht durch Großstädte fahren.' },
          { id: 'c', text: 'wird sich in nächster Zeit nicht langweilen.' },
        ],
        correctOption: 'c',
        explanation: 'In den kommenden 16 Monaten auf Weltreise wird sicher kein Tag wie der andere sein.',
      },
    ],
  },
};

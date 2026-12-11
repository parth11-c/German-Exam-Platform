import { meaningItem, multiItem, verbPrepItem } from './builders';
import type { VocabTestDefinition } from '@/types/vocab';

export const VOCAB_SETS_1_TO_5: VocabTestDefinition[] = [
  {
    id: 'vocab-01',
    orderNumber: 1,
    cefrLevel: 'B1',
    titleDe: 'B1 Wortschatz 1 · Falsche Freunde & Alltag',
    titleEn: 'B1 Vocabulary 1 · False Friends & Daily Core',
    themeDe: 'Verwechslungsgefahren, feste Verben & Doppelbedeutungen',
    themeEn: 'False friends, core B1 prepositional verbs & polysemy',
    descriptionDe:
      'Trainiert klassische „Falsche Freunde“ (aktuell, bekommen, eventuell), wichtige Bewerbungs-Verben mit Präposition sowie zentrale Doppelbedeutungen.',
    descriptionEn:
      'Targets classic German-English false friends (aktuell, bekommen, eventuell), essential job/daily verb-preposition pairs, and high-frequency multi-meaning words.',
    recommendedMinutes: 15,
    passThreshold: 12,
    questions: [
      meaningItem({
        num: 1,
        id: 'v1-01',
        term: 'aktuell',
        posDe: 'Adjektiv / Adverb',
        sentenceDe:
          'Die Zahlen in diesem Bericht sind nicht mehr aktuell – wir brauchen die Daten von heute.',
        sentenceEn:
          'The numbers in this report are no longer current — we need today’s data.',
        options: [
          [
            'a',
            'actual / in fact',
            'False friend: English "actual" corresponds to „tatsächlich“ or „eigentlich“.',
            'Falscher Freund: „actual / in fact“ heißt auf Deutsch „tatsächlich“ oder „eigentlich“.',
          ],
          [
            'b',
            'current / up-to-date',
            'Correct: „aktuell“ always refers to the present time or being up to date.',
            'Richtig: „aktuell“ bedeutet immer „gegenwärtig / auf dem neuesten Stand“.',
          ],
          [
            'c',
            'urgent / immediate',
            'Urgent corresponds to „dringend“ or „eilig“.',
            '„Urgent / immediate“ entspricht im Deutschen „dringend“ oder „sofortig“.',
          ],
          [
            'd',
            'accurate / exact',
            'Accurate corresponds to „genau“ or „präzise“.',
            '„Accurate / exact“ heißt auf Deutsch „genau“ oder „präzise“.',
          ],
        ],
        correct: 'b',
        shortDe: '„aktuell“ = current / up-to-date (nicht „actual“!).',
        shortEn: '“aktuell” = current / up-to-date (never “actual”!).',
        tipDe:
          'Falscher Freund! Englisch „actual(ly)“ übersetzt man mit „tatsächlich / eigentlich“; „aktuell“ heißt immer „momentan / derzeitig“.',
        tipEn:
          'Classic B1 false friend: “aktuell” means current/present, whereas English “actually” translates as „tatsächlich“ or „eigentlich“.',
        contrast: [
          ['current / up-to-date', 'aktuell (Zeitbezug)', 'Der aktuelle Fahrplan gilt ab Montag.'],
          ['actual / real', 'tatsächlich / eigentlich', 'Das ist das eigentliche Problem.'],
        ],
      }),
      meaningItem({
        num: 2,
        id: 'v1-02',
        term: 'bekommen',
        posDe: 'Verb',
        sentenceDe:
          'Haben Sie meine E-Mail mit den Unterlagen schon bekommen?',
        sentenceEn: 'Have you already received my email with the documents?',
        options: [
          [
            'a',
            'to become / turn into',
            'False friend: English "to become" is „werden“ in German.',
            'Falscher Freund: Englisch „to become“ bedeutet auf Deutsch „werden“.',
          ],
          [
            'b',
            'to arrive at',
            'To arrive corresponds to „ankommen“.',
            '„To arrive“ entspricht im Deutschen „ankommen“.',
          ],
          [
            'c',
            'to receive / get',
            'Correct: „bekommen“ means to receive or be given something.',
            'Richtig: „bekommen“ heißt „erhalten / zugeschickt oder geschenkt kriegen“.',
          ],
          [
            'd',
            'to order / book',
            'To order corresponds to „bestellen“.',
            '„To order“ bedeutet auf Deutsch „bestellen“.',
          ],
        ],
        correct: 'c',
        shortDe: '„bekommen“ = to receive / get (nicht „to become“!).',
        shortEn: '“bekommen” = to receive / get (not “to become”!).',
        tipDe:
          'Merksatz: Ich bekomme ein Geschenk (= receive), aber ich werde Arzt (= become a doctor).',
        tipEn:
          'Memory pair: „bekommen“ = to receive/get; „werden“ = to become (e.g., Arzt werden = to become a doctor).',
        contrast: [
          ['to receive / get', 'bekommen', 'Sie hat heute ein Paket bekommen.'],
          ['to become', 'werden', 'Er möchte bald Teamleiter werden.'],
        ],
      }),
      meaningItem({
        num: 3,
        id: 'v1-03',
        term: 'eventuell',
        posDe: 'Adverb',
        sentenceDe:
          'Wir müssen den Termin eventuell auf nächste Woche verschieben.',
        sentenceEn:
          'We may possibly have to postpone the appointment until next week.',
        options: [
          [
            'a',
            'eventually / in the end',
            'False friend: English "eventually" means „schließlich“ or „am Ende“.',
            'Falscher Freund: Englisch „eventually“ bedeutet „schließlich / letztendlich“.',
          ],
          [
            'b',
            'definitely / certainly',
            'Definitely corresponds to „auf jeden Fall“ or „sicherlich“.',
            '„Definitely“ entspricht „bestimmt / auf jeden Fall“.',
          ],
          [
            'c',
            'usually / mostly',
            'Usually corresponds to „meistens“ or „normalerweise“.',
            '„Usually“ heißt auf Deutsch „meistens“ oder „gewöhnlich“.',
          ],
          [
            'd',
            'possibly / perhaps',
            'Correct: „eventuell“ expresses possibility, similar to „vielleicht“.',
            'Richtig: „eventuell“ drückt eine Möglichkeit aus („vielleicht / möglicherweise“).',
          ],
        ],
        correct: 'd',
        shortDe: '„eventuell“ = possibly / maybe (nicht „eventually“!).',
        shortEn: '“eventuell” = possibly / perhaps (not “eventually”!).',
        tipDe:
          'Vorsicht in E-Mails (SA): „eventuell“ heißt „möglicherweise“, während „schließlich“ „eventually“ bedeutet.',
        tipEn:
          'Watch out in emails and reading: “eventuell” always expresses uncertainty (“possibly / if needed”), never “finally/eventually” („schließlich“).',
      }),
      meaningItem({
        num: 4,
        id: 'v1-04',
        term: 'fast',
        posDe: 'Adverb',
        sentenceDe:
          'Beeil dich, der Zug fährt in zwei Minuten – wir hätten ihn fast verpasst!',
        sentenceEn:
          'Hurry up, the train leaves in two minutes — we almost missed it!',
        options: [
          [
            'a',
            'almost / nearly',
            'Correct: „fast“ is a synonym for „beinahe“ (= almost).',
            'Richtig: „fast“ bedeutet „beinahe“ (= almost).',
          ],
          [
            'b',
            'fast / quickly',
            'False friend: English "fast" (speed) is „schnell“ in German.',
            'Falscher Freund: Englisch „fast“ (= schnell) heißt auf Deutsch „schnell“.',
          ],
          [
            'c',
            'hardly / barely',
            'Hardly corresponds to „kaum“.',
            '„Hardly“ entspricht im Deutschen „kaum“.',
          ],
          [
            'd',
            'immediately / right away',
            'Immediately corresponds to „sofort“.',
            '„Immediately“ bedeutet „sofort / gleich“.',
          ],
        ],
        correct: 'a',
        shortDe: '„fast“ = almost / nearly (schnell = English „fast“).',
        shortEn: '“fast” = almost / nearly (speed “fast” is „schnell“).',
        tipDe:
          '„Fast“ = beinahe („Es ist fast fertig“). Für Geschwindigkeit benutzt man immer „schnell“.',
        tipEn:
          'Never use German „fast“ to mean speedy! „fast“ = almost/nearly; speed = „schnell“.',
      }),
      meaningItem({
        num: 5,
        id: 'v1-05',
        term: 'erst',
        posDe: 'Adverb',
        sentenceDe:
          'Das Büro öffnet heute erst um 10 Uhr, nicht schon um 8 Uhr.',
        sentenceEn:
          'The office does not open until 10 a.m. today, not as early as 8 a.m.',
        options: [
          [
            'a',
            'firstly / at first',
            'Firstly / at first is usually „zuerst“ or „anfangs“.',
            '„Firstly / at first“ heißt meist „zuerst“ oder „anfangs“.',
          ],
          [
            'b',
            'only / not until (time/amount)',
            'Correct: „erst“ highlights that something is later or less than expected so far.',
            'Richtig: „erst“ betont bei Zeiten/Mengen „noch nicht früher / erst ab jetzt“.',
          ],
          [
            'c',
            'already / even',
            'Already is „schon“ (the exact opposite of „erst“ here).',
            '„Already“ heißt „schon“ (genau das Gegenteil in Zeitangaben).',
          ],
          [
            'd',
            'once more / again',
            'Once more corresponds to „noch einmal“.',
            '„Once more“ bedeutet „noch einmal“.',
          ],
        ],
        correct: 'b',
        shortDe: '„erst“ = not until / only (Gegenteil von „schon“).',
        shortEn: '“erst” = only / not until (contrast with „schon“).',
        tipDe:
          'Im B1-Hörverstehen entscheidend: „erst um 10“ = not until 10; „schon um 8“ = as early as 8.',
        tipEn:
          'Huge B1 Listening trap: „erst um 10“ = not until 10 (later than expected), whereas „nur“ applies to amounts without a timeline.',
      }),
      meaningItem({
        num: 6,
        id: 'v1-06',
        term: 'die Voraussetzung (-en)',
        posDe: 'Nomen',
        sentenceDe:
          'Gute Deutschkenntnisse sind eine wichtige Voraussetzung für diese Ausbildung.',
        sentenceEn:
          'Good German skills are an important prerequisite for this training program.',
        options: [
          [
            'a',
            'prediction / forecast',
            'Prediction corresponds to „die Vorhersage“.',
            '„Prediction“ bedeutet „die Vorhersage“ oder „Prognose“.',
          ],
          [
            'b',
            'preparation / planning',
            'Preparation is „die Vorbereitung“.',
            '„Preparation“ heißt auf Deutsch „die Vorbereitung“.',
          ],
          [
            'c',
            'prerequisite / requirement',
            'Correct: „die Voraussetzung“ is what must be met beforehand.',
            'Richtig: Eine „Voraussetzung“ ist etwas, das man vorab erfüllen muss.',
          ],
          [
            'd',
            'advantage / benefit',
            'Advantage corresponds to „der Vorteil“.',
            '„Advantage“ bedeutet „der Vorteil“.',
          ],
        ],
        correct: 'c',
        shortDe: '„die Voraussetzung“ = prerequisite / requirement.',
        shortEn: '“die Voraussetzung” = prerequisite / requirement.',
        tipDe:
          'Kommt häufig in Stellenanzeigen und B1-Leseverstehen Teil 3 vor (= „Anforderung / Bedingung“).',
        tipEn:
          'Appears constantly in B1 job ads and Reading Part 3 alongside „Anforderung“ (requirement).',
      }),
      meaningItem({
        num: 7,
        id: 'v1-07',
        term: 'erledigen',
        posDe: 'Verb',
        sentenceDe:
          'Ich muss heute Nachmittag noch ein paar Einkäufe und Bankgeschäfte erledigen.',
        sentenceEn:
          'I still have to run a few errands and take care of banking tasks this afternoon.',
        options: [
          [
            'a',
            'to postpone / delay',
            'To postpone corresponds to „verschieben“.',
            '„To postpone“ heißt auf Deutsch „verschieben“.',
          ],
          [
            'b',
            'to explain / clarify',
            'To explain corresponds to „erklären“ or „klären“.',
            '„To explain“ bedeutet „erklären“.',
          ],
          [
            'c',
            'to experience / suffer',
            'To experience corresponds to „erleben“.',
            '„To experience“ heißt „erleben“.',
          ],
          [
            'd',
            'to take care of / complete (tasks)',
            'Correct: „erledigen“ means to finish or handle pending tasks or errands.',
            'Richtig: „erledigen“ bedeutet, anstehende Aufgaben oder Besorgungen zu machen/abzuschließen.',
          ],
        ],
        correct: 'd',
        shortDe: '„erledigen“ = to get done / take care of (tasks/errands).',
        shortEn: '“erledigen” = to take care of / complete tasks.',
        tipDe:
          'Typische Verbindungen: „eine Aufgabe erledigen“, „Einkäufe erledigen“, „Das ist schon erledigt“ (= taken care of).',
        tipEn:
          'Common B1 collocations: „Einkäufe erledigen“ (do errands), „alles erledigt“ (all taken care of).',
      }),
      meaningItem({
        num: 8,
        id: 'v1-08',
        term: 'allerdings',
        posDe: 'Adverb / Konnektor',
        sentenceDe:
          'Die Wohnung liegt sehr zentral, allerdings ist sie auch ziemlich laut.',
        sentenceEn:
          'The apartment is very central; however, it is also quite noisy.',
        options: [
          [
            'a',
            'however / admittedly (limitation)',
            'Correct: „allerdings“ introduces a caveat or contrasting limitation.',
            'Richtig: „allerdings“ leitet eine Einschränkung oder ein „Aber“ ein.',
          ],
          [
            'b',
            'all day long',
            'All day long is „den ganzen Tag“.',
            '„All day long“ heißt „den ganzen Tag“.',
          ],
          [
            'c',
            'moreover / in addition',
            'Moreover corresponds to „außerdem“ or „zudem“.',
            '„Moreover“ entspricht „außerdem“.',
          ],
          [
            'd',
            'above all / especially',
            'Above all is „vor allem“.',
            '„Above all“ bedeutet „vor allem“.',
          ],
        ],
        correct: 'a',
        shortDe: '„allerdings“ = however / though (drückt Einschränkung aus).',
        shortEn: '“allerdings” = however / admittedly (introduces a caveat).',
        tipDe:
          'In Sprachbausteine Teil 1 oft als Alternative zu „aber / jedoch“ gefragt (= positiv, aber Einschränkung folgt).',
        tipEn:
          'Very common in B1 Sprachbausteine Part 1 to soften praise before naming a drawback (“though / however”).',
      }),
      verbPrepItem({
        num: 9,
        id: 'v1-09',
        term: 'warten',
        sentenceDe:
          'Wir warten schon seit zwanzig Minuten ___ den Bus zum Bahnhof.',
        sentenceEn:
          'We have been waiting for the bus to the train station for twenty minutes.',
        options: [
          [
            'a',
            'für',
            '„warten“ never takes „für“ in standard German.',
            'Bei „warten“ verwendet man im Deutschen nie „für“.',
          ],
          [
            'b',
            'auf',
            'Correct: „warten auf + Akkusativ“ (den Bus).',
            'Richtig: „warten auf + Akkusativ“ (auf wen/was? – auf den Bus).',
          ],
          [
            'c',
            'über',
            '„warten über“ is ungrammatical.',
            '„warten über“ gibt es im Deutschen nicht.',
          ],
          [
            'd',
            'an',
            '„warten an“ only names a location (e.g., at the stop), not the thing awaited.',
            '„an“ wäre nur der Ort, nicht die Person/Sache, auf die man wartet.',
          ],
        ],
        correct: 'b',
        shortDe: 'warten auf + Akkusativ (= to wait for).',
        shortEn: 'warten auf + Accusative (= to wait for).',
        ruleDe:
          'Festes Verb: „warten auf + Akk.“ (masc. „den Bus“). Nicht aus dem Englischen „wait for“ mit „für“ übersetzen!',
        ruleEn:
          'Fixed preposition: „warten auf + Accusative“ (“den Bus”). Avoid translating English “for” as „für“!',
      }),
      verbPrepItem({
        num: 10,
        id: 'v1-10',
        term: 'sich bewerben (Position)',
        sentenceDe:
          'Herr Yilmaz möchte sich ___ eine Stelle als Projektassistent bewerben.',
        sentenceEn:
          'Mr. Yilmaz would like to apply for a position as a project assistant.',
        options: [
          [
            'a',
            'um',
            'Correct: „sich bewerben um + Akkusativ“ is used for the job/position.',
            'Richtig: Für die Stelle/Position gilt „sich bewerben um + Akkusativ“.',
          ],
          [
            'b',
            'bei',
            '„sich bewerben bei + Dativ“ is used for the company/employer, not „eine Stelle“.',
            '„bei + Dativ“ benutzt man für die Firma („bei einer Firma“), nicht für die Stelle.',
          ],
          [
            'c',
            'auf',
            'While colloquial „auf“ occurs occasionally, B1 standard tests „um eine Stelle“.',
            'Für B1/telc iststandardsprachlich „sich um eine Stelle bewerben“ gefragt.',
          ],
          [
            'd',
            'für',
            '„für“ is a classic interference from English "apply for".',
            '„für“ ist eine häufige Interferenz aus Englisch „apply for“.',
          ],
        ],
        correct: 'a',
        shortDe: 'sich bewerben um + Akk. (Stelle) vs. bei + Dat. (Firma).',
        shortEn: 'sich bewerben um + Acc. (position) vs. bei + Dat. (company).',
        ruleDe:
          'Doppelregel: „sich bewerben um + Akkusativ“ = für einen Job/Studienplatz; „sich bewerben bei + Dativ“ = bei einem Unternehmen.',
        ruleEn:
          'Two key B1 patterns: „um + Acc.“ for the job/role, and „bei + Dat.“ for the company itself.',
        contrast: [
          ['to apply for (a position)', 'sich bewerben um + Akk.', 'Ich bewerbe mich um das Praktikum.'],
          ['to apply to (a company)', 'sich bewerben bei + Dat.', 'Ich bewerbe mich bei der Stadtwerke GmbH.'],
        ],
      }),
      verbPrepItem({
        num: 11,
        id: 'v1-11',
        term: 'teilnehmen',
        sentenceDe:
          'Alle neuen Mitarbeiter können nächste Woche ___ einem kostenlosen Sprachkurs teilnehmen.',
        sentenceEn:
          'All new employees can participate in a free language course next week.',
        options: [
          [
            'a',
            'in',
            'Although English says "participate in", German uses „an“.',
            'Obwohl Englisch „in“ nutzt, verlangt „teilnehmen“ im Deutschen „an“.',
          ],
          [
            'b',
            'mit',
            '„teilnehmen mit“ is incorrect for the event/course.',
            '„mit“ steht nicht vor dem Kurs/der Veranstaltung.',
          ],
          [
            'c',
            'an',
            'Correct: „teilnehmen an + Dativ“ (einem Kurs).',
            'Richtig: „teilnehmen an + Dativ“ (Woran? – an einem Sprachkurs).',
          ],
          [
            'd',
            'bei',
            '„bei“ does not pair with „teilnehmen“ for events.',
            '„bei“ passt nicht zu „teilnehmen“.',
          ],
        ],
        correct: 'c',
        shortDe: 'teilnehmen an + Dativ (= to participate in).',
        shortEn: 'teilnehmen an + Dative (= to take part in).',
        ruleDe:
          '„teilnehmen an + Dativ“ (einem Kurs, einer Besprechung). Keine Bewegung -> Dativ („einem“)!',
        ruleEn:
          'Fixed pattern: „teilnehmen an + Dative“ („einem Kurs“). Watch out not to copy English “in”.',
      }),
      verbPrepItem({
        num: 12,
        id: 'v1-12',
        term: 'sich freuen (Zukunft)',
        sentenceDe:
          'Ich freue mich schon sehr ___ den Sommerurlaub nächsten Monat.',
        sentenceEn:
          'I am really looking forward to the summer vacation next month.',
        options: [
          [
            'a',
            'über',
            '„über“ is for something happening now or in the past (not looking forward to the future).',
            '„sich freuen über“ benutzt man für die Gegenwart/Vergangenheit, nicht Vorfreude.',
          ],
          [
            'b',
            'für',
            '„sich freuen für jemanden“ means being happy for another person.',
            '„für“ bedeutet „sich für eine andere Person mitfreuen“.',
          ],
          [
            'c',
            'zu',
            '„sich freuen“ never takes „zu“.',
            '„zu“ ist nach „sich freuen“ falsch.',
          ],
          [
            'd',
            'auf',
            'Correct: Future anticipation ("look forward to") uses „sich freuen auf + Akkusativ“.',
            'Richtig: Vorfreude auf etwas Zukünftiges („nächsten Monat“) = „sich freuen auf + Akk.“.',
          ],
        ],
        correct: 'd',
        shortDe: 'sich freuen auf + Akk. = Vorfreude (Zukunft).',
        shortEn: 'sich freuen auf + Acc. = look forward to (future).',
        ruleDe:
          'Wichtiger B1-Unterschied: „auf + Akk.“ = Zukunft/Vorfreude; „über + Akk.“ = Gegenwart/Vergangenheit (ein Geschenk schon erhalten).',
        ruleEn:
          'Essential B1 distinction: „auf“ = future anticipation (“looking forward to”); „über“ = present/past joy (“happy about”).',
        contrast: [
          ['to look forward to (future)', 'sich freuen auf + Akk.', 'Ich freue mich auf die Reise.'],
          ['to be happy about (present/past)', 'sich freuen über + Akk.', 'Ich freue mich über dein Geschenk.'],
        ],
      }),
      verbPrepItem({
        num: 13,
        id: 'v1-13',
        term: 'sich interessieren',
        sentenceDe:
          'Interessierst du dich ___ klassische Musik oder eher für Jazz?',
        sentenceEn: 'Are you interested in classical music or rather jazz?',
        options: [
          [
            'a',
            'in',
            'English interference: German uses „für“, never „in“, after „sich interessieren“.',
            'Typische Interferenz aus dem Englischen („interested in“): Im Deutschen steht „für“.',
          ],
          [
            'b',
            'für',
            'Correct: „sich interessieren für + Akkusativ“.',
            'Richtig: „sich interessieren für + Akkusativ“.',
          ],
          [
            'c',
            'über',
            '„über“ is wrong with „sich interessieren“.',
            '„über“ wird nicht mit „sich interessieren“ kombiniert.',
          ],
          [
            'd',
            'an',
            'Notice „Interesse haben an + Dat.“ takes „an“, whereas the verb „sich interessieren“ takes „für“!',
            'Achtung: „Interesse haben an + Dat.“, aber das Verb lautet „sich interessieren für + Akk.“!',
          ],
        ],
        correct: 'b',
        shortDe: 'sich interessieren für + Akkusativ (= interested in).',
        shortEn: 'sich interessieren für + Accusative (= to be interested in).',
        ruleDe:
          'Verb: „sich interessieren für + Akk.“ (Hinweis: Substantiv-Verbindung wäre „Interesse an + Dat.“).',
        ruleEn:
          'Verb uses „für + Acc.“ („für klassische Musik“). Compare with noun phrase „Interesse an + Dat.“.',
      }),
      verbPrepItem({
        num: 14,
        id: 'v1-14',
        term: 'abhängen',
        sentenceDe:
          'Ob wir am Sonntag grillen, hängt ganz ___ dem Wetter ab.',
        sentenceEn:
          'Whether we have a barbecue on Sunday depends completely on the weather.',
        options: [
          [
            'a',
            'auf',
            'English says "depend on", but German requires „von“.',
            'Im Englischen sagt man „depend on“, auf Deutsch aber „abhängen von“.',
          ],
          [
            'b',
            'über',
            '„abhängen über“ is not a valid German structure.',
            '„über“ passt nicht zu „abhängen“.',
          ],
          [
            'c',
            'von',
            'Correct: „abhängen von + Dativ“ (dem Wetter).',
            'Richtig: „abhängen von + Dativ“ (Wovon? – von dem Wetter).',
          ],
          [
            'd',
            'mit',
            '„abhängen mit“ means colloquially "to hang out with", not "depend on".',
            '„mit“ wäre umgangssprachlich „herumhängen“, nicht „depend on“.',
          ],
        ],
        correct: 'c',
        shortDe: 'abhängen von + Dativ (= to depend on).',
        shortEn: 'abhängen von + Dative (= to depend on).',
        ruleDe:
          'Trennbares Verb: „abhängen von + Dativ“ („Es hängt vom Wetter ab“). Beachten Sie die Vorsilbe „ab“ am Satzende!',
        ruleEn:
          'Separable verb: „abhängen von + Dative“ („dem Wetter“ / „vom Wetter“), with „ab“ at the clause end.',
      }),
      multiItem({
        num: 15,
        id: 'v1-15',
        term: 'einstellen',
        posDe: 'Verb',
        sentenceDe:
          'Weil wir viele neue Kunden haben, möchte die Firma ab Herbst zwei neue Techniker einstellen.',
        sentenceEn:
          'Because we have many new customers, the company wants to hire two new technicians starting in autumn.',
        options: [
          [
            'a',
            'to adjust / set a device',
            '„einstellen“ can mean setting temperature/volume, but the object here is „zwei neue Techniker“.',
            '„Geräte einstellen“ passt zu Technik (Temperatur/Lautstärke), nicht zu Mitarbeitern.',
          ],
          [
            'b',
            'to hire / employ staff',
            'Correct: With a company and employees, „einstellen“ means to hire.',
            'Richtig: Im Kontext Arbeit/Mitarbeiter bedeutet „einstellen“ „anstellen / einstellen“.',
          ],
          [
            'c',
            'to discontinue / stop a service',
            '„einstellen“ can also mean ending production/bus routes, which doesn’t fit „Techniker“ + growing customers.',
            '„Produktion/Buslinie einstellen“ heißt beenden – das passt nicht zu neuen Mitarbeitern.',
          ],
          [
            'd',
            'to introduce someone',
            'To introduce someone is „vorstellen“, not „einstellen“.',
            'Jemanden bekannt machen heißt „vorstellen“, nicht „einstellen“.',
          ],
        ],
        correct: 'b',
        shortDe: '„Mitarbeiter einstellen“ = to hire / employ staff.',
        shortEn: '“einstellen” here = to hire / employ staff.',
        tipDe:
          '„einstellen“ hat drei wichtige B1-Bedeutungen: Personal einstellen (hire), ein Gerät einstellen (adjust), und Betrieb einstellen (stop/discontinue).',
        tipEn:
          'Always check the direct object of „einstellen“: person = hire; machine/alarm = adjust; bus line/product = discontinue.',
        meanings: [
          ['to hire staff', 'Personal anstellen', 'Das Café stellt eine neue Kellnerin ein.'],
          ['to adjust / set (temperature, time)', 'einen Wert regulieren', 'Bitte stellen Sie die Heizung auf 20 Grad ein.'],
          ['to stop / suspend (service/production)', 'beenden / stoppen', 'Die Bahn stellt diese Nachtlinie ein.'],
        ],
      }),
      multiItem({
        num: 16,
        id: 'v1-16',
        term: 'ausmachen',
        posDe: 'Verb',
        sentenceDe:
          '„Stört es dich, wenn ich das Fenster aufmache?“ – „Nein, überhaupt nicht, das macht mir gar nichts aus.“',
        sentenceEn:
          '“Does it bother you if I open the window?” — “No, not at all, I don’t mind.”',
        options: [
          [
            'a',
            'to turn off (a light/device)',
            'Turning off a light („Licht ausmachen“) is another meaning of „ausmachen“.',
            '„Licht/Gerät ausschalten“ ist eine andere Bedeutung von „ausmachen“.',
          ],
          [
            'b',
            'to agree on / arrange a time',
            '„einen Termin ausmachen“ means arranging a meeting, which doesn’t fit here.',
            '„einen Termin ausmachen“ heißt vereinbaren, passt aber nicht in diese Antwort.',
          ],
          [
            'c',
            'to matter / bother someone (mind)',
            'Correct: „Das macht mir nichts aus“ = I don’t mind / it doesn’t bother me.',
            'Richtig: „jemandem etwas ausmachen“ bedeutet „stören / etwas ausmachen“.',
          ],
          [
            'd',
            'to spot from afar',
            '„etwas ausmachen“ (= erkennen) is literary/less common at B1 and doesn’t fit the dialogue.',
            '„ausmachen“ im Sinn von „erkennen“ passt hier nicht zum Fenster-Dialog.',
          ],
        ],
        correct: 'c',
        shortDe: '„Das macht mir nichts aus“ = I don’t mind / it doesn’t bother me.',
        shortEn: '“das macht mir nichts aus” = it doesn’t bother me / I don’t mind.',
        tipDe:
          'Drei alltägliche B1-Bedeutungen von „ausmachen“: Licht ausschalten, Termin vereinbaren, oder jemandem (nichts) ausmachen (= stören).',
        tipEn:
          'With a dative pronoun („mir / Ihnen nichts ausmachen“), it almost always means “to mind / bother”.',
        meanings: [
          ['to bother / mind (Dat.)', 'stören', 'Macht es Ihnen etwas aus, kurz zu warten?'],
          ['to turn off', 'ausschalten', 'Mach bitte den Fernseher aus!'],
          ['to arrange / fix (an appointment)', 'vereinbaren', 'Wir haben einen Termin für Freitag ausgemacht.'],
        ],
      }),
      multiItem({
        num: 17,
        id: 'v1-17',
        term: 'bestehen',
        posDe: 'Verb',
        sentenceDe:
          'Die schriftliche Prüfung besteht aus drei Teilen: Lesen, Hören und Schreiben.',
        sentenceEn:
          'The written exam consists of three parts: Reading, Listening, and Writing.',
        options: [
          [
            'a',
            'to pass an exam',
            'Without „aus“ („eine Prüfung bestehen“), it means passing — here „besteht aus“ names components.',
            'Ohne „aus“ („eine Prüfung bestehen“) heißt es „bestehen/schaffen“.',
          ],
          [
            'b',
            'to consist of',
            'Correct: „bestehen aus + Dativ“ always means to consist of parts/materials.',
            'Richtig: „bestehen aus + Dativ“ bedeutet immer „zusammengesetzt sein aus“.',
          ],
          [
            'c',
            'to insist on',
            'Insisting uses „bestehen auf + Dativ“, not „aus“.',
            'Auf etwas bestehen verlangt „auf“, nicht „aus“.',
          ],
          [
            'd',
            'to exist / endure',
            'Standalone „bestehen“ (e.g. „Das Gesetz besteht seit 1990“) means to exist.',
            'Ohne Präposition bedeutet „bestehen“ auch „existieren“, nicht aber mit „aus“.',
          ],
        ],
        correct: 'b',
        shortDe: '„bestehen aus“ = to consist of (Teile aufzählen).',
        shortEn: '“bestehen aus” = to consist of.',
        tipDe:
          'Die Präposition verrät die Bedeutung sofort: (ohne Präp.) = pass/exist; „bestehen aus“ = consist of; „bestehen auf“ = insist on.',
        tipEn:
          'The preposition tells you the meaning: no prep + exam = pass; „aus“ = consist of; „auf“ = insist on.',
        meanings: [
          ['to pass (an exam)', 'erfolgreich abschließen', 'Er hat den Deutschtest mit 90 % bestanden.'],
          ['to consist of', 'bestehen aus + Dat.', 'Der Kurs besteht aus 20 Lektionen.'],
          ['to insist on', 'bestehen auf + Dat.', 'Sie besteht auf einer schriftlichen Bestätigung.'],
        ],
      }),
      multiItem({
        num: 18,
        id: 'v1-18',
        term: 'das Gericht (-e)',
        posDe: 'Nomen',
        sentenceDe:
          'Auf der Speisekarte stehen heute drei vegetarische Gerichte zur Auswahl.',
        sentenceEn:
          'Today there are three vegetarian dishes to choose from on the menu.',
        options: [
          [
            'a',
            'court of law / tribunal',
            '„Gericht“ means court of law in legal news, not on a restaurant „Speisekarte“.',
            '„Gericht“ bedeutet im Rechtswesen „Court“, hier geht es aber um eine Speisekarte.',
          ],
          [
            'b',
            'dish / meal',
            'Correct: On a menu („Speisekarte“), „das Gericht“ means a prepared dish or meal.',
            'Richtig: Im Restaurant bedeutet „das Gericht“ „Mahlzeit / Speise“ (z. B. Hauptgericht).',
          ],
          [
            'c',
            'rumor / gossip',
            'Rumor is „das Gerücht“ (note „ü“, not „i“!).',
            'Verwechslungsgefahr: Rumor heißt „das Gerücht“ (mit ü), nicht „Gericht“!',
          ],
          [
            'd',
            'spice / seasoning',
            'Spice is „das Gewürz“.',
            '„Spice“ heißt auf Deutsch „das Gewürz“.',
          ],
        ],
        correct: 'b',
        shortDe: '„das Gericht“ auf der Speisekarte = dish / meal (sonst: court).',
        shortEn: '“das Gericht” on a menu = dish / meal (otherwise: court of law).',
        tipDe:
          'Achten Sie auf die Rechtschreibung: „Gericht“ = dish OR court of law; „Gerücht“ (mit ü) = rumor!',
        tipEn:
          'Check context & spelling: „das Gericht“ = dish OR court; „das Gerücht“ (with ü) = rumor.',
        meanings: [
          ['dish / prepared meal', 'Speise / Essen', 'Was ist Ihr Lieblingsgericht?'],
          ['court of law', 'Justizinstanz', 'Der Streit wurde vor Gericht geklärt.'],
        ],
      }),
      multiItem({
        num: 19,
        id: 'v1-19',
        term: 'schaffen',
        posDe: 'Verb',
        sentenceDe:
          'Wenn wir jetzt ein Taxi nehmen, können wir den Zug um 18:15 Uhr noch schaffen.',
        sentenceEn:
          'If we take a taxi now, we can still make / catch the 6:15 p.m. train.',
        options: [
          [
            'a',
            'to manage / make it in time',
            'Correct: In everyday German, „etwas schaffen“ means managing, succeeding, or catching transport in time.',
            'Richtig: Im Alltag bedeutet „etwas schaffen“ „rechtzeitig erreichen / bewältigen“.',
          ],
          [
            'b',
            'to create / invent art',
            '„etwas (er)schaffen“ = to create (like art/work, past participle „geschaffen“), not catching a train.',
            '„kreativ erschaffen“ (Partizip: geschaffen) passt nicht zu einem Zug.',
          ],
          [
            'c',
            'to procure / buy',
            'To obtain/buy is „anschaffen“ or „besorgen“.',
            'Kaufen/besorgen wäre „anschaffen“ oder „besorgen“.',
          ],
          [
            'd',
            'to sleep deeply',
            'Sleeping is „schlafen“ (note the „l“).',
            'Schlafen schreibt man mit „l“ („schlafen“).',
          ],
        ],
        correct: 'a',
        shortDe: '„den Zug / die Prüfung schaffen“ = to manage / catch / make it.',
        shortEn: '“schaffen” here = to manage / make it in time.',
        tipDe:
          'Regelmäßig („geschafft“) = bewältigen/erreichen („Ich habe die Prüfung geschafft!“). Unregelmäßig („geschaffen“) = etwas Neues erschaffen (create).',
        tipEn:
          'With „geschafft“: to manage, achieve, pass, or catch a train. Literary „geschaffen“: to create.',
        meanings: [
          ['to manage / accomplish / catch', 'bewältigen / erreichen', 'Schaffst du die Arbeit bis 17 Uhr?'],
          ['to create', 'erschaffen (Kunst/Raum)', 'Die neuen Parks schaffen mehr Lebensqualität.'],
        ],
      }),
      multiItem({
        num: 20,
        id: 'v1-20',
        term: 'das Schloss (Schlösser)',
        posDe: 'Nomen',
        sentenceDe:
          'Ich habe mein Fahrrad am Bahnhof angeschlossen, aber jetzt klemmt das Schloss und geht nicht mehr auf.',
        sentenceEn:
          'I locked my bike at the station, but now the lock is jammed and won’t open anymore.',
        options: [
          [
            'a',
            'castle / palace',
            '„das Schloss“ means palace/castle in tourism (e.g. Schloss Neuschwanstein), not on a jammed bike.',
            '„Schloss“ = Palace/Burg passt zu Sehenswürdigkeiten, nicht zu einem klemmenden Fahrrad.',
          ],
          [
            'b',
            'seat / saddle',
            'Bicycle seat is „der Sattel“.',
            'Der Sitz beim Fahrrad heißt „der Sattel“.',
          ],
          [
            'c',
            'wheel / tire',
            'Wheel/tire is „das Rad / der Reifen“.',
            '„Wheel/tire“ heißt „das Rad / der Reifen“.',
          ],
          [
            'd',
            'lock',
            'Correct: With a door or bicycle, „das Schloss“ means the lock.',
            'Richtig: An Tür oder Fahrrad bedeutet „das Schloss“ „Lock / Tür- oder Fahrradschloss“.',
          ],
        ],
        correct: 'd',
        shortDe: '„das Schloss“ am Fahrrad = lock (im Tourismus: palace/castle).',
        shortEn: '“das Schloss” here = lock (in architecture/tourism: castle/palace).',
        tipDe:
          'Genau dasselbe Wort für zwei Dinge: „das Fahrradschloss / Türschloss“ (lock) und „ein altes Schloss besichtigen“ (palace/castle).',
        tipEn:
          'Notice how „auf- oder abschließen“ (to lock/unlock) shares the same root as „Schloss“ (lock)!',
        meanings: [
          ['lock (door / bike)', 'Mechanismus zum Abschließen', 'Das Türschloss muss ausgetauscht werden.'],
          ['palace / castle', 'historisches Prachtgebäude', 'Am Wochenende besichtigen wir das Schloss Sanssouci.'],
        ],
      }),
    ],
  },

  {
    id: 'vocab-02',
    orderNumber: 2,
    cefrLevel: 'B1',
    titleDe: 'B1 Wortschatz 2 · Reisen, Termine & Mobilität',
    titleEn: 'B1 Vocabulary 2 · Travel, Scheduling & Mobility',
    themeDe: 'Bahn & Reisewortschatz, Zeitverben & Alltagskontexte',
    themeEn: 'Travel expressions, time verbs with prepositions & core double meanings',
    descriptionDe:
      'Umfasst wichtige B1-Reise- und Terminwörter (ausfallen, rechtzeitig, verpassen), Präpositionalverben wie sich freuen über/kümmern um sowie halten & ziehen.',
    descriptionEn:
      'Covers key B1 travel & schedule vocabulary (ausfallen, rechtzeitig, verpassen), verbs with prepositions, and multi-meaning words like halten, ziehen, and Zug.',
    recommendedMinutes: 15,
    passThreshold: 12,
    questions: [
      meaningItem({
        num: 1,
        id: 'v2-01',
        term: 'ausfallen',
        posDe: 'Verb',
        sentenceDe:
          'Wegen des starken Sturms sind heute Morgen leider mehrere S-Bahnen ausgefallen.',
        sentenceEn:
          'Due to the heavy storm, several suburban trains were unfortunately cancelled this morning.',
        options: [
          [
            'a',
            'to fall out of a window',
            'Here „ausfallen“ is figurative for a scheduled train/lesson not taking place.',
            'Im Kontext Fahrplan/Schule heißt „ausfallen“ nicht wörtlich „herausfallen“.',
          ],
          [
            'b',
            'to be cancelled / fail to happen',
            'Correct: Trains, meetings, classes, and electricity „fallen aus“ when cancelled or failing.',
            'Richtig: Bei Zügen, Kursen oder Strom bedeutet „ausfallen“ „nicht stattfinden / gestrichen sein“.',
          ],
          [
            'c',
            'to stand out positively',
            'To stand out is „auffallen“ (one letter difference: „auf“ vs „aus“!).',
            'Achtung Verwechslung: „auffallen“ bedeutet „stand out“, nicht „ausfallen“.',
          ],
          [
            'd',
            'to be delayed by 10 minutes',
            'Delayed is „sich verspäten“ or „Verspätung haben“; „ausfallen“ means completely cancelled.',
            'Verspätung hat nur Zeitverzug; „ausfallen“ heißt komplett gestrichen.',
          ],
        ],
        correct: 'b',
        shortDe: '„ausfallen“ = to be cancelled / fail (Zug, Unterricht, Strom).',
        shortEn: '“ausfallen” = to be cancelled / fail (trains, class, power).',
        tipDe:
          'Nicht verwechseln mit „auffallen“ (= to stand out/be noticeable) und „einfallen“ (= come to mind)!',
        tipEn:
          'High-yield prefix trap: „ausfallen“ (be cancelled), „auffallen“ (stand out), „einfallen“ (come to mind).',
      }),
      meaningItem({
        num: 2,
        id: 'v2-02',
        term: 'stattfinden',
        posDe: 'Verb',
        sentenceDe:
          'Die nächste Besprechung findet am Donnerstag im großen Konferenzraum statt.',
        sentenceEn:
          'The next meeting takes place on Thursday in the large conference room.',
        options: [
          [
            'a',
            'to take place / happen (scheduled)',
            'Correct: „stattfinden“ is used for planned events, exams, meetings, and festivals.',
            'Richtig: „stattfinden“ benutzt man für geplante Termine, Konzerte oder Prüfungen.',
          ],
          [
            'b',
            'to find a city on a map',
            'Finding a city is „eine Stadt finden“; „statt“ is not „Stadt“.',
            '„stattfinden“ hat nichts mit „Stadt“ (city) zu tun.',
          ],
          [
            'c',
            'to stand still / stop',
            'Standing still is „stehen bleiben“.',
            'Stehen bleiben ist „stehen bleiben / anhalten“.',
          ],
          [
            'd',
            'to look for a seat',
            'Looking for a seat is „einen Platz suchen“.',
            'Einen Platz suchen ist „einen Platz suchen“.',
          ],
        ],
        correct: 'a',
        shortDe: '„stattfinden“ = to take place (Veranstaltungen, Prüfungen).',
        shortEn: '“stattfinden” = to take place (events, meetings, exams).',
        tipDe:
          'Trennbares Verb! Vergleichen Sie: „stattfinden“ (take place) ↔ „ausfallen“ (be cancelled).',
        tipEn:
          'Separable verb („findet ... statt“). Direct opposite in telc schedules: „findet statt“ vs. „fällt aus“.',
      }),
      meaningItem({
        num: 3,
        id: 'v2-03',
        term: 'umsteigen',
        posDe: 'Verb',
        sentenceDe:
          'Für diese Fahrt nach München müssen Sie in Frankfurt einmal umsteigen.',
        sentenceEn:
          'For this trip to Munich, you have to transfer / change trains once in Frankfurt.',
        options: [
          [
            'a',
            'to get off at the final stop',
            'Getting off is „aussteigen“ (you leave transport without boarding another).',
            'Nur herausgehen heißt „aussteigen“; beim „Umsteigen“ steigt man danach in ein anderes Fahrzeug.',
          ],
          [
            'b',
            'to get onto a train initially',
            'Boarding initially is „einsteigen“.',
            'Das erste Hineingehen heißt „einsteigen“.',
          ],
          [
            'c',
            'to transfer / change trains or buses',
            'Correct: „umsteigen“ = get out of one train/bus/plane and into another.',
            'Richtig: „umsteigen“ = ein Verkehrsmittel verlassen und in ein anderes steigen.',
          ],
          [
            'd',
            'to overtake another vehicle',
            'Overtaking is „überholen“.',
            'Vorbeifahren ist „überholen“.',
          ],
        ],
        correct: 'c',
        shortDe: '„umsteigen“ = to change / transfer (train, bus, plane).',
        shortEn: '“umsteigen” = to transfer / change transport.',
        tipDe:
          'Die drei Verkehrsverben: „einsteigen“ (get on), „umsteigen“ (transfer), „aussteigen“ (get off).',
        tipEn:
          'Core B1 travel trio: „einsteigen“ (board), „umsteigen“ (transfer), „aussteigen“ (get off).',
      }),
      meaningItem({
        num: 4,
        id: 'v2-04',
        term: 'rechtzeitig',
        posDe: 'Adverb / Adjektiv',
        sentenceDe:
          'Wir sollten dreißig Minuten früher losfahren, damit wir rechtzeitig am Flughafen sind.',
        sentenceEn:
          'We should leave thirty minutes earlier so that we arrive at the airport in good time.',
        options: [
          [
            'a',
            'at the right side',
            'Right side is „rechts“, not „rechtzeitig“.',
            '„Auf der rechten Seite“ wäre „rechts“, hat nichts mit Zeit zu tun.',
          ],
          [
            'b',
            'in good time / before it’s too late',
            'Correct: „rechtzeitig“ means arriving early enough so nothing is missed.',
            'Richtig: „rechtzeitig“ bedeutet „früh genug / bevor es zu spät ist“.',
          ],
          [
            'c',
            'at the same time / simultaneously',
            'Simultaneously is „gleichzeitig“ (another classic „-zeitig“ confusion!).',
            '„Zur gleichen Zeit“ heißt „gleichzeitig“, nicht „rechtzeitig“.',
          ],
          [
            'd',
            'temporarily / for a short time',
            'Temporarily corresponds to „vorübergehend / zeitweise“.',
            '„Vorübergehend“ heißt „zeitweise / vorübergehend“.',
          ],
        ],
        correct: 'b',
        shortDe: '„rechtzeitig“ = in time / early enough (vs. gleichzeitig = simultaneously).',
        shortEn: '“rechtzeitig” = in time / before it’s too late.',
        tipDe:
          'Unterscheide „rechtzeitig“ (early enough before deadline) und „gleichzeitig“ (at the exact same time).',
        tipEn:
          'Compare „rechtzeitig“ (in time before it’s too late), „pünktlich“ (right on time), and „gleichzeitig“ (simultaneously).',
      }),
      meaningItem({
        num: 5,
        id: 'v2-05',
        term: 'verpassen',
        posDe: 'Verb',
        sentenceDe:
          'Weil der Wecker nicht geklingelt hat, habe ich heute meinen ersten Zug verpasst.',
        sentenceEn:
          'Because the alarm didn’t ring, I missed my first train today.',
        options: [
          [
            'a',
            'to fit well (clothes)',
            'Fitting is „passen“ (with „ver-“ it turns into missing something time-bound).',
            'Ohne „ver-“ bedeutet „passen“ „gut sitzen / stimmen“.',
          ],
          [
            'b',
            'to forgive someone',
            'Forgiving is „verzeihen“ or „vergeben“.',
            'Vergeben heißt „verzeihen“.',
          ],
          [
            'c',
            'to adapt / adjust to',
            'To adapt is „sich anpassen“.',
            'Sich anpassen ist „sich anpassen“.',
          ],
          [
            'd',
            'to miss (a train, chance, event)',
            'Correct: „verpassen“ is used for buses, trains, flights, or opportunities (unlike „vermissen“ for people!).',
            'Richtig: „verpassen“ nutzt man für Züge, Chancen oder Termine (bei Menschen nutzt man „vermissen“!).',
          ],
        ],
        correct: 'd',
        shortDe: '„verpassen“ = to miss a train/chance (Personen -> vermissen).',
        shortEn: '“verpassen” = to miss transport/an opportunity (people = „vermissen“).',
        tipDe:
          'Englisch „miss“ = zwei deutsche Verben! „den Zug verpassen“ (miss the train) vs. „seine Familie vermissen“ (miss one’s family).',
        tipEn:
          'English “miss” splits in German: „verpassen“ = fail to catch (train, deadline, chance); „vermissen“ = feel sad lacking someone/something.',
        contrast: [
          ['to miss (transport/chance)', 'verpassen', 'Sie hat den Anschlusszug verpasst.'],
          ['to miss (someone/home)', 'vermissen', 'Ich vermisse meine Freunde sehr.'],
        ],
      }),
      meaningItem({
        num: 6,
        id: 'v2-06',
        term: 'die Unterkunft (Unterkünfte)',
        posDe: 'Nomen',
        sentenceDe:
          'In der Hochsaison ist es schwer, kurzfristig eine günstige Unterkunft in der Altstadt zu finden.',
        sentenceEn:
          'In peak season it is hard to find affordable accommodation in the old town at short notice.',
        options: [
          [
            'a',
            'accommodation / place to stay',
            'Correct: „die Unterkunft“ is the general word for hotel, hostel, or holiday apartment.',
            'Richtig: „Unterkunft“ ist der Oberbegriff für Hotel, Pension oder Übernachtungsplatz.',
          ],
          [
            'b',
            'underground station',
            'Subway station is „die U-Bahn-Station“.',
            'Eine U-Bahn-Station ist keine „Unterkunft“.',
          ],
          [
            'c',
            'signature on a contract',
            'Signature is „die Unterschrift“ (often confused because both start with „Unter-“!).',
            'Achtung Ähnlichkeit: Signature heißt „die Unterschrift“, nicht „Unterkunft“.',
          ],
          [
            'd',
            'entertainment / conversation',
            'Conversation/entertainment is „die Unterhaltung“.',
            'Conversation/entertainment ist „die Unterhaltung“.',
          ],
        ],
        correct: 'a',
        shortDe: '„die Unterkunft“ = accommodation / lodging.',
        shortEn: '“die Unterkunft” = accommodation / place to stay.',
        tipDe:
          'Drei häufig verwechselte „Unter-“-Nomen: „Unterkunft“ (lodging), „Unterschrift“ (signature), „Unterhaltung“ (conversation/entertainment).',
        tipEn:
          'Keep these similar „Unter-“ nouns apart: „Unterkunft“ (lodging), „Unterschrift“ (signature), „Unterstützung“ (support).',
      }),
      meaningItem({
        num: 7,
        id: 'v2-07',
        term: 'der Aufenthalt (-e)',
        posDe: 'Nomen',
        sentenceDe:
          'Wir wünschen Ihnen einen angenehmen Aufenthalt in unserem Hotel!',
        sentenceEn: 'We wish you a pleasant stay at our hotel!',
        options: [
          [
            'a',
            'exit / departure gate',
            'Exit/departure is „der Ausgang“ or „die Abfahrt / der Abflug“.',
            'Ausgang oder Abfahrt heißt nicht „Aufenthalt“.',
          ],
          [
            'b',
            'elevation / altitude',
            'Altitude corresponds to „die Höhe“.',
            'Höhe heißt „die Höhe“.',
          ],
          [
            'c',
            'stay / sojourn (or layover)',
            'Correct: „der Aufenthalt“ means the period of staying at a place (hotel, country, or station stop).',
            'Richtig: „der Aufenthalt“ bezeichnet die Zeit, in der man an einem Ort bleibt (z. B. Hotelaufenthalt, Aufenthaltserlaubnis).',
          ],
          [
            'd',
            'elevator / lift',
            'Elevator is „der Aufzug“.',
            'Verwechslung: Elevator heißt „der Aufzug“.',
          ],
        ],
        correct: 'c',
        shortDe: '„der Aufenthalt“ = stay / residence period / train stopover.',
        shortEn: '“der Aufenthalt” = stay (at a hotel, city, or station).',
        tipDe:
          'Wichtig auch in Zusammensetzungen: „der Auslandsaufenthalt“ (stay abroad), „die Aufenthaltserlaubnis“ (residence permit).',
        tipEn:
          'Also essential in „Aufenthaltserlaubnis“ (residence permit) and „Kurzaufenthalt“ (short stay).',
      }),
      meaningItem({
        num: 8,
        id: 'v2-08',
        term: 'kostenlos',
        posDe: 'Adjektiv',
        sentenceDe:
          'Für Kinder unter sechs Jahren ist der Eintritt ins Museum komplett kostenlos.',
        sentenceEn:
          'For children under six years old, admission to the museum is completely free of charge.',
        options: [
          [
            'a',
            'priceless / very valuable',
            '„wertvoll / unbezahlbar“ means valuable/priceless, whereas „-los“ means "without".',
            '„-los“ bedeutet „ohne“ – also ohne Kosten = gratis, nicht „besonders teuer“!',
          ],
          [
            'b',
            'costly / expensive',
            'Expensive is „teuer“ or „kostspielig“.',
            'Teuer wäre „kostspielig“, genau das Gegenteil von „kostenlos“.',
          ],
          [
            'c',
            'without taste / bland',
            'Tasteless is „geschmacklos“.',
            'Ohne Geschmack wäre „geschmacklos“.',
          ],
          [
            'd',
            'free of charge / complimentary',
            'Correct: „kosten-los“ literally means "without cost" (= gratis / umsonst).',
            'Richtig: „kostenlos“ = ohne Kosten / gratis / gebührenfrei.',
          ],
        ],
        correct: 'd',
        shortDe: '„kostenlos“ = free of charge / gratis („ohne Kosten“).',
        shortEn: '“kostenlos” = free of charge / complimentary.',
        tipDe:
          'Die Endung „-los“ bedeutet „ohne“: kostenlos (free), arbeitslos (unemployed), fehlerlos (flawless), endlos (endless).',
        tipEn:
          'Suffix „-los“ means “without”: „kostenlos“ = without cost (unlike English “costless” which isn’t used often).',
      }),
      verbPrepItem({
        num: 9,
        id: 'v2-09',
        term: 'sich freuen (Gegenwart / Geschenk)',
        sentenceDe:
          'Meine Großeltern haben sich sehr ___ unsere Postkarte aus Wien gefreut.',
        sentenceEn:
          'My grandparents were very happy about our postcard from Vienna.',
        options: [
          [
            'a',
            'über',
            'Correct: Something that already happened or is happening now takes „sich freuen über + Akkusativ“.',
            'Richtig: Bei Freude über etwas Gegenwärtiges/Vergangenes („Postkarte erhalten“) steht „über + Akk.“.',
          ],
          [
            'b',
            'auf',
            '„auf“ expresses anticipation of a future event, whereas the postcard already arrived.',
            '„auf“ wäre Vorfreude auf die Zukunft – hier ist die Postkarte schon angekommen.',
          ],
          [
            'c',
            'von',
            '„sich freuen“ does not take „von“.',
            '„von“ passt nicht zu „sich freuen“.',
          ],
          [
            'd',
            'an',
            '„an“ is incorrect with „sich freuen“.',
            '„an“ wird hier nicht verwendet.',
          ],
        ],
        correct: 'a',
        shortDe: 'sich freuen über + Akk. = happy about something present/past.',
        shortEn: 'sich freuen über + Acc. = happy about (present/past).',
        ruleDe:
          'Die Postkarte ist schon da (Vergangenheit/Gegenwart) -> „sich freuen über + Akk.“ („über die Postkarte“).',
        ruleEn:
          'The postcard already happened -> present/past joy takes „über + Accusative“.',
      }),
      verbPrepItem({
        num: 10,
        id: 'v2-10',
        term: 'sich kümmern',
        sentenceDe:
          'Während wir im Urlaub sind, kümmert sich unsere Nachbarin ___ die Blumen.',
        sentenceEn:
          'While we are on vacation, our neighbor takes care of the plants.',
        options: [
          [
            'a',
            'für',
            '„für“ matches „sorgen“, whereas „sich kümmern“ always uses „um“.',
            '„sorgen“ nimmt „für“, aber „sich kümmern“ verlangt „um“.',
          ],
          [
            'b',
            'über',
            '„über“ is incorrect with „sich kümmern“.',
            '„über“ ist falsch bei „sich kümmern“.',
          ],
          [
            'c',
            'um',
            'Correct: „sich kümmern um + Akkusativ“ (= to take care of).',
            'Richtig: „sich kümmern um + Akkusativ“ (um die Blumen).',
          ],
          [
            'd',
            'auf',
            '„auf“ is wrong after „sich kümmern“.',
            '„auf“ passt nicht zu „sich kümmern“.',
          ],
        ],
        correct: 'c',
        shortDe: 'sich kümmern um + Akkusativ (= to look after / take care of).',
        shortEn: 'sich kümmern um + Accusative (= to take care of).',
        ruleDe:
          'Immer reflexiv mit Akkusativ: „sich kümmern um“ (die Kinder, die Blumen, das Problem).',
        ruleEn:
          'Always reflexive with „um + Accusative“ („die Blumen“ / „den Hund“).',
      }),
      verbPrepItem({
        num: 11,
        id: 'v2-11',
        term: 'bitten',
        sentenceDe:
          'Da ich heute früher gehen muss, möchte ich Sie ___ Ihr Verständnis bitten.',
        sentenceEn:
          'Since I have to leave earlier today, I would like to ask for your understanding.',
        options: [
          [
            'a',
            'für',
            'English interference ("ask for"): „bitten“ takes „um“, whereas „danken“ takes „für“.',
            'Achtung: „bitten“ nimmt „um“, nicht „für“ (anders als „danken für“).',
          ],
          [
            'b',
            'um',
            'Correct: „jemanden bitten um + Akkusativ“ (ask someone for something).',
            'Richtig: „jemanden um etwas bitten“ (+ Akkusativ: um Verständnis / um Hilfe).',
          ],
          [
            'c',
            'nach',
            '„nach“ is used with „fragen nach“ (asking for directions/info), not „bitten“.',
            '„nach“ steht bei „fragen nach“ (z. B. nach dem Weg), nicht bei „bitten“.',
          ],
          [
            'd',
            'von',
            '„bitten von“ is ungrammatical.',
            '„von“ passt nicht zu „bitten“.',
          ],
        ],
        correct: 'b',
        shortDe: 'jemanden bitten um + Akkusativ (= to ask someone for something).',
        shortEn: 'bitten um + Accusative (= to ask/request something).',
        ruleDe:
          'Wichtige E-Mail-Formel: „Ich bitte Sie um Verständnis / um eine Antwort“ („um + Akk.“).',
        ruleEn:
          'Essential B1 email phrase: „bitten um + Accusative“ („um Entschuldigung“, „um eine Antwort“).',
      }),
      verbPrepItem({
        num: 12,
        id: 'v2-12',
        term: 'danken',
        sentenceDe:
          'Vielen Dank! Ich danke Ihnen herzlich ___ Ihre schnelle Hilfe!',
        sentenceEn: 'Thank you very much! I thank you warmly for your quick help!',
        options: [
          [
            'a',
            'um',
            '„um“ is used with „bitten“, whereas „danken“ takes „für“.',
            '„um“ gehört zu „bitten“; „danken“ verlangt „für“.',
          ],
          [
            'b',
            'über',
            '„danken über“ is incorrect.',
            '„über“ passt nicht zu „danken“.',
          ],
          [
            'c',
            'für',
            'Correct: „jemandem (Dat.) danken für + Akkusativ“ (für Ihre schnelle Hilfe).',
            'Richtig: „jemandem (Ihnen) danken für + Akkusativ“.',
          ],
          [
            'd',
            'mit',
            '„mit“ does not express what you are thankful for.',
            '„mit“ drückt nicht den Grund des Dankes aus.',
          ],
        ],
        correct: 'c',
        shortDe: 'jemandem danken für + Akkusativ (= to thank someone for).',
        shortEn: 'danken für + Accusative (= to thank for).',
        ruleDe:
          'Person im Dativ + Sache mit „für“ im Akkusativ: „Ich danke dir (Dat.) für das Geschenk (Akk.)“.',
        ruleEn:
          'Person takes Dative („Ihnen“), reason takes „für + Accusative“ („für Ihre Hilfe“).',
      }),
      verbPrepItem({
        num: 13,
        id: 'v2-13',
        term: 'fragen',
        sentenceDe:
          'Entschuldigung, ein Tourist hat mich gerade ___ dem Weg zum Dom gefragt.',
        sentenceEn:
          'Excuse me, a tourist just asked me for the way to the cathedral.',
        options: [
          [
            'a',
            'um',
            'We „bitten um Hilfe“, whereas inquiring about info/directions uses „fragen nach“.',
            'Man sagt „bitten um“, aber „fragen nach“ Informationen oder dem Weg.',
          ],
          [
            'b',
            'über',
            '„fragen über“ is not standard for asking about directions or a specific topic.',
            '„über“ wird bei „fragen“ normalerweise nicht verwendet.',
          ],
          [
            'c',
            'für',
            'Never copy English "ask for" with „für“!',
            'Englisch „ask for“ nicht mit „für“ übersetzen!',
          ],
          [
            'd',
            'nach',
            'Correct: „jemanden (Akk.) fragen nach + Dativ“ (dem Weg).',
            'Richtig: „jemanden fragen nach + Dativ“ (Wornach? – nach dem Weg).',
          ],
        ],
        correct: 'd',
        shortDe: 'fragen nach + Dativ (= to ask about / for directions).',
        shortEn: 'fragen nach + Dative (= to ask about / for).',
        ruleDe:
          'Merke: „nach dem Weg / nach dem Preis / nach der Uhrzeit fragen“ -> immer „nach + Dativ“.',
        ruleEn:
          'Always „fragen nach + Dative“ when asking for information, prices, times, or directions.',
      }),
      verbPrepItem({
        num: 14,
        id: 'v2-14',
        term: 'sich erinnern',
        sentenceDe:
          'Kannst du dich noch ___ unseren ersten gemeinsamen Deutschkurs erinnern?',
        sentenceEn:
          'Can you still remember our first German course together?',
        options: [
          [
            'a',
            'an',
            'Correct: „sich erinnern an + Akkusativ“ (recall a memory).',
            'Richtig: „sich erinnern an + Akkusativ“ (Woran? – an den Kurs).',
          ],
          [
            'b',
            'über',
            '„über“ does not pair with „sich erinnern“.',
            '„über“ passt nicht zu „sich erinnern“.',
          ],
          [
            'c',
            'auf',
            '„auf“ is incorrect here.',
            '„auf“ ist bei „sich erinnern“ falsch.',
          ],
          [
            'd',
            'für',
            '„für“ does not work with „sich erinnern“.',
            '„für“ passt hier nicht.',
          ],
        ],
        correct: 'a',
        shortDe: 'sich erinnern an + Akkusativ (= to remember).',
        shortEn: 'sich erinnern an + Accusative (= to remember).',
        ruleDe:
          'Im Englischen braucht „remember“ keine Präposition, im Deutschen aber immer „sich erinnern an + Akk.“ („unseren Kurs“)!',
        ruleEn:
          'Unlike English “remember” (no preposition), German always requires „sich erinnern an + Accusative“.',
      }),
      multiItem({
        num: 15,
        id: 'v2-15',
        term: 'halten',
        posDe: 'Verb',
        sentenceDe:
          'Entschuldigung, wissen Sie, ob dieser Bus auch direkt vor dem Rathaus hält?',
        sentenceEn:
          'Excuse me, do you know whether this bus also stops right in front of the city hall?',
        options: [
          [
            'a',
            'to hold in one’s hand',
            'Physical holding („die Tasche halten“) doesn’t apply to a bus at a stop.',
            'Etwas in der Hand halten passt hier nicht zum Bus.',
          ],
          [
            'b',
            'to give a speech / presentation',
            '„eine Rede / ein Referat halten“ means giving a talk.',
            '„einen Vortrag halten“ passt nur zu Reden/Präsentationen.',
          ],
          [
            'c',
            'to stop (bus / train / car)',
            'Correct: For public transport or drivers, „halten“ means to stop (cf. „die Haltestelle“).',
            'Richtig: Bei Bus, Bahn oder Auto heißt „halten“ „anhalten / stoppen“ (wie in „Haltestelle“).',
          ],
          [
            'd',
            'to keep a promise',
            '„ein Versprechen halten“ means keeping a promise.',
            '„sein Wort halten“ bezieht sich auf Versprechen.',
          ],
        ],
        correct: 'c',
        shortDe: '„Der Bus hält“ = the bus stops.',
        shortEn: '“halten” here = to stop (vehicles / public transport).',
        tipDe:
          '„halten“ ist ein echtes Chamäleon: Bus hält (stop), Buch halten (hold), Rede halten (give a speech), Versprechen halten (keep), von jdm. viel halten (think highly of).',
        tipEn:
          'Connect “der Bus hält” with „die Haltestelle“ (bus stop)! Other B1 senses: hold, give a talk, keep a promise.',
        meanings: [
          ['to stop (transport)', 'anhalten', 'Der ICE hält heute nicht in Wolfsburg.'],
          ['to hold', 'festhalten', 'Kannst du bitte kurz meinen Regenschirm halten?'],
          ['to give (a speech / lecture)', 'vortragen', 'Die Chefin hält um 14 Uhr eine kurze Rede.'],
          ['to think / have an opinion (von)', 'halten von + Dat.', 'Was hältst du von meinem Vorschlag?'],
        ],
      }),
      multiItem({
        num: 16,
        id: 'v2-16',
        term: 'ziehen',
        posDe: 'Verb',
        sentenceDe:
          'Nach seinem Studium möchte Lukas nach Hamburg ziehen, weil er dort eine Stelle gefunden hat.',
        sentenceEn:
          'After his studies, Lukas wants to move to Hamburg because he found a job there.',
        options: [
          [
            'a',
            'to pull a door or rope',
            'Pulling („Tür ziehen“) is the literal sense seen on signs („Drücken / Ziehen“).',
            '„Drücken / Ziehen“ an Türen ist wörtlich (to pull), hier wechselt Lukas seinen Wohnort.',
          ],
          [
            'b',
            'to move house / relocate to a city',
            'Correct: „nach + Stadt / in eine Wohnung ziehen“ means to relocate.',
            'Richtig: Mit Ortsziel („nach Hamburg / aufs Land ziehen“) heißt es „den Wohnort wechseln“.',
          ],
          [
            'c',
            'to let tea steep / brew',
            '„Der Tee muss 5 Minuten ziehen“ is used for brewing tea.',
            '„Tee ziehen lassen“ passt nur zu Getränken.',
          ],
          [
            'd',
            'to feel a cold draft',
            'Impersonal „Es zieht!“ means there is a draft of air.',
            'Für Luftzug sagt man unpersönlich „Es zieht!“.',
          ],
        ],
        correct: 'b',
        shortDe: '„nach Hamburg ziehen“ = to move / relocate to Hamburg.',
        shortEn: '“ziehen” here = to move / relocate (with Perfekt „ist gezogen“).',
        tipDe:
          'Achtung Perfekt! „umziehen / nach X ziehen“ (wohnen) bildet das Perfekt mit „sein“: „Er ist nach Hamburg gezogen.“',
        tipEn:
          'Notice the Perfekt auxiliary! Relocating takes „sein“ („Er ist gezogen“), whereas pulling takes „haben“ („Er hat gezogen“).',
        meanings: [
          ['to move / relocate', 'Wohnort wechseln', 'Wir ziehen nächsten Monat in eine größere Wohnung.'],
          ['to pull', 'an etwas ziehen', 'An dieser Tür bitte ziehen, nicht drücken!'],
          ['to steep / brew', 'Aroma abgeben', 'Lass den Kräutertee drei Minuten ziehen.'],
          ['to be drafty', 'Luftzug haben', 'Mach das Fenster zu, es zieht hier sehr.'],
        ],
      }),
      multiItem({
        num: 17,
        id: 'v2-17',
        term: 'die Karte (-n)',
        posDe: 'Nomen',
        sentenceDe:
          'Herr Ober, könnten Sie uns bitte noch einmal die Karte bringen? Wir möchten noch einen Nachtisch bestellen.',
        sentenceEn:
          'Waiter, could you please bring us the menu again? We would like to order a dessert.',
        options: [
          [
            'a',
            'restaurant menu',
            'Correct: Short for „die Speisekarte“ in a restaurant context.',
            'Richtig: Im Restaurant meint „die Karte“ kurz „die Speisekarte“.',
          ],
          [
            'b',
            'train ticket',
            '„die Fahrkarte“ means ticket on buses/trains, not with a waiter and dessert.',
            'Im Verkehr ist „Karte“ = Fahrkarte, nicht beim Bestellen von Nachtisch.',
          ],
          [
            'c',
            'city map',
            '„die Landkarte / Stadtkarte“ means map when navigating.',
            'Bei Orientierung heißt „Karte“ Land- oder Stadtkarte.',
          ],
          [
            'd',
            'credit or bank card',
            '„mit Karte zahlen“ uses credit/EC card, though ordering dessert comes before paying.',
            'Beim Bezahlen ist „Karte“ = Bankkarte; hier möchte der Gast erst noch etwas bestellen.',
          ],
        ],
        correct: 'a',
        shortDe: '„die Karte“ beim Bestellen im Restaurant = menu (Speisekarte).',
        shortEn: '“die Karte” when ordering at a restaurant = menu.',
        tipDe:
          '„Karte“ ersetzt im Alltag oft Komposita: Speisekarte (menu), Fahrkarte (ticket), Landkarte (map), Kreditkarte (card).',
        tipEn:
          'In everyday speech, „Karte“ is shorthand for Speisekarte, Fahrkarte, Postkarte, or Bankkarte depending on context.',
        meanings: [
          ['menu (short for Speisekarte)', 'Speisekarte', 'Haben Sie auch eine englische Karte?'],
          ['ticket (short for Fahrkarte / Eintrittskarte)', 'Ticket', 'Die Karten fürs Theater sind ausverkauft.'],
          ['map (short for Landkarte)', 'Stadtplan / Landkarte', 'Auf der Karte sieht die Strecke kurz aus.'],
          ['bank / credit card', 'EC- / Kreditkarte', 'Kann man hier mit Karte bezahlen?'],
        ],
      }),
      multiItem({
        num: 18,
        id: 'v2-18',
        term: 'laufen',
        posDe: 'Verb',
        sentenceDe:
          'Keine Sorge, das neue Computerprogramm läuft jetzt schnell und völlig ohne Fehler.',
        sentenceEn:
          'Don’t worry, the new computer program is now running fast and completely without errors.',
        options: [
          [
            'a',
            'to jog / run physically',
            'Software cannot physically jog on legs.',
            'Software läuft nicht physisch zu Fuß.',
          ],
          [
            'b',
            'to walk on foot',
            'In southern Germany „laufen“ means walking, not here with a computer program.',
            '„Zu Fuß gehen“ passt nur zu Menschen, nicht zu einem Programm.',
          ],
          [
            'c',
            'to function / run smoothly',
            'Correct: For machines, software, or projects, „laufen“ means to operate or run properly.',
            'Richtig: Bei Geräten, Systemen oder Geschäften bedeutet „laufen“ „funktionieren / ablaufen“.',
          ],
          [
            'd',
            'to leak (a tap)',
            '„Der Wasserhahn läuft“ means water is running, not a software bug fix.',
            '„Wasser läuft“ passt zu Wasserhahn, nicht zu Software.',
          ],
        ],
        correct: 'c',
        shortDe: '„Das Programm läuft“ = the program works / runs smoothly.',
        shortEn: '“laufen” here = to function / run smoothly.',
        tipDe:
          'Weitere wichtige Bedeutungen: „Wie läuft’s?“ (How are things going?), „Welcher Film läuft im Kino?“ (What movie is playing?).',
        tipEn:
          'B1 polysemy: „Der Motor läuft“ (runs/works), „Welcher Film läuft heute?“ (is showing), „Wie läuft dein Kurs?“ (is going).',
        meanings: [
          ['to function / operate', 'funktionieren', 'Die Heizung läuft wieder normal.'],
          ['to be showing (TV / cinema)', 'im Programm sein', 'Heute Abend läuft ein spannender Krimi.'],
          ['to run / walk', 'zu Fuß gehen / joggen', 'Morgens laufe ich oft durch den Park.'],
        ],
      }),
      multiItem({
        num: 19,
        id: 'v2-19',
        term: 'passen',
        posDe: 'Verb',
        sentenceDe:
          'Können wir das Treffen auf Dienstag verlegen, oder passt es Ihnen am Montag besser?',
        sentenceEn:
          'Can we move the meeting to Tuesday, or does Monday suit you better?',
        options: [
          [
            'a',
            'to be convenient / suit (schedule)',
            'Correct: „etwas passt jemandem (Dat.)“ means a time or arrangement works well for someone.',
            'Richtig: Bei Terminen heißt „es passt mir“ „der Zeitpunkt ist für mich günstig / passend“.',
          ],
          [
            'b',
            'to be the right clothing size',
            '„Die Jacke passt mir“ relates to size/clothes, not a calendar day.',
            'Kleidungsgröße („die Schuhe passen“) passt hier nicht zum Wochentag.',
          ],
          [
            'c',
            'to pass a ball or exam',
            'Passing an exam is „bestehen“ (false friend with English "pass"!).',
            'Falscher Freund: Eine Prüfung bestehen heißt „bestehen“, nicht „passen“!',
          ],
          [
            'd',
            'to match in color',
            'Color matching uses „passen zu“ (e.g. „Die Krawatte passt zum Hemd“).',
            'Farblich harmonieren wäre „passen zu + Dativ“.',
          ],
        ],
        correct: 'a',
        shortDe: '„Passt es Ihnen am Montag?“ = Does Monday suit you?',
        shortEn: '“passen” here = to suit / be convenient (for a schedule).',
        tipDe:
          'Unverzichtbar im B1-Teil „Gemeinsam etwas planen“ (Sprechen Teil 3): „Passt es dir um 16 Uhr?“ – „Ja, das passt mir gut!“',
        tipEn:
          'Must-know for telc Speaking Part 3 & emails: „Am Montag passt es mir gut.“ Never use „passen“ for passing an exam („bestehen“)!',
        meanings: [
          ['to be convenient (time)', 'zeitlich günstig sein', 'Am Mittwoch um 15 Uhr passt es mir prima.'],
          ['to fit (size)', 'die richtige Größe haben', 'Leider passt mir diese Hose nicht.'],
          ['to match / go well with', 'passen zu + Dat.', 'Zu diesem Kleid passen weiße Schuhe.'],
        ],
      }),
      multiItem({
        num: 20,
        id: 'v2-20',
        term: 'der Zug (Züge)',
        posDe: 'Nomen',
        sentenceDe:
          'Bitte machen Sie das Fenster im Abteil wieder zu – dieser kalte Zug tut meinem Nacken gar nicht gut.',
        sentenceEn:
          'Please close the window in the compartment again — this cold draft is really not good for my neck.',
        options: [
          [
            'a',
            'railway train',
            'Although the setting is a train compartment („Abteil“), „dieser kalte Zug“ from an open window means a cold air draft.',
            'Obwohl wir im Zugabteil sind, geht es beim offenen Fenster und Nacken um Luftzug („draft“)!',
          ],
          [
            'b',
            'move in a board game',
            'A chess move („Schachzug“) doesn’t cause neck pain from a window.',
            'Ein Spielzug (Schach) verursacht keine Nackenschmerzen am offenen Fenster.',
          ],
          [
            'c',
            'sip / gulp of a drink',
            '„In einem Zug austrinken“ refers to drinking, not cold air.',
            '„In einem Zug trinken“ passt nicht zum offenen Fenster.',
          ],
          [
            'd',
            'draft / current of cold air',
            'Correct: „der Zug“ (short for „Durchzug / Luftzug“) is a cold draft blowing through an open window.',
            'Richtig: Wenn Luft durch ein offenes Fenster weht, spricht man von „(Durch-)Zug“ (draft).',
          ],
        ],
        correct: 'd',
        shortDe: '„kalter Zug“ am offenen Fenster = cold draft (Durchzug).',
        shortEn: '“der Zug” here = draft / current of cold air (from open window).',
        tipDe:
          'Klassische Stolperfalle im Leseverstehen: „der Zug“ heißt meist „train“, aber bei Fenstern/Erkältung immer „cold draft“ („Es gibt Zugluft“)!',
        tipEn:
          'Context clue: „Abteil“ is inside a train, yet „Fenster zu“ + „Nacken“ proves „Zug“ means a draft of air here!',
        meanings: [
          ['draft of air', 'Luftzug / Durchzug', 'Im kalten Zug erkältet man sich leicht.'],
          ['train', 'Eisenbahn', 'Mein Zug nach Köln hat zehn Minuten Verspätung.'],
          ['move (chess / game) / trait', 'Spielzug / Charakterzug', 'Hilfsbereitschaft ist ein schöner Charakterzug.'],
        ],
      }),
    ],
  },

  {
    id: 'vocab-03',
    orderNumber: 3,
    cefrLevel: 'B1',
    titleDe: 'B1 Wortschatz 3 · Beruf, Büro & Reklamation',
    titleEn: 'B1 Vocabulary 3 · Work, Contracts & Complaints',
    themeDe: 'Arbeitsleben, Beschwerden & typische Büro-Verben',
    themeEn: 'Workplace nouns, customer complaint verbs & multiple meanings',
    descriptionDe:
      'Schwerpunkt Beruf & Verwaltung: kündigen, beantragen, zuverlässig, beschweren bei vs. über sowie übernehmen, aufnehmen und aufgeben.',
    descriptionEn:
      'Focuses on workplace and official-admin vocabulary (kündigen, beantragen, Vereinbarung), complaint prepositions, and verbs like übernehmen & aufnehmen.',
    recommendedMinutes: 15,
    passThreshold: 12,
    questions: [
      meaningItem({
        num: 1,
        id: 'v3-01',
        term: 'kündigen',
        posDe: 'Verb',
        sentenceDe:
          'Weil die Miete zu stark gestiegen ist, wollen wir unseren alten Internetvertrag kündigen.',
        sentenceEn:
          'Because the price increased too much, we want to cancel / terminate our old internet contract.',
        options: [
          [
            'a',
            'to announce publicly',
            'To announce is „ankündigen“ (don’t drop the „an-“ prefix!).',
            'Achtung Präfix: „to announce“ heißt „ankündigen“, „kündigen“ bedeutet beenden!',
          ],
          [
            'b',
            'to cancel / terminate (contract or job)',
            'Correct: „kündigen“ means legally ending a contract, subscription, flat, or job.',
            'Richtig: „kündigen“ = einen Vertrag, eine Wohnung oder eine Arbeitsstelle offiziell beenden.',
          ],
          [
            'c',
            'to sign / conclude a contract',
            'Signing/concluding is „abschließen / unterschreiben“ (the opposite).',
            'Das Gegenteil (einen Vertrag machen) heißt „abschließen / unterschreiben“.',
          ],
          [
            'd',
            'to inform / notify briefly',
            'Informing is „benachrichtigen / informieren“.',
            'Informieren heißt „benachrichtigen“.',
          ],
        ],
        correct: 'b',
        shortDe: '„kündigen“ = to cancel / terminate / quit (Vertrag oder Job).',
        shortEn: '“kündigen” = to cancel / terminate / resign.',
        tipDe:
          'Wichtig: „einen Vertrag kündigen“ (cancel), „dem Mitarbeiter kündigen“ (fire/lay off), aber „etwas ankündigen“ (announce)!',
        tipEn:
          'Compare „kündigen“ (cancel/resign/terminate) with „ankündigen“ (to announce something ahead of time).',
        contrast: [
          ['to cancel / quit', 'kündigen', 'Ich habe meinen Handyvertrag rechtzeitig gekündigt.'],
          ['to announce', 'ankündigen', 'Die Firma hat neue Öffnungszeiten angekündigt.'],
        ],
      }),
      meaningItem({
        num: 2,
        id: 'v3-02',
        term: 'beantragen',
        posDe: 'Verb',
        sentenceDe:
          'Wenn Sie einen neuen Reisepass brauchen, müssen Sie ihn persönlich im Bürgeramt beantragen.',
        sentenceEn:
          'If you need a new passport, you must formally apply for it in person at the citizens’ office.',
        options: [
          [
            'a',
            'to answer formally',
            'To answer is „beantworten“.',
            'Verwechslungsgefahr mit „beantworten“ (= to answer)!',
          ],
          [
            'b',
            'to pay in cash',
            'To pay is „bezahlen“.',
            'Bezahlen heißt „bezahlen“.',
          ],
          [
            'c',
            'to apply formally for (a permit/document/funding)',
            'Correct: From „der Antrag“ — used for official forms, visas, passports, or vacation leave.',
            'Richtig: Von „der Antrag“ – offiziell einen Antrag stellen (Urlaub, Visum, Reisepass).',
          ],
          [
            'd',
            'to deliver or ship',
            'To deliver is „liefern“.',
            'Liefern heißt „liefern / zustellen“.',
          ],
        ],
        correct: 'c',
        shortDe: '„beantragen“ = to formally apply for / file a request.',
        shortEn: '“beantragen” = to apply formally for (permit, passport, leave).',
        tipDe:
          'Merke: Für eine Stelle -> „sich bewerben um“; für Dokumente, Geld oder Urlaub -> „beantragen“ (einen Antrag stellen)!',
        tipEn:
          'Key contrast: job = „sich bewerben“; visa, passport, refund, or leave = „beantragen“ (noun: „der Antrag“).',
      }),
      meaningItem({
        num: 3,
        id: 'v3-03',
        term: 'die Vereinbarung (-en)',
        posDe: 'Nomen',
        sentenceDe:
          'Nach dem Gespräch haben beide Seiten eine klare schriftliche Vereinbarung unterschrieben.',
        sentenceEn:
          'After the discussion, both sides signed a clear written agreement.',
        options: [
          [
            'a',
            'sports club / association',
            'Club/association is „der Verein“ (similar start, completely different meaning!).',
            'Nicht mit „der Verein“ (= club/association) verwechseln!',
          ],
          [
            'b',
            'misunderstanding / error',
            'Misunderstanding is „das Missverständnis“.',
            'Missverständnis heißt „das Missverständnis“.',
          ],
          [
            'c',
            'company assembly / meeting',
            'Assembly is „die Versammlung“.',
            'Versammlung heißt „die Versammlung“.',
          ],
          [
            'd',
            'agreement / arrangement',
            'Correct: From „vereinbaren“ — an agreed deal, rule, or arrangement between parties.',
            'Richtig: Von „etwas vereinbaren“ (= abmachen / festlegen) -> Vertragliche oder mündliche Abmachung.',
          ],
        ],
        correct: 'd',
        shortDe: '„die Vereinbarung“ = agreement / arrangement.',
        shortEn: '“die Vereinbarung” = agreement / arrangement.',
        tipDe:
          'Steckt im Verb „vereinbaren“ (= agree upon / fix an appointment): „einen Termin vereinbaren“.',
        tipEn:
          'Comes from verb „vereinbaren“ (to agree upon / arrange), unrelated to „der Verein“ (club).',
      }),
      meaningItem({
        num: 4,
        id: 'v3-04',
        term: 'die Verantwortung',
        posDe: 'Nomen',
        sentenceDe:
          'Als Teamleiter trägt man eine große Verantwortung für den Erfolg des Projekts.',
        sentenceEn:
          'As a team leader, you bear great responsibility for the success of the project.',
        options: [
          [
            'a',
            'responsibility / accountability',
            'Correct: „Verantwortung tragen / übernehmen“ = to hold/take responsibility.',
            'Richtig: „Verantwortung übernehmen“ heißt, für etwas geradestehen (responsibility).',
          ],
          [
            'b',
            'quick reply / answer',
            'Answer is „die Antwort“.',
            '„Antwort“ steckt zwar optisch drin, bedeutet aber schlicht reply.',
          ],
          [
            'c',
            'official warning',
            'Warning is „die Warnung“ or „die Verwarnung“.',
            'Warning heißt „die Warnung / Abmahnung“.',
          ],
          [
            'd',
            'conference / event',
            'Event is „die Veranstaltung“.',
            'Verwechslung mit „die Veranstaltung“ (event)!',
          ],
        ],
        correct: 'a',
        shortDe: '„die Verantwortung“ = responsibility (Verb: Verantwortung tragen).',
        shortEn: '“die Verantwortung” = responsibility.',
        tipDe:
          'Feste Nomen-Verb-Verbindung: „Verantwortung übernehmen“ (take responsibility) / „Verantwortung tragen“ (bear responsibility).',
        tipEn:
          'Note the collocation verb: German uses „Verantwortung tragen“ or „übernehmen“, not „nehmen“ alone.',
      }),
      meaningItem({
        num: 5,
        id: 'v3-05',
        term: 'verlängern',
        posDe: 'Verb',
        sentenceDe:
          'Mein Studentenvisum läuft nächsten Monat ab; deshalb muss ich es bald verlängern lassen.',
        sentenceEn:
          'My student visa expires next month; therefore I have to get it extended / renewed soon.',
        options: [
          [
            'a',
            'to shorten / cut',
            'Shortening is „verkürzen“ (opposite of „verlängern“).',
            'Das Gegenteil ist „verkürzen“ (shorter, not longer).',
          ],
          [
            'b',
            'to ask for / demand',
            'Demanding is „verlangen“ (watch out: similar spelling, different root „lang“ vs „verlangen“!).',
            'Achtung: „verlangen“ = demand; „verlängern“ (mit ä, von „lang“) = länger machen/ausdehnen!',
          ],
          [
            'c',
            'to extend / renew (time/contract/visa)',
            'Correct: Made from „lang“ -> to make longer in duration or validity.',
            'Richtig: Von „lang“ -> zeitlich ausdehnen oder ein Dokument/Abo erneuern.',
          ],
          [
            'd',
            'to slow down',
            'Slowing down is „verlangsamen“.',
            'Langsamer machen heißt „verlangsamen“.',
          ],
        ],
        correct: 'c',
        shortDe: '„verlängern“ = to extend / renew (nicht „verlangen“ = demand).',
        shortEn: '“verlängern” = to extend / renew (not „verlangen“ = demand).',
        tipDe:
          'Merkhilfe: Mit „ä“ (verlÄngern) = lÄnger machen (extend); mit „a“ (verlangen) = fordern (demand); mit „sam“ (verlangsamen) = slow down.',
        tipEn:
          'Vowel check: „verlängern“ (with ä -> extend), „verlangen“ (demand), „verlangsamen“ (slow down).',
      }),
      meaningItem({
        num: 6,
        id: 'v3-06',
        term: 'zuverlässig',
        posDe: 'Adjektiv',
        sentenceDe:
          'Wir suchen eine zuverlässige Mitarbeiterin, die pünktlich ist und Aufgaben selbstständig erledigt.',
        sentenceEn:
          'We are looking for a reliable employee who is punctual and completes tasks independently.',
        options: [
          [
            'a',
            'random / accidental',
            'Accidental is „zufällig“ (looks very similar at first glance!).',
            'Große Verwechslungsgefahr: „zufällig“ = by chance, „zuverlässig“ = verlässlich / reliable!',
          ],
          [
            'b',
            'satisfied / content',
            'Satisfied is „zufrieden“.',
            'Satisfied heißt „zufrieden“.',
          ],
          [
            'c',
            'affordable / cheap',
            'Affordable is „günstig / preiswert“.',
            'Affordable heißt „günstig“.',
          ],
          [
            'd',
            'reliable / dependable',
            'Correct: Connected to „sich auf jemanden verlassen“ — someone you can depend on.',
            'Richtig: Jemand, auf den man sich verlassen kann (= verlässlich / reliable).',
          ],
        ],
        correct: 'd',
        shortDe: '„zuverlässig“ = reliable / trustworthy (vs. zufällig = accidental).',
        shortEn: '“zuverlässig” = reliable / dependable (not „zufällig“ = accidental).',
        tipDe:
          'Steckt in „sich verlassen auf“! Gegenteil: „unzuverlässig“ (unreliable). Nicht verwechseln mit „zufällig“ (by chance).',
        tipEn:
          'Built from the root of „sich verlassen auf“ (to rely on). Don’t mix it up with „zufällig“ (accidental/by chance).',
      }),
      meaningItem({
        num: 7,
        id: 'v3-07',
        term: 'dringend',
        posDe: 'Adjektiv / Adverb',
        sentenceDe:
          'Es ist wirklich dringend: Könnten Sie mir das Formular bitte noch heute unterschrieben zurückmailen?',
        sentenceEn:
          'It is really urgent: could you please email the signed form back to me today?',
        options: [
          [
            'a',
            'urgent / pressing',
            'Correct: „dringend“ signals high time pressure or critical necessity.',
            'Richtig: „dringend“ heißt „eilig / sofort nötig“.',
          ],
          [
            'b',
            'strict / severe',
            'Strict is „streng“.',
            'Strict heißt „streng“.',
          ],
          [
            'c',
            'penetrating / loud',
            'Loud/intrusive is „aufdringlich“ or „laut“.',
            'Aufdringlich wäre „intrusive“.',
          ],
          [
            'd',
            'patiently / calmly',
            'Calmly/patiently is „geduldig / ruhig“.',
            'Ruhig/geduldig ist genau das Gegenteil.',
          ],
        ],
        correct: 'a',
        shortDe: '„dringend“ = urgent / pressing (e.g. dringende Bitte).',
        shortEn: '“dringend” = urgent / pressing.',
        tipDe:
          'Typische B1-E-Mail-Wendung: „Ich brauche dringend Ihre Hilfe / einen dringenden Termin“.',
        tipEn:
          'Very common in telc Schreiben formal requests: „Es ist sehr dringend“ / „dringend nötig“.',
      }),
      meaningItem({
        num: 8,
        id: 'v3-08',
        term: 'der Chef / die Chefin',
        posDe: 'Nomen',
        sentenceDe:
          'Ich muss kurz meinen Chef fragen, ob ich am Freitag schon um 14 Uhr gehen darf.',
        sentenceEn:
          'I quickly have to ask my boss whether I may leave at 2 p.m. on Friday.',
        options: [
          [
            'a',
            'head cook / chef in a kitchen',
            'False friend! A cook/chef is „der Koch / die Köchin“ (or „Chefkoch“).',
            'Falscher Freund! „Chef“ allein bedeutet Vorgesetzte(r) im Beruf, nicht Koch (= der Koch)!',
          ],
          [
            'b',
            'boss / manager / supervisor',
            'Correct: In German, „Chef / Chefin“ always means boss/manager at any workplace.',
            'Richtig: „Chef / Chefin“ heißt im Deutschen immer Vorgesetzter / Boss in jeder Firma.',
          ],
          [
            'c',
            'colleague on the same level',
            'Colleague is „der Kollege / die Kollegin“.',
            'Gleichgestellte im Büro heißen „Kollegen“.',
          ],
          [
            'd',
            'regular customer',
            'Regular customer is „der Stammkunde“.',
            'Stammkunde ist „regular customer“.',
          ],
        ],
        correct: 'b',
        shortDe: '„der Chef / die Chefin“ = boss / manager (cook = der Koch).',
        shortEn: '“der Chef” = boss / supervisor (not kitchen chef = „Koch“).',
        tipDe:
          'Falscher Freund: „Chef“ = boss/manager in any office, shop, or factory. In a restaurant kitchen, a cook is „Koch / Köchin“.',
        tipEn:
          'In German, even software engineers say „mein Chef“ (= my manager/boss). Kitchen cook = „der Koch“.',
      }),
      verbPrepItem({
        num: 9,
        id: 'v3-09',
        term: 'sich beschweren (Empfänger)',
        sentenceDe:
          'Wenn die Heizung weiter kaputt bleibt, beschwere ich mich ___ dem Vermieter.',
        sentenceEn:
          'If the heating stays broken, I will complain to the landlord.',
        options: [
          [
            'a',
            'über',
            '„über + Akk.“ names the problem itself („über die Heizung“), NOT the person receiving the complaint.',
            '„über“ nennt das Problem (über die Heizung), nicht die Person, an die die Beschwerde geht.',
          ],
          [
            'b',
            'bei',
            'Correct: Complaining TO a person or company takes „sich beschweren bei + Dativ“ („dem Vermieter“).',
            'Richtig: An eine Person/Firma richtet man die Beschwerde mit „bei + Dativ“ (bei wem? – beim Vermieter).',
          ],
          [
            'c',
            'an',
            '„sich beschweren“ never takes „an“.',
            '„an“ wird bei „sich beschweren“ nicht gebraucht.',
          ],
          [
            'd',
            'zu',
            'English interference ("complain to"): German never uses „zu“ here!',
            'Englische Interferenz („complain to“): Im Deutschen steht nie „zu“, sondern „bei“!',
          ],
        ],
        correct: 'b',
        shortDe: 'sich beschweren bei + Dativ (Person/Firma) vs. über + Akk. (Grund).',
        shortEn: 'sich beschweren bei + Dative (person/company complained to).',
        ruleDe:
          'Merkregel für Reklamations-E-Mails (SA): „bei“ + Person/Kundendienst (Dativ); „über“ + Mangel/Problem (Akkusativ).',
        ruleEn:
          'Complaint rule: complain TO someone = „bei + Dat.“; complain ABOUT a problem = „über + Acc.“.',
        contrast: [
          ['complain TO someone', 'sich beschweren bei + Dat.', 'Ich beschwere mich bei der Firma.'],
          ['complain ABOUT something', 'sich beschweren über + Akk.', 'Ich beschwere mich über den Lärm.'],
        ],
      }),
      verbPrepItem({
        num: 10,
        id: 'v3-10',
        term: 'sich beschweren (Problem)',
        sentenceDe:
          'Viele Fahrgäste haben sich ___ die ständigen Verspätungen beschwert.',
        sentenceEn:
          'Many passengers complained about the constant delays.',
        options: [
          [
            'a',
            'über',
            'Correct: The topic/cause of the complaint takes „sich beschweren über + Akkusativ“.',
            'Richtig: Der Grund der Beschwerde („die Verspätungen“) steht mit „über + Akkusativ“.',
          ],
          [
            'b',
            'bei',
            '„bei + Dat.“ is used for the person/authority, not the problem „die Verspätungen“.',
            '„bei“ nutzt man nur für die Person/Stelle (mit Dativ), nicht für das Ärgernis.',
          ],
          [
            'c',
            'von',
            '„sich beschweren von“ is incorrect.',
            '„von“ passt nicht zu „sich beschweren“.',
          ],
          [
            'd',
            'für',
            '„für“ is wrong after „sich beschweren“.',
            '„für“ ist falsch bei „sich beschweren“.',
          ],
        ],
        correct: 'a',
        shortDe: 'sich beschweren über + Akkusativ (= complain about an issue).',
        shortEn: 'sich beschweren über + Accusative (= complain about).',
        ruleDe:
          'Das Thema/Problem steht im Akkusativ nach „über“: „sich über die Verspätungen / das schlechte Essen beschweren“.',
        ruleEn:
          'Always use „über + Accusative“ for the issue you are complaining about.',
      }),
      verbPrepItem({
        num: 11,
        id: 'v3-11',
        term: 'sich entschuldigen',
        sentenceDe:
          'Ich möchte mich ___ Ihnen für die späte Antwort herzlich entschuldigen.',
        sentenceEn:
          'I would like to apologize warmly to you for the late reply.',
        options: [
          [
            'a',
            'zu',
            'English interference ("apologize to"): German uses „bei“, never „zu“!',
            'Häufiger Fehler wegen Englisch „apologize to“: Im Deutschen heißt es „bei“, nicht „zu“.',
          ],
          [
            'b',
            'für',
            'Note „für“ is already later in the sentence for the reason („für die späte Antwort“); the person takes „bei“!',
            '„für“ steht für den Grund (später im Satz), für die Person („Ihnen“) gilt „bei“!',
          ],
          [
            'c',
            'mit',
            '„mit“ does not fit with the recipient of an apology.',
            '„mit“ passt nicht bei „sich entschuldigen“.',
          ],
          [
            'd',
            'bei',
            'Correct: Apologizing TO a person = „sich entschuldigen bei + Dativ“.',
            'Richtig: Person = „bei + Dativ“ („bei Ihnen“), Grund = „für + Akkusativ“.',
          ],
        ],
        correct: 'd',
        shortDe: 'sich entschuldigen bei + Dativ (Person), für + Akk. (Grund).',
        shortEn: 'sich entschuldigen bei + Dat. (person), für + Acc. (reason).',
        ruleDe:
          'Genau wie „sich beschweren“ und „sich bedanken“: Die Person steht immer mit „bei + Dativ“!',
        ruleEn:
          'Just like „sich beschweren bei“, you always apologize TO a person using „bei + Dative“.',
      }),
      verbPrepItem({
        num: 12,
        id: 'v3-12',
        term: 'sich vorbereiten',
        sentenceDe:
          'Die Kursteilnehmer bereiten sich intensiv ___ die mündliche Prüfung vor.',
        sentenceEn:
          'The course participants are preparing intensively for the oral exam.',
        options: [
          [
            'a',
            'für',
            'Even though English uses "prepare for", German requires „auf + Akkusativ“!',
            'Auch wenn man im Englischen „prepare for“ sagt, braucht Deutsch „auf“!',
          ],
          [
            'b',
            'zu',
            '„zu“ is incorrect after „sich vorbereiten“.',
            '„zu“ ist nach „sich vorbereiten“ falsch.',
          ],
          [
            'c',
            'auf',
            'Correct: „sich vorbereiten auf + Akkusativ“ (die mündliche Prüfung).',
            'Richtig: „sich vorbereiten auf + Akkusativ“ (Worauf? – auf die Prüfung).',
          ],
          [
            'd',
            'an',
            '„an“ is wrong with „sich vorbereiten“.',
            '„an“ passt hier nicht.',
          ],
        ],
        correct: 'c',
        shortDe: 'sich vorbereiten auf + Akkusativ (= to prepare for).',
        shortEn: 'sich vorbereiten auf + Accusative (= to prepare for).',
        ruleDe:
          'Trennbares reflexives Verb: „sich vorbereiten auf + Akkusativ“ — „vor“ wandert ans Satzende.',
        ruleEn:
          'Separable reflexive verb: „sich vorbereiten auf + Accusative“ — don’t substitute „für“!',
      }),
      verbPrepItem({
        num: 13,
        id: 'v3-13',
        term: 'sich verlassen',
        sentenceDe:
          'Auf meinen Kollegen Tom ist Verlass – man kann sich immer ___ ihn verlassen.',
        sentenceEn:
          'My colleague Tom is dependable — you can always rely on him.',
        options: [
          [
            'a',
            'an',
            '„an“ is incorrect; relying uses „auf“.',
            '„an“ ist falsch; man verlässt sich auf jemanden.',
          ],
          [
            'b',
            'auf',
            'Correct: „sich verlassen auf + Akkusativ“ („auf ihn“).',
            'Richtig: „sich verlassen auf + Akkusativ“ (auf wen? – auf ihn).',
          ],
          [
            'c',
            'in',
            '„in“ does not fit with „sich verlassen“.',
            '„in“ passt nicht zu „sich verlassen“.',
          ],
          [
            'd',
            'mit',
            '„mit“ is wrong here.',
            '„mit“ passt nicht.',
          ],
        ],
        correct: 'b',
        shortDe: 'sich verlassen auf + Akkusativ (= to rely/count on).',
        shortEn: 'sich verlassen auf + Accusative (= to rely on).',
        ruleDe:
          'Achtung! Ohne Reflexivpronomen heißt „verlassen + Akk.“ = leave/abandon („Er verlässt das Büro“). Mit „sich ... auf + Akk.“ = rely on!',
        ruleEn:
          'Without „sich“/„auf“, „verlassen“ means “to leave”. Reflexive „sich verlassen auf + Acc.“ means “to rely on”.',
      }),
      verbPrepItem({
        num: 14,
        id: 'v3-14',
        term: 'anfangen',
        sentenceDe:
          'Wir sollten bald ___ den Vorbereitungen für die Messe anfangen.',
        sentenceEn:
          'We should start with the preparations for the trade fair soon.',
        options: [
          [
            'a',
            'an',
            '„an“ is wrong after „anfangen“.',
            '„an“ passt nicht zu „anfangen“.',
          ],
          [
            'b',
            'für',
            '„für“ does not pair with „anfangen“.',
            '„für“ passt hier nicht.',
          ],
          [
            'c',
            'bei',
            '„bei + Zahl/Seite“ indicates where you start reading (e.g. page 5), whereas starting an activity takes „mit“.',
            '„bei“ nennt nur einen Punkt/eine Seite („bei Seite 5“); für eine Tätigkeit gilt „mit“.',
          ],
          [
            'd',
            'mit',
            'Correct: „anfangen / beginnen mit + Dativ“ (den Vorbereitungen).',
            'Richtig: „anfangen mit + Dativ“ (Womit? – mit den Vorbereitungen).',
          ],
        ],
        correct: 'd',
        shortDe: 'anfangen mit + Dativ (= to begin / start with).',
        shortEn: 'anfangen mit + Dative (= to begin with).',
        ruleDe:
          'Die ganze Verbfamilie für Start & Ende nimmt „mit + Dativ“: anfangen mit, beginnen mit, aufhören mit.',
        ruleEn:
          'Start & stop verbs share „mit + Dative“: „anfangen mit“, „beginnen mit“, „aufhören mit“.',
      }),
      multiItem({
        num: 15,
        id: 'v3-15',
        term: 'übernehmen',
        posDe: 'Verb',
        sentenceDe:
          'Da der Unfall nicht Ihre Schuld war, übernimmt Ihre Versicherung die kompletten Reparaturkosten.',
        sentenceEn:
          'Since the accident was not your fault, your insurance company will cover / pay the complete repair costs.',
        options: [
          [
            'a',
            'to cover / pay for costs',
            'Correct: In finance, guarantees, and insurance, „Kosten übernehmen“ means to pay/cover them.',
            'Richtig: Bei Geld/Rechnungen heißt „die Kosten übernehmen“ „bezahlen / tragen“.',
          ],
          [
            'b',
            'to take over a department or company',
            'Taking over leadership/a business fits „eine Firma / ein Amt übernehmen“, not „Reparaturkosten“.',
            '„Eine Firma/Leitung übernehmen“ meint Macht/Rolle, hier geht es um Kosten.',
          ],
          [
            'c',
            'to transfer someone to another team',
            'Transferring is „versetzen“.',
            'Jemanden in ein anderes Team schicken heißt „versetzen“.',
          ],
          [
            'd',
            'to accept too many tasks (overdo)',
            '„sich übernehmen“ (reflexive!) means to take on too much / overexert oneself.',
            '„sich übernehmen“ (mit „sich“) bedeutet, sich zu viel zuzumuten.',
          ],
        ],
        correct: 'a',
        shortDe: '„Kosten übernehmen“ = to cover / bear the costs.',
        shortEn: '“Kosten übernehmen” = to cover / pay the costs.',
        tipDe:
          'Untrennbares Verb („Die Versicherung übernimmt...“)! Bedeutungen: Kosten zahlen, eine Aufgabe/Firma übernehmen, Garantie übernehmen.',
        tipEn:
          'Inseparable verb („übernimmt“, no „über“ at the end): cover costs, take over a job/company, or reflexive „sich übernehmen“ (overdo it).',
        meanings: [
          ['to cover / pay (costs)', 'Kosten bezahlen', 'Der Arbeitgeber übernimmt die Fahrtkosten.'],
          ['to take over (responsibility/job/business)', 'Nachfolge / Aufgabe antreten', 'Ab Mai übernimmt Frau Klein die Leitung.'],
          ['to overexert oneself (sich übernehmen)', 'sich zu viel zumuten', 'Du arbeitest 60 Stunden – bitte übernimm dich nicht!'],
        ],
      }),
      multiItem({
        num: 16,
        id: 'v3-16',
        term: 'aufnehmen',
        posDe: 'Verb',
        sentenceDe:
          'Um die neue Praxis zu eröffnen, musste die junge Ärztin einen Kredit bei ihrer Bank aufnehmen.',
        sentenceEn:
          'In order to open the new medical practice, the young doctor had to take out a loan from her bank.',
        options: [
          [
            'a',
            'to record sound or video',
            'Recording applies to music, podcasts, or photos, not a bank loan („Kredit“).',
            'Audio oder Video „aufnehmen“ passt zu Ton/Film, nicht zu einem Bankkredit.',
          ],
          [
            'b',
            'to admit someone into a hospital or club',
            'Admitting people applies to patients/students/members, not a loan.',
            'Patienten/Schüler aufnehmen passt hier nicht zum Objekt „Kredit“.',
          ],
          [
            'c',
            'to take out (a loan)',
            'Correct: In banking, „einen Kredit aufnehmen“ is the fixed term for borrowing money from a bank.',
            'Richtig: „einen Kredit aufnehmen“ bedeutet fest „Geld von der Bank leihen / Darlehen nehmen“.',
          ],
          [
            'd',
            'to host guests overnight',
            'Hosting guests uses people as objects („Gäste aufnehmen“).',
            'Gäste aufnehmen bezieht sich auf Personen, nicht auf „einen Kredit“.',
          ],
        ],
        correct: 'c',
        shortDe: '„einen Kredit aufnehmen“ = to take out a bank loan.',
        shortEn: '“aufnehmen” here = to take out (a loan).',
        tipDe:
          'Alle vier Antworten sind echte B1-Bedeutungen von „aufnehmen“! Entscheidend ist immer das Akkusativobjekt.',
        tipEn:
          'Notice how „aufnehmen“ changes meaning strictly by object: Kredit = take out a loan; Lied/Video = record; Patient/Schüler = admit.',
        meanings: [
          ['to take out (a loan)', 'Geld leihen (Bank)', 'Viele Familien nehmen für ein Haus einen Kredit auf.'],
          ['to record (audio/video/photo)', 'speichern / filmen', 'Wir haben das Gespräch mit dem Handy aufgenommen.'],
          ['to admit / take in (hospital/school/club)', 'hineinlassen / akzeptieren', 'Der Sportverein nimmt gern neue Mitglieder auf.'],
        ],
      }),
      multiItem({
        num: 17,
        id: 'v3-17',
        term: 'aufgeben',
        posDe: 'Verb',
        sentenceDe:
          'Wenn Sie einen größeren Koffer dabei haben, müssen Sie ihn vor dem Flug am Schalter aufgeben.',
        sentenceEn:
          'If you have a larger suitcase with you, you have to check it in at the counter before the flight.',
        options: [
          [
            'a',
            'to quit / give up trying',
            '„Nicht aufgeben!“ means don’t quit, which makes no sense for a suitcase at an airport counter.',
            '„Gib nicht auf!“ heißt „nicht resignieren“ – am Flughafenschalter checkt man den Koffer ein.',
          ],
          [
            'b',
            'to check in (luggage) / send (a parcel)',
            'Correct: At airports or post offices, „Gepäck / ein Paket aufgeben“ means handing it over for transport/shipping.',
            'Richtig: Bei Post oder Flughafen bedeutet „aufgeben“ „abgeben zum Transport / zur Beförderung“.',
          ],
          [
            'c',
            'to assign homework',
            'Giving homework („Hausaufgaben aufgeben“) happens in school, not at an airport.',
            '„Hausaufgaben aufgeben“ passt nur zur Schule.',
          ],
          [
            'd',
            'to place a restaurant order without paying',
            'Placing an order can be „eine Bestellung aufgeben“, though „Koffer aufgeben“ means checking luggage.',
            '„Bestellung aufgeben“ bezieht sich auf Bestellungen, beim Koffer heißt es „check in“.',
          ],
        ],
        correct: 'b',
        shortDe: '„einen Koffer aufgeben“ = to check in luggage (Post: mail a parcel).',
        shortEn: '“aufgeben” here = to check in (luggage).',
        tipDe:
          'Vier B1-Kontexte von „aufgeben“: Ziel aufgeben (give up), Koffer/Paket aufgeben (check/mail), Bestellung/Anzeige aufgeben (place an order/ad), Hausaufgaben aufgeben (assign).',
        tipEn:
          '„aufgeben“ spans airport luggage, mail parcels, restaurant/shop orders, homework, and quitting — read the noun carefully!',
        meanings: [
          ['to check in (luggage) / mail (parcel)', 'zur Beförderung abgeben', 'Ich muss heute noch ein Paket bei der Post aufgeben.'],
          ['to give up / quit', 'aufhören / resignieren', 'Auch bei Problemen sollte man nicht sofort aufgeben.'],
          ['to place (an order / job ad)', 'bestellen / schalten', 'Wir haben online eine Bestellung aufgegeben.'],
        ],
      }),
      multiItem({
        num: 18,
        id: 'v3-18',
        term: 'stimmen',
        posDe: 'Verb',
        sentenceDe:
          'Moment mal, die Summe auf dieser Rechnung stimmt nicht – das sind zehn Euro zu viel!',
        sentenceEn:
          'Wait a minute, the total on this invoice is not right — that is ten euros too much!',
        options: [
          [
            'a',
            'to vote in an election',
            'Voting is „für / gegen jemanden stimmen“ („Abstimmung“), not sums on an invoice.',
            'Politisch „für jemanden stimmen“ (= vote) passt nicht zur Rechnungssumme.',
          ],
          [
            'b',
            'to tune a musical instrument',
            'Tuning applies to a piano or guitar („Gitarre stimmen“).',
            'Instrumente wie Gitarre oder Klavier stimmt man musikalisch.',
          ],
          [
            'c',
            'to put someone in a good mood',
            'Mood uses „optimistisch / fröhlich stimmen“.',
            '„Jemanden fröhlich stimmen“ hat eine Akkusativperson bei sich.',
          ],
          [
            'd',
            'to be correct / accurate (add up)',
            'Correct: „stimmen“ without an object means to be true, correct, or match up.',
            'Richtig: „Die Rechnung / Die Uhr / Das stimmt“ bedeutet „richtig / korrekt sein“.',
          ],
        ],
        correct: 'd',
        shortDe: '„Die Rechnung stimmt (nicht)“ = the bill is (not) right / accurate.',
        shortEn: '“stimmen” here = to be correct / right / accurate.',
        tipDe:
          '„Stimmt!“ (That’s right!), „Stimmt so!“ (Keep the change when paying!), „für jemanden stimmen“ (vote for someone).',
        tipEn:
          'Also learn the handy café phrase „Stimmt so!“ (= Keep the change) and „für jemanden stimmen“ (= to vote for).',
        meanings: [
          ['to be correct / accurate', 'richtig sein', 'Stimmt es, dass der Kurs schon um 8 beginnt?'],
          ['to vote (für / gegen)', 'abstimmen', 'Die Mehrheit hat für den neuen Vorschlag gestimmt.'],
          ['to tune (an instrument)', 'richtig einstellen', 'Der Musiker muss vor dem Konzert seine Geige stimmen.'],
        ],
      }),
      multiItem({
        num: 19,
        id: 'v3-19',
        term: 'die Stelle (-n)',
        posDe: 'Nomen',
        sentenceDe:
          'Wenn wir über diese gefährliche Stelle auf der Autobahn fahren, müssen alle Autos langsamer fahren.',
        sentenceEn:
          'When we drive past this dangerous spot on the highway, all cars have to drive more slowly.',
        options: [
          [
            'a',
            'job / position / vacancy',
            'Often „Stelle“ means job („eine Stelle suchen“), yet „gefährliche Stelle auf der Autobahn“ means a physical spot.',
            'Oft heißt „Stelle“ Job („Stellenanzeige“), hier meint „auf der Autobahn“ aber einen konkreten Punkt!',
          ],
          [
            'b',
            'spot / point / place',
            'Correct: In traffic, books, or medical contexts, „die Stelle“ means a specific spot or passage.',
            'Richtig: Auf Straßen, in Texten („Textstelle“) oder am Körper bedeutet „Stelle“ „Ort / Punkt“.',
          ],
          [
            'c',
            'authority / official office',
            'Official agency is usually „Behörde“ or „Dienststelle“.',
            'Behörde heißt meist „Amt“ oder „Dienststelle“.',
          ],
          [
            'd',
            'traffic jam / delay',
            'Traffic jam is „der Stau“.',
            'Traffic jam heißt „der Stau“.',
          ],
        ],
        correct: 'b',
        shortDe: '„gefährliche Stelle“ auf der Autobahn = dangerous spot / stretch.',
        shortEn: '“die Stelle” here = spot / specific place.',
        tipDe:
          '„Stelle“ hat zwei superhäufige Bedeutungen: Arbeitsstelle (job) und ein bestimmter Punkt (spot/place, auch „an deiner Stelle“ = in your shoes).',
        tipEn:
          'Two core B1 meanings + one idiom: „Arbeitsstelle“ (job), „Text-/Straßenstelle“ (spot/passage), „an Ihrer Stelle“ (if I were you).',
        meanings: [
          ['spot / specific place / passage', 'Punkt / Ort', 'Können Sie mir diese Stelle im Vertrag erklären?'],
          ['job / vacancy', 'Arbeitsplatz', 'Er hat sich auf eine Stelle als Buchhalter beworben.'],
          ['if I were in your shoes', 'an deiner Stelle', 'An deiner Stelle würde ich sofort nachfragen.'],
        ],
      }),
      multiItem({
        num: 20,
        id: 'v3-20',
        term: 'die Anlage (-n)',
        posDe: 'Nomen',
        sentenceDe:
          'Sehr geehrter Herr Weber, in der Anlage sende ich Ihnen meinen Lebenslauf und meine Zeugnisse.',
        sentenceEn:
          'Dear Mr. Weber, in the attachment I am sending you my CV and certificates.',
        options: [
          [
            'a',
            'email or letter attachment',
            'Correct: Synonym for „der Anhang“ in formal business letters and emails.',
            'Richtig: In formellen E-Mails und Briefen heißt „in der Anlage“ „als Anhang / beigefügt“.',
          ],
          [
            'b',
            'park / green grounds',
            '„Parkanlage / Grünanlage“ means park, which cannot contain a CV.',
            'Grünanlage ist ein Park, das passt nicht zu Lebenslauf und E-Mail.',
          ],
          [
            'c',
            'stereo / technical installation',
            '„Musikanlage / Solaranlage“ is technical equipment, not a PDF/CV.',
            'Technische Anlage (z. B. Klimaanlage) passt hier nicht zum Lebenslauf.',
          ],
          [
            'd',
            'financial investment',
            '„Geldanlage“ means financial investment.',
            'Kapitalanlage ist etwas Finanzielles, kein Dokument.',
          ],
        ],
        correct: 'a',
        shortDe: '„in der Anlage“ im Brief/Mail = attached / in the attachment.',
        shortEn: '“die Anlage” here = attachment (to a letter or email).',
        tipDe:
          'Super wichtig für Schreiben (telc B1)! „Im Anhang“ oder „In der Anlage“ = attached. Andere Bedeutungen: Musikanlage, Parkanlage, Geldanlage.',
        tipEn:
          'Essential for B1 formal applications: „Im Anhang / In der Anlage“ = attached. Don’t confuse with „Anfrage“ (inquiry)!',
        meanings: [
          ['attachment (document/email)', 'Anhang / Beilage', 'Bitte beachten Sie die Dokumente in der Anlage.'],
          ['technical system / stereo / facility', 'technisches System / Sportplatz', 'Die Sportanlage wird gerade renoviert.'],
          ['park / landscaped grounds', 'Parkanlage', 'Das Hotel liegt mitten in einer schönen Gartenanlage.'],
        ],
      }),
    ],
  },

  {
    id: 'vocab-04',
    orderNumber: 4,
    cefrLevel: 'B1',
    titleDe: 'B1 Wortschatz 4 · Meinungen & Argumentation',
    titleEn: 'B1 Vocabulary 4 · Opinions, Logic & Debate',
    themeDe: 'Diskussionswörter, Denkverben & Nuancen',
    themeEn: 'Argument connectors, thinking verbs with prepositions & polysemy',
    descriptionDe:
      'Für Leseverstehen Teil 2, Sprachbausteine und Sprechen Teil 2: überzeugen, tatsächlich, kaum, denken/nachdenken/zweifeln sowie treffen, tragen & Fall.',
    descriptionEn:
      'Built for Reading Part 2 & Speaking Part 2: connectors and opinion words (tatsächlich, kaum, vermutlich), thinking verbs, and multi-meaning treffen, tragen & Wahl.',
    recommendedMinutes: 15,
    passThreshold: 12,
    questions: [
      meaningItem({
        num: 1,
        id: 'v4-01',
        term: 'überzeugen',
        posDe: 'Verb',
        sentenceDe:
          'Mit ihren klaren Argumenten konnte sie schließlich alle Kollegen von ihrem Plan überzeugen.',
        sentenceEn:
          'With her clear arguments, she was finally able to convince all her colleagues of her plan.',
        options: [
          [
            'a',
            'to exaggerate / overstate',
            'To exaggerate is „übertreiben“ (watch out: both start with „über-“!).',
            'Verwechslung: „übertreiben“ heißt „to exaggerate“, „überzeugen“ heißt „to convince“.',
          ],
          [
            'b',
            'to convince / persuade',
            'Correct: „jemanden von etwas überzeugen“ = make someone genuinely agree via good arguments.',
            'Richtig: „jemanden von etwas überzeugen“ (= mit Argumenten auf seine Seite ziehen).',
          ],
          [
            'c',
            'to translate accurately',
            'To translate is „übersetzen“.',
            'Übersetzen heißt „to translate“.',
          ],
          [
            'd',
            'to check / examine',
            'To examine/check is „überprüfen“.',
            'Überprüfen heißt „to check / review“.',
          ],
        ],
        correct: 'b',
        shortDe: '„überzeugen“ = to convince (Adj.: überzeugt = convinced).',
        shortEn: '“überzeugen” = to convince / persuade.',
        tipDe:
          'Achten Sie auf die „über-“-Verben: überzeugen (convince), übertreiben (exaggerate), überprüfen (check), überraschen (surprise).',
        tipEn:
          'Also note the common adjective: „Ich bin davon überzeugt“ (= I am convinced of it).',
      }),
      meaningItem({
        num: 2,
        id: 'v4-02',
        term: 'tatsächlich',
        posDe: 'Adverb / Adjektiv',
        sentenceDe:
          'Niemand hat geglaubt, dass er den Marathon schafft, aber er ist tatsächlich angekommen.',
        sentenceEn:
          'Nobody believed he would finish the marathon, yet he actually / indeed arrived.',
        options: [
          [
            'a',
            'currently / right now',
            'Currently is „aktuell / momentan“.',
            '„Derzeitig / jetzt“ heißt „aktuell“, nicht „tatsächlich“.',
          ],
          [
            'b',
            'everyday / daily',
            'Daily/everyday is „alltäglich / täglich“.',
            'Daily heißt „täglich“.',
          ],
          [
            'c',
            'actually / indeed / really',
            'Correct: From „die Tatsache“ (= fact) — confirms that something surprising is really true.',
            'Richtig: Von „die Tatsache“ (= fact) – bestätigt etwas Erstaunliches als wahr/wirklich.',
          ],
          [
            'd',
            'possibly / maybe',
            'Possibly is „eventuell / vielleicht“.',
            'Möglicherweise heißt „eventuell / vielleicht“.',
          ],
        ],
        correct: 'c',
        shortDe: '„tatsächlich“ = actually / in fact / really (von „Tatsache“).',
        shortEn: '“tatsächlich” = actually / indeed / really.',
        tipDe:
          'Wenn Sie auf Englisch „actually“ (in fact!) meinen, nutzen Sie im Deutschen „tatsächlich“ oder „eigentlich“ – nie „aktuell“!',
        tipEn:
          'The true German equivalents of English “actually” are „tatsächlich“ (factual surprise) and „eigentlich“ (softening contrast).',
      }),
      meaningItem({
        num: 3,
        id: 'v4-03',
        term: 'übrigens',
        posDe: 'Adverb',
        sentenceDe:
          'Wir sehen uns also morgen um 18 Uhr – übrigens, bringst du bitte das Buch mit?',
        sentenceEn:
          'So we’ll see each other tomorrow at 6 p.m. — by the way, will you please bring the book?',
        options: [
          [
            'a',
            'remaining / leftover',
            '„übrig“ (adjective) means remaining/leftover; „übrigens“ shifts the topic in conversation!',
            '„übrig“ heißt „restlich“, aber das Adverb „übrigens“ leitet eine Nebenbemerkung ein.',
          ],
          [
            'b',
            'especially / particularly',
            'Especially is „besonders / vor allem“.',
            'Besonders heißt „especially“.',
          ],
          [
            'c',
            'unfortunately',
            'Unfortunately is „leider“.',
            'Leider heißt „unfortunately“.',
          ],
          [
            'd',
            'by the way / incidentally',
            'Correct: „übrigens“ adds a helpful side point or transition in emails and chats.',
            'Richtig: „übrigens“ heißt „nebenbei gesagt / à propos“ (= by the way).',
          ],
        ],
        correct: 'd',
        shortDe: '„übrigens“ = by the way (super nützlich in Briefen/Sprechen).',
        shortEn: '“übrigens” = by the way / incidentally.',
        tipDe:
          'Ideal für E-Mails und Gespräche, um natürlich auf einen neuen Punkt überzuleiten: „Übrigens wollte ich dich noch fragen...“',
        tipEn:
          'Smooth conversation bridge: „Übrigens...“ = “By the way...” (don’t confuse with „übrig“ = leftover).',
      }),
      meaningItem({
        num: 4,
        id: 'v4-04',
        term: 'kaum',
        posDe: 'Adverb',
        sentenceDe:
          'Seit ich Vollzeit arbeite, habe ich unter der Woche kaum noch Zeit für Sport.',
        sentenceEn:
          'Since I started working full-time, I have hardly any time left for sports during the week.',
        options: [
          [
            'a',
            'hardly / barely / scarcely',
            'Correct: „kaum“ expresses near-zero quantity or frequency (= fast nicht / fast kein).',
            'Richtig: „kaum“ bedeutet „fast nicht / nur sehr wenig“.',
          ],
          [
            'b',
            'almost always / usually',
            'Almost always is „fast immer“ (nearly the opposite!).',
            'Fast immer wäre das Gegenteil von „kaum“!',
          ],
          [
            'c',
            'quietly / calmly',
            'Quietly is „leise / ruhig“.',
            'Quietly heißt „leise / ruhig“.',
          ],
          [
            'd',
            'immediately / soon',
            'Soon is „bald“.',
            'Soon heißt „bald“.',
          ],
        ],
        correct: 'a',
        shortDe: '„kaum“ = hardly / barely (fast gar nicht).',
        shortEn: '“kaum” = hardly / barely.',
        tipDe:
          'Leseverstehen-Falle: „kaum“ zählt praktisch als Verneinung (= fast nie/keine), ganz anders als „fast“ (almost)!',
        tipEn:
          'Crucial in Reading true/false questions: „Ich verstehe ihn kaum“ = I barely understand him (nearly NO)!',
      }),
      meaningItem({
        num: 5,
        id: 'v4-05',
        term: 'vermutlich',
        posDe: 'Adverb',
        sentenceDe:
          'Die Straßenbahn steht schon seit zehn Minuten – vermutlich gibt es vorn auf der Strecke einen Unfall.',
        sentenceEn:
          'The tram has been stopped for ten minutes already — presumably there is an accident up ahead on the line.',
        options: [
          [
            'a',
            'definitely / certainly',
            '„sicher / garantiert“ expresses 100% certainty, whereas „vermutlich“ is an educated guess.',
            '„sicherlich / garantiert“ ist gewiss; „vermutlich“ drückt nur eine Annahme aus.',
          ],
          [
            'b',
            'presumably / probably',
            'Correct: From „vermuten“ (= to suppose/suspect) — expresses a strong likelihood.',
            'Richtig: Von „vermuten“ -> „wahrscheinlich / vermutlich“.',
          ],
          [
            'c',
            'unexpectedly / suddenly',
            'Suddenly is „plötzlich / unerwartet“.',
            'Plötzlich ist „unerwartet“.',
          ],
          [
            'd',
            'hopefully',
            'Hopefully is „hoffentlich“.',
            'Hoffentlich heißt „hopefully“.',
          ],
        ],
        correct: 'b',
        shortDe: '„vermutlich“ = presumably / probably (von „vermuten“).',
        shortEn: '“vermutlich” = presumably / probably.',
        tipDe:
          'Synonymgruppe für Wahrscheinlichkeit: wahrscheinlich ≈ vermutlich ≈ wohl (oft bei Aussagen im Konjunktiv oder Richtig/Falsch-Fragen!).',
        tipEn:
          'Often tested in Reading/Listening: „vermutlich“ means the speaker guesses/suspects it, NOT that it is proven true!',
      }),
      meaningItem({
        num: 6,
        id: 'v4-06',
        term: 'der Unterschied (-e)',
        posDe: 'Nomen',
        sentenceDe:
          'Welcher Unterschied besteht eigentlich zwischen einem Praktikum und einer Ausbildung?',
        sentenceEn:
          'What is actually the difference between an internship and vocational training?',
        options: [
          [
            'a',
            'decision / ruling',
            'Decision is „die Entscheidung“ (looks close because of „-scheid- / -schied“!).',
            'Verwechslung: „die Entscheidung“ = decision, „der Unterschied“ = difference!',
          ],
          [
            'b',
            'similarity / parallel',
            'Similarity is „die Ähnlichkeit“ (opposite meaning).',
            'Ähnlichkeit ist genau das Gegenteil.',
          ],
          [
            'c',
            'difference / distinction',
            'Correct: „der Unterschied“ means what separates two things (= difference).',
            'Richtig: „der Unterschied“ zeigt, worin sich zwei Dinge nicht gleichen (= difference).',
          ],
          [
            'd',
            'farewell / goodbye',
            'Farewell is „der Abschied“ (another „-schied“ noun!).',
            'Farewell heißt „der Abschied“.',
          ],
        ],
        correct: 'c',
        shortDe: '„der Unterschied“ = difference (vs. Entscheidung = decision, Abschied = farewell).',
        shortEn: '“der Unterschied” = difference.',
        tipDe:
          'Drei „-schied/-scheid“-Wörter auseinanderhalten: Unterschied (difference), Entscheidung (decision), Abschied (goodbye).',
        tipEn:
          'Keep these similar B1 nouns straight: „Unterschied“ (difference), „Entscheidung“ (decision), „Abschied“ (farewell).',
      }),
      meaningItem({
        num: 7,
        id: 'v4-07',
        term: 'der Vorschlag (Vorschläge)',
        posDe: 'Nomen',
        sentenceDe:
          'Dein Vorschlag, die Präsentation mit einem kurzen Video zu beginnen, gefällt dem ganzen Team.',
        sentenceEn:
          'Your suggestion to start the presentation with a short video pleases the whole team.',
        options: [
          [
            'a',
            'lecture / talk',
            'Talk/presentation is „der Vortrag“ (note „-trag“ vs „-schlag“!).',
            'Verwechslung: „der Vortrag“ = presentation/talk, „der Vorschlag“ = suggestion.',
          ],
          [
            'b',
            'rule / regulation',
            'Regulation is „die Vorschrift“.',
            'Rule/regulation heißt „die Vorschrift“.',
          ],
          [
            'c',
            'precaution / warning',
            'Precaution is „die Vorsicht / Vorsorge“.',
            'Vorsicht bedeutet „care / caution“.',
          ],
          [
            'd',
            'suggestion / proposal',
            'Correct: From „vorschlagen“ — an idea or proposal offered for discussion.',
            'Richtig: Von „vorschlagen“ -> eine Idee, die man anderen anbietet („einen Vorschlag machen“).',
          ],
        ],
        correct: 'd',
        shortDe: '„der Vorschlag“ = suggestion / proposal (Verb: vorschlagen).',
        shortEn: '“der Vorschlag” = suggestion / proposal.',
        tipDe:
          'Wichtig fürs Sprechen (Teil 3): „Ich habe einen Vorschlag: ...“ / „Das ist ein guter Vorschlag!“ Nicht mit „Vortrag“ (talk) verwechseln!',
        tipEn:
          'Don’t mix up „Vorschlag“ (suggestion), „Vortrag“ (presentation), and „Vertrag“ (contract)!',
      }),
      meaningItem({
        num: 8,
        id: 'v4-08',
        term: 'zweifeln',
        posDe: 'Verb',
        sentenceDe:
          'Obwohl der Wetterbericht Sonne verspricht, zweifle ich ein bisschen daran, ob es wirklich trocken bleibt.',
        sentenceEn:
          'Although the weather forecast promises sun, I doubt a little whether it will really stay dry.',
        options: [
          [
            'a',
            'to doubt / be skeptical',
            'Correct: „zweifeln (an + Dat.)“ means to feel uncertain or not fully believe something.',
            'Richtig: „zweifeln“ bedeutet, unsicher sein und etwas nicht ganz glauben (= to doubt).',
          ],
          [
            'b',
            'to despair / lose all hope',
            'Despair is „verzweifeln“ (stronger emotion!).',
            '„verzweifeln“ ist stärker (= völlig die Hoffnung verlieren).',
          ],
          [
            'c',
            'to hesitate before acting',
            'Hesitate is „zögern“.',
            'Zögern heißt „to hesitate“.',
          ],
          [
            'd',
            'to divide in two',
            'Divide in two is „halbieren / teilen“.',
            '„zwei“ steckt historisch im Wort (= zwischen zwei Möglichkeiten schwanken), aber es heißt „to doubt“.',
          ],
        ],
        correct: 'a',
        shortDe: '„zweifeln“ = to doubt (zweifellos = without doubt).',
        shortEn: '“zweifeln” = to doubt / be unsure.',
        tipDe:
          'Starke Wortfamilie: „der Zweifel“ (doubt), „zweifeln an“ (doubt), „zweifellos / ohne Zweifel“ (undoubtedly).',
        tipEn:
          'Useful B1 family: „ohne Zweifel“ (without doubt), „ich zweifle daran“ (I doubt it).',
      }),
      verbPrepItem({
        num: 9,
        id: 'v4-09',
        term: 'denken',
        sentenceDe:
          'Denk bitte morgen früh ___ deinen Ausweis – ohne ihn kommst du nicht in die Prüfung.',
        sentenceEn:
          'Please remember your ID tomorrow morning — without it you cannot enter the exam.',
        options: [
          [
            'a',
            'über',
            '„über“ goes with „nachdenken“ (think deeply about), not remembering not to forget something!',
            '„nachdenken über“ heißt tief grübeln; für „nicht vergessen“ nimmt man „denken an“.',
          ],
          [
            'b',
            'an',
            'Correct: „denken an + Akkusativ“ (deinen Ausweis) also means "not forget / keep in mind".',
            'Richtig: „denken an + Akkusativ“ bedeutet hier „nicht vergessen / an etwas denken“.',
          ],
          [
            'c',
            'auf',
            '„denken auf“ is ungrammatical.',
            '„auf“ passt nicht zu „denken“.',
          ],
          [
            'd',
            'von',
            '„denken von“ only appears in questions like „Was denkst du von...“, not for remembering an item.',
            '„Was denkst du von ihm?“ meint Bewertung, nicht „an etwas denken“.',
          ],
        ],
        correct: 'b',
        shortDe: 'denken an + Akkusativ (= think of / remember to bring).',
        shortEn: 'denken an + Accusative (= think of / remember).',
        ruleDe:
          'Unterschied: „denken an + Akk.“ = an jemanden/etwas denken oder nichts vergessen; „nachdenken über + Akk.“ = intensiv überlegen.',
        ruleEn:
          'Compare „denken an + Acc.“ (think of / don’t forget) vs. „nachdenken über + Acc.“ (reflect deeply on).',
        contrast: [
          ['think of / remember', 'denken an + Akk.', 'Ich denke oft an meinen Urlaub.'],
          ['reflect / ponder about', 'nachdenken über + Akk.', 'Er denkt lange über das Angebot nach.'],
        ],
      }),
      verbPrepItem({
        num: 10,
        id: 'v4-10',
        term: 'nachdenken',
        sentenceDe:
          'Das Jobangebot klingt interessant – ich muss noch ein paar Tage ___ alles in Ruhe nachdenken.',
        sentenceEn:
          'The job offer sounds interesting — I still need to think carefully about everything for a few days.',
        options: [
          [
            'a',
            'an',
            'Simple „denken“ uses „an“, whereas „nachdenken“ (ponder carefully) requires „über“!',
            'Einfaches „denken“ nimmt „an“, aber „nachdenken“ verlangt „über“!',
          ],
          [
            'b',
            'über',
            'Correct: „nachdenken über + Akkusativ“ (über alles / das Angebot).',
            'Richtig: „nachdenken über + Akkusativ“ (= genau überlegen).',
          ],
          [
            'c',
            'für',
            '„für“ does not combine with „nachdenken“.',
            '„für“ passt nicht zu „nachdenken“.',
          ],
          [
            'd',
            'von',
            '„von“ is wrong after „nachdenken“.',
            '„von“ ist bei „nachdenken“ falsch.',
          ],
        ],
        correct: 'b',
        shortDe: 'nachdenken über + Akkusativ (= to think carefully / reflect on).',
        shortEn: 'nachdenken über + Accusative (= think deeply about).',
        ruleDe:
          'Prüfungs-Klassiker: „denken an“, aber „nachdenken über + Akkusativ“! Beide mit Akkusativ, aber unterschiedliche Präposition.',
        ruleEn:
          'Classic B1 pair: „denken an + Acc.“ vs. „nachdenken über + Acc.“.',
      }),
      verbPrepItem({
        num: 11,
        id: 'v4-11',
        term: 'diskutieren',
        sentenceDe:
          'Im Deutschkurs haben wir gestern eine Stunde lang ___ das Thema „Homeoffice“ diskutiert.',
        sentenceEn:
          'In the German class yesterday, we discussed the topic "working from home" for an hour.',
        options: [
          [
            'a',
            'über',
            'Correct: Unlike English "discuss (something)" with no preposition, German uses „diskutieren über + Akkusativ“!',
            'Richtig: Anders als Englisch „discuss sth.“ braucht Deutsch fast immer „diskutieren über + Akkusativ“!',
          ],
          [
            'b',
            'von',
            '„diskutieren von“ is incorrect.',
            '„von“ verwendet man nicht nach „diskutieren“.',
          ],
          [
            'c',
            'auf',
            '„auf“ does not go with „diskutieren“.',
            '„auf“ passt nicht.',
          ],
          [
            'd',
            'an',
            '„an“ is wrong after „diskutieren“.',
            '„an“ passt nicht zu „diskutieren“.',
          ],
        ],
        correct: 'a',
        shortDe: 'diskutieren über + Akkusativ (im Englischen ohne Präposition!).',
        shortEn: 'diskutieren über + Accusative (= to discuss something).',
        ruleDe:
          'Achtung in B1-Texten (SA/Sprechen): Nicht „das Thema diskutieren“ nach dem Englischen, sondern „über das Thema diskutieren“ (oder „mit jemandem über etwas“)!',
        ruleEn:
          'Don’t omit the preposition like English “discuss the topic”: always say „diskutieren über + Acc.“.',
      }),
      verbPrepItem({
        num: 12,
        id: 'v4-12',
        term: 'glauben',
        sentenceDe:
          'Trotz der schwierigen Situation glaube ich fest ___ eine gute Lösung.',
        sentenceEn:
          'Despite the difficult situation, I firmly believe in a good solution.',
        options: [
          [
            'a',
            'in',
            'English interference ("believe in"): German uses „glauben an + Akkusativ“!',
            'Achtung Interferenz („believe in“): Im Deutschen heißt es „glauben an + Akk.“!',
          ],
          [
            'b',
            'für',
            '„für“ does not pair with „glauben“.',
            '„für“ passt nicht zu „glauben“.',
          ],
          [
            'c',
            'an',
            'Correct: „glauben an + Akkusativ“ (eine gute Lösung / Gott / den Erfolg).',
            'Richtig: „glauben an + Akkusativ“ (Woran? – an eine gute Lösung).',
          ],
          [
            'd',
            'über',
            '„über“ is wrong here.',
            '„über“ passt nicht zu „glauben“.',
          ],
        ],
        correct: 'c',
        shortDe: 'glauben an + Akkusativ (= to believe in).',
        shortEn: 'glauben an + Accusative (= to believe in).',
        ruleDe:
          'Einer Sache/Person Vertrauen schenken = „glauben an + Akk.“ („Ich glaube an dich“). Jemandem eine Aussage glauben = Dativ ohne Präp. („Ich glaube dir“).',
        ruleEn:
          '“Believe in” = „glauben an + Acc.“ („Ich glaube an dich“). Believe someone’s words = Dat. without prep („Ich glaube dir“).',
      }),
      verbPrepItem({
        num: 13,
        id: 'v4-13',
        term: 'zweifeln',
        sentenceDe:
          'Viele Experten zweifeln ___ dem Erfolg dieser teuren Maßnahme.',
        sentenceEn:
          'Many experts doubt the success of this expensive measure.',
        options: [
          [
            'a',
            'über',
            '„zweifeln“ uses „an“, not „über“.',
            'Bei „zweifeln“ steht „an“, nicht „über“.',
          ],
          [
            'b',
            'an',
            'Correct: „zweifeln an + Dativ“ („an dem Erfolg“ / „am Erfolg“). Note the Dative!',
            'Richtig: „zweifeln an + Dativ“ (an wem/was? – an dem Erfolg). Achten Sie auf den Dativ!',
          ],
          [
            'c',
            'von',
            '„zweifeln von“ is ungrammatical.',
            '„von“ passt nicht zu „zweifeln“.',
          ],
          [
            'd',
            'gegen',
            '„gegen“ is not used with „zweifeln“.',
            '„gegen“ passt nicht.',
          ],
        ],
        correct: 'b',
        shortDe: 'zweifeln an + Dativ (= to doubt).',
        shortEn: 'zweifeln an + Dative (= to have doubts about).',
        ruleDe:
          'Spannender Kasus-Kontrast: „glauben an + Akkusativ“ (an den Erfolg), aber „zweifeln an + Dativ“ (an dem / am Erfolg)!',
        ruleEn:
          'Tricky case contrast: „glauben an + Acc.“ (an den Erfolg), whereas „zweifeln an + Dative“ (an dem Erfolg)!',
      }),
      verbPrepItem({
        num: 14,
        id: 'v4-14',
        term: 'sich streiten (Thema)',
        sentenceDe:
          'Die beiden Brüder streiten sich oft ___ die Aufgaben im Haushalt.',
        sentenceEn:
          'The two brothers often argue about the household chores.',
        options: [
          [
            'a',
            'mit',
            '„mit“ introduces the opponent („mit seinem Bruder“), not the topic („die Aufgaben“).',
            '„mit“ steht vor der Person, mit der man streitet, nicht vor dem Thema.',
          ],
          [
            'b',
            'um',
            'Although „streiten um“ exists for fighting over a prize/toy, everyday arguing over a topic is „streiten über“ (or „wegen“).',
            'Für alltägliche Diskussionsthemen steht im Standard-B1 „sich streiten über“ („um“ eher bei Besitz/Geld).',
          ],
          [
            'c',
            'auf',
            '„auf“ is incorrect with „streiten“.',
            '„auf“ ist bei „streiten“ falsch.',
          ],
          [
            'd',
            'über',
            'Correct: „sich streiten (mit + Dat.) über + Akkusativ“ (topic of argument).',
            'Richtig: Streitpunkt/Thema steht mit „über + Akkusativ“ (oder „wegen“).',
          ],
        ],
        correct: 'd',
        shortDe: 'sich streiten mit + Dat. (Person) über + Akk. (Thema).',
        shortEn: 'sich streiten über + Acc. (= to argue about a topic).',
        ruleDe:
          'Wie bei „sprechen/diskutieren“: Partner = „mit + Dat.“, Thema = „über + Akk.“ („über die Hausarbeit streiten“).',
        ruleEn:
          'Follows the communication rule: partner takes „mit + Dat.“, argument topic takes „über + Acc.“.',
      }),
      multiItem({
        num: 15,
        id: 'v4-15',
        term: 'verstehen',
        posDe: 'Verb',
        sentenceDe:
          'Was versteht man eigentlich unter dem Begriff „Work-Life-Balance“?',
        sentenceEn:
          'What is actually meant by the term "work-life balance"?',
        options: [
          [
            'a',
            'to hear acoustic speech clearly',
            'Hearing clearly is simple „etwas verstehen“, whereas „unter + Dativ verstehen“ asks for a definition.',
            'Akustisch hören wäre ohne „unter“; „unter einem Begriff verstehen“ fragt nach der Definition!',
          ],
          [
            'b',
            'to get along well with someone',
            'Getting along with people is „sich verstehen mit + Dat.“.',
            'Mit jemandem harmonieren heißt „sich gut mit jemandem verstehen“.',
          ],
          [
            'c',
            'to mean by / define as (unter)',
            'Correct: „unter X (etwas) verstehen“ = what people mean by a word or concept.',
            'Richtig: „etwas unter einem Begriff verstehen“ bedeutet „definieren als / damit meinen“.',
          ],
          [
            'd',
            'to sympathize with feelings',
            'Empathy/sympathy is „jemanden verstehen / Verständnis haben“.',
            'Mitgefühl passt nicht zur Konstruktion „unter dem Begriff“.',
          ],
        ],
        correct: 'c',
        shortDe: '„unter einem Begriff verstehen“ = to mean by / understand a term as.',
        shortEn: '“verstehen unter” = to mean by / define as.',
        tipDe:
          'Drei häufige B1-Formen von „verstehen“: (1) akustisch/inhaltlich verstehen, (2) sich gut verstehen mit (get along), (3) verstehen unter + Dat. (mean by).',
        tipEn:
          'Notice the pattern „unter [term] verstehen“ (= define / mean by), very frequent in B1 Reading & discussions.',
        meanings: [
          ['to mean by / define (unter + Dat.)', 'definieren als', 'Jeder versteht etwas anderes unter Erfolg.'],
          ['to get along with (sich verstehen mit)', 'gut auskommen mit', 'Zum Glück verstehe ich mich super mit meinen Nachbarn.'],
          ['to understand / comprehend', 'begreifen / akustisch hören', 'Können Sie das bitte langsamer wiederholen? Ich habe Sie nicht verstanden.'],
        ],
      }),
      multiItem({
        num: 16,
        id: 'v4-16',
        term: 'treffen',
        posDe: 'Verb',
        sentenceDe:
          'Bevor wir die neue Wohnung mieten, müssen wir als Familie eine gemeinsame Entscheidung treffen.',
        sentenceEn:
          'Before we rent the new apartment, we have to make a joint decision as a family.',
        options: [
          [
            'a',
            'to meet up with someone',
            'Meeting friends is „sich (mit jemandem) treffen“, whereas German pairs „Entscheidung“ with „treffen“ (= make)!',
            'Personen treffen heißt „meet“, aber bei „Entscheidung“ ist „treffen“ das feste Funktionsverb (= treffen / fällen)!',
          ],
          [
            'b',
            'to make (a decision / choice / preparation)',
            'Correct: „eine Entscheidung / Wahl / Maßnahme treffen“ means to make or take one (never „machen“!).',
            'Richtig: Festes Funktionsverb: „eine Entscheidung treffen“ = to make a decision (nicht „machen“!).',
          ],
          [
            'c',
            'to hit a ball or target',
            'Hitting a target applies to sports/arrows, not a decision.',
            'Den Ball/das Ziel treffen passt zum Sport, nicht zu einer Entscheidung.',
          ],
          [
            'd',
            'to hurt emotionally / strike hard',
            'Being emotionally hit is „Das hat mich hart getroffen“.',
            'Emotional betroffen sein passt hier nicht zum Objekt „Entscheidung“.',
          ],
        ],
        correct: 'b',
        shortDe: '„eine Entscheidung treffen“ = to make a decision (nicht „machen“!).',
        shortEn: '“eine Entscheidung treffen” = to make a decision.',
        tipDe:
          'Wichtige B1-Kollokation gegen Englisch-Fehler: Englisch „make a decision“, aber Deutsch immer „eine Entscheidung treffen“!',
        tipEn:
          'Stop saying „eine Entscheidung machen“! In B1 German it is always „eine Entscheidung treffen“.',
        meanings: [
          ['to make (a decision / arrangement)', 'entscheiden / vereinbaren', 'Wir haben schon alle Vorbereitungen getroffen.'],
          ['to meet someone', 'begegnen / verabredet sein', 'Am Nachmittag treffe ich meine Freundin im Café.'],
          ['to hit (a target)', 'ins Ziel gelangen', 'Der Stürmer hat leider nur den Pfosten getroffen.'],
        ],
      }),
      multiItem({
        num: 17,
        id: 'v4-17',
        term: 'tragen',
        posDe: 'Verb',
        sentenceDe:
          'Bei der Arbeit auf der Baustelle müssen alle Arbeiter aus Sicherheitsgründen einen Helm tragen.',
        sentenceEn:
          'When working on the construction site, all workers must wear a helmet for safety reasons.',
        options: [
          [
            'a',
            'to carry in one’s arms',
            'Carrying bags uses „eine Tasche tragen“, while clothing/helmets/glasses on the body mean "to wear".',
            'Taschen trägt man in der Hand; einen Helm/eine Brille/Kleidung „trägt“ man am Körper (= wear)!',
          ],
          [
            'b',
            'to wear (clothes, helmet, glasses)',
            'Correct: German uses „tragen“ for both wearing clothes/accessories and carrying items.',
            'Richtig: Für Kleidung, Brille, Schuhe oder Helm heißt „tragen“ auf Englisch „to wear“.',
          ],
          [
            'c',
            'to bear (costs / responsibility)',
            'Bearing costs/responsibility fits „Verantwortung / Kosten tragen“.',
            'Kosten/Verantwortung tragen passt hier nicht zu „Helm“.',
          ],
          [
            'd',
            'to repair / fix',
            'Repairing is „reparieren“.',
            'Reparieren heißt „to repair“.',
          ],
        ],
        correct: 'b',
        shortDe: '„einen Helm / eine Brille tragen“ = to wear (Kleidung/Accessoires).',
        shortEn: '“tragen” here = to wear (clothes, glasses, helmet).',
        tipDe:
          'Drei Hauptbedeutungen von „tragen“: (1) wear („einen Mantel tragen“), (2) carry („den Koffer tragen“), (3) bear („die Verantwortung/Kosten tragen“).',
        tipEn:
          '„tragen“ covers both “wear” (glasses, suit, helmet) and “carry” (luggage), plus abstract “bear responsibility/costs”.',
        meanings: [
          ['to wear (clothes / glasses / helmet)', 'am Körper haben', 'Im Büro trägt sie meistens eine dunkle Jacke.'],
          ['to carry', 'hochheben & bewegen', 'Hilfst du mir, die Einkaufstaschen hochzutragen?'],
          ['to bear (responsibility / costs)', 'auf sich nehmen', 'Wer trägt eigentlich das Risiko?'],
        ],
      }),
      multiItem({
        num: 18,
        id: 'v4-18',
        term: 'rechnen',
        posDe: 'Verb',
        sentenceDe:
          'Während der Ferienzeit muss man am Flughafen mit deutlich längeren Wartezeiten rechnen.',
        sentenceEn:
          'During the holiday season, one must expect significantly longer waiting times at the airport.',
        options: [
          [
            'a',
            'to do math / calculate sums',
            'Doing arithmetic uses standalone „rechnen“ („Im Kopf rechnen“), whereas „rechnen mit“ means expect!',
            'Mathematisch rechnen wäre ohne „mit“; „rechnen mit + Dat.“ bedeutet erwarten / einkalkulieren!',
          ],
          [
            'b',
            'to expect / anticipate / count on (mit)',
            'Correct: „rechnen mit + Dativ“ means to expect something to happen (like delays, rain, or help).',
            'Richtig: „mit etwas rechnen“ bedeutet „etwas erwarten / darauf vorbereitet sein“.',
          ],
          [
            'c',
            'to pay the check / settle the bill',
            'Settling the restaurant bill is „abrechnen / zahlen“.',
            'Die Rechnung bezahlen wäre „bezahlen / abrechnen“.',
          ],
          [
            'd',
            'to take revenge on someone',
            'Taking revenge is „sich rächen“ (completely different verb!).',
            'Rache nehmen wäre „sich rächen“.',
          ],
        ],
        correct: 'b',
        shortDe: '„mit längeren Wartezeiten rechnen“ = to expect / count on delays.',
        shortEn: '“rechnen mit” = to expect / anticipate.',
        tipDe:
          'Sehr häufig in Durchsagen und Nachrichtentexten: „Mit Regen / Stau / Verspätungen rechnen“ = expect rain/traffic/delays!',
        tipEn:
          'Huge B1 Listening & Reading expression: „mit + Dat. rechnen“ = to expect (e.g. weather, traffic, problems) or count on a friend!',
        meanings: [
          ['to expect / anticipate (mit + Dat.)', 'erwarten / einkalkulieren', 'Morgen müssen wir wieder mit Regen rechnen.'],
          ['to count on someone (mit + Dat.)', 'auf Hilfe zählen', 'Kann ich am Samstag bei dem Umzug mit dir rechnen?'],
          ['to calculate / do math', 'Mathematik machen', 'Ohne Taschenrechner dauert das Rechnen länger.'],
        ],
      }),
      multiItem({
        num: 19,
        id: 'v4-19',
        term: 'der Fall (Fälle)',
        posDe: 'Nomen',
        sentenceDe:
          'Im Falle eines medizinischen Notfalls sollten Sie sofort die Nummer 112 wählen.',
        sentenceEn:
          'In the event / case of a medical emergency, you should dial 112 immediately.',
        options: [
          [
            'a',
            'falling down / drop in price',
            'Although „der Fall“ from „fallen“ can mean drop/fall (e.g. Wasserfall), „im Falle eines Notfalls“ means situation/event.',
            '„Der Fall“ von „fallen“ meint Sturz/Rückgang, aber „im Falle“ heißt „in the event / case“.',
          ],
          [
            'b',
            'autumn season',
            'False friend from American English! Autumn in German is ALWAYS „der Herbst“, never „Fall“.',
            'Falscher Freund aus dem Amerikanischen! Die Jahreszeit heißt „der Herbst“, nie „Fall“!',
          ],
          [
            'c',
            'trap / snare',
            'Trap is „die Falle“ (feminine with final „-e“!).',
            'Trap heißt „die Falle“ (feminin mit -e).',
          ],
          [
            'd',
            'case / situation / eventuality',
            'Correct: „der Fall“ = specific case, instance, or eventuality („auf jeden Fall / im Fall“).',
            'Richtig: „der Fall“ bedeutet „Situation / Fall“ (wie in „auf keinen Fall“, „auf jeden Fall“).',
          ],
        ],
        correct: 'd',
        shortDe: '„im Falle ...“ = in the case / event of (nie autumn = Herbst!).',
        shortEn: '“der Fall” here = case / situation / eventuality.',
        tipDe:
          'Top-B1-Ausdrücke: „auf jeden Fall“ (definitely), „auf keinen Fall“ (no way), „für den Fall, dass“ (in case). Und Vorsicht: „autumn“ heißt immer „der Herbst“!',
        tipEn:
          'Remember: US English “fall” (season) is NEVER „Fall“ in German — always „Herbst“! „Fall“ = case or physical drop.',
        meanings: [
          ['case / instance / event', 'Situation / Vorfall', 'Für den Fall einer Absage informieren wir Sie rechtzeitig.'],
          ['definitely / under no circumstances', 'auf jeden / keinen Fall', 'Auf keinen Fall darfst du den Termin vergessen!'],
          ['fall / drop', 'Sturz / Sinken', 'Der plötzliche Fall der Temperaturen überraschte alle.'],
        ],
      }),
      multiItem({
        num: 20,
        id: 'v4-20',
        term: 'die Wahl (-en)',
        posDe: 'Nomen',
        sentenceDe:
          'Weil alle Hotels im Zentrum ausgebucht waren, blieb uns leider keine andere Wahl.',
        sentenceEn:
          'Because all hotels in the center were fully booked, we unfortunately had no other choice.',
        options: [
          [
            'a',
            'choice / option',
            'Correct: „keine Wahl haben“ / „eine gute Wahl treffen“ refers to personal decision/choice.',
            'Richtig: „keine Wahl haben“ heißt „keine andere Möglichkeit / Entscheidung haben“.',
          ],
          [
            'b',
            'political election',
            '„Bundestagswahl“ means election (same German noun!), but here it refers to booking a hotel.',
            '„Wahl“ bedeutet in der Politik „Election“, im Satz geht es aber um Hotelbuchung.',
          ],
          [
            'c',
            'whale (sea animal)',
            'Whale is spelled without „h“: „der Wal“.',
            'Verwechslung: Das Meerestier heißt „der Wal“ (ohne h).',
          ],
          [
            'd',
            'truth / reality',
            'Truth is „die Wahrheit“.',
            'Truth heißt „die Wahrheit“.',
          ],
        ],
        correct: 'a',
        shortDe: '„keine andere Wahl haben“ = to have no other choice (Politik: election).',
        shortEn: '“die Wahl” here = choice / option (in politics: election).',
        tipDe:
          '„die Wahl“ = choice („eine gute Wahl“) ODER election („zur Wahl gehen“). Verwandt mit „wählen“ (choose / vote / dial a number).',
        tipEn:
          'Verb „wählen“ shows all three senses too: choose an option, vote in an election, or dial a phone number!',
        meanings: [
          ['choice / option', 'Auswahl / Möglichkeit', 'Diese Jacke war wirklich eine gute Wahl.'],
          ['election / ballot', 'politische Abstimmung', 'Am Sonntag finden in unserer Stadt Kommunalwahlen statt.'],
        ],
      }),
    ],
  },

  {
    id: 'vocab-05',
    orderNumber: 5,
    cefrLevel: 'B1',
    titleDe: 'B1 Wortschatz 5 · Gesundheit, Umwelt & Gefahr',
    titleEn: 'B1 Vocabulary 5 · Health, Environment & Risk',
    themeDe: 'Prävention, Warnsignale & Medizin/Alltag',
    themeEn: 'Prevention verbs, vor/unter/mit prepositions & health/daily polysemy',
    descriptionDe:
      'Trainiert wichtige Verben (vermeiden vs. verhindern, zunehmen vs. abnehmen), Gesundheit/Schutz-Präpositionen (vor, unter, für) sowie fehlen, Mittel & verdienen.',
    descriptionEn:
      'Practises high-frequency health & environment words (vermeiden vs. verhindern, zunehmen/abnehmen), fear/protection prepositions, and multi-meaning fehlen, schlagen, Mittel & fallen.',
    recommendedMinutes: 15,
    passThreshold: 12,
    questions: [
      meaningItem({
        num: 1,
        id: 'v5-01',
        term: 'vermeiden',
        posDe: 'Verb',
        sentenceDe:
          'Um Stress am Morgen zu vermeiden, bereite ich meine Tasche schon am Abend vorher vor.',
        sentenceEn:
          'To avoid stress in the morning, I already prepare my bag the evening before.',
        options: [
          [
            'a',
            'to avoid / steer clear of',
            'Correct: „vermeiden“ means consciously staying away from something undesirable.',
            'Richtig: „vermeiden“ bedeutet, etwas Unangenehmem bewusst aus dem Weg gehen (= to avoid).',
          ],
          [
            'b',
            'to rent out an apartment',
            'Renting out is „vermieten“ (don’t confuse „vermeiden“ vs „vermieten“!).',
            'Wohnungen vermieten heißt „vermieten“, nicht „vermeiden“!',
          ],
          [
            'c',
            'to suspect / presume',
            'Suspecting is „vermuten“.',
            'Vermuten heißt „to presume / suspect“.',
          ],
          [
            'd',
            'to miss a person',
            'Missing someone is „vermissen“.',
            'Vermissen heißt „to miss“.',
          ],
        ],
        correct: 'a',
        shortDe: '„vermeiden“ = to avoid (Stress, Fehler, Plastikmüll vermeiden).',
        shortEn: '“vermeiden” = to avoid.',
        tipDe:
          'Vergleiche: „vermeiden“ = etwas (eigenes Risiko) meiden (avoid); „verhindern“ = verhindern, dass etwas passiert (prevent).',
        tipEn:
          'Compare „vermeiden“ (avoid — e.g. mistakes, stress, plastic) vs. „verhindern“ (prevent — e.g. an accident).',
      }),
      meaningItem({
        num: 2,
        id: 'v5-02',
        term: 'verhindern',
        posDe: 'Verb',
        sentenceDe:
          'Durch das schnelle Eingreifen der Feuerwehr konnte ein größerer Brand verhindert werden.',
        sentenceEn:
          'Through the fast intervention of the fire brigade, a larger fire could be prevented.',
        options: [
          [
            'a',
            'to decrease / reduce gradually',
            'Reducing gradually is „verringern / reduzieren“.',
            'Verringern bedeutet „reduzieren“, nicht „verhindern“.',
          ],
          [
            'b',
            'to prevent / stop from happening',
            'Correct: „verhindern“ means making it impossible for something bad to happen.',
            'Richtig: „verhindern“ heißt, aktiv dafür sorgen, dass etwas nicht passiert (= to prevent).',
          ],
          [
            'c',
            'to change completely',
            'Changing completely is „verändern“.',
            'Verändern bedeutet „to change“.',
          ],
          [
            'd',
            'to handicap / block a person',
            'Hindering/obstructing a person or traffic is „behindern“ (with „be-“).',
            'Achtung Vorsilbe: „behindern“ = obstruct/hinder, „verhindern“ = prevent!',
          ],
        ],
        correct: 'b',
        shortDe: '„verhindern“ = to prevent (vs. behindern = obstruct).',
        shortEn: '“verhindern” = to prevent / stop from happening.',
        tipDe:
          'Präfix-Paar: „einen Unfall verhindern“ (prevent it entirely) vs. „den Verkehr behindern“ (slow down/obstruct traffic).',
        tipEn:
          'Prefix contrast: „verhindern“ (stop an event altogether) vs. „behindern“ (block/obstruct movement).',
      }),
      meaningItem({
        num: 3,
        id: 'v5-03',
        term: 'zunehmen',
        posDe: 'Verb',
        sentenceDe:
          'In den letzten Jahren hat der Radverkehr in vielen deutschen Städten deutlich zugenommen.',
        sentenceEn:
          'In recent years, bicycle traffic has increased significantly in many German cities.',
        options: [
          [
            'a',
            'to accept an invitation',
            'Accepting is „annehmen“ (another „-nehmen“ verb!).',
            'Ein Angebot/eine Einladung annehmen heißt „annehmen“!',
          ],
          [
            'b',
            'to take along on a trip',
            'Taking along is „mitnehmen“.',
            'Etwas mitführen heißt „mitnehmen“.',
          ],
          [
            'c',
            'to increase / grow (or gain weight)',
            'Correct: „zunehmen“ means growing in number/intensity — or gaining body weight.',
            'Richtig: „zunehmen“ bedeutet „mehr/stärker werden“ (und bei Personen: Gewicht zulegen).',
          ],
          [
            'd',
            'to take part in an event',
            'Taking part is „teilnehmen“.',
            'Teilnehmen heißt „to participate“.',
          ],
        ],
        correct: 'c',
        shortDe: '„zunehmen“ = to increase / rise / gain weight.',
        shortEn: '“zunehmen” = to increase / gain weight.',
        tipDe:
          'Wichtige Gegenteile im Leseverstehen: „zunehmen“ (increase / gain weight) ↔ „abnehmen“ (decrease / lose weight)!',
        tipEn:
          'Antonym pair essential for B1 charts & health articles: „zunehmen“ (go up) ↔ „abnehmen“ (go down).',
        contrast: [
          ['to increase / gain weight', 'zunehmen', 'Der Online-Handel nimmt weiter zu.'],
          ['to decrease / lose weight', 'abnehmen', 'Er hat fünf Kilo abgenommen.'],
        ],
      }),
      meaningItem({
        num: 4,
        id: 'v5-04',
        term: 'abnehmen',
        posDe: 'Verb',
        sentenceDe:
          'Mit mehr Bewegung im Alltag und gesünderem Essen möchte Stefan ein paar Kilo abnehmen.',
        sentenceEn:
          'With more daily exercise and healthier food, Stefan wants to lose a few kilos.',
        options: [
          [
            'a',
            'to borrow / take away',
            'Taking away from someone is „wegnehmen“.',
            'Etwas wegnehmen wäre „wegnehmen“.',
          ],
          [
            'b',
            'to answer the phone immediately',
            'Although you can „das Telefon abnehmen“ (= pick up the phone), „ein paar Kilo abnehmen“ means lose weight!',
            '„Ans Telefon gehen“ geht bei „Telefon abnehmen“, aber mit „Kilo“ heißt es abnehmen (lose weight)!',
          ],
          [
            'c',
            'to assume / suppose',
            'Assuming is „annehmen“.',
            'Vermuten/annehmen heißt „annehmen“.',
          ],
          [
            'd',
            'to lose weight / decrease',
            'Correct: „abnehmen“ means dropping in weight, temperature, or quantity.',
            'Richtig: „abnehmen“ = an Gewicht verlieren oder zahlenmäßig weniger werden.',
          ],
        ],
        correct: 'd',
        shortDe: '„abnehmen“ = to lose weight / decrease.',
        shortEn: '“abnehmen” = to lose weight / decrease.',
        tipDe:
          'Neben „Gewicht verlieren / sinken“ bedeutet „abnehmen“ je nach Kontext auch „den Hörer abnehmen“ (pick up the phone) oder „etwas von der Wand abnehmen“ (take down).',
        tipEn:
          '„ein paar Kilo abnehmen“ = lose weight; „das Interesse nimmt ab“ = interest decreases.',
      }),
      meaningItem({
        num: 5,
        id: 'v5-05',
        term: 'verbessern',
        posDe: 'Verb',
        sentenceDe:
          'Wenn man regelmäßig deutsche Hörbücher hört, kann man sein Hörverständnis schnell verbessern.',
        sentenceEn:
          'If you regularly listen to German audiobooks, you can quickly improve your listening comprehension.',
        options: [
          [
            'a',
            'to improve / make better',
            'Correct: Built from „besser“ -> make better or correct mistakes.',
            'Richtig: Von „besser“ -> besser machen / optimieren.',
          ],
          [
            'b',
            'to forbid / prohibit',
            'Prohibiting is „verbieten“.',
            'Verbieten heißt „to forbid“.',
          ],
          [
            'c',
            'to promise solemnly',
            'Promising is „versprechen“.',
            'Versprechen heißt „to promise“.',
          ],
          [
            'd',
            'to spend (time or money)',
            'Spending is „verbringen“ (time) or „ausgeben“ (money).',
            'Ausgeben / verbringen haben nichts mit „besser“ zu tun.',
          ],
        ],
        correct: 'a',
        shortDe: '„verbessern“ = to improve (Gegenteil: verschlechtern).',
        shortEn: '“verbessern” = to improve (opposite: „verschlechtern“).',
        tipDe:
          'Aus Komparativen gebaute Verben: besser -> verbessern (improve); schlechter -> verschlechtern (worsen); größer -> vergrößern (enlarge).',
        tipEn:
          'Pattern from comparatives: „besser“ -> „verbessern“ (improve), „schlechter“ -> „verschlechtern“ (worsen).',
      }),
      meaningItem({
        num: 6,
        id: 'v5-06',
        term: 'vorsichtig',
        posDe: 'Adjektiv / Adverb',
        sentenceDe:
          'Auf dem nassen Kopfsteinpflaster sollten Radfahrer besonders vorsichtig fahren.',
        sentenceEn:
          'On the wet cobblestones, cyclists should ride especially carefully.',
        options: [
          [
            'a',
            'careful / cautious',
            'Correct: Literally "looking ahead" (vor + Sicht) -> careful, attentive to danger.',
            'Richtig: „vorsichtig“ = aufmerksam / behutsam (um Gefahren zu vermeiden).',
          ],
          [
            'b',
            'expected / predictable',
            'Predictable is „vorhersehbar / voraussichtlich“.',
            'Voraussichtlich heißt „expected / likely“.',
          ],
          [
            'c',
            'reckless / hasty',
            'Reckless is „unvorsichtig / leichtsinnig“ (exact opposite!).',
            'Leichtsinnig ist genau das Gegenteil („unvorsichtig“).',
          ],
          [
            'd',
            'clear / transparent',
            'Clear/transparent is „durchsichtig / klar“.',
            'Durchsichtig heißt „transparent“.',
          ],
        ],
        correct: 'a',
        shortDe: '„vorsichtig“ = careful / cautious („Vorsicht!“ = Watch out!).',
        shortEn: '“vorsichtig” = careful / cautious.',
        tipDe:
          'Steckt im Warnschild „Vorsicht!“ (= Caution/Careful!). Gegenteil: „unvorsichtig“ (careless).',
        tipEn:
          'Related to the sign „Vorsicht!“ (Caution!). Opposite: „unvorsichtig“ (careless/reckless).',
      }),
      meaningItem({
        num: 7,
        id: 'v5-07',
        term: 'gefährlich',
        posDe: 'Adjektiv',
        sentenceDe:
          'Ohne Winterreifen bei Eis zu fahren, ist im Straßenverkehr extrem gefährlich.',
        sentenceEn:
          'Driving on ice without winter tires is extremely dangerous in road traffic.',
        options: [
          [
            'a',
            'careful / safe',
            'Safe is „sicher / ungefährlich“ (opposite meaning).',
            'Sicher ist genau das Gegenteil („ungefährlich“).',
          ],
          [
            'b',
            'detailed / thorough',
            'Detailed is „ausführlich“.',
            'Ausführlich hat mit Gefahr nichts zu tun.',
          ],
          [
            'c',
            'likely / probable',
            'Probable is „wahrscheinlich“.',
            'Wahrscheinlich heißt „probable“.',
          ],
          [
            'd',
            'dangerous / hazardous',
            'Correct: From „die Gefahr“ (= danger) -> posing risk or danger.',
            'Richtig: Von „die Gefahr“ -> riskant / mit Risiko verbunden (= dangerous).',
          ],
        ],
        correct: 'd',
        shortDe: '„gefährlich“ = dangerous (Nomen: die Gefahr, Gegenteil: ungefährlich).',
        shortEn: '“gefährlich” = dangerous (from „die Gefahr“).',
        tipDe:
          'Wortfamilie: die Gefahr (danger), gefährlich (dangerous), ungefährlich (harmless), gefährden (to endanger).',
        tipEn:
          'Note how „fahren“ (to go/travel) sits inside „Gefahr“ — originally meaning peril along the journey!',
      }),
      meaningItem({
        num: 8,
        id: 'v5-08',
        term: 'notwendig',
        posDe: 'Adjektiv',
        sentenceDe:
          'Für diese Baustelle ist eine spezielle Genehmigung unbedingt notwendig.',
        sentenceEn:
          'For this construction site, a special permit is absolutely necessary.',
        options: [
          [
            'a',
            'necessary / essential',
            'Correct: Synonym for „nötig / erforderlich“ (= needed, unavoidable).',
            'Richtig: Synonym für „erforderlich / nötig“ (= unbedingt gebraucht).',
          ],
          [
            'b',
            'noteworthy / remarkable',
            'Noteworthy/remarkable is „bemerkenswert“ (false association with English "note").',
            'Bemerkenswert heißt „bemerkenswert“ – „not-“ kommt von „die Not“ (need)!',
          ],
          [
            'c',
            'optional / voluntary',
            'Optional/voluntary is „freiwillig / optional“ (opposite).',
            'Optional / freiwillig ist das Gegenteil.',
          ],
          [
            'd',
            'temporary / provisional',
            'Provisional is „vorläufig“.',
            'Vorläufig heißt „provisional“.',
          ],
        ],
        correct: 'a',
        shortDe: '„notwendig“ = necessary / required (Synonym: nötig, erforderlich).',
        shortEn: '“notwendig” = necessary / essential.',
        tipDe:
          'Steckt im Wort „Not“ (= urgent need): „notwendig“ = was die Not wendet -> absolut nötig (synonym: erforderlich).',
        tipEn:
          'Don’t link „not-“ with English “note”! It comes from „die Not“ (need), so „notwendig“ = necessary.',
      }),
      verbPrepItem({
        num: 9,
        id: 'v5-09',
        term: 'Angst haben',
        sentenceDe:
          'Mein kleiner Neffe hat ein bisschen Angst ___ großen Hunden.',
        sentenceEn: 'My little nephew is a bit afraid of big dogs.',
        options: [
          [
            'a',
            'von',
            'English interference ("afraid of"): German uses „vor + Dativ“ for fear/danger, not „von“!',
            'Englische Interferenz („afraid of“): Bei Angst benutzt man im Deutschen „vor“, nie „von“!',
          ],
          [
            'b',
            'vor',
            'Correct: „Angst haben vor + Dativ“ (großen Hunden / der Prüfung).',
            'Richtig: „Angst haben vor + Dativ“ (Wovor? – vor großen Hunden).',
          ],
          [
            'c',
            'über',
            '„Angst über“ is incorrect.',
            '„über“ passt nicht zu „Angst haben“.',
          ],
          [
            'd',
            'gegen',
            '„gegen“ does not go with „Angst haben“.',
            '„gegen“ ist bei „Angst haben“ falsch.',
          ],
        ],
        correct: 'b',
        shortDe: 'Angst haben vor + Dativ (= to be afraid of).',
        shortEn: 'Angst haben vor + Dative (= to be afraid of).',
        ruleDe:
          'Alle Wörter rund um Gefahr und Furcht nutzen „vor + Dativ“: Angst haben vor, sich fürchten vor, warnen vor, schützen vor!',
        ruleEn:
          'All fear/danger/protection phrases take „vor + Dative“: Angst haben vor, warnen vor, schützen vor.',
      }),
      verbPrepItem({
        num: 10,
        id: 'v5-10',
        term: 'warnen',
        sentenceDe:
          'Die Polizei warnt alle Wanderer ___ dem starken Schneefall in den Bergen.',
        sentenceEn:
          'The police are warning all hikers about the heavy snowfall in the mountains.',
        options: [
          [
            'a',
            'über',
            'English "warn about" tricks many learners — German takes „vor + Dativ“!',
            'Englisch „warn about“ verführt zu „über“ – im Deutschen heißt es „warnen vor + Dat.“!',
          ],
          [
            'b',
            'gegen',
            '„gegen“ does not pair with „warnen“.',
            '„gegen“ ist bei „warnen“ falsch.',
          ],
          [
            'c',
            'vor',
            'Correct: „jemanden warnen vor + Dativ“ („dem starken Schneefall“).',
            'Richtig: „jemanden warnen vor + Dativ“ (Wovor? – vor dem Schneefall).',
          ],
          [
            'd',
            'für',
            '„für“ is incorrect here.',
            '„für“ passt nicht.',
          ],
        ],
        correct: 'c',
        shortDe: 'warnen vor + Dativ (= to warn about/against).',
        shortEn: 'warnen vor + Dative (= to warn of/about).',
        ruleDe:
          'Gefahren-Regel: „vor + Dativ“ („vor dem Schneefall“, maskulin „der Schneefall“ -> Dativ „dem“).',
        ruleEn:
          'Same danger rule: „warnen vor + Dative“ („vor dem Schneefall“).',
      }),
      verbPrepItem({
        num: 11,
        id: 'v5-11',
        term: 'schützen',
        sentenceDe:
          'Eine gute Sonnencreme schützt die Haut zuverlässig ___ einem Sonnenbrand.',
        sentenceEn:
          'A good sunscreen reliably protects the skin against sunburn.',
        options: [
          [
            'a',
            'gegen',
            'In everyday ads „gegen“ is occasionally heard, yet standard B1 grammar expects „schützen vor + Dativ“ (note Dativ „einem“!).',
            'Achtung Kasus! Hier steht der Dativ „einem Sonnenbrand“ – „gegen“ verlangt Akkusativ („einen“), „vor“ verlangt Dativ („einem“)!',
          ],
          [
            'b',
            'von',
            '„schützen von“ is ungrammatical.',
            '„von“ passt nicht zu „schützen“.',
          ],
          [
            'c',
            'für',
            '„für“ is wrong after „schützen“.',
            '„für“ ist falsch.',
          ],
          [
            'd',
            'vor',
            'Correct: Both the verb collocation and the Dative „einem Sonnenbrand“ point cleanly to „vor“.',
            'Richtig: „schützen vor + Dativ“ („vor einem Sonnenbrand“).',
          ],
        ],
        correct: 'd',
        shortDe: 'schützen vor + Dativ („vor einem Sonnenbrand“).',
        shortEn: 'schützen vor + Dative (= protect against/from).',
        ruleDe:
          'Doppelter Hinweis im Satz: Erstens das Verb „schützen vor“, zweitens der Dativ „einem Sonnenbrand“ (gegen würde Akkusativ „einen“ brauchen!).',
        ruleEn:
          'Two clues confirm „vor“: fixed verb „schützen vor“ AND the Dative ending „einem“ („gegen“ would require Accusative „einen“).',
      }),
      verbPrepItem({
        num: 12,
        id: 'v5-12',
        term: 'leiden',
        sentenceDe:
          'Viele Großstadtbewohner leiden besonders im Sommer ___ dem starken Straßenlärm.',
        sentenceEn:
          'Many big-city residents suffer from heavy street noise, especially in summer.',
        options: [
          [
            'a',
            'über',
            '„leiden über“ does not exist in German.',
            '„über“ gibt es bei „leiden“ nicht.',
          ],
          [
            'b',
            'unter',
            'Correct: Stress, heat, noise, or poverty use „leiden unter + Dativ“ (cf. illness -> „leiden an“).',
            'Richtig: Bei äußeren Belastungen (Lärm, Hitze, Stress) sagt man „leiden unter + Dativ“.',
          ],
          [
            'c',
            'von',
            'English interference ("suffer from"): German never uses „von“ with „leiden“.',
            'Englische Interferenz („suffer from“): Man sagt nie „leiden von“!',
          ],
          [
            'd',
            'für',
            '„für“ is incorrect here.',
            '„für“ passt hier nicht.',
          ],
        ],
        correct: 'b',
        shortDe: 'leiden unter + Dativ (Lärm, Hitze, Stress) vs. an (Krankheit).',
        shortEn: 'leiden unter + Dative (circumstances like noise/stress) vs. an (illness).',
        ruleDe:
          'Feine Unterscheidung: „leiden unter + Dat.“ (Lärm, Stress, Einsamkeit), „leiden an + Dat.“ (einer Krankheit/Allergie) — nie „von“!',
        ruleEn:
          'Never copy English “from”: use „leiden unter + Dat.“ for stress/noise/situations, or „leiden an + Dat.“ for an illness.',
        contrast: [
          ['suffer from (noise, stress, heat)', 'leiden unter + Dat.', 'Die Natur leidet unter der Trockenheit.'],
          ['suffer from (an illness/allergy)', 'leiden an + Dat.', 'Mein Bruder leidet an einer Pollenallergie.'],
        ],
      }),
      verbPrepItem({
        num: 13,
        id: 'v5-13',
        term: 'sorgen',
        sentenceDe:
          'Als einzige Tochter sorgt Anna schon seit Jahren ___ ihre kranke Großmutter.',
        sentenceEn:
          'As an only daughter, Anna has been caring / providing for her sick grandmother for years.',
        options: [
          [
            'a',
            'um',
            'Reflexive „sich sorgen um“ = to worry about; non-reflexive „sorgen für“ = to care/provide for!',
            'Vorsicht! „sich sorgen um“ = Angst/Sorgen haben; hier ohne „sich“: „sorgen für“ = sich kümmern / versorgen!',
          ],
          [
            'b',
            'für',
            'Correct: Non-reflexive „sorgen für + Akkusativ“ means to care for, provide for, or ensure.',
            'Richtig: Ohne „sich“ bedeutet „sorgen für + Akkusativ“ „für jemanden da sein / versorgen“.',
          ],
          [
            'c',
            'über',
            '„sorgen über“ is ungrammatical.',
            '„über“ passt nicht zu „sorgen“.',
          ],
          [
            'd',
            'auf',
            '„sorgen auf“ is incorrect.',
            '„auf“ ist falsch.',
          ],
        ],
        correct: 'b',
        shortDe: 'sorgen für + Akkusativ (= care/provide for) vs. sich sorgen um (= worry).',
        shortEn: 'sorgen für + Accusative (= care/provide for).',
        ruleDe:
          'Merkunterschied: „sorgen für + Akk.“ (ohne „sich“) = betreuen/verpflegen/ermöglichen; „sich sorgen um + Akk.“ = Sorgen/Angst haben.',
        ruleEn:
          'Watch for „sich“! „sorgen für + Acc.“ = care/provide for or make sure; „sich sorgen um + Acc.“ = worry about.',
        contrast: [
          ['care / provide for', 'sorgen für + Akk.', 'Musik sorgt auf der Party für gute Stimmung.'],
          ['worry about', 'sich sorgen um + Akk.', 'Die Eltern sorgen sich um die Gesundheit ihres Kindes.'],
        ],
      }),
      verbPrepItem({
        num: 14,
        id: 'v5-14',
        term: 'aufhören',
        sentenceDe:
          'Aus gesundheitlichen Gründen hat mein Vater endlich ___ dem Rauchen aufgehört.',
        sentenceEn:
          'For health reasons, my father finally quit smoking.',
        options: [
          [
            'a',
            'von',
            '„aufhören von“ is wrong; German uses „mit“.',
            '„von“ ist bei „aufhören“ falsch.',
          ],
          [
            'b',
            'an',
            '„an“ does not pair with „aufhören“.',
            '„an“ passt nicht zu „aufhören“.',
          ],
          [
            'c',
            'mit',
            'Correct: „aufhören mit + Dativ“ („dem Rauchen“).',
            'Richtig: „aufhören mit + Dativ“ (Womit? – mit dem Rauchen).',
          ],
          [
            'd',
            'zu',
            '„zu“ only precedes an infinitive („hat aufgehört zu rauchen“), NOT a noun „dem Rauchen“!',
            '„zu“ steht nur vor dem Infinitiv („zu rauchen“), vor einem Nomen („dem Rauchen“) steht „mit“!',
          ],
        ],
        correct: 'c',
        shortDe: 'aufhören mit + Dativ (= to stop doing something).',
        shortEn: 'aufhören mit + Dative (= to quit / stop).',
        ruleDe:
          '„aufhören mit + Dativ“ steht vor Nomen („mit der Arbeit / mit dem Rauchen“), während vor Verben „zu + Infinitiv“ steht („hört auf zu rauchen“).',
        ruleEn:
          'Before a noun („dem Rauchen“), always use „aufhören mit + Dat.“. Before an action verb, use „zu + Infinitive“.',
      }),
      multiItem({
        num: 15,
        id: 'v5-15',
        term: 'fehlen',
        posDe: 'Verb',
        sentenceDe:
          '„Guten Tag, Herr König, was fehlt Ihnen denn heute?“ – „Ich habe seit gestern starke Halsschmerzen und Fieber.“',
        sentenceEn:
          '“Hello Mr. König, what is wrong with you today?” — “I have had a bad sore throat and fever since yesterday.”',
        options: [
          [
            'a',
            'to miss someone emotionally',
            '„Du fehlst mir!“ means "I miss you", whereas a doctor asking „Was fehlt Ihnen?“ asks about symptoms.',
            '„Du fehlst mir“ = I miss you; die Ärztin fragt hier nach Krankheitssymptomen!',
          ],
          [
            'b',
            'to be absent from class or work',
            '„im Unterricht fehlen“ means to be absent, not what a patient says during a checkup.',
            '„im Kurs fehlen“ = abwesend sein; im Arztzimmer fragt man „Was tut weh / Was fehlt Ihnen?“',
          ],
          [
            'c',
            'to fail a test',
            'False friend with English "fail"! Failing an exam is „durchfallen“.',
            'Falscher Freund! „Durchfallen“ (nicht „fehlen“) heißt to fail!',
          ],
          [
            'd',
            'to be wrong / ail someone (medical)',
            'Correct: In a doctor’s office, „Was fehlt Ihnen?“ is the standard way to ask what is wrong / what symptoms you have.',
            'Richtig: Beim Arzt bedeutet „Was fehlt Ihnen?“ „Welche Beschwerden / Schmerzen haben Sie?“',
          ],
        ],
        correct: 'd',
        shortDe: '„Was fehlt Ihnen?“ beim Arzt = What is wrong / what’s bothering you?',
        shortEn: '“fehlen” here = to be wrong with / ail (medical question).',
        tipDe:
          'Nie mit englisch „fail“ verwechseln! Vier wichtige Bedeutungen von „fehlen“: (1) fehlen beim Arzt, (2) nicht da sein (be missing/absent), (3) jdm. fehlen (I miss you).',
        tipEn:
          'Never confuse „fehlen“ with English “fail” (= „durchfallen“)! Notice how „fehlen“ changes meaning across doctor visits, missing items, and missing loved ones.',
        meanings: [
          ['to be wrong (health)', 'Beschwerden haben', 'Sag mir ehrlich, was dir fehlt.'],
          ['to be missing', 'nicht vorhanden sein', 'In diesem Text fehlen drei Wörter.'],
          ['to be absent', 'nicht anwesend sein', 'Heute fehlen zwei Schüler wegen Grippe.'],
          ['to miss someone (Dat.)', 'vermisst werden', 'Meine Heimat fehlt mir manchmal sehr.'],
        ],
      }),
      multiItem({
        num: 16,
        id: 'v5-16',
        term: 'schlagen',
        posDe: 'Verb',
        sentenceDe:
          'Als die Läuferin endlich ins Ziel kam, hat ihr Herz vor Aufregung ganz schnell geschlagen.',
        sentenceEn:
          'When the runner finally crossed the finish line, her heart was beating very fast from excitement.',
        options: [
          [
            'a',
            'to hit or punch violently',
            'Hitting/punching is literal violence, not how a runner’s heart moves.',
            'Gewaltsam hauen passt nicht zum Subjekt „ihr Herz“.',
          ],
          [
            'b',
            'to whip / beat cream or eggs',
            'Whipping cream („Sahne schlagen“) happens in baking, not after a race.',
            '„Sahne schlagen“ gehört in die Küche, nicht zum Herzschlag.',
          ],
          [
            'c',
            'to beat / throb (heart, pulse, clock)',
            'Correct: For a heart, pulse, or tower clock, „schlagen“ means to beat / strike.',
            'Richtig: Bei Herz oder Puls bedeutet „schlagen“ „pochen / klopfen“ (= to beat).',
          ],
          [
            'd',
            'to suggest an idea',
            'To suggest is „vorschlagen“ (with „vor-“!).',
            'Etwas empfehlen heißt „vorschlagen“ (mit „vor-“!).',
          ],
        ],
        correct: 'c',
        shortDe: '„das Herz schlägt“ = the heart beats.',
        shortEn: '“schlagen” here = to beat (of a heart / pulse).',
        tipDe:
          '„schlagen“ im Alltag: Herz schlägt (beat), Uhr schlägt 12 (strike 12), Sahne schlagen (whip cream), und „vorschlagen“ (suggest).',
        tipEn:
          'Core polysemy of „schlagen“: heart beats, clock strikes, whip cream — and remember the separable verb „vorschlagen“ (suggest)!',
        meanings: [
          ['to beat (heart / pulse)', 'pochen', 'Bei Stress schlägt das Herz oft schneller.'],
          ['to whip / beat (cream / eggs)', 'cremig rühren', 'Für den Kuchen müssen wir noch die Sahne schlagen.'],
          ['to strike (clock) / hit', 'erklingen / treffen', 'Um Mitternacht schlägt die Rathausuhr zwölfmal.'],
        ],
      }),
      multiItem({
        num: 17,
        id: 'v5-17',
        term: 'das Mittel (-)',
        posDe: 'Nomen',
        sentenceDe:
          'In der Apotheke habe ich mir ein pflanzliches Mittel gegen meinen Husten gekauft.',
        sentenceEn:
          'At the pharmacy, I bought myself a herbal remedy for my cough.',
        options: [
          [
            'a',
            'remedy / medication',
            'Correct: In medical or pharmacy contexts, „das Mittel“ (cf. „Arzneimittel / Hausmittel“) means remedy.',
            'Richtig: In der Apotheke oder gegen Krankheit heißt „Mittel“ „Medikament / Heilmittel“.',
          ],
          [
            'b',
            'average / midpoint',
            '„im Mittel“ (= on average) is mathematical/statistical, not sold in a pharmacy.',
            '„im Mittel“ bedeutet statistischer Durchschnitt, wird nicht gegen Husten verkauft.',
          ],
          [
            'c',
            'cleaning agent / detergent',
            'In supermarkets, „Spülmittel / Waschmittel“ is detergent, whereas a pharmacy sells cough remedies.',
            '„Putz-/Waschmittel“ ist Reinigung, hier geht es um Apotheke und Husten.',
          ],
          [
            'd',
            'financial resources / funds',
            'Plural „finanzielle Mittel“ means funding/resources.',
            '„finanzielle Mittel“ meint Geldmittel/Budget.',
          ],
        ],
        correct: 'a',
        shortDe: '„Mittel gegen Husten“ = remedy / medicine (wie in „Lebensmittel / Waschmittel“).',
        shortEn: '“das Mittel” here = remedy / medicine.',
        tipDe:
          'Ein Wort, viele Komposita: „Arzneimittel“ (medicine), „Lebensmittel“ (food/groceries), „Verkehrsmittel“ (transport), „Waschmittel“ (detergent), „Geldmittel“ (funds).',
        tipEn:
          'Notice how ubiquitous „Mittel“ is in compounds: „Lebensmittel“ (food), „Verkehrsmittel“ (transport), „Arzneimittel“ (medicine).',
        meanings: [
          ['remedy / medicine', 'Heilmittel / Medikament', 'Dieses Hausmittel hilft oft bei Halsschmerzen.'],
          ['means / funds (plural)', 'Geldmittel / Ressourcen', 'Leider fehlen der Stadt die finanziellen Mittel.'],
          ['average (im Mittel)', 'Durchschnitt', 'Im Mittel schlafen Erwachsene sieben Stunden pro Nacht.'],
        ],
      }),
      multiItem({
        num: 18,
        id: 'v5-18',
        term: 'sparen',
        posDe: 'Verb',
        sentenceDe:
          'Wenn wir mit dem Schnellzug fahren statt mit dem Auto, sparen wir mindestens zwei Stunden Zeit.',
        sentenceEn:
          'If we take the express train instead of the car, we save at least two hours of time.',
        options: [
          [
            'a',
            'to deposit money in a bank account',
            'Saving money in the bank is „Geld sparen“; here the object is „zwei Stunden Zeit“.',
            'Geld zurücklegen meint man bei einem Sparkonto; hier spart man Zeit!',
          ],
          [
            'b',
            'to save / conserve (time, energy, effort)',
            'Correct: In German, „sparen“ means saving not only money, but also time, energy, electricity, or water.',
            'Richtig: „sparen“ gilt ebenso für Zeit, Strom, Wasser und Kraft (= einsparen / weniger verbrauchen).',
          ],
          [
            'c',
            'to rescue someone from danger',
            'Warning! English "save a life / save a file" is NEVER „sparen“ — that is „retten“ or „speichern“!',
            'Großer falscher Freund zu Englisch „save“! Retten = „retten“, Datei sichern = „speichern“, nur Zeit/Geld/Energie = „sparen“!',
          ],
          [
            'd',
            'to lock up tightly',
            'Locking up is „absperren / zuschließen“.',
            'Absperren heißt „to lock up“.',
          ],
        ],
        correct: 'b',
        shortDe: '„Zeit sparen“ = to save time (Geld/Strom/Wasser sparen; Datei -> speichern!).',
        shortEn: '“sparen” here = to save / conserve time.',
        tipDe:
          'Englisch „to save“ = DREI deutsche Verben! (1) Geld/Zeit/Energie -> sparen, (2) Leben -> retten, (3) Datei/Foto -> speichern!',
        tipEn:
          'Crucial B1 split for English “save”: „sparen“ (money, time, water, power), „retten“ (rescue a life), „speichern“ (save a file).',
        meanings: [
          ['to save / conserve (time, energy, water)', 'einsparen', 'Durch LED-Lampen kann man viel Strom sparen.'],
          ['to save money / put money aside', 'Geld zurücklegen', 'Sie spart jeden Monat 150 Euro für eine Reise.'],
          ['Contrast: save life / save file', 'retten / speichern', 'Vergiss nicht, das Dokument auf dem Laptop zu speichern!'],
        ],
      }),
      multiItem({
        num: 19,
        id: 'v5-19',
        term: 'fallen',
        posDe: 'Verb',
        sentenceDe:
          'Glücklicherweise fällt der gesetzliche Feiertag in diesem Jahr auf einen Donnerstag.',
        sentenceEn:
          'Fortunately, the public holiday falls on a Thursday this year.',
        options: [
          [
            'a',
            'to drop physically onto the floor',
            'Physical falling („vom Stuhl fallen“) doesn’t apply to a calendar holiday.',
            'Körperliches Hinfallen passt nicht zu einem Feiertag im Kalender.',
          ],
          [
            'b',
            'to be easy or hard for someone (leichtfallen)',
            '„leichtfallen“ uses Dativ + „leicht“, not „auf einen Donnerstag“.',
            '„Deutsch fällt mir leicht“ nutzt „leicht/schwer“ + Dativ.',
          ],
          [
            'c',
            'to fall on / coincide with a date (auf)',
            'Correct: In calendar expressions, „ein Feiertag fällt auf einen Wochentag“ means it lands on that day.',
            'Richtig: Im Kalender bedeutet „auf ein Datum / einen Tag fallen“ „an diesem Tag liegen“.',
          ],
          [
            'd',
            'to fail an exam',
            'Failing an exam is „durchfallen“ (with „durch-“!).',
            'Bei Prüfungen sagt man „durchfallen“ (mit „durch-“!).',
          ],
        ],
        correct: 'c',
        shortDe: '„fällt auf einen Donnerstag“ = falls on a Thursday.',
        shortEn: '“fallen” here = to fall on (a date / weekday).',
        tipDe:
          'Drei wichtige „fallen“-Verwendungen: (1) stürzen/sinken (drop), (2) auf ein Datum fallen (land on a day), (3) leicht-/schwerfallen + Dat. (be easy/hard for someone).',
        tipEn:
          'Also master „Es fällt mir leicht / schwer“ (= It is easy/hard for me) and „durchfallen“ (= fail a test).',
        meanings: [
          ['to fall on (calendar date)', 'auf einen Tag treffen', 'Mein Geburtstag fällt diesmal auf einen Samstag.'],
          ['to drop / fall (temperature, price, object)', 'sinken / stürzen', 'Im November fallen die Temperaturen unter null Grad.'],
          ['to seem easy / hard (leicht- / schwerfallen)', 'leicht/schwer sein (Dat.)', 'Die Grammatik fällt vielen am Anfang schwer.'],
        ],
      }),
      multiItem({
        num: 20,
        id: 'v5-20',
        term: 'verdienen',
        posDe: 'Verb',
        sentenceDe:
          'Nach so vielen Jahren harter ehrenamtlicher Arbeit verdient sie wirklich unseren vollen Respekt.',
        sentenceEn:
          'After so many years of hard volunteer work, she truly deserves our full respect.',
        options: [
          [
            'a',
            'to earn a salary',
            'Volunteers („ehrenamtlich“) don’t work for a salary; with „Respekt“, it means "to deserve".',
            'Ehrenamtliche Arbeit ist unbezahlt! Zusammen mit „Respekt“ heißt „verdienen“ hier „wert sein / deserve“.',
          ],
          [
            'b',
            'to spend money carelessly',
            'Spending money is „Geld ausgeben“.',
            'Geld ausgeben ist das Gegenteil.',
          ],
          [
            'c',
            'to wait politely',
            'Waiting politely is „höflich warten“.',
            'Warten heißt „warten“.',
          ],
          [
            'd',
            'to deserve / merit',
            'Correct: With non-money nouns like Respekt, Dank, Vertrauen, „verdienen“ means to deserve.',
            'Richtig: Bei „Respekt / Anerkennung / Lob verdienen“ bedeutet es „Anspruch darauf haben / deserve“.',
          ],
        ],
        correct: 'd',
        shortDe: '„Respekt verdienen“ = to deserve respect (im Job: Geld verdienen = earn).',
        shortEn: '“verdienen” here = to deserve / merit (with salary: to earn).',
        tipDe:
          'Auf Englisch braucht man zwei Verben („earn“ vs. „deserve“), im Deutschen deckt „verdienen“ beide Bedeutungen ab!',
        tipEn:
          'One German verb covers two English verbs: „Geld verdienen“ (earn money) and „Respekt/Pause verdienen“ (deserve respect/a break).',
        meanings: [
          ['to deserve / merit', 'Anspruch haben / wert sein', 'Nach der langen Prüfung haben wir eine Pause verdient!'],
          ['to earn (money / income)', 'Einkommen bekommen', 'Als Pflegekraft verdient man oft zu wenig für den Stress.'],
        ],
      }),
    ],
  },
];

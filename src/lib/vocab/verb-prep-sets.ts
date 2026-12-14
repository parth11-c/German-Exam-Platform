import { verbPrepItem } from './builders';
import type { VocabTestDefinition } from '@/types/vocab';

export const VOCAB_VERB_PREP_SETS: VocabTestDefinition[] = [
  {
    id: 'vocab-prep-01',
    orderNumber: 8,
    cefrLevel: 'B1',
    testType: 'verb_preposition',
    titleDe: 'Verben + Präposition 1 · B1 Prüfungsklassiker',
    titleEn: 'Verbs + Prepositions 1 · Top B1 Exam Core',
    themeDe: 'warten auf, sich bewerben um/bei, teilnehmen an, sich freuen auf/über',
    themeEn: 'warten auf, sich bewerben um/bei, teilnehmen an, sich freuen auf/über',
    descriptionDe:
      '20 der häufigsten B1-Prüfungsverben mit festen Präpositionen rund um Bewerbung, Alltag und Kommunikation.',
    descriptionEn:
      '20 of the most tested B1 exam verbs with fixed prepositions for applications, requests, and daily communication.',
    recommendedMinutes: 12,
    passThreshold: 12,
    questions: [
verbPrepItem({
        num: 1,
        id: 'vp1-01',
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
        num: 2,
        id: 'vp1-02',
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
        "num": 3,
        "id": "vp1-03",
        "term": "sich bewerben (Firma)",
        "sentenceDe": "Nach dem Studium möchte sich Lukas ___ einer großen IT-Firma in München bewerben.",
        "sentenceEn": "After university, Lukas would like to apply to a large IT company in Munich.",
        "options": [
          [
            "a",
            "bei",
            "Correct: For the company/employer you apply to, German uses „sich bewerben bei + Dativ“ („bei einer Firma“).",
            "Richtig: Für das Unternehmen/den Arbeitgeber gilt „sich bewerben bei + Dativ“!"
          ],
          [
            "b",
            "um",
            "„sich bewerben um + Akk.“ is used for the job title/position („um eine Stelle“), not the company itself.",
            "„um + Akk.“ nutzt man für die Stelle/Position („um eine Stelle“), nicht für die Firma!"
          ],
          [
            "c",
            "zu",
            "„sich bewerben zu“ is incorrect.",
            "„sich bewerben zu“ ist grammatisch falsch."
          ],
          [
            "d",
            "für",
            "„für“ is English interference (“apply for/to”).",
            "„für“ ist eine typische Interferenz aus dem Englischen."
          ]
        ],
        "correct": "a",
        "shortDe": "sich bewerben bei + Dativ (Firma) vs. um + Akk. (Stelle).",
        "shortEn": "sich bewerben bei + Dative (company) vs. um + Acc. (position).",
        "ruleDe": "Zentrale Prüfungsunterscheidung: „sich bewerben BEI + Dativ“ (Unternehmen/Person) vs. „sich bewerben UM + Akkusativ“ (Job/Platz)!",
        "ruleEn": "Core B1 exam contrast: „bei + Dative“ = at/to the company; „um + Accusative“ = for the job/position.",
        "contrast": [
          [
            "apply to a company",
            "sich bewerben bei + Dat.",
            "Ich bewerbe mich bei Ihrer Firma."
          ],
          [
            "apply for a position",
            "sich bewerben um + Akk.",
            "Ich bewerbe mich um die Stelle."
          ]
        ]
      }),
verbPrepItem({
        num: 4,
        id: 'vp1-04',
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
        num: 5,
        id: 'vp1-05',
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
        num: 6,
        id: 'vp1-06',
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
        num: 7,
        id: 'vp1-07',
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
        num: 8,
        id: 'vp1-08',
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
verbPrepItem({
        num: 9,
        id: 'vp1-09',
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
        num: 10,
        id: 'vp1-10',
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
        num: 11,
        id: 'vp1-11',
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
        "num": 12,
        "id": "vp1-12",
        "term": "sich bedanken (Person)",
        "sentenceDe": "Wir möchten uns herzlich ___ dem ganzen Team für die tolle Unterstützung bedanken.",
        "sentenceEn": "We would like to thank the whole team warmly for their great support.",
        "options": [
          [
            "a",
            "zu",
            "„sich bedanken zu“ is wrong.",
            "„zu“ ist hier falsch."
          ],
          [
            "b",
            "an",
            "„an“ does not pair with „sich bedanken“.",
            "„an“ passt nicht zu „sich bedanken“."
          ],
          [
            "c",
            "bei",
            "Correct: „sich bedanken bei + Dativ“ is always used for the person you thank (“thank someone for”).",
            "Richtig: Vor der Person steht immer „sich bedanken bei + Dativ“!"
          ],
          [
            "d",
            "für",
            "Watch out: „für“ follows next in „für die tolle Unterstützung“, NOT before „dem Team“!",
            "„für“ steht für die Sache („für die Unterstützung“), vor der Person steht „bei“!"
          ]
        ],
        "correct": "c",
        "shortDe": "sich bedanken bei + Dat. (Person) für + Akk. (Sache).",
        "shortEn": "sich bedanken bei + Dat. (person) für + Acc. (thing).",
        "ruleDe": "Achte auf die zwei Präpositionen bei „sich bedanken“: „bei jemandem“ (Dativ) + „für etwas“ (Akkusativ). „danken“ ohne „sich“ nimmt dagegen direkten Dativ!",
        "ruleEn": "Notice both prepositions: „sich bedanken BEI + person“ + „FÜR + reason“. Without „sich“, use „jemandem (Dat.) für etwas danken“."
      }),
verbPrepItem({
        num: 13,
        id: 'vp1-13',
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
        id: 'vp1-14',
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
verbPrepItem({
        num: 15,
        id: 'vp1-15',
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
        num: 16,
        id: 'vp1-16',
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
        num: 17,
        id: 'vp1-17',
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
        "num": 18,
        "id": "vp1-18",
        "term": "sich entschuldigen (Grund)",
        "sentenceDe": "Ich möchte mich vielmals ___ die späte Rückmeldung zu Ihrer Anfrage entschuldigen.",
        "sentenceEn": "I would like to apologize very much for the late response to your inquiry.",
        "options": [
          [
            "a",
            "bei",
            "„sich entschuldigen bei“ takes the person you apologize to, not the reason („die späte Rückmeldung“).",
            "„bei + Dativ“ nennt die Person, nicht den Grund der Entschuldigung."
          ],
          [
            "b",
            "für",
            "Correct: „sich entschuldigen für + Akkusativ“ introduces the mistake or reason (“apologize for”).",
            "Richtig: Für den Grund gilt „sich entschuldigen für + Akkusativ“!"
          ],
          [
            "c",
            "über",
            "„sich entschuldigen“ does not take „über“.",
            "„über“ passt nicht zu „sich entschuldigen“."
          ],
          [
            "d",
            "wegen",
            "While „wegen“ expresses a cause, the verb „sich entschuldigen“ itself pairs with „für“.",
            "Das feste Präpositionalverb verlangt „für“ („sich für etwas entschuldigen“)."
          ]
        ],
        "correct": "b",
        "shortDe": "sich entschuldigen für + Akk. (Grund) vs. bei + Dat. (Person).",
        "shortEn": "sich entschuldigen für + Acc. (reason) vs. bei + Dat. (person).",
        "ruleDe": "Unverzichtbar in B1-Briefen (Schreiben): „Ich entschuldige mich BEI Ihnen FÜR das Missverständnis.“",
        "ruleEn": "Must-know telc B1 Writing sentence: „bei + person“ + „für + reason“.",
        "contrast": [
          [
            "apologize FOR something",
            "sich entschuldigen für + Akk.",
            "Ich entschuldige mich für den Fehler."
          ],
          [
            "apologize TO someone",
            "sich entschuldigen bei + Dat.",
            "Ich entschuldige mich bei meinem Chef."
          ]
        ]
      }),
verbPrepItem({
        num: 19,
        id: 'vp1-19',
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
        num: 20,
        id: 'vp1-20',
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
    ],
  },
  {
    id: 'vocab-prep-02',
    orderNumber: 9,
    cefrLevel: 'B1',
    testType: 'verb_preposition',
    titleDe: 'Verben + Präposition 2 · Meinung, Diskussion & Gefühle',
    titleEn: 'Verbs + Prepositions 2 · Discussion, Feelings & Risk',
    themeDe: 'denken an, sprechen über/mit, helfen bei, rechnen mit, warnen vor',
    themeEn: 'denken an, sprechen über/mit, helfen bei, rechnen mit, warnen vor',
    descriptionDe:
      '20 wichtige B1-Verben mit Präpositionen für Diskussionen, Gefühle, Hilfe und Warnungen.',
    descriptionEn:
      '20 essential B1 verbs with prepositions for discussions, emotions, help, and warnings.',
    recommendedMinutes: 12,
    passThreshold: 12,
    questions: [
verbPrepItem({
        num: 1,
        id: 'vp2-01',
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
      verbPrepItem({
        "num": 2,
        "id": "vp2-02",
        "term": "beginnen",
        "sentenceDe": "Der neue Deutschkurs für Berufstätige beginnt genau ___ einer kurzen Vorstellungsrunde.",
        "sentenceEn": "The new German course for working adults begins with a short round of introductions.",
        "options": [
          [
            "a",
            "durch",
            "„durch“ expresses a means/cause, not the starting point with „beginnen“.",
            "„beginnen“ verlangt genau wie „anfangen“ die Präposition „mit“."
          ],
          [
            "b",
            "an",
            "„an“ is wrong after „beginnen“.",
            "„an“ passt nicht zu „beginnen“."
          ],
          [
            "c",
            "mit",
            "Correct: „beginnen mit + Dativ“ (just like „anfangen mit“) takes „mit“ + Dative.",
            "Richtig: Wie „anfangen“ steht auch „beginnen“ immer mit „mit + Dativ“!"
          ],
          [
            "d",
            "auf",
            "„auf“ is wrong here.",
            "„auf“ ist falsch."
          ]
        ],
        "correct": "c",
        "shortDe": "beginnen / anfangen / aufhören + mit + Dativ.",
        "shortEn": "beginnen / anfangen / aufhören + mit + Dative.",
        "ruleDe": "Einfache Eselsbrücke für Anfang & Ende: „anfangen mit“, „beginnen mit“, „aufhören mit“ -> alle drei verlangen MIT + Dativ!",
        "ruleEn": "Easy rule for start/stop verbs: „anfangen mit“, „beginnen mit“, „aufhören mit“ -> all three use MIT + Dative!"
      }),
verbPrepItem({
        num: 3,
        id: 'vp2-03',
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
        num: 4,
        id: 'vp2-04',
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
        "num": 5,
        "id": "vp2-05",
        "term": "sprechen (Thema)",
        "sentenceDe": "Im Unterricht haben wir heute ausführlich ___ die Vorteile von Teilzeitarbeit gesprochen.",
        "sentenceEn": "In class today we spoke in detail about the advantages of part-time work.",
        "options": [
          [
            "a",
            "für",
            "„sprechen für“ means to speak in favor of something, whereas a topic uses „über“.",
            "Um ein Thema zu besprechen, verwendet man „über“."
          ],
          [
            "b",
            "auf",
            "„sprechen auf“ is incorrect here.",
            "„auf“ passt nicht zu „sprechen“."
          ],
          [
            "c",
            "an",
            "„sprechen an“ only works as a separable verb („jemanden ansprechen“).",
            "Für ein Gesprächsthema steht nicht „an“, sondern „über“."
          ],
          [
            "d",
            "über",
            "Correct: „sprechen über + Akkusativ“ expresses the topic discussed (“talk about”).",
            "Richtig: Für das Thema heißt es „sprechen über + Akkusativ“!"
          ]
        ],
        "correct": "d",
        "shortDe": "sprechen über + Akkusativ (Thema) vs. mit + Dativ (Person).",
        "shortEn": "sprechen über + Acc. (topic) vs. mit + Dat. (person).",
        "ruleDe": "Grundregel im B1-Kurs: „sprechen MIT + Dativ“ (Person) und „sprechen ÜBER + Akkusativ“ (Thema)!",
        "ruleEn": "Two basic B1 pairs: „mit + person“ (speak with) and „über + Acc.“ (speak about a topic)."
      }),
      verbPrepItem({
        "num": 6,
        "id": "vp2-06",
        "term": "sprechen (Gesprächspartner)",
        "sentenceDe": "Darf ich kurz ___ der Filialleiterin über meine Bestellung sprechen?",
        "sentenceEn": "May I speak briefly with the branch manager about my order?",
        "options": [
          [
            "a",
            "mit",
            "Correct: „sprechen mit + Dativ“ specifies the person you are talking to (“der Filialleiterin”).",
            "Richtig: Für den Gesprächspartner nutzt man „sprechen mit + Dativ“ („mit der Leiterin“)."
          ],
          [
            "b",
            "über",
            "„über“ introduces the topic („über meine Bestellung“), not the person you speak with.",
            "„über“ nennt schon das Thema („über meine Bestellung“); für die Person braucht man „mit“!"
          ],
          [
            "c",
            "bei",
            "„sprechen bei“ is wrong for a conversation partner.",
            "„bei“ passt hier nicht."
          ],
          [
            "d",
            "zu",
            "While „zu jemandem sprechen“ means giving a speech to an audience, normal dialogue uses „mit“.",
            "Für ein direktes Gespräch miteinander gilt im Standarddeutschen „sprechen mit“."
          ]
        ],
        "correct": "a",
        "shortDe": "sprechen mit + Dativ (= to talk with someone).",
        "shortEn": "sprechen mit + Dative (= to talk with someone).",
        "ruleDe": "Vermeide Englisch-Übertragung („talk to someone“ -> nicht „zu“!). Im Gespräch heißt es immer „mit jemandem sprechen / reden“.",
        "ruleEn": "Don’t translate English “speak to” literally as „zu“! Everyday dialogue always uses „sprechen mit + Dative“."
      }),
verbPrepItem({
        num: 7,
        id: 'vp2-07',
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
        "num": 8,
        "id": "vp2-08",
        "term": "berichten",
        "sentenceDe": "In der Lokalzeitung wurde gestern ausführlich ___ das Sommerfest im Stadtpark berichtet.",
        "sentenceEn": "In the local newspaper yesterday, there was a detailed report about the summer festival in the city park.",
        "options": [
          [
            "a",
            "von",
            "Standard journalism & B1 grammar strongly prefer „berichten über + Akk.“ for a full report.",
            "Für ausführliche Artikel/Berichte gilt standardsprachlich „berichten über + Akkusativ“."
          ],
          [
            "b",
            "über",
            "Correct: „berichten über + Akkusativ“ (das Sommerfest) means to report about an event or topic.",
            "Richtig: „berichten über + Akkusativ“ (= über ein Ereignis informieren)."
          ],
          [
            "c",
            "auf",
            "„berichten auf“ is incorrect.",
            "„auf“ passt nicht zu „berichten“."
          ],
          [
            "d",
            "für",
            "„berichten für“ describes who receives the report, not its topic.",
            "„für“ nennt nicht das Thema des Berichts."
          ]
        ],
        "correct": "b",
        "shortDe": "berichten über + Akkusativ (= to report on / about).",
        "shortEn": "berichten über + Accusative (= to report about).",
        "ruleDe": "Wie fast alle Kommunikationsverben für Themen: „sprechen / schreiben / diskutieren / berichten ÜBER + Akkusativ“.",
        "ruleEn": "Most communication verbs take „über + Acc.“ for the subject matter (sprechen, diskutieren, schreiben, berichten über)."
      }),
verbPrepItem({
        num: 9,
        id: 'vp2-09',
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
        num: 10,
        id: 'vp2-10',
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
        num: 11,
        id: 'vp2-11',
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
verbPrepItem({
        num: 12,
        id: 'vp2-12',
        term: 'sich ärgern',
        sentenceDe:
          'Viele Kunden ärgern sich ___ die plötzlich erhöhten Versandkosten im Onlineshop.',
        sentenceEn:
          'Many customers are annoyed about / upset over the suddenly increased shipping costs in the online shop.',
        options: [
          [
            'a',
            'auf',
            '„auf“ is wrong after „sich ärgern“.',
            '„auf“ passt nicht zu „sich ärgern“.',
          ],
          [
            'b',
            'über',
            'Correct: Emotion about an annoying event takes „sich ärgern über + Akkusativ“.',
            'Richtig: „sich ärgern über + Akkusativ“ (Worüber? – über die Kosten).',
          ],
          [
            'c',
            'für',
            '„für“ does not combine with „sich ärgern“.',
            '„für“ ist hier falsch.',
          ],
          [
            'd',
            'von',
            '„von“ is incorrect after „sich ärgern“.',
            '„von“ passt nicht.',
          ],
        ],
        correct: 'b',
        shortDe: 'sich ärgern über + Akkusativ (= to get annoyed about).',
        shortEn: 'sich ärgern über + Accusative (= to be annoyed about).',
        ruleDe:
          'Emotions-Muster mit „über + Akkusativ“: sich freuen über, sich ärgern über, sich beschweren über, lachen über!',
        ruleEn:
          'Same reaction pattern as „sich freuen über“ and „sich beschweren über“: always „über + Accusative“.',
      }),
verbPrepItem({
        num: 13,
        id: 'vp2-13',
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
        num: 14,
        id: 'vp2-14',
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
        num: 15,
        id: 'vp2-15',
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
        num: 16,
        id: 'vp2-16',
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
        num: 17,
        id: 'vp2-17',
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
        num: 18,
        id: 'vp2-18',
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
      verbPrepItem({
        "num": 19,
        "id": "vp2-19",
        "term": "helfen",
        "sentenceDe": "Könntest du mir am Samstag bitte ___ der Renovierung meines Wohnzimmers helfen?",
        "sentenceEn": "Could you please help me with the renovation of my living room on Saturday?",
        "options": [
          [
            "a",
            "mit",
            "Avoid translating English \"help with\" as „mit“! German uses „bei + Dativ“.",
            "Typischer Fehler aus dem Englischen („mit“)! Im Deutschen heißt es „helfen bei + Dativ“!"
          ],
          [
            "b",
            "für",
            "„helfen für“ is ungrammatical.",
            "„für“ ist bei „helfen“ falsch."
          ],
          [
            "c",
            "bei",
            "Correct: „jemandem (Dat.) bei + Dativ helfen“ (beim Umzug, bei der Arbeit, bei den Hausaufgaben).",
            "Richtig: „helfen bei + Dativ“ („bei der Renovierung“ / „beim Kochen“)."
          ],
          [
            "d",
            "zu",
            "„helfen zu“ is incorrect before a noun like „Renovierung“.",
            "Vor Nomen nutzt man „bei“, nicht „zu“."
          ]
        ],
        "correct": "c",
        "shortDe": "helfen bei + Dativ (= to help with an activity).",
        "shortEn": "helfen bei + Dative (= to help with).",
        "ruleDe": "Wichtiger B1-Klassiker: Nicht „mit“ aus Englisch „help with“ kopieren, sondern immer „jemandem BEI etwas helfen“ (beim Umzug, bei der Arbeit)!",
        "ruleEn": "Huge B1 trap: English says “help with”, German ALWAYS says „helfen BEI + Dative“ („bei den Hausaufgaben“, „beim Umzug“)!"
      }),
      verbPrepItem({
        "num": 20,
        "id": "vp2-20",
        "term": "rechnen",
        "sentenceDe": "Wegen der Baustelle auf der Autobahn müssen wir leider ___ einer halben Stunde Verspätung rechnen.",
        "sentenceEn": "Because of the roadworks on the highway, we unfortunately have to expect/reckon with a half-hour delay.",
        "options": [
          [
            "a",
            "auf",
            "„auf“ is wrong here („warten auf“ vs. „rechnen mit“).",
            "„rechnen auf“ ist falsch — richtig ist „mit“."
          ],
          [
            "b",
            "über",
            "„rechnen über“ does not exist in this meaning.",
            "„über“ passt nicht zu „rechnen“."
          ],
          [
            "c",
            "für",
            "„für“ is incorrect.",
            "„für“ passt nicht."
          ],
          [
            "d",
            "mit",
            "Correct: „rechnen mit + Dativ“ means to expect or factor in something likely to happen.",
            "Richtig: „rechnen mit + Dativ“ bedeutet, auf etwas vorbereitet sein oder es erwarten."
          ]
        ],
        "correct": "d",
        "shortDe": "rechnen mit + Dativ (= to expect / reckon with).",
        "shortEn": "rechnen mit + Dative (= to expect / count on).",
        "ruleDe": "Kommt sehr oft in Verkehrsmeldungen & Hörtexten vor: „mit Stau / mit Regen / mit Verzögerungen rechnen“.",
        "ruleEn": "Super common in telc Listening traffic/weather news: „mit Stau / Regen rechnen“ = to expect traffic/rain."
      }),
    ],
  },
  {
    id: 'vocab-prep-03',
    orderNumber: 10,
    cefrLevel: 'B1',
    testType: 'verb_preposition',
    titleDe: 'Verben + Präposition 3 · Alltag, Arbeit & Entscheidungen',
    titleEn: 'Verbs + Prepositions 3 · Daily Habits, Work & Choices',
    themeDe: 'antworten auf, achten auf, sich entscheiden für/gegen, einverstanden sein mit',
    themeEn: 'antworten auf, achten auf, sich entscheiden für/gegen, einverstanden sein mit',
    descriptionDe:
      '20 häufig geprüfte B1-Verben und Adjektive mit Präpositionen wie achten auf, antworten auf und bestehen aus/auf.',
    descriptionEn:
      '20 frequently tested B1 verbs and phrases such as achten auf, antworten auf, and sich entscheiden für/gegen.',
    recommendedMinutes: 12,
    passThreshold: 12,
    questions: [
      verbPrepItem({
        "num": 1,
        "id": "vp3-01",
        "term": "einverstanden sein",
        "sentenceDe": "Sind alle Kolleginnen ___ dem neuen Schichtplan für nächsten Monat einverstanden?",
        "sentenceEn": "Do all colleagues agree with the new shift schedule for next month?",
        "options": [
          [
            "a",
            "mit",
            "Correct: „einverstanden sein mit + Dativ“ expresses agreement with a proposal or plan.",
            "Richtig: „einverstanden sein mit + Dativ“ („mit dem Vorschlag einverstanden“)."
          ],
          [
            "b",
            "über",
            "„über“ is not used with „einverstanden sein“.",
            "„über“ verbindet man nicht mit „einverstanden“."
          ],
          [
            "c",
            "zu",
            "„einverstanden zu“ is incorrect.",
            "„zu“ ist hier falsch."
          ],
          [
            "d",
            "für",
            "„für“ is incorrect after „einverstanden“.",
            "„einverstanden“ verlangt immer „mit“, nie „für“."
          ]
        ],
        "correct": "a",
        "shortDe": "einverstanden sein mit + Dativ (= to agree with).",
        "shortEn": "einverstanden sein mit + Dative (= to agree with).",
        "ruleDe": "Super nützlich im telc B1 Sprechen Teil 3 (gemeinsam etwas planen): „Bist du damit einverstanden?“ = Do you agree with that?",
        "ruleEn": "Must-know phrase for the B1 Speaking planning task: „Ich bin damit einverstanden“ = I agree with it."
      }),
      verbPrepItem({
        "num": 2,
        "id": "vp3-02",
        "term": "stolz sein",
        "sentenceDe": "Nach monatelanger Vorbereitung sind die Schüler zu Recht stolz ___ ihr gutes Ergebnis.",
        "sentenceEn": "After months of preparation, the students are rightly proud of their good result.",
        "options": [
          [
            "a",
            "über",
            "Avoid using „über“ with „stolz“ — standard German requires „auf“.",
            "Statt „über“ verlangt „stolz“ standardsprachlich „auf“."
          ],
          [
            "b",
            "auf",
            "Correct: „stolz sein auf + Akkusativ“ (“ihr gutes Ergebnis”) means to be proud of someone/something.",
            "Richtig: „stolz sein auf + Akkusativ“ (auf wen/was stolz sein?)."
          ],
          [
            "c",
            "von",
            "„stolz von“ is English interference (“proud of”).",
            "„von“ ist eine direkte Fehlübersetzung von Englisch „proud of“."
          ],
          [
            "d",
            "für",
            "„stolz für“ is ungrammatical.",
            "„für“ passt nicht zu „stolz“."
          ]
        ],
        "correct": "b",
        "shortDe": "stolz sein auf + Akkusativ (= to be proud of).",
        "shortEn": "stolz sein auf + Accusative (= to be proud of).",
        "ruleDe": "Achte auf die englische Falle „proud OF“: Im Deutschen niemals „von“, sondern immer „stolz AUF + Akkusativ“!",
        "ruleEn": "Big trap for English speakers: NOT „von“ (of), ALWAYS „stolz AUF + Accusative“!"
      }),
      verbPrepItem({
        "num": 3,
        "id": "vp3-03",
        "term": "sich entscheiden (Wahl)",
        "sentenceDe": "Nach langem Überlegen haben wir uns endlich ___ die hellere Wohnung im dritten Stock entschieden.",
        "sentenceEn": "After thinking it over for a long time, we finally decided on / chose the brighter apartment on the third floor.",
        "options": [
          [
            "a",
            "für",
            "Correct: „sich entscheiden für + Akkusativ“ means to choose in favor of an option.",
            "Richtig: „sich entscheiden für + Akkusativ“ (eine positive Wahl treffen)."
          ],
          [
            "b",
            "auf",
            "Avoid translating \"decide on\" as „auf“! In German you decide „für“ an option.",
            "Falscher Freund aus Englisch „decide on“! Auf Deutsch: „sich entscheiden FÜR“!"
          ],
          [
            "c",
            "zu",
            "Before a noun choice, „sich entscheiden“ pairs with „für“ (positive) or „gegen“ (negative), not „zu“.",
            "Vor einer gewählten Option steht „für“, nicht „zu“."
          ],
          [
            "d",
            "über",
            "„über“ is wrong with „sich entscheiden“ (that goes with „nachdenken über“).",
            "„nachdenken über“, aber „sich entscheiden für“!"
          ]
        ],
        "correct": "a",
        "shortDe": "sich entscheiden für + Akk. (nie „auf“!).",
        "shortEn": "sich entscheiden für + Acc. (not “auf”!).",
        "ruleDe": "Achtung vor Englisch „decide on“! Auf Deutsch wählt man immer „sich entscheiden FÜR + Akkusativ“ (oder „GEGEN“ bei Ablehnung).",
        "ruleEn": "Big English interference alert: English says “decide ON”, German ALWAYS says „sich entscheiden FÜR“ (or „GEGEN“)."
      }),
      verbPrepItem({
        "num": 4,
        "id": "vp3-04",
        "term": "sich entscheiden (Ablehnung)",
        "sentenceDe": "Wegen der hohen Fahrtkosten hat er sich am Ende ___ das Jobangebot in der Nachbarstadt entschieden.",
        "sentenceEn": "Because of the high travel costs, he decided against the job offer in the neighboring city in the end.",
        "options": [
          [
            "a",
            "vor",
            "„vor“ does not pair with „sich entscheiden“.",
            "„vor“ passt nicht zu „sich entscheiden“."
          ],
          [
            "b",
            "gegen",
            "Correct: „sich entscheiden gegen + Akkusativ“ means to reject or decide against an option.",
            "Richtig: „sich entscheiden gegen + Akkusativ“ = eine Option ablehnen."
          ],
          [
            "c",
            "ohne",
            "„ohne“ is not a verb-preposition partner for „sich entscheiden“.",
            "„ohne“ passt nicht als Verbpräposition."
          ],
          [
            "d",
            "von",
            "„von“ is wrong here.",
            "„von“ ist falsch."
          ]
        ],
        "correct": "b",
        "shortDe": "sich entscheiden gegen + Akkusativ (= to decide against).",
        "shortEn": "sich entscheiden gegen + Accusative (= to decide against).",
        "ruleDe": "Klares Gegensatzpaar: „sich FÜR etwas entscheiden“ (choose) vs. „sich GEGEN etwas entscheiden“ (turn down)!",
        "ruleEn": "Clear pair: „für“ (in favor of) vs. „gegen“ (against) — both take Accusative."
      }),
      verbPrepItem({
        "num": 5,
        "id": "vp3-05",
        "term": "achten",
        "sentenceDe": "Beim Ausfüllen des Formulars sollten Sie besonders ___ die richtige Kontonummer achten.",
        "sentenceEn": "When filling out the form, you should pay special attention to the correct account number.",
        "options": [
          [
            "a",
            "für",
            "„für“ is wrong; „achten“ does not take „für“.",
            "„für“ passt nicht zu „achten“."
          ],
          [
            "b",
            "über",
            "„über“ is wrong after „achten“.",
            "„über“ ist falsch."
          ],
          [
            "c",
            "auf",
            "Correct: „achten auf + Akkusativ“ means to pay close attention to / watch out for something.",
            "Richtig: „achten auf + Akkusativ“ bedeutet, genau aufpassen oder etwas berücksichtigen."
          ],
          [
            "d",
            "an",
            "„an“ pairs with „denken an“, while „achten“ takes „auf“.",
            "„denken an“, aber „achten auf + Akkusativ“!"
          ]
        ],
        "correct": "c",
        "shortDe": "achten auf + Akkusativ (= to pay attention to).",
        "shortEn": "achten auf + Accusative (= to pay attention to).",
        "ruleDe": "Steht sehr oft in Prüfungsregeln & Hinweisen: „Achten Sie auf die Rechtschreibung / auf Ihre Gesundheit!“",
        "ruleEn": "High-frequency B1 instruction: „Achten Sie auf + Acc.“ = Pay attention to ...!"
      }),
      verbPrepItem({
        "num": 6,
        "id": "vp3-06",
        "term": "reagieren",
        "sentenceDe": "Die Firma hat bisher noch überhaupt nicht ___ unsere schriftliche Reklamation reagiert.",
        "sentenceEn": "So far the company has not reacted at all to our written complaint.",
        "options": [
          [
            "a",
            "über",
            "„über“ is wrong with „reagieren“.",
            "„über“ passt nicht zu „reagieren“."
          ],
          [
            "b",
            "für",
            "„für“ is incorrect.",
            "„für“ ist falsch."
          ],
          [
            "c",
            "zu",
            "Even though English says \"react to\", German uses „auf“, NOT „zu“!",
            "Englische Interferenz („react to“): Im Deutschen heißt es „reagieren auf“, nicht „zu“!"
          ],
          [
            "d",
            "auf",
            "Correct: „reagieren auf + Akkusativ“ (unsere Reklamation) means to react/respond to something.",
            "Richtig: „reagieren auf + Akkusativ“!"
          ]
        ],
        "correct": "d",
        "shortDe": "reagieren auf + Akkusativ (nie „zu“!).",
        "shortEn": "reagieren auf + Accusative (not “zu”!).",
        "ruleDe": "Antwort- & Reaktionsgruppe auf einen Blick: „antworten auf“, „reagieren auf“, „warten auf“ -> alle mit AUF + Akkusativ!",
        "ruleEn": "Notice the „auf + Acc.“ response family: „antworten auf“, „reagieren auf“ (never „zu“!)."
      }),
      verbPrepItem({
        "num": 7,
        "id": "vp3-07",
        "term": "antworten",
        "sentenceDe": "Warum hast du gestern eigentlich nicht ___ meine kurze WhatsApp-Nachricht geantwortet?",
        "sentenceEn": "Why didn’t you actually reply to my short WhatsApp message yesterday?",
        "options": [
          [
            "a",
            "auf",
            "Correct: „antworten auf + Akkusativ“ is required before a question, letter, or message!",
            "Richtig: Vor der Frage/Nachricht steht immer „antworten auf + Akkusativ“!"
          ],
          [
            "b",
            "zu",
            "English says \"reply to\", so „zu“ is the #1 mistake learners make here! Always use „auf“.",
            "Große Englisch-Falle („reply to“): Im Deutschen immer „auf“ (oder Dativ ohne Präposition bei einer Person)!"
          ],
          [
            "c",
            "an",
            "„an“ is wrong with „antworten“.",
            "„an“ passt nicht zu „antworten“."
          ],
          [
            "d",
            "über",
            "„über“ is incorrect.",
            "„über“ ist falsch."
          ]
        ],
        "correct": "a",
        "shortDe": "antworten auf + Akkusativ (Sache) vs. jemandem (Dat.) antworten.",
        "shortEn": "antworten auf + Acc. (message) vs. jemandem (Dat.) antworten.",
        "ruleDe": "Doppelregel für „antworten“: Auf eine Nachricht = „AUF eine Nachricht (Akk.) antworten“; einer Person = „ich antworte dir (Dativ, ohne Präposition!)“.",
        "ruleEn": "Important B1 contrast: reply TO a message = „AUF eine Nachricht antworten“; reply TO a person = „jemandem (Dative, NO preposition) antworten“."
      }),
      verbPrepItem({
        "num": 8,
        "id": "vp3-08",
        "term": "sich konzentrieren",
        "sentenceDe": "Wenn es im Büro zu laut ist, kann ich mich nicht richtig ___ meine Arbeit konzentrieren.",
        "sentenceEn": "When it is too loud in the office, I cannot concentrate properly on my work.",
        "options": [
          [
            "a",
            "an",
            "„an“ is incorrect with „sich konzentrieren“.",
            "„an“ passt nicht zu „sich konzentrieren“."
          ],
          [
            "b",
            "in",
            "„in“ does not pair with „sich konzentrieren“.",
            "„in“ ist falsch."
          ],
          [
            "c",
            "über",
            "„über“ is wrong here.",
            "„über“ passt nicht zu „sich konzentrieren“."
          ],
          [
            "d",
            "auf",
            "Correct: „sich konzentrieren auf + Akkusativ“ matches English “concentrate on”.",
            "Richtig: „sich konzentrieren auf + Akkusativ“!"
          ]
        ],
        "correct": "d",
        "shortDe": "sich konzentrieren auf + Akkusativ (= to concentrate on).",
        "shortEn": "sich konzentrieren auf + Accusative (= to concentrate on).",
        "ruleDe": "Typische Lern- und Arbeitsformulierung in B1-Texten: „sich auf das Wesentliche / auf die Prüfung konzentrieren“.",
        "ruleEn": "Easy match to remember: „sich konzentrieren AUF + Accusative“ = concentrate ON."
      }),
      verbPrepItem({
        "num": 9,
        "id": "vp3-09",
        "term": "sich verabschieden",
        "sentenceDe": "Bevor der Zug abfuhr, hat sich Maria noch herzlich ___ ihren Gasteltern verabschiedet.",
        "sentenceEn": "Before the train departed, Maria said a warm goodbye to her host parents.",
        "options": [
          [
            "a",
            "von",
            "Correct: „sich verabschieden von + Dativ“ means to say goodbye to someone.",
            "Richtig: „sich verabschieden von + Dativ“ („von den Eltern / von Freunden“)."
          ],
          [
            "b",
            "zu",
            "Avoid English „say goodbye TO“ -> German ALWAYS uses „von“, never „zu“!",
            "Achtung Englisch-Falle („goodbye to“): Auf Deutsch immer „von“!"
          ],
          [
            "c",
            "mit",
            "„mit“ is wrong after „sich verabschieden“.",
            "„mit“ passt hier nicht."
          ],
          [
            "d",
            "bei",
            "„bei“ is wrong here („bei“ goes with „sich entschuldigen / bedanken“).",
            "„bei“ steht bei bedanken/entschuldigen, aber verabschieden nimmt „von“!"
          ]
        ],
        "correct": "a",
        "shortDe": "sich verabschieden von + Dativ (= to say goodbye to).",
        "shortEn": "sich verabschieden von + Dative (= to say goodbye to).",
        "ruleDe": "Verwechslung vermeiden: „sich bedanken BEI“, aber „sich verabschieden VON + Dativ“!",
        "ruleEn": "Important difference: „sich bedanken BEI“, „sich verabschieden VON + Dative“ (never „zu“)!"
      }),
      verbPrepItem({
        "num": 10,
        "id": "vp3-10",
        "term": "sich verabreden",
        "sentenceDe": "Am Freitagabend habe ich mich ___ meiner ehemaligen Studienkollegin zum Essen verabredet.",
        "sentenceEn": "On Friday evening I arranged to meet with my former college colleague for dinner.",
        "options": [
          [
            "a",
            "an",
            "„sich verabreden an“ is incorrect.",
            "„an“ ist hier falsch."
          ],
          [
            "b",
            "zu",
            "„zu“ is used for the activity („zum Essen“), whereas the person takes „mit“.",
            "„zu“ steht schon vor der Aktivität („zum Essen“); vor der Person steht „mit“!"
          ],
          [
            "c",
            "bei",
            "„bei“ indicates a place/location, not the person you meet.",
            "Für den Partner des Treffens steht „mit“, nicht „bei“."
          ],
          [
            "d",
            "mit",
            "Correct: „sich verabreden mit + Dativ“ means to make a date/plan to meet someone.",
            "Richtig: „sich verabreden mit + Dativ“ („mit meiner Kollegin“)."
          ]
        ],
        "correct": "d",
        "shortDe": "sich verabreden mit + Dativ (Person) zu + Dativ (Aktivität).",
        "shortEn": "sich verabreden mit + Dative (= to arrange to meet someone).",
        "ruleDe": "Wie „sich treffen mit“ und „sprechen mit“: jede Verabredung zwischen Personen verwendet „MIT + Dativ“.",
        "ruleEn": "Just like „sich treffen mit“ and „telefonieren mit“, meeting someone always uses „MIT + Dative“."
      }),
      verbPrepItem({
        "num": 11,
        "id": "vp3-11",
        "term": "sich treffen",
        "sentenceDe": "Nach dem Sprachkurs treffe ich mich noch kurz ___ meinem Bruder im Café.",
        "sentenceEn": "After the language course I am meeting briefly with my brother at the café.",
        "options": [
          [
            "a",
            "zu",
            "„sich treffen zu“ is wrong before a person.",
            "Vor einer Person steht nicht „zu“, sondern „mit“."
          ],
          [
            "b",
            "mit",
            "Correct: „sich treffen mit + Dativ“ (“meinem Bruder”) is standard when meeting someone by plan.",
            "Richtig: „sich treffen mit + Dativ“ (geplantes Treffen mit einer Person)."
          ],
          [
            "c",
            "bei",
            "„bei“ names the place („bei mir zu Hause“), not the partner you meet.",
            "„bei“ bezeichnet einen Ort, nicht den Gesprächs-/Treffpartner."
          ],
          [
            "d",
            "an",
            "„an“ does not pair with „sich treffen“ here.",
            "„an“ passt hier nicht."
          ]
        ],
        "correct": "b",
        "shortDe": "sich treffen mit + Dativ (= to meet up with someone).",
        "shortEn": "sich treffen mit + Dative (= to meet up with).",
        "ruleDe": "Unterschied: „Ich treffe ihn“ (Akkusativ, ohne „mit“ — often by chance or simple direct meeting) vs. „Ich treffe mich MIT ihm“ (mit Dativ, verabredet)!",
        "ruleEn": "Notice reflexive „sich treffen MIT + Dative“ vs. non-reflexive „jemanden (Acc.) treffen“."
      }),
      verbPrepItem({
        "num": 12,
        "id": "vp3-12",
        "term": "schreiben",
        "sentenceDe": "Für die Schülerzeitung schreibe ich diese Woche einen Artikel ___ das Thema Umweltschutz.",
        "sentenceEn": "For the school newspaper this week I am writing an article about environmental protection.",
        "options": [
          [
            "a",
            "von",
            "In modern standard B1 German, „schreiben über + Akk.“ is used for the topic.",
            "Für das Thema eines Artikels gilt „schreiben über + Akkusativ“."
          ],
          [
            "b",
            "für",
            "„schreiben für“ tells who reads it („für die Schülerzeitung“), not the topic.",
            "„für“ nennt den Empfänger, nicht das Thema."
          ],
          [
            "c",
            "über",
            "Correct: „schreiben über + Akkusativ“ introduces the topic of an essay, email, or article.",
            "Richtig: „schreiben über + Akkusativ“ (ein Thema behandeln)."
          ],
          [
            "d",
            "an",
            "„schreiben an + Akk.“ names the recipient (person/office), not the topic.",
            "„an“ nennt den Empfänger („an die Firma“), nicht das Thema („über das Thema“)."
          ]
        ],
        "correct": "c",
        "shortDe": "schreiben über + Akk. (Thema) vs. an + Akk. (Empfänger).",
        "shortEn": "schreiben über + Acc. (topic) vs. an + Acc. (recipient).",
        "ruleDe": "Zwei Präpositionen bei „schreiben“: „AN jemanden schreiben“ (recipient) & „ÜBER etwas schreiben“ (topic)!",
        "ruleEn": "Contrast cleanly: „schreiben AN + Acc.“ = write TO a recipient; „schreiben ÜBER + Acc.“ = write ABOUT a topic."
      }),
verbPrepItem({
        num: 13,
        id: 'vp3-13',
        term: 'sich gewöhnen',
        sentenceDe:
          'Nach meinem Umzug musste ich mich erst ___ den Verkehrslärm vor dem Fenster gewöhnen.',
        sentenceEn:
          'After my move, I first had to get used to the traffic noise outside the window.',
        options: [
          [
            'a',
            'zu',
            'English interference ("get used to"): German always uses „an + Akkusativ“, never „zu“!',
            'Englische Interferenz („used to“): Im Deutschen heißt es „sich gewöhnen an + Akkusativ“, nie „zu“!',
          ],
          [
            'b',
            'an',
            'Correct: „sich gewöhnen an + Akkusativ“ („den Verkehrslärm“).',
            'Richtig: „sich gewöhnen an + Akkusativ“ (Woran? – an den Lärm).',
          ],
          [
            'c',
            'auf',
            '„auf“ is wrong after „sich gewöhnen“.',
            '„auf“ ist bei „sich gewöhnen“ falsch.',
          ],
          [
            'd',
            'mit',
            '„mit“ does not pair with „sich gewöhnen“.',
            '„mit“ passt nicht.',
          ],
        ],
        correct: 'b',
        shortDe: 'sich gewöhnen an + Akkusativ (= to get used to).',
        shortEn: 'sich gewöhnen an + Accusative (= to get used to).',
        ruleDe:
          'Reflexiv + Akkusativ nach „an“: „Man gewöhnt sich schnell an das neue Büro / den Lärm“.',
        ruleEn:
          'Note: „sich gewöhnen an + Acc.“ (getting used to), and participle „gewöhnt an + Acc.“ (used to).',
      }),
verbPrepItem({
        num: 14,
        id: 'vp3-14',
        term: 'passen (Farbe/Stil)',
        sentenceDe:
          'Dieser helle Holztisch passt perfekt ___ unseren modernen Küchenstühlen.',
        sentenceEn:
          'This light wooden table matches / goes perfectly with our modern kitchen chairs.',
        options: [
          [
            'a',
            'mit',
            'English interference ("matches with"): German pairs matching items with „passen zu + Dativ“!',
            'Englisch „matches with“ verleitet zu „mit“ – auf Deutsch: „passen zu + Dativ“!',
          ],
          [
            'b',
            'für',
            '„passen für“ is not standard here.',
            '„für“ drückt Zweck aus, nicht optisches Zusammenpassen.',
          ],
          [
            'c',
            'zu',
            'Correct: „etwas passt gut zu + Dativ“ („zu unseren Stühlen“).',
            'Richtig: „etwas passt zu + Dativ“ (= harmonieren / zusammenpassen).',
          ],
          [
            'd',
            'an',
            '„passen an“ only makes sense as „anpassen an“ (adapt to), not matching style.',
            '„an“ wäre nur bei „anpassen an“ (= adapt).',
          ],
        ],
        correct: 'c',
        shortDe: 'passen zu + Dativ (= to match / go well with).',
        shortEn: 'passen zu + Dative (= to go well with / match).',
        ruleDe:
          'Für Harmonie von Farben, Möbeln, Essen oder Personen: „etwas passt gut zu + Dativ“ (z. B. Käse passt zu Wein).',
        ruleEn:
          'Matching clothes, furniture, or food pairs: always „passen zu + Dative“.',
      }),
verbPrepItem({
        num: 15,
        id: 'vp3-15',
        term: 'gehören',
        sentenceDe:
          'Der große Garten hinter dem Haus gehört eigentlich ___ der Erdgeschosswohnung.',
        sentenceEn:
          'The large garden behind the house actually belongs to / is part of the ground-floor apartment.',
        options: [
          [
            'a',
            'zu',
            'Correct: „gehören zu + Dativ“ means being part of / belonging to a group, apartment, or set.',
            'Richtig: „gehören zu + Dativ“ (Teil einer Sache/Gruppe sein: gehört zu der Wohnung).',
          ],
          [
            'b',
            'für',
            '„gehören für“ is ungrammatical.',
            '„für“ passt nicht zu „gehören“.',
          ],
          [
            'c',
            'an',
            '„gehören an“ is wrong here.',
            '„an“ ist falsch.',
          ],
          [
            'd',
            'über',
            '„gehören über“ does not exist.',
            '„über“ ist falsch.',
          ],
        ],
        correct: 'a',
        shortDe: 'gehören zu + Dativ (= to belong to / be part of).',
        shortEn: 'gehören zu + Dative (= to be part of / belong to).',
        ruleDe:
          'Wichtiger Unterschied: Besitzer (Person) steht ohne Präposition im Dativ („Das Buch gehört mir“); Zugehörigkeit zu einem Ganzen/Gruppe braucht „zu + Dativ“ („Das gehört zum Kurs“).',
        ruleEn:
          'Person owner = plain Dative („Das gehört mir“); part of a set/group/place = „gehören zu + Dative“.',
      }),
verbPrepItem({
        num: 16,
        id: 'vp3-16',
        term: 'einladen',
        sentenceDe:
          'Am Samstag möchte ich alle Nachbarn herzlich ___ meinem Einweihungsfest einladen.',
        sentenceEn:
          'On Saturday I would like to cordially invite all neighbors to my housewarming party.',
        options: [
          [
            'a',
            'für',
            'Inviting someone to an event uses „zu“, not „für“.',
            'Zu einem Fest lädt man „zu“, nicht „für“ ein.',
          ],
          [
            'b',
            'in',
            '„in“ indicates a room/building, whereas invitations to an event take „zu“.',
            'Für ein Fest/Ereignis (Einweihungsfest, Geburtstag) braucht man „zu + Dativ“.',
          ],
          [
            'c',
            'zu',
            'Correct: „jemanden einladen zu + Dativ“ („zu meinem Fest / zum Essen“).',
            'Richtig: „einladen zu + Dativ“ (Wozu? – zu meinem Fest).',
          ],
          [
            'd',
            'auf',
            'In Austrian German „auf ein Fest“ exists regionally, while standard German/telc uses „zu + Dativ“.',
            'Standardsprachlich (telc/Goethe) gilt fest „jemanden zu etwas einladen“ (+ Dativ)!',
          ],
        ],
        correct: 'c',
        shortDe: 'einladen zu + Dativ (= to invite to an event/meal).',
        shortEn: 'einladen zu + Dative (= to invite to).',
        ruleDe:
          'In fast jedem B1-Brief (SA) gebraucht: „Ich möchte dich herzlich zu meiner Party / zum Abendessen einladen“ („zu + Dat.“).',
        ruleEn:
          'A B1 Writing staple: „jemanden zu + Dative einladen“ („zur Party“, „zum Kaffee“).',
      }),
verbPrepItem({
        num: 17,
        id: 'vp3-17',
        term: 'gratulieren',
        sentenceDe:
          'Wir gratulieren Ihnen ganz herzlich ___ Ihrem neuen Job in Berlin!',
        sentenceEn:
          'We warmly congratulate you on your new job in Berlin!',
        options: [
          [
            'a',
            'für',
            '„für“ is wrong; German uses „zu + Dativ“.',
            '„für“ ist falsch – auf Deutsch gratuliert man „zu“!',
          ],
          [
            'b',
            'auf',
            'English "congratulate on" tricks learners into „auf“ — German uses „zu“!',
            'Englische Interferenz („congratulate on“): Deutsch verlangt „gratulieren zu + Dat.“!',
          ],
          [
            'c',
            'über',
            '„über“ does not combine with „gratulieren“.',
            '„über“ passt nicht zu „gratulieren“.',
          ],
          [
            'd',
            'zu',
            'Correct: „jemandem (Dat.) gratulieren zu + Dativ“ („zu Ihrem neuen Job / zum Geburtstag“).',
            'Richtig: „jemandem gratulieren zu + Dativ“ (z. B. zum Geburtstag / zur Prüfung).',
          ],
        ],
        correct: 'd',
        shortDe: 'gratulieren zu + Dativ (= to congratulate on).',
        shortEn: 'gratulieren zu + Dative (= to congratulate on).',
        ruleDe:
          'Doppelter Dativ! Sowohl die Person („Ihnen / dir“) als auch der Anlass nach „zu“ („zu Ihrem Job / zum Geburtstag“) stehen im Dativ!',
        ruleEn:
          'Both the person („Ihnen“) and the occasion after „zu“ („zu Ihrem Job“) take Dative!',
      }),
verbPrepItem({
        num: 18,
        id: 'vp3-18',
        term: 'telefonieren',
        sentenceDe:
          'Heute Vormittag habe ich zwanzig Minuten lang ___ der Hausverwaltung telefoniert.',
        sentenceEn:
          'This morning I spoke on the phone with the property management for twenty minutes.',
        options: [
          [
            'a',
            'mit',
            'Correct: „telefonieren mit + Dativ“ („mit der Hausverwaltung“).',
            'Richtig: „telefonieren mit + Dativ“ (Mit wem? – mit der Hausverwaltung).',
          ],
          [
            'b',
            'zu',
            '„telefonieren zu“ is incorrect (only „anrufen“ is transitive without a preposition).',
            '„zu“ ist falsch. (Vergleiche: „jemanden (Akk.) anrufen“, ohne Präposition!)',
          ],
          [
            'c',
            'an',
            '„an“ does not pair with „telefonieren“.',
            '„an“ passt nicht zu „telefonieren“.',
          ],
          [
            'd',
            'bei',
            '„bei“ names a location/workplace, not the phone partner.',
            'Mit dem Gesprächspartner steht immer „mit + Dativ“.',
          ],
        ],
        correct: 'a',
        shortDe: 'telefonieren mit + Dativ (= speak by phone with) vs. anrufen + Akk.',
        shortEn: 'telefonieren mit + Dative (= talk on the phone with).',
        ruleDe:
          'Vergleiche: „Ich telefonierte mit dem Chef“ (Dativ + mit, Dauer eines Gesprächs) vs. „Ich rief den Chef an“ (Akkusativ, ohne „mit“!).',
        ruleEn:
          'Compare „telefonieren mit + Dat.“ (talk on the phone with) vs. „anrufen + Acc.“ (call someone, no preposition)!',
      }),
verbPrepItem({
        num: 19,
        id: 'vp3-19',
        term: 'bestehen (Inhalt)',
        sentenceDe:
          'Das perfekte Frühstück besteht für viele Menschen ___ frischen Brötchen, Käse und Kaffee.',
        sentenceEn:
          'For many people, the perfect breakfast consists of fresh rolls, cheese, and coffee.',
        options: [
          [
            'a',
            'von',
            'English interference ("consists of"): German uses „aus + Dativ“, never „von“!',
            'Englische Interferenz („consists of“): Deutsch verlangt immer „aus + Dativ“, nie „von“!',
          ],
          [
            'b',
            'mit',
            '„bestehen mit“ expresses passing with a grade, not ingredients.',
            '„Mit einer Note bestehen“ meint eine Prüfung, nicht Bestandteile.',
          ],
          [
            'c',
            'auf',
            '„bestehen auf + Dat.“ means to insist on something.',
            '„bestehen auf“ heißt auf etwas beharren (insist on), nicht bestehen aus.',
          ],
          [
            'd',
            'aus',
            'Correct: „bestehen aus + Dativ“ = to consist of ingredients or parts.',
            'Richtig: „bestehen aus + Dativ“ (= sich zusammensetzen aus).',
          ],
        ],
        correct: 'd',
        shortDe: 'bestehen aus + Dativ (= to consist of, nie „von“!).',
        shortEn: 'bestehen aus + Dative (= to consist of, never „von“!).',
        ruleDe:
          'Nicht „consist of“ mit „von“ übersetzen! Teile und Zutaten stehen immer mit „bestehen aus + Dativ“ („aus zwei Teilen“).',
        ruleEn:
          'Always „bestehen aus + Dative“ for components/ingredients (never „von“!). Compare „bestehen auf + Dat.“ = insist on.',
      }),
verbPrepItem({
        num: 20,
        id: 'vp3-20',
        term: 'bestehen (Forderung)',
        sentenceDe:
          'Nach dem Wasserschaden besteht der Mieter ___ einer schnellen Reparatur.',
        sentenceEn:
          'After the water damage, the tenant insists on a quick repair.',
        options: [
          [
            'a',
            'auf',
            'Correct: „bestehen auf + Dativ“ („einer schnellen Reparatur“) means to insist on something!',
            'Richtig: „bestehen auf + Dativ“ = auf etwas beharren / nicht nachgeben (= insist on).',
          ],
          [
            'b',
            'aus',
            '„aus“ means consist of (parts), not insist on.',
            '„aus“ heißt „zusammengesetzt sein“, nicht „insistieren“.',
          ],
          [
            'c',
            'an',
            '„an“ does not pair with „bestehen“.',
            '„an“ passt nicht.',
          ],
          [
            'd',
            'für',
            '„für“ is incorrect with „bestehen“.',
            '„für“ ist bei „bestehen“ falsch.',
          ],
        ],
        correct: 'a',
        shortDe: 'bestehen auf + Dativ (= to insist on, z. B. auf einer Antwort).',
        shortEn: 'bestehen auf + Dative (= to insist on).',
        ruleDe:
          'Achten Sie auf den Dativ nach „auf“: „auf einer Reparatur“ (feminin Dativ „einer“)! „bestehen auf + Dat.“ = insist on.',
        ruleEn:
          'Notice „auf“ takes Dative here (static position/insistence): „auf einer Reparatur bestehen“!',
      }),
    ],
  },
  {
    id: 'vocab-prep-04',
    orderNumber: 11,
    cefrLevel: 'B1',
    testType: 'verb_preposition',
    titleDe: 'Verben + Präposition 4 · Fokus-Verben & wo-/da-Formen',
    titleEn: 'Verbs + Prepositions 4 · Core Verbs & wo-/da- Forms',
    themeDe: 'beitragen zu, führen zu, verzichten auf, worauf/darauf/daran/damit/wofür',
    themeEn: 'beitragen zu, führen zu, verzichten auf & wo-/da- compounds',
    descriptionDe:
      '20 typische Sprachbausteine-Aufgaben zu festen Präpositionen (beitragen zu, verzichten auf) und wo-/da-Verbindungen.',
    descriptionEn:
      '20 classic B1 Sprachbausteine items pairing high-yield verbs with prepositions and wo-/da- pronouns.',
    recommendedMinutes: 12,
    passThreshold: 12,
    questions: [
verbPrepItem({
        num: 1,
        id: 'vp4-01',
        term: 'beitragen',
        sentenceDe:
          'Jeder Einzelne kann im Alltag durch Mülltrennung viel ___ dem Umweltschutz beitragen.',
        sentenceEn:
          'Every individual can contribute a lot to environmental protection through waste sorting in daily life.',
        options: [
          [
            'a',
            'für',
            'While you can say „für den Umweltschutz tun“, the verb „beitragen“ specifically governs „zu + Dativ“ (notice „dem“)!',
            'Für „tun“ passt „für + Akk.“, aber das Verb „beitragen“ verlangt „zu + Dativ“ (dem Umweltschutz)!',
          ],
          [
            'b',
            'an',
            '„beitragen an“ is incorrect.',
            '„an“ steht nicht bei „beitragen“.',
          ],
          [
            'c',
            'zu',
            'Correct: „beitragen zu + Dativ“ („zu dem / zum Umweltschutz beitragen“).',
            'Richtig: „beitragen zu + Dativ“ (= einen Beitrag leisten zu).',
          ],
          [
            'd',
            'mit',
            '„mit“ introduces the method („mit Mülltrennung“), not the goal „Umweltschutz“.',
            '„mit“ wäre das Mittel, nicht das Ziel.',
          ],
        ],
        correct: 'c',
        shortDe: 'beitragen zu + Dativ (= to contribute to).',
        shortEn: 'beitragen zu + Dative (= to contribute to).',
        ruleDe:
          'Typisches B1-Prüfungsverb in Aufsätzen/Umweltthemen: „etwas trägt zu + Dat. (zum Erfolg / zur Lösung / zum Klimaschutz) bei“.',
        ruleEn:
          'High-scoring B1 essay & speaking verb: „beitragen zu + Dative“ („zum Erfolg beitragen“). Also remember „bei“ separates to the end!',
      }),
verbPrepItem({
        num: 2,
        id: 'vp4-02',
        term: 'führen',
        sentenceDe:
          'Zu wenig Schlaf und viel Stress führen oft ___ Konzentrationsproblemen bei der Arbeit.',
        sentenceEn:
          'Too little sleep and a lot of stress often lead to concentration problems at work.',
        options: [
          [
            'a',
            'an',
            '„führen an“ does not express cause -> consequence.',
            '„an“ drückt kein Ergebnis/keine Folge aus.',
          ],
          [
            'b',
            'in',
            'For consequences/results (problems, success, mistakes), German uses „zu + Dativ“.',
            'Bei Ursache -> Folge nimmt „führen“ immer „zu + Dativ“.',
          ],
          [
            'c',
            'auf',
            '„führen auf“ is incorrect here.',
            '„auf“ passt hier nicht.',
          ],
          [
            'd',
            'zu',
            'Correct: Cause-and-effect „führen zu + Dativ“ („zu Problemen / zu einem Streit führen“).',
            'Richtig: Ursache -> Wirkung = „führen zu + Dativ“ (Dativ Plural: Konzentrationsproblemen).',
          ],
        ],
        correct: 'd',
        shortDe: 'führen zu + Dativ (= to lead to / result in).',
        shortEn: 'führen zu + Dative (= to lead to).',
        ruleDe:
          'Perfekt für Erörterungen und Sachtexte: „Das führt zu Problemen / zu besseren Ergebnissen“ (zu + Dativ).',
        ruleEn:
          'Cause-to-effect staple: „führen zu + Dative“ („zu besseren Ergebnissen“, „zu Missverständnissen“).',
      }),
verbPrepItem({
        num: 3,
        id: 'vp4-03',
        term: 'suchen',
        sentenceDe:
          'Seit einer halben Stunde suche ich ___ meinem Hausschlüssel – hast du ihn irgendwo gesehen?',
        sentenceEn:
          'For half an hour I have been looking for my house key — have you seen it anywhere?',
        options: [
          [
            'a',
            'für',
            'English interference ("look for"): German NEVER uses „für“ after „suchen“!',
            'Englische Interferenz („look for“): Nach „suchen“ steht im Deutschen NIEMALS „für“!',
          ],
          [
            'b',
            'nach',
            'Correct: Either „suchen + Akk.“ directly OR „suchen nach + Dativ“ („nach meinem Schlüssel“)!',
            'Richtig: Entweder direkt Akkusativ („den Schlüssel suchen“) ODER „suchen nach + Dativ“ („nach meinem Schlüssel“)!',
          ],
          [
            'c',
            'um',
            '„um“ is wrong after „suchen“.',
            '„um“ passt nicht.',
          ],
          [
            'd',
            'auf',
            '„auf“ is incorrect with „suchen“.',
            '„auf“ ist falsch.',
          ],
        ],
        correct: 'b',
        shortDe: 'suchen + Akk. ODER suchen nach + Dativ (nie „suchen für“!).',
        shortEn: 'suchen nach + Dative (or direct Accusative, never „für“!).',
        ruleDe:
          'Goldene Regel: „suchen“ nimmt Akkusativ ohne Präposition („Ich suche einen Job“) ODER „nach + Dativ“ („Ich suche nach einer Lösung“) — aber niemals „für“!',
        ruleEn:
          'Note how „meinem Hausschlüssel“ is Dative here, confirming „nach“ („suchen nach + Dative“). Never use „für“!',
      }),
verbPrepItem({
        num: 4,
        id: 'vp4-04',
        term: 'zählen',
        sentenceDe:
          'Der Bodensee zählt ___ den beliebtesten Urlaubszielen in Süddeutschland.',
        sentenceEn:
          'Lake Constance ranks among / is counted among the most popular holiday destinations in southern Germany.',
        options: [
          [
            'a',
            'zu',
            'Correct: „zählen zu + Dativ“ (= gehören zu / one of the ...).',
            'Richtig: „zählen zu + Dativ“ bedeutet „gehören zu / unter die ... fallen“.',
          ],
          [
            'b',
            'in',
            '„zählen in“ does not express belonging to a category.',
            '„in“ passt hier nicht.',
          ],
          [
            'c',
            'mit',
            '„mit“ means counting along or expecting, not ranking among a group.',
            'Zugehörigkeit zu einer Gruppe verlangt „zu“, nicht „mit“.',
          ],
          [
            'd',
            'an',
            '„an“ is wrong after „zählen“.',
            '„an“ ist falsch.',
          ],
        ],
        correct: 'a',
        shortDe: 'zählen zu + Dativ (= to rank / be counted among).',
        shortEn: 'zählen zu + Dative (= to count among / be one of).',
        ruleDe:
          'Schönes B1-Synonym für „gehören zu“ in Sachtexten: „zählen zu + Dativ“ („Berlin zählt zu den größten Städten Europas“).',
        ruleEn:
          'Formal B1 synonym for „gehören zu + Dat.“: „zählen zu + Dative“ (rank among). Note also „zählen auf + Acc.“ (count on someone)!',
      }),
verbPrepItem({
        num: 5,
        id: 'vp4-05',
        term: 'verzichten',
        sentenceDe:
          'Um Geld zu sparen, verzichtet Leonie in diesem Monat ___ teure Restaurantbesuche.',
        sentenceEn:
          'To save money, Leonie is giving up / doing without expensive restaurant visits this month.',
        options: [
          [
            'a',
            'von',
            '„verzichten von“ is ungrammatical.',
            '„von“ passt nicht zu „verzichten“.',
          ],
          [
            'b',
            'mit',
            '„mit“ does not pair with „verzichten“.',
            '„mit“ ist falsch.',
          ],
          [
            'c',
            'für',
            '„für“ is wrong after „verzichten“.',
            '„für“ passt nicht.',
          ],
          [
            'd',
            'auf',
            'Correct: „verzichten auf + Akkusativ“ (= to do without / give up / forego).',
            'Richtig: „verzichten auf + Akkusativ“ (= freiwillig ohne etwas auskommen / auf etwas verzichten).',
          ],
        ],
        correct: 'd',
        shortDe: 'verzichten auf + Akkusativ (= to do without / give up).',
        shortEn: 'verzichten auf + Accusative (= give up / do without).',
        ruleDe:
          'Typisches B1-Verb in Umwelt- und Konsumtexten: „auf das Auto / auf Plastik / auf Fleisch verzichten“ („auf + Akk.“).',
        ruleEn:
          'Very frequent in B1 lifestyle & sustainability articles: „verzichten auf + Acc.“ („auf Fleisch verzichten“ = cut out meat).',
      }),
verbPrepItem({
        num: 6,
        id: 'vp4-06',
        term: 'hoffen',
        sentenceDe:
          'Alle Händler im Zentrum hoffen in der Weihnachtszeit ___ deutlich höhere Umsätze.',
        sentenceEn:
          'All retailers in the city center are hoping for significantly higher sales during the Christmas season.',
        options: [
          [
            'a',
            'für',
            'English interference ("hope for"): German ALWAYS uses „hoffen auf + Akkusativ“, like „warten auf“!',
            'Englische Interferenz („hope for“): Genau wie „warten auf“ verlangt auch „hoffen“ immer „auf + Akkusativ“!',
          ],
          [
            'b',
            'auf',
            'Correct: „hoffen auf + Akkusativ“ („auf höhere Umsätze / auf besseres Wetter“).',
            'Richtig: „hoffen auf + Akkusativ“ (Worauf? – auf höhere Umsätze).',
          ],
          [
            'c',
            'über',
            '„hoffen über“ does not exist.',
            '„über“ passt nicht zu „hoffen“.',
          ],
          [
            'd',
            'an',
            '„an“ is wrong after „hoffen“.',
            '„an“ ist falsch.',
          ],
        ],
        correct: 'b',
        shortDe: 'hoffen auf + Akkusativ (= to hope for, wie „warten auf“).',
        shortEn: 'hoffen auf + Accusative (= to hope for).',
        ruleDe:
          'Zukunfts-Erwartungsverben nehmen meistens „auf + Akkusativ“: warten auf, hoffen auf, sich freuen auf, sich vorbereiten auf!',
        ruleEn:
          'Notice the pattern! Future-oriented verbs share „auf + Accusative“: warten auf, hoffen auf, sich freuen auf, sich vorbereiten auf.',
      }),
verbPrepItem({
        num: 7,
        id: 'vp4-07',
        term: 'protestieren',
        sentenceDe:
          'Hunderte Einwohner protestieren seit Wochen ___ den geplanten Abriss des alten Kinos.',
        sentenceEn:
          'Hundreds of residents have been protesting against the planned demolition of the old cinema for weeks.',
        options: [
          [
            'a',
            'vor',
            '„vor“ means in front of or afraid of, not opposing an action.',
            '„vor“ passt nicht zu politischem Protest.',
          ],
          [
            'b',
            'über',
            'While you complain „über“ something, protesting takes „gegen + Akkusativ“ (note Acc. „den Abriss“!).',
            'Man protestiert „gegen + Akkusativ“ (wen/was? – gegen den Abriss)!',
          ],
          [
            'c',
            'gegen',
            'Correct: „protestieren gegen + Akkusativ“ („gegen den Abriss“).',
            'Richtig: „protestieren gegen + Akkusativ“ (= to protest against).',
          ],
          [
            'd',
            'unter',
            '„unter“ means under/suffer under, not protest.',
            '„unter“ passt nicht.',
          ],
        ],
        correct: 'c',
        shortDe: 'protestieren gegen + Akkusativ (= to protest against).',
        shortEn: 'protestieren gegen + Accusative (= to protest against).',
        ruleDe:
          'Opposition nimmt „gegen + Akk.“: protestieren gegen, kämpfen gegen, sein gegen, etwas haben gegen!',
        ruleEn:
          'Opposition verbs consistently use „gegen + Accusative“: protestieren gegen, kämpfen gegen, sich wehren gegen.',
      }),
verbPrepItem({
        num: 8,
        id: 'vp4-08',
        term: 'träumen',
        sentenceDe:
          'Schon seit ihrer Kindheit träumt Mira ___ einer eigenen kleinen Bäckerei am Meer.',
        sentenceEn:
          'Ever since her childhood, Mira has been dreaming of her own little bakery by the sea.',
        options: [
          [
            'a',
            'über',
            'English "dream about" tricks many learners into „über“ — German uses „träumen von + Dativ“!',
            'Englisch „dream about“ verleitet zu „über“ – im Deutschen heißt es „träumen von + Dativ“!',
          ],
          [
            'b',
            'von',
            'Correct: „träumen von + Dativ“ („von einer eigenen Bäckerei“).',
            'Richtig: „träumen von + Dativ“ (= to dream of/about).',
          ],
          [
            'c',
            'an',
            '„an“ does not pair with „träumen“.',
            '„an“ passt nicht zu „träumen“.',
          ],
          [
            'd',
            'auf',
            '„auf“ is wrong after „träumen“.',
            '„auf“ ist falsch.',
          ],
        ],
        correct: 'b',
        shortDe: 'träumen von + Dativ (= to dream of / about).',
        shortEn: 'träumen von + Dative (= to dream of/about).',
        ruleDe:
          'Vorstellungs- und Wunschverben nehmen häufig „von + Dativ“: träumen von, schwärmen von, erzählen von, hören von!',
        ruleEn:
          'Both literal night dreams and life aspirations use „träumen von + Dative“.',
      }),
verbPrepItem({
        num: 9,
        id: 'vp4-09',
        term: 'erzählen',
        sentenceDe:
          'Am Abend hat uns unser Großvater begeistert ___ seiner ersten großen Zugreise erzählt.',
        sentenceEn:
          'In the evening, our grandfather enthusiastically told us about his first big train trip.',
        options: [
          [
            'a',
            'an',
            '„an“ is wrong after „erzählen“.',
            '„an“ passt nicht zu „erzählen“.',
          ],
          [
            'b',
            'von',
            'Correct: „erzählen von + Dativ“ („von seiner Reise“) or „über + Akk.“ (with „seiner Reise“ in Dative, only „von“ fits)!',
            'Richtig: Hier steht der Dativ „seiner ersten Zugreise“, deshalb passt nur „erzählen von + Dativ“ („über“ bräuchte Akkusativ „seine Reise“)!',
          ],
          [
            'c',
            'mit',
            '„mit“ does not introduce the story’s content.',
            '„mit“ nennt kein Thema der Erzählung.',
          ],
          [
            'd',
            'auf',
            '„auf“ is incorrect.',
            '„auf“ ist falsch.',
          ],
        ],
        correct: 'b',
        shortDe: 'erzählen von + Dativ (= tell about; Kasus „seiner Reise“ = Dativ!).',
        shortEn: 'erzählen von + Dative (= tell about).',
        ruleDe:
          'Kasus-Check! „erzählen über + Akkusativ“ wäre „über seine erste Zugreise“, aber „seiner ersten Zugreise“ ist eindeutig Dativ -> zwingend „von“!',
        ruleEn:
          'Case clue in the sentence: „seiner ersten Zugreise“ is Dative, which pairs with „von“ („über“ would require Accusative „seine erste Zugreise“)!',
      }),
verbPrepItem({
        num: 10,
        id: 'vp4-10',
        term: 'sich unterhalten (Gesprächspartner)',
        sentenceDe:
          'Auf dem Straßenfest haben wir uns lange ___ unseren neuen Nachbarn aus Österreich unterhalten.',
        sentenceEn:
          'At the street festival, we chatted for a long time with our new neighbors from Austria.',
        options: [
          [
            'a',
            'bei',
            '„bei“ names a place/person visited, not a conversation partner.',
            'Mit dem Gesprächspartner steht nicht „bei“, sondern „mit“.',
          ],
          [
            'b',
            'zu',
            '„zu“ is incorrect with „sich unterhalten“.',
            '„zu“ passt nicht zu „sich unterhalten“.',
          ],
          [
            'c',
            'mit',
            'Correct: „sich unterhalten mit + Dativ“ (person) + „über + Akk.“ (topic).',
            'Richtig: „sich mit jemandem (Dativ) über etwas (Akk.) unterhalten“ = plaudern / sich unterhalten.',
          ],
          [
            'd',
            'an',
            '„an“ is wrong after „sich unterhalten“.',
            '„an“ passt nicht.',
          ],
        ],
        correct: 'c',
        shortDe: 'sich unterhalten mit + Dativ (= chat/converse with someone).',
        shortEn: 'sich unterhalten mit + Dative (= converse with).',
        ruleDe:
          'Doppelte Struktur: Gesprächspartner = „mit + Dativ“ („unseren neuen Nachbarn“); Thema = „über + Akkusativ“! Und ohne „sich“ heißt „unterhalten“ = entertain!',
        ruleEn:
          'Reflexive „sich unterhalten mit + Dat. über + Acc.“ = have a conversation; non-reflexive „unterhalten“ = entertain/support financially!',
      }),
verbPrepItem({
        num: 11,
        id: 'vp4-11',
        term: 'umgehen',
        sentenceDe:
          'Im neuen Beruf lernt man schnell, ruhig und professionell ___ schwierigen Kunden umzugehen.',
        sentenceEn:
          'In the new job, you quickly learn to deal calmly and professionally with difficult customers.',
        options: [
          [
            'a',
            'mit',
            'Correct: Separable „umgehen mit + Dativ“ = to handle / treat / deal with (people, stress, tools).',
            'Richtig: Trennbares „umgehen mit + Dativ“ = jemanden/etwas behandeln / damit zurechtkommen (= handle/deal with).',
          ],
          [
            'b',
            'über',
            '„umgehen über“ is incorrect.',
            '„über“ passt nicht zu „umgehen“.',
          ],
          [
            'c',
            'auf',
            '„umgehen auf“ does not exist.',
            '„auf“ passt nicht.',
          ],
          [
            'd',
            'gegen',
            '„gegen“ is wrong; dealing with customers/tools uses „mit“.',
            '„gegen“ ist hier falsch.',
          ],
        ],
        correct: 'a',
        shortDe: 'umgehen mit + Dativ (= to deal with / handle).',
        shortEn: 'umgehen mit + Dative (= deal with / handle).',
        ruleDe:
          'Achtung Trennbarkeit! „mit Kunden umgehen“ (mit Stress, mit Software -> „sie geht gut damit um“, Infinitiv „umzugehen“) = deal with / handle (Nomen: der Umgang).',
        ruleEn:
          'Separable „úmgéhen mit + Dat.“ = handle/deal with (stress, clients, money, machines); noun: „der Umgang mit“.',
      }),
verbPrepItem({
        num: 12,
        id: 'vp4-12',
        term: 'sich beschäftigen',
        sentenceDe:
          'Im Geschichtsunterricht beschäftigen wir uns diese Woche intensiv ___ dem Alltag in den 1960er Jahren.',
        sentenceEn:
          'In history class this week, we are dealing intensively with / studying everyday life in the 1960s.',
        options: [
          [
            'a',
            'über',
            '„über“ is wrong; „sich beschäftigen“ takes „mit + Dativ“.',
            'Bei „sich beschäftigen“ nimmt man „mit“, nicht „über“.',
          ],
          [
            'b',
            'an',
            '„an“ does not go with „sich beschäftigen“.',
            '„an“ passt nicht.',
          ],
          [
            'c',
            'für',
            '„für“ does not pair with „sich beschäftigen“.',
            '„für“ ist falsch.',
          ],
          [
            'd',
            'mit',
            'Correct: „sich beschäftigen mit + Dativ“ („dem Alltag“).',
            'Richtig: „sich beschäftigen mit + Dativ“ (= Zeit verbringen / sich einem Thema widmen).',
          ],
        ],
        correct: 'd',
        shortDe: 'sich beschäftigen mit + Dativ (= keep busy / study / engage with).',
        shortEn: 'sich beschäftigen mit + Dative (= engage with / focus on).',
        ruleDe:
          'Typisch fürs B1-Präsentieren (Sprechen Teil 2): „Meine Präsentation beschäftigt sich mit dem Thema...“ („mit + Dat.“)!',
        ruleEn:
          'Awesome B1 Speaking Part 2 opener: „Dieses Thema beschäftigt mich / Wir beschäftigen uns mit + Dat.“.',
      }),
verbPrepItem({
        num: 13,
        id: 'vp4-13',
        term: 'zufrieden sein',
        sentenceDe:
          'Bist du ___ deiner neuen Wohnung im ruhigen Stadtteil zufrieden?',
        sentenceEn:
          'Are you satisfied with your new apartment in the quiet district?',
        options: [
          [
            'a',
            'von',
            'Note contrast: „enttäuscht / begeistert von“, BUT „zufrieden mit + Dativ“!',
            'Achtung! „enttäuscht/begeistert“ braucht „von“, aber „zufrieden“ braucht immer „mit + Dativ“!',
          ],
          [
            'b',
            'mit',
            'Correct: „zufrieden sein mit + Dativ“ („mit deiner neuen Wohnung“).',
            'Richtig: „zufrieden sein mit + Dativ“ (Womit? – mit der Wohnung / dem Ergebnis).',
          ],
          [
            'c',
            'über',
            '„zufrieden über“ is uncommon/awkward compared to standard „zufrieden mit“.',
            'Im Standarddeutschen gilt „zufrieden mit + Dativ“.',
          ],
          [
            'd',
            'für',
            '„für“ is incorrect.',
            '„für“ ist falsch.',
          ],
        ],
        correct: 'b',
        shortDe: 'zufrieden sein mit + Dativ (= satisfied with).',
        shortEn: 'zufrieden mit + Dative (= satisfied with).',
        ruleDe:
          'Adjektiv-Kontrast im selben Themenfeld: „zufrieden/unzufrieden mit + Dat.“ vs. „enttäuscht/begeistert von + Dat.“!',
        ruleEn:
          'Watch the adjective preposition contrast: „zufrieden mit + Dat.“ vs. „begeistert/enttäuscht von + Dat.“.',
      }),
verbPrepItem({
        num: 14,
        id: 'vp4-14',
        term: 'warten auf (wo-/da-)',
        sentenceDe:
          'Endlich kommt der wichtige Brief – ___ habe ich schon die ganze Woche gewartet!',
        sentenceEn:
          'Finally the important letter arrives — that is what I have been waiting for all week!',
        options: [
          [
            'a',
            'darüber',
            '„warten“ takes „auf“, never „über“.',
            '„warten“ verlangt „auf“, nicht „über“.',
          ],
          [
            'b',
            'darauf',
            'Correct: „auf einen Brief warten“ -> „darauf“ (da + r + auf before vowel) replaces "for it / for that"!',
            'Richtig: „warten auf“ -> Pronominaladverb für eine Sache = „darauf“ („r“ vor Vokal: da-r-auf)!',
          ],
          [
            'c',
            'für ihn',
            '„warten“ never pairs with „für“.',
            'Bei „warten“ sagt man nie „für“.',
          ],
          [
            'd',
            'daran',
            '„an“ goes with „denken/erinnern“, whereas „warten“ takes „auf“ -> „darauf“.',
            '„daran“ passt zu „denken an“, aber „warten auf“ ergibt „darauf“.',
          ],
        ],
        correct: 'b',
        shortDe: 'warten auf + Sache -> darauf („Darauf habe ich gewartet!“).',
        shortEn: 'warten auf + thing -> darauf (“that’s what I waited for”).',
        ruleDe:
          'Pronominaladverb-Regel für Sachen: Präposition + „es/das“ wird zu „da(r) + Präposition“ (bei Vokal mit -r-: da-r-auf)! Für Personen bleibt „auf ihn/sie“.',
        ruleEn:
          'Things (not people!) replace „auf das“ with „da(r) + prep“ -> „darauf“! Keep the linking -r- whenever the preposition starts with a vowel.',
      }),
verbPrepItem({
        num: 15,
        id: 'vp4-15',
        term: 'sich freuen / sprechen über (Fragewort)',
        sentenceDe:
          '___ haben sich denn die Kinder nach der Schule so laut gefreut?',
        sentenceEn:
          'What were the children so loudly happy about after school?',
        options: [
          [
            'a',
            'Über was',
            'In standard B1 German, questions about non-human things use „wo(r) + Präposition“ -> „Worüber“, preferred over colloquial „Über was“.',
            'Standardsprachlich (Grammatik B1) verbindet man „wo(r) + Präposition“ für Sachen -> „Worüber“!',
          ],
          [
            'b',
            'Worauf',
            '„Worauf“ fits future anticipation („sich freuen auf“); „nach der Schule“ already happened -> „sich freuen über“ -> „Worüber“!',
            '„nach der Schule“ ist Vergangenheit („haben sich gefreut“ -> „über“) -> Fragewort „Worüber“!',
          ],
          [
            'c',
            'Worüber',
            'Correct: „sich freuen über + Sache“ -> question word „Worüber?“ (wo + r + über)!',
            'Richtig: „sich freuen über“ (Gegenwart/Vergangenheit) -> Fragewort für eine Sache = „Worüber?“!',
          ],
          [
            'd',
            'Wovon',
            '„Wovon“ comes from „von“ (e.g. träumen von / erzählen von), not „sich freuen über“.',
            '„Wovon“ gehört zu „von“ (z. B. träumen von), nicht zu „sich freuen“.',
          ],
        ],
        correct: 'c',
        shortDe: 'sich freuen über -> Fragewort für Sachen = Worüber? (Person: Über wen?).',
        shortEn: 'sich freuen über + thing -> question word „Worüber?“',
        ruleDe:
          'Frage-Regel für Präpositionalverben: Bei Personen „Über wen? / Auf wen?“, bei Sachen „Worüber? / Worauf? / Woran? / Womit?“!',
        ruleEn:
          'Question rule: Person -> Prep + wen/wem („Über wen?“); Thing/event -> „wo(r) + Prep“ („Worüber?“).',
      }),
verbPrepItem({
        num: 16,
        id: 'vp4-16',
        term: 'denken / sich erinnern an (da-)',
        sentenceDe:
          'Du willst morgen zum Amt gehen? Denk bitte ___, auch deine Meldebestätigung mitzunehmen!',
        sentenceEn:
          'You want to go to the office tomorrow? Please remember to take your registration certificate along too!',
        options: [
          [
            'a',
            'darauf',
            '„auf“ fits „warten/hoffen“, whereas „denken“ uses „an“ -> „daran“!',
            '„darauf“ gehört zu „warten auf“; „denken an“ bildet „daran“!',
          ],
          [
            'b',
            'daran',
            'Correct: „denken an + Nebensatz/Infinitiv“ requires the placeholder „daran“ in the main clause!',
            'Richtig: „denken an“ + Infinitiv-Satz braucht im Hauptsatz zwingend das Korrelat „daran“!',
          ],
          [
            'c',
            'darüber',
            '„über“ pairs with „nachdenken“ („darüber nachdenken“), whereas remembering „not to forget“ is „daran denken“.',
            '„darüber“ gehört zu „nachdenken“; für „nicht vergessen“ gilt „daran denken“.',
          ],
          [
            'd',
            'dafür',
            '„dafür“ belongs to verbs with „für“, not „denken an“.',
            '„dafür“ passt nicht zu „denken“.',
          ],
        ],
        correct: 'b',
        shortDe: 'denken an + zu-Infinitiv -> „Denk bitte daran, ... mitzunehmen!“',
        shortEn: 'denken an + clause -> placeholder „daran“.',
        ruleDe:
          'Prüfungs-Muster in Sprachbausteine Teil 1: Wenn ein Verb mit Präposition vor einem „dass“- oder „zu“-Satz steht, setzt man ein „da(r)-“-Wort ein: „Ich denke daran, dass...“!',
        ruleEn:
          'Essential Sprachbausteine rule: Prepositional verbs keep their preposition as „da(r)-“ before a „dass“ or „zu“ clause („Denk daran, dass...“)!',
      }),
verbPrepItem({
        num: 17,
        id: 'vp4-17',
        term: 'sich beschäftigen / anfangen mit (da-)',
        sentenceDe:
          'Ich habe gehört, Sie ziehen bald um – ___ haben Sie ja bestimmt gerade sehr viel zu tun.',
        sentenceEn:
          'I heard you are moving soon — you must certainly have a lot to do with that right now.',
        options: [
          [
            'a',
            'damit',
            'Correct: „viel zu tun haben mit“ / „anfangen mit“ -> refers back to a whole situation with „damit“!',
            'Richtig: „zu tun haben mit“ -> Rückbezug auf den Umzug (Sache/Situation) = „damit“ (kein „r“ vor Konsonant „m“)!',
          ],
          [
            'b',
            'mit ihm',
            '„ihm“ is only used when referring back to a male person or masculine object, never to a whole action/sentence!',
            'Für einen ganzen Sachverhalt („Sie ziehen bald um“) nutzt man immer „damit“, nie „mit ihm“!',
          ],
          [
            'c',
            'darum',
            '„darum“ means "that’s why" or refers to „um“ verbs („kümmern um“), not „mit“.',
            '„darum“ passt zu „sich kümmern um“, nicht zu „zu tun haben mit“.',
          ],
          [
            'd',
            'davor',
            '„davor“ pairs with „vor“ (Angst haben vor).',
            '„davor“ gehört zu „Angst haben vor“.',
          ],
        ],
        correct: 'a',
        shortDe: 'zu tun haben / anfangen mit (ganze Situation) -> damit (ohne r).',
        shortEn: 'referring back to an action with „mit“ -> „damit“.',
        ruleDe:
          'Kein „r“ nötig vor Konsonanten! „da + mit“ -> damit, „da + für“ -> dafür, „da + von“ -> davon. Vor Vokalen dagegen mit -r-: daran, darauf, darüber.',
        ruleEn:
          'Consonant vs. vowel check: „da + mit = damit“ (no r), vs. „da + r + auf = darauf“ (inserts r before vowel)!',
      }),
verbPrepItem({
        num: 18,
        id: 'vp4-18',
        term: 'sich interessieren für (wo-)',
        sentenceDe:
          'Unsere Schule bietet 15 verschiedene AGs an – ___ interessierst du dich am meisten?',
        sentenceEn:
          'Our school offers 15 different clubs — what are you most interested in?',
        options: [
          [
            'a',
            'Woran',
            '„Woran“ goes with „an“ (denken an, teilnehmen an), NOT „sich interessieren für“!',
            '„Woran“ gehört zu „an“ (z. B. denken an), aber „sich interessieren“ verlangt „für“ -> „Wofür“!',
          ],
          [
            'b',
            'Worauf',
            '„Worauf“ goes with „auf“ (warten/hoffen auf).',
            '„Worauf“ gehört zu „auf“, nicht zu „für“.',
          ],
          [
            'c',
            'Wovon',
            '„Wovon“ goes with „von“ (träumen/abhängen von).',
            '„Wovon“ gehört zu „von“.',
          ],
          [
            'd',
            'Wofür',
            'Correct: „sich interessieren für“ + thing/activity -> „Wofür?“ (no -r- because „für“ starts with consonant f!).',
            'Richtig: „sich interessieren für“ -> Fragewort „Wofür?“ (kein -r-, weil „für“ mit Konsonant f beginnt!).',
          ],
        ],
        correct: 'd',
        shortDe: 'sich interessieren für -> Fragewort = Wofür? (für Personen: Für wen?).',
        shortEn: 'sich interessieren für + thing -> question word „Wofür?“',
        ruleDe:
          'Merksystem: „sich interessieren FÜR“ -> Antwort „DAFÜR“ -> Frage „WOFÜR?“! Alle drei tragen dieselbe Präposition „für“.',
        ruleEn:
          'Keep the preposition aligned across statement, answer & question: interessieren für -> dafür -> Wofür?',
      }),
verbPrepItem({
        num: 19,
        id: 'vp4-19',
        term: 'danken / helfen / passen — da(r)- Kontrast: sich gewöhnen an',
        sentenceDe:
          'Früher fand ich die Kälte im Winter schlimm, aber inzwischen habe ich mich ___ gewöhnt.',
        sentenceEn:
          'In the past I found the winter cold terrible, but by now I have gotten used to it.',
        options: [
          [
            'a',
            'dazu',
            'Remember: English "used to" misleads learners into „zu“ — „sich gewöhnen“ takes „an“, hence „daran“!',
            'Englische Interferenz („used to“): „sich gewöhnen“ verlangt „an“, also heißt das Pronominaladverb „daran“!',
          ],
          [
            'b',
            'daran',
            'Correct: „sich gewöhnen an“ -> referring back to „die Kälte“ = „daran“!',
            'Richtig: „sich gewöhnen an die Kälte“ -> Rückbezug = „daran“!',
          ],
          [
            'c',
            'darüber',
            '„über“ does not combine with „sich gewöhnen“.',
            '„über“ passt nicht zu „sich gewöhnen“.',
          ],
          [
            'd',
            'damit',
            '„mit“ goes with „zufrieden sein“, not „sich gewöhnen“.',
            '„damit“ passt zu „zufrieden“, nicht zu „sich gewöhnen an“.',
          ],
        ],
        correct: 'b',
        shortDe: 'sich gewöhnen an + Sache -> daran (nie „dazu“!).',
        shortEn: 'sich gewöhnen an + thing -> „daran“ (never „dazu“!).',
        ruleDe:
          'So testen B1-Prüfungen „Verben mit Präposition“ indirekt: Sie verstecken die Präposition im Wort „daran / darauf / worüber“!',
        ruleEn:
          'B1 exams love hiding verb prepositions inside „daran / darauf / worüber“! Always trace the verb back first: „sich gewöhnen AN“ -> „daran“.',
      }),
      verbPrepItem({
        "num": 20,
        "id": "vp4-20",
        "term": "teilnehmen (da-)",
        "sentenceDe": "Unser Verein organisiert morgen ein großes Turnier – möchtest du auch ___ teilnehmen?",
        "sentenceEn": "Our club is organizing a big tournament tomorrow — would you like to take part in it too?",
        "options": [
          [
            "a",
            "darin",
            "Wait: „teilnehmen“ takes „an“, NOT „in“ — so „da + r + an“ gives „daran“!",
            "Vorsicht: Englisch „participate in“ verleitet zu „darin“, aber „teilnehmen“ braucht „an“ -> „daran“!"
          ],
          [
            "b",
            "daran",
            "Correct: „teilnehmen AN + Turnier“ -> referring back to a thing/event = „daran“!",
            "Richtig: „teilnehmen an“ -> Pronominaladverb für das Turnier = „daran“!"
          ],
          [
            "c",
            "darauf",
            "„darauf“ pairs with „auf“ (warten/hoffen auf), not „teilnehmen an“.",
            "„darauf“ gehört zu „warten auf“, nicht zu „teilnehmen an“."
          ],
          [
            "d",
            "damit",
            "„damit“ pairs with „mit“ (anfangen mit), not „teilnehmen an“.",
            "„damit“ gehört zu „mit“, nicht zu „teilnehmen an“."
          ]
        ],
        "correct": "b",
        "shortDe": "teilnehmen an + Sache -> daran (nie „darin“!).",
        "shortEn": "teilnehmen an + event -> „daran“ (never „darin“!).",
        "ruleDe": "Prüfungs-Liebling in Sprachbausteine B1: Zuerst das Verb checken („teilnehmen AN“), dann „da + r + an = daran“ bilden!",
        "ruleEn": "Classic B1 exam trick: trace the verb back first („teilnehmen AN“), then form „da + r + an = daran“!"
      }),
    ],
  },
  {
    id: 'vocab-prep-05',
    orderNumber: 15,
    cefrLevel: 'B1',
    testType: 'verb_preposition',
    titleDe: 'Verben + Präposition 5 · Wichtige B1-Adjektive & Ausdrücke',
    titleEn: 'Verbs + Prepositions 5 · High-Frequency B1 Adjectives + Prep',
    themeDe: 'verantwortlich für, geeignet für, gespannt auf, begeistert von, enttäuscht von',
    themeEn: 'verantwortlich für, geeignet für, gespannt auf, begeistert von, enttäuscht von',
    descriptionDe:
      '20 häufig geprüfte B1-Adjektive und Wendungen mit festen Präpositionen aus telc-Sprachbausteine und E-Mails.',
    descriptionEn:
      '20 essential B1 adjectives and expressions with fixed prepositions tested in Sprachbausteine and Writing.',
    recommendedMinutes: 12,
    passThreshold: 12,
    questions: [
      verbPrepItem({
        "num": 1,
        "id": "vp5-01",
        "term": "verantwortlich sein",
        "sentenceDe": "Als Teamleiterin ist Frau Schulz ___ die Planung der neuen Schichten verantwortlich.",
        "sentenceEn": "As team leader, Ms. Schulz is responsible for planning the new shifts.",
        "options": [
          [
            "a",
            "für",
            "Correct: „verantwortlich sein für + Akkusativ“ matches English “responsible for”.",
            "Richtig: „verantwortlich sein für + Akkusativ“ (genau wie „sorgen für“)."
          ],
          [
            "b",
            "über",
            "„über“ does not pair with „verantwortlich“.",
            "„über“ passt nicht zu „verantwortlich“."
          ],
          [
            "c",
            "auf",
            "„auf“ is wrong after „verantwortlich“.",
            "„auf“ ist falsch."
          ],
          [
            "d",
            "mit",
            "„mit“ is wrong after „verantwortlich“.",
            "„mit“ passt nicht zu „verantwortlich“."
          ]
        ],
        "correct": "a",
        "shortDe": "verantwortlich sein für + Akkusativ (= responsible for).",
        "shortEn": "verantwortlich sein für + Acc. (= responsible for).",
        "ruleDe": "Direkt merkbar: „verantwortlich FÜR + Akkusativ“ (z. B. für die Sicherheit verantwortlich sein).",
        "ruleEn": "Easy match: „verantwortlich FÜR + Acc.“ = responsible for!"
      }),
      verbPrepItem({
        "num": 2,
        "id": "vp5-02",
        "term": "geeignet sein",
        "sentenceDe": "Dieser leichte Fahrradweg am Fluss entlang ist besonders ___ Familien mit Kindern geeignet.",
        "sentenceEn": "This easy bike path along the river is especially suitable for families with children.",
        "options": [
          [
            "a",
            "zu",
            "„geeignet zu“ is wrong in this structure; German uses „für“.",
            "Vor Zielgruppen/Personen gilt nicht „zu“, sondern „für“!"
          ],
          [
            "b",
            "für",
            "Correct: „geeignet sein für + Akkusativ“ (“für Familien”) = suitable for.",
            "Richtig: „geeignet für + Akkusativ“ (z. B. für Anfänger geeignet)."
          ],
          [
            "c",
            "an",
            "„an“ is incorrect.",
            "„an“ passt nicht zu „geeignet“."
          ],
          [
            "d",
            "über",
            "„über“ is wrong.",
            "„über“ passt nicht."
          ]
        ],
        "correct": "b",
        "shortDe": "geeignet sein für + Akkusativ (= suitable for).",
        "shortEn": "geeignet sein für + Acc. (= suitable for).",
        "ruleDe": "Steht auf fast jeder B1-Veranstaltungsanzeige: „Für Kinder / Senioren / Anfänger gut geeignet“.",
        "ruleEn": "Appears constantly in Lesen Teil 1/3 ads: „geeignet FÜR + Acc.“ = suitable for ..."
      }),
      verbPrepItem({
        "num": 3,
        "id": "vp5-03",
        "term": "bekannt sein",
        "sentenceDe": "Unsere kleine Stadt ist besonders ___ ihr historisches Rathaus und das Weinfest bekannt.",
        "sentenceEn": "Our small town is especially well-known for its historic town hall and wine festival.",
        "options": [
          [
            "a",
            "von",
            "„von“ expresses who knows it, NOT the reason it is famous for.",
            "Für den Grund/die Sehenswürdigkeit gilt „für“, nicht „von“."
          ],
          [
            "b",
            "über",
            "„über“ is wrong with „bekannt“.",
            "„über“ passt nicht."
          ],
          [
            "c",
            "für",
            "Correct: „bekannt / berühmt sein für + Akkusativ“ (= famous/known for).",
            "Richtig: „bekannt / berühmt sein für + Akkusativ“!"
          ],
          [
            "d",
            "mit",
            "„bekannt mit“ means personally acquainted with a person, not famous for a sight.",
            "„mit“ gilt nicht für Dinge, für die ein Ort berühmt ist."
          ]
        ],
        "correct": "c",
        "shortDe": "bekannt / berühmt sein für + Akk. (= known / famous for).",
        "shortEn": "bekannt / berühmt sein für + Acc. (= famous for).",
        "ruleDe": "Einfache Regel: „bekannt FÜR“, „berühmt FÜR“, „dankbar FÜR“, „geeignet FÜR“ -> alle mit Akkusativ!",
        "ruleEn": "Quick „für“ family: „bekannt für“, „berühmt für“, „geeignet für“, „dankbar für“!"
      }),
      verbPrepItem({
        "num": 4,
        "id": "vp5-04",
        "term": "neugierig sein",
        "sentenceDe": "Alle Gäste sind schon sehr neugierig ___ das neue Restaurant neben dem Theater.",
        "sentenceEn": "All guests are already very curious about the new restaurant next to the theater.",
        "options": [
          [
            "a",
            "über",
            "Avoid English interference (“curious about”): German uses „auf“, NOT „über“!",
            "Achtung Englisch-Falle („curious about“): Auf Deutsch immer „neugierig AUF“!"
          ],
          [
            "b",
            "für",
            "„für“ is wrong with „neugierig“.",
            "„für“ passt nicht zu „neugierig“."
          ],
          [
            "c",
            "an",
            "„an“ goes with „interessiert an“, whereas „neugierig“ takes „auf“!",
            "„interessiert an“, aber „neugierig AUF“!"
          ],
          [
            "d",
            "auf",
            "Correct: „neugierig sein auf + Akkusativ“ (= curious about / eager to see).",
            "Richtig: „neugierig auf + Akkusativ“ (wie „gespannt auf“!)."
          ]
        ],
        "correct": "d",
        "shortDe": "neugierig auf + Akk. (= curious about — nie „über“!).",
        "shortEn": "neugierig auf + Acc. (= curious about).",
        "ruleDe": "Erwartungs-Gruppe merken: „gespannt AUF“, „neugierig AUF“, „sich freuen AUF“ (Zukunft)!",
        "ruleEn": "Expectation group with „auf“: „neugierig auf“, „gespannt auf“, „sich freuen auf“!"
      }),
      verbPrepItem({
        "num": 5,
        "id": "vp5-05",
        "term": "gespannt sein",
        "sentenceDe": "Ich bin schon sehr gespannt ___ die Antwort der Firma auf meine Bewerbung.",
        "sentenceEn": "I am already very excited / eager to hear the company’s answer to my application.",
        "options": [
          [
            "a",
            "auf",
            "Correct: „gespannt sein auf + Akkusativ“ means looking forward eagerly to news/results.",
            "Richtig: „gespannt sein auf + Akkusativ“ (wie in E-Mails: „Ich bin gespannt auf Ihre Antwort“)."
          ],
          [
            "b",
            "über",
            "„über“ is wrong with „gespannt“.",
            "„über“ passt nicht zu „gespannt“."
          ],
          [
            "c",
            "für",
            "„für“ is incorrect.",
            "„für“ ist falsch."
          ],
          [
            "d",
            "von",
            "„von“ does not pair with „gespannt“.",
            "„von“ ist falsch."
          ]
        ],
        "correct": "a",
        "shortDe": "gespannt sein auf + Akkusativ (= eager for / curious about).",
        "shortEn": "gespannt sein auf + Acc. (= excited to hear/see).",
        "ruleDe": "Toller Schlusssatz für B1-E-Mails: „Ich bin schon sehr auf Ihre Rückmeldung gespannt.“",
        "ruleEn": "Useful B1 email phrase: „Ich bin gespannt auf ...“ = I am excited/eager to hear about ..."
      }),
      verbPrepItem({
        "num": 6,
        "id": "vp5-06",
        "term": "begeistert sein",
        "sentenceDe": "Unser ganzes Team war ___ dem gemeinsamen Ausflug in die Berge absolut begeistert.",
        "sentenceEn": "Our whole team was absolutely thrilled/enthusiastic about the joint trip to the mountains.",
        "options": [
          [
            "a",
            "über",
            "Colloquial „über“ happens sometimes, but standard B1 teaches „begeistert sein von + Dativ“!",
            "B1-Standardgrammatik verlangt „begeistert VON + Dativ“ („von dem Ausflug“)!"
          ],
          [
            "b",
            "von",
            "Correct: „begeistert sein von + Dativ“ means to be thrilled/enthusiastic about something.",
            "Richtig: „begeistert sein von + Dativ“ („vom Essen / vom Konzert begeistert“)!"
          ],
          [
            "c",
            "für",
            "„für“ is incorrect after „begeistert“.",
            "„für“ passt nicht zu „begeistert“."
          ],
          [
            "d",
            "mit",
            "„mit“ goes with „zufrieden mit“, NOT „begeistert von“.",
            "„zufrieden MIT“, aber „begeistert VON“!"
          ]
        ],
        "correct": "b",
        "shortDe": "begeistert sein von + Dativ (= thrilled about).",
        "shortEn": "begeistert sein von + Dative (= enthusiastic about).",
        "ruleDe": "Gegensatz mit VON merken: „begeistert VON + Dativ“ (thrilled) vs. „enttäuscht VON + Dativ“ (disappointed)!",
        "ruleEn": "Easy contrast with VON + Dative: „begeistert von“ (thrilled) & „enttäuscht von“ (disappointed)!"
      }),
      verbPrepItem({
        "num": 7,
        "id": "vp5-07",
        "term": "enttäuscht sein",
        "sentenceDe": "Viele Kunden waren ___ der schlechten Qualität des teuren Produkts sehr enttäuscht.",
        "sentenceEn": "Many customers were very disappointed by/with the poor quality of the expensive product.",
        "options": [
          [
            "a",
            "mit",
            "Avoid „mit“ (English “disappointed with”) — German uses „enttäuscht von“ (or „über“)!",
            "Nicht mit „mit“ aus Englisch „with“ übersetzen! Standard ist „enttäuscht VON + Dativ“!"
          ],
          [
            "b",
            "auf",
            "„auf“ is wrong after „enttäuscht“.",
            "„auf“ ist falsch."
          ],
          [
            "c",
            "von",
            "Correct: „enttäuscht sein von + Dativ“ expresses disappointment in someone or a result.",
            "Richtig: „enttäuscht von + Dativ“ („von der Qualität / von einem Freund“)."
          ],
          [
            "d",
            "für",
            "„für“ is incorrect.",
            "„für“ passt nicht."
          ]
        ],
        "correct": "c",
        "shortDe": "enttäuscht sein von + Dativ (nie „mit“!).",
        "shortEn": "enttäuscht sein von + Dative (never “mit”!).",
        "ruleDe": "Typisch in Produktbewertungen (telc Lesen): „enttäuscht VON + Dativ“ — niemals „mit“ verwenden!",
        "ruleEn": "Common complaint trap: NEVER say „enttäuscht mit“! Always use „enttäuscht VON + Dative“ (or „über“ for an event)."
      }),
      verbPrepItem({
        "num": 8,
        "id": "vp5-08",
        "term": "abhängig sein",
        "sentenceDe": "Die Öffnungszeiten des Freibads sind im Sommer stark ___ dem aktuellen Wetter abhängig.",
        "sentenceEn": "The opening hours of the outdoor pool in summer depend strongly on the current weather.",
        "options": [
          [
            "a",
            "auf",
            "Avoid English “dependent on” -> never „auf“! Both verb & adjective take „von“.",
            "Englische Falle („dependent ON“)! Im Deutschen immer „abhängig VON + Dativ“!"
          ],
          [
            "b",
            "über",
            "„über“ is wrong with „abhängig“.",
            "„über“ ist falsch."
          ],
          [
            "c",
            "an",
            "„an“ is wrong with „abhängig“.",
            "„an“ passt nicht."
          ],
          [
            "d",
            "von",
            "Correct: „abhängig sein von + Dativ“ (just like the verb „abhängen von“)!",
            "Richtig: Wie das Verb „abhängen“ steht auch „abhängig sein“ immer mit „von + Dativ“!"
          ]
        ],
        "correct": "d",
        "shortDe": "abhängig sein von + Dativ (= dependent on).",
        "shortEn": "abhängig sein von + Dative (= dependent on).",
        "ruleDe": "Parallel merken: Verb „abhängen VON“ + Adjektiv „abhängig VON“ + Gegenteil „unabhängig VON“ — immer Dativ!",
        "ruleEn": "Same preposition for the whole family: „abhängen von“, „abhängig von“, „unabhängig von“ (+ Dative)!"
      }),
      verbPrepItem({
        "num": 9,
        "id": "vp5-09",
        "term": "dankbar sein",
        "sentenceDe": "Ich bin meinen Kolleginnen wirklich sehr dankbar ___ ihre spontane Hilfe gestern.",
        "sentenceEn": "I am really very grateful to my colleagues for their spontaneous help yesterday.",
        "options": [
          [
            "a",
            "für",
            "Correct: „jemandem (Dat.) für + Akkusativ dankbar sein“ = grateful to someone for something.",
            "Richtig: Wie bei „danken für“ steht auch „dankbar sein FÜR + Akkusativ“!"
          ],
          [
            "b",
            "über",
            "„über“ is wrong after „dankbar“.",
            "„über“ passt nicht zu „dankbar“."
          ],
          [
            "c",
            "auf",
            "„auf“ is incorrect.",
            "„auf“ ist falsch."
          ],
          [
            "d",
            "mit",
            "„mit“ does not pair with „dankbar“.",
            "„mit“ ist falsch."
          ]
        ],
        "correct": "a",
        "shortDe": "dankbar sein für + Akkusativ (= grateful for).",
        "shortEn": "dankbar sein für + Accusative (= grateful for).",
        "ruleDe": "Verb & Adjektiv gleich: „danken FÜR“ -> „dankbar sein FÜR + Akkusativ“!",
        "ruleEn": "Same pattern as the verb: „danken für“ -> „dankbar sein für + Acc.“!"
      }),
      verbPrepItem({
        "num": 10,
        "id": "vp5-10",
        "term": "traurig sein",
        "sentenceDe": "Meine Tochter war gestern sehr traurig ___ die Absage des Schulkonzerts.",
        "sentenceEn": "My daughter was very sad yesterday about the cancellation of the school concert.",
        "options": [
          [
            "a",
            "für",
            "„für“ is incorrect.",
            "„für“ passt nicht zu „traurig“."
          ],
          [
            "b",
            "über",
            "Correct: „traurig / glücklich / froh sein über + Akkusativ“ — emotions about a present/past fact take „über“!",
            "Richtig: Gefühlsadjektive über ein Ereignis nehmen „über + Akkusativ“ („traurig über die Absage“)."
          ],
          [
            "c",
            "von",
            "„von“ is not standard here.",
            "Standard ist „traurig über + Akkusativ“."
          ],
          [
            "d",
            "an",
            "„an“ is wrong with „traurig“.",
            "„an“ ist falsch."
          ]
        ],
        "correct": "b",
        "shortDe": "traurig / glücklich / froh sein über + Akkusativ.",
        "shortEn": "traurig / glücklich / froh über + Acc. (= sad/happy about).",
        "ruleDe": "Gefühlsregel mit ÜBER: „glücklich über“, „froh über“, „traurig über“, „sich ärgern über“, „sich freuen über“!",
        "ruleEn": "Emotion rule: feelings reacting to news/events take „ÜBER + Acc.“ (froh, glücklich, traurig über)."
      }),
      verbPrepItem({
        "num": 11,
        "id": "vp5-11",
        "term": "glücklich sein",
        "sentenceDe": "Wir sind total glücklich ___ unseren neuen Balkon mit Blick auf den ruhigen Park.",
        "sentenceEn": "We are totally happy about our new balcony overlooking the quiet park.",
        "options": [
          [
            "a",
            "mit",
            "While people sometimes say „mit“, standard emotion expressions take „über + Akk.“ (or „mit“ for people/situations; here „unseren neuen Balkon“ is Accusative -> „über“!).",
            "Schau auf den Kasus: „unseren neuen Balkon“ ist Akkusativ! „mit“ bräuchte Dativ („unserem“), also passt hier nur „über“!"
          ],
          [
            "b",
            "auf",
            "„auf“ does not fit „glücklich“.",
            "„auf“ ist falsch."
          ],
          [
            "c",
            "über",
            "Correct: „glücklich sein über + Akkusativ“ (“unseren neuen Balkon” is Accusative)!",
            "Richtig: „glücklich sein über + Akkusativ“ („über unseren neuen Balkon“)!"
          ],
          [
            "d",
            "für",
            "„für“ does not express happiness about something.",
            "„für“ passt nicht zu „glücklich“."
          ]
        ],
        "correct": "c",
        "shortDe": "glücklich sein über + Akkusativ (= happy about).",
        "shortEn": "glücklich sein über + Accusative (= happy about).",
        "ruleDe": "Kasus-Tipp für Sprachbausteine: „unseren“ = Akkusativ! Deshalb muss es „über + Akk.“ sein (nicht „mit“)!",
        "ruleEn": "Case clue in exams: „unseren Balkon“ is Accusative, which confirms „über + Acc.“ (not „mit“ + Dat.)!"
      }),
      verbPrepItem({
        "num": 12,
        "id": "vp5-12",
        "term": "wütend sein (Person)",
        "sentenceDe": "Meine Schwester ist noch immer wütend ___ mich, weil ich ihren Geburtstag vergessen habe.",
        "sentenceEn": "My sister is still angry with me because I forgot her birthday.",
        "options": [
          [
            "a",
            "zu",
            "Avoid English “angry at” -> not „zu“!",
            "Englische Interferenz („at“) -> nicht „zu“!"
          ],
          [
            "b",
            "mit",
            "„wütend mit“ is wrong in German (for a person use „auf“!).",
            "Vor Personen sagt man im Deutschen nicht „wütend mit“, sondern „auf“!"
          ],
          [
            "c",
            "gegen",
            "„gegen“ is not used with „wütend“.",
            "„gegen“ passt nicht zu „wütend“."
          ],
          [
            "d",
            "auf",
            "Correct: „wütend / sauer / böse sein auf + Akkusativ“ is used for being angry at a person.",
            "Richtig: Gegenüber einer Person sagt man „wütend / böse auf + Akkusativ“ („auf mich“)!"
          ]
        ],
        "correct": "d",
        "shortDe": "wütend / böse auf + Akk. (Person) vs. über + Akk. (Situation).",
        "shortEn": "wütend / böse auf + Acc. (person) vs. über + Acc. (event).",
        "ruleDe": "Unterscheide sauber: auf eine Person wütend = „AUF + Akk.“ („auf mich“); über ein Problem wütend = „ÜBER + Akk.“!",
        "ruleEn": "Angry AT a person = „auf + Acc.“ („auf mich“); angry ABOUT a situation = „über + Acc.“!"
      }),
      verbPrepItem({
        "num": 13,
        "id": "vp5-13",
        "term": "freundlich sein",
        "sentenceDe": "Die Verkäuferin war trotz des großen Einkaufsstresses sehr freundlich ___ allen Kunden.",
        "sentenceEn": "Despite the big shopping rush, the saleswoman was very friendly to all customers.",
        "options": [
          [
            "a",
            "zu",
            "Correct: „freundlich / nett / höflich sein zu + Dativ“ (“allen Kunden”) = friendly/nice to someone.",
            "Richtig: Verhalten gegenüber Menschen nimmt „zu + Dativ“ („freundlich zu jemandem“)!"
          ],
          [
            "b",
            "mit",
            "„freundlich mit“ is incorrect for how you treat someone.",
            "Verhalten gegenüber Personen verlangt „zu“, nicht „mit“."
          ],
          [
            "c",
            "für",
            "„für“ is wrong after „freundlich“.",
            "„für“ ist falsch."
          ],
          [
            "d",
            "auf",
            "„auf“ goes with anger („böse auf“), NOT friendliness („freundlich zu“)!",
            "„böse AUF“, aber „freundlich / nett ZU + Dativ“!"
          ]
        ],
        "correct": "a",
        "shortDe": "freundlich / nett / höflich zu + Dativ (= nice/polite to).",
        "shortEn": "freundlich / nett / höflich zu + Dative.",
        "ruleDe": "Gegenteil-Kontrast: „nett / freundlich / höflich ZU + Dativ“, aber „wütend / böse AUF + Akkusativ“!",
        "ruleEn": "Personality attitude contrast: nice/polite „ZU + Dative“, angry „AUF + Accusative“!"
      }),
      verbPrepItem({
        "num": 14,
        "id": "vp5-14",
        "term": "fertig sein",
        "sentenceDe": "Sag mir bitte kurz Bescheid, sobald du ___ dem Korrigieren des Briefes fertig bist.",
        "sentenceEn": "Please let me know briefly as soon as you are finished correcting the letter.",
        "options": [
          [
            "a",
            "von",
            "„fertig von“ is incorrect.",
            "„von“ passt nicht zu „fertig“."
          ],
          [
            "b",
            "mit",
            "Correct: „fertig sein mit + Dativ“ (“mit der Arbeit / mit dem Kochen”) = finished with.",
            "Richtig: „fertig sein mit + Dativ“ („mit der Arbeit / mit dem Essen fertig“)!"
          ],
          [
            "c",
            "an",
            "„an“ is wrong here.",
            "„an“ passt nicht."
          ],
          [
            "d",
            "für",
            "„fertig für“ means ready FOR something later (“ready for the trip”), whereas finishing a task takes „mit“!",
            "„fertig für“ = bereit für später, aber abschließen heißt „fertig MIT + Dativ“!"
          ]
        ],
        "correct": "b",
        "shortDe": "fertig sein mit + Dativ (= finished with a task).",
        "shortEn": "fertig sein mit + Dative (= finished with).",
        "ruleDe": "Wie bei „aufhören mit“ -> etwas beenden = „fertig MIT + Dativ“!",
        "ruleEn": "Like „aufhören mit“, finishing an activity uses „fertig MIT + Dative“!"
      }),
      verbPrepItem({
        "num": 15,
        "id": "vp5-15",
        "term": "typisch sein",
        "sentenceDe": "Pünktlichkeit am Arbeitsplatz ist für viele Menschen typisch ___ die Kultur hier.",
        "sentenceEn": "Punctuality at the workplace is typical of the culture here for many people.",
        "options": [
          [
            "a",
            "von",
            "Avoid English “typical OF” -> in German NEVER „von“, always „typisch für“!",
            "Englische Falle („typical OF“): Auf Deutsch immer „typisch FÜR + Akkusativ“!"
          ],
          [
            "b",
            "mit",
            "„mit“ does not pair with „typisch“.",
            "„mit“ passt nicht."
          ],
          [
            "c",
            "für",
            "Correct: „typisch für + Akkusativ“ (“für die Kultur”) = typical of/for.",
            "Richtig: „typisch für + Akkusativ“ (nie „von“!)."
          ],
          [
            "d",
            "an",
            "„an“ is wrong with „typisch“.",
            "„an“ ist falsch."
          ]
        ],
        "correct": "c",
        "shortDe": "typisch für + Akkusativ (= typical of — nie „von“!).",
        "shortEn": "typisch für + Acc. (= typical of).",
        "ruleDe": "Rote Karte für Englisch „typical of“: Im Deutschen immer „typisch FÜR + Akkusativ“ (typisch für Berlin, typisch für ihn)!",
        "ruleEn": "Big English interference fix: English says “typical OF”, German ALWAYS says „typisch FÜR + Acc.“!"
      }),
      verbPrepItem({
        "num": 16,
        "id": "vp5-16",
        "term": "froh sein",
        "sentenceDe": "Nach den kalten Tagen bin ich wirklich froh ___ jeden kleinen Sonnenstrahl heute.",
        "sentenceEn": "After the cold days, I am really glad about every little ray of sunshine today.",
        "options": [
          [
            "a",
            "mit",
            "„mit“ needs Dative, while „jeden kleinen Sonnenstrahl“ is Accusative — plus „froh“ takes „über“!",
            "„jeden kleinen Sonnenstrahl“ steht im Akkusativ -> passt nicht zu „mit“!"
          ],
          [
            "b",
            "für",
            "„für“ is wrong with „froh“ here.",
            "„für“ passt nicht zu „froh“."
          ],
          [
            "c",
            "auf",
            "„auf“ is incorrect with „froh“.",
            "„auf“ ist falsch."
          ],
          [
            "d",
            "über",
            "Correct: „froh sein über + Akkusativ“ = glad/happy about something present or past.",
            "Richtig: „froh über + Akkusativ“ (genau wie „glücklich / sich freuen über“)!"
          ]
        ],
        "correct": "d",
        "shortDe": "froh sein über + Akkusativ (= glad about).",
        "shortEn": "froh sein über + Accusative (= glad about).",
        "ruleDe": "Alles auf einen Blick: „sich freuen über“, „glücklich über“, „froh über“ (+ Akkusativ)!",
        "ruleEn": "Happy-feeling group: „sich freuen über“, „glücklich über“, „froh über“ (+ Acc.)!"
      }),
      verbPrepItem({
        "num": 17,
        "id": "vp5-17",
        "term": "gut / schlecht sein (Fähigkeit)",
        "sentenceDe": "Unser Sohn war schon immer ziemlich gut ___ Mathematik und Physik.",
        "sentenceEn": "Our son has always been quite good at mathematics and physics.",
        "options": [
          [
            "a",
            "in",
            "Correct: „gut / schlecht sein in + Dativ“ (“in Mathe / in Deutsch / im Schwimmen”) = good/bad at a subject or skill.",
            "Richtig: Bei Schulfächern und Fähigkeiten steht „gut / schlecht in + Dativ“!"
          ],
          [
            "b",
            "an",
            "Avoid English “good AT” -> never „an“! Always „in“!",
            "Typische Englisch-Falle („good AT“): Auf Deutsch immer „gut IN + Dativ“!"
          ],
          [
            "c",
            "bei",
            "„bei“ is wrong for school subjects or abilities.",
            "Für Fächer nutzt man „in“, nicht „bei“."
          ],
          [
            "d",
            "auf",
            "„auf“ is wrong here.",
            "„auf“ ist falsch."
          ]
        ],
        "correct": "a",
        "shortDe": "gut / schlecht sein in + Dativ (= good/bad at — nie „an“!).",
        "shortEn": "gut / schlecht in + Dative (= good/bad at).",
        "ruleDe": "Nicht „good AT“ mit „an“ übersetzen! Schulfächer & Sportarten nutzen immer „gut IN + Dativ“ („gut in Deutsch / im Tennis“)!",
        "ruleEn": "Avoid English “good AT”: subjects and skills ALWAYS take „gut IN + Dative“ („gut in Deutsch“, „gut im Kochen“)!"
      }),
      verbPrepItem({
        "num": 18,
        "id": "vp5-18",
        "term": "eifersüchtig sein",
        "sentenceDe": "Manche Kinder werden eifersüchtig ___ das neue Baby, wenn sie weniger Aufmerksamkeit bekommen.",
        "sentenceEn": "Some children become jealous of the new baby when they receive less attention.",
        "options": [
          [
            "a",
            "von",
            "Avoid English “jealous of” -> never „von“!",
            "Englische Interferenz („jealous of“) -> im Deutschen immer „auf“!"
          ],
          [
            "b",
            "auf",
            "Correct: „eifersüchtig / neidisch sein auf + Akkusativ“ = jealous of someone.",
            "Richtig: „eifersüchtig auf + Akkusativ“ („auf das Baby / auf Kollegen“)!"
          ],
          [
            "c",
            "für",
            "„für“ is wrong.",
            "„für“ ist falsch."
          ],
          [
            "d",
            "gegen",
            "„gegen“ is not used with „eifersüchtig“.",
            "„gegen“ passt nicht zu „eifersüchtig“."
          ]
        ],
        "correct": "b",
        "shortDe": "eifersüchtig auf + Akkusativ (= jealous of).",
        "shortEn": "eifersüchtig auf + Acc. (= jealous of).",
        "ruleDe": "Wie bei „wütend auf“ und „stolz auf“ -> „eifersüchtig / neidisch AUF + Akkusativ“!",
        "ruleEn": "Never translate “jealous OF” as „von“ — German uses „eifersüchtig AUF + Acc.“!"
      }),
      verbPrepItem({
        "num": 19,
        "id": "vp5-19",
        "term": "schuld sein",
        "sentenceDe": "Das schlechte Wetter allein ist nicht schuld ___ der Verspätung unseres Fluges.",
        "sentenceEn": "The bad weather alone is not to blame for the delay of our flight.",
        "options": [
          [
            "a",
            "für",
            "Avoid „für“! „schuld sein“ pairs with „an + Dativ“.",
            "Nicht „für“ — richtig ist „schuld AN + Dativ“!"
          ],
          [
            "b",
            "über",
            "„über“ is wrong with „schuld sein“.",
            "„über“ passt nicht."
          ],
          [
            "c",
            "an",
            "Correct: „schuld sein an + Dativ“ (“an der Verspätung”) = to blame for / responsible for a fault.",
            "Richtig: „schuld sein an + Dativ“ („am Stau / an dem Fehler schuld sein“)!"
          ],
          [
            "d",
            "mit",
            "„mit“ is wrong here.",
            "„mit“ ist falsch."
          ]
        ],
        "correct": "c",
        "shortDe": "schuld sein an + Dativ (= to blame for).",
        "shortEn": "schuld sein an + Dative (= at fault for).",
        "ruleDe": "Häufiger Alltagssatz im B1-Hören & Lesen: „Wer ist schuld AN dem Problem / AN dem Unfall?“ (Dativ!).",
        "ruleEn": "Very common in everyday complaints: „schuld sein AN + Dative“ = to blame for ...!"
      }),
      verbPrepItem({
        "num": 20,
        "id": "vp5-20",
        "term": "interessiert sein",
        "sentenceDe": "Sind Sie ___ einer günstigen Jahreskarte für alle städtischen Schwimmbäder interessiert?",
        "sentenceEn": "Are you interested in a cheap annual pass for all municipal swimming pools?",
        "options": [
          [
            "a",
            "für",
            "WATCH OUT! Verb „sich interessieren“ takes „für + Akk.“, whereas adjective „interessiert sein“ takes „AN + Dativ“!",
            "SUPER-FALLE! „sich interessieren FÜR + Akk.“, aber Adjektiv „interessiert sein AN + Dativ“ (“einer Karte”)!"
          ],
          [
            "b",
            "auf",
            "„auf“ is wrong with „interessiert“.",
            "„auf“ passt nicht zu „interessiert“."
          ],
          [
            "c",
            "über",
            "„über“ is wrong with „interessiert“.",
            "„über“ ist falsch."
          ],
          [
            "d",
            "an",
            "Correct: „interessiert sein an + Dativ“ (“an einer Jahreskarte” -> Dativ!).",
            "Richtig: „interessiert sein an + Dativ“ — anders als das Verb „sich interessieren für“!"
          ]
        ],
        "correct": "d",
        "shortDe": "interessiert sein AN + Dativ (vs. sich interessieren FÜR + Akk.!).",
        "shortEn": "interessiert sein AN + Dative (vs. sich interessieren FÜR + Acc.!).",
        "ruleDe": "GENIALER B1-UNTERSCHIED: „Ich interessiere mich FÜR Musik“ (Verb + für), aber „Ich bin AN Musik interessiert“ (Adjektiv + an + Dat.)!",
        "ruleEn": "Top Sprachbausteine trick: Verb = „sich interessieren FÜR + Acc.“ vs. Adjective = „interessiert sein AN + Dative“!",
        "contrast": [
          [
            "verb + für + Acc.",
            "sich interessieren für",
            "Ich interessiere mich für den Kurs."
          ],
          [
            "adjective + an + Dat.",
            "interessiert sein an",
            "Ich bin an dem Kurs interessiert."
          ]
        ]
      }),
    ],
  },
  {
    id: 'vocab-prep-06',
    orderNumber: 16,
    cefrLevel: 'B1',
    testType: 'verb_preposition',
    titleDe: 'Verben + Präposition 6 · Verwechslungs-Paare (auf/über, bei/um)',
    titleEn: 'Verbs + Prepositions 6 · High-Trap Contrast Pairs',
    themeDe: 'sich freuen auf/über, bewerben bei/um, beschweren bei/über, bestehen aus/auf',
    themeEn: 'Contrast drills: freuen auf/über, bewerben bei/um, bestehen aus/auf & more',
    descriptionDe:
      'Direktes Kontrast-Training für die 10 gefährlichsten Doppelpräpositionen der telc-B1-Prüfung (jedes Paar von beiden Seiten geprüft!).',
    descriptionEn:
      'Direct head-to-head training on the 10 trickiest dual-preposition pairs in telc B1 exams.',
    recommendedMinutes: 12,
    passThreshold: 12,
    questions: [
      verbPrepItem({
        "num": 1,
        "id": "vp6-01",
        "term": "sich freuen (Zukunft — Kontrast)",
        "sentenceDe": "Ich freue mich schon riesig ___ unseren Urlaub in Spanien nächsten Monat!",
        "sentenceEn": "I am already really looking forward to our vacation in Spain next month!",
        "options": [
          [
            "a",
            "auf",
            "Correct: „nächsten Monat“ is in the future -> „sich freuen auf + Akk.“ = look forward to!",
            "Richtig: „nächsten Monat“ liegt in der Zukunft -> Vorfreude = „sich freuen AUF“!"
          ],
          [
            "b",
            "über",
            "„über“ is for something happening right now or already received, NOT future anticipation!",
            "„über“ nutzt man bei Gegenwart/Vergangenheit; bei Zukunftsvorfreude gilt „AUF“!"
          ],
          [
            "c",
            "für",
            "„sich freuen für“ means being happy on someone else’s behalf („Ich freue mich für dich“).",
            "„für“ bedeutet Freude für eine andere Person."
          ],
          [
            "d",
            "an",
            "„an“ does not pair with „sich freuen“.",
            "„an“ ist falsch."
          ]
        ],
        "correct": "a",
        "shortDe": "sich freuen AUF = Zukunft (looking forward to).",
        "shortEn": "sich freuen AUF = future (looking forward to).",
        "ruleDe": "Zeit-Check bei „sich freuen“: Zukunft / Plan -> AUF + Akk.; Geschenk / Jetzt / Vergangenheit -> ÜBER + Akk.!",
        "ruleEn": "Time rule for „sich freuen“: future event = AUF; present/past gift or news = ÜBER."
      }),
      verbPrepItem({
        "num": 2,
        "id": "vp6-02",
        "term": "sich freuen (Vergangenheit — Kontrast)",
        "sentenceDe": "Mein Bruder hat sich gestern sehr ___ die unerwartete Einladung zur Hochzeit gefreut.",
        "sentenceEn": "My brother was very happy yesterday about the unexpected invitation to the wedding.",
        "options": [
          [
            "a",
            "auf",
            "Look closely: he received it YESTERDAY („gestern hat sich gefreut“), not looking forward -> use „über“!",
            "Vorsicht: Es passierte gestern („hat sich gefreut“ -> Geschenk/Nachricht erhalten) = „ÜBER“!"
          ],
          [
            "b",
            "über",
            "Correct: „sich freuen über + Akkusativ“ expresses happiness about a gift or past/present event.",
            "Richtig: Reaktion auf etwas Erhaltenes/Passiertes = „sich freuen ÜBER + Akkusativ“!"
          ],
          [
            "c",
            "für",
            "„für“ is for being happy for another person.",
            "„für“ passt hier nicht."
          ],
          [
            "d",
            "wegen",
            "The verb takes „über“, not „wegen“.",
            "„über“ ist die feste Verbpräposition."
          ]
        ],
        "correct": "b",
        "shortDe": "sich freuen ÜBER = Gegenwart / Vergangenheit.",
        "shortEn": "sich freuen ÜBER = present / past reaction.",
        "ruleDe": "Achte im Satz auf „gestern / über das Geschenk“ (= ÜBER) vs. „schon / nächsten Monat“ (= AUF)!",
        "ruleEn": "Watch the tense & context: „gestern über die Einladung“ = past reaction („über“)!"
      }),
      verbPrepItem({
        "num": 3,
        "id": "vp6-03",
        "term": "sich bewerben (Firma — Kontrast)",
        "sentenceDe": "Nach dem B1-Kurs bewirbt sich Samira ___ einem großen Krankenhaus in Frankfurt.",
        "sentenceEn": "After the B1 course, Samira is applying to a large hospital in Frankfurt.",
        "options": [
          [
            "a",
            "um",
            "„um + Akk.“ is used for the job position („um eine Stelle“), whereas „einem Krankenhaus“ is Dative (company)!",
            "„einem Krankenhaus“ steht im Dativ und ist der Arbeitgeber -> „BEI“!"
          ],
          [
            "b",
            "auf",
            "Standard B1 uses „bei“ for the employer.",
            "Für die Firma gilt „bei“."
          ],
          [
            "c",
            "bei",
            "Correct: „sich bewerben bei + Dativ“ (“bei einem Krankenhaus”) for the company/employer.",
            "Richtig: Arbeitgeber / Organisation = „sich bewerben bei + Dativ“!"
          ],
          [
            "d",
            "für",
            "English interference (“apply to/for”) — never „für“!",
            "Nie „für“ bei „sich bewerben“ benutzen!"
          ]
        ],
        "correct": "c",
        "shortDe": "sich bewerben BEI + Dativ = Arbeitgeber / Firma.",
        "shortEn": "sich bewerben BEI + Dat. = employer / organization.",
        "ruleDe": "Kasus-Check hilft sofort: „einem Krankenhaus“ = Dativ -> also „BEI“ (um + Akk. ginge hier nicht)!",
        "ruleEn": "Case clue: „einem Krankenhaus“ is Dative -> must be „BEI“ (since „um“ always takes Accusative)!"
      }),
      verbPrepItem({
        "num": 4,
        "id": "vp6-04",
        "term": "sich bewerben (Stelle — Kontrast)",
        "sentenceDe": "Er möchte sich bald ___ eine Ausbildungsstelle als Kaufmann im Einzelhandel bewerben.",
        "sentenceEn": "He wants to apply soon for a vocational training position as a retail salesperson.",
        "options": [
          [
            "a",
            "bei",
            "„bei + Dat.“ is for the company, and „eine Ausbildungsstelle“ is Accusative -> use „um“!",
            "„eine Ausbildungsstelle“ ist die Position im Akkusativ -> „UM“!"
          ],
          [
            "b",
            "für",
            "Avoid English interference (“apply for”)! Standard B1 requires „um“.",
            "Klassiker aus Englisch „apply for“: Auf Deutsch „um eine Stelle bewerben“!"
          ],
          [
            "c",
            "an",
            "„an“ is wrong with „sich bewerben“.",
            "„an“ ist falsch."
          ],
          [
            "d",
            "um",
            "Correct: „sich bewerben um + Akkusativ“ (“um eine Ausbildungsstelle”) = apply for a position.",
            "Richtig: Für die Position/Stelle gilt immer „sich bewerben um + Akkusativ“!"
          ]
        ],
        "correct": "d",
        "shortDe": "sich bewerben UM + Akkusativ = Job / Stelle.",
        "shortEn": "sich bewerben UM + Acc. = job / position.",
        "ruleDe": "Einen Satz lang beide kombinieren zum Merken: „Ich bewerbe mich BEI Ihrer Firma UM die Stelle.“",
        "ruleEn": "One sentence locks both in forever: „Ich bewerbe mich BEI Ihrer Firma UM die Stelle.“"
      }),
      verbPrepItem({
        "num": 5,
        "id": "vp6-05",
        "term": "sich beschweren (Empfänger — Kontrast)",
        "sentenceDe": "Wenn das Paket heute wieder nicht kommt, beschwere ich mich direkt ___ der Geschäftsleitung.",
        "sentenceEn": "If the parcel still doesn’t arrive today, I will complain directly to management.",
        "options": [
          [
            "a",
            "bei",
            "Correct: „sich beschweren bei + Dativ“ (“bei der Geschäftsleitung”) = complain to someone.",
            "Richtig: Ansprechpartner/Empfänger einer Beschwerde = „sich beschweren bei + Dativ“!"
          ],
          [
            "b",
            "über",
            "„über“ introduces the problem itself, NOT the person/office receiving the complaint.",
            "„über“ nennt das Problem, nicht den Empfänger!"
          ],
          [
            "c",
            "zu",
            "Avoid English “complain TO” — never „zu“!",
            "Englische Falle („complain TO“): Auf Deutsch „BEI“!"
          ],
          [
            "d",
            "gegen",
            "„gegen“ is not the standard partner for a complaint recipient.",
            "Standard ist „sich beschweren bei“."
          ]
        ],
        "correct": "a",
        "shortDe": "sich beschweren BEI + Dativ = Person / Firma.",
        "shortEn": "sich beschweren BEI + Dat. = person / office.",
        "ruleDe": "Goldene B1-E-Mail-Regel: „Ich beschwere mich BEI Ihnen (Person) ÜBER den Service (Problem)!“",
        "ruleEn": "Essential email template: complain TO someone = „bei + Dat.“; complain ABOUT a thing = „über + Acc.“!"
      }),
      verbPrepItem({
        "num": 6,
        "id": "vp6-06",
        "term": "sich beschweren (Problem — Kontrast)",
        "sentenceDe": "Viele Gäste im Hotel haben sich ___ den lauten Baulärm am frühen Morgen beschwert.",
        "sentenceEn": "Many guests in the hotel complained about the loud construction noise early in the morning.",
        "options": [
          [
            "a",
            "bei",
            "„bei“ introduces the manager/person, whereas „den lauten Baulärm“ (Accusative) is the problem -> use „über“!",
            "„den lauten Baulärm“ (Akkusativ) ist der Grund der Beschwerde -> „ÜBER“!"
          ],
          [
            "b",
            "über",
            "Correct: „sich beschweren über + Akkusativ“ = complain about an issue.",
            "Richtig: Problem/Grund = „sich beschweren über + Akkusativ“!"
          ],
          [
            "c",
            "für",
            "„für“ is wrong with „sich beschweren“.",
            "„für“ ist falsch."
          ],
          [
            "d",
            "von",
            "„von“ is wrong with „sich beschweren“.",
            "„von“ ist falsch."
          ]
        ],
        "correct": "b",
        "shortDe": "sich beschweren ÜBER + Akkusativ = Problem.",
        "shortEn": "sich beschweren ÜBER + Acc. = issue/problem.",
        "ruleDe": "Siehst du Akkusativ („den Lärm“) nach „sich beschweren“? Dann ist es immer „ÜBER“!",
        "ruleEn": "Notice the Accusative „den Baulärm“ -> proves it is „über + Acc.“ (not „bei“)!"
      }),
      verbPrepItem({
        "num": 7,
        "id": "vp6-07",
        "term": "bestehen (Inhalt/Teile — Kontrast)",
        "sentenceDe": "Die mündliche Prüfung telc Deutsch B1 besteht ___ insgesamt drei verschiedenen Teilen.",
        "sentenceEn": "The telc Deutsch B1 oral exam consists of three different parts in total.",
        "options": [
          [
            "a",
            "auf",
            "„bestehen auf“ means to insist on a demand (e.g. a refund), NOT \"consist of\"!",
            "„bestehen AUF“ bedeutet auf einer Forderung beharren — Teile nennt man mit „AUS“!"
          ],
          [
            "b",
            "von",
            "Avoid English “consist OF” -> never „von“! Use „aus“!",
            "Englische Falle („consist OF“): Auf Deutsch immer „bestehen AUS“!"
          ],
          [
            "c",
            "aus",
            "Correct: „bestehen aus + Dativ“ = to consist of / be made of parts.",
            "Richtig: Teile/Zutaten/Inhalt = „bestehen aus + Dativ“!"
          ],
          [
            "d",
            "in",
            "„bestehen in“ is rarely used in B1 exams for parts of an exam/object.",
            "Für Bestandteile/Teile gilt immer „bestehen aus“!"
          ]
        ],
        "correct": "c",
        "shortDe": "bestehen AUS + Dativ = consist of (Teile).",
        "shortEn": "bestehen AUS + Dat. = consist of.",
        "ruleDe": "Merkformel für „bestehen“: Teile/Zutaten = AUS („besteht aus 3 Teilen“); strenge Forderung = AUF („besteht auf pünktlicher Zahlung“)!",
        "ruleEn": "Three meanings of „bestehen“: no prep = pass an exam; „aus“ = consist of; „auf“ = insist on!"
      }),
      verbPrepItem({
        "num": 8,
        "id": "vp6-08",
        "term": "bestehen (Forderung — Kontrast)",
        "sentenceDe": "Obwohl der Händler nur einen Gutschein anbot, bestand die Kundin ___ einer Rückzahlung.",
        "sentenceEn": "Although the merchant only offered a voucher, the customer insisted on a cash refund.",
        "options": [
          [
            "a",
            "aus",
            "„bestehen aus“ means consist of ingredients/parts, not insist on a demand!",
            "„aus“ beschreibt Bestandteile — eine harte Forderung braucht „AUF“!"
          ],
          [
            "b",
            "für",
            "„für“ is wrong with „bestehen“.",
            "„für“ ist falsch."
          ],
          [
            "c",
            "über",
            "„über“ does not pair with „bestehen“.",
            "„über“ passt nicht zu „bestehen“."
          ],
          [
            "d",
            "auf",
            "Correct: „bestehen auf + Dativ“ (“auf einer Rückzahlung”) = insist firmly on something.",
            "Richtig: „bestehen auf + Dativ“ (= hartnäckig auf einer Forderung beharren)!"
          ]
        ],
        "correct": "d",
        "shortDe": "bestehen AUF + Dativ = insist on.",
        "shortEn": "bestehen AUF + Dative = insist on.",
        "ruleDe": "Super wichtig bei Beschwerde-Texten: „auf einer Reparatur / auf meinem Recht bestehen“ (= insist on, mit Dativ!).",
        "ruleEn": "Complaint-letter classic: „auf einer Rückzahlung bestehen“ = to insist on a refund!"
      }),
      verbPrepItem({
        "num": 9,
        "id": "vp6-09",
        "term": "sich entschuldigen (Person — Kontrast)",
        "sentenceDe": "Für meinen unhöflichen Ton vorhin möchte ich mich ehrlich ___ dir entschuldigen.",
        "sentenceEn": "For my impolite tone earlier, I would like to sincerely apologize to you.",
        "options": [
          [
            "a",
            "bei",
            "Correct: „sich entschuldigen bei + Dativ“ (“bei dir”) = apologize to a person.",
            "Richtig: Gegenüber der Person heißt es „sich entschuldigen bei + Dativ“!"
          ],
          [
            "b",
            "für",
            "„für“ is already used before „meinen unhöflichen Ton“ (the mistake); the person takes „bei“!",
            "Der Fehler steht schon nach „Für“ — vor der Person steht „BEI“!"
          ],
          [
            "c",
            "zu",
            "Avoid English “apologize TO” -> never „zu“!",
            "Nie „entschuldigen zu“! Vor Personen immer „BEI“!"
          ],
          [
            "d",
            "an",
            "„an“ is wrong here.",
            "„an“ ist falsch."
          ]
        ],
        "correct": "a",
        "shortDe": "sich entschuldigen BEI + Dat. (Person).",
        "shortEn": "sich entschuldigen BEI + Dat. (person).",
        "ruleDe": "Merke beide zusammen: „Ich entschuldige mich BEI Ihnen (Dat.) FÜR die Verspätung (Akk.)!“",
        "ruleEn": "Remember both prepositions in one phrase: „bei + person“ + „für + reason“!"
      }),
      verbPrepItem({
        "num": 10,
        "id": "vp6-10",
        "term": "sich entschuldigen (Fehler — Kontrast)",
        "sentenceDe": "Der Kellner hat sich sofort ___ das kleine Missgeschick mit dem Kaffee entschuldigt.",
        "sentenceEn": "The waiter immediately apologized for the little mishap with the coffee.",
        "options": [
          [
            "a",
            "bei",
            "„bei“ takes the person („beim Gast“), NOT the mistake („das Missgeschick“)!",
            "„das Missgeschick“ ist der Grund/Fehler, keine Person -> also „FÜR“!"
          ],
          [
            "b",
            "für",
            "Correct: „sich entschuldigen für + Akkusativ“ = apologize for a mistake or delay.",
            "Richtig: Grund der Entschuldigung = „sich entschuldigen für + Akkusativ“!"
          ],
          [
            "c",
            "über",
            "„über“ does not go with „sich entschuldigen“.",
            "„über“ ist falsch."
          ],
          [
            "d",
            "wegen",
            "Fixed verb preposition here is „für“.",
            "Das feste Verb nimmt „für“."
          ]
        ],
        "correct": "b",
        "shortDe": "sich entschuldigen FÜR + Akk. (Grund/Fehler).",
        "shortEn": "sich entschuldigen FÜR + Acc. (mistake/reason).",
        "ruleDe": "Vergleiche: „bei jemandem“ (Dativ, Person) vs. „für etwas“ (Akkusativ, Grund)!",
        "ruleEn": "Contrast: „bei + person (Dat.)“ vs. „für + reason (Acc.)“."
      }),
      verbPrepItem({
        "num": 11,
        "id": "vp6-11",
        "term": "denken (Erinnern — Kontrast)",
        "sentenceDe": "Denk bitte unbedingt ___ deine Krankenversicherungskarte, bevor du zum Arzt fährst!",
        "sentenceEn": "Please definitely remember / think of your health insurance card before going to the doctor!",
        "options": [
          [
            "a",
            "über",
            "„denken über“ means having an opinion; reminding/not forgetting takes „denken AN + Akk.“!",
            "Nicht vergessen / erinnern heißt immer „denken AN + Akkusativ“!"
          ],
          [
            "b",
            "auf",
            "„auf“ does not pair with „denken“.",
            "„auf“ ist falsch."
          ],
          [
            "c",
            "an",
            "Correct: „denken an + Akkusativ“ = to think of / remember not to forget.",
            "Richtig: „denken an + Akkusativ“ („an den Ausweis / an dich denken“)!"
          ],
          [
            "d",
            "von",
            "Avoid English “think OF” -> never „von“! German uses „an“!",
            "Englische Falle („think OF“): Auf Deutsch immer „denken AN“!"
          ]
        ],
        "correct": "c",
        "shortDe": "denken AN + Akkusativ = think of / remember.",
        "shortEn": "denken AN + Accusative = think of / keep in mind.",
        "ruleDe": "Kontrast: „denken AN + Akk.“ (think of/remember) vs. „nachdenken ÜBER + Akk.“ (reflect/ponder deeply)!",
        "ruleEn": "Contrast: „denken an“ (think of/remember) vs. „nachdenken über“ (ponder deeply)."
      }),
      verbPrepItem({
        "num": 12,
        "id": "vp6-12",
        "term": "nachdenken (Überlegen — Kontrast)",
        "sentenceDe": "Bevor ich den Arbeitsvertrag unterschreibe, möchte ich noch ein Wochenende lang ___ alles nachdenken.",
        "sentenceEn": "Before I sign the employment contract, I want to think everything over for a weekend.",
        "options": [
          [
            "a",
            "an",
            "With prefix „nach-“ („nachdenken“ = reflect/think over), German always switches from „an“ to „über“!",
            "Mit „NACH-denken“ (= genau überlegen) wechselt die Präposition von „an“ zu „ÜBER“!"
          ],
          [
            "b",
            "von",
            "„von“ does not pair with „nachdenken“.",
            "„von“ passt nicht."
          ],
          [
            "c",
            "für",
            "„für“ is wrong.",
            "„für“ ist falsch."
          ],
          [
            "d",
            "über",
            "Correct: „nachdenken über + Akkusativ“ = think deeply over/about a decision.",
            "Richtig: „nachdenken über + Akkusativ“ („über eine Entscheidung nachdenken“)!"
          ]
        ],
        "correct": "d",
        "shortDe": "nachdenken ÜBER + Akkusativ = think over / reflect.",
        "shortEn": "nachdenken ÜBER + Accusative = think over.",
        "ruleDe": "Präfix-Schalter merken: „denken AN“, aber „NACHdenken ÜBER“!",
        "ruleEn": "Notice the prefix flip: „denken AN“ vs. „NACHdenken ÜBER“!"
      }),
      verbPrepItem({
        "num": 13,
        "id": "vp6-13",
        "term": "sprechen (Person — Kontrast)",
        "sentenceDe": "Nach dem Unterricht hat der Kursleiter noch kurz ___ jeder Teilnehmerin einzeln gesprochen.",
        "sentenceEn": "After class, the instructor spoke briefly with each participant individually.",
        "options": [
          [
            "a",
            "mit",
            "Correct: „sprechen mit + Dativ“ (“mit jeder Teilnehmerin”) = speak with a person.",
            "Richtig: Mit einer Person sprechen = „sprechen mit + Dativ“!"
          ],
          [
            "b",
            "über",
            "„über“ introduces the topic, not the conversation partner.",
            "„über“ nennt ein Thema, keine Gesprächspartnerin!"
          ],
          [
            "c",
            "zu",
            "In everyday B1 communication, talking with someone uses „mit“, not „zu“.",
            "Im normalen Dialog heißt es immer „sprechen mit“!"
          ],
          [
            "d",
            "bei",
            "„bei“ is wrong here.",
            "„bei“ ist falsch."
          ]
        ],
        "correct": "a",
        "shortDe": "sprechen MIT + Dativ = Gesprächspartner.",
        "shortEn": "sprechen MIT + Dative = person spoken with.",
        "ruleDe": "Gegensatz: „MIT jemandem (Dat.) sprechen“ vs. „ÜBER ein Thema (Akk.) sprechen“!",
        "ruleEn": "Contrast: „MIT + person (Dat.)“ vs. „ÜBER + topic (Acc.)“."
      }),
      verbPrepItem({
        "num": 14,
        "id": "vp6-14",
        "term": "sprechen (Thema — Kontrast)",
        "sentenceDe": "In der Teambesprechung wollen wir morgen dringend ___ die Urlaubsplanung für Juli sprechen.",
        "sentenceEn": "In tomorrow’s team meeting we urgently want to talk about holiday planning for July.",
        "options": [
          [
            "a",
            "mit",
            "„die Urlaubsplanung“ is the topic (Accusative), not a person -> use „über“!",
            "„die Urlaubsplanung“ ist das Thema des Gesprächs -> „sprechen ÜBER“!"
          ],
          [
            "b",
            "über",
            "Correct: „sprechen über + Akkusativ“ (“über die Planung”) = discuss/talk about a topic.",
            "Richtig: Gesprächsthema = „sprechen über + Akkusativ“!"
          ],
          [
            "c",
            "für",
            "„sprechen für“ means to speak in favor of something.",
            "„für“ bedeutet „für jemanden stimmen“, nicht ein Thema besprechen."
          ],
          [
            "d",
            "auf",
            "„auf“ is wrong.",
            "„auf“ ist falsch."
          ]
        ],
        "correct": "b",
        "shortDe": "sprechen ÜBER + Akkusativ = Thema.",
        "shortEn": "sprechen ÜBER + Accusative = topic.",
        "ruleDe": "Gleich wie „diskutieren über“, „berichten über“, „schreiben über“ (+ Akkusativ)!",
        "ruleEn": "Same rule across topic verbs: „sprechen über“, „diskutieren über“, „berichten über“ (+ Acc.)!"
      }),
      verbPrepItem({
        "num": 15,
        "id": "vp6-15",
        "term": "anfangen / beginnen (Kontrast)",
        "sentenceDe": "Wann fangen Sie genau ___ Ihrem neuen Praktikum in der Apotheke an?",
        "sentenceEn": "When exactly do you start your new internship at the pharmacy?",
        "options": [
          [
            "a",
            "an",
            "„an“ is already part of the separable prefix („anfangen“); the preposition is „mit“!",
            "„an“ steckt schon im Verb („fängt ... an“); die feste Präposition ist „MIT“!"
          ],
          [
            "b",
            "zu",
            "„zu“ is used before an infinitive verb, NOT before a noun like „Ihrem Praktikum“!",
            "Vor einem Nomen im Dativ („Ihrem Praktikum“) steht immer „MIT“!"
          ],
          [
            "c",
            "mit",
            "Correct: „anfangen mit + Dativ“ (“mit Ihrem neuen Praktikum”) = start with something.",
            "Richtig: „anfangen / beginnen mit + Dativ“!"
          ],
          [
            "d",
            "für",
            "„für“ is incorrect.",
            "„für“ passt nicht."
          ]
        ],
        "correct": "c",
        "shortDe": "anfangen MIT + Dativ (= start with).",
        "shortEn": "anfangen MIT + Dative (= start with).",
        "ruleDe": "Sowohl Start als auch Ende nutzen MIT: „anfangen mit“, „beginnen mit“, „aufhören mit“ (+ Dativ)!",
        "ruleEn": "Both start and stop verbs take MIT + Dative: „anfangen mit“, „beginnen mit“, „aufhören mit“!"
      }),
      verbPrepItem({
        "num": 16,
        "id": "vp6-16",
        "term": "aufhören (Kontrast)",
        "sentenceDe": "Hoffentlich hört der starke Regen bald ___ dem Gewitter auf, damit wir radeln können.",
        "sentenceEn": "Hopefully the heavy rain soon stops along with the thunderstorm so we can cycle.",
        "options": [
          [
            "a",
            "von",
            "Never „von“! Stopping an action takes „mit + Dativ“.",
            "Nie „von“ — sondern „aufhören MIT + Dativ“!"
          ],
          [
            "b",
            "aus",
            "„aus“ is wrong.",
            "„aus“ ist falsch."
          ],
          [
            "c",
            "über",
            "„über“ does not pair with „aufhören“.",
            "„über“ passt nicht."
          ],
          [
            "d",
            "mit",
            "Correct: „aufhören mit + Dativ“ (“mit dem Rauchen / mit dem Regen aufhören”).",
            "Richtig: „aufhören mit + Dativ“!"
          ]
        ],
        "correct": "d",
        "shortDe": "aufhören MIT + Dativ (= stop doing something).",
        "shortEn": "aufhören MIT + Dative (= stop).",
        "ruleDe": "Klassiker im B1-Test: „mit dem Rauchen aufhören“ (quit smoking), „mit dem Streit aufhören“ (stop arguing)!",
        "ruleEn": "Always pairs with „mit + Dative“: „mit dem Rauchen aufhören“ = to quit smoking."
      }),
      verbPrepItem({
        "num": 17,
        "id": "vp6-17",
        "term": "warnen vs. schützen (vor)",
        "sentenceDe": "Die App warnt Autofahrer rechtzeitig ___ gefährlichem Glatteis auf der Brücke.",
        "sentenceEn": "The app warns drivers in time about dangerous black ice on the bridge.",
        "options": [
          [
            "a",
            "vor",
            "Correct: „warnen vor + Dativ“ (“vor gefährlichem Glatteis”) = warn about a danger!",
            "Richtig: Bei Gefahren sagen sowohl „warnen“, „schützen“ als auch „Angst haben“ immer „VOR + Dativ“!"
          ],
          [
            "b",
            "über",
            "Avoid English “warn ABOUT” -> never „über“! Danger takes „vor“!",
            "Englische Falle („warn ABOUT“): Auf Deutsch immer „warnen VOR + Dativ“!"
          ],
          [
            "c",
            "gegen",
            "„gegen“ does not pair with „warnen“.",
            "„gegen“ nutzt man bei „protestieren / kämpfen“, nicht „warnen“."
          ],
          [
            "d",
            "für",
            "„für“ is wrong with „warnen“.",
            "„für“ ist falsch."
          ]
        ],
        "correct": "a",
        "shortDe": "warnen / schützen / Angst haben VOR + Dativ.",
        "shortEn": "warnen / schützen / Angst haben VOR + Dative.",
        "ruleDe": "Gefahren-Trio mit VOR + Dativ: „warnen VOR“, „schützen VOR“, „Angst haben VOR“!",
        "ruleEn": "Danger trio all take VOR + Dative: „warnen vor“, „schützen vor“, „Angst haben vor“!"
      }),
      verbPrepItem({
        "num": 18,
        "id": "vp6-18",
        "term": "danken vs. sich bedanken (für)",
        "sentenceDe": "Herr Klein, ich danke Ihnen nochmals sehr herzlich ___ Ihre schnelle Hilfe beim Umzug!",
        "sentenceEn": "Mr. Klein, I thank you once again very warmly for your quick help with the move!",
        "options": [
          [
            "a",
            "über",
            "Avoid „über“ with „danken“ — always „für“!",
            "Bei „danken“ steht nie „über“, immer „FÜR“!"
          ],
          [
            "b",
            "für",
            "Correct: „jemandem (Dat.) für + Akkusativ danken“ (“für Ihre Hilfe”).",
            "Richtig: Grund des Dankes ist immer „danken für + Akkusativ“!"
          ],
          [
            "c",
            "bei",
            "„bei“ goes with reflexive „sich bedanken bei jemandem“, whereas „danken“ already has Dative „Ihnen“ and takes „für“ for the reason!",
            "„Ihnen“ ist die Person — für den Grund („Ihre Hilfe“) steht „FÜR“!"
          ],
          [
            "d",
            "wegen",
            "Fixed verb preposition here is „für“.",
            "Das feste Verb nimmt „für“."
          ]
        ],
        "correct": "b",
        "shortDe": "danken (+ Dativ Person) FÜR + Akkusativ (Hilfe).",
        "shortEn": "danken (+ Dat. person) FÜR + Acc. (reason).",
        "ruleDe": "Merke beide Muster: „Ich danke Ihnen (Dat.) FÜR...“ vs. „Ich bedanke mich BEI Ihnen FÜR...“!",
        "ruleEn": "Compare cleanly: „Ich danke Ihnen FÜR...“ (no „bei“) vs. „Ich bedanke mich BEI Ihnen FÜR...“!"
      }),
      verbPrepItem({
        "num": 19,
        "id": "vp6-19",
        "term": "warten vs. hoffen (auf)",
        "sentenceDe": "Trotz des schlechten Wetterberichts hoffen alle Organisatoren noch ___ trockenes Wetter am Samstag.",
        "sentenceEn": "Despite the bad weather forecast, all organizers are still hoping for dry weather on Saturday.",
        "options": [
          [
            "a",
            "für",
            "Avoid English “hope FOR” -> never „für“! Use „auf“!",
            "Englische Falle („hope FOR“): Auf Deutsch immer „hoffen AUF + Akkusativ“!"
          ],
          [
            "b",
            "an",
            "„an“ goes with „glauben an“, whereas „hoffen“ uses „auf“!",
            "„glauben AN“, aber „hoffen AUF“!"
          ],
          [
            "c",
            "auf",
            "Correct: „hoffen auf + Akkusativ“ (just like „warten auf“)!",
            "Richtig: Genau wie „warten“ verlangt „hoffen“ immer „auf + Akkusativ“!"
          ],
          [
            "d",
            "über",
            "„über“ is wrong with „hoffen“.",
            "„über“ passt nicht zu „hoffen“."
          ]
        ],
        "correct": "c",
        "shortDe": "hoffen / warten AUF + Akkusativ (nie „für“!).",
        "shortEn": "hoffen / warten AUF + Acc. (never “für”!).",
        "ruleDe": "Zukunftsgruppe mit AUF + Akkusativ: „warten auf“, „hoffen auf“, „sich freuen auf“, „sich vorbereiten auf“!",
        "ruleEn": "Future expectation group with AUF + Acc.: „warten auf“, „hoffen auf“, „sich freuen auf“ (never „für“)!"
      }),
      verbPrepItem({
        "num": 20,
        "id": "vp6-20",
        "term": "sich erinnern vs. vergessen (an)",
        "sentenceDe": "Viele Besucher erinnern sich noch Jahre später gern ___ das freundliche Personal in diesem Hotel.",
        "sentenceEn": "Even years later, many visitors fondly remember the friendly staff at this hotel.",
        "options": [
          [
            "a",
            "über",
            "„sich erinnern“ never takes „über“.",
            "„über“ passt nicht zu „sich erinnern“."
          ],
          [
            "b",
            "von",
            "„von“ is English/French interference — German uses „an“!",
            "Nie „von“! Auf Deutsch immer „sich erinnern AN“!"
          ],
          [
            "c",
            "für",
            "„für“ is wrong.",
            "„für“ passt nicht."
          ],
          [
            "d",
            "an",
            "Correct: „sich erinnern an + Akkusativ“ (“an das Personal”) = remember someone/something.",
            "Richtig: „sich erinnern an + Akkusativ“ (genau wie „denken an“)!"
          ]
        ],
        "correct": "d",
        "shortDe": "sich erinnern AN + Akkusativ (= remember).",
        "shortEn": "sich erinnern AN + Accusative (= remember).",
        "ruleDe": "Kopf- & Gedächtnisverben mit AN + Akkusativ: „denken AN“, „sich erinnern AN“!",
        "ruleEn": "Memory verbs pair with AN + Accusative: „denken an“, „sich erinnern an“!"
      }),
    ],
  },
  {
    id: 'vocab-prep-07',
    orderNumber: 17,
    cefrLevel: 'B1',
    testType: 'verb_preposition',
    titleDe: 'Verben + Präposition 7 · E-Mail, Alltag & Kommunikation',
    titleEn: 'Verbs + Prepositions 7 · Emails, Requests & Dialogue Review',
    themeDe: 'Wiederholung der Top-20 Kommunikationsverben in neuen telc-B1-Alltagssätzen',
    themeEn: 'Reinforcement of the 20 most frequent communication & request verbs',
    descriptionDe:
      'Trainiert die 20 wichtigsten Kommunikations-, Anfrage- und Alltagsverben aus telc B1 Schreiben, Hören und Sprachbausteinen in frischen Kontexten.',
    descriptionEn:
      'Reinforces the 20 most frequent B1 email, request, and conversation verbs in brand-new exam contexts.',
    recommendedMinutes: 12,
    passThreshold: 12,
    questions: [
      verbPrepItem({
        "num": 1,
        "id": "vp7-01",
        "term": "bitten (Kontrast)",
        "sentenceDe": "Da sich mein Flug verspätet, möchte ich Sie höflich ___ eine spätere Ankunftszeit am Empfang bitten.",
        "sentenceEn": "Since my flight is delayed, I would like to politely ask you for a later check-in time at reception.",
        "options": [
          [
            "a",
            "um",
            "Correct: „jemanden (Akk.) um + Akkusativ bitten“ (“um eine spätere Ankunftszeit”).",
            "Richtig: „bitten um + Akkusativ“ („um Hilfe / um Verständnis / um Antwort bitten“)!"
          ],
          [
            "b",
            "für",
            "Avoid English “ask FOR” -> „bitten“ ALWAYS takes „um“, NEVER „für“!",
            "Falle „ask FOR“: „bitten“ verlangt im Deutschen immer „UM“, nie „für“!"
          ],
          [
            "c",
            "nach",
            "„fragen nach“ takes „nach“, whereas „bitten“ takes „um“!",
            "„fragen NACH“, aber „bitten UM“!"
          ],
          [
            "d",
            "über",
            "„über“ is wrong with „bitten“.",
            "„über“ ist falsch."
          ]
        ],
        "correct": "a",
        "shortDe": "bitten UM + Akkusativ (= ask for / request).",
        "shortEn": "bitten UM + Accusative (= ask for).",
        "ruleDe": "Unverzichtbare Brief-Formel (Schreiben B1): „Ich bitte Sie UM eine kurze Rückmeldung / UM Verständnis.“",
        "ruleEn": "Must-know B1 email closing: „Ich bitte Sie UM eine baldige Antwort“ (never „für“)!"
      }),
      verbPrepItem({
        "num": 2,
        "id": "vp7-02",
        "term": "fragen (Kontrast)",
        "sentenceDe": "Am Informationsschalter hat eine Reisende gerade ___ dem nächsten Zug nach Hamburg gefragt.",
        "sentenceEn": "At the information counter, a traveler just asked about the next train to Hamburg.",
        "options": [
          [
            "a",
            "um",
            "Asking a favor/request is „bitten um“; asking for info/directions is „fragen NACH + Dativ“!",
            "Um etwas bitten = „bitten um“; nach einer Info fragen = „fragen NACH + Dativ“!"
          ],
          [
            "b",
            "nach",
            "Correct: „fragen nach + Dativ“ (“nach dem nächsten Zug”) = inquire/ask about.",
            "Richtig: „fragen nach + Dativ“ (Auskunft über etwas verlangen)!"
          ],
          [
            "c",
            "für",
            "Avoid English “ask about/for” -> never „für“!",
            "Nie „fragen für“! Immer „fragen NACH + Dativ“!"
          ],
          [
            "d",
            "an",
            "„an“ is wrong with „fragen“.",
            "„an“ ist falsch."
          ]
        ],
        "correct": "b",
        "shortDe": "fragen NACH + Dativ (= ask about info/directions).",
        "shortEn": "fragen NACH + Dative (= ask about).",
        "ruleDe": "Wichtige Unterscheidung: „fragen NACH + Dativ“ (Info/Weg) vs. „bitten UM + Akk.“ (Gefallen/Hilfe) vs. „suchen NACH + Dativ“!",
        "ruleEn": "Info verbs take NACH + Dative: „fragen nach“ (ask about), „suchen nach“ (look for)!"
      }),
      verbPrepItem({
        "num": 3,
        "id": "vp7-03",
        "term": "suchen (Kontrast)",
        "sentenceDe": "Unser Sohn sucht schon seit drei Monaten intensiv ___ einem bezahlbaren Zimmer in Köln.",
        "sentenceEn": "Our son has been looking intensively for an affordable room in Cologne for three months already.",
        "options": [
          [
            "a",
            "für",
            "Avoid English “look FOR” -> in German NEVER „suchen für“! Either direct Akk. or „suchen NACH + Dativ“!",
            "Englische Falle („look FOR“): Niemals „für“ — richtig ist „suchen NACH + Dativ“!"
          ],
          [
            "b",
            "um",
            "„um“ goes with „sich kümmern / bitten / bewerben“, not „suchen“.",
            "„um“ passt nicht zu „suchen“."
          ],
          [
            "c",
            "nach",
            "Correct: „suchen nach + Dativ“ (“nach einem Zimmer”). Note: direct „ein Zimmer suchen“ without prep is also used, but with prep it is ALWAYS „nach“!",
            "Richtig: Mit Präposition steht immer „suchen nach + Dativ“ („nach einem Job / Zimmer“)!"
          ],
          [
            "d",
            "auf",
            "„auf“ is wrong.",
            "„auf“ ist falsch."
          ]
        ],
        "correct": "c",
        "shortDe": "suchen NACH + Dativ (= search for).",
        "shortEn": "suchen NACH + Dative (= look for).",
        "ruleDe": "Entweder Akkusativ direkt („ein Zimmer suchen“) ODER mit Präposition „NACH + Dativ“ („nach einem Zimmer suchen“) — nie „für“!",
        "ruleEn": "Never say „suchen für“! Say „ein Zimmer suchen“ or „NACH einem Zimmer suchen“ (+ Dative)."
      }),
      verbPrepItem({
        "num": 4,
        "id": "vp7-04",
        "term": "einladen (Kontrast)",
        "sentenceDe": "Wir möchten unsere neuen Nachbarn am Samstag gern ___ einem kleinen Grillabend einladen.",
        "sentenceEn": "We would gladly like to invite our new neighbors to a small barbecue evening on Saturday.",
        "options": [
          [
            "a",
            "auf",
            "„einladen auf einen Kaffee“ exists colloquially, but telc B1 standard uses „einladen ZU + Dativ“ (“zu einem Grillabend / zu einer Party”)!",
            "Bei Einladungen zu Anlässen gilt standardsprachlich „einladen ZU + Dativ“ („zum Grillabend / zum Geburtstag“)!"
          ],
          [
            "b",
            "in",
            "„in“ names a place inside, whereas the occasion uses „zu“.",
            "Für die Einladung zu einem Fest nutzt man „zu“."
          ],
          [
            "c",
            "für",
            "„für“ is wrong with „einladen“.",
            "„für“ ist falsch."
          ],
          [
            "d",
            "zu",
            "Correct: „einladen zu + Dativ“ (“zu einem Grillabend”) = invite to an occasion.",
            "Richtig: „einladen zu + Dativ“ („zum Kaffee / zur Hochzeit einladen“)!"
          ]
        ],
        "correct": "d",
        "shortDe": "einladen ZU + Dativ (= invite to an event).",
        "shortEn": "einladen ZU + Dative (= invite to).",
        "ruleDe": "Steht in fast jedem B1-Einladungsbrief (Schreiben): „Ich möchte dich herzlich ZU meiner Feier einladen!“",
        "ruleEn": "Standard B1 invitation letter line: „Ich lade dich herzlich ZU (+ Dat.) ein!“"
      }),
      verbPrepItem({
        "num": 5,
        "id": "vp7-05",
        "term": "gratulieren (Kontrast)",
        "sentenceDe": "Herzlichen Glückwunsch! Wir gratulieren Ihnen ganz herzlich ___ der bestandenen Prüfung!",
        "sentenceEn": "Congratulations! We warmly congratulate you on passing the exam!",
        "options": [
          [
            "a",
            "zu",
            "Correct: „jemandem (Dat.) zu + Dativ gratulieren“ (“zur bestandenen Prüfung”).",
            "Richtig: „gratulieren zu + Dativ“ („zum Geburtstag / zur Prüfung / zum neuen Job“)!"
          ],
          [
            "b",
            "auf",
            "Avoid English “congratulate ON” -> never „auf“! German always uses „zu“!",
            "Englische Falle („congratulate ON“): Auf Deutsch immer „gratulieren ZU + Dativ“!"
          ],
          [
            "c",
            "für",
            "„für“ is wrong with „gratulieren“.",
            "„für“ ist falsch."
          ],
          [
            "d",
            "über",
            "„über“ does not pair with „gratulieren“.",
            "„über“ passt nicht."
          ]
        ],
        "correct": "a",
        "shortDe": "gratulieren ZU + Dativ (= congratulate on — nie „auf“!).",
        "shortEn": "gratulieren ZU + Dative (= congratulate on).",
        "ruleDe": "Merke: „Ich gratuliere dir ZUM Geburtstag / ZUR Hochzeit“ (immer „zu + Dativ“)!",
        "ruleEn": "Big English interference fix: NOT „auf“, ALWAYS „gratulieren ZU + Dative“ („zum Geburtstag“)!"
      }),
      verbPrepItem({
        "num": 6,
        "id": "vp7-06",
        "term": "schreiben (Empfänger — Kontrast)",
        "sentenceDe": "Wenn das Problem weiterhin besteht, schreiben Sie bitte eine E-Mail ___ unseren Kundenservice.",
        "sentenceEn": "If the problem persists, please write an email to our customer service.",
        "options": [
          [
            "a",
            "zu",
            "Avoid English “write TO” -> before a person/department as recipient, use „an + Akk.“!",
            "Englische Interferenz („write TO“): Vor Empfänger-Institutionen steht „schreiben AN + Akkusativ“!"
          ],
          [
            "b",
            "an",
            "Correct: „schreiben an + Akkusativ“ (“an unseren Kundenservice”) = write to someone/an office.",
            "Richtig: Empfänger eines Briefs/einer Mail = „schreiben an + Akkusativ“!"
          ],
          [
            "c",
            "für",
            "„für“ is wrong for the recipient.",
            "„für“ passt hier nicht."
          ],
          [
            "d",
            "bei",
            "„bei“ is wrong with „schreiben“.",
            "„bei“ ist falsch."
          ]
        ],
        "correct": "b",
        "shortDe": "schreiben AN + Akkusativ = Empfänger (an die Firma).",
        "shortEn": "schreiben AN + Accusative = recipient.",
        "ruleDe": "Zwei Seiten von „schreiben“: „AN den Vermieter (Akk.) schreiben“ (Empfänger) vs. „ÜBER den Ausflug (Akk.) schreiben“ (Thema)!",
        "ruleEn": "Write TO an office/person = „an + Acc.“ (never „zu“!). Write ABOUT a topic = „über + Acc.“."
      }),
      verbPrepItem({
        "num": 7,
        "id": "vp7-07",
        "term": "antworten (Sache — Kontrast)",
        "sentenceDe": "Könnten Sie bitte bis spätestens Freitag ___ unsere Einladung antworten, ob Sie kommen?",
        "sentenceEn": "Could you please reply to our invitation by Friday at the latest as to whether you are coming?",
        "options": [
          [
            "a",
            "zu",
            "Avoid English “reply TO” -> never „zu“ before a letter/message/invitation! Always use „auf“!",
            "Englische Falle („reply TO“): Auf eine Nachricht antworten heißt immer „AUF“!"
          ],
          [
            "b",
            "für",
            "„für“ is wrong.",
            "„für“ passt nicht."
          ],
          [
            "c",
            "auf",
            "Correct: „antworten auf + Akkusativ“ (“auf unsere Einladung”) = reply to a message/question.",
            "Richtig: „antworten auf + Akkusativ“ (genau wie „reagieren auf“)!"
          ],
          [
            "d",
            "über",
            "„über“ is wrong with „antworten“.",
            "„über“ ist falsch."
          ]
        ],
        "correct": "c",
        "shortDe": "antworten AUF + Akkusativ (= reply to — nie „zu“!).",
        "shortEn": "antworten AUF + Acc. (= reply to).",
        "ruleDe": "Immer in E-Mails: „auf meine E-Mail / auf die Frage antworten“ (mit AUF + Akkusativ)!",
        "ruleEn": "Always „antworten AUF + Acc.“ for messages/invitations/questions (or direct Dative for a person: „ich antworte dir“)."
      }),
      verbPrepItem({
        "num": 8,
        "id": "vp7-08",
        "term": "reagieren (Kontrast)",
        "sentenceDe": "Wie haben Ihre Eltern eigentlich ___ Ihren Plan reagiert, nächstes Jahr in Köln zu studieren?",
        "sentenceEn": "How did your parents actually react to your plan to study in Cologne next year?",
        "options": [
          [
            "a",
            "zu",
            "Avoid „zu“ (“react to”) — German uses „auf“!",
            "Nie „reagieren zu“! Immer „reagieren AUF“!"
          ],
          [
            "b",
            "über",
            "„über“ is incorrect with „reagieren“.",
            "„über“ passt nicht zu „reagieren“."
          ],
          [
            "c",
            "an",
            "„an“ is wrong.",
            "„an“ ist falsch."
          ],
          [
            "d",
            "auf",
            "Correct: „reagieren auf + Akkusativ“ (“auf Ihren Plan”).",
            "Richtig: „reagieren auf + Akkusativ“!"
          ]
        ],
        "correct": "d",
        "shortDe": "reagieren AUF + Akkusativ (= react to).",
        "shortEn": "reagieren AUF + Accusative (= react to).",
        "ruleDe": "Wie „antworten auf“ verlangt auch „reagieren“ immer „AUF + Akkusativ“!",
        "ruleEn": "Same preposition as „antworten“: „reagieren AUF + Acc.“ (never „zu“)!"
      }),
      verbPrepItem({
        "num": 9,
        "id": "vp7-09",
        "term": "telefonieren (Kontrast)",
        "sentenceDe": "Ich muss heute Nachmittag unbedingt noch kurz ___ dem Vermieter wegen der Heizung telefonieren.",
        "sentenceEn": "This afternoon I definitely still have to talk on the phone briefly with the landlord about the heating.",
        "options": [
          [
            "a",
            "mit",
            "Correct: „telefonieren mit + Dativ“ (“mit dem Vermieter”) = speak on the phone with someone.",
            "Richtig: „telefonieren mit + Dativ“ (wie „sprechen mit“)!"
          ],
          [
            "b",
            "an",
            "Avoid „anrufen an“ / „telefonieren an“ — „anrufen“ has no preposition, and „telefonieren“ takes „mit“!",
            "„anrufen“ hat gar keine Präposition („jemanden anrufen“); „telefonieren“ nimmt „MIT + Dativ“!"
          ],
          [
            "c",
            "zu",
            "„zu“ is wrong with „telefonieren“.",
            "„zu“ passt nicht."
          ],
          [
            "d",
            "bei",
            "„bei“ indicates a location, not the person you call.",
            "Für die Person gilt „mit“."
          ]
        ],
        "correct": "a",
        "shortDe": "telefonieren MIT + Dativ (vs. jemandem/jemanden anrufen!).",
        "shortEn": "telefonieren MIT + Dat. vs. anrufen (no prep!).",
        "ruleDe": "Wichtige Paarung: „Ich rufe dich (Akk.) an“ (KEINE Präposition!) vs. „Ich telefoniere MIT dir (Dat.)“!",
        "ruleEn": "Crucial distinction: „jemanden anrufen“ (no preposition!) vs. „MIT jemandem telefonieren“ (+ Dative)!"
      }),
      verbPrepItem({
        "num": 10,
        "id": "vp7-10",
        "term": "sich unterhalten (Gespräch — Kontrast)",
        "sentenceDe": "Auf der Zugfahrt nach München habe ich mich zwei Stunden lang nett ___ einer Studentin unterhalten.",
        "sentenceEn": "On the train ride to Munich, I chatted pleasantly with a university student for two hours.",
        "options": [
          [
            "a",
            "über",
            "„sich unterhalten über“ names the topic, whereas „einer Studentin“ (Dative) is the person -> use „mit“!",
            "„einer Studentin“ ist die Person im Dativ -> also „MIT“!"
          ],
          [
            "b",
            "mit",
            "Correct: „sich unterhalten mit + Dativ“ = chat / converse with someone.",
            "Richtig: Person = „sich unterhalten mit + Dativ“ (Thema = „über + Akk.“)!"
          ],
          [
            "c",
            "an",
            "„an“ is wrong.",
            "„an“ ist falsch."
          ],
          [
            "d",
            "zu",
            "„zu“ is wrong with „sich unterhalten“.",
            "„zu“ ist falsch."
          ]
        ],
        "correct": "b",
        "shortDe": "sich unterhalten MIT + Dativ (Person) / ÜBER + Akk. (Thema).",
        "shortEn": "sich unterhalten MIT + Dat. (person) / ÜBER + Acc. (topic).",
        "ruleDe": "Wie bei „sprechen“: „sich MIT jemandem (Dat.) ÜBER ein Thema (Akk.) unterhalten“!",
        "ruleEn": "Same structure as „sprechen“: „mit + person (Dat.)“ & „über + topic (Acc.)“."
      }),
      verbPrepItem({
        "num": 11,
        "id": "vp7-11",
        "term": "diskutieren (Kontrast)",
        "sentenceDe": "Im B1-Kurs diskutieren wir morgen ___ die Vor- und Nachteile von Online-Unterricht.",
        "sentenceEn": "In the B1 class tomorrow we will discuss the pros and cons of online classes.",
        "options": [
          [
            "a",
            "von",
            "„von“ does not introduce the debate topic with „diskutieren“.",
            "Das Thema bei „diskutieren“ steht immer mit „ÜBER“, nie „von“!"
          ],
          [
            "b",
            "für",
            "„für“ is wrong.",
            "„für“ passt nicht."
          ],
          [
            "c",
            "über",
            "Correct: „diskutieren über + Akkusativ“ (“über die Vor- und Nachteile”) = discuss a topic.",
            "Richtig: „diskutieren über + Akkusativ“ (Thema)!"
          ],
          [
            "d",
            "auf",
            "„auf“ is wrong.",
            "„auf“ passt nicht."
          ]
        ],
        "correct": "c",
        "shortDe": "diskutieren ÜBER + Akkusativ (nie ohne „über“ bei B1-Tests!).",
        "shortEn": "diskutieren ÜBER + Acc. (= discuss about).",
        "ruleDe": "Achtung aus dem Englischen: English “discuss” takes NO preposition, German takes „ÜBER + Akkusativ“!",
        "ruleEn": "Unlike English (“discuss something” with no prep), German prefers „ÜBER etwas (Acc.) diskutieren“!"
      }),
      verbPrepItem({
        "num": 12,
        "id": "vp7-12",
        "term": "berichten (Kontrast)",
        "sentenceDe": "Nach ihrer Rückkehr aus Wien berichtete Laura begeistert ___ ihrem Praktikum im Hotel.",
        "sentenceEn": "After her return from Vienna, Laura enthusiastically reported/told about her internship at the hotel.",
        "options": [
          [
            "a",
            "auf",
            "„auf“ does not pair with „berichten“.",
            "„auf“ ist falsch."
          ],
          [
            "b",
            "für",
            "„für“ is wrong here.",
            "„für“ passt nicht."
          ],
          [
            "c",
            "über",
            "Wait — check the case! „ihrem Praktikum“ is DATIVE („dem Praktikum“), so „über“ (which needs Accusative „ihr Praktikum“) doesn’t fit; „VON“ fits Dative!",
            "SCHAU GENAU AUF DEN KASUS! „ihrem Praktikum“ ist DATIV — „über“ verlangt Akkusativ, nur „VON“ passt zu Dativ!"
          ],
          [
            "d",
            "von",
            "Correct: „berichten von + Dativ“ (“von ihrem Praktikum” is Dative)! Note: „über“ would require Accusative („ihr Praktikum“).",
            "Richtig: „ihrem Praktikum“ steht im Dativ -> „berichten von + Dativ“ („über“ bräuchte „ihr Praktikum“)!"
          ]
        ],
        "correct": "d",
        "shortDe": "berichten VON + Dativ vs. ÜBER + Akkusativ.",
        "shortEn": "berichten VON + Dat. vs. ÜBER + Acc.",
        "ruleDe": "Profi-Tipp für Sprachbausteine: Wenn die Präposition fehlt, IMMER auch das Endungs-m/-n danach prüfen („ihreM“ = Dativ -> VON, nicht ÜBER)!",
        "ruleEn": "Smart exam check: „ihrem Praktikum“ has Dative „-m“, which requires „von + Dat.“ rather than „über + Acc.“!"
      }),
      verbPrepItem({
        "num": 13,
        "id": "vp7-13",
        "term": "erzählen (Kontrast)",
        "sentenceDe": "Am Sonntag hat uns mein Großvater viele lustige Geschichten ___ seiner Schulzeit erzählt.",
        "sentenceEn": "On Sunday, my grandfather told us many funny stories about his school days.",
        "options": [
          [
            "a",
            "von",
            "Correct: „erzählen von + Dativ“ (“von seiner Schulzeit”) = tell stories about.",
            "Richtig: „erzählen von + Dativ“ („seiner Schulzeit“ = Dativ)!"
          ],
          [
            "b",
            "über",
            "Look at „seiner Schulzeit“ (Dative feminine)! „über“ would take Accusative („seine Schulzeit“).",
            "„seiner Schulzeit“ ist Dativ feminin -> also „erzählen VON“!"
          ],
          [
            "c",
            "an",
            "„an“ does not pair with „erzählen“.",
            "„an“ ist falsch."
          ],
          [
            "d",
            "mit",
            "„mit“ goes with who you talk to, not the story topic.",
            "„mit“ nennt keine Geschichte."
          ]
        ],
        "correct": "a",
        "shortDe": "erzählen VON + Dativ (= tell about).",
        "shortEn": "erzählen VON + Dative (= tell about).",
        "ruleDe": "Sehr natürliches Paar mit VON + Dativ: „erzählen VON“ + „träumen VON“!",
        "ruleEn": "Classic VON + Dative verbs: „erzählen von“ & „träumen von“!"
      }),
      verbPrepItem({
        "num": 14,
        "id": "vp7-14",
        "term": "achten (Kontrast)",
        "sentenceDe": "Beim Einkaufen von Lebensmitteln achte ich immer ___ ein aktuelles Haltbarkeitsdatum.",
        "sentenceEn": "When buying groceries, I always pay attention to an up-to-date best-before date.",
        "options": [
          [
            "a",
            "zu",
            "Avoid English “pay attention TO” -> never „zu“!",
            "Englische Falle („pay attention TO“) -> auf Deutsch immer „achten AUF“!"
          ],
          [
            "b",
            "auf",
            "Correct: „achten auf + Akkusativ“ (“auf ein aktuelles Datum”) = pay attention to.",
            "Richtig: „achten auf + Akkusativ“!"
          ],
          [
            "c",
            "an",
            "„an“ goes with „denken an“, whereas „achten“ takes „auf“!",
            "„denken AN“, aber „achten AUF“!"
          ],
          [
            "d",
            "für",
            "„für“ is wrong with „achten“.",
            "„für“ ist falsch."
          ]
        ],
        "correct": "b",
        "shortDe": "achten AUF + Akkusativ (= pay attention to).",
        "shortEn": "achten AUF + Acc. (= pay attention to).",
        "ruleDe": "Aufmerksamkeitsverben: „achten AUF + Akk.“ & „sich konzentrieren AUF + Akk.“!",
        "ruleEn": "Focus/attention verbs: „achten AUF + Acc.“ & „sich konzentrieren AUF + Acc.“!"
      }),
      verbPrepItem({
        "num": 15,
        "id": "vp7-15",
        "term": "teilnehmen (Kontrast)",
        "sentenceDe": "Möchten Sie auch im kommenden Semester wieder ___ unserem Konversationskurs teilnehmen?",
        "sentenceEn": "Would you also like to participate in our conversation course again next semester?",
        "options": [
          [
            "a",
            "in",
            "Avoid English “participate IN” -> never „in“! Always „teilnehmen AN + Dativ“!",
            "Englische Interferenz („participate IN“): Auf Deutsch immer „teilnehmen AN + Dativ“!"
          ],
          [
            "b",
            "auf",
            "„auf“ does not go with „teilnehmen“.",
            "„auf“ ist falsch."
          ],
          [
            "c",
            "an",
            "Correct: „teilnehmen an + Dativ“ (“an unserem Kurs”).",
            "Richtig: „teilnehmen an + Dativ“!"
          ],
          [
            "d",
            "mit",
            "„mit“ is wrong before the course/event.",
            "Vor dem Kurs steht „an“, nicht „mit“."
          ]
        ],
        "correct": "c",
        "shortDe": "teilnehmen AN + Dativ (nie „in“!).",
        "shortEn": "teilnehmen AN + Dative (never “in”!).",
        "ruleDe": "Eines der häufigsten Fehler-Verben in ganz B1: NICHT „in“, IMMER „AN + Dativ teilnehmen“!",
        "ruleEn": "Top B1 error blocker: English says “participate IN”, German ALWAYS uses „teilnehmen AN + Dative“!"
      }),
      verbPrepItem({
        "num": 16,
        "id": "vp7-16",
        "term": "warten (Kontrast)",
        "sentenceDe": "Seit über zehn Tagen warte ich nun schon vergeblich ___ die Lieferung meiner neuen Brille.",
        "sentenceEn": "For over ten days now I have been waiting in vain for the delivery of my new glasses.",
        "options": [
          [
            "a",
            "für",
            "Avoid English “wait FOR” -> never „für“! Always „warten AUF + Akkusativ“!",
            "Nie „warten für“! Immer „warten AUF + Akkusativ“!"
          ],
          [
            "b",
            "nach",
            "„nach“ goes with „fragen nach / suchen nach“, not „warten“.",
            "„fragen nach“, aber „warten AUF“!"
          ],
          [
            "c",
            "an",
            "„an“ means standing at a location („an der Tür warten“), NOT waiting for the delivery!",
            "Für den Gegenstand, den man erwartet, steht „AUF“, nie „an“!"
          ],
          [
            "d",
            "auf",
            "Correct: „warten auf + Akkusativ“ (“auf die Lieferung”).",
            "Richtig: „warten auf + Akkusativ“!"
          ]
        ],
        "correct": "d",
        "shortDe": "warten AUF + Akkusativ (= wait for — nie „für“!).",
        "shortEn": "warten AUF + Acc. (= wait for).",
        "ruleDe": "Absoluter Pflicht-Satz für Beschwerde-E-Mails: „Ich warte schon seit ... AUF meine Bestellung!“",
        "ruleEn": "Essential B1 complaint phrase: „Ich warte noch immer AUF ...“ (never „für“)!"
      }),
      verbPrepItem({
        "num": 17,
        "id": "vp7-17",
        "term": "sich kümmern (Kontrast)",
        "sentenceDe": "Während unserer Geschäftsreise kümmert sich mein Schwager zuverlässig ___ unseren Hund.",
        "sentenceEn": "During our business trip, my brother-in-law reliably takes care of our dog.",
        "options": [
          [
            "a",
            "um",
            "Correct: „sich kümmern um + Akkusativ“ (“um unseren Hund”) = look after / take care of.",
            "Richtig: „sich kümmern um + Akkusativ“!"
          ],
          [
            "b",
            "für",
            "Avoid confusing „sorgen für“ with „sich kümmern um“! Notice the „sich“ -> takes „um“!",
            "Wichtig: „sorgen FÜR“, aber „SICH kümmern UM + Akkusativ“!"
          ],
          [
            "c",
            "über",
            "„über“ is wrong with „sich kümmern“.",
            "„über“ passt nicht."
          ],
          [
            "d",
            "auf",
            "„auf“ goes with „aufpassen auf“, NOT „sich kümmern um“.",
            "„aufpassen auf“, aber „sich kümmern UM“!"
          ]
        ],
        "correct": "a",
        "shortDe": "sich kümmern UM + Akkusativ vs. sorgen FÜR + Akkusativ.",
        "shortEn": "sich kümmern UM + Acc. vs. sorgen FÜR + Acc.",
        "ruleDe": "Tolles Pflege-Paar: „SICH kümmern UM“ vs. „sorgen FÜR“ vs. „aufpassen AUF“ (alle drei + Akk.)!",
        "ruleEn": "Care trio (all Accusative): „sich kümmern UM“, „sorgen FÜR“, „aufpassen AUF“!"
      }),
      verbPrepItem({
        "num": 18,
        "id": "vp7-18",
        "term": "sich verabreden (Kontrast)",
        "sentenceDe": "Hast du dich am Donnerstagabend schon ___ jemandem zum Kino verabredet?",
        "sentenceEn": "Have you already arranged to meet with someone for the cinema on Thursday evening?",
        "options": [
          [
            "a",
            "zu",
            "The movie takes „zu“ („zum Kino“), whereas the person takes „mit + Dativ“!",
            "Vor der Person („jemandem“ = Dativ) steht „MIT“!"
          ],
          [
            "b",
            "mit",
            "Correct: „sich verabreden mit + Dativ“ (“mit jemandem”) = make a plan to meet someone.",
            "Richtig: „sich verabreden mit + Dativ“!"
          ],
          [
            "c",
            "bei",
            "„bei“ is wrong for meeting partner.",
            "„bei“ passt hier nicht."
          ],
          [
            "d",
            "an",
            "„an“ is wrong.",
            "„an“ ist falsch."
          ]
        ],
        "correct": "b",
        "shortDe": "sich verabreden MIT + Dativ (= arrange to meet).",
        "shortEn": "sich verabreden MIT + Dative.",
        "ruleDe": "Wie „sich treffen mit“, „sprechen mit“, „telefonieren mit“ — Kontakt mit Menschen nutzt MIT + Dativ!",
        "ruleEn": "All person-to-person interaction verbs use „MIT + Dative“!"
      }),
      verbPrepItem({
        "num": 19,
        "id": "vp7-19",
        "term": "sich verlassen (Kontrast)",
        "sentenceDe": "Wenn es um wichtige Termine geht, kann man sich hundertprozentig ___ Frau Weber verlassen.",
        "sentenceEn": "When it comes to important deadlines, you can rely 100% on Ms. Weber.",
        "options": [
          [
            "a",
            "an",
            "„an“ is wrong with „sich verlassen“.",
            "„an“ passt nicht."
          ],
          [
            "b",
            "bei",
            "„bei“ is wrong.",
            "„bei“ ist falsch."
          ],
          [
            "c",
            "auf",
            "Correct: „sich verlassen auf + Akkusativ“ (“auf Frau Weber”) = rely/depend on.",
            "Richtig: „sich verlassen auf + Akkusativ“ (= jemandem voll vertrauen)!"
          ],
          [
            "d",
            "in",
            "„in“ is wrong.",
            "„in“ ist falsch."
          ]
        ],
        "correct": "c",
        "shortDe": "sich verlassen AUF + Akkusativ (= rely on).",
        "shortEn": "sich verlassen AUF + Accusative (= rely on).",
        "ruleDe": "Wortverbindung merken: „sich verlassen AUF + Akkusativ“ & Nomen „Auf ihn ist Verlass!“",
        "ruleEn": "Easy match to English “rely ON”: „sich verlassen AUF + Acc.“!"
      }),
      verbPrepItem({
        "num": 20,
        "id": "vp7-20",
        "term": "sich interessieren (Kontrast)",
        "sentenceDe": "Immer mehr junge Leute interessieren sich heute ___ nachhaltige Mode und Umweltschutz.",
        "sentenceEn": "More and more young people today are interested in sustainable fashion and environmental protection.",
        "options": [
          [
            "a",
            "an",
            "Careful! Adjective „interessiert sein“ takes „an“, whereas verb „sich interessieren“ ALWAYS takes „FÜR“!",
            "Falle! Adjektiv „interessiert sein an“, aber Verb „sich interessieren FÜR + Akkusativ“!"
          ],
          [
            "b",
            "in",
            "Avoid English “interested IN” — German uses „für“ (with verb) or „an“ (with adjective)!",
            "Englische Falle („interested IN“) -> hier Verb „sich interessieren“ -> also „FÜR“!"
          ],
          [
            "c",
            "über",
            "„über“ never pairs with „sich interessieren“.",
            "„über“ ist falsch."
          ],
          [
            "d",
            "für",
            "Correct: „sich interessieren für + Akkusativ“ (“für nachhaltige Mode”).",
            "Richtig: Verb „sich interessieren für + Akkusativ“!"
          ]
        ],
        "correct": "d",
        "shortDe": "sich interessieren FÜR + Akk. (vs. interessiert sein AN + Dat.).",
        "shortEn": "sich interessieren FÜR + Acc. (vs. interessiert AN + Dat.).",
        "ruleDe": "Siehst du „sich“ (mich/dich/sich) + interessieren? Dann IMMER „FÜR + Akkusativ“!",
        "ruleEn": "Quick trigger: reflexive „sich interessieren“ ALWAYS uses „FÜR + Acc.“!"
      }),
    ],
  },
  {
    id: 'vocab-prep-08',
    orderNumber: 18,
    cefrLevel: 'B1',
    testType: 'verb_preposition',
    titleDe: 'Verben + Präposition 8 · Kasus-Training (Akkusativ vs. Dativ)',
    titleEn: 'Verbs + Prepositions 8 · Case Mastery (Accusative vs. Dative)',
    themeDe: 'auf den/dem, an einen/einem, mit meiner, über das, für deinen, vor dem',
    themeEn: 'Preposition + article/pronoun case endings after top B1 verbs',
    descriptionDe:
      'Prüft genau wie in telc Sprachbausteine Teil 1 nicht nur die Präposition, sondern auch den richtigen Kasus danach (Akkusativ vs. Dativ)!',
    descriptionEn:
      'Trains both the right preposition and the exact Accusative/Dative ending after key B1 verbs (just like telc Sprachbausteine).',
    recommendedMinutes: 12,
    passThreshold: 12,
    questions: [
      verbPrepItem({
        "num": 1,
        "id": "vp8-01",
        "term": "warten + Kasus",
        "sentenceDe": "Bei starkem Regen warten alle Pendler ungeduldig ___ ICE aus Berlin.",
        "sentenceEn": "In heavy rain, all commuters wait impatiently for the ICE train from Berlin.",
        "options": [
          [
            "a",
            "auf den",
            "Correct: „warten auf + Akkusativ“ (masculine „der ICE“ -> „auf den ICE“)!",
            "Richtig: „warten auf“ verlangt immer Akkusativ („der ICE“ -> „auf den ICE“)!"
          ],
          [
            "b",
            "auf dem",
            "Careful! „auf dem“ is Dative (location: sitting ON the train), NOT „warten auf + Akkusativ“!",
            "Kasus-Falle! „auf dem“ wäre Dativ (Ort) — „warten auf“ verlangt immer Akkusativ („den“)!"
          ],
          [
            "c",
            "für den",
            "„warten“ never pairs with „für“.",
            "„warten“ geht nie mit „für“."
          ],
          [
            "d",
            "für dem",
            "Wrong preposition AND wrong case („für“ never takes Dative).",
            "Falsche Präposition und falscher Kasus."
          ]
        ],
        "correct": "a",
        "shortDe": "warten auf + AKKUSATIV (der Bus -> auf den Bus).",
        "shortEn": "warten auf + ACCUSATIVE (der Bus -> auf den Bus).",
        "ruleDe": "Wechselpräposition nach Verb: „auf“ ist bei fast allen Verben (warten, hoffen, freuen, vorbereiten, verlassen) IMMER Akkusativ! Ausnahme: „bestehen auf + Dativ“.",
        "ruleEn": "Big case rule: verbs with „auf“ (warten, hoffen, freuen, vorbereiten) take ACCUSATIVE („auf den“)! Only „bestehen auf“ takes Dative."
      }),
      verbPrepItem({
        "num": 2,
        "id": "vp8-02",
        "term": "teilnehmen + Kasus",
        "sentenceDe": "Ab nächstem Montag nehme ich regelmäßig ___ berufsbegleitenden Sprachkurs teil.",
        "sentenceEn": "Starting next Monday, I will regularly take part in the part-time language course.",
        "options": [
          [
            "a",
            "in dem",
            "Avoid English “in” — „teilnehmen“ takes „an“, not „in“!",
            "Englische Interferenz („in“) -> „teilnehmen“ braucht „AN“!"
          ],
          [
            "b",
            "an dem",
            "Correct: „teilnehmen an + Dativ“ (masculine „der Sprachkurs“ -> „an dem / am“)!",
            "Richtig: „teilnehmen an“ verlangt immer Dativ („der Sprachkurs“ -> „an dem“)!"
          ],
          [
            "c",
            "an den",
            "Careful! „an den“ would be Accusative, whereas „teilnehmen an“ takes Dative!",
            "Kasus-Falle! „teilnehmen an“ steht fest mit Dativ („an dem“), nicht Akkusativ!"
          ],
          [
            "d",
            "auf den",
            "Wrong preposition and wrong case.",
            "Falsche Präposition."
          ]
        ],
        "correct": "b",
        "shortDe": "teilnehmen an + DATIV (an dem / am Kurs).",
        "shortEn": "teilnehmen an + DATIVE (an dem / am Kurs).",
        "ruleDe": "Kasus-Merksatz für „an“: denken AN / sich erinnern AN = Akkusativ, aber teilnehmen AN = Dativ!",
        "ruleEn": "Case rule with „an“: „teilnehmen an“ takes DATIVE („am Kurs“); „denken / sich erinnern an“ take ACCUSATIVE!"
      }),
      verbPrepItem({
        "num": 3,
        "id": "vp8-03",
        "term": "sich erinnern + Kasus",
        "sentenceDe": "Erinnerst du dich noch gut ___ lustigen Ausflug mit unserer alten Klasse?",
        "sentenceEn": "Do you still remember the funny trip with our old class well?",
        "options": [
          [
            "a",
            "an dem",
            "Careful! Unlike „teilnehmen an + Dat.“, „sich erinnern an“ takes ACCUSATIVE („an den Ausflug“)!",
            "Achtung Kasus! „sich erinnern an“ verlangt AKKUSATIV („der Ausflug“ -> „an den Ausflug“)!"
          ],
          [
            "b",
            "über den",
            "„sich erinnern“ never takes „über“.",
            "„über“ passt nicht zu „sich erinnern“."
          ],
          [
            "c",
            "an den",
            "Correct: „sich erinnern an + Akkusativ“ (masculine „der Ausflug“ -> „an den“)!",
            "Richtig: „sich erinnern an + Akkusativ“ („an den“)!"
          ],
          [
            "d",
            "von dem",
            "„von“ is wrong with „sich erinnern“.",
            "„von“ ist falsch."
          ]
        ],
        "correct": "c",
        "shortDe": "sich erinnern an + AKKUSATIV (an den Ausflug).",
        "shortEn": "sich erinnern an + ACCUSATIVE.",
        "ruleDe": "Erinnerungs-Verben im Kopf: „denken an + Akk.“ & „sich erinnern an + Akk.“!",
        "ruleEn": "Mental focus towards something: „denken an“ and „sich erinnern an“ BOTH take ACCUSATIVE!"
      }),
      verbPrepItem({
        "num": 4,
        "id": "vp8-04",
        "term": "sich bewerben + Kasus",
        "sentenceDe": "Meine Freundin möchte sich gern ___ bekannten Sportgeschäft im Zentrum bewerben.",
        "sentenceEn": "My girlfriend would like to apply to the well-known sports store in the city center.",
        "options": [
          [
            "a",
            "um das",
            "Look at the meaning: a store („das Sportgeschäft“) is the EMPLOYER, not the job position -> use „bei + Dativ“!",
            "Das Sportgeschäft ist der Arbeitgeber (nicht die Stelle) -> also „bei + Dativ“!"
          ],
          [
            "b",
            "bei das",
            "„bei“ NEVER takes Accusative („das“)! „bei“ always requires Dative („bei dem / beim“)!",
            "„bei“ verlangt IMMER Dativ (niemals „bei das“)!"
          ],
          [
            "c",
            "für das",
            "„sich bewerben“ does not take „für“.",
            "„für“ ist falsch."
          ],
          [
            "d",
            "bei dem",
            "Correct: „sich bewerben bei + Dativ“ (neuter „das Sportgeschäft“ -> „bei dem / beim“)!",
            "Richtig: „bei“ + Dativ immer („das Geschäft“ -> „bei dem / beim“)!"
          ]
        ],
        "correct": "d",
        "shortDe": "sich bewerben bei + DATIV (bei dem / beim Geschäft).",
        "shortEn": "sich bewerben bei + DATIVE (always!).",
        "ruleDe": "Super leichte Präpositionsregel: „mit, nach, bei, seit, von, zu, aus“ verlangen IMMER 100 % DATIV!",
        "ruleEn": "100% golden rule: „mit, nach, bei, seit, von, zu, aus“ ALWAYS take DATIVE (zero exceptions)!"
      }),
      verbPrepItem({
        "num": 5,
        "id": "vp8-05",
        "term": "sich kümmern + Kasus",
        "sentenceDe": "Nach der Operation kümmert sich eine freundliche Pflegerin täglich ___ kranken Großvater.",
        "sentenceEn": "After the surgery, a friendly nurse takes care of the sick grandfather daily.",
        "options": [
          [
            "a",
            "um meinen",
            "Correct: „sich kümmern um + Akkusativ“ (masculine „der Großvater“ -> „um meinen“)!",
            "Richtig: „um“ verlangt IMMER Akkusativ („um meinen kranken Großvater“)!"
          ],
          [
            "b",
            "um meinem",
            "„um“ NEVER takes Dative („meinem“)! „für, um, durch, gegen, ohne“ ALWAYS take Accusative!",
            "„um“ steht IMMER mit Akkusativ (nie Dativ „meinem“)!"
          ],
          [
            "c",
            "für meinen",
            "„sich kümmern“ takes „um“, not „für“ (unlike „sorgen für“)!",
            "„sorgen für“, aber „sich kümmern UM“!"
          ],
          [
            "d",
            "für meinem",
            "Both wrong preposition and impossible Dative after „für“.",
            "Präposition und Kasus falsch."
          ]
        ],
        "correct": "a",
        "shortDe": "sich kümmern um + AKKUSATIV (für/um/gegen/ohne/durch = immer Akk.!).",
        "shortEn": "sich kümmern um + ACCUSATIVE (um = always Acc.!).",
        "ruleDe": "100%-Akkusativ-Präpositionen: „durch, für, gegen, ohne, um“ verlangen IMMER Akkusativ (also „um meinen“, „für deinen“)!",
        "ruleEn": "100% golden rule: „durch, für, gegen, ohne, um“ ALWAYS take ACCUSATIVE („um meinen“, „für deinen“)!"
      }),
      verbPrepItem({
        "num": 6,
        "id": "vp8-06",
        "term": "Angst haben + Kasus",
        "sentenceDe": "Unser kleiner Hund hat im Herbst leider furchtbare Angst ___ lauten Gewitter.",
        "sentenceEn": "Unfortunately our little dog is terribly afraid of the loud thunderstorm in autumn.",
        "options": [
          [
            "a",
            "vor das",
            "„Angst haben vor“ expresses fear/origin and takes DATIVE („dem Gewitter“), NOT Accusative!",
            "„Angst haben vor“ + „warnen vor“ + „schützen vor“ nehmen IMMER Dativ!"
          ],
          [
            "b",
            "vor dem",
            "Correct: „Angst haben vor + Dativ“ (neuter „das Gewitter“ -> „vor dem“)!",
            "Richtig: „vor dem Gewitter“ = Dativ!"
          ],
          [
            "c",
            "über das",
            "„Angst haben“ takes „vor“, not „über“.",
            "„über“ ist falsch."
          ],
          [
            "d",
            "von dem",
            "Never „von“ with „Angst haben“ — always „vor + Dativ“!",
            "Immer „vor“, nie „von“!"
          ]
        ],
        "correct": "b",
        "shortDe": "Angst haben / warnen / schützen VOR + DATIV (vor dem).",
        "shortEn": "Angst haben / warnen / schützen VOR + DATIVE.",
        "ruleDe": "Bei jedem Gefahren-Verb mit „vor“ folgt DATIV („vor dem Hund“, „vor der Prüfung“, „vor großen Fehlern“)!",
        "ruleEn": "Whenever a danger verb uses „vor“ (Angst haben, warnen, schützen), the case is ALWAYS DATIVE!"
      }),
      verbPrepItem({
        "num": 7,
        "id": "vp8-07",
        "term": "gratulieren + Kasus",
        "sentenceDe": "Alle Kollegen gratulieren unserem Abteilungsleiter heute ___ zwanzigjährigen Dienstjubiläum.",
        "sentenceEn": "All colleagues congratulate our department head today on his twentieth work anniversary.",
        "options": [
          [
            "a",
            "auf das",
            "Wrong preposition („gratulieren zu“) and wrong case!",
            "Falsche Präposition („zu“, nie „auf“) und falscher Kasus!"
          ],
          [
            "b",
            "für das",
            "„gratulieren“ never takes „für“.",
            "„für“ passt nicht."
          ],
          [
            "c",
            "zu dem",
            "Correct: „gratulieren zu + Dativ“ (neuter „das Jubiläum“ -> „zu dem / zum“)!",
            "Richtig: „zu“ verlangt IMMER Dativ („zu dem / zum Jubiläum“)!"
          ],
          [
            "d",
            "zu das",
            "„zu“ NEVER takes Accusative („das“) — always Dative („zu dem / zum“)!",
            "„zu“ verlangt immer Dativ, niemals „zu das“!"
          ]
        ],
        "correct": "c",
        "shortDe": "gratulieren zu + DATIV (zu dem / zum).",
        "shortEn": "gratulieren zu + DATIVE (zu = always Dat.!).",
        "ruleDe": "„zu“ steht immer mit Dativ: „zum Geburtstag“ (m.), „zur Prüfung“ (f.), „zu dem / zum Jubiläum“ (n.)!",
        "ruleEn": "„zu“ ALWAYS takes Dative: „zu dem / zum“ (m./n.), „zu der / zur“ (f.)!"
      }),
      verbPrepItem({
        "num": 8,
        "id": "vp8-08",
        "term": "sich interessieren + Kasus",
        "sentenceDe": "Welche jungen Leute interessieren sich heutzutage noch ___ historischen Roman?",
        "sentenceEn": "Which young people nowadays are still interested in a historical novel?",
        "options": [
          [
            "a",
            "an einem",
            "Verb „sich interessieren“ takes „für + Akk.“, not „an“ (which goes with adjective „interessiert sein“)!",
            "Verb „sich interessieren“ braucht „FÜR + Akkusativ“!"
          ],
          [
            "b",
            "für einem",
            "„für“ NEVER takes Dative („einem“)! „für“ ALWAYS takes Accusative!",
            "„für“ geht niemals mit Dativ („einem“) — immer Akkusativ!"
          ],
          [
            "c",
            "über einen",
            "„sich interessieren“ never takes „über“.",
            "„über“ ist falsch."
          ],
          [
            "d",
            "für einen",
            "Correct: „sich interessieren für + Akkusativ“ (masculine „ein Roman“ -> „für einen“)!",
            "Richtig: „für“ + Akkusativ („für einen Roman“)!"
          ]
        ],
        "correct": "d",
        "shortDe": "sich interessieren für + AKKUSATIV (für einen).",
        "shortEn": "sich interessieren für + ACCUSATIVE.",
        "ruleDe": "Sichere Kombination: „für“ -> 100 % Akkusativ („für einen Mann / für den Kurs“)!",
        "ruleEn": "„für“ takes Accusative 100% of the time: „für einen Roman“."
      }),
      verbPrepItem({
        "num": 9,
        "id": "vp8-09",
        "term": "denken + Kasus",
        "sentenceDe": "Denkst du bitte noch ___ dringenden Anruf bei der Kinderärztin heute Nachmittag?",
        "sentenceEn": "Will you please still remember the urgent phone call to the pediatrician this afternoon?",
        "options": [
          [
            "a",
            "an deinen",
            "Correct: „denken an + Akkusativ“ (masculine „der Anruf“ -> „an deinen“)!",
            "Richtig: „denken an“ verlangt IMMER Akkusativ („an deinen Anruf“)!"
          ],
          [
            "b",
            "an deinem",
            "Watch out: „denken an“ does NOT take Dative („deinem“) — it always takes Accusative („an deinen“)!",
            "Kasus-Falle! „denken an“ nimmt Akkusativ („deinen“), niemals Dativ („deinem“)!"
          ],
          [
            "c",
            "über deinen",
            "Remembering an errand takes „denken an“, not „über“.",
            "Erinnern an eine Aufgabe heißt „denken AN“."
          ],
          [
            "d",
            "auf deinen",
            "„denken auf“ does not exist.",
            "„auf“ ist falsch."
          ]
        ],
        "correct": "a",
        "shortDe": "denken an + AKKUSATIV (an deinen Anruf).",
        "shortEn": "denken an + ACCUSATIVE (never Dative!).",
        "ruleDe": "Merke: „denken an + Akk.“ & „sich erinnern an + Akk.“ vs. „teilnehmen an + Dat.“ & „zweifeln an + Dat.“!",
        "ruleEn": "Master „an“: „denken an“ / „erinnern an“ = Accusative vs. „teilnehmen an“ / „zweifeln an“ = Dative!"
      }),
      verbPrepItem({
        "num": 10,
        "id": "vp8-10",
        "term": "zweifeln + Kasus",
        "sentenceDe": "Viele Fahrgäste zweifeln inzwischen leider ___ schnellen Erfolg der Bauarbeiten.",
        "sentenceEn": "Meanwhile many passengers unfortunately doubt the quick success of the construction work.",
        "options": [
          [
            "a",
            "an den",
            "Careful! „zweifeln an“ expresses an existing state/situation and takes DATIVE („an dem / am Erfolg“), NOT Accusative!",
            "Kasus-Check! „zweifeln an“ verlangt DATIV („der Erfolg“ -> „an dem / am“)!"
          ],
          [
            "b",
            "an dem",
            "Correct: „zweifeln an + Dativ“ (“an dem / am schnellen Erfolg”)!",
            "Richtig: „zweifeln an + Dativ“ („am Erfolg / an der Lösung“)!"
          ],
          [
            "c",
            "über den",
            "„zweifeln“ never pairs with „über“.",
            "„über“ passt nicht zu „zweifeln“."
          ],
          [
            "d",
            "gegen den",
            "„gegen“ is wrong with „zweifeln“.",
            "„gegen“ ist falsch."
          ]
        ],
        "correct": "b",
        "shortDe": "zweifeln an + DATIV (an dem / am Erfolg).",
        "shortEn": "zweifeln an + DATIVE (an dem / am Erfolg).",
        "ruleDe": "Wichtiger Kasus-Kontrast: „glauben an + AKKUSATIV“ (an den Erfolg) vs. „zweifeln an + DATIV“ (am Erfolg)!",
        "ruleEn": "Famous case pair: „glauben an + ACC.“ (an den Erfolg) vs. „zweifeln an + DAT.“ (am Erfolg)!",
        "contrast": [
          [
            "believe in + Accusative",
            "glauben an + Akk.",
            "Ich glaube fest an den Erfolg."
          ],
          [
            "doubt + Dative",
            "zweifeln an + Dat.",
            "Ich zweifle an dem / am Erfolg."
          ]
        ]
      }),
      verbPrepItem({
        "num": 11,
        "id": "vp8-11",
        "term": "sich vorbereiten + Kasus",
        "sentenceDe": "Mit diesem intensiven Übungskurs bereiten wir uns gezielt ___ schriftlichen Prüfungsteil vor.",
        "sentenceEn": "With this intensive practice course, we prepare specifically for the written exam part.",
        "options": [
          [
            "a",
            "für den",
            "Avoid English “prepare FOR” — „sich vorbereiten“ takes „AUF + Akkusativ“!",
            "Englische Interferenz („prepare FOR“): Auf Deutsch „vorbereiten AUF“!"
          ],
          [
            "b",
            "auf dem",
            "„auf dem“ is Dative; „sich vorbereiten auf“ always takes ACCUSATIVE („auf den“)!",
            "„sich vorbereiten auf“ verlangt Akkusativ („der Teil“ -> „auf den Teil“)!"
          ],
          [
            "c",
            "auf den",
            "Correct: „sich vorbereiten auf + Akkusativ“ (“auf den schriftlichen Teil”).",
            "Richtig: „sich vorbereiten auf + Akkusativ“!"
          ],
          [
            "d",
            "an den",
            "„an“ is wrong with „sich vorbereiten“.",
            "„an“ ist falsch."
          ]
        ],
        "correct": "c",
        "shortDe": "sich vorbereiten auf + AKKUSATIV (auf den Teil).",
        "shortEn": "sich vorbereiten auf + ACCUSATIVE.",
        "ruleDe": "„sich vorbereiten AUF + Akkusativ“ (m. „auf den“, f. „auf die“, n. „auf das“)!",
        "ruleEn": "Always „sich vorbereiten AUF + Acc.“ (e.g., „auf den Test“, „auf die Prüfung“)."
      }),
      verbPrepItem({
        "num": 12,
        "id": "vp8-12",
        "term": "diskutieren + Kasus",
        "sentenceDe": "Die Eltern haben gestern zwei Stunden lang ___ neuen Stundenplan der Schule diskutiert.",
        "sentenceEn": "Yesterday the parents discussed the school’s new timetable for two hours.",
        "options": [
          [
            "a",
            "über dem",
            "„über“ after communication verbs (sprechen, diskutieren, ärgern, freuen) ALWAYS takes ACCUSATIVE, never Dative!",
            "„über“ nach Verben wie sprechen/diskutieren steht IMMER mit Akkusativ!"
          ],
          [
            "b",
            "um den",
            "„um“ does not go with „diskutieren“.",
            "„um“ ist falsch."
          ],
          [
            "c",
            "von dem",
            "Communication topics in B1 use „über + Akk.“.",
            "„von“ passt nicht zu „diskutieren“."
          ],
          [
            "d",
            "über den",
            "Correct: „diskutieren über + Akkusativ“ (“über den Stundenplan”).",
            "Richtig: „diskutieren über + Akkusativ“ („über den neuen Plan“)!"
          ]
        ],
        "correct": "d",
        "shortDe": "diskutieren über + AKKUSATIV (über = fast immer Akk. bei Verben!).",
        "shortEn": "diskutieren über + ACCUSATIVE (über = Acc. with verbs!).",
        "ruleDe": "Riesenhilfe für Kasus: Nach Verben nimmt „über“ IMMER AKKUSATIV (sprechen, diskutieren, berichten, freuen, ärgern über + Akk.)!",
        "ruleEn": "Super shortcut: Verb + „über“ ALWAYS takes ACCUSATIVE (never Dative)!"
      }),
      verbPrepItem({
        "num": 13,
        "id": "vp8-13",
        "term": "sich verlassen + Pronomen",
        "sentenceDe": "Mein Kollege Tom hält immer sein Wort – du kannst dich wirklich ___ verlassen.",
        "sentenceEn": "My colleague Tom always keeps his word — you can really rely on him.",
        "options": [
          [
            "a",
            "auf ihn",
            "Correct: „sich verlassen auf + Akkusativ“ -> personal pronoun „er“ (masculine) becomes „ihn“ in Accusative! Note: because Tom is a person, NOT „darauf“!",
            "Richtig: Tom ist eine Person -> „auf + Akkusativ (er -> ihn)“ = „auf ihn“ (bei Personen nie „darauf“)!"
          ],
          [
            "b",
            "auf ihm",
            "„sich verlassen auf“ takes Accusative („auf ihn“), NOT Dative („auf ihm“)!",
            "„sich verlassen auf“ verlangt Akkusativ („ihn“), nicht Dativ („ihm“)!"
          ],
          [
            "c",
            "darauf",
            "WATCH OUT! „darauf“ only refers to things/situations — for a PERSON (Tom), German must say „auf ihn“!",
            "PERSONEN-REGEL! Für eine Person darf man NICHT „darauf“ sagen, sondern „auf ihn“!"
          ],
          [
            "d",
            "für ihn",
            "„sich verlassen“ takes „auf“, not „für“.",
            "„für“ ist falsch."
          ]
        ],
        "correct": "a",
        "shortDe": "Person + Verb mit Präposition = auf IHN (nicht „ihm“ und nicht „darauf“!).",
        "shortEn": "Person + „auf“ + Acc. = „auf ihn“ (never „darauf“ for people!).",
        "ruleDe": "Wichtige telc-Regel: Sache = da(r)+Präposition („darauf“); Person = Präposition + Personalpronomen im richtigen Kasus („auf ihn / auf sie“)!",
        "ruleEn": "Huge rule tested in B1: Things use „da(r)+prep“ („darauf“), while PEOPLE use „prep + pronoun“ („auf ihn“)!"
      }),
      verbPrepItem({
        "num": 14,
        "id": "vp8-14",
        "term": "sprechen + Pronomen",
        "sentenceDe": "Frau Becker ist gerade im Büro; hast du schon ___ über den Termin gesprochen?",
        "sentenceEn": "Ms. Becker is in the office right now; have you already spoken with her about the appointment?",
        "options": [
          [
            "a",
            "damit",
            "WATCH OUT! Frau Becker is a PERSON — „damit“ is only for things/topics! For a person, use „mit ihr“!",
            "PERSONEN-FALLE! Frau Becker ist eine Person -> nicht „damit“, sondern „mit ihr“!"
          ],
          [
            "b",
            "mit ihr",
            "Correct: „sprechen mit + Dativ“ -> feminine „sie“ becomes Dative „ihr“ -> „mit ihr“!",
            "Richtig: Person weiblich + „mit“ (Dativ) = „mit ihr“!"
          ],
          [
            "c",
            "mit sie",
            "„mit“ takes Dative („ihr“), never Accusative/Nominative („sie“)!",
            "„mit“ braucht Dativ („ihr“), nicht „sie“!"
          ],
          [
            "d",
            "zu ihr",
            "Dialogue uses „mit ihr“, not „zu ihr“.",
            "Gespräch mit einer Person heißt „mit ihr“."
          ]
        ],
        "correct": "b",
        "shortDe": "Person weiblich + mit (Dativ) = mit IHR (nie „damit“!).",
        "shortEn": "Person + mit (Dative) = „mit ihr“ (never „damit“ for people!).",
        "ruleDe": "„sie“ im Dativ = „ihr“ -> „Ich habe schon MIT IHR gesprochen!“ (Niemals „damit“ bei Menschen!).",
        "ruleEn": "„sie“ in Dative = „ihr“ -> „mit ihr sprechen“ (never „damit“ for a person!)."
      }),
      verbPrepItem({
        "num": 15,
        "id": "vp8-15",
        "term": "bestehen + Kasus",
        "sentenceDe": "Ein gutes Bewerbungsschreiben besteht ___ kurzen Einleitung, Begründung und Grußformel.",
        "sentenceEn": "A good application letter consists of a short introduction, justification, and closing greeting.",
        "options": [
          [
            "a",
            "aus eine",
            "„aus“ takes Dative — „eine“ is Nominative/Accusative!",
            "„aus“ verlangt Dativ („einer“), nicht „eine“!"
          ],
          [
            "b",
            "von einer",
            "Avoid „consist of -> von“ — German uses „aus“!",
            "Nie „bestehen von“! Immer „bestehen AUS + Dativ“!"
          ],
          [
            "c",
            "aus einer",
            "Correct: „bestehen aus + Dativ“ (feminine „eine Einleitung“ -> „aus einer“)!",
            "Richtig: „aus“ verlangt IMMER Dativ („eine Einleitung“ -> „aus einer“)!"
          ],
          [
            "d",
            "auf einer",
            "„auf einer“ changes the meaning to \"insists on\"!",
            "„auf“ hieße „fordert hartnäckig“, nicht „enthält“!"
          ]
        ],
        "correct": "c",
        "shortDe": "bestehen aus + DATIV (fem. -> aus einer Einleitung).",
        "shortEn": "bestehen aus + DATIVE (always Dative after „aus“!).",
        "ruleDe": "„aus“ verlangt zu 100 % Dativ: fem. „aus einer“, m./n. „aus einem“!",
        "ruleEn": "„aus“ ALWAYS takes Dative: „aus einer“ (fem.), „aus einem“ (masc./neut.)."
      }),
      verbPrepItem({
        "num": 16,
        "id": "vp8-16",
        "term": "verzichten + Kasus",
        "sentenceDe": "Viele Arbeitnehmer möchten heute nicht mehr ___ freien Freitagmittag verzichten.",
        "sentenceEn": "Many employees today no longer want to give up / do without a free Friday afternoon.",
        "options": [
          [
            "a",
            "für einen",
            "„verzichten“ takes „auf“, not „für“.",
            "„verzichten“ braucht „AUF“."
          ],
          [
            "b",
            "auf einem",
            "Watch the case: „verzichten auf“ takes ACCUSATIVE („einen“), NOT Dative („einem“)!",
            "„verzichten auf“ steht immer mit AKKUSATIV („auf einen freien Mittag“)!"
          ],
          [
            "c",
            "über einen",
            "„über“ does not pair with „verzichten“.",
            "„über“ ist falsch."
          ],
          [
            "d",
            "auf einen",
            "Correct: „verzichten auf + Akkusativ“ (masculine „ein Freitagmittag“ -> „auf einen“)!",
            "Richtig: „verzichten auf + Akkusativ“ („auf einen freien Mittag“)!"
          ]
        ],
        "correct": "d",
        "shortDe": "verzichten auf + AKKUSATIV (auf einen Mittag).",
        "shortEn": "verzichten auf + ACCUSATIVE.",
        "ruleDe": "Fast jedes Verb mit „auf“ verlangt Akkusativ: „verzichten auf einen Vorteil / aufs Auto“.",
        "ruleEn": "Verb + „auf“ almost always takes ACCUSATIVE („auf einen freien Mittag“)."
      }),
      verbPrepItem({
        "num": 17,
        "id": "vp8-17",
        "term": "rechnen + Kasus",
        "sentenceDe": "Bei dieser langen Baustelle müssen Sie morgens leider ___ starken Berufsverkehr rechnen.",
        "sentenceEn": "With this long construction zone, you unfortunately have to expect heavy commuter traffic in the morning.",
        "options": [
          [
            "a",
            "mit starkem",
            "Correct: „rechnen mit + Dativ“ (masculine „starker Verkehr“ -> „mit starkem“ without article)!",
            "Richtig: „mit“ verlangt immer Dativ -> Dativ maskulin ohne Artikel endet auf „-em“ („mit starkem Verkehr“)!"
          ],
          [
            "b",
            "mit starken",
            "Look closely at the article-less masculine Dative ending: it is „-em“ („mit starkem“), NOT „-en“!",
            "Kasus-Falle! Dativ ohne Artikel = „-em“ („mit starkem“), „-en“ wäre Akkusativ!"
          ],
          [
            "c",
            "auf starken",
            "Wrong preposition — „rechnen“ uses „mit“!",
            "„rechnen“ steht mit „mit“, nicht „auf“."
          ],
          [
            "d",
            "über starken",
            "Wrong preposition.",
            "Falsche Präposition."
          ]
        ],
        "correct": "a",
        "shortDe": "rechnen mit + DATIV (ohne Artikel: mit starkem Verkehr).",
        "shortEn": "rechnen mit + DATIVE (mit starkem Verkehr).",
        "ruleDe": "Adjektivendung ohne Artikel nach „mit“ (Dativ): masc./neut. = „-em“ (mit kaltem Wasser, mit starkem Verkehr), fem. = „-er“ (mit großer Freude)!",
        "ruleEn": "Golden Sprachbausteine rule: Dative without article after „mit“ takes „-em“ (masc./neut.) or „-er“ (fem.)!"
      }),
      verbPrepItem({
        "num": 18,
        "id": "vp8-18",
        "term": "helfen + Kasus",
        "sentenceDe": "Vielen Dank, dass du mir gestern so spontan ___ großen Wohnungsumzug geholfen hast!",
        "sentenceEn": "Thank you very much for helping me so spontaneously with the big apartment move yesterday!",
        "options": [
          [
            "a",
            "mit meinem",
            "Avoid English “help WITH” -> German ALWAYS says „helfen BEI + Dativ“!",
            "Englische Falle („help WITH“): Immer „helfen BEI + Dativ“!"
          ],
          [
            "b",
            "bei meinem",
            "Correct: „helfen bei + Dativ“ (“bei meinem großen Wohnungsumzug”)!",
            "Richtig: „helfen bei + Dativ“ („beim / bei meinem Umzug“)!"
          ],
          [
            "c",
            "bei meinen",
            "„bei“ NEVER takes Accusative („meinen“)! Always Dative („meinem“)!",
            "„bei“ geht immer mit Dativ („meinem“), niemals Akkusativ („meinen“)!"
          ],
          [
            "d",
            "für meinen",
            "Wrong preposition and wrong case.",
            "Falsche Präposition."
          ]
        ],
        "correct": "b",
        "shortDe": "helfen bei + DATIV (bei meinem Umzug — nie „mit“!).",
        "shortEn": "helfen bei + DATIVE (never „mit“!).",
        "ruleDe": "„bei“ verlangt 100 % Dativ: „bei meinem Umzug“, „beim Kochen“, „bei der Hausarbeit“!",
        "ruleEn": "„helfen BEI + Dative“ — always Dative (`-m` masc./neut., `-r` fem.)!"
      }),
      verbPrepItem({
        "num": 19,
        "id": "vp8-19",
        "term": "sich gewöhnen + Kasus",
        "sentenceDe": "Nach drei Wochen habe ich mich endlich ___ frühen Wecker um sechs Uhr gewöhnt.",
        "sentenceEn": "After three weeks, I finally got used to the early alarm at six o’clock.",
        "options": [
          [
            "a",
            "an dem",
            "Look at the verb: „sich gewöhnen an“ takes ACCUSATIVE (movement/adaptation towards something), NOT Dative!",
            "„sich gewöhnen an“ verlangt AKKUSATIV („der Wecker“ -> „an den“)!"
          ],
          [
            "b",
            "zu dem",
            "Avoid English “used TO” — never „zu“! Use „an + Akk.“!",
            "Englische Falle („used TO“) -> immer „an + Akk.“!"
          ],
          [
            "c",
            "an den",
            "Correct: „sich gewöhnen an + Akkusativ“ (masculine „der Wecker“ -> „an den frühen Wecker“)!",
            "Richtig: „sich gewöhnen an + Akkusativ“ („an den“)!"
          ],
          [
            "d",
            "auf den",
            "Wrong preposition.",
            "Falsche Präposition."
          ]
        ],
        "correct": "c",
        "shortDe": "sich gewöhnen an + AKKUSATIV (an den Wecker).",
        "shortEn": "sich gewöhnen an + ACCUSATIVE.",
        "ruleDe": "Drei wichtige „an + Akkusativ“-Verben: „denken AN + Akk.“, „sich erinnern AN + Akk.“, „sich gewöhnen AN + Akk.“!",
        "ruleEn": "Three major „an + Accusative“ verbs: „denken an“, „sich erinnern an“, „sich gewöhnen an“!"
      }),
      verbPrepItem({
        "num": 20,
        "id": "vp8-20",
        "term": "abhängen + Kasus",
        "sentenceDe": "Wie hoch die Miete am Ende wird, hängt natürlich auch ___ zentralen Lage der Wohnung ab.",
        "sentenceEn": "How high the rent turns out to be naturally also depends on the central location of the apartment.",
        "options": [
          [
            "a",
            "von die",
            "„von“ NEVER takes Accusative („die“)! „von“ takes 100% Dative!",
            "„von“ verlangt IMMER Dativ („von der“), niemals „von die“!"
          ],
          [
            "b",
            "auf die",
            "Avoid English “depend ON” — never „auf“!",
            "Englische Falle („depend ON“) -> immer „von“!"
          ],
          [
            "c",
            "an der",
            "„abhängen“ uses „von“, not „an“.",
            "„an“ ist falsch."
          ],
          [
            "d",
            "von der",
            "Correct: „abhängen von + Dativ“ (feminine „die Lage“ -> „von der zentralen Lage“)!",
            "Richtig: „von + Dativ“ („die Lage“ -> „von der Lage“)!"
          ]
        ],
        "correct": "d",
        "shortDe": "abhängen von + DATIV (fem. -> von der Lage).",
        "shortEn": "abhängen von + DATIVE (von = always Dative!).",
        "ruleDe": "„von“ regiert immer Dativ: „von der Lage“, „vom Wetter“, „von meinen Eltern“!",
        "ruleEn": "„von“ always takes Dative: „von der“ (fem.), „vom / von dem“ (masc./neut.)."
      }),
    ],
  },
  {
    id: 'vocab-prep-09',
    orderNumber: 19,
    cefrLevel: 'B1',
    testType: 'verb_preposition',
    titleDe: 'Verben + Präposition 9 · wo(r)- & da(r)- Fragen/Antworten',
    titleEn: 'Verbs + Prepositions 9 · wo(r)- & da(r)- Compounds Mastery',
    themeDe: 'worauf/darauf, worüber/darüber, woran/daran, womit/damit, wofür/dafür, wovon/davon',
    themeEn: 'Complete telc B1 mastery of worauf, darüber, daran, damit, wofür, wovon & wovor',
    descriptionDe:
      'Das zentrale Prüfungsthema in telc Sprachbausteine: Verbpräpositionen sicher in Fragewörter (wo(r)-) und Rückverweise (da(r)-) umwandeln.',
    descriptionEn:
      'Master the #1 B1 exam grammar connection: turning prepositional verbs into question words (wo(r)-) and pronouns (da(r)-).',
    recommendedMinutes: 12,
    passThreshold: 12,
    questions: [
      verbPrepItem({
        "num": 1,
        "id": "vp9-01",
        "term": "sich freuen auf (Fragewort)",
        "sentenceDe": "Du lächelst ja die ganze Zeit – ___ freust du dich denn so sehr am Wochenende?",
        "sentenceEn": "You have been smiling the whole time — what are you looking forward to so much on the weekend?",
        "options": [
          [
            "a",
            "Worauf",
            "Correct: „sich freuen AUF“ (future weekend plan) -> thing question word = „Worauf?“ (wo + r + auf)!",
            "Richtig: Vorfreude aufs Wochenende = „sich freuen auf“ -> Fragewort „Worauf?“!"
          ],
          [
            "b",
            "Worüber",
            "„Worüber“ fits past/present „sich freuen über“; „am Wochenende“ is an upcoming plan -> „Worauf“!",
            "„am Wochenende“ ist Vorfreude auf die Zukunft -> „Worauf?“!"
          ],
          [
            "c",
            "Wofür",
            "„Wofür“ uses „für“ (interessen/danken), not „sich freuen“.",
            "„Wofür“ passt nicht."
          ],
          [
            "d",
            "Auf wen",
            "„Auf wen?“ asks about a PERSON (“Whom?”), not an upcoming event/thing!",
            "„Auf wen?“ fragt nach einer Person!"
          ]
        ],
        "correct": "a",
        "shortDe": "sich freuen auf (Zukunft) -> Worauf?",
        "shortEn": "sich freuen auf (future) -> Worauf?",
        "ruleDe": "Immer zuerst die Basis-Präposition suchen: „sich freuen AUF“ -> „wo + r + auf = Worauf?“!",
        "ruleEn": "Trace back first: „sich freuen AUF“ + thing = „Worauf?“ (with -r- before vowel a!)."
      }),
      verbPrepItem({
        "num": 2,
        "id": "vp9-02",
        "term": "sich ärgern über (da-)",
        "sentenceDe": "Unser Zug hat wieder 40 Minuten Verspätung; ___ ärgern sich natürlich alle Fahrgäste.",
        "sentenceEn": "Our train is 40 minutes late again; naturally all passengers are annoyed about it/that.",
        "options": [
          [
            "a",
            "darauf",
            "„darauf“ goes with „auf“ (warten/hoffen), whereas „sich ärgern“ takes „über“!",
            "„sich ärgern“ braucht „über“ -> nicht „darauf“, sondern „darüber“!"
          ],
          [
            "b",
            "darüber",
            "Correct: „sich ärgern ÜBER“ -> thing pronoun = „darüber“ (da + r + über)!",
            "Richtig: „sich ärgern über“ -> Rückbezug auf den Satz = „darüber“!"
          ],
          [
            "c",
            "daran",
            "„daran“ pairs with „denken/erinnern an“.",
            "„daran“ gehört zu „an“."
          ],
          [
            "d",
            "damit",
            "„damit“ pairs with „zufrieden/anfangen mit“.",
            "„damit“ gehört zu „mit“."
          ]
        ],
        "correct": "b",
        "shortDe": "sich ärgern über -> darüber (da + r + über).",
        "shortEn": "sich ärgern über -> darüber.",
        "ruleDe": "Rückbezug auf einen ganzen Satz oder eine Sache: „da + r + über = darüber“!",
        "ruleEn": "Referring back to a whole situation with „über“ -> „da + r + über = darüber“!"
      }),
      verbPrepItem({
        "num": 3,
        "id": "vp9-03",
        "term": "träumen von (wo-)",
        "sentenceDe": "Wenn du an die nächsten Sommerferien denkst: ___ träumst du am meisten?",
        "sentenceEn": "When you think of the next summer holidays: what do you dream of most?",
        "options": [
          [
            "a",
            "Worüber",
            "„träumen“ takes „von“, NOT „über“!",
            "„träumen“ steht fest mit „von“, nicht „über“!"
          ],
          [
            "b",
            "Woran",
            "„Woran“ goes with „an“ (denken an).",
            "„Woran“ passt zu „denken an“, nicht „träumen“."
          ],
          [
            "c",
            "Wovon",
            "Correct: „träumen VON“ -> question word = „Wovon?“ (no -r- because „v“ is a consonant)!",
            "Richtig: „träumen von“ -> Fragewort „Wovon?“ (kein -r- vor Konsonant v)!"
          ],
          [
            "d",
            "Wofür",
            "„Wofür“ goes with „für“.",
            "„Wofür“ passt nicht."
          ]
        ],
        "correct": "c",
        "shortDe": "träumen von -> Wovon? (kein -r- vor Konsonant v!).",
        "shortEn": "träumen von -> Wovon?",
        "ruleDe": "Rechtschreib-Trick: vor Vokalen (a, u, ü) kommt -r- (worauf, worüber, woran), vor Konsonanten KEIN -r- (wovon, womit, wofür)!",
        "ruleEn": "Spelling rule: add `-r-` before vowels (worauf, worüber), NO `-r-` before consonants (wovon, womit, wofür)!"
      }),
      verbPrepItem({
        "num": 4,
        "id": "vp9-04",
        "term": "abhängen von (da-)",
        "sentenceDe": "Ob ich heute mitkomme, weiß ich noch nicht – es hängt ___ ab, wann ich Feierabend habe.",
        "sentenceEn": "I don’t know yet whether I’m coming along today — it depends on when I finish work.",
        "options": [
          [
            "a",
            "darauf",
            "Avoid English “depends ON” -> German uses „abhängen VON“, hence „davon“!",
            "Englische Falle („depends ON“) -> auf Deutsch „abhängen VON“ -> „davon“!"
          ],
          [
            "b",
            "daran",
            "„daran“ goes with „an“, not „abhängen von“.",
            "„daran“ gehört zu „an“."
          ],
          [
            "c",
            "dafür",
            "„dafür“ goes with „für“.",
            "„dafür“ passt nicht."
          ],
          [
            "d",
            "davon",
            "Correct: „abhängen VON“ before a „wann/ob“ clause requires „davon ab“!",
            "Richtig: „abhängen von“ + Nebensatz („wann...“) verlangt zwingend den Platzhalter „davon“!"
          ]
        ],
        "correct": "d",
        "shortDe": "abhängen von (+ wann/ob-Satz) -> davon.",
        "shortEn": "abhängen von (+ clause) -> „davon“.",
        "ruleDe": "Platzhalter-Regel (B1-Klassiker!): Folgt nach einem Präpositionalverb ein Nebensatz (dass/ob/wann), braucht das Verb „da(r)+Präposition“ -> „Es hängt DAVON ab, wann...“!",
        "ruleEn": "Crucial grammar rule: before a dass/ob/wann clause, German inserts „da(r)+prep“ -> „Es hängt DAVON ab, wann...“!"
      }),
      verbPrepItem({
        "num": 5,
        "id": "vp9-05",
        "term": "Angst haben vor (wo-)",
        "sentenceDe": "Viele Menschen fühlen sich vor Prüfungen unsicher – ___ haben Sie persönlich am meisten Angst?",
        "sentenceEn": "Many people feel insecure before exams — what are you personally most afraid of?",
        "options": [
          [
            "a",
            "Wovor",
            "Correct: „Angst haben VOR“ -> thing/situation question word = „Wovor?“!",
            "Richtig: „Angst haben vor“ -> Fragewort für eine Sache/Situation = „Wovor?“!"
          ],
          [
            "b",
            "Wovon",
            "„Wovon“ comes from „von“, NOT „Angst haben vor“!",
            "„Wovon“ gehört zu „von“, aber bei Angst gilt „vor“ -> „Wovor“!"
          ],
          [
            "c",
            "Worüber",
            "„Worüber“ belongs to „über“.",
            "„Worüber“ passt nicht zu „Angst haben“."
          ],
          [
            "d",
            "Wofür",
            "„Wofür“ belongs to „für“.",
            "„Wofür“ ist falsch."
          ]
        ],
        "correct": "a",
        "shortDe": "Angst haben / warnen / schützen vor -> Wovor?",
        "shortEn": "Angst haben vor -> Wovor?",
        "ruleDe": "Kein -r- vor „v“: „wo + vor = Wovor?“ und Antwort „da + vor = Davor!“!",
        "ruleEn": "Consistent across question & answer: „Angst haben vor“ -> „Wovor?“ / „Davor!“"
      }),
      verbPrepItem({
        "num": 6,
        "id": "vp9-06",
        "term": "bitten um (wo-)",
        "sentenceDe": "Entschuldigung, ich habe dich akustisch nicht verstanden – ___ hast du mich gerade gebeten?",
        "sentenceEn": "Sorry, I didn’t catch what you said — what did you just ask me for?",
        "options": [
          [
            "a",
            "Wofür",
            "Avoid English “ask FOR” — „bitten“ ALWAYS takes „um“, so question word = „Worum?“!",
            "„bitten“ steht immer mit „UM“ -> also Fragewort „Worum?“ (nicht „Wofür“)!"
          ],
          [
            "b",
            "Worum",
            "Correct: „bitten UM“ -> question word = „Worum?“ (wo + r + um)!",
            "Richtig: „bitten um“ -> Fragewort „Worum?“ („Worum hast du gebeten?“)!"
          ],
          [
            "c",
            "Wonach",
            "„Wonach“ pairs with „fragen nach / suchen nach“, not „bitten um“!",
            "„Wonach“ gehört zu „fragen nach“, aber „bitten um“ bildet „Worum?“!"
          ],
          [
            "d",
            "Worauf",
            "„Worauf“ belongs to „warten/hoffen auf“.",
            "„Worauf“ passt zu „auf“."
          ]
        ],
        "correct": "b",
        "shortDe": "bitten um -> Worum? (vs. fragen nach -> Wonach?).",
        "shortEn": "bitten um -> Worum? (vs. fragen nach -> Wonach?).",
        "ruleDe": "Tolles B1-Paar: „bitten UM -> Worum?“ vs. „fragen NACH -> Wonach?“!",
        "ruleEn": "Contrast question words: „bitten um -> Worum?“ vs. „fragen nach -> Wonach?“!"
      }),
      verbPrepItem({
        "num": 7,
        "id": "vp9-07",
        "term": "fragen nach (wo-)",
        "sentenceDe": "Der Gast stand zehn Minuten am Empfang – ___ hat er eigentlich so genau gefragt?",
        "sentenceEn": "The guest stood at reception for ten minutes — what did he actually ask about in such detail?",
        "options": [
          [
            "a",
            "Worum",
            "„Worum“ goes with „bitten um / sich kümmern um“, whereas „fragen“ takes „nach“!",
            "„fragen“ steht fest mit „NACH“ -> also „Wonach?“!"
          ],
          [
            "b",
            "Wofür",
            "„fragen“ does not use „für“.",
            "„für“ passt nicht zu „fragen“."
          ],
          [
            "c",
            "Wonach",
            "Correct: „fragen NACH“ -> question word = „Wonach?“ (also great for „suchen nach“)!",
            "Richtig: „fragen nach“ -> Fragewort „Wonach?“ (genauso bei „suchen nach“)!"
          ],
          [
            "d",
            "Worüber",
            "„Worüber“ fits „sprechen über“; with „fragen“ + „nach“, use „Wonach“.",
            "Mit „fragen“ gilt „Wonach?“!"
          ]
        ],
        "correct": "c",
        "shortDe": "fragen nach / suchen nach -> Wonach?",
        "shortEn": "fragen nach / suchen nach -> Wonach?",
        "ruleDe": "Merkformel: „fragen NACH“ & „suchen NACH“ -> Fragewort „Wonach?“, Rückbezug „Danach!“!",
        "ruleEn": "Same rule: „fragen nach“ / „suchen nach“ -> „Wonach?“!"
      }),
      verbPrepItem({
        "num": 8,
        "id": "vp9-08",
        "term": "einladen zu (da-)",
        "sentenceDe": "Nächsten Samstag feiere ich meinen Geburtstag – ich möchte dich herzlich ___ einladen!",
        "sentenceEn": "Next Saturday I’m celebrating my birthday — I would like to warmly invite you to it!",
        "options": [
          [
            "a",
            "darauf",
            "„einladen“ uses „zu“, not „auf“ -> „dazu“!",
            "„einladen“ steht mit „ZU“ -> also „dazu“!"
          ],
          [
            "b",
            "darüber",
            "„darüber“ goes with „über“.",
            "„darüber“ gehört zu „über“."
          ],
          [
            "c",
            "daran",
            "„daran“ goes with „an“.",
            "„daran“ gehört zu „an“."
          ],
          [
            "d",
            "dazu",
            "Correct: „einladen ZU (einer Feier)“ -> pronoun = „dazu“ (no -r- before z)!",
            "Richtig: „einladen zu“ -> Pronominaladverb „dazu“ („Ich lade dich herzlich dazu ein“)!"
          ]
        ],
        "correct": "d",
        "shortDe": "einladen zu / gratulieren zu / beitragen zu -> dazu.",
        "shortEn": "einladen zu / beitragen zu -> „dazu“.",
        "ruleDe": "Perfekte Einladungs-Satzbau: „Ich feiere am Samstag und lade dich herzlich DAZU ein!“",
        "ruleEn": "Great B1 party email phrase: „Ich lade dich herzlich DAZU ein“ = I invite you to it!"
      }),
      verbPrepItem({
        "num": 9,
        "id": "vp9-09",
        "term": "verzichten auf (da-)",
        "sentenceDe": "Plastiktüten kosten jetzt Geld, deshalb verzichten viele Kunden lieber gleich ___.",
        "sentenceEn": "Plastic bags cost money now, so many customers prefer to do without them right away.",
        "options": [
          [
            "a",
            "darauf",
            "Correct: „verzichten AUF + Sache“ -> referring back to „Plastiktüten“ = „darauf“!",
            "Richtig: „verzichten auf“ -> Pronominaladverb „darauf“!"
          ],
          [
            "b",
            "dafür",
            "„verzichten“ uses „auf“, never „für“.",
            "„verzichten“ braucht „auf“ -> „darauf“."
          ],
          [
            "c",
            "davon",
            "„davon“ belongs to „von“.",
            "„davon“ gehört zu „von“."
          ],
          [
            "d",
            "damit",
            "„damit“ belongs to „mit“.",
            "„damit“ gehört zu „mit“."
          ]
        ],
        "correct": "a",
        "shortDe": "verzichten auf -> darauf (da + r + auf).",
        "shortEn": "verzichten auf -> darauf.",
        "ruleDe": "Kurzcheck: „Ich verzichte AUF Zucker“ -> „Ich verzichte DARAUF“!",
        "ruleEn": "Direct transformation: „auf Zucker verzichten“ -> „darauf verzichten“!"
      }),
      verbPrepItem({
        "num": 10,
        "id": "vp9-10",
        "term": "sich vorbereiten auf (da-)",
        "sentenceDe": "Die Prüfung ist schon in drei Wochen; wir müssen uns ab sofort intensiv ___ vorbereiten.",
        "sentenceEn": "The exam is in just three weeks; from now on we must prepare intensively for it.",
        "options": [
          [
            "a",
            "dafür",
            "Avoid English “prepare FOR” -> German uses „auf“ -> „darauf“!",
            "Englische Falle („FOR“) -> auf Deutsch „sich vorbereiten AUF“ -> „darauf“!"
          ],
          [
            "b",
            "darauf",
            "Correct: „sich vorbereiten AUF“ -> „darauf“!",
            "Richtig: „sich vorbereiten auf“ -> Rückbezug = „darauf“!"
          ],
          [
            "c",
            "darüber",
            "„über“ does not pair with „sich vorbereiten“.",
            "„darüber“ ist falsch."
          ],
          [
            "d",
            "daran",
            "„daran“ goes with „erinnern/denken an“.",
            "„daran“ passt nicht."
          ]
        ],
        "correct": "b",
        "shortDe": "sich vorbereiten auf -> darauf (nie „dafür“!).",
        "shortEn": "sich vorbereiten auf -> darauf (not „dafür“!).",
        "ruleDe": "Auf die Falle achten: English “for it” verleitet zu „dafür“, aber „vorbereiten“ nimmt AUF -> „DARAUF“!",
        "ruleEn": "Don’t get tricked by English “for it”: „vorbereiten“ uses „auf“, so „for it“ MUST be „darauf“!"
      }),
      verbPrepItem({
        "num": 11,
        "id": "vp9-11",
        "term": "danken für (wo-)",
        "sentenceDe": "Ich habe dir doch fast gar nichts geholfen – ___ dankst du mir denn überhaupt?",
        "sentenceEn": "I barely helped you at all — what are you even thanking me for?",
        "options": [
          [
            "a",
            "Worauf",
            "„Worauf“ goes with „warten/freuen auf“.",
            "„Worauf“ passt zu „auf“."
          ],
          [
            "b",
            "Woran",
            "„Woran“ goes with „denken an“.",
            "„Woran“ passt zu „an“."
          ],
          [
            "c",
            "Wofür",
            "Correct: „danken FÜR“ -> question word = „Wofür?“!",
            "Richtig: „danken für“ -> Fragewort „Wofür?“!"
          ],
          [
            "d",
            "Worüber",
            "„Worüber“ goes with „über“.",
            "„Worüber“ passt zu „über“."
          ]
        ],
        "correct": "c",
        "shortDe": "danken für / sich entschuldigen für / sich interessieren für -> Wofür?",
        "shortEn": "danken für / entschuldigen für -> Wofür?",
        "ruleDe": "Alle „für“-Verben bilden dieselbe Frage: „danken für“, „sich interessieren für“, „sich entschuldigen für“ -> „Wofür?“!",
        "ruleEn": "All „für“ verbs form „Wofür?“ (question) and „Dafür“ (answer)!"
      }),
      verbPrepItem({
        "num": 12,
        "id": "vp9-12",
        "term": "sich beschweren über (wo-)",
        "sentenceDe": "Die Nachbarin war schon wieder sehr laut am Telefon – ___ hat sie sich denn heute beschwert?",
        "sentenceEn": "The neighbor was very loud on the phone again — what did she complain about today?",
        "options": [
          [
            "a",
            "Wobei",
            "„Bei wem?“ asks about the person complained to; for the ISSUE complained about, use „Worüber?“!",
            "Für das Problem/Thema der Beschwerde fragt man „Worüber?“ (Person: „Bei wem?“)!"
          ],
          [
            "b",
            "Wofür",
            "„sich beschweren“ does not take „für“.",
            "„für“ passt nicht zu „sich beschweren“."
          ],
          [
            "c",
            "Wovon",
            "„sich beschweren“ takes „über“, not „von“.",
            "„von“ passt nicht."
          ],
          [
            "d",
            "Worüber",
            "Correct: „sich beschweren ÜBER“ -> thing question = „Worüber?“!",
            "Richtig: „sich beschweren über“ -> „Worüber?“!"
          ]
        ],
        "correct": "d",
        "shortDe": "sich beschweren über (Problem) -> Worüber?",
        "shortEn": "sich beschweren über (issue) -> Worüber?",
        "ruleDe": "Merke: Problem = „Worüber hat sie sich beschwert?“; Empfänger = „Bei wem hat sie sich beschwert?“!",
        "ruleEn": "Clean pair: „Worüber?“ (what issue) vs. „Bei wem?“ (to whom)!"
      }),
      verbPrepItem({
        "num": 13,
        "id": "vp9-13",
        "term": "rechnen mit (da-)",
        "sentenceDe": "Am Wochenende soll es stark schneien; wir müssen also ___ rechnen, dass Busse später kommen.",
        "sentenceEn": "It’s supposed to snow heavily this weekend; so we have to expect (it) that buses arrive later.",
        "options": [
          [
            "a",
            "damit",
            "Correct: „rechnen MIT“ before a „dass“-clause uses „damit“!",
            "Richtig: „rechnen mit“ + dass-Satz -> Platzhalter „damit“ („damit rechnen, dass...“)!"
          ],
          [
            "b",
            "darauf",
            "„auf“ is wrong with „rechnen“ — it takes „mit“!",
            "„rechnen“ steht fest mit „MIT“ -> also „damit“!"
          ],
          [
            "c",
            "daran",
            "„daran“ goes with „an“.",
            "„daran“ ist falsch."
          ],
          [
            "d",
            "dafür",
            "„dafür“ goes with „für“.",
            "„dafür“ passt nicht."
          ]
        ],
        "correct": "a",
        "shortDe": "rechnen mit (+ dass-Satz) -> damit.",
        "shortEn": "rechnen mit (+ clause) -> „damit“.",
        "ruleDe": "Sehr typische Prüfungsstruktur im B1-Lesen: „Ich rechne DAMIT, dass der Zug Verspätung hat.“",
        "ruleEn": "Very frequent in B1 Reading & Listening: „damit rechnen, dass ...“ = to expect that ...!"
      }),
      verbPrepItem({
        "num": 14,
        "id": "vp9-14",
        "term": "sich entschuldigen für (da-)",
        "sentenceDe": "Ich habe leider deinen Geburtstag vergessen und möchte mich vielmals ___ entschuldigen!",
        "sentenceEn": "Unfortunately I forgot your birthday and would like to apologize very much for it!",
        "options": [
          [
            "a",
            "darüber",
            "„sich entschuldigen“ takes „für“, not „über“.",
            "„entschuldigen“ steht nicht mit „über“."
          ],
          [
            "b",
            "dafür",
            "Correct: „sich entschuldigen FÜR“ -> pronoun = „dafür“!",
            "Richtig: „sich entschuldigen für“ -> Pronominaladverb „dafür“ („dafür entschuldigen“)!"
          ],
          [
            "c",
            "dabei",
            "„bei“ is for the person („bei dir“), NOT the mistake!",
            "„dabei“ bezieht sich nicht auf Personen/Fehler — für den Grund nutzt man „dafür“!"
          ],
          [
            "d",
            "damit",
            "„damit“ goes with „mit“.",
            "„damit“ passt nicht."
          ]
        ],
        "correct": "b",
        "shortDe": "sich entschuldigen für (Fehler) -> dafür.",
        "shortEn": "sich entschuldigen für (reason) -> dafür.",
        "ruleDe": "Sichere Kombination: „Ich möchte mich BEI dir (Person) DAFÜR (Grund) entschuldigen!“",
        "ruleEn": "Natural apology sentence: „Ich entschuldige mich BEI dir DAFÜR!“"
      }),
      verbPrepItem({
        "num": 15,
        "id": "vp9-15",
        "term": "sich entscheiden für (wo-)",
        "sentenceDe": "Du hast drei Jobangebote auf dem Tisch – ___ hast du dich schließlich entschieden?",
        "sentenceEn": "You have three job offers on the table — which one did you finally decide on?",
        "options": [
          [
            "a",
            "Worauf",
            "Avoid English “decide ON” -> German uses „sich entscheiden FÜR“, so question = „Wofür?“!",
            "Englische Falle („decide ON“) -> auf Deutsch „sich entscheiden FÜR“ -> „Wofür?“!"
          ],
          [
            "b",
            "Wozu",
            "„sich entscheiden“ takes „für“ or „gegen“, not „zu“ here.",
            "„Wozu“ passt hier nicht."
          ],
          [
            "c",
            "Wofür",
            "Correct: „sich entscheiden FÜR“ -> question word = „Wofür?“!",
            "Richtig: „sich entscheiden für“ -> Fragewort „Wofür?“!"
          ],
          [
            "d",
            "Wovon",
            "„Wovon“ belongs to „von“.",
            "„Wovon“ passt nicht."
          ]
        ],
        "correct": "c",
        "shortDe": "sich entscheiden für -> Wofür? (und Antwort: Dafür!).",
        "shortEn": "sich entscheiden für -> Wofür?",
        "ruleDe": "Nie „Worauf“ bei einer Entscheidung! „sich entscheiden FÜR“ -> „Wofür?“ / „Dafür!“!",
        "ruleEn": "Always connect: „sich entscheiden FÜR“ -> question „Wofür?“ -> answer „Dafür!“!"
      }),
      verbPrepItem({
        "num": 16,
        "id": "vp9-16",
        "term": "protestieren gegen (wo-)",
        "sentenceDe": "Auf dem Marktplatz stehen viele Menschen mit Plakaten – ___ protestieren sie denn heute?",
        "sentenceEn": "On the market square many people are standing with signs — what are they protesting against today?",
        "options": [
          [
            "a",
            "Wofür",
            "„gegen“ means against; protesting against something forms „Wogegen?“!",
            "Protest gegen etwas -> „protestieren GEGEN“ -> Fragewort „Wogegen?“!"
          ],
          [
            "b",
            "Worüber",
            "„Worüber“ comes from „über“.",
            "„Worüber“ passt nicht zu „gegen“."
          ],
          [
            "c",
            "Wovor",
            "„Wovor“ comes from „vor“.",
            "„Wovor“ gehört zu „vor“."
          ],
          [
            "d",
            "Wogegen",
            "Correct: „protestieren GEGEN“ -> question word = „Wogegen?“ (Answer: „Dagegen!“)!",
            "Richtig: „protestieren gegen“ -> Fragewort „Wogegen?“!"
          ]
        ],
        "correct": "d",
        "shortDe": "protestieren gegen -> Wogegen? / Dagegen!",
        "shortEn": "protestieren gegen -> Wogegen? / Dagegen!",
        "ruleDe": "Wichtige Meinungswörter: „Wofür / Dafür“ (für etwas sein) vs. „Wogegen / Dagegen“ (gegen etwas sein)!",
        "ruleEn": "Core debate pair: „Dafür“ (in favor) vs. „Dagegen“ (against)!"
      }),
      verbPrepItem({
        "num": 17,
        "id": "vp9-17",
        "term": "aufhören mit (da-)",
        "sentenceDe": "Dieses ständige Kritisieren bringt doch nichts – bitte hör sofort ___ auf!",
        "sentenceEn": "This constant criticizing does no good — please stop it immediately!",
        "options": [
          [
            "a",
            "damit",
            "Correct: „aufhören MIT“ -> pronoun = „damit“ („Hör sofort damit auf!“)!",
            "Richtig: „aufhören mit“ -> Pronominaladverb „damit“!"
          ],
          [
            "b",
            "davon",
            "„aufhören“ uses „mit“, not „von“.",
            "„aufhören“ steht mit „mit“, nie „von“."
          ],
          [
            "c",
            "daran",
            "„daran“ goes with „an“.",
            "„daran“ gehört zu „an“."
          ],
          [
            "d",
            "darauf",
            "„darauf“ goes with „auf“.",
            "„darauf“ gehört zu „auf“."
          ]
        ],
        "correct": "a",
        "shortDe": "aufhören mit -> damit („Hör bitte damit auf!“).",
        "shortEn": "aufhören mit -> damit.",
        "ruleDe": "Extrem häufig im Hörverstehen (Alltagsdialoge): „Hör bitte DAMIT auf!“ / „Wann fangen wir DAMIT an?“!",
        "ruleEn": "Super common in everyday dialogues: „Hör damit auf!“ (Stop it!) & „Fang damit an!“ (Start it!)."
      }),
      verbPrepItem({
        "num": 18,
        "id": "vp9-18",
        "term": "helfen bei (da-)",
        "sentenceDe": "Du musst heute allein das ganze Büro aufräumen? Soll ich dir kurz ___ helfen?",
        "sentenceEn": "You have to tidy the whole office alone today? Should I help you briefly with it?",
        "options": [
          [
            "a",
            "damit",
            "Watch out! Remember „helfen“ takes „BEI“, NOT „mit“ -> therefore „dabei“!",
            "Achtung Englisch-Falle („help WITH“) -> auf Deutsch „helfen BEI“ -> also „DABEI helfen“!"
          ],
          [
            "b",
            "dabei",
            "Correct: „helfen BEI“ -> pronoun = „dabei“ („Soll ich dir dabei helfen?“)!",
            "Richtig: „helfen bei“ -> Pronominaladverb „dabei“!"
          ],
          [
            "c",
            "dazu",
            "„dazu“ goes with „zu“ („einladen zu“), not „helfen bei“.",
            "„helfen“ nimmt „bei“ -> „dabei“."
          ],
          [
            "d",
            "dafür",
            "„dafür“ goes with „für“.",
            "„dafür“ passt nicht."
          ]
        ],
        "correct": "b",
        "shortDe": "helfen bei -> dabei („Kann ich dir dabei helfen?“).",
        "shortEn": "helfen bei -> dabei (“help with it”).",
        "ruleDe": "Höflichster B1-Alltagssatz: „Kann ich Ihnen DABEI helfen?“ (immer „dabei“, nie „damit“)!",
        "ruleEn": "Polite everyday sentence to memorize: „Kann ich dir DABEI helfen?“ (never „damit“)!"
      }),
      verbPrepItem({
        "num": 19,
        "id": "vp9-19",
        "term": "zufrieden sein mit (wo-)",
        "sentenceDe": "Sie testen das neue Tablet jetzt seit einer Woche – ___ sind Sie am meisten zufrieden?",
        "sentenceEn": "You have been testing the new tablet for a week now — what are you most satisfied with?",
        "options": [
          [
            "a",
            "Worüber",
            "„zufrieden sein“ takes „mit“, not „über“.",
            "„zufrieden“ steht immer mit „mit“ -> „Womit?“!"
          ],
          [
            "b",
            "Wofür",
            "„zufrieden“ does not use „für“.",
            "„Wofür“ ist falsch."
          ],
          [
            "c",
            "Womit",
            "Correct: „zufrieden sein MIT“ -> thing question word = „Womit?“!",
            "Richtig: „zufrieden sein mit“ -> Fragewort „Womit?“!"
          ],
          [
            "d",
            "Wobei",
            "„Wobei“ comes from „bei“.",
            "„Wobei“ gehört zu „bei“."
          ]
        ],
        "correct": "c",
        "shortDe": "zufrieden sein mit / anfangen mit / beschäftigen mit -> Womit?",
        "shortEn": "zufrieden sein mit -> Womit?",
        "ruleDe": "Alle „mit“-Verben & -Adjektive nutzen „Womit?“ und „Damit!“ (ohne -r-!).",
        "ruleEn": "All „mit“ expressions turn into „Womit?“ / „Damit!“ (never `-r-`)."
      }),
      verbPrepItem({
        "num": 20,
        "id": "vp9-20",
        "term": "hoffen auf (da-)",
        "sentenceDe": "Wir alle hoffen sehr ___, dass sich das Wetter bis zum Stadtfest wieder bessert.",
        "sentenceEn": "We all really hope (for it) that the weather improves again before the city festival.",
        "options": [
          [
            "a",
            "dafür",
            "Avoid English “hope FOR” -> „hoffen“ uses „auf“, so before a „dass“-clause use „darauf“!",
            "Englische Falle („hope FOR“) -> „hoffen AUF“ bildet „darauf“!"
          ],
          [
            "b",
            "darüber",
            "„darüber“ belongs to „über“.",
            "„darüber“ passt nicht."
          ],
          [
            "c",
            "daran",
            "„daran“ belongs to „an“.",
            "„daran“ passt nicht."
          ],
          [
            "d",
            "darauf",
            "Correct: „hoffen AUF“ + „dass“-clause = „darauf hoffen, dass...“!",
            "Richtig: „darauf hoffen, dass ...“ (genau wie „warten auf -> darauf“)!"
          ]
        ],
        "correct": "d",
        "shortDe": "hoffen auf (+ dass-Satz) -> darauf.",
        "shortEn": "hoffen auf (+ dass-clause) -> „darauf“.",
        "ruleDe": "Sehr gut für B1 Schreiben: „Ich hoffe DARAUF, bald von Ihnen zu hören!“",
        "ruleEn": "Great formal exam sentence: „Ich hoffe DARAUF, dass ...“ (always „auf“ -> „darauf“)."
      }),
    ],
  },
  {
    id: 'vocab-prep-10',
    orderNumber: 20,
    cefrLevel: 'B1',
    testType: 'verb_preposition',
    titleDe: 'Verben + Präposition 10 · telc-B1 Abschluss-Marathon',
    titleEn: 'Verbs + Prepositions 10 · Ultimate telc B1 Marathon',
    themeDe: 'Die 20 wichtigsten Prüfungsverben im gemischten B1-Prüfungs-Check',
    themeEn: 'Mixed final exam check on the top 20 high-error telc B1 prepositions',
    descriptionDe:
      'Gemischter Abschluss-Test über die 20 absolut unverzichtbaren B1-Prüfungsverben mit Präpositionen in realistischen Berufs-, Wohnungs- und Alltagssituationen.',
    descriptionEn:
      'Mixed final mastery check covering the 20 must-know telc B1 exam verbs with prepositions across work, housing, and daily life.',
    recommendedMinutes: 12,
    passThreshold: 12,
    questions: [
      verbPrepItem({
        "num": 1,
        "id": "vp10-01",
        "term": "sorgen (Marathon)",
        "sentenceDe": "Durch mehr Busse am Morgen möchte die Stadt ___ bessere Verbindungen zur Arbeit sorgen.",
        "sentenceEn": "By adding more buses in the morning, the city wants to provide/ensure better connections to work.",
        "options": [
          [
            "a",
            "für",
            "Correct: „sorgen für + Akkusativ“ (“für bessere Verbindungen”) = provide/ensure/take care of.",
            "Richtig: „sorgen für + Akkusativ“ (= etwas organisieren / sich um jemanden kümmern)!"
          ],
          [
            "b",
            "um",
            "„sich kümmern“ takes „um“, whereas „sorgen“ takes „für“!",
            "Verwechslungsgefahr: „sich kümmern UM“, aber „sorgen FÜR“!"
          ],
          [
            "c",
            "über",
            "„sich Sorgen machen“ (worry) uses „über/um“, while „sorgen“ (provide/ensure) takes „für“!",
            "„etwas sicherstellen / bereitstellen“ heißt immer „sorgen FÜR“!"
          ],
          [
            "d",
            "auf",
            "„auf“ is wrong with „sorgen“.",
            "„auf“ ist falsch."
          ]
        ],
        "correct": "a",
        "shortDe": "sorgen FÜR + Akkusativ (= ensure / provide / look after).",
        "shortEn": "sorgen FÜR + Accusative.",
        "ruleDe": "Wichtiger Unterschied: „für jemanden/etwas sorgen“ = take care of/ensure; „sich um jemanden Sorgen machen“ = worry about.",
        "ruleEn": "Contrast: „sorgen FÜR“ (ensure/care for) vs. „sich kümmern UM“ (look after)."
      }),
      verbPrepItem({
        "num": 2,
        "id": "vp10-02",
        "term": "leiden (Marathon)",
        "sentenceDe": "Viele Anwohner an der Hauptstraße leiden Tag und Nacht ___ dem starken Verkehrslärm.",
        "sentenceEn": "Many residents on the main street suffer day and night from the heavy traffic noise.",
        "options": [
          [
            "a",
            "von",
            "Avoid English “suffer FROM” -> in German NEVER „von“! For noise/heat/stress, use „unter + Dativ“!",
            "Englische Interferenz („suffer FROM“): Bei Belastungen wie Lärm oder Hitze immer „leiden UNTER + Dativ“!"
          ],
          [
            "b",
            "unter",
            "Correct: „leiden unter + Dativ“ (“unter dem Lärm”) = suffer from stress/noise/heat.",
            "Richtig: „leiden unter + Dativ“ (Belastung/Situation; bei Krankheiten auch „an“)!"
          ],
          [
            "c",
            "an",
            "„leiden an“ is used specifically for diagnosed illnesses („an einer Grippe leiden“); external stress/noise uses „UNTER“!",
            "Bei Krankheiten steht meist „an“, bei Lärm/Stress/Kälte immer „UNTER“!"
          ],
          [
            "d",
            "über",
            "„über“ does not pair with „leiden“.",
            "„über“ ist falsch."
          ]
        ],
        "correct": "b",
        "shortDe": "leiden UNTER + Dativ (Lärm/Stress) vs. AN + Dat. (Krankheit).",
        "shortEn": "leiden UNTER + Dat. (noise/stress) vs. AN + Dat. (illness).",
        "ruleDe": "Super für Gesundheit/Wohnen-Texte: „unter Stress / Hitze / Lärm leiden“ vs. „an Kopfschmerzen / einer Allergie leiden“!",
        "ruleEn": "Two clear B1 patterns: „leiden unter“ (noise, heat, stress) vs. „leiden an“ (illness, allergy)."
      }),
      verbPrepItem({
        "num": 3,
        "id": "vp10-03",
        "term": "beitragen (Marathon)",
        "sentenceDe": "Ein ruhiger Arbeitsplatz ohne Lärm trägt wesentlich ___ einer höheren Konzentration bei.",
        "sentenceEn": "A quiet workplace without noise contributes significantly to higher concentration.",
        "options": [
          [
            "a",
            "für",
            "Avoid „für“! „beitragen“ always uses „zu + Dativ“.",
            "Nicht „für“ — „beitragen“ nimmt immer „ZU“!"
          ],
          [
            "b",
            "an",
            "„an“ is incorrect with „beitragen“.",
            "„an“ passt nicht."
          ],
          [
            "c",
            "zu",
            "Correct: „beitragen zu + Dativ“ (“zu einer höheren Konzentration”) = contribute to.",
            "Richtig: „beitragen zu + Dativ“ (= helfen, ein Ziel zu erreichen)!"
          ],
          [
            "d",
            "auf",
            "„auf“ is wrong.",
            "„auf“ ist falsch."
          ]
        ],
        "correct": "c",
        "shortDe": "beitragen ZU + Dativ (= contribute to).",
        "shortEn": "beitragen ZU + Dative (= contribute to).",
        "ruleDe": "Tolles Verb für Erörterungen & Sachtexte: „Sport trägt zur Gesundheit bei“ (+ „zu + Dativ“)!",
        "ruleEn": "High-value essay verb: „beitragen ZU + Dative“ = contribute to (health, environment, success)!"
      }),
      verbPrepItem({
        "num": 4,
        "id": "vp10-04",
        "term": "führen (Marathon)",
        "sentenceDe": "Dauerhafter Schlafmangel kann auf Dauer ___ ernsthaften Konzentrationsproblemen führen.",
        "sentenceEn": "Chronic lack of sleep can in the long run lead to serious concentration problems.",
        "options": [
          [
            "a",
            "an",
            "„an“ does not express a result with „führen“.",
            "„an“ passt nicht."
          ],
          [
            "b",
            "in",
            "„in“ expresses direction into a room/place, NOT a consequence!",
            "Für eine Folge/ein Resultat steht immer „ZU“!"
          ],
          [
            "c",
            "nach",
            "„nach“ does not pair with „führen“.",
            "„nach“ ist falsch."
          ],
          [
            "d",
            "zu",
            "Correct: „führen zu + Dativ“ (“zu Problemen führen”) = lead to / result in!",
            "Richtig: „führen zu + Dativ“ (= als Ergebnis oder Folge haben)!"
          ]
        ],
        "correct": "d",
        "shortDe": "führen ZU + Dativ (= lead to / result in).",
        "shortEn": "führen ZU + Dative (= lead to).",
        "ruleDe": "„beitragen ZU“ + „führen ZU“ + „zählen ZU“ + „gehören ZU“ + „passen ZU“ -> alle 5 nehmen ZU + Dativ!",
        "ruleEn": "5 essential „zu + Dative“ verbs: „führen zu“, „beitragen zu“, „zählen zu“, „gehören zu“, „passen zu“!"
      }),
      verbPrepItem({
        "num": 5,
        "id": "vp10-05",
        "term": "gehören (Marathon)",
        "sentenceDe": "Zuverlässigkeit und Teamfähigkeit gehören ___ den wichtigsten Eigenschaften in diesem Beruf.",
        "sentenceEn": "Reliability and teamwork skills belong to / are among the most important qualities in this profession.",
        "options": [
          [
            "a",
            "zu",
            "Correct: „gehören zu + Dativ“ (“zu den wichtigsten Eigenschaften”) = belong to / be among.",
            "Richtig: „gehören zu + Dativ“ (= Teil einer Gruppe sein)!"
          ],
          [
            "b",
            "in",
            "Belonging to a group uses „zu“, not „in“.",
            "Zugehörigkeit zu einer Gruppe heißt „gehören zu“."
          ],
          [
            "c",
            "bei",
            "„bei“ does not pair with „gehören“ here.",
            "„bei“ passt nicht."
          ],
          [
            "d",
            "für",
            "„für“ is wrong.",
            "„für“ ist falsch."
          ]
        ],
        "correct": "a",
        "shortDe": "gehören ZU + Dativ (= be part of / belong to).",
        "shortEn": "gehören ZU + Dative (= belong to / be among).",
        "ruleDe": "Unterschied: „Das Buch gehört MIR“ (Dativ ohne Präp. = ownership) vs. „Das gehört ZUR Gruppe“ (membership = „zu“)!",
        "ruleEn": "Ownership = no prep (`Das gehört mir`), Category/group = „gehören ZU + Dative“!"
      }),
      verbPrepItem({
        "num": 6,
        "id": "vp10-06",
        "term": "passen (Marathon)",
        "sentenceDe": "Diese helle Stehlampe passt wirklich ausgezeichnet ___ Ihren modernen Holzmöbeln.",
        "sentenceEn": "This bright floor lamp goes really wonderfully with your modern wooden furniture.",
        "options": [
          [
            "a",
            "mit",
            "Avoid English “go WITH” — matching style/color uses „passen ZU + Dativ“!",
            "Englische Falle („go WITH“): Bei Farbe/Stil immer „passen ZU + Dativ“!"
          ],
          [
            "b",
            "zu",
            "Correct: „passen zu + Dativ“ (“zu Ihren Holzmöbeln”) = match / go well with.",
            "Richtig: „passen zu + Dativ“ („Die Schuhe passen zur Hose“)!"
          ],
          [
            "c",
            "für",
            "„für“ means suitable for a purpose, whereas „Ihren Holzmöbeln“ is Dative style-matching -> „zu“!",
            "„Ihren Holzmöbeln“ ist Dativ und bedeutet Stilhormonie -> „passen zu“!"
          ],
          [
            "d",
            "an",
            "„an“ is wrong with „passen“.",
            "„an“ ist falsch."
          ]
        ],
        "correct": "b",
        "shortDe": "passen ZU + Dativ (= match / go well with).",
        "shortEn": "passen ZU + Dative (= match / go with).",
        "ruleDe": "Nie „mit“ beim Kombinieren von Farben oder Ideen: „Das passt sehr gut ZU deinen Schuhen / ZU meinem Plan!“",
        "ruleEn": "Never say „passen mit“! Visual or schedule matching always uses „passen ZU + Dative“!"
      }),
      verbPrepItem({
        "num": 7,
        "id": "vp10-07",
        "term": "umgehen (Marathon)",
        "sentenceDe": "Auch unter großem Zeitdruck lernt sie, ruhig und freundlich ___ schwierigen Kunden umzugehen.",
        "sentenceEn": "Even under heavy time pressure, she learns to deal calmly and kindly with difficult customers.",
        "options": [
          [
            "a",
            "gegen",
            "„gegen“ is wrong with „umgehen“.",
            "„gegen“ ist falsch."
          ],
          [
            "b",
            "auf",
            "„auf“ is wrong.",
            "„auf“ ist falsch."
          ],
          [
            "c",
            "mit",
            "Correct: „umgehen mit + Dativ“ (“mit schwierigen Kunden”) = handle / deal with.",
            "Richtig: „umgehen mit + Dativ“ (= eine Person/Sache gut behandeln/handhaben)!"
          ],
          [
            "d",
            "zu",
            "„zu“ does not pair with „umgehen“.",
            "„zu“ ist falsch."
          ]
        ],
        "correct": "c",
        "shortDe": "umgehen MIT + Dativ (= deal with / handle).",
        "shortEn": "umgehen MIT + Dative (= handle / deal with).",
        "ruleDe": "Schlüsselwort in Stellenanzeigen (telc Lesen): „gut MIT Stress / MIT Kunden / MIT Computerprogrammen umgehen können“!",
        "ruleEn": "Job ad favorite: „mit Stress / Kunden / Software umgehen“ = deal with / handle (+ Dative)!"
      }),
      verbPrepItem({
        "num": 8,
        "id": "vp10-08",
        "term": "sich beschäftigen (Marathon)",
        "sentenceDe": "In diesem Kursmodul beschäftigen wir uns ausführlich ___ dem Thema Bewerbung und Lebenslauf.",
        "sentenceEn": "In this course module, we deal thoroughly with the topic of job applications and CVs.",
        "options": [
          [
            "a",
            "über",
            "„sich beschäftigen“ takes „mit“, NOT „über“ (plus „dem Thema“ is Dative)!",
            "„dem Thema“ ist Dativ und „sich beschäftigen“ nimmt „MIT“ (nie „über“)!"
          ],
          [
            "b",
            "an",
            "„an“ is wrong.",
            "„an“ ist falsch."
          ],
          [
            "c",
            "für",
            "„für“ is wrong.",
            "„für“ ist falsch."
          ],
          [
            "d",
            "mit",
            "Correct: „sich beschäftigen mit + Dativ“ (“mit dem Thema”) = occupy oneself with / focus on.",
            "Richtig: „sich beschäftigen mit + Dativ“!"
          ]
        ],
        "correct": "d",
        "shortDe": "sich beschäftigen MIT + Dativ (= deal with / focus on).",
        "shortEn": "sich beschäftigen MIT + Dative.",
        "ruleDe": "Alles auf einen Blick für „mit“: „sich beschäftigen mit“, „umgehen mit“, „zufrieden sein mit“, „rechnen mit“!",
        "ruleEn": "Key „mit + Dative“ quartet: „sich beschäftigen mit“, „umgehen mit“, „rechnen mit“, „zufrieden sein mit“!"
      }),
      verbPrepItem({
        "num": 9,
        "id": "vp10-09",
        "term": "sich konzentrieren (Marathon)",
        "sentenceDe": "Während der Leseprüfung sollten Sie sich voll und ganz ___ die wichtigsten Schlüsselwörter konzentrieren.",
        "sentenceEn": "During the reading exam, you should concentrate fully on the most important keywords.",
        "options": [
          [
            "a",
            "auf",
            "Correct: „sich konzentrieren auf + Akkusativ“ (“auf die Schlüsselwörter”) = concentrate on.",
            "Richtig: „sich konzentrieren auf + Akkusativ“!"
          ],
          [
            "b",
            "an",
            "„an“ is wrong with „sich konzentrieren“.",
            "„an“ passt nicht."
          ],
          [
            "c",
            "in",
            "„in“ is wrong.",
            "„in“ ist falsch."
          ],
          [
            "d",
            "über",
            "„über“ does not go with „sich konzentrieren“.",
            "„über“ ist falsch."
          ]
        ],
        "correct": "a",
        "shortDe": "sich konzentrieren AUF + Akkusativ (= concentrate on).",
        "shortEn": "sich konzentrieren AUF + Accusative.",
        "ruleDe": "Fokus-Paar: „sich konzentrieren AUF + Akk.“ & „achten AUF + Akk.“!",
        "ruleEn": "Easy pair: „sich konzentrieren AUF“ & „achten AUF“ (+ Accusative)!"
      }),
      verbPrepItem({
        "num": 10,
        "id": "vp10-10",
        "term": "sich entscheiden (Marathon)",
        "sentenceDe": "Am Ende hat sich die Firma ___ den Kandidaten mit der meisten Berufserfahrung entschieden.",
        "sentenceEn": "In the end, the company decided in favor of the candidate with the most work experience.",
        "options": [
          [
            "a",
            "auf",
            "Avoid English “decide ON” -> positive choice uses „sich entscheiden FÜR“!",
            "Englische Falle („decide ON“) -> immer „sich entscheiden FÜR + Akkusativ“!"
          ],
          [
            "b",
            "für",
            "Correct: „sich entscheiden für + Akkusativ“ (“für den Kandidaten”) = choose/decide on.",
            "Richtig: „sich entscheiden für + Akkusativ“!"
          ],
          [
            "c",
            "zu",
            "„zu“ is wrong with a chosen noun/person.",
            "„zu“ ist hier falsch."
          ],
          [
            "d",
            "mit",
            "„mit“ is incorrect.",
            "„mit“ passt nicht."
          ]
        ],
        "correct": "b",
        "shortDe": "sich entscheiden FÜR + Akkusativ (Gegenteil: GEGEN).",
        "shortEn": "sich entscheiden FÜR + Accusative.",
        "ruleDe": "Nie „auf“ bei Entscheidungen: „sich FÜR etwas entscheiden“ (ja) vs. „sich GEGEN etwas entscheiden“ (nein)!",
        "ruleEn": "Never „auf“! Decide in favor = „FÜR + Acc.“; decide against = „GEGEN + Acc.“."
      }),
      verbPrepItem({
        "num": 11,
        "id": "vp10-11",
        "term": "sich bewerben (Position — Marathon)",
        "sentenceDe": "Ich möchte mich sehr gern ___ das freie Praktikum in Ihrer Marketingabteilung bewerben.",
        "sentenceEn": "I would very much like to apply for the open internship in your marketing department.",
        "options": [
          [
            "a",
            "bei",
            "„das freie Praktikum“ is the POSITION/role (Accusative), NOT the company -> use „um“!",
            "„das Praktikum“ ist die Position (Akkusativ), nicht die Firma -> „UM“!"
          ],
          [
            "b",
            "für",
            "Avoid English “apply FOR” -> standard German is „um + Akk.“!",
            "Nie „für“! Bei Stellen gilt immer „sich bewerben UM + Akkusativ“!"
          ],
          [
            "c",
            "um",
            "Correct: „sich bewerben um + Akkusativ“ (“um das Praktikum”)!",
            "Richtig: „sich bewerben um + Akkusativ“!"
          ],
          [
            "d",
            "zu",
            "„zu“ is wrong with „sich bewerben“.",
            "„zu“ ist falsch."
          ]
        ],
        "correct": "c",
        "shortDe": "sich bewerben UM + Akkusativ (Position) vs. BEI + Dat. (Firma).",
        "shortEn": "sich bewerben UM + Acc. (role) vs. BEI + Dat. (company).",
        "ruleDe": "Standard-Check für B1 Bewerbungsschreiben: „Hiermit bewerbe ich mich UM die ausgeschriebene Stelle BEI Ihrem Unternehmen!“",
        "ruleEn": "Classic cover letter sentence: „Ich bewerbe mich UM die Stelle BEI Ihrer Firma!“"
      }),
      verbPrepItem({
        "num": 12,
        "id": "vp10-12",
        "term": "sich gewöhnen (Marathon)",
        "sentenceDe": "Am Anfang war das frühe Aufstehen hart, aber man gewöhnt sich ziemlich schnell ___ den neuen Rhythmus.",
        "sentenceEn": "At first getting up early was tough, but you get used to the new rhythm pretty quickly.",
        "options": [
          [
            "a",
            "zu",
            "Avoid English “get used TO” -> German uses „an + Akkusativ“!",
            "Englische Interferenz („used TO“): Immer „sich gewöhnen AN + Akkusativ“!"
          ],
          [
            "b",
            "mit",
            "„mit“ does not pair with „sich gewöhnen“.",
            "„mit“ passt nicht."
          ],
          [
            "c",
            "auf",
            "„auf“ is wrong.",
            "„auf“ ist falsch."
          ],
          [
            "d",
            "an",
            "Correct: „sich gewöhnen an + Akkusativ“ (“an den neuen Rhythmus”).",
            "Richtig: „sich gewöhnen an + Akkusativ“!"
          ]
        ],
        "correct": "d",
        "shortDe": "sich gewöhnen AN + Akkusativ (= get used to — nie „zu“!).",
        "shortEn": "sich gewöhnen AN + Accusative (never „zu“!).",
        "ruleDe": "Sehr beliebtes Prüfungsverb, gerade WEIL Englisch „to“ verleitet: im Deutschen immer „AN + Akkusativ“!",
        "ruleEn": "Tested often precisely because English says “used TO”: German ALWAYS says „an + Acc.“!"
      }),
      verbPrepItem({
        "num": 13,
        "id": "vp10-13",
        "term": "sich bedanken (Marathon)",
        "sentenceDe": "Ich möchte mich am Ende des Kurses bei allen Lehrerinnen ___ ihre große Geduld bedanken.",
        "sentenceEn": "At the end of the course, I would like to thank all the teachers for their great patience.",
        "options": [
          [
            "a",
            "für",
            "Correct: „sich bedanken bei jemandem FÜR + Akkusativ“ (“für ihre Geduld”)!",
            "Richtig: „bei allen Lehrerinnen“ (Person) steht schon da — für den Grund folgt „FÜR + Akkusativ“!"
          ],
          [
            "b",
            "über",
            "„über“ is wrong with „sich bedanken“.",
            "„über“ passt nicht."
          ],
          [
            "c",
            "bei",
            "„bei allen Lehrerinnen“ already names the person; the reason takes „für“!",
            "Die Person steht schon mit „bei“; für den Dankesgrund steht „FÜR“!"
          ],
          [
            "d",
            "wegen",
            "Fixed preposition is „für“.",
            "Feste Präposition ist „für“."
          ]
        ],
        "correct": "a",
        "shortDe": "sich bedanken BEI (Person) FÜR + Akk. (Grund).",
        "shortEn": "sich bedanken BEI (person) FÜR + Acc. (reason).",
        "ruleDe": "Vollständiges Dankes-Muster: „Ich bedanke mich BEI Ihnen FÜR Ihre Einladung / Geduld!“",
        "ruleEn": "Complete polite closing: „Ich bedanke mich BEI Ihnen (Dat.) FÜR ... (Acc.)!“"
      }),
      verbPrepItem({
        "num": 14,
        "id": "vp10-14",
        "term": "schützen (Marathon)",
        "sentenceDe": "Ein guter Helm schützt Fahrradfahrer bei Stürzen wirksam ___ schweren Kopfverletzungen.",
        "sentenceEn": "A good helmet effectively protects cyclists against/from severe head injuries in falls.",
        "options": [
          [
            "a",
            "gegen",
            "Note: „vor + Dativ“ is the primary B1 exam partner for „schützen“ (“schweren Kopfverletzungen” is Dative plural -> „gegen“ takes Accusative „Verletzungen“, whereas „vor“ takes Dative „Verletzungen“)! Both „schützen vor“ and „warnen vor“ dominate B1!",
            "Kasus & Standard: In B1 gilt fest „schützen VOR + Dativ“ (wie „warnen vor / Angst haben vor“)!"
          ],
          [
            "b",
            "vor",
            "Correct: „schützen vor + Dativ“ (“vor schweren Verletzungen”) = protect from/against!",
            "Richtig: „schützen vor + Dativ“!"
          ],
          [
            "c",
            "von",
            "Avoid English “protect FROM” -> never „von“! Use „vor“!",
            "Englische Falle („protect FROM“) -> immer „schützen VOR + Dativ“!"
          ],
          [
            "d",
            "über",
            "„über“ is wrong.",
            "„über“ passt nicht."
          ]
        ],
        "correct": "b",
        "shortDe": "schützen VOR + Dativ (= protect from — nie „von“!).",
        "shortEn": "schützen VOR + Dative (not „von“!).",
        "ruleDe": "Gefahrenabwehr immer mit VOR + Dativ: „schützen VOR“, „warnen VOR“, „Angst haben VOR“!",
        "ruleEn": "Safety verbs take VOR + Dative: „schützen vor“, „warnen vor“, „Angst haben vor“!"
      }),
      verbPrepItem({
        "num": 15,
        "id": "vp10-15",
        "term": "glauben (Marathon)",
        "sentenceDe": "Auch wenn es manchmal schwer ist, glauben wir fest ___ das Gelingen unseres Projekts.",
        "sentenceEn": "Even if it is sometimes hard, we firmly believe in the success of our project.",
        "options": [
          [
            "a",
            "in",
            "Avoid English “believe IN” -> never „in“! German uses „glauben AN + Akkusativ“!",
            "Englische Interferenz („believe IN“): Auf Deutsch immer „glauben AN + Akkusativ“!"
          ],
          [
            "b",
            "für",
            "„für“ is wrong with „glauben“.",
            "„für“ passt nicht."
          ],
          [
            "c",
            "an",
            "Correct: „glauben an + Akkusativ“ (“an das Gelingen”) = believe in.",
            "Richtig: „glauben an + Akkusativ“!"
          ],
          [
            "d",
            "auf",
            "„auf“ is wrong.",
            "„auf“ passt nicht."
          ]
        ],
        "correct": "c",
        "shortDe": "glauben AN + Akkusativ (= believe in — nie „in“!).",
        "shortEn": "glauben AN + Accusative (never „in“!).",
        "ruleDe": "„glauben AN + Akkusativ“ (an Gott, an die Zukunft, an sich selbst glauben) — niemals „in“!",
        "ruleEn": "Never copy English “believe IN” -> ALWAYS say „glauben AN + Accusative“!"
      }),
      verbPrepItem({
        "num": 16,
        "id": "vp10-16",
        "term": "zählen (Marathon)",
        "sentenceDe": "Regelmäßiges Vokabeltraining zählt ohne Zweifel ___ den effektivsten Methoden beim Sprachenlernen.",
        "sentenceEn": "Regular vocabulary practice undoubtedly counts among the most effective methods in language learning.",
        "options": [
          [
            "a",
            "in",
            "Not „in“ — belonging to a top group uses „zu + Dativ“.",
            "Zugehörigkeit nutzt „zu“, nicht „in“."
          ],
          [
            "b",
            "für",
            "„für“ is wrong.",
            "„für“ passt nicht."
          ],
          [
            "c",
            "auf",
            "„zählen auf“ means \"rely on someone\" („auf mich zählen“), NOT \"count among\" (“den Methoden” is Dative -> „zu“)!",
            "„auf“ heißt „vertrauen auf“ (+ Akkusativ) — „den Methoden“ ist Dativ (= Teil einer Gruppe) -> „ZU“!"
          ],
          [
            "d",
            "zu",
            "Correct: „zählen zu + Dativ“ (“zu den effektivsten Methoden”) = count among / be one of.",
            "Richtig: „zählen zu + Dativ“ (= zu einer Gruppe gehören)!"
          ]
        ],
        "correct": "d",
        "shortDe": "zählen ZU + Dativ (= count among / be one of).",
        "shortEn": "zählen ZU + Dative (= be among).",
        "ruleDe": "Typisch in Lesetexten: „Berlin zählt ZU den größten Städten Europas“ (= is among the largest cities)!",
        "ruleEn": "Common in B1 articles: „zählen ZU + Dative“ = is one of / counts among ...!"
      }),
      verbPrepItem({
        "num": 17,
        "id": "vp10-17",
        "term": "einverstanden sein (Marathon)",
        "sentenceDe": "Wir können den Ausflug auf Sonntag verschieben – bist du auch ___ diesem Vorschlag einverstanden?",
        "sentenceEn": "We can move the trip to Sunday — do you also agree with this suggestion?",
        "options": [
          [
            "a",
            "mit",
            "Correct: „einverstanden sein mit + Dativ“ (“mit diesem Vorschlag”) = agree with.",
            "Richtig: „einverstanden sein mit + Dativ“!"
          ],
          [
            "b",
            "zu",
            "„zu“ is wrong with „einverstanden“.",
            "„zu“ passt nicht."
          ],
          [
            "c",
            "für",
            "„für“ is wrong.",
            "„für“ ist falsch."
          ],
          [
            "d",
            "über",
            "„über“ does not pair with „einverstanden“.",
            "„über“ passt nicht."
          ]
        ],
        "correct": "a",
        "shortDe": "einverstanden sein MIT + Dativ (= agree with).",
        "shortEn": "einverstanden sein MIT + Dative.",
        "ruleDe": "Unverzichtbar in telc B1 Sprechen Teil 3 (Etwas gemeinsam planen): „Ich bin MIT dem Termin einverstanden!“",
        "ruleEn": "Must-know B1 Speaking phrase: „Ich bin MIT deinem Vorschlag einverstanden!“"
      }),
      verbPrepItem({
        "num": 18,
        "id": "vp10-18",
        "term": "stolz sein (Marathon)",
        "sentenceDe": "Nach bestandener B1-Prüfung dürft ihr wirklich stolz ___ eure eigenen Fortschritte sein!",
        "sentenceEn": "After passing the B1 exam, you may truly be proud of your own progress!",
        "options": [
          [
            "a",
            "von",
            "Avoid English “proud OF” -> never „von“! Use „stolz auf“!",
            "Englische Falle („proud OF“): Immer „stolz AUF + Akkusativ“!"
          ],
          [
            "b",
            "auf",
            "Correct: „stolz sein auf + Akkusativ“ (“auf eure Fortschritte”) = proud of.",
            "Richtig: „stolz sein auf + Akkusativ“!"
          ],
          [
            "c",
            "über",
            "„über“ is wrong; „stolz“ takes „auf“.",
            "„stolz“ verlangt „auf“, nicht „über“."
          ],
          [
            "d",
            "für",
            "„für“ is wrong.",
            "„für“ ist falsch."
          ]
        ],
        "correct": "b",
        "shortDe": "stolz sein AUF + Akkusativ (= proud of — nie „von“!).",
        "shortEn": "stolz sein AUF + Accusative.",
        "ruleDe": "Starkes Finale: „Ich bin stolz AUF dich / AUF meinen Erfolg!“",
        "ruleEn": "Never „von“ -> ALWAYS „stolz AUF + Accusative“!"
      }),
      verbPrepItem({
        "num": 19,
        "id": "vp10-19",
        "term": "erinnern vs. nachdenken (wo-/da- Marathon)",
        "sentenceDe": "Hast du eigentlich noch daran gedacht, den Schlüssel abzugeben, oder musstest du erst ___ nachdenken?",
        "sentenceEn": "Did you actually still remember to hand in the key, or did you have to think about it first?",
        "options": [
          [
            "a",
            "daran",
            "Careful! „denken“ takes „an“ („daran gedacht“), whereas „NACHdenken“ takes „über“ -> „darüber nachdenken“!",
            "Achte auf das Verb hinten! „denken AN -> daran“, aber „NACHdenken ÜBER -> darüber“!"
          ],
          [
            "b",
            "darauf",
            "„darauf“ goes with „auf“, not „nachdenken über“.",
            "„darauf“ gehört zu „auf“."
          ],
          [
            "c",
            "darüber",
            "Correct: „nachdenken ÜBER“ -> pronoun = „darüber“!",
            "Richtig: „nachdenken über“ -> Rückbezug = „darüber“!"
          ],
          [
            "d",
            "davon",
            "„davon“ belongs to „von“.",
            "„davon“ gehört zu „von“."
          ]
        ],
        "correct": "c",
        "shortDe": "denken an -> daran vs. nachdenken über -> darüber!",
        "shortEn": "denken an -> daran vs. nachdenken über -> darüber!",
        "ruleDe": "Meister-Kontrast: „Ich habe DARAN gedacht“ (remember) vs. „Ich muss DARÜBER nachdenken“ (think it over)!",
        "ruleEn": "Master distinction: „daran denken“ (remember) vs. „darüber nachdenken“ (think it over)!"
      }),
      verbPrepItem({
        "num": 20,
        "id": "vp10-20",
        "term": "sich erinnern / freuen / bestehen — Finale (Marathon)",
        "sentenceDe": "Alles hängt allein ___ ab, dass man die wichtigsten Verben regelmäßig im Alltag benutzt.",
        "sentenceEn": "Everything depends solely on (it) using the most important verbs regularly in everyday life.",
        "options": [
          [
            "a",
            "darauf",
            "Avoid English “depend ON” -> „abhängen VON“ needs „davon“!",
            "Englische Falle („depend ON“) -> „abhängen VON“ braucht „davon“!"
          ],
          [
            "b",
            "daran",
            "„daran“ goes with „an“, not „abhängen von“.",
            "„daran“ passt zu „an“."
          ],
          [
            "c",
            "damit",
            "„damit“ goes with „mit“.",
            "„damit“ passt zu „mit“."
          ],
          [
            "d",
            "davon",
            "Correct: „abhängen VON“ + „dass“-clause requires „davon ab“!",
            "Richtig: „Es hängt davon ab, dass ...“!"
          ]
        ],
        "correct": "d",
        "shortDe": "abhängen von (+ dass-Satz) -> davon ab.",
        "shortEn": "abhängen von (+ clause) -> davon ab.",
        "ruleDe": "Immer wieder in Sprachbausteinen geprüft: „Es hängt DAVON ab, ob / wie / dass ...“!",
        "ruleEn": "Final exam reminder: „abhängen von“ + clause ALWAYS inserts „davon“!"
      }),
    ],
  }
];

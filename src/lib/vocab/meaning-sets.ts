import { meaningItem } from './builders';
import type { VocabTestDefinition } from '@/types/vocab';

export const VOCAB_MEANING_SETS: VocabTestDefinition[] = [
  {
    id: "vocab-meaning-01",
    orderNumber: 1,
    cefrLevel: "B1",
    testType: "meaning_match",
    titleDe: "B1 Bedeutungen 1 · Falsche Freunde & Konnektoren",
    titleEn: "B1 Meaning 1 · False Friends & Connectors",
    themeDe: "Verwechslungsgefahren (aktuell, bekommen, Rezept) & wichtige Adverbien",
    themeEn: "False friends (aktuell, bekommen, Rezept) & core exam connectors",
    descriptionDe: "20 zentrale B1-Wörter, bei denen Lernende wegen falscher englischer Ähnlichkeiten häufig Punkte verlieren.",
    descriptionEn: "20 high-frequency B1 false friends, connectors, and core adverbs frequently tested in reading and writing.",
    recommendedMinutes: 15,
    passThreshold: 12,
    questions: [
      meaningItem({
          "num": 1,
          "id": "vm1-01",
          "term": "aktuell",
          "posDe": "Adjektiv / Adverb",
          "sentenceDe": "Die Zahlen in diesem Bericht sind nicht mehr aktuell – wir brauchen die Daten von heute.",
          "sentenceEn": "The numbers in this report are no longer current — we need today’s data.",
          "options": [
            [
              "a",
              "actual / in fact",
              "False friend: English \"actual\" corresponds to „tatsächlich“ or „eigentlich“.",
              "Falscher Freund: „actual / in fact“ heißt auf Deutsch „tatsächlich“ oder „eigentlich“."
            ],
            [
              "b",
              "current / up-to-date",
              "Correct: „aktuell“ always refers to the present time or being up to date.",
              "Richtig: „aktuell“ bedeutet immer „gegenwärtig / auf dem neuesten Stand“."
            ],
            [
              "c",
              "urgent / immediate",
              "Urgent corresponds to „dringend“ or „eilig“.",
              "„Urgent / immediate“ entspricht im Deutschen „dringend“ oder „sofortig“."
            ],
            [
              "d",
              "accurate / exact",
              "Accurate corresponds to „genau“ or „präzise“.",
              "„Accurate / exact“ heißt auf Deutsch „genau“ oder „präzise“."
            ]
          ],
          "correct": "b",
          "shortDe": "„aktuell“ = current / up-to-date (nicht „actual“!).",
          "shortEn": "“aktuell” = current / up-to-date (never “actual”!).",
          "tipDe": "Falscher Freund! Englisch „actual(ly)“ übersetzt man mit „tatsächlich / eigentlich“; „aktuell“ heißt immer „momentan / derzeitig“.",
          "tipEn": "Classic B1 false friend: “aktuell” means current/present, whereas English “actually” translates as „tatsächlich“ or „eigentlich“.",
          "contrast": [
            [
              "current / up-to-date",
              "aktuell (Zeitbezug)",
              "Der aktuelle Fahrplan gilt ab Montag."
            ],
            [
              "actual / real",
              "tatsächlich / eigentlich",
              "Das ist das eigentliche Problem."
            ]
          ]
      }),
      meaningItem({
          "num": 2,
          "id": "vm1-02",
          "term": "bekommen",
          "posDe": "Verb",
          "sentenceDe": "Haben Sie meine E-Mail mit den Unterlagen schon bekommen?",
          "sentenceEn": "Have you already received my email with the documents?",
          "options": [
            [
              "a",
              "to become / turn into",
              "False friend: English \"to become\" is „werden“ in German.",
              "Falscher Freund: Englisch „to become“ bedeutet auf Deutsch „werden“."
            ],
            [
              "b",
              "to arrive / drop by",
              "To arrive corresponds to „ankommen“.",
              "„To arrive“ entspricht im Deutschen „ankommen“."
            ],
            [
              "c",
              "to receive / get",
              "Correct: „bekommen“ means to receive or be given something.",
              "Richtig: „bekommen“ heißt „erhalten / zugeschickt oder geschenkt kriegen“."
            ],
            [
              "d",
              "to order / book",
              "To order corresponds to „bestellen“.",
              "„To order“ bedeutet auf Deutsch „bestellen“."
            ]
          ],
          "correct": "c",
          "shortDe": "„bekommen“ = to receive / get (nicht „to become“!).",
          "shortEn": "“bekommen” = to receive / get (not “to become”!).",
          "tipDe": "Merksatz: Ich bekomme ein Geschenk (= receive), aber ich werde Arzt (= become a doctor).",
          "tipEn": "Memory pair: „bekommen“ = to receive/get; „werden“ = to become (e.g., Arzt werden = to become a doctor).",
          "contrast": [
            [
              "to receive / get",
              "bekommen",
              "Sie hat heute ein Paket bekommen."
            ],
            [
              "to become",
              "werden",
              "Er möchte bald Teamleiter werden."
            ]
          ]
      }),
      meaningItem({
          "num": 3,
          "id": "vm1-03",
          "term": "eventuell",
          "posDe": "Adverb",
          "sentenceDe": "Wir müssen den Termin eventuell auf nächste Woche verschieben.",
          "sentenceEn": "We may possibly have to postpone the appointment until next week.",
          "options": [
            [
              "a",
              "eventually / in the end",
              "False friend: English \"eventually\" means „schließlich“ or „am Ende“.",
              "Falscher Freund: Englisch „eventually“ bedeutet „schließlich / letztendlich“."
            ],
            [
              "b",
              "definitely / certainly",
              "Definitely corresponds to „auf jeden Fall“ or „sicherlich“.",
              "„Definitely“ entspricht „bestimmt / auf jeden Fall“."
            ],
            [
              "c",
              "usually / mostly",
              "Usually corresponds to „meistens“ or „normalerweise“.",
              "„Usually“ heißt auf Deutsch „meistens“ oder „gewöhnlich“."
            ],
            [
              "d",
              "possibly / perhaps",
              "Correct: „eventuell“ expresses possibility, similar to „vielleicht“.",
              "Richtig: „eventuell“ drückt eine Möglichkeit aus („vielleicht / möglicherweise“)."
            ]
          ],
          "correct": "d",
          "shortDe": "„eventuell“ = possibly / maybe (nicht „eventually“!).",
          "shortEn": "“eventuell” = possibly / perhaps (not “eventually”!).",
          "tipDe": "Vorsicht in E-Mails (SA): „eventuell“ heißt „möglicherweise“, während „schließlich“ „eventually“ bedeutet.",
          "tipEn": "Watch out in emails and reading: “eventuell” always expresses uncertainty (“possibly / if needed”), never “finally/eventually” („schließlich“)."
      }),
      meaningItem({
          "num": 4,
          "id": "vm1-04",
          "term": "fast",
          "posDe": "Adverb",
          "sentenceDe": "Beeil dich, der Zug fährt in zwei Minuten – wir hätten ihn fast verpasst!",
          "sentenceEn": "Hurry up, the train leaves in two minutes — we almost missed it!",
          "options": [
            [
              "a",
              "almost / nearly",
              "Correct: „fast“ is a synonym for „beinahe“ (= almost).",
              "Richtig: „fast“ bedeutet „beinahe“ (= almost)."
            ],
            [
              "b",
              "fast / quickly",
              "False friend: English \"fast\" (speed) is „schnell“ in German.",
              "Falscher Freund: Englisch „fast“ (= schnell) heißt auf Deutsch „schnell“."
            ],
            [
              "c",
              "hardly / barely",
              "Hardly corresponds to „kaum“.",
              "„Hardly“ entspricht im Deutschen „kaum“."
            ],
            [
              "d",
              "immediately / right away",
              "Immediately corresponds to „sofort“.",
              "„Immediately“ bedeutet „sofort / gleich“."
            ]
          ],
          "correct": "a",
          "shortDe": "„fast“ = almost / nearly (schnell = English „fast“).",
          "shortEn": "“fast” = almost / nearly (speed “fast” is „schnell“).",
          "tipDe": "„Fast“ = beinahe („Es ist fast fertig“). Für Geschwindigkeit benutzt man immer „schnell“.",
          "tipEn": "Never use German „fast“ to mean speedy! „fast“ = almost/nearly; speed = „schnell“."
      }),
      meaningItem({
          "num": 5,
          "id": "vm1-05",
          "term": "erst",
          "posDe": "Adverb",
          "sentenceDe": "Das Büro öffnet heute erst um 10 Uhr, nicht schon um 8 Uhr.",
          "sentenceEn": "The office does not open until 10 a.m. today, not as early as 8 a.m.",
          "options": [
            [
              "a",
              "firstly / at first",
              "Firstly / at first is usually „zuerst“ or „anfangs“.",
              "„Firstly / at first“ heißt meist „zuerst“ oder „anfangs“."
            ],
            [
              "b",
              "only / not until",
              "Correct: „erst“ highlights that something is later or less than expected so far.",
              "Richtig: „erst“ betont bei Zeiten/Mengen „noch nicht früher / erst ab jetzt“."
            ],
            [
              "c",
              "already / by now",
              "Already is „schon“ (the exact opposite of „erst“ here).",
              "„Already“ heißt „schon“ (genau das Gegenteil in Zeitangaben)."
            ],
            [
              "d",
              "once more / again",
              "Once more corresponds to „noch einmal“.",
              "„Once more“ bedeutet „noch einmal“."
            ]
          ],
          "correct": "b",
          "shortDe": "„erst“ = not until / only (Gegenteil von „schon“).",
          "shortEn": "“erst” = only / not until (contrast with „schon“).",
          "tipDe": "Im B1-Hörverstehen entscheidend: „erst um 10“ = not until 10; „schon um 8“ = as early as 8.",
          "tipEn": "Huge B1 Listening trap: „erst um 10“ = not until 10 (later than expected), whereas „nur“ applies to amounts without a timeline."
      }),
      meaningItem({
          "num": 6,
          "id": "vm1-06",
          "term": "das Rezept (-e)",
          "posDe": "Nomen",
          "sentenceDe": "Für diese starken Antibiotika brauchen Sie unbedingt ein Rezept von Ihrem Hausarzt.",
          "sentenceEn": "For these strong antibiotics, you definitely need a prescription from your family doctor.",
          "options": [
            [
              "a",
              "receipt / sales slip",
              "Huge false friend! Shopping receipt is „der Kassenbon / die Quittung“, NEVER „Rezept“!",
              "Riesiger falscher Freund! Der Einkaufszettel/Kassenbeleg heißt „Quittung / Kassenbon“, nie „Rezept“!"
            ],
            [
              "b",
              "recipe / prescription",
              "Correct: „Rezept“ means BOTH a cooking recipe („Kochrezept“) and a medical prescription („Arztrezept“)!",
              "Richtig: In der Küche = „Kochrezept“, in der Apotheke/beim Arzt = „Arztrezept“ (prescription)!"
            ],
            [
              "c",
              "front desk / reception",
              "Reception desk is „die Rezeption“.",
              "Empfang im Hotel heißt „die Rezeption“."
            ],
            [
              "d",
              "leaflet / drug guide",
              "Package insert is „der Beipackzettel“.",
              "Der Zettel in der Medikamentenpackung heißt „Beipackzettel“."
            ]
          ],
          "correct": "b",
          "shortDe": "„das Rezept“ = medical prescription (Arzt) OR cooking recipe (Küche) — NIE receipt!",
          "shortEn": "“das Rezept” = prescription OR recipe (never receipt = „Quittung/Kassenbon“!).",
          "tipDe": "Doppelter Lernpunkt: „Rezept“ ≠ Receipt (= Quittung / Bon)! Stattdessen deckt „Rezept“ gleichzeitig Kochrezept UND ärztliches Rezept ab („rezeptpflichtig“ = prescription-only).",
          "tipEn": "Two things at once: (1) NEVER confuse „Rezept“ with “receipt” („Kassenbon/Quittung“); (2) „Rezept“ means BOTH cooking recipe and doctor’s prescription!",
          "contrast": [
            [
              "prescription (medical)",
              "Arztrezept",
              "Die Apotheke gibt dieses Medikament nur auf Rezept."
            ],
            [
              "recipe (cooking)",
              "Kochrezept",
              "Kannst du mir das Rezept für den Apfelkuchen geben?"
            ],
            [
              "receipt (store proof of payment)",
              "Kassenbon / Quittung",
              "Haben Sie für den Umtausch noch den Kassenbon?"
            ]
          ]
      }),
      meaningItem({
          "num": 7,
          "id": "vm1-07",
          "term": "die Fabrik (-en)",
          "posDe": "Nomen",
          "sentenceDe": "Am Rand unserer Stadt steht eine moderne Fabrik, in der Autoteile hergestellt werden.",
          "sentenceEn": "At the edge of our town stands a modern factory in which car parts are manufactured.",
          "options": [
            [
              "a",
              "cloth / textile fabric",
              "False friend! Cloth/textile fabric is „der Stoff“ in German!",
              "Falscher Freund! Textilstoff heißt auf Deutsch „der Stoff“!"
            ],
            [
              "b",
              "store / retail shop",
              "Department store is „das Kaufhaus“.",
              "Kaufhaus heißt „department store“."
            ],
            [
              "c",
              "factory / assembly plant",
              "Correct: Industrial plant where goods are manufactured (= „Werk“ / factory).",
              "Richtig: Industriebetrieb zur Produktion von Waren (= factory)."
            ],
            [
              "d",
              "brand / product label",
              "Brand is „die Marke“.",
              "Marke heißt „brand“."
            ]
          ],
          "correct": "c",
          "shortDe": "„die Fabrik“ = factory (textile fabric = der Stoff!).",
          "shortEn": "“die Fabrik” = factory (never English “fabric” = „der Stoff“).",
          "tipDe": "Falscher Freund: „Fabrik“ = factory (wie „Fabrikarbeit“); Kleidungsstoff = „der Stoff“ (auch für Thema/Lernstoff)!",
          "tipEn": "Don’t get caught by „Fabrik“ vs. English “fabric”! Factory = „Fabrik“; textile fabric = „Stoff“."
      }),
      meaningItem({
          "num": 8,
          "id": "vm1-08",
          "term": "eigentlich",
          "posDe": "Adverb / Partikel",
          "sentenceDe": "Eigentlich wollte ich heute früh schlafen gehen, aber das Buch war einfach zu spannend.",
          "sentenceEn": "Actually / originally I wanted to go to bed early today, but the book was simply too exciting.",
          "options": [
            [
              "a",
              "personal / private",
              "One’s own is „eigen“; „eigentlich“ introduces an original plan or polite casual question (= actually).",
              "„eigen“ heißt „own“, aber „eigentlich“ bedeutet „im Grunde / ursprünglich / actually“."
            ],
            [
              "b",
              "actually / originally",
              "Correct: Used in two big ways: \"actually/intended to... (but)\" OR softening questions („Wo wohnst du eigentlich?“).",
              "Richtig: „Eigentlich..., aber...“ (ursprüngliche Absicht) oder in neugierigen Fragen (= by the way / actually)."
            ],
            [
              "c",
              "uniformly / equally",
              "Uniform is „einheitlich“.",
              "Einheitlich heißt „uniform“."
            ],
            [
              "d",
              "strictly / formally",
              "Forbidden is „verboten“.",
              "Verboten heißt „forbidden“."
            ]
          ],
          "correct": "b",
          "shortDe": "„eigentlich“ = actually / originally (oft vor „aber“ oder in Fragen).",
          "shortEn": "“eigentlich” = actually / originally.",
          "tipDe": "Wichtigste Verwendungsmuster: (1) „Eigentlich..., aber...“ (intended plan vs reality) und (2) in Fragen („Was machst du eigentlich beruflich?“ = So, what do you actually do?).",
          "tipEn": "Never translate English “actually” as „aktuell“ — use „eigentlich“ (softening/plan vs reality) or „tatsächlich“ (factual fact)!"
      }),
      meaningItem({
          "num": 9,
          "id": "vm1-09",
          "term": "bereits",
          "posDe": "Adverb",
          "sentenceDe": "Als wir um 18:10 Uhr ins Kino kamen, hatte der Hauptfilm bereits angefangen.",
          "sentenceEn": "When we arrived at the cinema at 6:10 p.m., the main movie had already started.",
          "options": [
            [
              "a",
              "ready / prepared",
              "False look-alike! Ready/prepared is „bereit“ (NO final -s!). „bereits“ means \"already\"!",
              "Riesige Falle! „bereit“ (ohne s) = ready; „bereits“ (mit s) = schon / already!"
            ],
            [
              "b",
              "already / by now",
              "Correct: „bereits“ is a slightly more formal synonym for „schon“ (= already).",
              "Richtig: Gehobeneres Synonym für „schon“ (= already)."
            ],
            [
              "c",
              "wide / extensive",
              "Wide/broad is „breit“ (no e before r!).",
              "Breit heißt „wide“ (ohne „e“ nach „b“)."
            ],
            [
              "d",
              "scarcely / never",
              "Almost never is „fast nie“.",
              "Fast nie ist das Gegenteil."
            ]
          ],
          "correct": "b",
          "shortDe": "„bereits“ = already (vs. „bereit“ = ready!).",
          "shortEn": "“bereits” = already (watch out: „bereit“ without -s = ready!).",
          "tipDe": "Ein einziger Buchstabe ändert die ganze Bedeutung: „Sind Sie bereit?“ (Are you ready?) vs. „Sie ist bereits hier“ (She is already here)!",
          "tipEn": "One -s changes everything: „bereit“ = ready; „bereits“ = already (synonym for „schon“); „breit“ = wide!",
          "contrast": [
            [
              "already",
              "bereits",
              "Der Kurs hat bereits letzte Woche begonnen."
            ],
            [
              "ready",
              "bereit",
              "Bist du bereit für das Gespräch?"
            ]
          ]
      }),
      meaningItem({
          "num": 10,
          "id": "vm1-10",
          "term": "tatsächlich",
          "posDe": "Adverb / Adjektiv",
          "sentenceDe": "Niemand hat geglaubt, dass er den Marathon schafft, aber er ist tatsächlich angekommen.",
          "sentenceEn": "Nobody believed he would finish the marathon, yet he actually / indeed arrived.",
          "options": [
            [
              "a",
              "current / right now",
              "Currently is „aktuell / momentan“.",
              "„Derzeitig / jetzt“ heißt „aktuell“, nicht „tatsächlich“."
            ],
            [
              "b",
              "everyday / routine",
              "Daily/everyday is „alltäglich / täglich“.",
              "Daily heißt „täglich“."
            ],
            [
              "c",
              "actually / indeed",
              "Correct: From „die Tatsache“ (= fact) — confirms that something surprising is really true.",
              "Richtig: Von „die Tatsache“ (= fact) – bestätigt etwas Erstaunliches als wahr/wirklich."
            ],
            [
              "d",
              "possible / maybe",
              "Possibly is „eventuell / vielleicht“.",
              "Möglicherweise heißt „eventuell / vielleicht“."
            ]
          ],
          "correct": "c",
          "shortDe": "„tatsächlich“ = actually / in fact / really (von „Tatsache“).",
          "shortEn": "“tatsächlich” = actually / indeed / really.",
          "tipDe": "Wenn Sie auf Englisch „actually“ (in fact!) meinen, nutzen Sie im Deutschen „tatsächlich“ oder „eigentlich“ – nie „aktuell“!",
          "tipEn": "The true German equivalents of English “actually” are „tatsächlich“ (factual surprise) and „eigentlich“ (softening contrast)."
      }),
      meaningItem({
          "num": 11,
          "id": "vm1-11",
          "term": "allerdings",
          "posDe": "Adverb / Konnektor",
          "sentenceDe": "Die Wohnung liegt sehr zentral, allerdings ist sie auch ziemlich laut.",
          "sentenceEn": "The apartment is very central; however, it is also quite noisy.",
          "options": [
            [
              "a",
              "however / admittedly",
              "Correct: „allerdings“ introduces a caveat or contrasting limitation.",
              "Richtig: „allerdings“ leitet eine Einschränkung oder ein „Aber“ ein."
            ],
            [
              "b",
              "all day / always",
              "All day long is „den ganzen Tag“.",
              "„All day long“ heißt „den ganzen Tag“."
            ],
            [
              "c",
              "moreover / besides",
              "Moreover corresponds to „außerdem“ or „zudem“.",
              "„Moreover“ entspricht „außerdem“."
            ],
            [
              "d",
              "mostly / especially",
              "Above all is „vor allem“.",
              "„Above all“ bedeutet „vor allem“."
            ]
          ],
          "correct": "a",
          "shortDe": "„allerdings“ = however / though (drückt Einschränkung aus).",
          "shortEn": "“allerdings” = however / admittedly (introduces a caveat).",
          "tipDe": "In Sprachbausteine Teil 1 oft als Alternative zu „aber / jedoch“ gefragt (= positiv, aber Einschränkung folgt).",
          "tipEn": "Very common in B1 Sprachbausteine Part 1 to soften praise before naming a drawback (“though / however”)."
      }),
      meaningItem({
          "num": 12,
          "id": "vm1-12",
          "term": "übrigens",
          "posDe": "Adverb",
          "sentenceDe": "Wir sehen uns also morgen um 18 Uhr – übrigens, bringst du bitte das Buch mit?",
          "sentenceEn": "So we’ll see each other tomorrow at 6 p.m. — by the way, will you please bring the book?",
          "options": [
            [
              "a",
              "remaining / left behind",
              "„übrig“ (adjective) means remaining/leftover; „übrigens“ shifts the topic in conversation!",
              "„übrig“ heißt „restlich“, aber das Adverb „übrigens“ leitet eine Nebenbemerkung ein."
            ],
            [
              "b",
              "especially / particularly",
              "Especially is „besonders / vor allem“.",
              "Besonders heißt „especially“."
            ],
            [
              "c",
              "sadly / unfortunately",
              "Unfortunately is „leider“.",
              "Leider heißt „unfortunately“."
            ],
            [
              "d",
              "by the way / incidentally",
              "Correct: „übrigens“ adds a helpful side point or transition in emails and chats.",
              "Richtig: „übrigens“ heißt „nebenbei gesagt / à propos“ (= by the way)."
            ]
          ],
          "correct": "d",
          "shortDe": "„übrigens“ = by the way (super nützlich in Briefen/Sprechen).",
          "shortEn": "“übrigens” = by the way / incidentally.",
          "tipDe": "Ideal für E-Mails und Gespräche, um natürlich auf einen neuen Punkt überzuleiten: „Übrigens wollte ich dich noch fragen...“",
          "tipEn": "Smooth conversation bridge: „Übrigens...“ = “By the way...” (don’t confuse with „übrig“ = leftover)."
      }),
      meaningItem({
          "num": 13,
          "id": "vm1-13",
          "term": "kaum",
          "posDe": "Adverb",
          "sentenceDe": "Seit ich Vollzeit arbeite, habe ich unter der Woche kaum noch Zeit für Sport.",
          "sentenceEn": "Since I started working full-time, I have hardly any time left for sports during the week.",
          "options": [
            [
              "a",
              "hardly / barely",
              "Correct: „kaum“ expresses near-zero quantity or frequency (= fast nicht / fast kein).",
              "Richtig: „kaum“ bedeutet „fast nicht / nur sehr wenig“."
            ],
            [
              "b",
              "mostly / usually",
              "Almost always is „fast immer“ (nearly the opposite!).",
              "Fast immer wäre das Gegenteil von „kaum“!"
            ],
            [
              "c",
              "quietly / calmly",
              "Quietly is „leise / ruhig“.",
              "Quietly heißt „leise / ruhig“."
            ],
            [
              "d",
              "soon / right away",
              "Soon is „bald“.",
              "Soon heißt „bald“."
            ]
          ],
          "correct": "a",
          "shortDe": "„kaum“ = hardly / barely (fast gar nicht).",
          "shortEn": "“kaum” = hardly / barely.",
          "tipDe": "Leseverstehen-Falle: „kaum“ zählt praktisch als Verneinung (= fast nie/keine), ganz anders als „fast“ (almost)!",
          "tipEn": "Crucial in Reading true/false questions: „Ich verstehe ihn kaum“ = I barely understand him (nearly NO)!"
      }),
      meaningItem({
          "num": 14,
          "id": "vm1-14",
          "term": "überhaupt",
          "posDe": "Adverb",
          "sentenceDe": "Tut mir leid, aber an diesem alten Vertrag verstehe ich überhaupt nichts.",
          "sentenceEn": "I’m sorry, but I don’t understand anything at all in this old contract.",
          "options": [
            [
              "a",
              "overhead / above",
              "Literal word-parts („über + Haupt“) deceive — it is an adverb meaning \"at all / in general\".",
              "Wörtlich „über dem Kopf“ stimmt nicht – als Adverb verstärkt es Fragen oder Verneinungen (= überhaupt nicht / at all)!"
            ],
            [
              "b",
              "at all / in general",
              "Correct: With negatives („überhaupt nicht/kein/nichts“ = not at all), in questions („Hast du überhaupt Zeit?“ = even / at all).",
              "Richtig: Mit Verneinung „gar nicht / not at all“, in Fragen „wirklich / überhaupt“."
            ],
            [
              "c",
              "mostly / mainly",
              "Mostly/mainly is „hauptsächlich“ (notice „Haupt“ there means \"main\"!).",
              "Verwechslung: „hauptsächlich“ heißt „mainly“!"
            ],
            [
              "d",
              "suddenly / at once",
              "Suddenly is „plötzlich“.",
              "Plötzlich heißt „suddenly“."
            ]
          ],
          "correct": "b",
          "shortDe": "„überhaupt (nicht)“ = (not) at all / even.",
          "shortEn": "“überhaupt” = at all / in the first place.",
          "tipDe": "Unterscheide „überhaupt nicht“ (not at all) vs. „hauptsächlich“ (mainly/chiefly)!",
          "tipEn": "Contrast „überhaupt“ (at all: „überhaupt kein Problem“ = no problem at all) with „hauptsächlich“ (mainly)."
      }),
      meaningItem({
          "num": 15,
          "id": "vm1-15",
          "term": "inzwischen",
          "posDe": "Adverb",
          "sentenceDe": "Vor fünf Jahren war das Viertel noch sehr ruhig; inzwischen gibt es hier viele Cafés und Geschäfte.",
          "sentenceEn": "Five years ago the neighborhood was still very quiet; in the meantime / by now there are many cafés and shops here.",
          "options": [
            [
              "a",
              "between / in the middle",
              "Spatial \"between\" is the preposition „zwischen“; „inzwischen“ is always temporal (= meanwhile / by now).",
              "Räumlich sagt man „zwischen“, aber „inzwischen“ ist zeitlich (= mittlerweile / in the meantime)!"
            ],
            [
              "b",
              "afterward / later on",
              "Later/afterwards is „danach / später“.",
              "Später heißt „later / afterwards“."
            ],
            [
              "c",
              "meanwhile / by now",
              "Correct: Shows how a situation has changed between the past and now (synonym: „mittlerweile“).",
              "Richtig: Synonym zu „mittlerweile“ (= in der Zwischenzeit / inzwischen)."
            ],
            [
              "d",
              "shortly / just before",
              "Shortly before is „kurz davor“.",
              "Kurz davor heißt „shortly before“."
            ]
          ],
          "correct": "c",
          "shortDe": "„inzwischen“ = meanwhile / by now (Synonym: mittlerweile).",
          "shortEn": "“inzwischen” = in the meantime / by now.",
          "tipDe": "Oft in Lesetexten, die „früher vs. heute“ vergleichen („Früher... inzwischen...“).",
          "tipEn": "Frequently marks a contrast between past and present in Reading passages (synonym: „mittlerweile“)."
      }),
      meaningItem({
          "num": 16,
          "id": "vm1-16",
          "term": "wenigstens",
          "posDe": "Adverb",
          "sentenceDe": "Der Flug hatte zwar zwei Stunden Verspätung, aber wenigstens ist unser Gepäck komplett angekommen.",
          "sentenceEn": "The flight was delayed by two hours, it’s true, but at least all our luggage arrived safely.",
          "options": [
            [
              "a",
              "at most / at the maximum",
              "Maximum is „höchstens“ (opposite direction!).",
              "Maximal heißt „höchstens“, genau entgegengesetzt!"
            ],
            [
              "b",
              "at least / if nothing else",
              "Correct: Expresses relief that something positive still remained despite a drawback (cf. „zumindest“).",
              "Richtig: Drückt Erleichterung / einen kleinen Trost aus (= wenigstens / immerhin / at least)."
            ],
            [
              "c",
              "too little / not enough",
              "Too little is „zu wenig“.",
              "Zu wenig heißt „too little“."
            ],
            [
              "d",
              "the fewest / almost none",
              "The fewest is „die wenigsten“.",
              "„die wenigsten Menschen“ = fewest people; „wenigstens“ = at least (immerhin)!"
            ]
          ],
          "correct": "b",
          "shortDe": "„wenigstens“ = at least (Trost/Erleichterung, oft nach „aber“).",
          "shortEn": "“wenigstens” = at least (reassuring silver lining).",
          "tipDe": "„wenigstens“ / „zumindest“ (at least) vs. „höchstens“ (at most) vs. „die wenigsten“ (the fewest)!",
          "tipEn": "Compare three B1 quantity adverbs: „wenigstens / mindestens“ (at least), „höchstens“ (at most), „die wenigsten“ (the fewest people)."
      }),
      meaningItem({
          "num": 17,
          "id": "vm1-17",
          "term": "trotzdem",
          "posDe": "Adverb / Konnektor",
          "sentenceDe": "Das Wetter war den ganzen Tag regnerisch; trotzdem haben wir einen langen Spaziergang gemacht.",
          "sentenceEn": "The weather was rainy all day; nevertheless / even so, we went for a long walk.",
          "options": [
            [
              "a",
              "therefore / as a result",
              "Therefore is „deshalb / deswegen“ (cause -> expected effect, NOT unexpected contrast!).",
              "„deshalb“ nennt die logische Folge; „trotzdem“ drückt den Gegengrund / Widerspruch aus!"
            ],
            [
              "b",
              "although / even though",
              "„obwohl“ sends the conjugated verb to the END; „trotzdem“ sits at Position 1 or 3 and keeps V2 word order!",
              "„obwohl“ ist ein Nebensatz-Verb-Ende-Wort; „trotzdem“ bedeutet trotzdem/nevertheless mit normaler Verbzweitstellung!"
            ],
            [
              "c",
              "besides / in addition",
              "In addition is „außerdem“.",
              "Außerdem heißt „besides / in addition“."
            ],
            [
              "d",
              "nevertheless / even so",
              "Correct: Opposite of „deshalb“ — something happens against expectations („Es regnet -> trotzdem gehen wir raus“).",
              "Richtig: Gegenteil von „deshalb“ — etwas passiert entgegen der Erwartung (= trotzdem / dennoch)."
            ]
          ],
          "correct": "d",
          "shortDe": "„trotzdem“ = nevertheless / even so (Position 1 + Verb!).",
          "shortEn": "“trotzdem” = nevertheless / despite that.",
          "tipDe": "B1-Konnektor-Test-Liebling: „Es regnet“ + (1) „trotzdem“ (überraschend rausgehen) vs. (2) „deshalb“ (logisch drinnen bleiben)!",
          "tipEn": "In Sprachbausteine Part 1, check the logic: expected result = „deshalb“; surprising contrast = „trotzdem“ (always followed by conjugated Verb in main clause)!"
      }),
      meaningItem({
          "num": 18,
          "id": "vm1-18",
          "term": "deshalb",
          "posDe": "Adverb / Konnektor",
          "sentenceDe": "Die Lieferkosten waren sehr hoch, deshalb haben wir die Möbel direkt im Laden abgeholt.",
          "sentenceEn": "The delivery costs were very high; therefore / that’s why we picked up the furniture directly at the store.",
          "options": [
            [
              "a",
              "therefore / so",
              "Correct: „deshalb“ (= deswegen / darum) introduces a logical consequence.",
              "Richtig: „deshalb“ (Synonym: deswegen / darum) leitet die logische Folge ein (= therefore)."
            ],
            [
              "b",
              "because / since",
              "„weil“ introduces the REASON (verb at end); „deshalb“ introduces the CONSEQUENCE (verb immediately after)!",
              "Achtung Richtung! „weil“ nennt den Grund; „deshalb“ nennt die Konsequenz/Folge!"
            ],
            [
              "c",
              "however / yet",
              "Despite that is „trotzdem“.",
              "Trotzdem ist genau die Gegenrichtung!"
            ],
            [
              "d",
              "halfway / partly",
              "„halb“ (half) inside „deshalb“ is NOT the word „halfway“ („teilweise“) — „des-halb“ means \"for that reason\".",
              "„halb“ hat hier nichts mit „50 % / teilweise“ zu tun – „deshalb“ = darum/therefore!"
            ]
          ],
          "correct": "a",
          "shortDe": "„deshalb“ = therefore / that’s why (nennt die Folge + Verb Position 2).",
          "shortEn": "“deshalb” = therefore / for that reason.",
          "tipDe": "Richtung merken: Grund + deshalb + Folge („Es regnet, deshalb bleibe ich zu Hause“) ↔ Folge + weil + Grund („Ich bleibe zu Hause, weil es regnet“)!",
          "tipEn": "Flip-rule: Cause -> „deshalb“ + Verb + Result; vs. Result -> „weil“ + Cause + Verb-at-end."
      }),
      meaningItem({
          "num": 19,
          "id": "vm1-19",
          "term": "sogar",
          "posDe": "Gradpartikel / Adverb",
          "sentenceDe": "Das neue Einkaufszentrum hat montags bis samstags geöffnet, und manche Bäckereien machen sogar am Sonntag auf.",
          "sentenceEn": "The new shopping center is open Monday to Saturday, and some bakeries even open on Sunday.",
          "options": [
            [
              "a",
              "never / not at all",
              "„gar nicht“ = not at all (opposite! Don’t mix up „sogar“ vs „gar nicht“!).",
              "Riesige Falle wegen „gar“! „gar nicht“ = not at all; „sogar“ = sogar / even (mehr als erwartet)!"
            ],
            [
              "b",
              "even / surprisingly",
              "Correct: „sogar“ emphasizes something surprising that goes further than expected.",
              "Richtig: „sogar“ steigert eine Aussage (= sogar noch / überraschenderweise auch)."
            ],
            [
              "c",
              "usually / mostly",
              "Mostly is „meistens“.",
              "Meistens heißt „usually“."
            ],
            [
              "d",
              "hardly / rarely",
              "Hardly/rarely is „kaum / selten“.",
              "Kaum oder selten ist das Gegenteil."
            ]
          ],
          "correct": "b",
          "shortDe": "„sogar“ = even (Steigerung über das Erwartete hinaus).",
          "shortEn": "“sogar” = even (emphatic surprise).",
          "tipDe": "Aufgepasst wegen ähnlichem Klang: „sogar“ (even — extra überraschend positiv/negativ) vs. „gar nicht“ (not at all) vs. „sofort“ (immediately)!",
          "tipEn": "Don’t confuse „sogar“ (even: „Sie spricht sogar vier Sprachen“) with „gar nicht“ (not at all) or „sofort“ (immediately)."
      }),
      meaningItem({
          "num": 20,
          "id": "vm1-20",
          "term": "vermutlich",
          "posDe": "Adverb",
          "sentenceDe": "Die Straßenbahn steht schon seit zehn Minuten – vermutlich gibt es vorn auf der Strecke einen Unfall.",
          "sentenceEn": "The tram has been stopped for ten minutes already — presumably there is an accident up ahead on the line.",
          "options": [
            [
              "a",
              "definitely / certainly",
              "„sicher / garantiert“ expresses 100% certainty, whereas „vermutlich“ is an educated guess.",
              "„sicherlich / garantiert“ ist gewiss; „vermutlich“ drückt nur eine Annahme aus."
            ],
            [
              "b",
              "presumably / probably",
              "Correct: From „vermuten“ (= to suppose/suspect) — expresses a strong likelihood.",
              "Richtig: Von „vermuten“ -> „wahrscheinlich / vermutlich“."
            ],
            [
              "c",
              "unexpectedly / suddenly",
              "Suddenly is „plötzlich / unerwartet“.",
              "Plötzlich ist „unerwartet“."
            ],
            [
              "d",
              "hopefully / ideally",
              "Hopefully is „hoffentlich“.",
              "Hoffentlich heißt „hopefully“."
            ]
          ],
          "correct": "b",
          "shortDe": "„vermutlich“ = presumably / probably (von „vermuten“).",
          "shortEn": "“vermutlich” = presumably / probably.",
          "tipDe": "Synonymgruppe für Wahrscheinlichkeit: wahrscheinlich ≈ vermutlich ≈ wohl (oft bei Aussagen im Konjunktiv oder Richtig/Falsch-Fragen!).",
          "tipEn": "Often tested in Reading/Listening: „vermutlich“ means the speaker guesses/suspects it, NOT that it is proven true!"
      }),
    ],
  },
  {
    id: "vocab-meaning-02",
    orderNumber: 2,
    cefrLevel: "B1",
    testType: "meaning_match",
    titleDe: "B1 Bedeutungen 2 · Reisen, Termine & Wohnen",
    titleEn: "B1 Meaning 2 · Travel, Appointments & Housing",
    themeDe: "Bahnhof, Unterkunft, Miete, Verträge & Erledigungen im Alltag",
    themeEn: "Transport, appointments, renting contracts & everyday errands",
    descriptionDe: "20 häufige Nomen und Verben aus telc-B1-Lesetexten rund um Reisen, Termine, Wohnung und Verträge.",
    descriptionEn: "20 essential nouns and verbs from B1 reading and writing tasks covering travel, contracts, and housing.",
    recommendedMinutes: 15,
    passThreshold: 12,
    questions: [
      meaningItem({
          "num": 1,
          "id": "vm2-01",
          "term": "ausfallen",
          "posDe": "Verb",
          "sentenceDe": "Wegen des starken Sturms sind heute Morgen leider mehrere S-Bahnen ausgefallen.",
          "sentenceEn": "Due to the heavy storm, several suburban trains were unfortunately cancelled this morning.",
          "options": [
            [
              "a",
              "to fall out / drop",
              "Here „ausfallen“ is figurative for a scheduled train/lesson not taking place.",
              "Im Kontext Fahrplan/Schule heißt „ausfallen“ nicht wörtlich „herausfallen“."
            ],
            [
              "b",
              "to be cancelled / fail",
              "Correct: Trains, meetings, classes, and electricity „fallen aus“ when cancelled or failing.",
              "Richtig: Bei Zügen, Kursen oder Strom bedeutet „ausfallen“ „nicht stattfinden / gestrichen sein“."
            ],
            [
              "c",
              "to stand out / shine",
              "To stand out is „auffallen“ (one letter difference: „auf“ vs „aus“!).",
              "Achtung Verwechslung: „auffallen“ bedeutet „stand out“, nicht „ausfallen“."
            ],
            [
              "d",
              "to be delayed / stall",
              "Delayed is „sich verspäten“ or „Verspätung haben“; „ausfallen“ means completely cancelled.",
              "Verspätung hat nur Zeitverzug; „ausfallen“ heißt komplett gestrichen."
            ]
          ],
          "correct": "b",
          "shortDe": "„ausfallen“ = to be cancelled / fail (Zug, Unterricht, Strom).",
          "shortEn": "“ausfallen” = to be cancelled / fail (trains, class, power).",
          "tipDe": "Nicht verwechseln mit „auffallen“ (= to stand out/be noticeable) und „einfallen“ (= come to mind)!",
          "tipEn": "High-yield prefix trap: „ausfallen“ (be cancelled), „auffallen“ (stand out), „einfallen“ (come to mind)."
      }),
      meaningItem({
          "num": 2,
          "id": "vm2-02",
          "term": "stattfinden",
          "posDe": "Verb",
          "sentenceDe": "Die nächste Besprechung findet am Donnerstag im großen Konferenzraum statt.",
          "sentenceEn": "The next meeting takes place on Thursday in the large conference room.",
          "options": [
            [
              "a",
              "to take place / happen",
              "Correct: „stattfinden“ is used for planned events, exams, meetings, and festivals.",
              "Richtig: „stattfinden“ benutzt man für geplante Termine, Konzerte oder Prüfungen."
            ],
            [
              "b",
              "to locate / spot on map",
              "Finding a city is „eine Stadt finden“; „statt“ is not „Stadt“.",
              "„stattfinden“ hat nichts mit „Stadt“ (city) zu tun."
            ],
            [
              "c",
              "to stand still / stop",
              "Standing still is „stehen bleiben“.",
              "Stehen bleiben ist „stehen bleiben / anhalten“."
            ],
            [
              "d",
              "to look for / reserve",
              "Looking for a seat is „einen Platz suchen“.",
              "Einen Platz suchen ist „einen Platz suchen“."
            ]
          ],
          "correct": "a",
          "shortDe": "„stattfinden“ = to take place (Veranstaltungen, Prüfungen).",
          "shortEn": "“stattfinden” = to take place (events, meetings, exams).",
          "tipDe": "Trennbares Verb! Vergleichen Sie: „stattfinden“ (take place) ↔ „ausfallen“ (be cancelled).",
          "tipEn": "Separable verb („findet ... statt“). Direct opposite in telc schedules: „findet statt“ vs. „fällt aus“."
      }),
      meaningItem({
          "num": 3,
          "id": "vm2-03",
          "term": "umsteigen",
          "posDe": "Verb",
          "sentenceDe": "Für diese Fahrt nach München müssen Sie in Frankfurt einmal umsteigen.",
          "sentenceEn": "For this trip to Munich, you have to transfer / change trains once in Frankfurt.",
          "options": [
            [
              "a",
              "to get off / exit",
              "Getting off is „aussteigen“ (you leave transport without boarding another).",
              "Nur herausgehen heißt „aussteigen“; beim „Umsteigen“ steigt man danach in ein anderes Fahrzeug."
            ],
            [
              "b",
              "to get on / board",
              "Boarding initially is „einsteigen“.",
              "Das erste Hineingehen heißt „einsteigen“."
            ],
            [
              "c",
              "to transfer / change",
              "Correct: „umsteigen“ = get out of one train/bus/plane and into another.",
              "Richtig: „umsteigen“ = ein Verkehrsmittel verlassen und in ein anderes steigen."
            ],
            [
              "d",
              "to overtake / pass",
              "Overtaking is „überholen“.",
              "Vorbeifahren ist „überholen“."
            ]
          ],
          "correct": "c",
          "shortDe": "„umsteigen“ = to change / transfer (train, bus, plane).",
          "shortEn": "“umsteigen” = to transfer / change transport.",
          "tipDe": "Die drei Verkehrsverben: „einsteigen“ (get on), „umsteigen“ (transfer), „aussteigen“ (get off).",
          "tipEn": "Core B1 travel trio: „einsteigen“ (board), „umsteigen“ (transfer), „aussteigen“ (get off)."
      }),
      meaningItem({
          "num": 4,
          "id": "vm2-04",
          "term": "rechtzeitig",
          "posDe": "Adverb / Adjektiv",
          "sentenceDe": "Wir sollten dreißig Minuten früher losfahren, damit wir rechtzeitig am Flughafen sind.",
          "sentenceEn": "We should leave thirty minutes earlier so that we arrive at the airport in good time.",
          "options": [
            [
              "a",
              "on the right / rightward",
              "Right side is „rechts“, not „rechtzeitig“.",
              "„Auf der rechten Seite“ wäre „rechts“, hat nichts mit Zeit zu tun."
            ],
            [
              "b",
              "in good time / early enough",
              "Correct: „rechtzeitig“ means arriving early enough so nothing is missed.",
              "Richtig: „rechtzeitig“ bedeutet „früh genug / bevor es zu spät ist“."
            ],
            [
              "c",
              "at once / simultaneously",
              "Simultaneously is „gleichzeitig“ (another classic „-zeitig“ confusion!).",
              "„Zur gleichen Zeit“ heißt „gleichzeitig“, nicht „rechtzeitig“."
            ],
            [
              "d",
              "briefly / temporarily",
              "Temporarily corresponds to „vorübergehend / zeitweise“.",
              "„Vorübergehend“ heißt „zeitweise / vorübergehend“."
            ]
          ],
          "correct": "b",
          "shortDe": "„rechtzeitig“ = in time / early enough (vs. gleichzeitig = simultaneously).",
          "shortEn": "“rechtzeitig” = in time / before it’s too late.",
          "tipDe": "Unterscheide „rechtzeitig“ (early enough before deadline) und „gleichzeitig“ (at the exact same time).",
          "tipEn": "Compare „rechtzeitig“ (in time before it’s too late), „pünktlich“ (right on time), and „gleichzeitig“ (simultaneously)."
      }),
      meaningItem({
          "num": 5,
          "id": "vm2-05",
          "term": "verpassen",
          "posDe": "Verb",
          "sentenceDe": "Weil der Wecker nicht geklingelt hat, habe ich heute meinen ersten Zug verpasst.",
          "sentenceEn": "Because the alarm didn’t ring, I missed my first train today.",
          "options": [
            [
              "a",
              "to fit nicely / suit",
              "Fitting is „passen“ (with „ver-“ it turns into missing something time-bound).",
              "Ohne „ver-“ bedeutet „passen“ „gut sitzen / stimmen“."
            ],
            [
              "b",
              "to forgive / show mercy",
              "Forgiving is „verzeihen“ or „vergeben“.",
              "Vergeben heißt „verzeihen“."
            ],
            [
              "c",
              "to adapt / customize",
              "To adapt is „sich anpassen“.",
              "Sich anpassen ist „sich anpassen“."
            ],
            [
              "d",
              "to miss / fail to catch",
              "Correct: „verpassen“ is used for buses, trains, flights, or opportunities (unlike „vermissen“ for people!).",
              "Richtig: „verpassen“ nutzt man für Züge, Chancen oder Termine (bei Menschen nutzt man „vermissen“!)."
            ]
          ],
          "correct": "d",
          "shortDe": "„verpassen“ = to miss a train/chance (Personen -> vermissen).",
          "shortEn": "“verpassen” = to miss transport/an opportunity (people = „vermissen“).",
          "tipDe": "Englisch „miss“ = zwei deutsche Verben! „den Zug verpassen“ (miss the train) vs. „seine Familie vermissen“ (miss one’s family).",
          "tipEn": "English “miss” splits in German: „verpassen“ = fail to catch (train, deadline, chance); „vermissen“ = feel sad lacking someone/something.",
          "contrast": [
            [
              "to miss (transport/chance)",
              "verpassen",
              "Sie hat den Anschlusszug verpasst."
            ],
            [
              "to miss (someone/home)",
              "vermissen",
              "Ich vermisse meine Freunde sehr."
            ]
          ]
      }),
      meaningItem({
          "num": 6,
          "id": "vm2-06",
          "term": "die Unterkunft (Unterkünfte)",
          "posDe": "Nomen",
          "sentenceDe": "In der Hochsaison ist es schwer, kurzfristig eine günstige Unterkunft in der Altstadt zu finden.",
          "sentenceEn": "In peak season it is hard to find affordable accommodation in the old town at short notice.",
          "options": [
            [
              "a",
              "accommodation / lodging",
              "Correct: „die Unterkunft“ is the general word for hotel, hostel, or holiday apartment.",
              "Richtig: „Unterkunft“ ist der Oberbegriff für Hotel, Pension oder Übernachtungsplatz."
            ],
            [
              "b",
              "subway / metro station",
              "Subway station is „die U-Bahn-Station“.",
              "Eine U-Bahn-Station ist keine „Unterkunft“."
            ],
            [
              "c",
              "signature / contract",
              "Signature is „die Unterschrift“ (often confused because both start with „Unter-“!).",
              "Achtung Ähnlichkeit: Signature heißt „die Unterschrift“, nicht „Unterkunft“."
            ],
            [
              "d",
              "chat / entertainment",
              "Conversation/entertainment is „die Unterhaltung“.",
              "Conversation/entertainment ist „die Unterhaltung“."
            ]
          ],
          "correct": "a",
          "shortDe": "„die Unterkunft“ = accommodation / lodging.",
          "shortEn": "“die Unterkunft” = accommodation / place to stay.",
          "tipDe": "Drei häufig verwechselte „Unter-“-Nomen: „Unterkunft“ (lodging), „Unterschrift“ (signature), „Unterhaltung“ (conversation/entertainment).",
          "tipEn": "Keep these similar „Unter-“ nouns apart: „Unterkunft“ (lodging), „Unterschrift“ (signature), „Unterstützung“ (support)."
      }),
      meaningItem({
          "num": 7,
          "id": "vm2-07",
          "term": "der Aufenthalt (-e)",
          "posDe": "Nomen",
          "sentenceDe": "Wir wünschen Ihnen einen angenehmen Aufenthalt in unserem Hotel!",
          "sentenceEn": "We wish you a pleasant stay at our hotel!",
          "options": [
            [
              "a",
              "exit / gate",
              "Exit/departure is „der Ausgang“ or „die Abfahrt / der Abflug“.",
              "Ausgang oder Abfahrt heißt nicht „Aufenthalt“."
            ],
            [
              "b",
              "height / altitude",
              "Altitude corresponds to „die Höhe“.",
              "Höhe heißt „die Höhe“."
            ],
            [
              "c",
              "stay / layover",
              "Correct: „der Aufenthalt“ means the period of staying at a place (hotel, country, or station stop).",
              "Richtig: „der Aufenthalt“ bezeichnet die Zeit, in der man an einem Ort bleibt (z. B. Hotelaufenthalt, Aufenthaltserlaubnis)."
            ],
            [
              "d",
              "lift / elevator",
              "Elevator is „der Aufzug“.",
              "Verwechslung: Elevator heißt „der Aufzug“."
            ]
          ],
          "correct": "c",
          "shortDe": "„der Aufenthalt“ = stay / residence period / train stopover.",
          "shortEn": "“der Aufenthalt” = stay (at a hotel, city, or station).",
          "tipDe": "Wichtig auch in Zusammensetzungen: „der Auslandsaufenthalt“ (stay abroad), „die Aufenthaltserlaubnis“ (residence permit).",
          "tipEn": "Also essential in „Aufenthaltserlaubnis“ (residence permit) and „Kurzaufenthalt“ (short stay)."
      }),
      meaningItem({
          "num": 8,
          "id": "vm2-08",
          "term": "kostenlos",
          "posDe": "Adjektiv",
          "sentenceDe": "Für Kinder unter sechs Jahren ist der Eintritt ins Museum komplett kostenlos.",
          "sentenceEn": "For children under six years old, admission to the museum is completely free of charge.",
          "options": [
            [
              "a",
              "priceless / valuable",
              "„wertvoll / unbezahlbar“ means valuable/priceless, whereas „-los“ means \"without\".",
              "„-los“ bedeutet „ohne“ – also ohne Kosten = gratis, nicht „besonders teuer“!"
            ],
            [
              "b",
              "costly / expensive",
              "Expensive is „teuer“ or „kostspielig“.",
              "Teuer wäre „kostspielig“, genau das Gegenteil von „kostenlos“."
            ],
            [
              "c",
              "tasteless / bland",
              "Tasteless is „geschmacklos“.",
              "Ohne Geschmack wäre „geschmacklos“."
            ],
            [
              "d",
              "free / complimentary",
              "Correct: „kosten-los“ literally means \"without cost\" (= gratis / umsonst).",
              "Richtig: „kostenlos“ = ohne Kosten / gratis / gebührenfrei."
            ]
          ],
          "correct": "d",
          "shortDe": "„kostenlos“ = free of charge / gratis („ohne Kosten“).",
          "shortEn": "“kostenlos” = free of charge / complimentary.",
          "tipDe": "Die Endung „-los“ bedeutet „ohne“: kostenlos (free), arbeitslos (unemployed), fehlerlos (flawless), endlos (endless).",
          "tipEn": "Suffix „-los“ means “without”: „kostenlos“ = without cost (unlike English “costless” which isn’t used often)."
      }),
      meaningItem({
          "num": 9,
          "id": "vm2-09",
          "term": "erledigen",
          "posDe": "Verb",
          "sentenceDe": "Ich muss heute Nachmittag noch ein paar Einkäufe und Bankgeschäfte erledigen.",
          "sentenceEn": "I still have to run a few errands and take care of banking tasks this afternoon.",
          "options": [
            [
              "a",
              "to postpone / delay",
              "To postpone corresponds to „verschieben“.",
              "„To postpone“ heißt auf Deutsch „verschieben“."
            ],
            [
              "b",
              "to explain / clarify",
              "To explain corresponds to „erklären“ or „klären“.",
              "„To explain“ bedeutet „erklären“."
            ],
            [
              "c",
              "to experience / feel",
              "To experience corresponds to „erleben“.",
              "„To experience“ heißt „erleben“."
            ],
            [
              "d",
              "to complete / handle",
              "Correct: „erledigen“ means to finish or handle pending tasks or errands.",
              "Richtig: „erledigen“ bedeutet, anstehende Aufgaben oder Besorgungen zu machen/abzuschließen."
            ]
          ],
          "correct": "d",
          "shortDe": "„erledigen“ = to get done / take care of (tasks/errands).",
          "shortEn": "“erledigen” = to take care of / complete tasks.",
          "tipDe": "Typische Verbindungen: „eine Aufgabe erledigen“, „Einkäufe erledigen“, „Das ist schon erledigt“ (= taken care of).",
          "tipEn": "Common B1 collocations: „Einkäufe erledigen“ (do errands), „alles erledigt“ (all taken care of)."
      }),
      meaningItem({
          "num": 10,
          "id": "vm2-10",
          "term": "umziehen",
          "posDe": "Verb",
          "sentenceDe": "Ende des Monats ziehen wir in eine ruhigere Dreizimmerwohnung am Stadtrand um.",
          "sentenceEn": "At the end of the month, we are moving into a quieter three-room apartment on the outskirts.",
          "options": [
            [
              "a",
              "to move house / relocate",
              "Correct: Inseparable vs separable? „úmzíehen“ (with stress on „um-“) means changing apartments or changing clothes („sich umziehen“)!",
              "Richtig: Trennbares Verb „umziehen“ (Wir ziehen um) = den Wohnort/die Wohnung wechseln!"
            ],
            [
              "b",
              "to shift / push aside",
              "Moving an object slightly is „verschieben“.",
              "Einen Gegenstand wegschieben heißt „verschieben“."
            ],
            [
              "c",
              "to walk / stroll around",
              "„einen See umziehen“ is rare; walking around is „um einen See herumgehen“.",
              "Um etwas herumgehen ist „herumgehen“."
            ],
            [
              "d",
              "to pull down / close",
              "Pulling down is „herunterziehen“.",
              "Herunterziehen heißt „to pull down“."
            ]
          ],
          "correct": "a",
          "shortDe": "„umziehen“ = to move house (Perfekt: ist umgezogen; sich umziehen = change clothes).",
          "shortEn": "“umziehen” = to move house (reflexive: to change clothes).",
          "tipDe": "Achtung Reflexivpronomen: „Ich ziehe nächste Woche um“ (move house, Perfekt mit „sein“) vs. „Ich ziehe mich kurz um“ (change clothes, Perfekt mit „haben“)!",
          "tipEn": "Check for „sich“: „Wir ziehen um“ = we are moving house; „Wir ziehen uns um“ = we are changing clothes.",
          "contrast": [
            [
              "move house / relocate",
              "umziehen (mit sein)",
              "Die Familie ist nach Köln umgezogen."
            ],
            [
              "change clothes",
              "sich umziehen (mit haben)",
              "Nach dem Sport ziehe ich mich erst einmal um."
            ]
          ]
      }),
      meaningItem({
          "num": 11,
          "id": "vm2-11",
          "term": "bequem",
          "posDe": "Adjektiv",
          "sentenceDe": "Das neue Sofa sieht nicht nur modern aus, sondern ist auch unglaublich bequem.",
          "sentenceEn": "The new sofa not only looks modern, it is also unbelievably comfortable.",
          "options": [
            [
              "a",
              "beautiful / attractive",
              "Beautiful is „schön“ (watch out not to mix „bequem“ and „schön“!).",
              "Schön heißt „pretty / beautiful“."
            ],
            [
              "b",
              "comfortable / convenient",
              "Correct: Applies both to cozy furniture/shoes AND convenient transport or lazy habits.",
              "Richtig: „bequem“ = gemütlich (Möbel/Schuhe) oder praktisch/mühelos (online buchen)."
            ],
            [
              "c",
              "crowded / congested",
              "Tight/narrow is „eng“.",
              "Eng/schmal heißt „eng“."
            ],
            [
              "d",
              "quiet / untroubled",
              "Quiet is „ruhig“.",
              "Ruhig heißt „quiet / calm“."
            ]
          ],
          "correct": "b",
          "shortDe": "„bequem“ = comfortable / cozy / convenient (Gegenteil: unbequem).",
          "shortEn": "“bequem” = comfortable / convenient.",
          "tipDe": "Wird oft im B1-Schreiben und Lesen über Möbel, Kleidung („bequeme Schuhe“) oder Online-Shopping („bequem von zu Hause aus bestellen“) verwendet.",
          "tipEn": "Covers both physical comfort („ein bequemer Sessel“) and convenience („bequem online bezahlen“)."
      }),
      meaningItem({
          "num": 12,
          "id": "vm2-12",
          "term": "günstig",
          "posDe": "Adjektiv / Adverb",
          "sentenceDe": "Im Winterschlussverkauf habe ich eine richtig gute Winterjacke sehr günstig bekommen.",
          "sentenceEn": "In the winter clearance sale, I got a really good winter jacket at a very good / affordable price.",
          "options": [
            [
              "a",
              "affordable / favorable",
              "Correct: Polite and positive way to say \"inexpensive / good value\" (better than „billig“, which can sound low-quality!).",
              "Richtig: Positives Wort für „preiswert / nicht teuer“ (oder bei Zeiten/Wetter: „günstige Gelegenheit / günstige Lage“)."
            ],
            [
              "b",
              "generous / kindhearted",
              "Generous is „großzügig“.",
              "Generous heißt „großzügig“."
            ],
            [
              "c",
              "overpriced / luxurious",
              "Overpriced is „überteuert“ (opposite).",
              "Überteuert ist das Gegenteil."
            ],
            [
              "d",
              "suspicious / shady",
              "Suspicious is „verdächtig“.",
              "Verdächtig heißt „suspicious“."
            ]
          ],
          "correct": "a",
          "shortDe": "„günstig“ = affordable / good value / favorable (besser als „billig“).",
          "shortEn": "“günstig” = inexpensive / good value / favorable.",
          "tipDe": "Wichtige Nuance: „billig“ (cheap) klingt oft nach schlechter Qualität („billig gemacht“); „günstig / preiswert“ bedeutet „good price/value“!",
          "tipEn": "Nuance tip: prefer „günstig“ or „preiswert“ over „billig“ when praising a good deal — „billig“ can imply shoddy quality."
      }),
      meaningItem({
          "num": 13,
          "id": "vm2-13",
          "term": "die Genehmigung (-en)",
          "posDe": "Nomen",
          "sentenceDe": "Für den Bau einer größeren Terrasse im Garten braucht man eine offizielle Genehmigung der Stadt.",
          "sentenceEn": "To build a larger terrace in the garden, you need official permission / approval from the city.",
          "options": [
            [
              "a",
              "prohibition / ban",
              "Prohibition is „das Verbot“ (opposite!).",
              "Verbot ist genau das Gegenteil."
            ],
            [
              "b",
              "payment / receipt",
              "Receipt is „die Quittung / der Beleg“.",
              "Quittung heißt „receipt“."
            ],
            [
              "c",
              "renovation / plan",
              "Renovation is „die Renovierung“.",
              "Renovierung heißt „renovation“."
            ],
            [
              "d",
              "permission / permit",
              "Correct: From „genehmigen“ (= to approve officially) -> permit, authorization, approval.",
              "Richtig: Von „genehmigen“ (= offiziell erlauben) -> schriftliche Erlaubnis / Bewilligung."
            ]
          ],
          "correct": "d",
          "shortDe": "„die Genehmigung“ = official permit / approval (Verb: genehmigen).",
          "shortEn": "“die Genehmigung” = permission / approval / permit.",
          "tipDe": "Formelleres Synonym für „die Erlaubnis“! Beispiel: „Arbeitserlaubnis / Baugenehmigung“.",
          "tipEn": "Slightly more official synonym for „die Erlaubnis“ (e.g., „Ausnahmegenehmigung“, „Baugenehmigung“)."
      }),
      meaningItem({
          "num": 14,
          "id": "vm2-14",
          "term": "die Kaution (-en)",
          "posDe": "Nomen",
          "sentenceDe": "Vor dem Einzug müssen die neuen Mieter drei Monatsmieten als Kaution hinterlegen.",
          "sentenceEn": "Before moving in, the new tenants must pay three months’ rent as a security deposit.",
          "options": [
            [
              "a",
              "deposit / security bond",
              "Correct: False friend! Not English \"caution\" — it is a refundable security deposit (for flats, rental cars, etc.).",
              "Richtig: Falscher Freund! Heißt nicht „Vorsicht“, sondern rückzahlbares Pfandgeld / Mietsicherheit (security deposit)!"
            ],
            [
              "b",
              "caution / warning sign",
              "False friend! English \"caution\" is „die Vorsicht“ in German.",
              "Falscher Freund! Englisch „caution“ heißt auf Deutsch „die Vorsicht“."
            ],
            [
              "c",
              "utility / monthly bill",
              "Utility bill is „die Nebenkosten(abrechnung)“.",
              "Nebenkosten sind „utility costs“."
            ],
            [
              "d",
              "agency / broker fee",
              "Real estate broker commission is „die Provision“.",
              "Maklergebühr heißt „die Provision“."
            ]
          ],
          "correct": "a",
          "shortDe": "„die Kaution“ = security deposit (nicht „caution“ = Vorsicht!).",
          "shortEn": "“die Kaution” = security deposit (false friend for “caution”!).",
          "tipDe": "Wichtiger B1-Wohnungs-Begriff: „Kaution“ (refundable deposit) vs. „Miete“ (monthly rent) vs. „Nebenkosten“ (utilities).",
          "tipEn": "In every German rental ad: „Miete“ + „Nebenkosten“ + „Kaution“ (security deposit, up to 3 months cold rent)."
      }),
      meaningItem({
          "num": 15,
          "id": "vm2-15",
          "term": "die Beschwerde (-n)",
          "posDe": "Nomen",
          "sentenceDe": "Nach mehreren schriftlichen Beschwerden der Mieter wurde die kaputte Haustür endlich repariert.",
          "sentenceEn": "After several written complaints from the tenants, the broken front door was finally repaired.",
          "options": [
            [
              "a",
              "heavy load / weight",
              "Weight/load is „das Gewicht / die Last“.",
              "Schweres Gewicht heißt „Last / Gewicht“."
            ],
            [
              "b",
              "promise / assurance",
              "Promise is „das Versprechen“.",
              "Versprechen heißt „promise“."
            ],
            [
              "c",
              "complaint / symptom",
              "Correct: From „sich beschweren“ — complaint about poor service, or in plural also physical ailments („Rückenschmerzen/Beschwerden“).",
              "Richtig: Von „sich beschweren“ -> Reklamation/Kritik (im medizinischen Plural auch „körperliche Beschwerden“ = symptoms)."
            ],
            [
              "d",
              "confirmation / note",
              "Confirmation is „die Bestätigung“.",
              "Bestätigung heißt „confirmation“."
            ]
          ],
          "correct": "c",
          "shortDe": "„die Beschwerde“ = complaint (bei Arzt: auch „Beschwerden“ = symptoms).",
          "shortEn": "“die Beschwerde” = complaint (plural medical: symptoms/ailments).",
          "tipDe": "Merke: Eines der wichtigsten B1-Prüfungsthemen (SA & Leseverstehen): „eine Beschwerde einreichen / schreiben“!",
          "tipEn": "Dual B1 use: customer/tenant „Beschwerde“ = complaint; doctor „Haben Sie Beschwerden?“ = symptoms."
      }),
      meaningItem({
          "num": 16,
          "id": "vm2-16",
          "term": "verlängern",
          "posDe": "Verb",
          "sentenceDe": "Mein Studentenvisum läuft nächsten Monat ab; deshalb muss ich es bald verlängern lassen.",
          "sentenceEn": "My student visa expires next month; therefore I have to get it extended / renewed soon.",
          "options": [
            [
              "a",
              "to shorten / trim",
              "Shortening is „verkürzen“ (opposite of „verlängern“).",
              "Das Gegenteil ist „verkürzen“ (shorter, not longer)."
            ],
            [
              "b",
              "to demand / claim",
              "Demanding is „verlangen“ (watch out: similar spelling, different root „lang“ vs „verlangen“!).",
              "Achtung: „verlangen“ = demand; „verlängern“ (mit ä, von „lang“) = länger machen/ausdehnen!"
            ],
            [
              "c",
              "to extend / renew",
              "Correct: Made from „lang“ -> to make longer in duration or validity.",
              "Richtig: Von „lang“ -> zeitlich ausdehnen oder ein Dokument/Abo erneuern."
            ],
            [
              "d",
              "to slow / delay",
              "Slowing down is „verlangsamen“.",
              "Langsamer machen heißt „verlangsamen“."
            ]
          ],
          "correct": "c",
          "shortDe": "„verlängern“ = to extend / renew (nicht „verlangen“ = demand).",
          "shortEn": "“verlängern” = to extend / renew (not „verlangen“ = demand).",
          "tipDe": "Merkhilfe: Mit „ä“ (verlÄngern) = lÄnger machen (extend); mit „a“ (verlangen) = fordern (demand); mit „sam“ (verlangsamen) = slow down.",
          "tipEn": "Vowel check: „verlängern“ (with ä -> extend), „verlangen“ (demand), „verlangsamen“ (slow down)."
      }),
      meaningItem({
          "num": 17,
          "id": "vm2-17",
          "term": "kündigen",
          "posDe": "Verb",
          "sentenceDe": "Weil die Miete zu stark gestiegen ist, wollen wir unseren alten Internetvertrag kündigen.",
          "sentenceEn": "Because the price increased too much, we want to cancel / terminate our old internet contract.",
          "options": [
            [
              "a",
              "to announce / post",
              "To announce is „ankündigen“ (don’t drop the „an-“ prefix!).",
              "Achtung Präfix: „to announce“ heißt „ankündigen“, „kündigen“ bedeutet beenden!"
            ],
            [
              "b",
              "to cancel / quit",
              "Correct: „kündigen“ means legally ending a contract, subscription, flat, or job.",
              "Richtig: „kündigen“ = einen Vertrag, eine Wohnung oder eine Arbeitsstelle offiziell beenden."
            ],
            [
              "c",
              "to sign / conclude",
              "Signing/concluding is „abschließen / unterschreiben“ (the opposite).",
              "Das Gegenteil (einen Vertrag machen) heißt „abschließen / unterschreiben“."
            ],
            [
              "d",
              "to inform / notify",
              "Informing is „benachrichtigen / informieren“.",
              "Informieren heißt „benachrichtigen“."
            ]
          ],
          "correct": "b",
          "shortDe": "„kündigen“ = to cancel / terminate / quit (Vertrag oder Job).",
          "shortEn": "“kündigen” = to cancel / terminate / resign.",
          "tipDe": "Wichtig: „einen Vertrag kündigen“ (cancel), „dem Mitarbeiter kündigen“ (fire/lay off), aber „etwas ankündigen“ (announce)!",
          "tipEn": "Compare „kündigen“ (cancel/resign/terminate) with „ankündigen“ (to announce something ahead of time).",
          "contrast": [
            [
              "to cancel / quit",
              "kündigen",
              "Ich habe meinen Handyvertrag rechtzeitig gekündigt."
            ],
            [
              "to announce",
              "ankündigen",
              "Die Firma hat neue Öffnungszeiten angekündigt."
            ]
          ]
      }),
      meaningItem({
          "num": 18,
          "id": "vm2-18",
          "term": "beantragen",
          "posDe": "Verb",
          "sentenceDe": "Wenn Sie einen neuen Reisepass brauchen, müssen Sie ihn persönlich im Bürgeramt beantragen.",
          "sentenceEn": "If you need a new passport, you must formally apply for it in person at the citizens’ office.",
          "options": [
            [
              "a",
              "to answer / respond to",
              "To answer is „beantworten“.",
              "Verwechslungsgefahr mit „beantworten“ (= to answer)!"
            ],
            [
              "b",
              "to pay / settle in cash",
              "To pay is „bezahlen“.",
              "Bezahlen heißt „bezahlen“."
            ],
            [
              "c",
              "to apply for / request",
              "Correct: From „der Antrag“ — used for official forms, visas, passports, or vacation leave.",
              "Richtig: Von „der Antrag“ – offiziell einen Antrag stellen (Urlaub, Visum, Reisepass)."
            ],
            [
              "d",
              "to deliver / ship out",
              "To deliver is „liefern“.",
              "Liefern heißt „liefern / zustellen“."
            ]
          ],
          "correct": "c",
          "shortDe": "„beantragen“ = to formally apply for / file a request.",
          "shortEn": "“beantragen” = to apply formally for (permit, passport, leave).",
          "tipDe": "Merke: Für eine Stelle -> „sich bewerben um“; für Dokumente, Geld oder Urlaub -> „beantragen“ (einen Antrag stellen)!",
          "tipEn": "Key contrast: job = „sich bewerben“; visa, passport, refund, or leave = „beantragen“ (noun: „der Antrag“)."
      }),
      meaningItem({
          "num": 19,
          "id": "vm2-19",
          "term": "die Vereinbarung (-en)",
          "posDe": "Nomen",
          "sentenceDe": "Nach dem Gespräch haben beide Seiten eine klare schriftliche Vereinbarung unterschrieben.",
          "sentenceEn": "After the discussion, both sides signed a clear written agreement.",
          "options": [
            [
              "a",
              "sports club / association",
              "Club/association is „der Verein“ (similar start, completely different meaning!).",
              "Nicht mit „der Verein“ (= club/association) verwechseln!"
            ],
            [
              "b",
              "misunderstanding / error",
              "Misunderstanding is „das Missverständnis“.",
              "Missverständnis heißt „das Missverständnis“."
            ],
            [
              "c",
              "company assembly / meeting",
              "Assembly is „die Versammlung“.",
              "Versammlung heißt „die Versammlung“."
            ],
            [
              "d",
              "agreement / arrangement",
              "Correct: From „vereinbaren“ — an agreed deal, rule, or arrangement between parties.",
              "Richtig: Von „etwas vereinbaren“ (= abmachen / festlegen) -> Vertragliche oder mündliche Abmachung."
            ]
          ],
          "correct": "d",
          "shortDe": "„die Vereinbarung“ = agreement / arrangement.",
          "shortEn": "“die Vereinbarung” = agreement / arrangement.",
          "tipDe": "Steckt im Verb „vereinbaren“ (= agree upon / fix an appointment): „einen Termin vereinbaren“.",
          "tipEn": "Comes from verb „vereinbaren“ (to agree upon / arrange), unrelated to „der Verein“ (club)."
      }),
      meaningItem({
          "num": 20,
          "id": "vm2-20",
          "term": "die Voraussetzung (-en)",
          "posDe": "Nomen",
          "sentenceDe": "Gute Deutschkenntnisse sind eine wichtige Voraussetzung für diese Ausbildung.",
          "sentenceEn": "Good German skills are an important prerequisite for this training program.",
          "options": [
            [
              "a",
              "prediction / forecast",
              "Prediction corresponds to „die Vorhersage“.",
              "„Prediction“ bedeutet „die Vorhersage“ oder „Prognose“."
            ],
            [
              "b",
              "preparation / planning",
              "Preparation is „die Vorbereitung“.",
              "„Preparation“ heißt auf Deutsch „die Vorbereitung“."
            ],
            [
              "c",
              "prerequisite / requirement",
              "Correct: „die Voraussetzung“ is what must be met beforehand.",
              "Richtig: Eine „Voraussetzung“ ist etwas, das man vorab erfüllen muss."
            ],
            [
              "d",
              "advantage / benefit",
              "Advantage corresponds to „der Vorteil“.",
              "„Advantage“ bedeutet „der Vorteil“."
            ]
          ],
          "correct": "c",
          "shortDe": "„die Voraussetzung“ = prerequisite / requirement.",
          "shortEn": "“die Voraussetzung” = prerequisite / requirement.",
          "tipDe": "Kommt häufig in Stellenanzeigen und B1-Leseverstehen Teil 3 vor (= „Anforderung / Bedingung“).",
          "tipEn": "Appears constantly in B1 job ads and Reading Part 3 alongside „Anforderung“ (requirement)."
      }),
    ],
  },
  {
    id: "vocab-meaning-03",
    orderNumber: 3,
    cefrLevel: "B1",
    testType: "meaning_match",
    titleDe: "B1 Bedeutungen 3 · Arbeit, Gesundheit & Verantwortung",
    titleEn: "B1 Meaning 3 · Work, Health & Safety",
    themeDe: "Berufsleben, Prävention, Ratgebertexte & Unterstützung",
    themeEn: "Workplace vocabulary, health prevention & advice texts",
    descriptionDe: "20 wichtige Verben, Adjektive und Nomen für Beruf, Gesundheit und Ratgeber-Aufgaben im B1-Test.",
    descriptionEn: "20 key B1 verbs, adjectives, and nouns common in workplace, health, and advice exam passages.",
    recommendedMinutes: 15,
    passThreshold: 12,
    questions: [
      meaningItem({
          "num": 1,
          "id": "vm3-01",
          "term": "die Verantwortung",
          "posDe": "Nomen",
          "sentenceDe": "Als Teamleiter trägt man eine große Verantwortung für den Erfolg des Projekts.",
          "sentenceEn": "As a team leader, you bear great responsibility for the success of the project.",
          "options": [
            [
              "a",
              "responsibility / duty",
              "Correct: „Verantwortung tragen / übernehmen“ = to hold/take responsibility.",
              "Richtig: „Verantwortung übernehmen“ heißt, für etwas geradestehen (responsibility)."
            ],
            [
              "b",
              "quick reply / answer",
              "Answer is „die Antwort“.",
              "„Antwort“ steckt zwar optisch drin, bedeutet aber schlicht reply."
            ],
            [
              "c",
              "warning / reprimand",
              "Warning is „die Warnung“ or „die Verwarnung“.",
              "Warning heißt „die Warnung / Abmahnung“."
            ],
            [
              "d",
              "meeting / conference",
              "Event is „die Veranstaltung“.",
              "Verwechslung mit „die Veranstaltung“ (event)!"
            ]
          ],
          "correct": "a",
          "shortDe": "„die Verantwortung“ = responsibility (Verb: Verantwortung tragen).",
          "shortEn": "“die Verantwortung” = responsibility.",
          "tipDe": "Feste Nomen-Verb-Verbindung: „Verantwortung übernehmen“ (take responsibility) / „Verantwortung tragen“ (bear responsibility).",
          "tipEn": "Note the collocation verb: German uses „Verantwortung tragen“ or „übernehmen“, not „nehmen“ alone."
      }),
      meaningItem({
          "num": 2,
          "id": "vm3-02",
          "term": "zuverlässig",
          "posDe": "Adjektiv",
          "sentenceDe": "Wir suchen eine zuverlässige Mitarbeiterin, die pünktlich ist und Aufgaben selbstständig erledigt.",
          "sentenceEn": "We are looking for a reliable employee who is punctual and completes tasks independently.",
          "options": [
            [
              "a",
              "random / accidental",
              "Accidental is „zufällig“ (looks very similar at first glance!).",
              "Große Verwechslungsgefahr: „zufällig“ = by chance, „zuverlässig“ = verlässlich / reliable!"
            ],
            [
              "b",
              "satisfied / content",
              "Satisfied is „zufrieden“.",
              "Satisfied heißt „zufrieden“."
            ],
            [
              "c",
              "affordable / cheap",
              "Affordable is „günstig / preiswert“.",
              "Affordable heißt „günstig“."
            ],
            [
              "d",
              "reliable / dependable",
              "Correct: Connected to „sich auf jemanden verlassen“ — someone you can depend on.",
              "Richtig: Jemand, auf den man sich verlassen kann (= verlässlich / reliable)."
            ]
          ],
          "correct": "d",
          "shortDe": "„zuverlässig“ = reliable / trustworthy (vs. zufällig = accidental).",
          "shortEn": "“zuverlässig” = reliable / dependable (not „zufällig“ = accidental).",
          "tipDe": "Steckt in „sich verlassen auf“! Gegenteil: „unzuverlässig“ (unreliable). Nicht verwechseln mit „zufällig“ (by chance).",
          "tipEn": "Built from the root of „sich verlassen auf“ (to rely on). Don’t mix it up with „zufällig“ (accidental/by chance)."
      }),
      meaningItem({
          "num": 3,
          "id": "vm3-03",
          "term": "dringend",
          "posDe": "Adjektiv / Adverb",
          "sentenceDe": "Es ist wirklich dringend: Könnten Sie mir das Formular bitte noch heute unterschrieben zurückmailen?",
          "sentenceEn": "It is really urgent: could you please email the signed form back to me today?",
          "options": [
            [
              "a",
              "urgent / pressing",
              "Correct: „dringend“ signals high time pressure or critical necessity.",
              "Richtig: „dringend“ heißt „eilig / sofort nötig“."
            ],
            [
              "b",
              "strict / severe",
              "Strict is „streng“.",
              "Strict heißt „streng“."
            ],
            [
              "c",
              "penetrating / loud",
              "Loud/intrusive is „aufdringlich“ or „laut“.",
              "Aufdringlich wäre „intrusive“."
            ],
            [
              "d",
              "patiently / calmly",
              "Calmly/patiently is „geduldig / ruhig“.",
              "Ruhig/geduldig ist genau das Gegenteil."
            ]
          ],
          "correct": "a",
          "shortDe": "„dringend“ = urgent / pressing (e.g. dringende Bitte).",
          "shortEn": "“dringend” = urgent / pressing.",
          "tipDe": "Typische B1-E-Mail-Wendung: „Ich brauche dringend Ihre Hilfe / einen dringenden Termin“.",
          "tipEn": "Very common in telc Schreiben formal requests: „Es ist sehr dringend“ / „dringend nötig“."
      }),
      meaningItem({
          "num": 4,
          "id": "vm3-04",
          "term": "vermeiden",
          "posDe": "Verb",
          "sentenceDe": "Um Stress am Morgen zu vermeiden, bereite ich meine Tasche schon am Abend vorher vor.",
          "sentenceEn": "To avoid stress in the morning, I already prepare my bag the evening before.",
          "options": [
            [
              "a",
              "to avoid / evade",
              "Correct: „vermeiden“ means consciously staying away from something undesirable.",
              "Richtig: „vermeiden“ bedeutet, etwas Unangenehmem bewusst aus dem Weg gehen (= to avoid)."
            ],
            [
              "b",
              "to rent out / let",
              "Renting out is „vermieten“ (don’t confuse „vermeiden“ vs „vermieten“!).",
              "Wohnungen vermieten heißt „vermieten“, nicht „vermeiden“!"
            ],
            [
              "c",
              "to suspect / guess",
              "Suspecting is „vermuten“.",
              "Vermuten heißt „to presume / suspect“."
            ],
            [
              "d",
              "to miss / long for",
              "Missing someone is „vermissen“.",
              "Vermissen heißt „to miss“."
            ]
          ],
          "correct": "a",
          "shortDe": "„vermeiden“ = to avoid (Stress, Fehler, Plastikmüll vermeiden).",
          "shortEn": "“vermeiden” = to avoid.",
          "tipDe": "Vergleiche: „vermeiden“ = etwas (eigenes Risiko) meiden (avoid); „verhindern“ = verhindern, dass etwas passiert (prevent).",
          "tipEn": "Compare „vermeiden“ (avoid — e.g. mistakes, stress, plastic) vs. „verhindern“ (prevent — e.g. an accident)."
      }),
      meaningItem({
          "num": 5,
          "id": "vm3-05",
          "term": "verhindern",
          "posDe": "Verb",
          "sentenceDe": "Durch das schnelle Eingreifen der Feuerwehr konnte ein größerer Brand verhindert werden.",
          "sentenceEn": "Through the fast intervention of the fire brigade, a larger fire could be prevented.",
          "options": [
            [
              "a",
              "to reduce / decrease",
              "Reducing gradually is „verringern / reduzieren“.",
              "Verringern bedeutet „reduzieren“, nicht „verhindern“."
            ],
            [
              "b",
              "to prevent / stop",
              "Correct: „verhindern“ means making it impossible for something bad to happen.",
              "Richtig: „verhindern“ heißt, aktiv dafür sorgen, dass etwas nicht passiert (= to prevent)."
            ],
            [
              "c",
              "to alter / change",
              "Changing completely is „verändern“.",
              "Verändern bedeutet „to change“."
            ],
            [
              "d",
              "to delay / stall",
              "Hindering/obstructing a person or traffic is „behindern“ (with „be-“).",
              "Achtung Vorsilbe: „behindern“ = obstruct/hinder, „verhindern“ = prevent!"
            ]
          ],
          "correct": "b",
          "shortDe": "„verhindern“ = to prevent (vs. behindern = obstruct).",
          "shortEn": "“verhindern” = to prevent / stop from happening.",
          "tipDe": "Präfix-Paar: „einen Unfall verhindern“ (prevent it entirely) vs. „den Verkehr behindern“ (slow down/obstruct traffic).",
          "tipEn": "Prefix contrast: „verhindern“ (stop an event altogether) vs. „behindern“ (block/obstruct movement)."
      }),
      meaningItem({
          "num": 6,
          "id": "vm3-06",
          "term": "zunehmen",
          "posDe": "Verb",
          "sentenceDe": "In den letzten Jahren hat der Radverkehr in vielen deutschen Städten deutlich zugenommen.",
          "sentenceEn": "In recent years, bicycle traffic has increased significantly in many German cities.",
          "options": [
            [
              "a",
              "to accept / take",
              "Accepting is „annehmen“ (another „-nehmen“ verb!).",
              "Ein Angebot/eine Einladung annehmen heißt „annehmen“!"
            ],
            [
              "b",
              "to take along / pack",
              "Taking along is „mitnehmen“.",
              "Etwas mitführen heißt „mitnehmen“."
            ],
            [
              "c",
              "to increase / gain",
              "Correct: „zunehmen“ means growing in number/intensity — or gaining body weight.",
              "Richtig: „zunehmen“ bedeutet „mehr/stärker werden“ (und bei Personen: Gewicht zulegen)."
            ],
            [
              "d",
              "to join / attend",
              "Taking part is „teilnehmen“.",
              "Teilnehmen heißt „to participate“."
            ]
          ],
          "correct": "c",
          "shortDe": "„zunehmen“ = to increase / rise / gain weight.",
          "shortEn": "“zunehmen” = to increase / gain weight.",
          "tipDe": "Wichtige Gegenteile im Leseverstehen: „zunehmen“ (increase / gain weight) ↔ „abnehmen“ (decrease / lose weight)!",
          "tipEn": "Antonym pair essential for B1 charts & health articles: „zunehmen“ (go up) ↔ „abnehmen“ (go down).",
          "contrast": [
            [
              "to increase / gain weight",
              "zunehmen",
              "Der Online-Handel nimmt weiter zu."
            ],
            [
              "to decrease / lose weight",
              "abnehmen",
              "Er hat fünf Kilo abgenommen."
            ]
          ]
      }),
      meaningItem({
          "num": 7,
          "id": "vm3-07",
          "term": "abnehmen",
          "posDe": "Verb",
          "sentenceDe": "Mit mehr Bewegung im Alltag und gesünderem Essen möchte Stefan ein paar Kilo abnehmen.",
          "sentenceEn": "With more daily exercise and healthier food, Stefan wants to lose a few kilos.",
          "options": [
            [
              "a",
              "to borrow / lend out",
              "Taking away from someone is „wegnehmen“.",
              "Etwas wegnehmen wäre „wegnehmen“."
            ],
            [
              "b",
              "to welcome / greet",
              "Although you can „das Telefon abnehmen“ (= pick up the phone), „ein paar Kilo abnehmen“ means lose weight!",
              "„Ans Telefon gehen“ geht bei „Telefon abnehmen“, aber mit „Kilo“ heißt es abnehmen (lose weight)!"
            ],
            [
              "c",
              "to suppose / assume",
              "Assuming is „annehmen“.",
              "Vermuten/annehmen heißt „annehmen“."
            ],
            [
              "d",
              "to lose weight / drop",
              "Correct: „abnehmen“ means dropping in weight, temperature, or quantity.",
              "Richtig: „abnehmen“ = an Gewicht verlieren oder zahlenmäßig weniger werden."
            ]
          ],
          "correct": "d",
          "shortDe": "„abnehmen“ = to lose weight / decrease.",
          "shortEn": "“abnehmen” = to lose weight / decrease.",
          "tipDe": "Neben „Gewicht verlieren / sinken“ bedeutet „abnehmen“ je nach Kontext auch „den Hörer abnehmen“ (pick up the phone) oder „etwas von der Wand abnehmen“ (take down).",
          "tipEn": "„ein paar Kilo abnehmen“ = lose weight; „das Interesse nimmt ab“ = interest decreases."
      }),
      meaningItem({
          "num": 8,
          "id": "vm3-08",
          "term": "verbessern",
          "posDe": "Verb",
          "sentenceDe": "Wenn man regelmäßig deutsche Hörbücher hört, kann man sein Hörverständnis schnell verbessern.",
          "sentenceEn": "If you regularly listen to German audiobooks, you can quickly improve your listening comprehension.",
          "options": [
            [
              "a",
              "to improve / better",
              "Correct: Built from „besser“ -> make better or correct mistakes.",
              "Richtig: Von „besser“ -> besser machen / optimieren."
            ],
            [
              "b",
              "to forbid / prohibit",
              "Prohibiting is „verbieten“.",
              "Verbieten heißt „to forbid“."
            ],
            [
              "c",
              "to promise / pledge",
              "Promising is „versprechen“.",
              "Versprechen heißt „to promise“."
            ],
            [
              "d",
              "to spend / pay out",
              "Spending is „verbringen“ (time) or „ausgeben“ (money).",
              "Ausgeben / verbringen haben nichts mit „besser“ zu tun."
            ]
          ],
          "correct": "a",
          "shortDe": "„verbessern“ = to improve (Gegenteil: verschlechtern).",
          "shortEn": "“verbessern” = to improve (opposite: „verschlechtern“).",
          "tipDe": "Aus Komparativen gebaute Verben: besser -> verbessern (improve); schlechter -> verschlechtern (worsen); größer -> vergrößern (enlarge).",
          "tipEn": "Pattern from comparatives: „besser“ -> „verbessern“ (improve), „schlechter“ -> „verschlechtern“ (worsen)."
      }),
      meaningItem({
          "num": 9,
          "id": "vm3-09",
          "term": "vorsichtig",
          "posDe": "Adjektiv / Adverb",
          "sentenceDe": "Auf dem nassen Kopfsteinpflaster sollten Radfahrer besonders vorsichtig fahren.",
          "sentenceEn": "On the wet cobblestones, cyclists should ride especially carefully.",
          "options": [
            [
              "a",
              "careful / cautious",
              "Correct: Literally \"looking ahead\" (vor + Sicht) -> careful, attentive to danger.",
              "Richtig: „vorsichtig“ = aufmerksam / behutsam (um Gefahren zu vermeiden)."
            ],
            [
              "b",
              "expected / predictable",
              "Predictable is „vorhersehbar / voraussichtlich“.",
              "Voraussichtlich heißt „expected / likely“."
            ],
            [
              "c",
              "reckless / hasty",
              "Reckless is „unvorsichtig / leichtsinnig“ (exact opposite!).",
              "Leichtsinnig ist genau das Gegenteil („unvorsichtig“)."
            ],
            [
              "d",
              "clear / transparent",
              "Clear/transparent is „durchsichtig / klar“.",
              "Durchsichtig heißt „transparent“."
            ]
          ],
          "correct": "a",
          "shortDe": "„vorsichtig“ = careful / cautious („Vorsicht!“ = Watch out!).",
          "shortEn": "“vorsichtig” = careful / cautious.",
          "tipDe": "Steckt im Warnschild „Vorsicht!“ (= Caution/Careful!). Gegenteil: „unvorsichtig“ (careless).",
          "tipEn": "Related to the sign „Vorsicht!“ (Caution!). Opposite: „unvorsichtig“ (careless/reckless)."
      }),
      meaningItem({
          "num": 10,
          "id": "vm3-10",
          "term": "gefährlich",
          "posDe": "Adjektiv",
          "sentenceDe": "Ohne Winterreifen bei Eis zu fahren, ist im Straßenverkehr extrem gefährlich.",
          "sentenceEn": "Driving on ice without winter tires is extremely dangerous in road traffic.",
          "options": [
            [
              "a",
              "careful / safe",
              "Safe is „sicher / ungefährlich“ (opposite meaning).",
              "Sicher ist genau das Gegenteil („ungefährlich“)."
            ],
            [
              "b",
              "detailed / thorough",
              "Detailed is „ausführlich“.",
              "Ausführlich hat mit Gefahr nichts zu tun."
            ],
            [
              "c",
              "likely / probable",
              "Probable is „wahrscheinlich“.",
              "Wahrscheinlich heißt „probable“."
            ],
            [
              "d",
              "dangerous / hazardous",
              "Correct: From „die Gefahr“ (= danger) -> posing risk or danger.",
              "Richtig: Von „die Gefahr“ -> riskant / mit Risiko verbunden (= dangerous)."
            ]
          ],
          "correct": "d",
          "shortDe": "„gefährlich“ = dangerous (Nomen: die Gefahr, Gegenteil: ungefährlich).",
          "shortEn": "“gefährlich” = dangerous (from „die Gefahr“).",
          "tipDe": "Wortfamilie: die Gefahr (danger), gefährlich (dangerous), ungefährlich (harmless), gefährden (to endanger).",
          "tipEn": "Note how „fahren“ (to go/travel) sits inside „Gefahr“ — originally meaning peril along the journey!"
      }),
      meaningItem({
          "num": 11,
          "id": "vm3-11",
          "term": "notwendig",
          "posDe": "Adjektiv",
          "sentenceDe": "Für diese Baustelle ist eine spezielle Genehmigung unbedingt notwendig.",
          "sentenceEn": "For this construction site, a special permit is absolutely necessary.",
          "options": [
            [
              "a",
              "necessary / essential",
              "Correct: Synonym for „nötig / erforderlich“ (= needed, unavoidable).",
              "Richtig: Synonym für „erforderlich / nötig“ (= unbedingt gebraucht)."
            ],
            [
              "b",
              "noteworthy / remarkable",
              "Noteworthy/remarkable is „bemerkenswert“ (false association with English \"note\").",
              "Bemerkenswert heißt „bemerkenswert“ – „not-“ kommt von „die Not“ (need)!"
            ],
            [
              "c",
              "optional / voluntary",
              "Optional/voluntary is „freiwillig / optional“ (opposite).",
              "Optional / freiwillig ist das Gegenteil."
            ],
            [
              "d",
              "temporary / provisional",
              "Provisional is „vorläufig“.",
              "Vorläufig heißt „provisional“."
            ]
          ],
          "correct": "a",
          "shortDe": "„notwendig“ = necessary / required (Synonym: nötig, erforderlich).",
          "shortEn": "“notwendig” = necessary / essential.",
          "tipDe": "Steckt im Wort „Not“ (= urgent need): „notwendig“ = was die Not wendet -> absolut nötig (synonym: erforderlich).",
          "tipEn": "Don’t link „not-“ with English “note”! It comes from „die Not“ (need), so „notwendig“ = necessary."
      }),
      meaningItem({
          "num": 12,
          "id": "vm3-12",
          "term": "begegnen",
          "posDe": "Verb",
          "sentenceDe": "Auf dem Weg zur Arbeit bin ich zufällig meiner alten Deutschlehrerin begegnet.",
          "sentenceEn": "On the way to work, I happened to run into / meet my old German teacher by chance.",
          "options": [
            [
              "a",
              "to begin / start",
              "To begin is „beginnen“ (look-alike!).",
              "Verwechslung mit „beginnen“ (= to begin)!"
            ],
            [
              "b",
              "to complain / object",
              "To complain is „sich beschweren“.",
              "Sich beschweren heißt „to complain“."
            ],
            [
              "c",
              "to request / order",
              "To request is „beantragen / bitten um“.",
              "Anfragen/bitten heißt nicht „begegnen“."
            ],
            [
              "d",
              "to encounter / meet",
              "Correct: Takes Dative + Perfekt with „sein“ („Ich bin ihr begegnet“) — unplanned meeting!",
              "Richtig: Jemanden zufällig treffen (+ Dativ + Perfekt mit „sein“: Ich bin ihr begegnet)."
            ]
          ],
          "correct": "d",
          "shortDe": "„begegnen (+ Dat.)“ = to run into / encounter unexpectedly.",
          "shortEn": "“begegnen (+ Dat.)” = to bump into / encounter.",
          "tipDe": "Wichtige Grammatik-Besonderheit: „treffen“ nimmt Akkusativ (Ich treffe dich — geplant), aber „begegnen“ nimmt Dativ + Perfekt mit „sein“ (Ich bin dir begegnet — zufällig)!",
          "tipEn": "Grammar alert: „treffen + Acc.“ (planned meeting), vs. „begegnen + Dative + sein“ (chance encounter)!"
      }),
      meaningItem({
          "num": 13,
          "id": "vm3-13",
          "term": "die Erfahrung (-en)",
          "posDe": "Nomen",
          "sentenceDe": "Für diese Führungsposition braucht man mindestens drei Jahre berufliche Erfahrung.",
          "sentenceEn": "For this leadership position, you need at least three years of professional experience.",
          "options": [
            [
              "a",
              "invention / discovery",
              "Invention is „die Erfindung“ (note the prefix „Erfind-“ vs „Erfahr-“!).",
              "Verwechslung: Invention heißt „die Erfindung“!"
            ],
            [
              "b",
              "experience / practice",
              "Correct: Knowledge/skill gained over time through doing or living („Erfahrung sammeln / machen“).",
              "Richtig: Kenntnisse/Praxis, die man durch eigene Arbeit oder Erlebnisse gewonnen hat."
            ],
            [
              "c",
              "expectation / hope",
              "Expectation is „die Erwartung“.",
              "Expectation heißt „die Erwartung“."
            ],
            [
              "d",
              "explanation / reason",
              "Explanation is „die Erklärung“.",
              "Explanation heißt „die Erklärung“."
            ]
          ],
          "correct": "b",
          "shortDe": "„die Erfahrung“ = experience (Verb-Kollokation: Erfahrungen sammeln).",
          "shortEn": "“die Erfahrung” = experience (usually „Erfahrung sammeln / machen“).",
          "tipDe": "Merke: „Erfahrungen sammeln“ (gain experience) vs. „Erlebnis“ (a single memorable event). Nicht verwechseln mit „Erfindung“ (invention) oder „Erwartung“ (expectation)!",
          "tipEn": "Commonly tested pairs: „Erfahrung“ (cumulative experience), „Erlebnis“ (single event), „Erfindung“ (invention)."
      }),
      meaningItem({
          "num": 14,
          "id": "vm3-14",
          "term": "ausführlich",
          "posDe": "Adjektiv / Adverb",
          "sentenceDe": "Auf der Webseite finden Sie eine ausführliche Beschreibung aller Prüfungsaufgaben.",
          "sentenceEn": "On the website you will find a detailed / comprehensive description of all exam tasks.",
          "options": [
            [
              "a",
              "detailed / thorough",
              "Correct: „ausführlich“ means covering every point carefully without leaving gaps.",
              "Richtig: „ausführlich“ = genau / detailliert / gründlich (Gegenteil: kurz, knapp)."
            ],
            [
              "b",
              "brief / summarized",
              "Brief/concise is „kurz / knapp“ (exact opposite!).",
              "Kurz und knapp ist genau das Gegenteil."
            ],
            [
              "c",
              "clickable / usable",
              "Executable is „ausführbar“ („-bar“ vs „-lich“!).",
              "Achtung Endung: „ausführbar“ (feasible/executable) vs. „ausführlich“ (detailed)!"
            ],
            [
              "d",
              "costly / exclusive",
              "Exclusive/expensive is „exklusiv / teuer“.",
              "Teuer oder exklusiv hat mit „ausführlich“ nichts zu tun."
            ]
          ],
          "correct": "a",
          "shortDe": "„ausführlich“ = detailed / in depth (z. B. ausführlich erklären).",
          "shortEn": "“ausführlich” = detailed / thorough / in full.",
          "tipDe": "Häufiges Wort in Prüfungshinweisen und Kursbeschreibungen: „ausführliche Informationen / ausführlich diskutieren“.",
          "tipEn": "Shows up constantly in course brochures & Reading ads: „ausführliche Beratung“ (detailed consultation)."
      }),
      meaningItem({
          "num": 15,
          "id": "vm3-15",
          "term": "empfehlen",
          "posDe": "Verb",
          "sentenceDe": "Können Sie mir ein gutes zweisprachiges Wörterbuch für die B1-Vorbereitung empfehlen?",
          "sentenceEn": "Can you recommend a good bilingual dictionary for B1 preparation to me?",
          "options": [
            [
              "a",
              "to borrow / lend out",
              "Borrow/lend is „ausleihen / verleihen“.",
              "Ausleihen heißt „ausleihen“."
            ],
            [
              "b",
              "to order / command",
              "Ordering/commanding is „befehlen“ (only one letter off: „befehlen“ vs „empfehlen“!).",
              "Achtung Verwechslung: „befehlen“ = order/command, „empfehlen“ = recommend!"
            ],
            [
              "c",
              "to recommend / suggest",
              "Correct: „jemandem (Dat.) etwas (Akk.) empfehlen“ (Verb stammwechsel: er empfiehlt).",
              "Richtig: „jemandem einen Tipp geben / anraten“ (= to recommend; Nomen: die Empfehlung)."
            ],
            [
              "d",
              "to receive / welcome",
              "Receiving visitors is „empfangen“.",
              "Besuch empfangen heißt „empfangen“."
            ]
          ],
          "correct": "c",
          "shortDe": "„empfehlen (+ Dat.)“ = to recommend (er empfiehlt, hat empfohlen).",
          "shortEn": "“empfehlen” = to recommend (noun: „die Empfehlung“).",
          "tipDe": "Stammformen merken: empfehlen – empfiehlt – empfahl – hat empfohlen! Und in Sprechen Teil 1/3 Gold wert: „Ich kann Ihnen ... empfehlen“.",
          "tipEn": "Notice the stem vowel change: „ich empfehle, du empfiehlst, er empfiehlt, empfohlen“ — don’t confuse with „befehlen“ (order)."
      }),
      meaningItem({
          "num": 16,
          "id": "vm3-16",
          "term": "erwähnen",
          "posDe": "Verb",
          "sentenceDe": "In Ihrem Referat sollten Sie kurz erwähnen, warum erneuerbare Energien so wichtig sind.",
          "sentenceEn": "In your presentation, you should briefly mention why renewable energies are so important.",
          "options": [
            [
              "a",
              "to warn / alert",
              "Warning is „warnen“.",
              "Warnen heißt „warnen“."
            ],
            [
              "b",
              "to choose / pick",
              "Choosing/selecting is „auswählen“ (or „wählen“ — another „wähl-/wähn-“ sound trap!).",
              "Wählen heißt „auswählen“ (ohne „er-“ und mit „l“ statt „n“)!"
            ],
            [
              "c",
              "to wait / pause",
              "Waiting is „warten“.",
              "Warten heißt „to wait“."
            ],
            [
              "d",
              "to mention / note",
              "Correct: „etwas (kurz/nebenbei) erwähnen“ = mention something in speech or writing.",
              "Richtig: „etwas kurz nennen / zur Sprache bringen“ (= to mention)."
            ]
          ],
          "correct": "d",
          "shortDe": "„erwähnen“ = to mention („erwähnenswert“ = worth mentioning).",
          "shortEn": "“erwähnen” = to mention.",
          "tipDe": "Gern genutzt in telc Schreiben & Sprechen Teil 2: „Ich möchte noch erwähnen, dass...“ / „Wie bereits erwähnt...“.",
          "tipEn": "Polite exam connector: „Wie bereits erwähnt...“ (As already mentioned...) / „Ich möchte noch erwähnen, dass...“."
      }),
      meaningItem({
          "num": 17,
          "id": "vm3-17",
          "term": "beweisen",
          "posDe": "Verb",
          "sentenceDe": "Mit dem Zertifikat können Sie offiziell beweisen, dass Sie das B1-Niveau erreicht haben.",
          "sentenceEn": "With the certificate, you can officially prove that you have reached the B1 level.",
          "options": [
            [
              "a",
              "to prove / demonstrate",
              "Correct: From „der Beweis“ (= proof) — to show clearly that something is true.",
              "Richtig: Durch Fakten oder Dokumente zeigen, dass etwas wahr ist (= to prove; Nomen: der Beweis)."
            ],
            [
              "b",
              "to move / shift slowly",
              "Moving is „bewegen“.",
              "Bewegen heißt „to move“."
            ],
            [
              "c",
              "to instruct / direct",
              "Directing/pointing out is „hinweisen / anweisen“.",
              "Hinweisen oder anweisen hat andere Vorsilben."
            ],
            [
              "d",
              "to water / sprinkle",
              "Watering is „gießen / bewässern“.",
              "Gießen heißt „to water“."
            ]
          ],
          "correct": "a",
          "shortDe": "„beweisen“ = to prove (Nomen: der Beweis = proof).",
          "shortEn": "“beweisen” = to prove (noun: „der Beweis“).",
          "tipDe": "Stammformen: beweisen – bewies – hat bewiesen! Verwandt mit „hinweisen auf“ (point out) und „der Ausweis“ (ID card).",
          "tipEn": "Part of a useful root family: „beweisen“ (prove), „hinweisen auf“ (point out), „der Ausweis“ (ID)."
      }),
      meaningItem({
          "num": 18,
          "id": "vm3-18",
          "term": "verantwortlich",
          "posDe": "Adjektiv",
          "sentenceDe": "Frau Becker ist in unserer Firma für das gesamte Ausbildungsprogramm verantwortlich.",
          "sentenceEn": "Ms. Becker is responsible / in charge of the entire training program in our company.",
          "options": [
            [
              "a",
              "sensitive / stressed",
              "Sensitive is „empfindlich / sensibel“.",
              "Empfindlich heißt „sensitive“."
            ],
            [
              "b",
              "responsible / liable",
              "Correct: From „die Verantwortung“ — in charge of or accountable for („verantwortlich sein für + Akk.“).",
              "Richtig: Von „die Verantwortung“ -> zuständig / geradestehen für („verantwortlich für + Akk.“)."
            ],
            [
              "c",
              "written / answerable",
              "Written is „schriftlich“.",
              "Schriftlich heißt „in writing“."
            ],
            [
              "d",
              "acceptable / fair",
              "Acceptable is „akzeptabel / vertretbar“.",
              "Vertretbar heißt „acceptable“."
            ]
          ],
          "correct": "b",
          "shortDe": "„verantwortlich für + Akk.“ = responsible / in charge of.",
          "shortEn": "“verantwortlich für” = responsible for.",
          "tipDe": "Synonym in Firmen: „zuständig für + Akk.“ (in charge of tasks) ≈ „verantwortlich für + Akk.“ (responsible/accountable for).",
          "tipEn": "Remember its preposition: „verantwortlich für + Acc.“ (just like „zuständig für + Acc.“)."
      }),
      meaningItem({
          "num": 19,
          "id": "vm3-19",
          "term": "unabhängig",
          "posDe": "Adjektiv / Adverb",
          "sentenceDe": "Dank eines guten Nebenjobs ist er finanziell unabhängig von seinen Eltern.",
          "sentenceEn": "Thanks to a good part-time job, he is financially independent of his parents.",
          "options": [
            [
              "a",
              "independent / autonomous",
              "Correct: Opposite of „abhängig“ (dependent) — able to manage alone without relying on someone/something.",
              "Richtig: Gegenteil von „abhängig“ -> eigenständig / frei von (Präposition: unabhängig von + Dat.)."
            ],
            [
              "b",
              "unreliable / careless",
              "Unreliable is „unzuverlässig“.",
              "Unzuverlässig heißt „unreliable“."
            ],
            [
              "c",
              "unhappy / depressed",
              "Unhappy is „unglücklich“.",
              "Unglücklich heißt „unhappy“."
            ],
            [
              "d",
              "incomplete / unfinished",
              "Incomplete is „unvollständig“.",
              "Unvollständig heißt „incomplete“."
            ]
          ],
          "correct": "a",
          "shortDe": "„unabhängig (von + Dat.)“ = independent (of).",
          "shortEn": "“unabhängig” = independent (from „abhängen von“).",
          "tipDe": "Prüfungs-Familie: abhängen von (depend on), abhängig sein von (be dependent on), unabhängig sein von (be independent of), unabhängig davon (regardless of that).",
          "tipEn": "Built straight from „abhängen von“: „unabhängig von“ also takes „von + Dative“! „Unabhängig vom Wetter“ = regardless of the weather."
      }),
      meaningItem({
          "num": 20,
          "id": "vm3-20",
          "term": "die Unterstützung",
          "posDe": "Nomen",
          "sentenceDe": "Ohne die tatkräftige Unterstützung meiner Freunde hätte ich den Umzug nie an einem Tag geschafft.",
          "sentenceEn": "Without the active support / help of my friends, I would never have managed the move in one day.",
          "options": [
            [
              "a",
              "censorship / ban",
              "Suppression is „die Unterdrückung“ (close start „Unter-“, very different meaning!).",
              "Vorsicht bei „Unter-“-Nomen! „Unterdrückung“ = suppression, „Unterstützung“ = support/backing!"
            ],
            [
              "b",
              "pause / interruption",
              "Interruption is „die Unterbrechung“.",
              "Unterbrechung heißt „interruption“."
            ],
            [
              "c",
              "support / backing",
              "Correct: From „unterstützen“ (= to support/back) — practical, emotional, or financial help.",
              "Richtig: Von „unterstützen“ -> aktive Hilfe / Beistand / Förderung (= support)."
            ],
            [
              "d",
              "signature / stamp",
              "Signature is „die Unterschrift“.",
              "Unterschrift heißt „signature“."
            ]
          ],
          "correct": "c",
          "shortDe": "„die Unterstützung“ = support / assistance (Verb: unterstützen + Akk.).",
          "shortEn": "“die Unterstützung” = support / backing.",
          "tipDe": "Alle „Unter-“-Nomen im Blick: Unterstützung (support), Unterkunft (lodging), Unterschrift (signature), Unterhaltung (chat/entertainment), Unterbrechung (break/interruption)!",
          "tipEn": "Verb „unterstützen“ is inseparable („Ich unterstütze dich“, no „ge-“ in „hat unterstützt“)!"
      }),
    ],
  },
  {
    id: "vocab-meaning-04",
    orderNumber: 4,
    cefrLevel: "B1",
    testType: "meaning_match",
    titleDe: "B1 Bedeutungen 4 · Meinung, Gefühle & Sachtexte",
    titleEn: "B1 Meaning 4 · Opinions, Character & Reading Core",
    themeDe: "Argumentation, persönliche Eigenschaften & Hinweise im Leseverstehen",
    themeEn: "Expressing opinions, traits & key exam reading terms",
    descriptionDe: "20 zentrale Wörter für Meinungsäußerung, Charakterbeschreibungen und Sachtexte im B1-Leseverstehen.",
    descriptionEn: "20 high-impact B1 words for expressing opinions, feelings, and understanding reading articles.",
    recommendedMinutes: 15,
    passThreshold: 12,
    questions: [
      meaningItem({
          "num": 1,
          "id": "vm4-01",
          "term": "überzeugen",
          "posDe": "Verb",
          "sentenceDe": "Mit ihren klaren Argumenten konnte sie schließlich alle Kollegen von ihrem Plan überzeugen.",
          "sentenceEn": "With her clear arguments, she was finally able to convince all her colleagues of her plan.",
          "options": [
            [
              "a",
              "to exaggerate / overstate",
              "To exaggerate is „übertreiben“ (watch out: both start with „über-“!).",
              "Verwechslung: „übertreiben“ heißt „to exaggerate“, „überzeugen“ heißt „to convince“."
            ],
            [
              "b",
              "to convince / persuade",
              "Correct: „jemanden von etwas überzeugen“ = make someone genuinely agree via good arguments.",
              "Richtig: „jemanden von etwas überzeugen“ (= mit Argumenten auf seine Seite ziehen)."
            ],
            [
              "c",
              "to translate / interpret",
              "To translate is „übersetzen“.",
              "Übersetzen heißt „to translate“."
            ],
            [
              "d",
              "to check / examine",
              "To examine/check is „überprüfen“.",
              "Überprüfen heißt „to check / review“."
            ]
          ],
          "correct": "b",
          "shortDe": "„überzeugen“ = to convince (Adj.: überzeugt = convinced).",
          "shortEn": "“überzeugen” = to convince / persuade.",
          "tipDe": "Achten Sie auf die „über-“-Verben: überzeugen (convince), übertreiben (exaggerate), überprüfen (check), überraschen (surprise).",
          "tipEn": "Also note the common adjective: „Ich bin davon überzeugt“ (= I am convinced of it)."
      }),
      meaningItem({
          "num": 2,
          "id": "vm4-02",
          "term": "der Unterschied (-e)",
          "posDe": "Nomen",
          "sentenceDe": "Welcher Unterschied besteht eigentlich zwischen einem Praktikum und einer Ausbildung?",
          "sentenceEn": "What is actually the difference between an internship and vocational training?",
          "options": [
            [
              "a",
              "decision / ruling",
              "Decision is „die Entscheidung“ (looks close because of „-scheid- / -schied“!).",
              "Verwechslung: „die Entscheidung“ = decision, „der Unterschied“ = difference!"
            ],
            [
              "b",
              "similarity / parallel",
              "Similarity is „die Ähnlichkeit“ (opposite meaning).",
              "Ähnlichkeit ist genau das Gegenteil."
            ],
            [
              "c",
              "difference / distinction",
              "Correct: „der Unterschied“ means what separates two things (= difference).",
              "Richtig: „der Unterschied“ zeigt, worin sich zwei Dinge nicht gleichen (= difference)."
            ],
            [
              "d",
              "farewell / goodbye",
              "Farewell is „der Abschied“ (another „-schied“ noun!).",
              "Farewell heißt „der Abschied“."
            ]
          ],
          "correct": "c",
          "shortDe": "„der Unterschied“ = difference (vs. Entscheidung = decision, Abschied = farewell).",
          "shortEn": "“der Unterschied” = difference.",
          "tipDe": "Drei „-schied/-scheid“-Wörter auseinanderhalten: Unterschied (difference), Entscheidung (decision), Abschied (goodbye).",
          "tipEn": "Keep these similar B1 nouns straight: „Unterschied“ (difference), „Entscheidung“ (decision), „Abschied“ (farewell)."
      }),
      meaningItem({
          "num": 3,
          "id": "vm4-03",
          "term": "der Vorschlag (Vorschläge)",
          "posDe": "Nomen",
          "sentenceDe": "Dein Vorschlag, die Präsentation mit einem kurzen Video zu beginnen, gefällt dem ganzen Team.",
          "sentenceEn": "Your suggestion to start the presentation with a short video pleases the whole team.",
          "options": [
            [
              "a",
              "lecture / talk",
              "Talk/presentation is „der Vortrag“ (note „-trag“ vs „-schlag“!).",
              "Verwechslung: „der Vortrag“ = presentation/talk, „der Vorschlag“ = suggestion."
            ],
            [
              "b",
              "rule / regulation",
              "Regulation is „die Vorschrift“.",
              "Rule/regulation heißt „die Vorschrift“."
            ],
            [
              "c",
              "precaution / warning",
              "Precaution is „die Vorsicht / Vorsorge“.",
              "Vorsicht bedeutet „care / caution“."
            ],
            [
              "d",
              "suggestion / proposal",
              "Correct: From „vorschlagen“ — an idea or proposal offered for discussion.",
              "Richtig: Von „vorschlagen“ -> eine Idee, die man anderen anbietet („einen Vorschlag machen“)."
            ]
          ],
          "correct": "d",
          "shortDe": "„der Vorschlag“ = suggestion / proposal (Verb: vorschlagen).",
          "shortEn": "“der Vorschlag” = suggestion / proposal.",
          "tipDe": "Wichtig fürs Sprechen (Teil 3): „Ich habe einen Vorschlag: ...“ / „Das ist ein guter Vorschlag!“ Nicht mit „Vortrag“ (talk) verwechseln!",
          "tipEn": "Don’t mix up „Vorschlag“ (suggestion), „Vortrag“ (presentation), and „Vertrag“ (contract)!"
      }),
      meaningItem({
          "num": 4,
          "id": "vm4-04",
          "term": "zweifeln",
          "posDe": "Verb",
          "sentenceDe": "Obwohl der Wetterbericht Sonne verspricht, zweifle ich ein bisschen daran, ob es wirklich trocken bleibt.",
          "sentenceEn": "Although the weather forecast promises sun, I doubt a little whether it will really stay dry.",
          "options": [
            [
              "a",
              "to doubt / question",
              "Correct: „zweifeln (an + Dat.)“ means to feel uncertain or not fully believe something.",
              "Richtig: „zweifeln“ bedeutet, unsicher sein und etwas nicht ganz glauben (= to doubt)."
            ],
            [
              "b",
              "to despair / give up",
              "Despair is „verzweifeln“ (stronger emotion!).",
              "„verzweifeln“ ist stärker (= völlig die Hoffnung verlieren)."
            ],
            [
              "c",
              "to hesitate / pause",
              "Hesitate is „zögern“.",
              "Zögern heißt „to hesitate“."
            ],
            [
              "d",
              "to divide / split",
              "Divide in two is „halbieren / teilen“.",
              "„zwei“ steckt historisch im Wort (= zwischen zwei Möglichkeiten schwanken), aber es heißt „to doubt“."
            ]
          ],
          "correct": "a",
          "shortDe": "„zweifeln“ = to doubt (zweifellos = without doubt).",
          "shortEn": "“zweifeln” = to doubt / be unsure.",
          "tipDe": "Starke Wortfamilie: „der Zweifel“ (doubt), „zweifeln an“ (doubt), „zweifellos / ohne Zweifel“ (undoubtedly).",
          "tipEn": "Useful B1 family: „ohne Zweifel“ (without doubt), „ich zweifle daran“ (I doubt it)."
      }),
      meaningItem({
          "num": 5,
          "id": "vm4-05",
          "term": "das Gymnasium (Gymnasien)",
          "posDe": "Nomen",
          "sentenceDe": "Nach der Grundschule hat sich unsere Tochter für ein sprachliches Gymnasium angemeldet.",
          "sentenceEn": "After elementary school, our daughter registered for an academic high school / grammar school specializing in languages.",
          "options": [
            [
              "a",
              "sports gym / fitness center",
              "Huge false friend! Fitness gym is „das Fitnessstudio“, and a school sports hall is „die Turnhalle“!",
              "Klassischer falscher Freund! Zum Sport geht man ins „Fitnessstudio“ oder in die „Turnhalle“!"
            ],
            [
              "b",
              "university / college campus",
              "University is „die Universität / Hochschule“.",
              "Universität kommt erst nach dem Abitur."
            ],
            [
              "c",
              "academic school / high school",
              "Correct: In Germany, Austria & Switzerland, „Gymnasium“ is the university-track secondary school.",
              "Richtig: Höhere weiterführende Schule (meist bis zum Abitur / zur Matura)."
            ],
            [
              "d",
              "preschool / day care center",
              "Preschool is „der Kindergarten“.",
              "Vorschule heißt „Kindergarten“."
            ]
          ],
          "correct": "c",
          "shortDe": "„das Gymnasium“ = academic high school / grammar school (Sport-Gym = Fitnessstudio).",
          "shortEn": "“das Gymnasium” = academic secondary school (never sports gym!).",
          "tipDe": "Der wahrscheinlich bekannteste falsche Freund im Themenbereich Schule & Sport: Gymnasium = school (grades 5–12/13); Gym = Fitnessstudio / Turnhalle!",
          "tipEn": "Never confuse „Gymnasium“ (academic high school leading to Abitur) with English “gym” („Fitnessstudio“ / „Sporthalle“)!"
      }),
      meaningItem({
          "num": 6,
          "id": "vm4-06",
          "term": "sensibel",
          "posDe": "Adjektiv",
          "sentenceDe": "Man sollte bei Kritik vorsichtig sprechen, weil Lukas sehr sensibel auf negative Bemerkungen reagiert.",
          "sentenceEn": "One should speak carefully when giving criticism because Lukas reacts very sensitively to negative remarks.",
          "options": [
            [
              "a",
              "sensible / practical",
              "Classic false friend! English \"sensible\" is „vernünftig“, NEVER „sensibel“!",
              "Klassischer falscher Freund! Englisch „sensible“ heißt auf Deutsch „vernünftig“, nie „sensibel“!"
            ],
            [
              "b",
              "sensitive / delicate",
              "Correct: „sensibel“ = emotionally sensitive, delicate, or fragile (also „sensible Daten“ = sensitive data!).",
              "Richtig: „sensibel“ bedeutet „feinfühlig / empfindlich / verletzlich“ (= sensitive)."
            ],
            [
              "c",
              "strict / uncompromising",
              "Strict is „streng“.",
              "Streng heißt „strict“."
            ],
            [
              "d",
              "rude / inconsiderate",
              "Impolite is „unhöflich“.",
              "Unhöflich heißt „rude“."
            ]
          ],
          "correct": "b",
          "shortDe": "„sensibel“ = sensitive (NIE sensible = vernünftig!).",
          "shortEn": "“sensibel” = sensitive (English “sensible” = „vernünftig“!).",
          "tipDe": "Das Zwillings-Paar gegen falsche Freunde: sensibel = sensitive; vernünftig = sensible!",
          "tipEn": "Flip the English trap in your head: „sensibel“ = sensitive; „vernünftig“ = sensible.",
          "contrast": [
            [
              "sensitive (emotion / skin / data)",
              "sensibel",
              "Nach der Krankheit hat sie sehr sensibel reagiert."
            ],
            [
              "sensible / reasonable (mind)",
              "vernünftig",
              "Das ist eine sehr vernünftige Entscheidung."
            ]
          ]
      }),
      meaningItem({
          "num": 7,
          "id": "vm4-07",
          "term": "vernünftig",
          "posDe": "Adjektiv / Adverb",
          "sentenceDe": "Es wäre wirklich vernünftig, vor dem Kauf der alten Waschmaschine noch einen Experten zu fragen.",
          "sentenceEn": "It would really be sensible / reasonable to ask an expert before buying the old washing machine.",
          "options": [
            [
              "a",
              "sensible / reasonable",
              "Correct: Built from „die Vernunft“ (reason/common sense) — rational, sensible, practical.",
              "Richtig: Von „die Vernunft“ -> klug / realistisch / mit Verstand (= sensible / reasonable)."
            ],
            [
              "b",
              "pointless / useless",
              "Pointless is „sinnlos / unnötig“.",
              "Sinnlos ist genau das Gegenteil."
            ],
            [
              "c",
              "emotional / dramatic",
              "Emotional/sensitive is „sensibel / emotional“.",
              "Gefühlvoll/emotional wäre „sensibel“."
            ],
            [
              "d",
              "suspicious / cheap",
              "Cheap is „billig“.",
              "Billig heißt „cheap“."
            ]
          ],
          "correct": "a",
          "shortDe": "„vernünftig“ = sensible / reasonable (von „die Vernunft“).",
          "shortEn": "“vernünftig” = sensible / reasonable.",
          "tipDe": "„Sei doch vernünftig!“ = Be reasonable! Wird sehr oft in Diskussionen (Sprechen Teil 2/3) eingesetzt, um eine praktische Idee zu loben.",
          "tipEn": "Great Speaking phrase: „Das klingt sehr vernünftig!“ (= That sounds very sensible/reasonable!)."
      }),
      meaningItem({
          "num": 8,
          "id": "vm4-08",
          "term": "enttäuscht",
          "posDe": "Adjektiv",
          "sentenceDe": "Nachdem wir so lange auf das Konzert gewartet hatten, waren wir von dem kurzen Auftritt leider ziemlich enttäuscht.",
          "sentenceEn": "After waiting so long for the concert, we were unfortunately quite disappointed with the short performance.",
          "options": [
            [
              "a",
              "thrilled / delighted",
              "Delighted is „begeistert“ (exact opposite emotion!).",
              "Begeistert ist genau das Gegenteil!"
            ],
            [
              "b",
              "exchanged / swapped",
              "Exchanged is „umgetauscht“ (watch out: „tauschen“ [swap] vs „täuschen“ [deceive] -> „enttäuschen“ [disappoint]!).",
              "Achtung Verwechslung: „umgetauscht“ (mit au) = exchanged; „enttäuscht“ (mit äu) = disappointed!"
            ],
            [
              "c",
              "disappointed / let down",
              "Correct: „enttäuscht sein von + Dativ“ = feeling let down because expectations weren’t met.",
              "Richtig: „enttäuscht sein von + Dativ“ = unglücklich, weil es schlechter war als erwartet (= disappointed)."
            ],
            [
              "d",
              "confused / uncertain",
              "Confused is „verwirrt“.",
              "Verwirrt heißt „confused“."
            ]
          ],
          "correct": "c",
          "shortDe": "„enttäuscht (von + Dat.)“ = disappointed (vs. umgetauscht = exchanged).",
          "shortEn": "“enttäuscht” = disappointed.",
          "tipDe": "Prüfungs-Präposition dazu: „enttäuscht von + Dativ“ (oder „über + Akk.“); Nomen: „die Enttäuschung“ (disappointment).",
          "tipEn": "Keep spelling sharp: „täusch-“ (deceive -> enttäuscht = disappointed) vs. „tausch-“ (swap -> umtauschen = exchange a purchase)."
      }),
      meaningItem({
          "num": 9,
          "id": "vm4-09",
          "term": "begeistert",
          "posDe": "Adjektiv",
          "sentenceDe": "Meine Eltern waren nach ihrer Reise nach Südtirol von den Bergen und dem Essen total begeistert.",
          "sentenceEn": "After their trip to South Tyrol, my parents were totally enthusiastic / thrilled about the mountains and the food.",
          "options": [
            [
              "a",
              "haunted / scared",
              "Don’t be fooled by „Geist“ (spirit/ghost)! „begeistert“ means inspired / thrilled / enthusiastic!",
              "Lassen Sie sich nicht von „Geist“ täuschen! „begeistert“ heißt hellauf froh / enthusiastic!"
            ],
            [
              "b",
              "exhausted / tired",
              "Exhausted is „erschöpft“.",
              "Erschöpft heißt „exhausted“."
            ],
            [
              "c",
              "thrilled / excited",
              "Correct: „begeistert sein von + Dativ“ means deeply impressed and full of enthusiasm.",
              "Richtig: „begeistert sein von + Dativ“ = sehr beeindruckt und voller Freude (= enthusiastic)."
            ],
            [
              "d",
              "careless / distracted",
              "Absent-minded is „abwesend / geistesabwesend“.",
              "Geistesabwesend heißt „absent-minded“."
            ]
          ],
          "correct": "c",
          "shortDe": "„begeistert (von + Dat.)“ = thrilled / enthusiastic (Nomen: Begeisterung).",
          "shortEn": "“begeistert” = enthusiastic / thrilled (with „von + Dat.“).",
          "tipDe": "Genau wie sein Gegenteil „enttäuscht“ benutzt „begeistert“ oft „von + Dativ“: „Ich bin von dem Film begeistert!“",
          "tipEn": "Great pair for B1 reviews and speaking: „begeistert von + Dat.“ (thrilled about) ↔ „enttäuscht von + Dat.“ (disappointed with)."
      }),
      meaningItem({
          "num": 10,
          "id": "vm4-10",
          "term": "neugierig",
          "posDe": "Adjektiv",
          "sentenceDe": "Weil alle Kollegen so geheimnisvoll lächelten, wurde ich natürlich sofort neugierig.",
          "sentenceEn": "Because all the colleagues smiled so mysteriously, I naturally became curious right away.",
          "options": [
            [
              "a",
              "greedy / tight-fisted",
              "Greedy is „gierig“ (by itself!), whereas „neu + gierig“ = eager for new information = curious!",
              "„gierig“ allein heißt greedy, aber „NEUgierig“ bedeutet wissbegierig / curious!"
            ],
            [
              "b",
              "brand new / spotless",
              "Brand new is „nagelneu“.",
              "Nagelneu heißt „brand new“."
            ],
            [
              "c",
              "envious / resentful",
              "Envious is „neidisch“ (sound-alike: „neidisch“ vs „neugierig“!).",
              "Verwechslung: „neidisch“ = envious/jealous, „neugierig“ = curious!"
            ],
            [
              "d",
              "curious / inquisitive",
              "Correct: Wanting eagerly to find out what is going on or learn something new.",
              "Richtig: „neugierig (auf + Akk.)“ = interessiert herauszufinden, was passiert (= curious)."
            ]
          ],
          "correct": "d",
          "shortDe": "„neugierig (auf + Akk.)“ = curious (nicht „neidisch“ = envious!).",
          "shortEn": "“neugierig” = curious / inquisitive.",
          "tipDe": "„neugierig“ (curious — „Ich bin neugierig auf deine Geschichte“) vs. „neidisch“ (envious/jealous — „neidisch auf seinen Erfolg“) — beide brauchen „auf + Akk.“!",
          "tipEn": "Two distinct feelings sharing „auf + Acc.“: „neugierig auf“ (curious about) vs. „neidisch auf“ (jealous/envious of)."
      }),
      meaningItem({
          "num": 11,
          "id": "vm4-11",
          "term": "geduldig",
          "posDe": "Adjektiv",
          "sentenceDe": "Unsere Fahrlehrerin erklärt jeden Schritt zehnmal in Ruhe – sie ist unglaublich geduldig.",
          "sentenceEn": "Our driving instructor explains every step calmly ten times — she is unbelievably patient.",
          "options": [
            [
              "a",
              "patient / calm",
              "Correct: From „die Geduld“ (= patience) — calm without getting angry during waits or mistakes.",
              "Richtig: Von „die Geduld“ (= patience) -> ruhig und gelassen bleiben (Gegenteil: ungeduldig)."
            ],
            [
              "b",
              "indebted / owing",
              "In debt / guilty is „schuldig / verschuldet“ (note visual mix-up: „Schuld“ vs „Geduld“!).",
              "Achtung Reim-Falle: „schuldig“ = guilty/owing, „geduldig“ = patient!"
            ],
            [
              "c",
              "generous / kind",
              "Generous is „großzügig“.",
              "Großzügig heißt „generous“."
            ],
            [
              "d",
              "impatient / hasty",
              "Impatient is „ungeduldig“ (opposite).",
              "Ungeduldig ist das Gegenteil."
            ]
          ],
          "correct": "a",
          "shortDe": "„geduldig“ = patient (Nomen: die Geduld, Gegenteil: ungeduldig).",
          "shortEn": "“geduldig” = patient (noun: „die Geduld“).",
          "tipDe": "Wortfamilie rund um die Ruhe: die Geduld (patience), geduldig (patient), ungeduldig (impatient), Geduld haben / verlieren.",
          "tipEn": "Notice the root contrast: „Geduld“ (patience -> „geduldig“) vs. „Schuld“ (guilt/debt -> „schuldig“)!"
      }),
      meaningItem({
          "num": 12,
          "id": "vm4-12",
          "term": "höflich",
          "posDe": "Adjektiv / Adverb",
          "sentenceDe": "Auch bei einer Reklamation sollte man in einer E-Mail immer sachlich und höflich bleiben.",
          "sentenceEn": "Even when making a complaint, one should always stay objective and polite in an email.",
          "options": [
            [
              "a",
              "hopeful / upbeat",
              "Hopeful is „hoffnungsvoll“ (don’t confuse „hoffen“ with „höflich“!).",
              "Nicht mit „hoffnungsvoll“ verwechseln – „höflich“ kommt historisch vom „Hof“ (gute Manieren)!"
            ],
            [
              "b",
              "helpful / useful",
              "Helpful is „hilfsbereit“ (another frequent look-alike in B1 character descriptions!).",
              "Verwechslung: Helpful heißt „hilfsbereit“, „höflich“ heißt polite!"
            ],
            [
              "c",
              "honest / direct",
              "Honest is „ehrlich“.",
              "Honest heißt „ehrlich“."
            ],
            [
              "d",
              "polite / courteous",
              "Correct: Having good manners, speaking respectfully („Siezen“, „Bitte“, „Danke“).",
              "Richtig: Gute Umgangsformen haben / respektvoll sein (= polite; Gegenteil: unhöflich)."
            ]
          ],
          "correct": "d",
          "shortDe": "„höflich“ = polite / courteous (vs. hilfsbereit = helpful, ehrlich = honest).",
          "shortEn": "“höflich” = polite / courteous.",
          "tipDe": "Drei positive Charaktereigenschaften sauber trennen: höflich (polite), hilfsbereit (helpful), ehrlich (honest)!",
          "tipEn": "Separate three common B1 character adjectives: „höflich“ (polite), „hilfsbereit“ (helpful), „ehrlich“ (honest)."
      }),
      meaningItem({
          "num": 13,
          "id": "vm4-13",
          "term": "das Verständnis",
          "posDe": "Nomen",
          "sentenceDe": "Vielen Dank im Voraus für Ihr Verständnis wegen der kurzen Bauarbeiten im Flur!",
          "sentenceEn": "Thank you very much in advance for your understanding regarding the brief construction work in the hallway!",
          "options": [
            [
              "a",
              "sympathy / understanding",
              "Correct: Covers both intellectual grasp („Leseverständnis“) and empathy/patience („Verständnis zeigen/haben“).",
              "Richtig: Empathie und Nachsicht („Verständnis für die Lage haben“) sowie geistiges Verstehen („Hörverständnis“)."
            ],
            [
              "b",
              "misunderstanding / error",
              "Misunderstanding is „das Missverständnis“.",
              "Misunderstanding heißt „das Missverständnis“."
            ],
            [
              "c",
              "apology / formal excuse",
              "Excuse/apology is „die Entschuldigung“.",
              "Entschuldigung heißt „apology“."
            ],
            [
              "d",
              "consent / signed approval",
              "Consent is „die Zustimmung / Einverständnis“.",
              "Consent heißt „Zustimmung / Einverständnis“."
            ]
          ],
          "correct": "a",
          "shortDe": "„das Verständnis“ = understanding / sympathy (z. B. „Ich bitte um Ihr Verständnis“).",
          "shortEn": "“das Verständnis” = understanding / sympathy.",
          "tipDe": "Unterschied bei den Verwandten: „das Verständnis“ = sympathy/comprehension („um Verständnis bitten“); „das Einverständnis“ = consent/permission; „das Missverständnis“ = misunderstanding!",
          "tipEn": "Great B1 email family: „das Verständnis“ (understanding/empathy), „das Einverständnis“ (consent), „das Missverständnis“ (misunderstanding)."
      }),
      meaningItem({
          "num": 14,
          "id": "vm4-14",
          "term": "der Zusammenhang (Zusammenhänge)",
          "posDe": "Nomen",
          "sentenceDe": "Wissenschaftler untersuchen den genauen Zusammenhang zwischen ausreichendem Schlaf und der Lernfähigkeit.",
          "sentenceEn": "Scientists are investigating the exact connection / link between sufficient sleep and learning ability.",
          "options": [
            [
              "a",
              "summary / overview",
              "Summary is „die Zusammenfassung“ (frequently confused with „Zusammenhang“!).",
              "Klassische Verwechslung: „Zusammenfassung“ = summary, „Zusammenhang“ = connection / context!"
            ],
            [
              "b",
              "teamwork / union",
              "Teamwork is „die Zusammenarbeit“.",
              "Teamwork heißt „die Zusammenarbeit“."
            ],
            [
              "c",
              "connection / context",
              "Correct: Shows how two things link together OR the surrounding context („in diesem Zusammenhang“).",
              "Richtig: Logische Verbindung zwischen zwei Dingen („zwischen A und B“) oder Kontext („in diesem Zusammenhang“)."
            ],
            [
              "d",
              "collision / crash",
              "Collision is „der Zusammenstoß“.",
              "Kollision heißt „der Zusammenstoß“."
            ]
          ],
          "correct": "c",
          "shortDe": "„der Zusammenhang“ = connection / context (vs. Zusammenfassung = summary!).",
          "shortEn": "“der Zusammenhang” = connection / link / context.",
          "tipDe": "Die großen „Zusammen-“-Wörter: Zusammenhang (context/connection), Zusammenfassung (summary), Zusammenarbeit (cooperation)!",
          "tipEn": "Keep three B1 Reading heavyweight nouns distinct: „Zusammenhang“ (connection/context), „Zusammenfassung“ (summary), „Zusammenarbeit“ (cooperation)."
      }),
      meaningItem({
          "num": 15,
          "id": "vm4-15",
          "term": "die Gelegenheit (-en)",
          "posDe": "Nomen",
          "sentenceDe": "Während meines Praktikums in München hatte ich endlich die Gelegenheit, jeden Tag Deutsch zu sprechen.",
          "sentenceEn": "During my internship in Munich, I finally had the opportunity / chance to speak German every day.",
          "options": [
            [
              "a",
              "vicinity / district",
              "Vicinity/area is „die Gegend / Umgebung“ (both contain „geg-“, frequent visual trap!).",
              "Verwechslung wegen ähnlicher Buchstaben: „die Gegend“ = area/neighborhood, „Gelegenheit“ = opportunity!"
            ],
            [
              "b",
              "event / celebration",
              "Event is „die Veranstaltung“.",
              "Event heißt „Veranstaltung“."
            ],
            [
              "c",
              "chance / opportunity",
              "Correct: „die Gelegenheit nutzen / bei Gelegenheit“ = a favorable chance or occasion to do something.",
              "Richtig: Eine passende Chance („die Gelegenheit nutzen / bei Gelegenheit“ = when the chance arises)."
            ],
            [
              "d",
              "distance / interval",
              "Distance is „die Entfernung“.",
              "Entfernung heißt „distance“."
            ]
          ],
          "correct": "c",
          "shortDe": "„die Gelegenheit“ = opportunity / chance (Gegend = area/region!).",
          "shortEn": "“die Gelegenheit” = opportunity / occasion.",
          "tipDe": "Nützliche Redewendungen: „die Gelegenheit nutzen“ (seize the opportunity), „bei Gelegenheit“ (whenever you get a chance). Und „gelegentlich“ = occasionally!",
          "tipEn": "Note how „Gelegenheit“ = opportunity, while adjective „gelegentlich“ = occasionally!"
      }),
      meaningItem({
          "num": 16,
          "id": "vm4-16",
          "term": "zutreffen",
          "posDe": "Verb",
          "sentenceDe": "Kreuzen Sie im Formular bitte an, welche Aussagen auf Ihre persönliche Situation zutreffen.",
          "sentenceEn": "On the form, please check which statements apply to / are true for your personal situation.",
          "options": [
            [
              "a",
              "to arrive / show up",
              "Arriving on time is „rechtzeitig ankommen / eintreffen“.",
              "Ankommen wäre „eintreffen“."
            ],
            [
              "b",
              "to occur / happen",
              "Happening unexpectedly is „passieren / geschehen“.",
              "Plötzlich passieren ist „passieren“."
            ],
            [
              "c",
              "to clash / disagree",
              "Disagreeing is „widersprechen“.",
              "Widersprechen heißt „to disagree“."
            ],
            [
              "d",
              "to apply / be true",
              "Correct: Standard phrase in surveys, exams & instructions: „zutreffen auf“ (= be applicable / true; „Zutreffendes ankreuzen“).",
              "Richtig: Offizielle Formular- und Prüfungsformel: „etwas trifft auf jemanden zu“ (= gilt / stimmt für diese Person)."
            ]
          ],
          "correct": "d",
          "shortDe": "„zutreffen (auf + Akk.)“ = to apply / be true for („Zutreffendes ankreuzen“).",
          "shortEn": "“zutreffen” = to apply / be true / accurate.",
          "tipDe": "Begegnet Ihnen auf fast jedem deutschen Formular: „Bitte kreuzen Sie Zutreffendes an!“ (= Please tick whatever applies!).",
          "tipEn": "Seen on almost every German bureaucratic form & B1 test instruction: „Zutreffendes ankreuzen“ = Check all that apply!"
      }),
      meaningItem({
          "num": 17,
          "id": "vm4-17",
          "term": "bemerken",
          "posDe": "Verb",
          "sentenceDe": "Erst als ich an der Kasse zahlen wollte, bemerkte ich, dass mein Geldbeutel fehlte.",
          "sentenceEn": "Only when I wanted to pay at the checkout did I notice / realize that my wallet was missing.",
          "options": [
            [
              "a",
              "to memorize / recall",
              "Don’t confuse! „sich etwas merken“ = memorize/keep in mind; „etwas bemerken“ = notice/become aware of!",
              "Wichtiger Unterschied! „sich merken“ = im Kopf behalten (remember); „bemerken“ = entdecken/wahrnehmen (notice)!"
            ],
            [
              "b",
              "to notice / spot",
              "Correct: Becoming aware of a detail, change, or mistake (synonym: „merken“ without „sich“!).",
              "Richtig: Wahrnehmen / erkennen, dass etwas anders ist oder fehlt (= notice / spot)."
            ],
            [
              "c",
              "to mark / underline",
              "Highlighting is „markieren“.",
              "Markieren heißt „markieren“."
            ],
            [
              "d",
              "to grade / evaluate",
              "Grading/evaluating is „bewerten“.",
              "Bewerten heißt „evaluate / grade“."
            ]
          ],
          "correct": "b",
          "shortDe": "„bemerken“ = to notice / realize (vs. sich merken = remember!).",
          "shortEn": "“bemerken” = to notice / realize (vs. „sich merken“ = memorize).",
          "tipDe": "Spannende Verb-Familie: „merken“ / „bemerken“ = notice („Ich habe den Fehler bemerkt“); aber reflexiv „sich (Dat.) etwas merken“ = remember/memorize („Merk dir diese Nummer!“)!",
          "tipEn": "Check for reflexive „sich“: „etwas (be)merken“ = notice/realize; „sich (Dat.) etwas merken“ = memorize/remember!",
          "contrast": [
            [
              "to notice / realize",
              "bemerken / merken",
              "Hast du bemerkt, dass das Fenster offen war?"
            ],
            [
              "to remember / memorize",
              "sich (Dat.) merken",
              "Ich kann mir Telefonnummern nur schwer merken."
            ]
          ]
      }),
      meaningItem({
          "num": 18,
          "id": "vm4-18",
          "term": "selten",
          "posDe": "Adverb / Adjektiv",
          "sentenceDe": "Seit wir ein eigenes Haus haben, fahren wir im Urlaub nur noch selten ins Ausland.",
          "sentenceEn": "Since we got our own house, we only rarely go abroad on vacation.",
          "options": [
            [
              "a",
              "rarely / seldom",
              "Correct: Opposite of „oft / häufig“ (frequently) — both adverb (\"rarely\") and adjective (\"eine seltene Pflanze\").",
              "Richtig: Gegenteil von „oft / häufig“ — „wenige Male“ (= rarely) oder „rar“ (= rare)."
            ],
            [
              "b",
              "odd / unusual",
              "Visual trap! Strange/unusual is „seltsam“ (with „-sam“!), whereas „selten“ = rarely/rare!",
              "Riesige B1-Falle! „seltsam“ = strange/weird, aber „selten“ = rarely/seldom!"
            ],
            [
              "c",
              "since / back then",
              "Since is „seit(dem)“.",
              "Seitdem heißt „since“."
            ],
            [
              "d",
              "promptly / fast",
              "Immediately is „sofort“.",
              "Sofort heißt „immediately“."
            ]
          ],
          "correct": "a",
          "shortDe": "„selten“ = rarely / seldom (vs. seltsam = strange/odd!).",
          "shortEn": "“selten” = rarely / seldom (not „seltsam“ = strange!).",
          "tipDe": "Sehr beliebter Leseverstehen-Test: Häufigkeitswörter im Vergleich (nie → selten → manchmal → oft/häufig → meistens → immer). Nicht mit „seltsam“ (= strange) verwechseln!",
          "tipEn": "Frequency scale: nie < selten < manchmal < oft/häufig < meistens < immer. Keep „selten“ (rarely) apart from „seltsam“ (strange)!"
      }),
      meaningItem({
          "num": 19,
          "id": "vm4-19",
          "term": "zufrieden",
          "posDe": "Adjektiv",
          "sentenceDe": "Die Kunden waren mit dem freundlichen Service und der Qualität der Produkte sehr zufrieden.",
          "sentenceEn": "The customers were very satisfied / pleased with the friendly service and the quality of the products.",
          "options": [
            [
              "a",
              "random / accidental",
              "By chance is „zufällig“ (starts with „zuf-“, big confusion risk!).",
              "Verwechslung mit „zufällig“ (= accidental/by chance)!"
            ],
            [
              "b",
              "peaceful / calm",
              "Peaceful is „friedlich“ (notice „Frieden“ = peace is inside „zufrieden“!).",
              "Friedlich heißt „friedlich“; mit „zu-“ heißt es „zufrieden“ (satisfied)!"
            ],
            [
              "c",
              "satisfied / content",
              "Correct: Expresses contentment/satisfaction („zufrieden sein mit + Dat.“).",
              "Richtig: „zufrieden (mit + Dat.)“ = glücklich über ein Ergebnis / zufrieden gestellt."
            ],
            [
              "d",
              "annoyed / upset",
              "Frustrated/dissatisfied is „unzufrieden / enttäuscht“.",
              "Unzufrieden ist das Gegenteil."
            ]
          ],
          "correct": "c",
          "shortDe": "„zufrieden“ = satisfied / pleased (Gegenteil: unzufrieden).",
          "shortEn": "“zufrieden” = satisfied / content.",
          "tipDe": "Merkhilfe gegen Verwechslungen: „zuFRIEDen“ (inner peace -> satisfied); „zuFÄLLig“ (falls by chance -> accidental); „zuverLÄSSig“ (can rely -> reliable).",
          "tipEn": "Three „zu-“ adjectives learners mix up: „zufrieden“ (satisfied), „zufällig“ (accidental), „zuverlässig“ (reliable)."
      }),
      meaningItem({
          "num": 20,
          "id": "vm4-20",
          "term": "der Hinweis (-e)",
          "posDe": "Nomen",
          "sentenceDe": "Bitte lesen Sie vor der Prüfung alle Hinweise auf dem Aufgabenblatt genau durch.",
          "sentenceEn": "Before the exam, please read all the instructions/notices on the question sheet carefully.",
          "options": [
            [
              "a",
              "notice / hint",
              "Correct: „der Hinweis“ refers to a helpful note, tip, or official instruction.",
              "Richtig: „der Hinweis“ bedeutet Tipp, Information oder wichtige Anweisung."
            ],
            [
              "b",
              "proof / verdict",
              "Proof corresponds to „der Beweis“.",
              "„Proof“ heißt auf Deutsch „der Beweis“."
            ],
            [
              "c",
              "secret / trick",
              "Secret corresponds to „das Geheimnis“.",
              "„Secret“ entspricht „das Geheimnis“."
            ],
            [
              "d",
              "error / flaw",
              "Mistake corresponds to „der Fehler“.",
              "„Mistake“ heißt auf Deutsch „der Fehler“."
            ]
          ],
          "correct": "a",
          "shortDe": "„der Hinweis“ = notice / hint / instruction.",
          "shortEn": "“der Hinweis” = notice / tip / instruction.",
          "tipDe": "Wichtig in Prüfungstexten: „Hinweis“ ist eine Information oder ein wichtiger Ratschlag, während „Beweis“ proof bedeutet.",
          "tipEn": "Common in telc reading & notices: „Hinweis“ = notice/tip/instruction (don’t confuse with „Beweis“ = proof)."
      }),
    ],
  },
  {
    id: "vocab-meaning-05",
    orderNumber: 5,
    cefrLevel: "B1",
    testType: "meaning_match",
    titleDe: "B1 Bedeutungen 5 · Wichtige Prüfungsverben",
    titleEn: "B1 Meaning 5 · High-Frequency Exam Verbs",
    themeDe: "Termine absagen, bestätigen, ablehnen, begründen & prüfen",
    themeEn: "Canceling, confirming, rejecting, explaining & evaluating",
    descriptionDe: "20 unverzichtbare B1-Verben, die in E-Mails (Schreiben), Lesetexten und Hördialogen ständig vorkommen.",
    descriptionEn: "20 indispensable B1 action verbs used across formal emails, reading texts, and listening dialogues.",
    recommendedMinutes: 15,
    passThreshold: 12,
    questions: [
      meaningItem({
          "num": 1,
          "id": "vm5-01",
          "term": "absagen",
          "posDe": "Verb",
          "sentenceDe": "Leider muss ich unseren Termin morgen wegen einer starken Erkältung absagen.",
          "sentenceEn": "Unfortunately I have to cancel our appointment tomorrow due to a bad cold.",
          "options": [
            [
              "a",
              "to accept / agree to",
              "To accept or agree corresponds to „zusagen“ or „annehmen“.",
              "„To accept“ entspricht „zusagen“ oder „annehmen“."
            ],
            [
              "b",
              "to postpone / delay",
              "To postpone corresponds to „verschieben“.",
              "„To postpone“ heißt auf Deutsch „verschieben“."
            ],
            [
              "c",
              "to cancel / call off",
              "Correct: „absagen“ means to cancel a planned appointment, event, or invitation.",
              "Richtig: „absagen“ heißt, einen Termin oder eine Einladung abzubestellen."
            ],
            [
              "d",
              "to confirm / verify",
              "To confirm corresponds to „bestätigen“.",
              "„To confirm“ bedeutet „bestätigen“."
            ]
          ],
          "correct": "c",
          "shortDe": "„absagen“ = to cancel / call off.",
          "shortEn": "“absagen” = to cancel (an appointment or event).",
          "tipDe": "Gegenteilpaar in E-Mails: „zusagen“ (= accept/confirm attendance) vs. „absagen“ (= cancel) vs. „verschieben“ (= reschedule).",
          "tipEn": "Essential email pair: „absagen“ = to cancel; „zusagen“ = to accept; „verschieben“ = to postpone."
      }),
      meaningItem({
          "num": 2,
          "id": "vm5-02",
          "term": "verschieben",
          "posDe": "Verb",
          "sentenceDe": "Könnten wir das Treffen bitte auf Freitag nachmittag verschieben?",
          "sentenceEn": "Could we please postpone/move the meeting to Friday afternoon?",
          "options": [
            [
              "a",
              "to cancel / call off",
              "To cancel corresponds to „absagen“.",
              "„To cancel“ heißt „absagen“."
            ],
            [
              "b",
              "to postpone / reschedule",
              "Correct: „verschieben auf“ moves an appointment to a later date or time.",
              "Richtig: „verschieben auf“ verlegt einen Termin auf einen späteren Zeitpunkt."
            ],
            [
              "c",
              "to forget / overlook",
              "To miss an appointment corresponds to „verpassen“.",
              "„To miss“ entspricht „verpassen“."
            ],
            [
              "d",
              "to prepare / organize",
              "To prepare corresponds to „vorbereiten“.",
              "„To prepare“ heißt „vorbereiten“."
            ]
          ],
          "correct": "b",
          "shortDe": "„verschieben“ = to postpone / reschedule.",
          "shortEn": "“verschieben” = to postpone / reschedule.",
          "tipDe": "Wichtige Formel für telc Schreiben: „einen Termin auf nächsten Montag verschieben“.",
          "tipEn": "Key B1 writing phrase: „einen Termin auf [day] verschieben“ = to reschedule an appointment to [day]."
      }),
      meaningItem({
          "num": 3,
          "id": "vm5-03",
          "term": "bestätigen",
          "posDe": "Verb",
          "sentenceDe": "Bitte bestätigen Sie Ihre Teilnahme bis spätestens Mittwoch per E-Mail.",
          "sentenceEn": "Please confirm your participation by email by Wednesday at the latest.",
          "options": [
            [
              "a",
              "to cancel / decline",
              "To decline corresponds to „ablehnen“ or „absagen“.",
              "„To decline“ heißt „ablehnen“ oder „absagen“."
            ],
            [
              "b",
              "to repeat / say again",
              "To repeat corresponds to „wiederholen“.",
              "„To repeat“ bedeutet „wiederholen“."
            ],
            [
              "c",
              "to change / modify",
              "To change corresponds to „ändern“.",
              "„To change“ entspricht „ändern“."
            ],
            [
              "d",
              "to confirm / verify",
              "Correct: „bestätigen“ means to formally confirm receipt, booking, or attendance.",
              "Richtig: „bestätigen“ heißt, etwas verbindlich zusagen oder rückmelden."
            ]
          ],
          "correct": "d",
          "shortDe": "„bestätigen“ = to confirm.",
          "shortEn": "“bestätigen” = to confirm.",
          "tipDe": "Substantiv dazu: „die Bestätigung“ (z. B. Anmeldebestätigung / Buchungsbestätigung).",
          "tipEn": "Related noun: „die Bestätigung“ (= confirmation, often on train tickets and hotel emails)."
      }),
      meaningItem({
          "num": 4,
          "id": "vm5-04",
          "term": "ablehnen",
          "posDe": "Verb",
          "sentenceDe": "Die Bank hat unseren Kreditantrag leider ohne Begründung abgelehnt.",
          "sentenceEn": "Unfortunately the bank rejected our loan application without giving a reason.",
          "options": [
            [
              "a",
              "to reject / decline",
              "Correct: „ablehnen“ means to refuse, turn down, or reject an offer or request.",
              "Richtig: „ablehnen“ bedeutet, ein Angebot oder einen Antrag nicht anzunehmen."
            ],
            [
              "b",
              "to borrow / lend",
              "To borrow is „ausleihen“ or „sich leihen“.",
              "„To borrow“ heißt „sich leihen“."
            ],
            [
              "c",
              "to approve / accept",
              "To accept corresponds to „annehmen“ or „genehmigen“.",
              "„To approve“ bedeutet „genehmigen“ oder „annehmen“."
            ],
            [
              "d",
              "to postpone / wait",
              "To postpone corresponds to „verschieben“.",
              "„To postpone“ heißt „verschieben“."
            ]
          ],
          "correct": "a",
          "shortDe": "„ablehnen“ = to reject / turn down.",
          "shortEn": "“ablehnen” = to reject / decline.",
          "tipDe": "Wichtig im Lesen: „einen Antrag / ein Angebot ablehnen“ = to reject an application/offer (Gegenteil: annehmen).",
          "tipEn": "Opposite pair: „ablehnen“ (to reject/decline) vs. „annehmen“ (to accept)."
      }),
      meaningItem({
          "num": 5,
          "id": "vm5-05",
          "term": "zustimmen",
          "posDe": "Verb",
          "sentenceDe": "Alle Mitglieder haben diesem Vorschlag am Ende einstimmig zugestimmt.",
          "sentenceEn": "All members unanimously agreed to this proposal in the end.",
          "options": [
            [
              "a",
              "to complain / protest",
              "To complain corresponds to „sich beschweren“.",
              "„To complain“ heißt „sich beschweren“."
            ],
            [
              "b",
              "to agree / consent",
              "Correct: „zustimmen (+ Dativ)“ means to agree with or approve a plan or statement.",
              "Richtig: „zustimmen (+ Dativ)“ bedeutet, einer Meinung oder Idee recht zu geben."
            ],
            [
              "c",
              "to doubt / question",
              "To doubt corresponds to „zweifeln“.",
              "„To doubt“ entspricht „zweifeln“."
            ],
            [
              "d",
              "to recommend / advise",
              "To recommend corresponds to „empfehlen“.",
              "„To recommend“ heißt „empfehlen“."
            ]
          ],
          "correct": "b",
          "shortDe": "„zustimmen“ = to agree / consent.",
          "shortEn": "“zustimmen” = to agree / consent.",
          "tipDe": "Wird im Dativ gebraucht: „Ich stimme dir zu“ (= I agree with you). Substantiv: „die Zustimmung“.",
          "tipEn": "Takes Dative: „Ich stimme diesem Plan zu“ (= I agree to this plan). Notice „stimmen“ alone means to be right/true."
      }),
      meaningItem({
          "num": 6,
          "id": "vm5-06",
          "term": "begründen",
          "posDe": "Verb",
          "sentenceDe": "Bitte begründen Sie in Ihrer Antwort kurz, warum Sie diese Entscheidung getroffen haben.",
          "sentenceEn": "Please briefly explain in your reply why you made this decision.",
          "options": [
            [
              "a",
              "to found / establish",
              "To found a company is „gründen“ (without „be-“!).",
              "Eine Firma starten heißt „gründen“ (ohne „be-“)."
            ],
            [
              "b",
              "to greet / welcome",
              "To greet corresponds to „begrüßen“ (watch the spelling!).",
              "„To greet“ heißt „begrüßen“ (Verwechslungsgefahr!)."
            ],
            [
              "c",
              "to justify / explain",
              "Correct: „begründen“ means to give reasons for an opinion or decision.",
              "Richtig: „begründen“ heißt, Gründe für eine Entscheidung anzugeben."
            ],
            [
              "d",
              "to forbid / prohibit",
              "To forbid corresponds to „verbieten“.",
              "„To forbid“ heißt „verbieten“."
            ]
          ],
          "correct": "c",
          "shortDe": "„begründen“ = to give reasons / justify.",
          "shortEn": "“begründen” = to explain / justify (give reasons).",
          "tipDe": "Steht direkt in vielen Schreiben-/Sprechen-Aufgaben: „Begründen Sie Ihre Meinung!“ = Give reasons for your opinion!",
          "tipEn": "Look for „der Grund“ (reason) inside „begründen“! Very common in telc B1 Writing & Speaking instructions."
      }),
      meaningItem({
          "num": 7,
          "id": "vm5-07",
          "term": "entdecken",
          "posDe": "Verb",
          "sentenceDe": "Bei einem Spaziergang durch die Altstadt haben wir ein gemütliches kleines Café entdeckt.",
          "sentenceEn": "During a walk through the old town, we discovered a cozy little café.",
          "options": [
            [
              "a",
              "to cover / hide",
              "To cover/hide corresponds to „verdecken“ or „verstecken“.",
              "„To cover/hide“ entspricht „verdecken“ oder „verstecken“."
            ],
            [
              "b",
              "to discover / find",
              "Correct: „entdecken“ means to discover or spot something new.",
              "Richtig: „entdecken“ bedeutet, etwas Neues zu finden oder kennenzulernen."
            ],
            [
              "c",
              "to invent / create",
              "To invent corresponds to „erfinden“.",
              "„To invent“ heißt auf Deutsch „erfinden“."
            ],
            [
              "d",
              "to repair / fix",
              "To repair corresponds to „reparieren“.",
              "„To repair“ bedeutet „reparieren“."
            ]
          ],
          "correct": "b",
          "shortDe": "„entdecken“ = to discover / spot.",
          "shortEn": "“entdecken” = to discover.",
          "tipDe": "Unterscheide: „entdecken“ (= to discover something already there) vs. „erfinden“ (= to invent something new).",
          "tipEn": "Distinction: „entdecken“ = to discover; „erfinden“ = to invent."
      }),
      meaningItem({
          "num": 8,
          "id": "vm5-08",
          "term": "entwickeln",
          "posDe": "Verb",
          "sentenceDe": "Die Firma möchte bis nächstes Jahr eine umweltfreundlichere Verpackung entwickeln.",
          "sentenceEn": "The company wants to develop a more eco-friendly packaging by next year.",
          "options": [
            [
              "a",
              "to wrap / pack",
              "To wrap corresponds to „einpacken“ or „verpacken“.",
              "„To wrap“ heißt „einpacken“ oder „verpacken“."
            ],
            [
              "b",
              "to destroy / waste",
              "To destroy corresponds to „zerstören“.",
              "„To destroy“ bedeutet „zerstören“."
            ],
            [
              "c",
              "to order / deliver",
              "To deliver corresponds to „liefern“.",
              "„To deliver“ heißt „liefern“."
            ],
            [
              "d",
              "to develop / build up",
              "Correct: „entwickeln“ means to develop ideas, products, or skills.",
              "Richtig: „entwickeln“ bedeutet, ein Produkt oder eine Fähigkeit Schritt für Schritt auszuarbeiten."
            ]
          ],
          "correct": "d",
          "shortDe": "„entwickeln“ = to develop.",
          "shortEn": "“entwickeln” = to develop.",
          "tipDe": "Nomen dazu: „die Entwicklung“ (z. B. wirtschaftliche Entwicklung = economic development).",
          "tipEn": "Related noun: „die Entwicklung“ (development — very frequent in telc Lesen Teil 2 texts)."
      }),
      meaningItem({
          "num": 9,
          "id": "vm5-09",
          "term": "erreichen",
          "posDe": "Verb",
          "sentenceDe": "Wenn wir sofort losgehen, können wir den Zug um 18:10 Uhr noch erreichen.",
          "sentenceEn": "If we leave right now, we can still catch/reach the 18:10 train.",
          "options": [
            [
              "a",
              "to reach / achieve",
              "Correct: „erreichen“ means to arrive in time for transport, reach someone by phone, or achieve a goal.",
              "Richtig: „erreichen“ bedeutet, einen Zug rechtzeitig zu bekommen, jemanden anzutreffen oder ein Ziel zu schaffen."
            ],
            [
              "b",
              "to miss / lose",
              "To miss corresponds to „verpassen“.",
              "„To miss“ entspricht „verpassen“."
            ],
            [
              "c",
              "to enrich / boost",
              "To improve corresponds to „verbessern“.",
              "„To improve“ heißt „verbessern“."
            ],
            [
              "d",
              "to pass / hand over",
              "To hand over corresponds to „übergeben“ or „reichen“.",
              "„To hand over“ bedeutet „reichen“ oder „übergeben“."
            ]
          ],
          "correct": "a",
          "shortDe": "„erreichen“ = to reach / catch / achieve.",
          "shortEn": "“erreichen” = to reach / catch / achieve.",
          "tipDe": "Drei zentrale B1-Verwendungen: einen Zug erreichen (= catch), ein Ziel erreichen (= achieve), jemanden telefonisch erreichen (= reach).",
          "tipEn": "High-frequency B1 uses: „den Zug erreichen“ (catch the train), „jemanden erreichen“ (reach by phone), „ein Ziel erreichen“ (achieve a goal)."
      }),
      meaningItem({
          "num": 10,
          "id": "vm5-10",
          "term": "erwarten",
          "posDe": "Verb",
          "sentenceDe": "Für das Stadtfest am Wochenende erwarten die Organisatoren über 5.000 Besucher.",
          "sentenceEn": "For the city festival on the weekend, the organizers expect over 5,000 visitors.",
          "options": [
            [
              "a",
              "to wait / hold on",
              "Waiting physically for someone/something is „warten auf“.",
              "Auf jemanden warten heißt „warten auf“ (ohne „er-“)."
            ],
            [
              "b",
              "to mention / note",
              "To mention corresponds to „erwähnen“.",
              "„To mention“ heißt „erwähnen“."
            ],
            [
              "c",
              "to expect / await",
              "Correct: „erwarten“ means to expect something to happen or arrive.",
              "Richtig: „erwarten“ bedeutet, mit etwas rechnen oder etwas voraussehen."
            ],
            [
              "d",
              "to warn / alert",
              "To warn corresponds to „warnen“.",
              "„To warn“ heißt „warnen“."
            ]
          ],
          "correct": "c",
          "shortDe": "„erwarten“ = to expect (ohne Präposition!).",
          "shortEn": "“erwarten” = to expect / anticipate.",
          "tipDe": "Wichtiger Unterschied: „warten auf“ (physically wait for) vs. „erwarten“ (to expect — direct Akkusativ, keine Präposition!).",
          "tipEn": "Key difference: „warten auf“ = to wait for; „erwarten“ = to expect (direct object, no preposition!)."
      }),
      meaningItem({
          "num": 11,
          "id": "vm5-11",
          "term": "fordern",
          "posDe": "Verb",
          "sentenceDe": "Die Gewerkschaft fordert bessere Arbeitszeiten und mehr Urlaubstage.",
          "sentenceEn": "The union is demanding better working hours and more vacation days.",
          "options": [
            [
              "a",
              "to support / sponsor",
              "Watch out for the umlaut! „fördern“ (with ö) means to promote/support.",
              "Achtung auf den Umlaut! „fördern“ (mit ö) bedeutet unterstützen."
            ],
            [
              "b",
              "to demand / require",
              "Correct: „fordern“ (without umlaut) means to strongly demand or require something.",
              "Richtig: „fordern“ (ohne Umlaut) heißt, etwas nachdrücklich verlangen."
            ],
            [
              "c",
              "to drive / transport",
              "To transport/convey is „befördern“.",
              "„To transport“ entspricht „befördern“."
            ],
            [
              "d",
              "to beg / ask nicely",
              "To ask nicely corresponds to „bitten“.",
              "Höflich fragen heißt „bitten“."
            ]
          ],
          "correct": "b",
          "shortDe": "„fordern“ (ohne ö) = to demand / require.",
          "shortEn": "“fordern” (no umlaut) = to demand / require.",
          "tipDe": "Klassisches Verwechslungspaar im B1-Leseverstehen: „fordern“ (= demand) vs. „fördern“ (= promote/support).",
          "tipEn": "Classic B1 trap pair: „fordern“ (with o) = to demand vs. „fördern“ (with ö) = to promote/fund."
      }),
      meaningItem({
          "num": 12,
          "id": "vm5-12",
          "term": "fördern",
          "posDe": "Verb",
          "sentenceDe": "Die Stadt möchte den öffentlichen Nahverkehr finanziell stärker fördern.",
          "sentenceEn": "The city wants to financially support/promote public local transport more strongly.",
          "options": [
            [
              "a",
              "to demand / claim",
              "With plain „o“ („fordern“), it means to demand.",
              "Ohne Umlaut („fordern“) bedeutet es verlangen."
            ],
            [
              "b",
              "to punish / fine",
              "To punish/fine corresponds to „bestrafen“.",
              "„To punish“ heißt „bestrafen“."
            ],
            [
              "c",
              "to cancel / stop",
              "To stop corresponds to „stoppen“ or „einstellen“.",
              "„To stop“ entspricht „stoppen“."
            ],
            [
              "d",
              "to promote / fund",
              "Correct: „fördern“ (with ö) means to encourage, support, or financially fund something.",
              "Richtig: „fördern“ (mit ö) bedeutet aktiv unterstützen oder finanziell stärken."
            ]
          ],
          "correct": "d",
          "shortDe": "„fördern“ (mit ö) = to support / promote / fund.",
          "shortEn": "“fördern” (with ö) = to promote / support / fund.",
          "tipDe": "Substantiv dazu: „die Förderung“ (z. B. finanzielle Förderung = financial grant/support).",
          "tipEn": "Look for the umlaut „ö“: „fördern“ = to promote/help grow (e.g., „Kinder fördern“, „Umweltschutz fördern“)."
      }),
      meaningItem({
          "num": 13,
          "id": "vm5-13",
          "term": "ausreichen",
          "posDe": "Verb",
          "sentenceDe": "Zwei Stunden Vorbereitungszeit reichen für diese Aufgabe leider nicht aus.",
          "sentenceEn": "Two hours of preparation time are unfortunately not enough for this task.",
          "options": [
            [
              "a",
              "to suffice / be enough",
              "Correct: „ausreichen“ (or „genügen“) means there is enough of something.",
              "Richtig: „ausreichen“ bedeutet, dass etwas genug ist."
            ],
            [
              "b",
              "to run out / vanish",
              "To run out corresponds to „ausgehen“.",
              "Wenn etwas alle ist, sagt man „ausgehen“."
            ],
            [
              "c",
              "to extend / stretch",
              "Spatial reaching is „reichen bis“.",
              "Räumliche Entfernung ist „reichen bis“."
            ],
            [
              "d",
              "to hand out / share",
              "To hand out corresponds to „austeilen“.",
              "„To distribute“ heißt „austeilen“."
            ]
          ],
          "correct": "a",
          "shortDe": "„ausreichen“ = to be sufficient / enough.",
          "shortEn": "“ausreichen” = to be enough / sufficient.",
          "tipDe": "Adjektiv aus dem Schul-/Prüfungssystem: „ausreichend“ (= sufficient / passable grade).",
          "tipEn": "Think of „ausreichend“ (sufficient) — „Es reicht aus“ = It’s enough!"
      }),
      meaningItem({
          "num": 14,
          "id": "vm5-14",
          "term": "herstellen",
          "posDe": "Verb",
          "sentenceDe": "Dieses Familienunternehmen stellt seit über 50 Jahren hochwertige Möbel her.",
          "sentenceEn": "This family business has been manufacturing high-quality furniture for over 50 years.",
          "options": [
            [
              "a",
              "to place / set down",
              "To place upright corresponds to „hinstellen“.",
              "Etwas irgendwohin tun heißt „hinstellen“."
            ],
            [
              "b",
              "to repair / mend",
              "To repair corresponds to „reparieren“.",
              "„To repair“ heißt „reparieren“."
            ],
            [
              "c",
              "to manufacture / produce",
              "Correct: „herstellen“ is the standard German verb for producing or manufacturing goods.",
              "Richtig: „herstellen“ bedeutet „produzieren / anfertigen“ (Nomen: der Hersteller)."
            ],
            [
              "d",
              "to introduce / imagine",
              "To introduce or imagine corresponds to „vorstellen“.",
              "„To introduce/imagine“ entspricht „vorstellen“."
            ]
          ],
          "correct": "c",
          "shortDe": "„herstellen“ = to produce / manufacture.",
          "shortEn": "“herstellen” = to manufacture / produce.",
          "tipDe": "Nomen dazu: „der Hersteller“ (= manufacturer/brand) — steht in fast jedem telc-Verbrauchertest!",
          "tipEn": "Look for „der Hersteller“ (= manufacturer) in product notices and consumer reading passages."
      }),
      meaningItem({
          "num": 15,
          "id": "vm5-15",
          "term": "liefern",
          "posDe": "Verb",
          "sentenceDe": "Das Möbelhaus kann das bestellte Sofa erst in drei Wochen direkt nach Hause liefern.",
          "sentenceEn": "The furniture store can only deliver the ordered sofa directly to our home in three weeks.",
          "options": [
            [
              "a",
              "to pick up / collect",
              "To pick up corresponds to „abholen“ (opposite of deliver!).",
              "„To pick up“ heißt „abholen“ (Gegenteil!)."
            ],
            [
              "b",
              "to deliver / supply",
              "Correct: „liefern“ means to deliver goods, packages, or supplies.",
              "Richtig: „liefern“ bedeutet, Ware an den Kunden zu bringen oder zu schicken."
            ],
            [
              "c",
              "to order / reserve",
              "To order corresponds to „bestellen“.",
              "„To order“ heißt „bestellen“."
            ],
            [
              "d",
              "to return / send back",
              "To send back corresponds to „zurückschicken“.",
              "„To return“ bedeutet „zurückschicken“."
            ]
          ],
          "correct": "b",
          "shortDe": "„liefern“ = to deliver / supply (die Lieferung).",
          "shortEn": "“liefern” = to deliver / supply.",
          "tipDe": "Wichtige Reklamationswörter (Schreiben B1): „die Lieferung“ (= delivery), „die Lieferzeit“ (= delivery time).",
          "tipEn": "Classic telc B1 complaint letter words: „liefern“ (to deliver) and „die Lieferung“ (delivery)."
      }),
      meaningItem({
          "num": 16,
          "id": "vm5-16",
          "term": "nutzen",
          "posDe": "Verb",
          "sentenceDe": "Mit dem Monatsticket können Sie im gesamten Stadtgebiet alle Busse und Bahnen nutzen.",
          "sentenceEn": "With the monthly pass, you can use all buses and trains across the entire city area.",
          "options": [
            [
              "a",
              "to clean / tidy up",
              "Look closely at the vowels! „putzen“ (with p) means to clean.",
              "Nicht verwechseln mit „putzen“ (= saubermachen)!"
            ],
            [
              "b",
              "to pay / afford",
              "To pay corresponds to „bezahlen“.",
              "„To pay“ heißt „bezahlen“."
            ],
            [
              "c",
              "to need / require",
              "To need corresponds to „brauchen“.",
              "„To need“ bedeutet „brauchen“."
            ],
            [
              "d",
              "to use / utilize",
              "Correct: „nutzen“ (or „benutzen“) means to make use of a service, tool, or opportunity.",
              "Richtig: „nutzen“ bedeutet, ein Angebot, Verkehrsmittel oder eine Chance zu gebrauchen."
            ]
          ],
          "correct": "d",
          "shortDe": "„nutzen“ = to use / make use of.",
          "shortEn": "“nutzen” = to use / make use of.",
          "tipDe": "Oft auf Schildern & Anzeigen in Lesen Teil 1/3: „eine Gelegenheit nutzen“, „die App kostenlos nutzen“.",
          "tipEn": "Very common in public notices: „den Bus nutzen“ (use the bus), „eine Chance nutzen“ (take an opportunity)."
      }),
      meaningItem({
          "num": 17,
          "id": "vm5-17",
          "term": "prüfen",
          "posDe": "Verb",
          "sentenceDe": "Bitte prüfen Sie die Rechnung nach dem Einkauf sofort auf mögliche Fehler.",
          "sentenceEn": "Please check the receipt immediately after shopping for possible errors.",
          "options": [
            [
              "a",
              "to check / inspect",
              "Correct: „prüfen“ (or „überprüfen“) means to carefully check, inspect, or test.",
              "Richtig: „prüfen“ bedeutet, etwas genau kontrollieren oder testen."
            ],
            [
              "b",
              "to praise / approve",
              "To praise corresponds to „loben“.",
              "„To praise“ heißt „loben“."
            ],
            [
              "c",
              "to print / stamp",
              "To print corresponds to „drucken“.",
              "„To print“ entspricht „drucken“."
            ],
            [
              "d",
              "to practice / repeat",
              "To practice corresponds to „üben“.",
              "„To practice“ heißt „üben“."
            ]
          ],
          "correct": "a",
          "shortDe": "„prüfen“ = to check / inspect / test.",
          "shortEn": "“prüfen” = to check / inspect.",
          "tipDe": "Daher kommt „die Prüfung“ (= exam/inspection)! Ein „geprüftes“ Produkt wurde also getestet/kontrolliert.",
          "tipEn": "Same root as „die Prüfung“ (exam)! „Prüfen“ means to check/verify/inspect carefully."
      }),
      meaningItem({
          "num": 18,
          "id": "vm5-18",
          "term": "reagieren",
          "posDe": "Verb",
          "sentenceDe": "Der Kundenservice hat sehr schnell auf meine Beschwerde reagiert und das Geld überwiesen.",
          "sentenceEn": "Customer service reacted very quickly to my complaint and transferred the money.",
          "options": [
            [
              "a",
              "to repeat / copy",
              "To repeat corresponds to „wiederholen“.",
              "„To repeat“ heißt „wiederholen“."
            ],
            [
              "b",
              "to regret / apologize",
              "To regret corresponds to „bedauern“.",
              "„To regret“ heißt „bedauern“."
            ],
            [
              "c",
              "to react / respond",
              "Correct: „reagieren auf (+ Akkusativ)“ means to react or respond to something.",
              "Richtig: „reagieren auf“ bedeutet, auf eine Nachricht oder Situation eine Antwort oder Handlung folgen zu lassen."
            ],
            [
              "d",
              "to register / apply",
              "To register corresponds to „sich anmelden“.",
              "„To register“ heißt „sich anmelden“."
            ]
          ],
          "correct": "c",
          "shortDe": "„reagieren (auf)“ = to react / respond.",
          "shortEn": "“reagieren (auf)” = to react / respond.",
          "tipDe": "Merke die Präposition gleich mit: „reagieren AUF + Akkusativ“ (auf eine E-Mail reagieren).",
          "tipEn": "Always pairs with „auf + Accusative“: „auf eine Nachricht reagieren“ (= respond to a message)."
      }),
      meaningItem({
          "num": 19,
          "id": "vm5-19",
          "term": "schätzen",
          "posDe": "Verb",
          "sentenceDe": "Ich schätze es sehr, dass unsere Kollegin immer so ruhig und hilfsbereit bleibt.",
          "sentenceEn": "I really appreciate that our colleague always stays so calm and helpful.",
          "options": [
            [
              "a",
              "to underestimate / ignore",
              "To ignore corresponds to „ignorieren“.",
              "„To ignore“ heißt „ignorieren“."
            ],
            [
              "b",
              "to appreciate / estimate",
              "Correct: „schätzen“ means to value/appreciate someone or roughly estimate a number.",
              "Richtig: „schätzen“ bedeutet, etwas sehr zu mögen/respektieren oder eine Zahl grob zu bestimmen."
            ],
            [
              "c",
              "to protect / guard",
              "Watch the umlaut vs. u! „schützen“ (with ü) means to protect.",
              "Vorsicht vor „schützen“ (= protect) mit „ü“!"
            ],
            [
              "d",
              "to donate / give away",
              "To donate corresponds to „spenden“.",
              "„To donate“ heißt „spenden“."
            ]
          ],
          "correct": "b",
          "shortDe": "„schätzen“ (mit ä) = to appreciate / estimate.",
          "shortEn": "“schätzen” (with ä) = to appreciate / value (or estimate).",
          "tipDe": "Doppelter Nutzen: „jemanden schätzen“ (= appreciate someone) & „ich schätze, es dauert 20 Minuten“ (= I estimate). Nicht mit „schützen“ (protect) verwechseln!",
          "tipEn": "Two clear B1 uses: „Ich schätze Ihre Hilfe“ (I appreciate) and „Ich schätze, etwa 10 Euro“ (I estimate). Don’t confuse with „schützen“ (= protect)."
      }),
      meaningItem({
          "num": 20,
          "id": "vm5-20",
          "term": "überraschen",
          "posDe": "Verb",
          "sentenceDe": "Zum Geburtstag wollen wir unseren Deutschlehrer mit einer kleinen Feier überraschen.",
          "sentenceEn": "For his birthday, we want to surprise our German teacher with a small party.",
          "options": [
            [
              "a",
              "to convince / persuade",
              "To convince corresponds to „überzeugen“.",
              "„To convince“ heißt „überzeugen“."
            ],
            [
              "b",
              "to exceed / surpass",
              "To surpass corresponds to „übertreffen“.",
              "„To surpass“ entspricht „übertreffen“."
            ],
            [
              "c",
              "to overtake / pass",
              "To overtake corresponds to „überholen“.",
              "„To overtake“ heißt „überholen“."
            ],
            [
              "d",
              "to surprise / amaze",
              "Correct: „überraschen“ means to surprise someone (die Überraschung = surprise).",
              "Richtig: „überraschen“ bedeutet, jemandem eine unerwartete Freude oder Staunen zu bereiten."
            ]
          ],
          "correct": "d",
          "shortDe": "„überraschen“ = to surprise.",
          "shortEn": "“überraschen” = to surprise.",
          "tipDe": "Adjektiv im Lesen/Hören: „überraschend“ (= surprising) / „Ich bin überrascht“ (= I am surprised).",
          "tipEn": "Look for „die Überraschung“ (surprise) and „überrascht sein“ (to be surprised)."
      }),
    ],
  },
  {
    id: "vocab-meaning-06",
    orderNumber: 6,
    cefrLevel: "B1",
    testType: "meaning_match",
    titleDe: "B1 Bedeutungen 6 · Konnektoren, Zeit & Ergebnisse",
    titleEn: "B1 Meaning 6 · Connectors, Time & Outcomes",
    themeDe: "Sprachbausteine-Konnektoren (obwohl, daher, dennoch) & zentrale Nomen",
    themeEn: "Exam connectors (obwohl, daher, dennoch) & key formal nouns",
    descriptionDe: "20 häufige Verbindungswörter, Zeitangaben und Prüfungsnomen für Sprachbausteine und Schreiben B1.",
    descriptionEn: "20 essential linking words, time expressions, and formal nouns critical for Sprachbausteine & Writing.",
    recommendedMinutes: 15,
    passThreshold: 12,
    questions: [
      meaningItem({
          "num": 1,
          "id": "vm6-01",
          "term": "obwohl",
          "posDe": "Konjunktion",
          "sentenceDe": "Wir sind gestern spazieren gegangen, obwohl es den ganzen Nachmittag geregnet hat.",
          "sentenceEn": "We went for a walk yesterday although it rained the entire afternoon.",
          "options": [
            [
              "a",
              "although / even though",
              "Correct: „obwohl“ introduces a contrast/concession clause with verb at the end.",
              "Richtig: „obwohl“ leitet einen Gegengrund-Nebensatz ein (Verb am Ende)."
            ],
            [
              "b",
              "because / seeing that",
              "Because corresponds to „weil“ or „da“.",
              "„Because“ heißt auf Deutsch „weil“ oder „da“."
            ],
            [
              "c",
              "if / whether or not",
              "„ob“ alone means whether; „obwohl“ means although!",
              "„ob“ allein heißt whether, aber „obwohl“ bedeutet although!"
            ],
            [
              "d",
              "therefore / as a result",
              "Therefore corresponds to „deshalb“ or „daher“.",
              "„Therefore“ entspricht „deshalb“ oder „daher“."
            ]
          ],
          "correct": "a",
          "shortDe": "„obwohl“ = although / even though (Nebensatz).",
          "shortEn": "“obwohl” = although / even though.",
          "tipDe": "Top-Wort für Sprachbausteine B1! „obwohl“ (Nebensatz, Verb am Ende) = „trotzdem“ (Hauptsatz, Verb auf Pos. 2).",
          "tipEn": "Essential Sprachbausteine connector: „obwohl“ = although (sends verb to the end), contrasting with „trotzdem“ = nevertheless (verb stays Pos. 2)."
      }),
      meaningItem({
          "num": 2,
          "id": "vm6-02",
          "term": "daher",
          "posDe": "Adverb / Konjunktion",
          "sentenceDe": "Die Straße war wegen Bauarbeiten gesperrt; daher musste der Bus einen Umweg fahren.",
          "sentenceEn": "The street was closed due to roadworks; therefore the bus had to take a detour.",
          "options": [
            [
              "a",
              "although / however",
              "However corresponds to „jedoch“ or „allerdings“.",
              "„However“ heißt „allerdings“ oder „jedoch“."
            ],
            [
              "b",
              "since / because",
              "Because (subordinating) is „weil“ or „da“.",
              "Für einen Nebensatz nutzt man „weil“ oder „da“."
            ],
            [
              "c",
              "therefore / thus",
              "Correct: „daher“ (like „deshalb“ / „deswegen“) introduces the consequence or result.",
              "Richtig: „daher“ drückt wie „deshalb / deswegen“ eine logische Folge aus."
            ],
            [
              "d",
              "moreover / besides",
              "Moreover corresponds to „außerdem“.",
              "„Moreover“ heißt auf Deutsch „außerdem“."
            ]
          ],
          "correct": "c",
          "shortDe": "„daher“ = therefore / for that reason (= deshalb).",
          "shortEn": "“daher” = therefore / that is why.",
          "tipDe": "Wichtige Folge-Wörter in Sprachbausteine: „deshalb = deswegen = daher = darum“ (danach folgt direkt das Verb!).",
          "tipEn": "Synonym group in telc B1: „daher“ = „deshalb“ = „deswegen“ = therefore (verb comes immediately after it!)."
      }),
      meaningItem({
          "num": 3,
          "id": "vm6-03",
          "term": "dennoch",
          "posDe": "Adverb",
          "sentenceDe": "Die Aufgabe war sehr schwer, dennoch haben fast alle Teilnehmer sie gut gelöst.",
          "sentenceEn": "The task was very difficult; nevertheless almost all participants solved it well.",
          "options": [
            [
              "a",
              "nevertheless / yet",
              "Correct: „dennoch“ is a formal synonym for „trotzdem“ (= nevertheless).",
              "Richtig: „dennoch“ ist ein gehobenes Synonym für „trotzdem“."
            ],
            [
              "b",
              "merely / nothing but",
              "Only corresponds to „nur“ or „bloß“.",
              "„Only“ heißt auf Deutsch „nur“."
            ],
            [
              "c",
              "instead / rather",
              "Instead corresponds to „stattdessen“.",
              "„Instead“ bedeutet „stattdessen“."
            ],
            [
              "d",
              "mainly / especially",
              "Especially corresponds to „besonders“.",
              "„Especially“ heißt „besonders“."
            ]
          ],
          "correct": "a",
          "shortDe": "„dennoch“ = nevertheless / still (= trotzdem).",
          "shortEn": "“dennoch” = nevertheless / yet.",
          "tipDe": "Sehr beliebt in B1-Zeitungstexten (Lesen Teil 2): „dennoch“ bedeutet exakt dasselbe wie „trotzdem“.",
          "tipEn": "Reading Tip: Whenever you see „dennoch“ in an article, read it as a slightly more formal „trotzdem“ (= nevertheless)."
      }),
      meaningItem({
          "num": 4,
          "id": "vm6-04",
          "term": "stattdessen",
          "posDe": "Adverb",
          "sentenceDe": "Heute gehen wir nicht ins Kino; stattdessen kochen wir gemütlich zusammen zu Hause.",
          "sentenceEn": "Today we aren’t going to the cinema; instead, we are cooking cozily together at home.",
          "options": [
            [
              "a",
              "therefore / thus",
              "Therefore corresponds to „deshalb“.",
              "„Therefore“ heißt „deshalb“."
            ],
            [
              "b",
              "instead / rather",
              "Correct: „stattdessen“ indicates choosing an alternative instead of the first option.",
              "Richtig: „stattdessen“ zeigt eine Alternative an („an Stelle dessen“)."
            ],
            [
              "c",
              "moreover / besides",
              "In addition corresponds to „außerdem“.",
              "„In addition“ heißt „außerdem“."
            ],
            [
              "d",
              "meanwhile / by now",
              "Meanwhile corresponds to „inzwischen“ or „währenddessen“.",
              "„Meanwhile“ entspricht „inzwischen“."
            ]
          ],
          "correct": "b",
          "shortDe": "„stattdessen“ = instead / instead of that.",
          "shortEn": "“stattdessen” = instead (of that).",
          "tipDe": "Erkenne „statt“ (= instead of) + „dessen“ (= of that)! Danach steht sofort das konjugierte Verb.",
          "tipEn": "Notice „statt“ (instead of) + „dessen“ (of that) -> instead! Often tested in Sprachbausteine Teil 1."
      }),
      meaningItem({
          "num": 5,
          "id": "vm6-05",
          "term": "außerdem",
          "posDe": "Adverb",
          "sentenceDe": "Die Wohnung hat einen großen Balkon; außerdem liegt sie sehr ruhig im Grünen.",
          "sentenceEn": "The apartment has a big balcony; moreover, it is located very quietly near greenery.",
          "options": [
            [
              "a",
              "except / without",
              "Without/except is „außer“ alone — „außerdem“ means moreover/besides!",
              "„außer“ allein heißt except, aber „außerdem“ bedeutet außerdem/darüber hinaus!"
            ],
            [
              "b",
              "however / yet",
              "However corresponds to „allerdings“ or „jedoch“.",
              "„However“ heißt „allerdings“ oder „jedoch“."
            ],
            [
              "c",
              "afterward / later",
              "Afterward corresponds to „danach“.",
              "„Afterward“ entspricht „danach“."
            ],
            [
              "d",
              "besides / moreover",
              "Correct: „außerdem“ adds another supporting point or argument.",
              "Richtig: „außerdem“ fügt ein weiteres Argument hinzu („darüber hinaus / zusätzlich“)."
            ]
          ],
          "correct": "d",
          "shortDe": "„außerdem“ = besides / moreover / also.",
          "shortEn": "“außerdem” = besides / moreover.",
          "tipDe": "Perfektes Verbindungswort für Ihren B1-Brief (Schreiben) und das Gespräch (Sprechen)! Nicht mit „außer“ (= except) verwechseln.",
          "tipEn": "Essential linking word for essays & emails: „außerdem“ adds an extra point (= moreover/besides). Don’t confuse with „außer“ (= except)."
      }),
      meaningItem({
          "num": 6,
          "id": "vm6-06",
          "term": "zumindest",
          "posDe": "Adverb",
          "sentenceDe": "Ich schaffe es heute nicht mehr persönlich, aber ich kann dir zumindest kurz anrufen.",
          "sentenceEn": "I can’t make it in person today, but at least I can give you a quick call.",
          "options": [
            [
              "a",
              "at least / at minimum",
              "Correct: „zumindest“ (= wenigstens / mindestens) sets a comforting minimum.",
              "Richtig: „zumindest“ drückt das Minimum aus („wenigstens / mindestens“)."
            ],
            [
              "b",
              "at most / maximum",
              "At most corresponds to „höchstens“.",
              "„At most“ heißt auf Deutsch „höchstens“."
            ],
            [
              "c",
              "first of all / initially",
              "Initially corresponds to „zunächst“ (watch the spelling difference!).",
              "Nicht mit „zunächst“ (= first of all / at first) verwechseln!"
            ],
            [
              "d",
              "mostly / usually",
              "Usually corresponds to „meistens“.",
              "„Usually“ heißt „meistens“."
            ]
          ],
          "correct": "a",
          "shortDe": "„zumindest“ = at least.",
          "shortEn": "“zumindest” = at least.",
          "tipDe": "Achte auf das Paar: „zumindest“ (= at least) vs. „zunächst“ (= first of all / for now).",
          "tipEn": "Watch this classic B1 spelling pair: „zumindest“ = at least; „zunächst“ = at first / first of all."
      }),
      meaningItem({
          "num": 7,
          "id": "vm6-07",
          "term": "besonders",
          "posDe": "Adverb",
          "sentenceDe": "In diesem Sommer ist es im Süden Deutschlands besonders heiß gewesen.",
          "sentenceEn": "This summer it was especially/particularly hot in southern Germany.",
          "options": [
            [
              "a",
              "rarely / hardly ever",
              "Rarely corresponds to „selten“.",
              "„Rarely“ heißt auf Deutsch „selten“."
            ],
            [
              "b",
              "especially / particularly",
              "Correct: „besonders“ emphasizes a higher degree (“especially / particularly”).",
              "Richtig: „besonders“ verstärkt etwas („vor allem / außerordentlich“)."
            ],
            [
              "c",
              "separately / individually",
              "Different corresponds to „verschieden“ or „anders“.",
              "„Different“ heißt „verschieden“ oder „anders“."
            ],
            [
              "d",
              "carefully / cautiously",
              "Carefully corresponds to „vorsichtig“.",
              "„Carefully“ entspricht „vorsichtig“."
            ]
          ],
          "correct": "b",
          "shortDe": "„besonders“ = especially / particularly.",
          "shortEn": "“besonders” = especially / particularly.",
          "tipDe": "Nützliche B1-Kombination: „besonders wichtig“ (= especially important), „nichts Besonderes“ (= nothing special).",
          "tipEn": "High-frequency phrase: „besonders“ + adjective = especially ... (e.g., „besonders praktisch“)."
      }),
      meaningItem({
          "num": 8,
          "id": "vm6-08",
          "term": "deutlich",
          "posDe": "Adjektiv / Adverb",
          "sentenceDe": "Durch den neuen Fahrplan sind die Wartezeiten am Morgen deutlich kürzer geworden.",
          "sentenceEn": "Thanks to the new timetable, waiting times in the morning have become noticeably shorter.",
          "options": [
            [
              "a",
              "German / national",
              "Wait: „deutsch“ = German; „deutlich“ = clear / distinct / noticeable!",
              "Verwechslungsgefahr! „deutsch“ = German, „deutlich“ = klar/spürbar!"
            ],
            [
              "b",
              "expensive / costly",
              "Expensive corresponds to „teuer“.",
              "„Expensive“ heißt „teuer“."
            ],
            [
              "c",
              "clear / noticeable",
              "Correct: „deutlich“ means clearly audible, easily readable, or noticeably greater/smaller.",
              "Richtig: „deutlich“ bedeutet gut erkennbar, klar verständlich oder merklich spürbar."
            ],
            [
              "d",
              "vague / unclear",
              "Unclear corresponds to „undeutlich“ or „unklar“.",
              "„Unclear“ heißt „undeutlich“ oder „unklar“."
            ]
          ],
          "correct": "c",
          "shortDe": "„deutlich“ = clear / noticeable / distinct.",
          "shortEn": "“deutlich” = clear / noticeable.",
          "tipDe": "Sehr typisch bei Vergleichen/Statistiken im B1-Test: „deutlich besser / schneller / günstiger“ (= noticeably better/faster/cheaper).",
          "tipEn": "Super common before comparatives in telc texts: „deutlich besser / günstiger“ = significantly better / cheaper."
      }),
      meaningItem({
          "num": 9,
          "id": "vm6-09",
          "term": "ähnlich",
          "posDe": "Adjektiv",
          "sentenceDe": "Die beiden Sprachkurse haben ein sehr ähnliches Programm, aber unterschiedliche Preise.",
          "sentenceEn": "The two language courses have a very similar program, but different prices.",
          "options": [
            [
              "a",
              "identical / exact",
              "Exact same corresponds to „gleich“ or „identisch“.",
              "„Identical“ entspricht „gleich“ oder „identisch“."
            ],
            [
              "b",
              "simple / easy",
              "Simple corresponds to „einfach“.",
              "„Simple“ heißt „einfach“."
            ],
            [
              "c",
              "odd / unusual",
              "Strange corresponds to „seltsam“.",
              "„Strange“ entspricht „seltsam“."
            ],
            [
              "d",
              "similar / alike",
              "Correct: „ähnlich“ means alike or similar (not necessarily identical).",
              "Richtig: „ähnlich“ bedeutet „weitgehend gleichartig / vergleichbar“."
            ]
          ],
          "correct": "d",
          "shortDe": "„ähnlich“ = similar.",
          "shortEn": "“ähnlich” = similar.",
          "tipDe": "Wichtige Struktur: „etwas ist jemandem/etwas ähnlich“ (Dativ) + „die Ähnlichkeit“ (= similarity).",
          "tipEn": "Comparison triad: „gleich“ (same) vs. „ähnlich“ (similar) vs. „unterschiedlich“ (different)."
      }),
      meaningItem({
          "num": 10,
          "id": "vm6-10",
          "term": "gleichzeitig",
          "posDe": "Adjektiv / Adverb",
          "sentenceDe": "Man sollte nicht Auto fahren und gleichzeitig Nachrichten auf dem Handy lesen.",
          "sentenceEn": "One should not drive a car and read messages on a phone at the same time.",
          "options": [
            [
              "a",
              "at the same time / simultaneous",
              "Correct: „gleichzeitig“ means happening at the exact same moment.",
              "Richtig: „gleichzeitig“ bedeutet „zur selben Zeit / parallel“."
            ],
            [
              "b",
              "always / endlessly ongoing",
              "Always corresponds to „immer“.",
              "„Always“ heißt „immer“."
            ],
            [
              "c",
              "right on time / punctual",
              "On time corresponds to „pünktlich“.",
              "„Punctual“ heißt „pünktlich“."
            ],
            [
              "d",
              "recently / just the other day",
              "Recently corresponds to „kürzlich“ or „vor Kurzem“.",
              "„Recently“ heißt „kürzlich“."
            ]
          ],
          "correct": "a",
          "shortDe": "„gleichzeitig“ = at the same time / simultaneously.",
          "shortEn": "“gleichzeitig” = simultaneously / at the same time.",
          "tipDe": "Schau auf die Wortteile: „gleich“ (same) + „zeit“ (time) -> at the same time!",
          "tipEn": "Break it down easily: „gleich“ (same) + „Zeit“ (time) + -ig -> at the same time."
      }),
      meaningItem({
          "num": 11,
          "id": "vm6-11",
          "term": "regelmäßig",
          "posDe": "Adjektiv / Adverb",
          "sentenceDe": "Wer regelmäßig Sport treibt und genug schläft, fühlt sich im Alltag fitter.",
          "sentenceEn": "Anyone who exercises regularly and gets enough sleep feels fitter in everyday life.",
          "options": [
            [
              "a",
              "normal / average",
              "Average corresponds to „durchschnittlich“.",
              "„Average“ heißt „durchschnittlich“."
            ],
            [
              "b",
              "regularly / routinely",
              "Correct: „regelmäßig“ means happening at steady, repeating intervals.",
              "Richtig: „regelmäßig“ bedeutet „in festen Abständen / immer wieder wie nach einer Regel“."
            ],
            [
              "c",
              "rarely / hardly ever",
              "Rarely corresponds to „selten“.",
              "„Rarely“ heißt „selten“."
            ],
            [
              "d",
              "promptly / right away",
              "Immediately corresponds to „sofort“.",
              "„Immediately“ heißt „sofort“."
            ]
          ],
          "correct": "b",
          "shortDe": "„regelmäßig“ = regularly.",
          "shortEn": "“regelmäßig” = regularly.",
          "tipDe": "Erkenne „die Regel“ (rule/pattern) + „mäßig“ -> happening regularly. Gegenteil: „unregelmäßig“.",
          "tipEn": "Look for „die Regel“ (rule/pattern): doing something „regelmäßig“ = doing it on a regular routine."
      }),
      meaningItem({
          "num": 12,
          "id": "vm6-12",
          "term": "ständig",
          "posDe": "Adjektiv / Adverb",
          "sentenceDe": "Unser Nachbar beschwert sich ständig über jeden kleinen Ton aus dem Treppenhaus.",
          "sentenceEn": "Our neighbor complains constantly about every tiny sound from the stairwell.",
          "options": [
            [
              "a",
              "standing / straight up",
              "False connection to „stehen“! As an adverb/adjective here, „ständig“ means constantly.",
              "Keine Ortsangabe („stehend“), sondern Häufigkeit: dauernd/ohne Pause!"
            ],
            [
              "b",
              "sometimes / occasionally",
              "Occasionally corresponds to „manchmal“ or „ab und zu“.",
              "„Occasionally“ heißt „manchmal“ oder „ab und zu“."
            ],
            [
              "c",
              "constantly / continually",
              "Correct: „ständig“ means continuously or repeatedly without stopping.",
              "Richtig: „ständig“ bedeutet „ununterbrochen / immer wieder“ (oft leicht genervt)."
            ],
            [
              "d",
              "quietly / in silence",
              "Quietly corresponds to „leise“.",
              "„Quietly“ heißt „leise“."
            ]
          ],
          "correct": "c",
          "shortDe": "„ständig“ = constantly / all the time.",
          "shortEn": "“ständig” = constantly / continuously.",
          "tipDe": "Sehr typisch in Hören/Lesen bei Problemen: „ständige Verspätungen“ (= constant delays), „ständig klingeln“ (= ring nonstop).",
          "tipEn": "Common in B1 complaint contexts: „ständige Verspätungen“ = constant delays."
      }),
      meaningItem({
          "num": 13,
          "id": "vm6-13",
          "term": "sofort",
          "posDe": "Adverb",
          "sentenceDe": "Als der Feueralarm losging, mussten alle Gäste das Gebäude sofort verlassen.",
          "sentenceEn": "When the fire alarm went off, all guests had to leave the building immediately.",
          "options": [
            [
              "a",
              "later / afterward",
              "Later corresponds to „später“.",
              "„Later“ heißt „später“."
            ],
            [
              "b",
              "gradually / slowly",
              "Gradually corresponds to „allmählich“ or „langsam“.",
              "„Gradually“ heißt „allmählich“."
            ],
            [
              "c",
              "so far / until now",
              "Look closely at the false match! „so far“ is „bisher“; „sofort“ means immediately!",
              "Falscher Freund! „so far“ heißt „bisher“ — „sofort“ bedeutet unverzüglich/gleich!"
            ],
            [
              "d",
              "immediately / at once",
              "Correct: „sofort“ means without any delay, right now.",
              "Richtig: „sofort“ bedeutet „auf der Stelle / ohne jede Verzögerung“."
            ]
          ],
          "correct": "d",
          "shortDe": "„sofort“ = immediately / right away (nicht „so far“!).",
          "shortEn": "“sofort” = immediately (never “so far”!).",
          "tipDe": "Häufiger Englisch-Denkfehler: „so far“ klingt ähnlich wie „sofort“, heißt aber „bisher“ — „sofort“ heißt always „right away“!",
          "tipEn": "Watch out: „sofort“ looks a tiny bit like English “so far”, which is actually „bisher“. „sofort“ ALWAYS means immediately!"
      }),
      meaningItem({
          "num": 14,
          "id": "vm6-14",
          "term": "endlich",
          "posDe": "Adverb",
          "sentenceDe": "Nach drei Stunden im Stau sind wir endlich gut im Hotel angekommen.",
          "sentenceEn": "After three hours in a traffic jam, we finally arrived safely at the hotel.",
          "options": [
            [
              "a",
              "finally / at last",
              "Correct: „endlich“ expresses relief that something long-awaited happened at last.",
              "Richtig: „endlich“ zeigt Erleichterung, dass etwas nach langem Warten passiert ist."
            ],
            [
              "b",
              "possibly / maybe",
              "Possibly corresponds to „eventuell“ or „vielleicht“.",
              "„Possibly“ heißt „eventuell“ oder „vielleicht“."
            ],
            [
              "c",
              "endless / infinite",
              "Endless corresponds to „endlos“ (opposite!).",
              "„Endless“ ist das Gegenteil und heißt „endlos“."
            ],
            [
              "d",
              "quickly / hastily",
              "Quickly corresponds to „schnell“.",
              "„Quickly“ heißt „schnell“."
            ]
          ],
          "correct": "a",
          "shortDe": "„endlich“ = finally / at last.",
          "shortEn": "“endlich” = finally / at last.",
          "tipDe": "Unterscheide: „endlich“ (= finally, with emotion/relief) vs. „schließlich“ (= eventually/after all) vs. „endlos“ (= endless).",
          "tipEn": "Nuance: „endlich“ expresses relief (“finally!”), whereas „endlos“ means endless."
      }),
      meaningItem({
          "num": 15,
          "id": "vm6-15",
          "term": "die Auskunft (Auskünfte)",
          "posDe": "Nomen",
          "sentenceDe": "Am Schalter für Auskünfte erhalten Fahrgäste alle Informationen zu Anschlüssen.",
          "sentenceEn": "At the information counter, passengers get all details about connections.",
          "options": [
            [
              "a",
              "exit / departure gate",
              "Exit corresponds to „der Ausgang“ or „die Ausfahrt“.",
              "„Exit“ heißt „der Ausgang“."
            ],
            [
              "b",
              "lodging / hotel stay",
              "Accommodation corresponds to „die Unterkunft“ — don’t mix up Auskunft vs. Unterkunft!",
              "Achtung: „Unterkunft“ = Übernachtung/Wohnung, aber „Auskunft“ = Information!"
            ],
            [
              "c",
              "information / info desk",
              "Correct: „die Auskunft“ means specific helpful information or the info desk.",
              "Richtig: „die Auskunft“ bezeichnet eine erbetene Information oder den Infoschalter."
            ],
            [
              "d",
              "origin / hometown",
              "Origin corresponds to „die Herkunft“.",
              "„Origin“ heißt „die Herkunft“."
            ]
          ],
          "correct": "c",
          "shortDe": "„die Auskunft“ = information / inquiry desk (vs. Unterkunft!).",
          "shortEn": "“die Auskunft” = information / info desk.",
          "tipDe": "Dreifach-Verwechslungsgefahr im B1-Test: „Auskunft“ (= info), „Unterkunft“ (= accommodation), „Zukunft“ (= future)!",
          "tipEn": "Big telc B1 „-kunft“ trio: „Auskunft“ (information), „Unterkunft“ (accommodation), „Zukunft“ (future)."
      }),
      meaningItem({
          "num": 16,
          "id": "vm6-16",
          "term": "der Beitrag (Beiträge)",
          "posDe": "Nomen",
          "sentenceDe": "Für die Mitgliedschaft im Sportverein zahlt man einen monatlichen Beitrag von 25 Euro.",
          "sentenceEn": "For membership in the sports club, you pay a monthly fee/contribution of 25 euros.",
          "options": [
            [
              "a",
              "fee / contribution",
              "Correct: „der Beitrag“ means a financial fee/contribution (or an article/online post).",
              "Richtig: „der Beitrag“ ist ein finanzieller Mitgliedsbeitrag oder ein Text-/Onlinebeitrag."
            ],
            [
              "b",
              "contract / agreement",
              "Contract corresponds to „der Vertrag“ (watch „Vertrag“ vs. „Beitrag“!).",
              "Nicht verwechseln mit „der Vertrag“ (= contract)!"
            ],
            [
              "c",
              "salary / monthly pay",
              "Salary corresponds to „das Gehalt“.",
              "„Salary“ heißt „das Gehalt“."
            ],
            [
              "d",
              "discount / voucher",
              "Discount corresponds to „der Rabatt“.",
              "„Discount“ heißt „der Rabatt“."
            ]
          ],
          "correct": "a",
          "shortDe": "„der Beitrag“ = fee / contribution (vs. der Vertrag!).",
          "shortEn": "“der Beitrag” = fee / contribution / article.",
          "tipDe": "Wichtig in Verträgen/Anzeigen: „der Beitrag“ (= contribution/dues/post) vs. „der Vertrag“ (= contract) vs. „der Betrag“ (= total amount).",
          "tipEn": "Look carefully at spelling: „der Beitrag“ (contribution/dues/post) vs. „der Betrag“ (amount of money) vs. „der Vertrag“ (contract)."
      }),
      meaningItem({
          "num": 17,
          "id": "vm6-17",
          "term": "die Bedingung (-en)",
          "posDe": "Nomen",
          "sentenceDe": "Lesen Sie die Teilnahmebedingungen, bevor Sie sich für das Gewinnspiel anmelden.",
          "sentenceEn": "Read the terms/conditions of participation before registering for the competition.",
          "options": [
            [
              "a",
              "equipment / tools",
              "Equipment corresponds to „die Ausrüstung“.",
              "„Equipment“ heißt „die Ausrüstung“."
            ],
            [
              "b",
              "condition / term",
              "Correct: „die Bedingung“ means a condition or rule that must be met (z. B. Arbeitsbedingungen).",
              "Richtig: „die Bedingung“ ist eine Regel oder Voraussetzung (oft im Plural: Bedingungen)."
            ],
            [
              "c",
              "service / waitstaff",
              "Watch the ending! „die Bedienung“ (with ie, no g) means service / waiter.",
              "Achtung: „Bedienung“ (ohne g) = Service/Kellner, „Bedingung“ = condition!"
            ],
            [
              "d",
              "reason / explanation",
              "Explanation corresponds to „die Erklärung“.",
              "„Explanation“ heißt „die Erklärung“."
            ]
          ],
          "correct": "b",
          "shortDe": "„die Bedingung“ = condition / terms (vs. Bedienung!).",
          "shortEn": "“die Bedingung” = condition / term.",
          "tipDe": "Häufige Zusammensetzung im B1-Test: „Teilnahmebedingungen“ (terms of participation), „Arbeitsbedingungen“ (working conditions).",
          "tipEn": "Very common compound words: „Arbeitsbedingungen“ (working conditions), „unter einer Bedingung“ (on one condition). Don’t confuse with „Bedienung“ (service)."
      }),
      meaningItem({
          "num": 18,
          "id": "vm6-18",
          "term": "die Entscheidung (-en)",
          "posDe": "Nomen",
          "sentenceDe": "Ein Umzug in eine andere Stadt ist eine wichtige Entscheidung für die ganze Familie.",
          "sentenceEn": "Moving to another city is an important decision for the whole family.",
          "options": [
            [
              "a",
              "apology / excuse",
              "Watch out! „die Entschuldigung“ = apology; „die Entscheidung“ = decision!",
              "Nicht verwechseln: „Entschuldigung“ = apology, „Entscheidung“ = decision!"
            ],
            [
              "b",
              "disappointment / letdown",
              "Disappointment corresponds to „die Enttäuschung“.",
              "„Disappointment“ heißt „die Enttäuschung“."
            ],
            [
              "c",
              "discovery / invention",
              "Discovery corresponds to „die Entdeckung“.",
              "„Discovery“ heißt „die Entdeckung“."
            ],
            [
              "d",
              "decision / choice",
              "Correct: „die Entscheidung“ comes from „sich entscheiden“ (= to decide).",
              "Richtig: „die Entscheidung“ gehört zum Verb „sich entscheiden“ (= eine Wahl treffen)."
            ]
          ],
          "correct": "d",
          "shortDe": "„die Entscheidung“ = decision (Verb: sich entscheiden).",
          "shortEn": "“die Entscheidung” = decision.",
          "tipDe": "Feste Nomen-Verb-Verbindung für B1: „eine Entscheidung treffen“ (= to make a decision)!",
          "tipEn": "Fixed B1 phrase: „eine Entscheidung treffen“ = to make a decision (don’t use „machen“ in formal writing!)."
      }),
      meaningItem({
          "num": 19,
          "id": "vm6-19",
          "term": "der Erfolg (-e)",
          "posDe": "Nomen",
          "sentenceDe": "Mit viel Übung und Geduld hatte sie bei der Deutschprüfung großen Erfolg.",
          "sentenceEn": "With a lot of practice and patience, she had great success in the German exam.",
          "options": [
            [
              "a",
              "result / score",
              "Result corresponds to „das Ergebnis“.",
              "„Result“ heißt „das Ergebnis“."
            ],
            [
              "b",
              "consequence / sequel",
              "Consequence corresponds to „die Folge“.",
              "„Consequence“ heißt „die Folge“."
            ],
            [
              "c",
              "success / achievement",
              "Correct: „der Erfolg“ means achieving a goal or doing well.",
              "Richtig: „der Erfolg“ bedeutet, dass etwas gut geklappt hat („erfolgreich“ = successful)."
            ],
            [
              "d",
              "effort / difficulty",
              "Effort corresponds to „die Mühe“ or „die Anstrengung“.",
              "„Effort“ heißt „die Mühe“."
            ]
          ],
          "correct": "c",
          "shortDe": "„der Erfolg“ = success (Adjektiv: erfolgreich).",
          "shortEn": "“der Erfolg” = success.",
          "tipDe": "Wichtige Wortfamilie: „der Erfolg“ (success) -> „erfolgreich“ (successful) -> „Viel Erfolg!“ (Good luck / much success!).",
          "tipEn": "Easy family to remember: „der Erfolg“ = success; „erfolgreich“ = successful."
      }),
      meaningItem({
          "num": 20,
          "id": "vm6-20",
          "term": "das Ergebnis (-se)",
          "posDe": "Nomen",
          "sentenceDe": "Die Ergebnisse der Umfrage werden nächste Woche auf unserer Website veröffentlicht.",
          "sentenceEn": "The results of the survey will be published on our website next week.",
          "options": [
            [
              "a",
              "experience / event",
              "Watch the false look-alike! „das Erlebnis“ (with l) = experience/adventure; „das Ergebnis“ (with g) = result!",
              "Verwechslungsgefahr: „Erlebnis“ = experience/event, „Ergebnis“ = result!"
            ],
            [
              "b",
              "result / outcome",
              "Correct: „das Ergebnis“ is the outcome of a test, survey, or match.",
              "Richtig: „das Ergebnis“ zeigt den Ausgang eines Tests, einer Studie oder eines Spiels."
            ],
            [
              "c",
              "permission / permit",
              "Permission corresponds to „die Erlaubnis“.",
              "„Permission“ heißt „die Erlaubnis“."
            ],
            [
              "d",
              "memory / souvenir",
              "Memory corresponds to „die Erinnerung“.",
              "„Memory“ heißt „die Erinnerung“."
            ]
          ],
          "correct": "b",
          "shortDe": "„das Ergebnis“ (mit g) = result (vs. das Erlebnis = experience!).",
          "shortEn": "“das Ergebnis” = result / outcome.",
          "tipDe": "Klassiker in Prüfungen: „das ErgeBnis“ (= result) vs. „das ErleBnis“ (= memorable experience, von „erleben“).",
          "tipEn": "Key B1 pair: „das Ergebnis“ = result (from „ergeben“), while „das Erlebnis“ = an experience you lived through („erleben“)."
      }),
    ],
  },
  {
    id: "vocab-meaning-07",
    orderNumber: 7,
    cefrLevel: "B1",
    testType: "meaning_match",
    titleDe: "B1 Bedeutungen 7 · Alltag, Gesellschaft & Verbrauch",
    titleEn: "B1 Meaning 7 · Everyday Formal & Society Core",
    themeDe: "Gebühren, Maßnahmen, Vorteile/Nachteile, Verbrauch & Ziele",
    themeEn: "Fees, measures, pros/cons, consumption & key goals",
    descriptionDe: "20 häufige B1-Nomen und Verben für Verbrauchertexte, Umwelt, Statistik und Diskussionen.",
    descriptionEn: "20 high-utility B1 nouns and verbs from consumer notices, environment articles, and discussions.",
    recommendedMinutes: 15,
    passThreshold: 12,
    questions: [
      meaningItem({
          "num": 1,
          "id": "vm7-01",
          "term": "die Gebühr (-en)",
          "posDe": "Nomen",
          "sentenceDe": "Für die verspätete Rückgabe der Bücher verlangt die Bibliothek eine kleine Gebühr.",
          "sentenceEn": "For returning books late, the library charges a small fee.",
          "options": [
            [
              "a",
              "birth / origin",
              "Look closely! „die Geburt“ = birth; „die Gebühr“ = fee/charge!",
              "Nicht verwechseln: „Geburt“ (mit t) = birth, „Gebühr“ (mit h) = fee!"
            ],
            [
              "b",
              "fine / penalty",
              "A court/criminal sentence is „die Strafe“.",
              "Eine Strafe im Rechtssinn heißt „die Strafe“."
            ],
            [
              "c",
              "fee / charge",
              "Correct: „die Gebühr“ is an official or service charge (e.g., Prüfungsgebühr, Eintritt/Gebühren).",
              "Richtig: „die Gebühr“ ist ein Preis für amtliche Leistungen, Banken oder Ausleihen."
            ],
            [
              "d",
              "bill / receipt",
              "Receipt corresponds to „die Quittung“ or „die Rechnung“.",
              "„Receipt“ heißt „die Quittung“."
            ]
          ],
          "correct": "c",
          "shortDe": "„die Gebühr“ = fee / charge (gebührenfrei = free of charge).",
          "shortEn": "“die Gebühr” = fee / charge.",
          "tipDe": "Steht sehr oft in Hinweisen: „gebührenfrei“ (= free of charge, no fee) vs. „gebührenpflichtig“ (= subject to a fee)!",
          "tipEn": "Notice the pair in reading texts: „gebührenfrei“ (= free of charge) vs. „gebührenpflichtig“ (= paid / fee required)."
      }),
      meaningItem({
          "num": 2,
          "id": "vm7-02",
          "term": "der Durchschnitt",
          "posDe": "Nomen",
          "sentenceDe": "Im Durchschnitt verbringen Jugendliche in dieser Studie zwei Stunden täglich am Smartphone.",
          "sentenceEn": "On average, young people in this study spend two hours daily on their smartphones.",
          "options": [
            [
              "a",
              "average / mean",
              "Correct: „im Durchschnitt“ / „der Durchschnitt“ means the statistical average.",
              "Richtig: „der Durchschnitt“ bezeichnet den Mittelwert (im Durchschnitt = average)."
            ],
            [
              "b",
              "majority / most",
              "Majority corresponds to „die Mehrheit“.",
              "„Majority“ heißt „die Mehrheit“."
            ],
            [
              "c",
              "percentage / fraction",
              "Percentage corresponds to „der Prozentsatz“.",
              "„Percentage“ heißt „der Prozentsatz“."
            ],
            [
              "d",
              "section / passage",
              "Section corresponds to „der Abschnitt“.",
              "„Section“ heißt „der Abschnitt“."
            ]
          ],
          "correct": "a",
          "shortDe": "„der Durchschnitt“ = average („im Durchschnitt“ = on average).",
          "shortEn": "“der Durchschnitt” = average.",
          "tipDe": "Adjektiv dazu in telc-Texten: „durchschnittlich“ (= on average / average, z. B. das durchschnittliche Einkommen).",
          "tipEn": "Adjective form: „durchschnittlich“ (= on average / average). Seen frequently in B1 study/survey summaries."
      }),
      meaningItem({
          "num": 3,
          "id": "vm7-03",
          "term": "der Überblick",
          "posDe": "Nomen",
          "sentenceDe": "Diese kurze Tabelle gibt Ihnen einen schnellen Überblick über alle Kurstermine.",
          "sentenceEn": "This short table gives you a quick overview of all course dates.",
          "options": [
            [
              "a",
              "opinion / perspective",
              "Opinion corresponds to „die Meinung“ or „die Ansicht“.",
              "„Opinion“ heißt „die Meinung“."
            ],
            [
              "b",
              "overview / summary view",
              "Correct: „der Überblick“ means a broad overview or big-picture summary.",
              "Richtig: „der Überblick“ ist eine zusammengefasste Gesamtschau."
            ],
            [
              "c",
              "review / critique",
              "Critique/review corresponds to „die Kritik“ or „die Bewertung“.",
              "„Review/critique“ entspricht „die Kritik“ oder „die Bewertung“."
            ],
            [
              "d",
              "view / scenery",
              "Scenery/view from a window is „die Aussicht“ or „der Blick“.",
              "Landschaftsaussicht heißt „die Aussicht“."
            ]
          ],
          "correct": "b",
          "shortDe": "„der Überblick“ = overview.",
          "shortEn": "“der Überblick” = overview.",
          "tipDe": "Wörtlich „over“ (über) + „look“ (Blick) -> overview! Phrase: „einen Überblick bekommen / geben“.",
          "tipEn": "Literal translation works great: „über“ (over) + „Blick“ (look/view) = overview!"
      }),
      meaningItem({
          "num": 4,
          "id": "vm7-04",
          "term": "die Lösung (-en)",
          "posDe": "Nomen",
          "sentenceDe": "Nach einer langen Diskussion haben wir gemeinsam eine gute Lösung für das Problem gefunden.",
          "sentenceEn": "After a long discussion, we found a good solution to the problem together.",
          "options": [
            [
              "a",
              "excuse / explanation",
              "Excuse corresponds to „die Ausrede“.",
              "„Excuse“ heißt „die Ausrede“."
            ],
            [
              "b",
              "question / inquiry",
              "Question corresponds to „die Frage“.",
              "„Question“ heißt „die Frage“."
            ],
            [
              "c",
              "promise / deal",
              "Promise corresponds to „das Versprechen“.",
              "„Promise“ heißt „das Versprechen“."
            ],
            [
              "d",
              "solution / answer",
              "Correct: „die Lösung“ is the answer or resolution to a problem or exercise.",
              "Richtig: „die Lösung“ ist der Weg zur Behebung eines Problems oder die richtige Antwort."
            ]
          ],
          "correct": "d",
          "shortDe": "„die Lösung“ = solution / answer (Verb: lösen).",
          "shortEn": "“die Lösung” = solution / answer.",
          "tipDe": "Feste Kombinationen: „eine Lösung finden“ (find a solution), „ein Problem lösen“ (solve a problem).",
          "tipEn": "Common B1 pairing: „eine Lösung finden“ (find a solution) and „eine Aufgabe lösen“ (solve a task)."
      }),
      meaningItem({
          "num": 5,
          "id": "vm7-05",
          "term": "die Maßnahme (-n)",
          "posDe": "Nomen",
          "sentenceDe": "Um Energie zu sparen, hat die Schule mehrere neue Maßnahmen eingeführt.",
          "sentenceEn": "To save energy, the school introduced several new measures/steps.",
          "options": [
            [
              "a",
              "measure / action step",
              "Correct: „die Maßnahme“ means an official step or action taken to achieve a goal or prevent a problem.",
              "Richtig: „die Maßnahme“ ist ein konkreter Schritt oder eine Regelung, um ein Ziel zu erreichen."
            ],
            [
              "b",
              "measurement / size",
              "Clothing/length measurement is „das Maß“ or „die Größe“.",
              "Körper-/Längenmaß heißt „das Maß“ oder „die Größe“."
            ],
            [
              "c",
              "crowd / huge number",
              "Crowd/mass corresponds to „die Masse“ or „die Menge“.",
              "„Crowd/mass“ heißt „die Masse“ oder „die Menge“."
            ],
            [
              "d",
              "opinion / statement",
              "Opinion corresponds to „die Meinung“.",
              "„Opinion“ heißt „die Meinung“."
            ]
          ],
          "correct": "a",
          "shortDe": "„die Maßnahme“ = measure / action step.",
          "shortEn": "“die Maßnahme” = measure / action step.",
          "tipDe": "Schlüsselwort in B1-Umwelt- & Gesundheitstexten: „Maßnahmen ergreifen / einführen“ (= take measures/steps).",
          "tipEn": "High-frequency noun in reading articles: „Maßnahmen ergreifen“ = to take action/steps."
      }),
      meaningItem({
          "num": 6,
          "id": "vm7-06",
          "term": "die Gefahr (-en)",
          "posDe": "Nomen",
          "sentenceDe": "Bei starkem Glatteis auf der Straße besteht eine hohe Gefahr für Unfälle.",
          "sentenceEn": "When there is heavy black ice on the road, there is a high danger/risk of accidents.",
          "options": [
            [
              "a",
              "speed / hurry",
              "Speed corresponds to „die Geschwindigkeit“.",
              "„Speed“ heißt „die Geschwindigkeit“."
            ],
            [
              "b",
              "safety / protection",
              "Safety corresponds to „die Sicherheit“ (opposite!).",
              "„Safety“ ist das Gegenteil („die Sicherheit“)."
            ],
            [
              "c",
              "danger / hazard",
              "Correct: „die Gefahr“ is a risk, danger, or hazard.",
              "Richtig: „die Gefahr“ bedeutet Bedrohung oder hohes Risiko („gefährlich“ = dangerous)."
            ],
            [
              "d",
              "trip / journey",
              "Wait: „die Fahrt“ = ride/trip; „die Gefahr“ = danger!",
              "Nicht verwechseln: „die Fahrt“ = ride/trip, „die Gefahr“ = danger!"
            ]
          ],
          "correct": "c",
          "shortDe": "„die Gefahr“ = danger / risk (Adjektiv: gefährlich).",
          "shortEn": "“die Gefahr” = danger / hazard.",
          "tipDe": "Wortfamilie: „die Gefahr“ (danger) -> „gefährlich“ (dangerous) -> „in Gefahr sein“ (be in danger).",
          "tipEn": "Remember via „gefährlich“ (dangerous): „die Gefahr“ is the noun = danger."
      }),
      meaningItem({
          "num": 7,
          "id": "vm7-07",
          "term": "der Schutz",
          "posDe": "Nomen",
          "sentenceDe": "Der Schutz der Umwelt ist heute eine Aufgabe, bei der alle mithelfen können.",
          "sentenceEn": "Protection of the environment is today a task in which everyone can help.",
          "options": [
            [
              "a",
              "dirt / trash pile",
              "Watch the ending! „der Schmutz“ (with m) = dirt; „der Schutz“ = protection!",
              "Vorsicht vor „Schmutz“ (mit m = dirt)! „Schutz“ (ohne m) = protection!"
            ],
            [
              "b",
              "protection / shelter",
              "Correct: „der Schutz“ (from „schützen“) means protection or safety.",
              "Richtig: „der Schutz“ kommt von „schützen“ und bedeutet Bewahrung vor Gefahren."
            ],
            [
              "c",
              "damage / harm done",
              "Damage corresponds to „der Schaden“.",
              "„Damage“ heißt „der Schaden“."
            ],
            [
              "d",
              "tax / customs duty",
              "Tax corresponds to „die Steuer“.",
              "„Tax“ heißt „die Steuer“."
            ]
          ],
          "correct": "b",
          "shortDe": "„der Schutz“ = protection (vgl. Umweltschutz, Datenschutz).",
          "shortEn": "“der Schutz” = protection.",
          "tipDe": "Taucht in vielen B1-Wörtern auf: „Umweltschutz“ (environmental protection), „Datenschutz“ (data privacy), „Sonnenschutz“!",
          "tipEn": "Builds dozens of telc words: „Umweltschutz“ (env. protection), „Datenschutz“ (data protection). Do NOT confuse with „Schmutz“ (= dirt)!"
      }),
      meaningItem({
          "num": 8,
          "id": "vm7-08",
          "term": "der Vorteil (-e)",
          "posDe": "Nomen",
          "sentenceDe": "Ein großer Vorteil des Arbeitens im Homeoffice ist, dass man keine Zeit im Stau verliert.",
          "sentenceEn": "A big advantage of working from home is that you don’t lose time in traffic.",
          "options": [
            [
              "a",
              "prejudice / bias",
              "Look closely at the prefix! „das Vorurteil“ = prejudice; „der Vorteil“ = advantage!",
              "Verwechslungsgefahr: „Vorurteil“ = prejudice, „Vorteil“ = advantage!"
            ],
            [
              "b",
              "share / portion",
              "Part/share corresponds to „der Anteil“.",
              "„Share“ heißt „der Anteil“."
            ],
            [
              "c",
              "suggestion / idea",
              "Suggestion corresponds to „der Vorschlag“.",
              "„Suggestion“ heißt „der Vorschlag“."
            ],
            [
              "d",
              "advantage / benefit",
              "Correct: „der Vorteil“ is a positive point or advantage (plural: die Vorteile).",
              "Richtig: „der Vorteil“ bezeichnet eine positive Seite oder einen Nutzen."
            ]
          ],
          "correct": "d",
          "shortDe": "„der Vorteil“ = advantage / benefit (Gegenteil: Nachteil).",
          "shortEn": "“der Vorteil” = advantage / benefit.",
          "tipDe": "Pflichtpaar für telc Sprechen Teil 2 & Schreiben: „Vor- und Nachteile“ (= pros and cons / advantages and disadvantages)!",
          "tipEn": "Essential Speaking & Writing pair: „Vor- und Nachteile“ = pros and cons (advantages & disadvantages)."
      }),
      meaningItem({
          "num": 9,
          "id": "vm7-09",
          "term": "der Nachteil (-e)",
          "posDe": "Nomen",
          "sentenceDe": "Der einzige Nachteil dieser günstigen Wohnung ist, dass sie keinen Aufzug hat.",
          "sentenceEn": "The only disadvantage of this affordable apartment is that it has no elevator.",
          "options": [
            [
              "a",
              "disadvantage / drawback",
              "Correct: „der Nachteil“ means a drawback, minus point, or disadvantage.",
              "Richtig: „der Nachteil“ bezeichnet einen negativen Punkt oder eine Schattenseite."
            ],
            [
              "b",
              "neighbor / resident",
              "Neighbor corresponds to „der Nachbar“.",
              "„Neighbor“ heißt „der Nachbar“."
            ],
            [
              "c",
              "message / news",
              "News/message corresponds to „die Nachricht“.",
              "„News“ heißt „die Nachricht“."
            ],
            [
              "d",
              "nighttime / evening",
              "Nighttime corresponds to „die Nachtzeit“.",
              "„Nighttime“ heißt „die Nacht“ / „Nachtzeit“."
            ]
          ],
          "correct": "a",
          "shortDe": "„der Nachteil“ = disadvantage / drawback.",
          "shortEn": "“der Nachteil” = disadvantage / drawback.",
          "tipDe": "Gegensatz merken: „Vor-“ (ahead/pro -> Vorteil) vs. „Nach-“ (behind/con -> Nachteil)!",
          "tipEn": "Easy contrast: „Vorteil“ (pro/advantage) vs. „Nachteil“ (con/disadvantage)."
      }),
      meaningItem({
          "num": 10,
          "id": "vm7-10",
          "term": "der Vergleich (-e)",
          "posDe": "Nomen",
          "sentenceDe": "Im Vergleich zum letzten Jahr sind die Strompreise leider wieder leicht gestiegen.",
          "sentenceEn": "In comparison to last year, electricity prices unfortunately rose slightly again.",
          "options": [
            [
              "a",
              "agreement / contract",
              "Contract corresponds to „der Vertrag“.",
              "„Contract“ heißt „der Vertrag“."
            ],
            [
              "b",
              "forgiveness / pardon",
              "Forgiveness corresponds to „die Verzeihung“.",
              "„Forgiveness“ heißt „die Verzeihung“."
            ],
            [
              "c",
              "comparison / contrast",
              "Correct: „der Vergleich“ comes from „vergleichen“ (= to compare).",
              "Richtig: „der Vergleich“ gehört zu „vergleichen“ und stellt zwei Dinge gegenüber."
            ],
            [
              "d",
              "loss / property damage",
              "Loss corresponds to „der Verlust“.",
              "„Loss“ heißt „der Verlust“."
            ]
          ],
          "correct": "c",
          "shortDe": "„der Vergleich“ = comparison („im Vergleich zu“).",
          "shortEn": "“der Vergleich” = comparison.",
          "tipDe": "Top-Formulierung in Sachtexten: „im Vergleich zu (+ Dativ)“ = compared to ...",
          "tipEn": "Key phrase in articles & charts: „im Vergleich zu ...“ = in comparison with / compared to ..."
      }),
      meaningItem({
          "num": 11,
          "id": "vm7-11",
          "term": "der Verbrauch",
          "posDe": "Nomen",
          "sentenceDe": "Mit modernen LED-Lampen lässt sich der Stromverbrauch im Haushalt deutlich senken.",
          "sentenceEn": "With modern LED bulbs, household electricity consumption can be lowered significantly.",
          "options": [
            [
              "a",
              "custom / tradition",
              "Tradition corresponds to „der Brauch“.",
              "„Tradition“ heißt „der Brauch“ oder „die Tradition“."
            ],
            [
              "b",
              "consumption / usage",
              "Correct: „der Verbrauch“ means how much fuel, water, electricity, or food is used up.",
              "Richtig: „der Verbrauch“ gibt die genutzte Menge von Strom, Wasser oder Benzin an."
            ],
            [
              "c",
              "production / output",
              "Production corresponds to „die Produktion“.",
              "„Production“ heißt „die Produktion“."
            ],
            [
              "d",
              "purchase / shopping",
              "Purchase corresponds to „der Einkauf“.",
              "„Purchase“ heißt „der Einkauf“."
            ]
          ],
          "correct": "b",
          "shortDe": "„der Verbrauch“ = consumption / usage (der Verbraucher = consumer).",
          "shortEn": "“der Verbrauch” = consumption (energy/water/fuel).",
          "tipDe": "Wichtige Wortfamilie in Zeitungstexten: „verbrauchen“ (consume), „der Verbrauch“ (consumption), „der Verbraucher“ (consumer).",
          "tipEn": "Same root as „brauchen“ (to need): „verbrauchen“ = to use up/consume -> „der Verbraucher“ = consumer."
      }),
      meaningItem({
          "num": 12,
          "id": "vm7-12",
          "term": "das Verhalten",
          "posDe": "Nomen",
          "sentenceDe": "Im Straßenverkehr kann ein rücksichtsvolles Verhalten viele Unfälle verhindern.",
          "sentenceEn": "In road traffic, considerate behavior can prevent many accidents.",
          "options": [
            [
              "a",
              "stop / bus stop",
              "Bus stop corresponds to „die Haltestelle“.",
              "Bushaltestelle heißt „die Haltestelle“."
            ],
            [
              "b",
              "content / contents",
              "Contents corresponds to „der Inhalt“.",
              "„Contents“ heißt „der Inhalt“."
            ],
            [
              "c",
              "proportion / ratio",
              "Ratio/relationship corresponds to „das Verhältnis“.",
              "„Relationship/ratio“ entspricht „das Verhältnis“."
            ],
            [
              "d",
              "behavior / conduct",
              "Correct: „das Verhalten“ comes from „sich verhalten“ (= to behave).",
              "Richtig: „das Verhalten“ beschreibt die Art, wie sich jemand benimmt oder reagiert."
            ]
          ],
          "correct": "d",
          "shortDe": "„das Verhalten“ = behavior / conduct.",
          "shortEn": "“das Verhalten” = behavior / conduct.",
          "tipDe": "Unterscheide: „das Verhalten“ (how you behave/act) vs. „das Verhältnis“ (relationship / ratio).",
          "tipEn": "From „sich verhalten“ (to behave): „das Verhalten“ = behavior/conduct."
      }),
      meaningItem({
          "num": 13,
          "id": "vm7-13",
          "term": "die Wirkung (-en)",
          "posDe": "Nomen",
          "sentenceDe": "Dieses pflanzliche Medikament hat bei leichten Kopfschmerzen eine sehr gute Wirkung.",
          "sentenceEn": "This herbal medicine has a very good effect on mild headaches.",
          "options": [
            [
              "a",
              "effect / impact",
              "Correct: „die Wirkung“ (from „wirken“) means the effect or result something produces.",
              "Richtig: „die Wirkung“ zeigt den Effekt eines Mittels, einer Werbung oder Maßnahme."
            ],
            [
              "b",
              "reality / truth",
              "Reality corresponds to „die Wirklichkeit“ (close in look!).",
              "Achtung: „Wirklichkeit“ = reality, „Wirkung“ = effect!"
            ],
            [
              "c",
              "warning / alert",
              "Warning corresponds to „die Warnung“.",
              "„Warning“ heißt „die Warnung“."
            ],
            [
              "d",
              "work / job",
              "Work corresponds to „die Arbeit“ or „das Werk“.",
              "„Work“ heißt „die Arbeit“."
            ]
          ],
          "correct": "a",
          "shortDe": "„die Wirkung“ = effect / impact (Nebenwirkung = side effect).",
          "shortEn": "“die Wirkung” = effect / impact.",
          "tipDe": "Bekannt aus dem Beipackzettel / B1-Gesundheitstext: „die Nebenwirkung“ (= side effect) & „wirksam“ (= effective).",
          "tipEn": "Think of „Nebenwirkung“ (side effect on medicine packs) -> „Wirkung“ = effect/impact."
      }),
      meaningItem({
          "num": 14,
          "id": "vm7-14",
          "term": "das Ziel (-e)",
          "posDe": "Nomen",
          "sentenceDe": "Mein wichtigstes Ziel für dieses Jahr ist es, die B1-Prüfung gut zu bestehen.",
          "sentenceEn": "My most important goal for this year is to pass the B1 exam well.",
          "options": [
            [
              "a",
              "deadline / time limit",
              "Deadline corresponds to „die Frist“.",
              "„Deadline“ heißt „die Frist“."
            ],
            [
              "b",
              "number / figure",
              "Look closely at the spelling! „die Zahl“ = number; „das Ziel“ = goal / destination!",
              "Vorsicht: „Zahl“ = number, „Ziel“ = goal / destination!"
            ],
            [
              "c",
              "goal / destination",
              "Correct: „das Ziel“ means both a personal goal and a travel destination (Reiseziel).",
              "Richtig: „das Ziel“ bedeutet persönliches Vorhaben oder geografischer Zielort."
            ],
            [
              "d",
              "duty / obligation",
              "Duty corresponds to „die Pflicht“.",
              "„Duty“ heißt „die Pflicht“."
            ]
          ],
          "correct": "c",
          "shortDe": "„das Ziel“ = goal / destination.",
          "shortEn": "“das Ziel” = goal / aim / destination.",
          "tipDe": "Wichtige Ausdrücke: „Reiseziel“ (= destination), „ein Ziel erreichen“ (= achieve a goal).",
          "tipEn": "Covers two common B1 ideas: personal „Ziel“ (goal) and „Reiseziel“ (travel destination)."
      }),
      meaningItem({
          "num": 15,
          "id": "vm7-15",
          "term": "veröffentlichen",
          "posDe": "Verb",
          "sentenceDe": "Die Stadtverwaltung hat die neuen Öffnungszeiten gestern auf ihrer Website veröffentlicht.",
          "sentenceEn": "The city administration published the new opening hours on its website yesterday.",
          "options": [
            [
              "a",
              "to open / unlock",
              "Opening a door/shop is „öffnen“ — „veröffentlichen“ means to publish publicly!",
              "Eine Tür öffnen heißt „öffnen“; „veröffentlichen“ = für alle publizieren!"
            ],
            [
              "b",
              "to publish / release",
              "Correct: „veröffentlichen“ means to make a report, book, or notice available to the public.",
              "Richtig: „veröffentlichen“ bedeutet „publizieren / öffentlich bekannt machen“."
            ],
            [
              "c",
              "to translate / render",
              "To translate corresponds to „übersetzen“.",
              "„To translate“ heißt „übersetzen“."
            ],
            [
              "d",
              "to hide / conceal",
              "To keep secret corresponds to „geheim halten“.",
              "„To keep secret“ heißt „geheim halten“."
            ]
          ],
          "correct": "b",
          "shortDe": "„veröffentlichen“ = to publish / release.",
          "shortEn": "“veröffentlichen” = to publish / make public.",
          "tipDe": "Erkenne „öffentlich“ (= public) inside „veröffentlichen“ (= make public / publish)!",
          "tipEn": "Spot „öffentlich“ (public) in the middle -> to make public = to publish."
      }),
      meaningItem({
          "num": 16,
          "id": "vm7-16",
          "term": "verursachen",
          "posDe": "Verb",
          "sentenceDe": "Ein technischer Defekt an der Ampel hat heute Morgen einen langen Stau verursacht.",
          "sentenceEn": "A technical fault at the traffic light caused a long traffic jam this morning.",
          "options": [
            [
              "a",
              "to avoid / prevent",
              "To avoid corresponds to „vermeiden“.",
              "„To avoid“ heißt „vermeiden“."
            ],
            [
              "b",
              "to repair / solve",
              "To repair corresponds to „reparieren“.",
              "„To repair“ heißt „reparieren“."
            ],
            [
              "c",
              "to search / look for",
              "Watch out for „suchen“ vs. „die Ursache“ (= cause)!",
              "Nicht mit „suchen“ verwechseln: „die Ursache“ heißt cause -> „verursachen“ = cause!"
            ],
            [
              "d",
              "to cause / bring about",
              "Correct: „verursachen“ (from „die Ursache“ = cause) means to cause something (often damage or problems).",
              "Richtig: „verursachen“ bedeutet „der Auslöser / der Grund für etwas sein“."
            ]
          ],
          "correct": "d",
          "shortDe": "„verursachen“ = to cause (die Ursache = the cause).",
          "shortEn": "“verursachen” = to cause.",
          "tipDe": "Steht oft bei Verkehrs-, Umwelt- und Reklamationsthemen: „Kosten / einen Schaden / einen Stau verursachen“.",
          "tipEn": "Comes from „die Ursache“ (cause) -> „verursachen“ = to cause (a delay, damage, costs)."
      }),
      meaningItem({
          "num": 17,
          "id": "vm7-17",
          "term": "verzichten",
          "posDe": "Verb",
          "sentenceDe": "Viele Menschen möchten im Alltag zumindest manchmal auf ihr Auto verzichten.",
          "sentenceEn": "Many people want to do without / give up their car at least sometimes in everyday life.",
          "options": [
            [
              "a",
              "to do without / give up",
              "Correct: „verzichten auf (+ Akk.)“ means willingly doing without or renouncing something.",
              "Richtig: „auf etwas verzichten“ bedeutet, freiwillig auf etwas zu setzen, das man nicht nutzt/kauft."
            ],
            [
              "b",
              "to report / tell",
              "Wait: „berichten“ (with b) = report; „verzichten“ = do without!",
              "Achtung: „berichten“ = report, „verzichten“ = do without!"
            ],
            [
              "c",
              "to insist on / demand",
              "To insist on corresponds to „bestehen auf“ (opposite!).",
              "Auf etwas bestehen ist das Gegenteil („bestehen auf“)."
            ],
            [
              "d",
              "to wait / expect",
              "To wait corresponds to „warten“.",
              "„To wait“ heißt „warten“."
            ]
          ],
          "correct": "a",
          "shortDe": "„verzichten (auf)“ = to do without / give up.",
          "shortEn": "“verzichten (auf)” = to do without / give up.",
          "tipDe": "Merke auch die feste Präposition: immer „verzichten AUF + Akkusativ“ (auf Zucker / aufs Auto verzichten).",
          "tipEn": "Always pairs with „auf + Accusative“: „auf Fleisch verzichten“ = to give up / do without meat."
      }),
      meaningItem({
          "num": 18,
          "id": "vm7-18",
          "term": "unterstützen",
          "posDe": "Verb",
          "sentenceDe": "Unsere Nachbarn haben uns beim Umzug in die neue Wohnung tatkräftig unterstützt.",
          "sentenceEn": "Our neighbors actively supported/helped us when moving into the new apartment.",
          "options": [
            [
              "a",
              "to interrupt / disturb",
              "To interrupt is „unterbrechen“ (don’t confuse the „unter-“ prefix!).",
              "Nicht mit „unterbrechen“ (= interrupt) verwechseln!"
            ],
            [
              "b",
              "to examine / inspect",
              "To examine/check is „untersuchen“.",
              "„To examine“ heißt „untersuchen“."
            ],
            [
              "c",
              "to support / assist",
              "Correct: „unterstützen“ means to help, back up, or financially/practically support someone.",
              "Richtig: „unterstützen“ bedeutet, jemandem aktiv zur Seite zu stehen oder zu helfen."
            ],
            [
              "d",
              "to sign / confirm",
              "To sign is „unterschreiben“.",
              "„To sign“ heißt „unterschreiben“."
            ]
          ],
          "correct": "c",
          "shortDe": "„unterstützen“ = to support / help.",
          "shortEn": "“unterstützen” = to support / help.",
          "tipDe": "Achte auf die vier wichtigen „unter-“-Verben: unterstützen (support), unterschreiben (sign), unterbrechen (interrupt), untersuchen (examine).",
          "tipEn": "Key B1 „unter-“ verbs: unterstützen (support), unterschreiben (sign), unterbrechen (interrupt), untersuchen (examine)."
      }),
      meaningItem({
          "num": 19,
          "id": "vm7-19",
          "term": "sich lohnen",
          "posDe": "Verb",
          "sentenceDe": "Die Bahnfahrt dauert zwar etwas länger, aber die schöne Aussicht durch die Berge lohnt sich wirklich.",
          "sentenceEn": "The train ride takes a bit longer, but the beautiful view through the mountains is really worth it.",
          "options": [
            [
              "a",
              "to rent / borrow money",
              "To rent corresponds to „mieten“; to borrow is „sich leihen“.",
              "„To rent“ heißt „mieten“, „to borrow“ heißt „sich leihen“."
            ],
            [
              "b",
              "to pay off / be worthwhile",
              "Correct: „es lohnt sich“ means an effort, price, or trip is truly worth it.",
              "Richtig: „sich lohnen“ bedeutet, dass sich die Mühe, die Zeit oder das Geld auszahlt."
            ],
            [
              "c",
              "to earn / receive wages",
              "Look closely at „der Lohn“ (wage) vs. „sich lohnen“ (= be worth it)!",
              "„Der Lohn“ bedeutet Gehalt, aber „sich lohnen“ bedeutet „wert sein / sich auszahlen“."
            ],
            [
              "d",
              "to live / reside abroad",
              "Wait: „wohnen“ (with w) = to live; „sich lohnen“ (with l) = to be worth it!",
              "Vorsicht vor „wohnen“ (= wohnen/leben)!"
            ]
          ],
          "correct": "b",
          "shortDe": "„sich lohnen“ = to be worth it / worthwhile.",
          "shortEn": "“sich lohnen” = to be worth it / pay off.",
          "tipDe": "Sehr nützlicher Ausdruck für Bewertungen & Empfehlungen: „Der Ausflug / Der Kurs lohnt sich absolut!“",
          "tipEn": "Great phrase for reviews & Speaking recommendations: „Das lohnt sich!“ = It’s really worth it!"
      }),
      meaningItem({
          "num": 20,
          "id": "vm7-20",
          "term": "auswählen",
          "posDe": "Verb",
          "sentenceDe": "Im Online-Shop können Sie aus drei verschiedenen Zahlungsarten frei auswählen.",
          "sentenceEn": "In the online shop, you can freely choose/select from three different payment methods.",
          "options": [
            [
              "a",
              "to fill out / complete",
              "To fill out a form is „ausfüllen“.",
              "Ein Formular bearbeiten heißt „ausfüllen“."
            ],
            [
              "b",
              "to count / calculate",
              "Look at „zählen“ vs. „wählen“: „auswählen“ = choose/select!",
              "„Count“ gehört zu „zählen“, „auswählen“ kommt von „wählen“ (= wählen/aussuchen)!"
            ],
            [
              "c",
              "to exclude / leave out",
              "To exclude is „ausschließen“.",
              "„To exclude“ heißt „ausschließen“."
            ],
            [
              "d",
              "to choose / select",
              "Correct: „auswählen“ means to pick or select one option out of several.",
              "Richtig: „auswählen“ bedeutet „aussuchen / eine Entscheidung treffen“."
            ]
          ],
          "correct": "d",
          "shortDe": "„auswählen“ = to choose / select (die Auswahl = selection).",
          "shortEn": "“auswählen” = to choose / select.",
          "tipDe": "Wortfamilie: „wählen / auswählen“ (choose) -> „die Auswahl“ (selection/choice, z. B. große Auswahl).",
          "tipEn": "Connect to „die Auswahl“ (choice/selection in a store or menu) and „wählen“ (to choose/vote)."
      }),
    ],
  },
  {
    id: "vocab-meaning-08",
    orderNumber: 8,
    cefrLevel: "B1",
    testType: "meaning_match",
    titleDe: "B1 Bedeutungen 8 · Formulare, Verträge & Einkauf",
    titleEn: "B1 Meaning 8 · Forms, Contracts & Shopping",
    themeDe: "Anmeldung, Erstattung, Fristen, Nachweise & gültige Tickets",
    themeEn: "Registration, refunds, deadlines, proof documents & tickets",
    descriptionDe: "20 häufige Wörter aus telc-B1-Hinweisen, Formularen, Kundenservice-E-Mails und Anzeigen.",
    descriptionEn: "20 recurring B1 words from telc notices, registration forms, receipts, and service emails.",
    recommendedMinutes: 15,
    passThreshold: 12,
    questions: [
      meaningItem({
          "num": 1,
          "id": "vm8-01",
          "term": "sich anmelden",
          "posDe": "Verb",
          "sentenceDe": "Für den kostenlosen Computerkurs müssen Sie sich bis Freitag online anmelden.",
          "sentenceEn": "For the free computer course, you must register online by Friday.",
          "options": [
            [
              "a",
              "to sign up / register",
              "Correct: „sich anmelden“ means to register or sign up for a course, exam, or office address.",
              "Richtig: „sich anmelden“ bedeutet, sich für einen Kurs, Termin oder beim Amt einzutragen."
            ],
            [
              "b",
              "to cancel / log out",
              "To log out or cancel registration is „sich abmelden“.",
              "„Sich abmelden“ ist das Gegenteil (stornieren/ausloggen)."
            ],
            [
              "c",
              "to complain / report",
              "To complain is „sich beschweren“.",
              "Sich beklagen heißt „sich beschweren“."
            ],
            [
              "d",
              "to wait / apply",
              "To apply for a job is „sich bewerben“.",
              "Für einen Job nutzt man „sich bewerben“."
            ]
          ],
          "correct": "a",
          "shortDe": "„sich anmelden“ = to register / sign up.",
          "shortEn": "“sich anmelden” = to register / sign up.",
          "tipDe": "Wichtige Wortfamilie: die Anmeldung (registration), der Anmeldeschluss (registration deadline), sich abmelden (cancel/unregister).",
          "tipEn": "Exam family: „sich anmelden“ (register) -> „die Anmeldung“ (registration) -> „Anmeldeschluss“ (deadline)."
      }),
      meaningItem({
          "num": 2,
          "id": "vm8-02",
          "term": "sich abmelden",
          "posDe": "Verb",
          "sentenceDe": "Wer krank ist und nicht kommen kann, muss sich morgens im Sekretariat abmelden.",
          "sentenceEn": "Anyone who is sick and cannot come must notify/cancel their attendance at the office in the morning.",
          "options": [
            [
              "a",
              "to check in / register",
              "Check in / register is „sich anmelden“.",
              "Sich eintragen heißt „sich anmelden“."
            ],
            [
              "b",
              "to sign out / deregister",
              "Correct: „sich abmelden“ means to cancel attendance, deregister, or log out.",
              "Richtig: „sich abmelden“ heißt „absagen / einen Kurs oder Wohnsitz abmelden“ ."
            ],
            [
              "c",
              "to apologize / excuse",
              "To apologize is „sich entschuldigen“.",
              "Um Entschuldigung bitten heißt „sich entschuldigen“."
            ],
            [
              "d",
              "to welcome / invite",
              "To invite is „einladen“.",
              "Jemanden bitten zu kommen heißt „einladen“."
            ]
          ],
          "correct": "b",
          "shortDe": "„sich abmelden“ = to unregister / cancel / sign out.",
          "shortEn": "“sich abmelden” = to cancel attendance / deregister.",
          "tipDe": "Häufig auf Kurshinweisen in telc Lesen Teil 3: „Bei Verhinderung bitte rechtzeitig abmelden!“",
          "tipEn": "Common on B1 course notices: „sich abmelden“ = cancel/deregister (opposite of „sich anmelden“)."
      }),
      meaningItem({
          "num": 3,
          "id": "vm8-03",
          "term": "ausfüllen",
          "posDe": "Verb",
          "sentenceDe": "Bitte füllen Sie dieses Anmeldeformular vollständig und gut lesbar aus.",
          "sentenceEn": "Please fill out this registration form completely and legibly.",
          "options": [
            [
              "a",
              "to empty / throw out",
              "Empty out corresponds to „ausleeren“.",
              "Leer machen heißt „ausleeren“."
            ],
            [
              "b",
              "to sign / rubber-stamp",
              "To sign a paper is „unterschreiben“.",
              "Seinen Namen schreiben heißt „unterschreiben“."
            ],
            [
              "c",
              "to fill out / complete",
              "Correct: „ein Formular ausfüllen“ means to write all required details into a form.",
              "Richtig: „ausfüllen“ benutzt man immer bei Formularen, Anträgen und Fragebögen."
            ],
            [
              "d",
              "to print / photocopy",
              "To print is „ausdrucken“.",
              "Auf Papier bringen heißt „ausdrucken“."
            ]
          ],
          "correct": "c",
          "shortDe": "„ausfüllen“ = to fill out (a form/application).",
          "shortEn": "“ausfüllen” = to fill out (a form).",
          "tipDe": "Merke die feste Kombination in jedem telc B1 Formular: „ein Formular / einen Antrag ausfüllen“.",
          "tipEn": "Fixed phrase in exams & offices: „ein Formular ausfüllen“ = fill out a form."
      }),
      meaningItem({
          "num": 4,
          "id": "vm8-04",
          "term": "unterschreiben",
          "posDe": "Verb",
          "sentenceDe": "Der Mietvertrag ist erst gültig, wenn beide Personen ihn unterschrieben haben.",
          "sentenceEn": "The rental contract is only valid once both people have signed it.",
          "options": [
            [
              "a",
              "to underline / highlight",
              "To underline text is „unterstreichen“ (watch the spelling!).",
              "Text markieren heißt „unterstreichen“!"
            ],
            [
              "b",
              "to support / assist",
              "To support is „unterstützen“.",
              "Helfen heißt „unterstützen“."
            ],
            [
              "c",
              "to copy / rewrite",
              "To copy or write down is „abschreiben“.",
              "Kopieren beim Schreiben heißt „abschreiben“."
            ],
            [
              "d",
              "to sign / endorse",
              "Correct: „unterschreiben“ means to sign a letter, contract, or form.",
              "Richtig: „unterschreiben“ bedeutet, seinen Namen als Bestätigung unter ein Dokument zu setzen."
            ]
          ],
          "correct": "d",
          "shortDe": "„unterschreiben“ = to sign (die Unterschrift = signature).",
          "shortEn": "“unterschreiben” = to sign (signature).",
          "tipDe": "Wörtlich „unter“ (under) + „schreiben“ (write) = write under -> to sign! Nomen: „die Unterschrift“.",
          "tipEn": "Look at the parts: „unter“ (under) + „schreiben“ (write) -> to sign at the bottom! Noun: „die Unterschrift“."
      }),
      meaningItem({
          "num": 5,
          "id": "vm8-05",
          "term": "überweisen",
          "posDe": "Verb",
          "sentenceDe": "Sie können die Kursgebühr bequem per Online-Banking auf unser Konto überweisen.",
          "sentenceEn": "You can conveniently transfer the course fee to our account via online banking.",
          "options": [
            [
              "a",
              "to wire / transfer",
              "Correct: „überweisen“ means to send money from one bank account to another.",
              "Richtig: „überweisen“ heißt Geld elektronisch von Konto zu Konto schicken."
            ],
            [
              "b",
              "to pay / settle up",
              "Paying in cash is „bar bezahlen“.",
              "Mit Scheinen/Münzen zahlen heißt „bar bezahlen“."
            ],
            [
              "c",
              "to prove / verify",
              "To prove is „beweisen“ (not „überweisen“!).",
              "Nicht mit „beweisen“ (= belegen/zeigen) verwechseln!"
            ],
            [
              "d",
              "to borrow / owe",
              "To borrow is „sich leihen“.",
              "Etwas borgen heißt „sich leihen“."
            ]
          ],
          "correct": "a",
          "shortDe": "„überweisen“ = to transfer money (die Überweisung).",
          "shortEn": "“überweisen” = to transfer money.",
          "tipDe": "Verwechslung vermeiden: „überweisen“ = bank transfer (oder Arzt -> specialist referral), „beweisen“ = prove.",
          "tipEn": "Banking staple: „die Überweisung“ = bank transfer. Don’t confuse with „beweisen“ (to prove)."
      }),
      meaningItem({
          "num": 6,
          "id": "vm8-06",
          "term": "umtauschen",
          "posDe": "Verb",
          "sentenceDe": "Der Pullover passt leider nicht; zum Glück kann ich ihn mit dem Kassenbon umtauschen.",
          "sentenceEn": "Unfortunately the sweater doesn’t fit; luckily I can exchange it with the receipt.",
          "options": [
            [
              "a",
              "to repair / mend",
              "To repair is „reparieren“.",
              "Reparieren heißt „reparieren“."
            ],
            [
              "b",
              "to exchange / swap",
              "Correct: „umtauschen“ means exchanging purchased goods (size/color) or currency.",
              "Richtig: „umtauschen“ bedeutet, gekaufte Ware gegen ein anderes Produkt oder Geld zu tauschen."
            ],
            [
              "c",
              "to move / relocate",
              "To move apartments is „umziehen“ (look closely at „um-“!).",
              "Die Wohnung wechseln heißt „umziehen“."
            ],
            [
              "d",
              "to deceive / cheat",
              "To disappoint is „enttäuschen“.",
              "Enttäuschen heißt „enttäuschen“."
            ]
          ],
          "correct": "b",
          "shortDe": "„umtauschen“ = to exchange (goods/currency).",
          "shortEn": "“umtauschen” = to exchange (an item).",
          "tipDe": "Wichtige Wörter beim Einkauf & Reklamation: „umtauschen“ (exchange), „zurückgeben“ (return), „der Umtausch“ (exchange).",
          "tipEn": "Shopping & complaint word: „mit Kassenbon umtauschen“ = exchange with the receipt."
      }),
      meaningItem({
          "num": 7,
          "id": "vm8-07",
          "term": "erstatten",
          "posDe": "Verb",
          "sentenceDe": "Bei einer Zugverspätung von über 60 Minuten wird ein Teil des Ticketpreises erstattet.",
          "sentenceEn": "In case of a train delay of over 60 minutes, part of the ticket price is refunded/reimbursed.",
          "options": [
            [
              "a",
              "to increase / double",
              "To increase is „erhöhen“.",
              "Mehr verlangen heißt „erhöhen“."
            ],
            [
              "b",
              "to expect / wait",
              "To expect is „erwarten“.",
              "Etwas vermuten heißt „erwarten“."
            ],
            [
              "c",
              "to refund / reimburse",
              "Correct: „erstatten“ (or „zurückerstatten“) means paying money back to a customer.",
              "Richtig: „erstatten“ bedeutet „Kosten oder Geld zurückzahlen“ (z. B. die Erstattung)."
            ],
            [
              "d",
              "to permit / allow",
              "To allow is „gestatten“ or „erlauben“ (close in look!).",
              "Achtung: „gestatten“ = allow, „erstatten“ = refund!"
            ]
          ],
          "correct": "c",
          "shortDe": "„erstatten“ = to refund / reimburse.",
          "shortEn": "“erstatten” = to refund / reimburse.",
          "tipDe": "Top-Verb für telc Schreiben (Beschwerde): „Ich bitte Sie, mir die Kosten zu erstatten“ (= Please refund my costs).",
          "tipEn": "Golden B1 complaint letter phrase: „die Kosten erstatten“ = to reimburse/refund the expenses."
      }),
      meaningItem({
          "num": 8,
          "id": "vm8-08",
          "term": "ermäßigt",
          "posDe": "Adjektiv",
          "sentenceDe": "Schüler, Studierende und Senioren zahlen im Museum nur den ermäßigten Eintrittspreis.",
          "sentenceEn": "School pupils, university students, and seniors only pay the reduced admission price at the museum.",
          "options": [
            [
              "a",
              "free / complimentary",
              "Free of charge is „kostenlos“ or „gratis“.",
              "Ganz umsonst heißt „kostenlos“."
            ],
            [
              "b",
              "doubled / overpriced",
              "More expensive is „teurer“.",
              "Höherer Preis heißt „teurer“."
            ],
            [
              "c",
              "regular / standard",
              "Regular corresponds to „regulär“.",
              "Normaler Preis heißt „regulär“."
            ],
            [
              "d",
              "discounted / reduced",
              "Correct: „ermäßigt“ (die Ermäßigung) means a reduced price/concession rate.",
              "Richtig: „ermäßigt“ bedeutet günstiger durch einen Nachlass für bestimmte Gruppen."
            ]
          ],
          "correct": "d",
          "shortDe": "„ermäßigt“ = reduced / discounted (die Ermäßigung).",
          "shortEn": "“ermäßigt” = reduced / concession rate.",
          "tipDe": "Steht auf fast jeder Eintrittskarte & Anzeige in telc Lesen Teil 1/3: „Eintritt: 12 €, ermäßigt: 8 €“.",
          "tipEn": "Every museum/event notice uses „ermäßigt“ = concession / reduced price (different from „kostenlos“ = free!)."
      }),
      meaningItem({
          "num": 9,
          "id": "vm8-09",
          "term": "enthalten",
          "posDe": "Verb",
          "sentenceDe": "Im Preis für die Sprachreise ist auch das tägliche Frühstück bereits enthalten.",
          "sentenceEn": "Daily breakfast is already included in the price for the language trip.",
          "options": [
            [
              "a",
              "included / contained",
              "Correct: „enthalten“ means included in a price or contained as an ingredient/part.",
              "Richtig: „enthalten“ bedeutet „mit dabei / inbegriffen“ oder „als Inhalt drin haben“."
            ],
            [
              "b",
              "removed / excluded",
              "Excluded is „ausgeschlossen“.",
              "Nicht dabei heißt „ausgeschlossen“."
            ],
            [
              "c",
              "received / got",
              "Watch out for „erhalten“ (= receive) vs. „enthalten“ (= contain/include)!",
              "Nicht verwechseln: „erhalten“ = bekommen, „enthalten“ = beinhalten/inklusive!"
            ],
            [
              "d",
              "stopped / ended",
              "Stopped is „angehalten“ or „beendet“.",
              "Gestoppt heißt „angehalten“."
            ]
          ],
          "correct": "a",
          "shortDe": "„enthalten“ = included / contained (vs. erhalten!).",
          "shortEn": "“enthalten” = contained / included.",
          "tipDe": "Wichtiges Verb-Paar: „im Preis enthalten“ (= included in the price) vs. „eine Antwort erhalten“ (= receive a reply).",
          "tipEn": "Essential contrast: „enthalten“ = included/contained; „erhalten“ = to receive."
      }),
      meaningItem({
          "num": 10,
          "id": "vm8-10",
          "term": "besichtigen",
          "posDe": "Verb",
          "sentenceDe": "Morgen um 16 Uhr können wir die freie Dreizimmerwohnung in der Gartenstraße besichtigen.",
          "sentenceEn": "Tomorrow at 4 p.m. we can view/inspect the vacant three-room apartment on Gartenstraße.",
          "options": [
            [
              "a",
              "to rent / buy",
              "To rent is „mieten“.",
              "Mieten heißt „mieten“."
            ],
            [
              "b",
              "to view / tour",
              "Correct: „besichtigen“ means visiting and looking around an apartment, castle, museum, or city.",
              "Richtig: „besichtigen“ bedeutet, ein Gebäude, eine Wohnung oder Sehenswürdigkeit anzusehen."
            ],
            [
              "c",
              "to clean / fix",
              "To renovate is „renovieren“.",
              "Saubermachen/erneuern heißt „renovieren“."
            ],
            [
              "d",
              "to visit / meet",
              "Visiting a person is „besuchen“ (you visit people, you „besichtigen“ places/apartments!).",
              "Personen „besucht“ man, Orte/Wohnungen „besichtigt“ man!"
            ]
          ],
          "correct": "b",
          "shortDe": "„besichtigen“ = to view / tour (apartment, museum, sight).",
          "shortEn": "“besichtigen” = to view / tour (a property or sight).",
          "tipDe": "Unterscheide: „einen Freund besuchen“ (visit a person) vs. „eine Wohnung / ein Schloss besichtigen“ (view a place).",
          "tipEn": "Key B1 distinction: „besuchen“ for people/events; „besichtigen“ for apartments, castles, and sights."
      }),
      meaningItem({
          "num": 11,
          "id": "vm8-11",
          "term": "verbindlich",
          "posDe": "Adjektiv",
          "sentenceDe": "Nach Ablauf der Probezeit wird Ihre Anmeldung für das Fitnessstudio verbindlich.",
          "sentenceEn": "After the trial period ends, your registration for the gym becomes binding.",
          "options": [
            [
              "a",
              "optional / voluntary",
              "Optional/voluntary is „unverbindlich“ or „freiwillig“ (opposite!).",
              "„Unverbindlich“ ist das Gegenteil (= ohne Pflicht)!"
            ],
            [
              "b",
              "friendly / polite",
              "Friendly is „freundlich“.",
              "Nett heißt „freundlich“."
            ],
            [
              "c",
              "binding / legally firm",
              "Correct: „verbindlich“ means legally binding or committed once agreed.",
              "Richtig: „verbindlich“ heißt fest verpflichtet / rechtlich gültig."
            ],
            [
              "d",
              "free / temporary",
              "Temporary is „vorläufig“.",
              "Zeitweise heißt „vorläufig“."
            ]
          ],
          "correct": "c",
          "shortDe": "„verbindlich“ = binding (unverbindlich = non-binding).",
          "shortEn": "“verbindlich” = binding / committed.",
          "tipDe": "Steht sehr oft in Verträgen und Kursanmeldungen: „verbindliche Anmeldung“ (= binding registration, cancellation fees apply!).",
          "tipEn": "Very common in fine print: „verbindlich“ = legally binding vs. „unverbindlich“ = free/no obligation."
      }),
      meaningItem({
          "num": 12,
          "id": "vm8-12",
          "term": "gültig",
          "posDe": "Adjektiv",
          "sentenceDe": "Ihr aktueller Reisepass muss bei der Einreise noch mindestens sechs Monate gültig sein.",
          "sentenceEn": "Your current passport must still be valid for at least six months upon entry.",
          "options": [
            [
              "a",
              "expensive / golden",
              "Gold/golden is „golden“.",
              "Aus Gold heißt „golden“."
            ],
            [
              "b",
              "expired / broken",
              "Expired is „abgelaufen“ (opposite!).",
              "Nicht mehr nutzbar heißt „abgelaufen“ oder „ungültig“."
            ],
            [
              "c",
              "polite / generous",
              "Generous is „großzügig“.",
              "Großzügig heißt „großzügig“."
            ],
            [
              "d",
              "valid / active",
              "Correct: „gültig“ describes documents, tickets, or vouchers that are still legally accepted.",
              "Richtig: „gültig“ bedeutet, dass ein Ticket, Pass oder Gutschein noch akzeptiert wird."
            ]
          ],
          "correct": "d",
          "shortDe": "„gültig“ = valid (ungültig = invalid).",
          "shortEn": "“gültig” = valid.",
          "tipDe": "Bahn- und Ausweiswort Nr. 1: „eine gültige Fahrkarte“ (valid ticket), „die Gültigkeit“ (validity), „ungültig“ (invalid).",
          "tipEn": "Every transit/ID notice uses „gültig“ (valid) and „ungültig“ (invalid)."
      }),
      meaningItem({
          "num": 13,
          "id": "vm8-13",
          "term": "abgelaufen",
          "posDe": "Adjektiv / Partizip",
          "sentenceDe": "Dieser Rabattgutschein gilt leider nicht mehr, weil die Aktion gestern abgelaufen ist.",
          "sentenceEn": "This discount voucher is unfortunately no longer valid because the promotion expired yesterday.",
          "options": [
            [
              "a",
              "expired / run out",
              "Correct: „abgelaufen“ (from „ablaufen“) means a deadline, ticket, passport, or milk has expired.",
              "Richtig: „abgelaufen“ bedeutet, dass eine Frist, ein Ausweis oder ein Lebensmittel nicht mehr gültig/frisch ist."
            ],
            [
              "b",
              "started / begun",
              "Started is „begonnen“.",
              "Gestartet heißt „begonnen“."
            ],
            [
              "c",
              "extended / renewed",
              "Extended is „verlängert“.",
              "Länger gemacht heißt „verlängert“."
            ],
            [
              "d",
              "walked down / left",
              "Walked away is „weggelaufen“.",
              "Weggegangen heißt „weggelaufen“."
            ]
          ],
          "correct": "a",
          "shortDe": "„abgelaufen“ = expired / passed (deadline/ID/food).",
          "shortEn": "“abgelaufen” = expired.",
          "tipDe": "Wichtig im Alltag & Lesen: Ein Pass / Gutschein / eine Frist „läuft ab“ (= expires).",
          "tipEn": "Essential everyday word: passes, visas, vouchers, and food items can be „abgelaufen“ (expired)."
      }),
      meaningItem({
          "num": 14,
          "id": "vm8-14",
          "term": "die Frist (-en)",
          "posDe": "Nomen",
          "sentenceDe": "Bitte halten Sie die Anmeldefrist bis zum 30. September unbedingt ein.",
          "sentenceEn": "Please make sure to meet the registration deadline of September 30.",
          "options": [
            [
              "a",
              "appointment / calendar",
              "Appointment is „der Termin“.",
              "Ein Treffen heißt „der Termin“."
            ],
            [
              "b",
              "deadline / time limit",
              "Correct: „die Frist“ is an official deadline or time period (e.g., Kündigungsfrist).",
              "Richtig: „die Frist“ bezeichnet einen festen Zeitraum bis zu einem letzten Abgabetermin."
            ],
            [
              "c",
              "fine / penalty fee",
              "A late fee/penalty is „die Strafe“ or „Gebühr“.",
              "Eine Geldzahlung ist „Strafe“ oder „Gebühr“."
            ],
            [
              "d",
              "break / pause",
              "A break is „die Pause“.",
              "Eine Ruhezeit heißt „die Pause“."
            ]
          ],
          "correct": "b",
          "shortDe": "„die Frist“ = deadline / notice period (Kündigungsfrist).",
          "shortEn": "“die Frist” = deadline / period.",
          "tipDe": "Typische telc-Wörter: „Kündigungsfrist“ (notice period to cancel a contract), „fristgerecht“ (before the deadline).",
          "tipEn": "Shows up in contracts & notices as „Kündigungsfrist“ (notice period) and „Anmeldefrist“ (deadline)."
      }),
      meaningItem({
          "num": 15,
          "id": "vm8-15",
          "term": "der Nachweis (-e)",
          "posDe": "Nomen",
          "sentenceDe": "Für die Beantragung des Studentenrabatts brauchen wir einen aktuellen Nachweis Ihrer Universität.",
          "sentenceEn": "To apply for the student discount, we need current proof/verification from your university.",
          "options": [
            [
              "a",
              "address / residence",
              "Address is „die Adresse“.",
              "Die Wohnanschrift heißt „die Adresse“."
            ],
            [
              "b",
              "notice / warning",
              "Notice/tip is „der Hinweis“ (compare „Hin-weis“ vs. „Nach-weis“!).",
              "Nicht verwechseln: „Hinweis“ = Tipp/Info, „Nachweis“ = Beleg/Bestätigung!"
            ],
            [
              "c",
              "proof / certificate",
              "Correct: „der Nachweis“ is a document proving your status, income, or payment (z. B. Einkommensnachweis).",
              "Richtig: „der Nachweis“ ist ein schriftlicher Beleg, dass etwas stimmt (z. B. Sprachnachweis)."
            ],
            [
              "d",
              "memory / impression",
              "Memory is „die Erinnerung“.",
              "Gedächtnisbild heißt „die Erinnerung“."
            ]
          ],
          "correct": "c",
          "shortDe": "„der Nachweis“ = official proof / verification document.",
          "shortEn": "“der Nachweis” = official proof / document.",
          "tipDe": "Wichtige Wortfamilie: „der Hinweis“ (hint/notice), „der Nachweis“ (proof/document), „der Beweis“ (evidence).",
          "tipEn": "Spot the „-weis“ family: „Hinweis“ (notice), „Nachweis“ (proof document like income proof), „Beweis“ (evidence)."
      }),
      meaningItem({
          "num": 16,
          "id": "vm8-16",
          "term": "die Bescheinigung (-en)",
          "posDe": "Nomen",
          "sentenceDe": "Wenn Sie in der Prüfung krank sind, müssen Sie eine ärztliche Bescheinigung vorlegen.",
          "sentenceEn": "If you are ill during the exam, you must present an official doctor’s certificate.",
          "options": [
            [
              "a",
              "banknote / currency bill",
              "A paper bill is „der Geldschein“.",
              "Geld aus Papier heißt „der Geldschein“."
            ],
            [
              "b",
              "formal complaint / protest",
              "Complaint is „die Beschwerde“.",
              "Reklamation heißt „die Beschwerde“."
            ],
            [
              "c",
              "brightness / bright shine",
              "Brightness is „der Schein“.",
              "Licht heißt „der Schein“."
            ],
            [
              "d",
              "certificate / confirmation",
              "Correct: „die Bescheinigung“ is a signed confirmation slip from a doctor, employer, or office.",
              "Richtig: „die Bescheinigung“ ist ein offizielles Schreiben, das z. B. Krankheit oder Teilnahme bestätigt."
            ]
          ],
          "correct": "d",
          "shortDe": "„die Bescheinigung“ = official certificate / confirmation slip.",
          "shortEn": "“die Bescheinigung” = official certificate / confirmation.",
          "tipDe": "Sehr häufig im Alltag & B1-Lesen: „ärztliche Bescheinigung“ (= doctor’s note/certificate), „Meldebescheinigung“ (= registration cert.).",
          "tipEn": "Office & exam staple: „ärztliche Bescheinigung“ (medical certificate), „Teilnahmebescheinigung“ (attendance cert.)."
      }),
      meaningItem({
          "num": 17,
          "id": "vm8-17",
          "term": "der Vertrag (Verträge)",
          "posDe": "Nomen",
          "sentenceDe": "Bevor Sie den Handyvertrag abschließen, sollten Sie auch das Kleingedruckte lesen.",
          "sentenceEn": "Before signing/concluding the mobile phone contract, you should also read the fine print.",
          "options": [
            [
              "a",
              "contract / agreement",
              "Correct: „der Vertrag“ is a written legal contract (Mietvertrag, Arbeitsvertrag).",
              "Richtig: „der Vertrag“ ist eine rechtlich bindende Vereinbarung zwischen zwei Seiten."
            ],
            [
              "b",
              "article / membership fee",
              "Watch out: „der Beitrag“ = fee/contribution; „der Vertrag“ = contract!",
              "Nicht verwechseln: „Beitrag“ = Gebühr/Artikel, „Vertrag“ = Contract!"
            ],
            [
              "c",
              "presentation / talk",
              "A speech/presentation is „der Vortrag“ (note o vs. e!).",
              "Ein Referat heißt „der Vortrag“ (mit o, nicht e!)."
            ],
            [
              "d",
              "suggestion / offer",
              "Suggestion is „der Vorschlag“.",
              "Idee heißt „der Vorschlag“."
            ]
          ],
          "correct": "a",
          "shortDe": "„der Vertrag“ = contract (vs. Vortrag / Beitrag!).",
          "shortEn": "“der Vertrag” = contract.",
          "tipDe": "Wichtiges Trio: „Vertrag“ (= contract), „Vortrag“ (= lecture/presentation), „Beitrag“ (= fee/contribution)!",
          "tipEn": "Essential telc noun trio: „der Vertrag“ (contract), „der Vortrag“ (presentation), „der Beitrag“ (contribution/fee)."
      }),
      meaningItem({
          "num": 18,
          "id": "vm8-18",
          "term": "die Quittung (-en)",
          "posDe": "Nomen",
          "sentenceDe": "Heben Sie die Quittung gut auf, falls Sie das Gerät später reparieren lassen müssen.",
          "sentenceEn": "Keep the receipt safely in case you need to have the device repaired later.",
          "options": [
            [
              "a",
              "penalty / fine",
              "Fine is „die Strafe“.",
              "Geldstrafe heißt „die Strafe“."
            ],
            [
              "b",
              "receipt / slip",
              "Correct: „die Quittung“ (or Kassenbon) is a written receipt proving payment.",
              "Richtig: „die Quittung“ bestätigt schriftlich, dass ein Betrag bezahlt wurde."
            ],
            [
              "c",
              "card / voucher",
              "Voucher is „der Gutschein“.",
              "Wertkarte heißt „der Gutschein“."
            ],
            [
              "d",
              "stamp / seal",
              "Signature is „die Unterschrift“.",
              "Name auf Papier heißt „die Unterschrift“."
            ]
          ],
          "correct": "b",
          "shortDe": "„die Quittung“ = receipt.",
          "shortEn": "“die Quittung” = receipt.",
          "tipDe": "Unterscheide sauber: „die Rechnung“ (invoice — often before paying), „die Quittung / der Kassenbon“ (receipt — after paying)!",
          "tipEn": "Useful contrast: „Rechnung“ (bill/invoice) vs. „Quittung“ (receipt proving you paid)."
      }),
      meaningItem({
          "num": 19,
          "id": "vm8-19",
          "term": "der Eintritt",
          "posDe": "Nomen",
          "sentenceDe": "Am ersten Sonntag im Monat ist der Eintritt in alle städtischen Museen frei.",
          "sentenceEn": "On the first Sunday of the month, admission to all municipal museums is free.",
          "options": [
            [
              "a",
              "exit / way out",
              "Exit is „der Ausgang“.",
              "Weg hinaus heißt „der Ausgang“."
            ],
            [
              "b",
              "deadline / arrival",
              "Arrival is „die Ankunft“.",
              "Das Ankommen heißt „die Ankunft“."
            ],
            [
              "c",
              "admission / entry",
              "Correct: „der Eintritt“ means entering an event/museum and the admission ticket price.",
              "Richtig: „der Eintritt“ bezeichnet den Zugang zu Kultur/Veranstaltungen oder das Eintrittsgeld."
            ],
            [
              "d",
              "member / club",
              "Club/association is „der Verein“.",
              "Sportgruppe heißt „der Verein“."
            ]
          ],
          "correct": "c",
          "shortDe": "„der Eintritt“ = admission / entrance (fee).",
          "shortEn": "“der Eintritt” = admission / entrance fee.",
          "tipDe": "Immer auf Veranstaltungsplakaten: „Eintritt frei!“ (= Free admission!) und „Eintrittskarte“ (= admission ticket).",
          "tipEn": "Classic notice phrase: „Eintritt frei“ = Free admission! „Eintrittspreis“ = ticket/entry price."
      }),
      meaningItem({
          "num": 20,
          "id": "vm8-20",
          "term": "der Rabatt (-e)",
          "posDe": "Nomen",
          "sentenceDe": "Diese Woche gibt es in der Buchhandlung 20 Prozent Rabatt auf alle Wörterbücher.",
          "sentenceEn": "This week there is a 20 percent discount on all dictionaries at the bookstore.",
          "options": [
            [
              "a",
              "extra fee / surcharge",
              "Extra fee is „der Aufpreis“ or „die Gebühr“.",
              "Zusatzkosten heißt „Aufpreis“."
            ],
            [
              "b",
              "refund / repayment",
              "Refund is „die Erstattung“.",
              "Geldrückgabe heißt „Erstattung“."
            ],
            [
              "c",
              "tax / sales duty",
              "Tax is „die Steuer“.",
              "Abgabe an den Staat heißt „Steuer“."
            ],
            [
              "d",
              "discount / reduction",
              "Correct: „der Rabatt“ means a percentage or money discount off the normal price.",
              "Richtig: „der Rabatt“ bedeutet einen Preisnachlass (z. B. 20 % Rabatt)."
            ]
          ],
          "correct": "d",
          "shortDe": "„der Rabatt“ = discount (rabattiert = discounted).",
          "shortEn": "“der Rabatt” = discount.",
          "tipDe": "Nützliche Einkaufssynonyme im B1-Test: „der Rabatt“ = „die Ermäßigung“ = „der Preisnachlass“ (= discount)!",
          "tipEn": "Useful synonyms in reading ads: „Rabatt“ ≈ „Preisnachlass“ ≈ „Ermäßigung“ (= discount)."
      }),
    ],
  },
  {
    id: "vocab-meaning-09",
    orderNumber: 9,
    cefrLevel: "B1",
    testType: "meaning_match",
    titleDe: "B1 Bedeutungen 9 · Beruf, Gesundheit & Regeln",
    titleEn: "B1 Meaning 9 · Work, Health & Rules",
    themeDe: "Ausbildung, Gehalt, Überstunden, Behandlung & Regeln im Alltag",
    themeEn: "Apprenticeship, salary, overtime, treatment & everyday rules",
    descriptionDe: "20 zentrale B1-Wörter für Job, Gesundheit, Schule und offizielle Verbote oder Pflichten.",
    descriptionEn: "20 essential B1 words for workplace articles, health tips, training, and rules/permissions.",
    recommendedMinutes: 15,
    passThreshold: 12,
    questions: [
      meaningItem({
          "num": 1,
          "id": "vm9-01",
          "term": "die Erlaubnis",
          "posDe": "Nomen",
          "sentenceDe": "Für die Nutzung der Grillwiese im Park braucht man ab 20 Personen eine schriftliche Erlaubnis.",
          "sentenceEn": "To use the barbecue lawn in the park for 20 or more people, you need written permission.",
          "options": [
            [
              "a",
              "permission / permit",
              "Correct: „die Erlaubnis“ (from „erlauben“) means official or personal permission.",
              "Richtig: „die Erlaubnis“ ist die Zustimmung, etwas Bestimmtes tun zu dürfen."
            ],
            [
              "b",
              "experience / event",
              "Watch the spelling! „das Erlebnis“ = experience; „die Erlaubnis“ = permission!",
              "Verwechslungsgefahr: „Erlebnis“ = experience, „Erlaubnis“ = permission!"
            ],
            [
              "c",
              "result / outcome",
              "Result is „das Ergebnis“.",
              "Resultat heißt „Ergebnis“."
            ],
            [
              "d",
              "prohibition / ban",
              "Ban is „das Verbot“ (opposite!).",
              "Gegenteil heißt „Verbot“."
            ]
          ],
          "correct": "a",
          "shortDe": "„die Erlaubnis“ = permission (vgl. Fahrerlaubnis).",
          "shortEn": "“die Erlaubnis” = permission / permit.",
          "tipDe": "Unterscheide: „die Erlaubnis“ (permission, von erlauben) vs. „das Erlebnis“ (experience) vs. „das Ergebnis“ (result)!",
          "tipEn": "Do not confuse: „Erlaubnis“ (permission), „Erlebnis“ (experience), „Ergebnis“ (result)."
      }),
      meaningItem({
          "num": 2,
          "id": "vm9-02",
          "term": "verboten",
          "posDe": "Adjektiv / Partizip",
          "sentenceDe": "Das Rauchen und Fotografieren ist in diesem gesamten Gebäude streng verboten.",
          "sentenceEn": "Smoking and taking photos are strictly prohibited in this entire building.",
          "options": [
            [
              "a",
              "offered / available",
              "Offered is „angeboten“ (watch „an-ge-boten“ vs. „ver-boten“!).",
              "Nicht verwechseln: „angeboten“ = offered, „verboten“ = forbidden!"
            ],
            [
              "b",
              "forbidden / prohibited",
              "Correct: „verboten“ (from „verbieten“) means strictly not allowed.",
              "Richtig: „verboten“ bedeutet „nicht erlaubt / untersagt“."
            ],
            [
              "c",
              "promised / agreed",
              "Promised is „versprochen“.",
              "Zugesagt heißt „versprochen“."
            ],
            [
              "d",
              "recommended / advised",
              "Recommended is „empfohlen“.",
              "Empfohlen heißt „empfohlen“."
            ]
          ],
          "correct": "b",
          "shortDe": "„verboten“ = forbidden / prohibited (das Verbot = ban).",
          "shortEn": "“verboten” = forbidden / prohibited.",
          "tipDe": "Achte auf das Präfix-Paar: „anbieten -> angeboten“ (offered) vs. „verbieten -> verboten“ (forbidden)!",
          "tipEn": "Watch the prefix: „angeboten“ = offered vs. „verboten“ = prohibited."
      }),
      meaningItem({
          "num": 3,
          "id": "vm9-03",
          "term": "verpflichtend",
          "posDe": "Adjektiv",
          "sentenceDe": "Die Teilnahme an der Sicherheitsunterweisung ist für alle neuen Mitarbeiter verpflichtend.",
          "sentenceEn": "Participation in the safety briefing is mandatory/compulsory for all new employees.",
          "options": [
            [
              "a",
              "voluntary / optional",
              "Optional is „freiwillig“ (opposite!).",
              "Ohne Zwang heißt „freiwillig“ (Gegenteil!)."
            ],
            [
              "b",
              "secret / private",
              "Private is „privat“.",
              "Nicht öffentlich heißt „privat“."
            ],
            [
              "c",
              "mandatory / compulsory",
              "Correct: „verpflichtend“ (or „Pflicht“) means legally or officially required.",
              "Richtig: „verpflichtend“ bedeutet, dass etwas als Pflicht vorgeschrieben ist."
            ],
            [
              "d",
              "helpful / convenient",
              "Convenient is „praktisch“ or „bequem“.",
              "Praktisch heißt „praktisch“."
            ]
          ],
          "correct": "c",
          "shortDe": "„verpflichtend“ = mandatory / compulsory (die Pflicht = duty).",
          "shortEn": "“verpflichtend” = mandatory / compulsory.",
          "tipDe": "Wortfamilie: „die Pflicht“ (duty), „verpflichtet sein“ (be obliged), „gebührenpflichtig“ (fee mandatory).",
          "tipEn": "Spot „Pflicht“ (duty) inside „verpflichtend“ -> mandatory/required (opposite: „freiwillig“)."
      }),
      meaningItem({
          "num": 4,
          "id": "vm9-04",
          "term": "freiwillig",
          "posDe": "Adjektiv / Adverb",
          "sentenceDe": "Der Theaterkurs am Nachmittag ist freiwillig; niemand muss daran teilnehmen.",
          "sentenceEn": "The drama club in the afternoon is optional/voluntary; nobody has to attend.",
          "options": [
            [
              "a",
              "free / without cost",
              "Free of cost is „kostenlos“ — „freiwillig“ means done by free will, i.e. optional/voluntary!",
              "Falscher Freund! „freiwillig“ heißt optional/aus freiem Willen (nicht automatisch „gratis“)!"
            ],
            [
              "b",
              "strict / mandatory",
              "Mandatory is „verpflichtend“.",
              "Zwingend heißt „verpflichtend“."
            ],
            [
              "c",
              "rare / unusual",
              "Rare is „selten“.",
              "Wenig vorkommend heißt „selten“."
            ],
            [
              "d",
              "voluntary / optional",
              "Correct: „freiwillig“ means optional or done by free choice (der/die Freiwillige = volunteer).",
              "Richtig: „freiwillig“ bedeutet ohne Zwang / aus eigenem Willen."
            ]
          ],
          "correct": "d",
          "shortDe": "„freiwillig“ = voluntary / optional (nicht „gratis“!).",
          "shortEn": "“freiwillig” = voluntary / optional.",
          "tipDe": "Wörtlich „free“ (frei) + „will“ (Wille) -> by free will = voluntary/optional!",
          "tipEn": "Easy to recall: „frei“ (free) + „Willen“ (will) = optional / voluntary."
      }),
      meaningItem({
          "num": 5,
          "id": "vm9-05",
          "term": "geeignet",
          "posDe": "Adjektiv",
          "sentenceDe": "Diese leichte Wanderroute ist auch für kleine Kinder und ältere Menschen gut geeignet.",
          "sentenceEn": "This easy hiking route is also well suited for small children and older people.",
          "options": [
            [
              "a",
              "suitable / appropriate",
              "Correct: „geeignet für + Akk.“ means well suited or appropriate for a person or purpose.",
              "Richtig: „geeignet für“ bedeutet „passend / gut nutzbar für jemanden oder etwas“."
            ],
            [
              "b",
              "owned / personal",
              "Owned belongs to „eigen“ — „geeignet“ means suitable!",
              "Nicht mit „eigen“ (= own) verwechseln: „geeignet“ = geeignet/passend!"
            ],
            [
              "c",
              "forbidden / closed",
              "Closed is „gesperrt“.",
              "Nicht zugänglich heißt „gesperrt“."
            ],
            [
              "d",
              "difficult / steep",
              "Difficult is „schwierig“.",
              "Schwer heißt „schwierig“."
            ]
          ],
          "correct": "a",
          "shortDe": "„geeignet (für)“ = suitable / fit for (ungeeignet = unsuitable).",
          "shortEn": "“geeignet (für)” = suitable / appropriate for.",
          "tipDe": "Klassiker in telc Lesen Teil 1 & 3 (Anzeigen): „für Anfänger geeignet“ (= suitable for beginners)!",
          "tipEn": "Appears in almost every B1 notice/ad: „geeignet für + Acc.“ = suitable for ..."
      }),
      meaningItem({
          "num": 6,
          "id": "vm9-06",
          "term": "die Ausbildung (-en)",
          "posDe": "Nomen",
          "sentenceDe": "Nach dem Schulabschluss macht Jonas eine dreijährige Ausbildung zum Mechatroniker.",
          "sentenceEn": "After finishing school, Jonas is doing a three-year vocational training/apprenticeship as a mechatronics technician.",
          "options": [
            [
              "a",
              "college / degree study",
              "University academic study is „das Studium“.",
              "An der Uni lernt man im „Studium“."
            ],
            [
              "b",
              "training / apprenticeship",
              "Correct: „die Ausbildung“ covers practical job training/apprenticeship or formal education.",
              "Richtig: „die Ausbildung“ ist die berufliche Lehre (Theorie + Praxis im Betrieb)."
            ],
            [
              "c",
              "dismissal / job loss",
              "Dismissal is „die Kündigung“.",
              "Rauswurf/Beendigung heißt „Kündigung“."
            ],
            [
              "d",
              "leisure / hobby time",
              "Leisure is „die Freizeit“.",
              "Freie Zeit heißt „Freizeit“."
            ]
          ],
          "correct": "b",
          "shortDe": "„die Ausbildung“ = vocational training / apprenticeship.",
          "shortEn": "“die Ausbildung” = vocational training / education.",
          "tipDe": "Unterscheide das deutsche Berufssystem: „die Ausbildung“ (practical apprenticeship + trade school) vs. „das Studium“ (university degree).",
          "tipEn": "Key cultural/exam contrast: „Ausbildung“ (vocational apprenticeship) vs. „Studium“ (university degree)."
      }),
      meaningItem({
          "num": 7,
          "id": "vm9-07",
          "term": "die Bewerbung (-en)",
          "posDe": "Nomen",
          "sentenceDe": "Bitte senden Sie Ihre vollständige Bewerbung mit Lebenslauf bis Montag an unsere Personalabteilung.",
          "sentenceEn": "Please send your complete job application with CV by Monday to our HR department.",
          "options": [
            [
              "a",
              "advertisement",
              "Advertising is „die Werbung“ (without „Be-“!).",
              "Achtung: „Werbung“ = advertising, „Be-werbung“ = job application!"
            ],
            [
              "b",
              "customer rating",
              "Rating/review is „die Bewertung“ (another tricky B1 look-alike!).",
              "Nicht verwechseln: „Bewertung“ = rating/review, „Bewerbung“ = job application!"
            ],
            [
              "c",
              "job application",
              "Correct: „die Bewerbung“ comes from „sich bewerben“ (= to apply for a job/program).",
              "Richtig: „die Bewerbung“ enthält Anschreiben, Lebenslauf und Zeugnisse."
            ],
            [
              "d",
              "appointment",
              "Invitation is „die Einladung“.",
              "Brief zum Treffen heißt „Einladung“."
            ]
          ],
          "correct": "c",
          "shortDe": "„die Bewerbung“ = job application (vs. Werbung / Bewertung!).",
          "shortEn": "“die Bewerbung” = job application.",
          "tipDe": "Wichtiges Trio: „Bewerbung“ (job application), „Werbung“ (advertising), „Bewertung“ (review/rating)!",
          "tipEn": "Watch out for this B1 look-alike trio: „Bewerbung“ (application) vs. „Werbung“ (ads) vs. „Bewertung“ (review/grade)."
      }),
      meaningItem({
          "num": 8,
          "id": "vm9-08",
          "term": "das Gehalt (Gehälter)",
          "posDe": "Nomen",
          "sentenceDe": "Bei diesem neuen Job bekommt sie ein faires monatliches Gehalt und 30 Urlaubstage.",
          "sentenceEn": "In this new job, she gets a fair monthly salary and 30 days of vacation.",
          "options": [
            [
              "a",
              "content / topic",
              "Watch out: „der Inhalt“ = content; „das Gehalt“ (or Lohn) = salary!",
              "Verwechslungsgefahr: „der Inhalt“ = content, „das Gehalt“ = Monatslohn/Einkommen!"
            ],
            [
              "b",
              "rent / deposit",
              "Rent is „die Miete“.",
              "Wohnungspreis heißt „die Miete“."
            ],
            [
              "c",
              "vacation / leave",
              "Vacation is „der Urlaub“.",
              "Freie Tage heißen „Urlaub“."
            ],
            [
              "d",
              "salary / monthly pay",
              "Correct: „das Gehalt“ means regular monthly salary for employees.",
              "Richtig: „das Gehalt“ bezeichnet die feste monatliche Bezahlung für Angestellte."
            ]
          ],
          "correct": "d",
          "shortDe": "„das Gehalt“ = salary (vgl. Lohn, Einkommen).",
          "shortEn": "“das Gehalt” = salary.",
          "tipDe": "Merksatz für Stellenanzeigen (Lesen): „Gehalt“ (white-collar salary) ≈ „Lohn“ (hourly/blue-collar wage) ≈ „Verdienst“ (earnings).",
          "tipEn": "Appears in job ads & HR texts: „das Gehalt“ (monthly salary) — different from „der Inhalt“ (content)."
      }),
      meaningItem({
          "num": 9,
          "id": "vm9-09",
          "term": "die Überstunden (Plural)",
          "posDe": "Nomen",
          "sentenceDe": "Vor dem Messetermin musste das Team diese Woche viele Überstunden machen.",
          "sentenceEn": "Before the trade fair date, the team had to work a lot of overtime hours this week.",
          "options": [
            [
              "a",
              "overtime hours",
              "Correct: „Überstunden“ means working extra hours beyond your contracted work schedule.",
              "Richtig: „Überstunden“ sind Arbeitsstunden über die normale Arbeitszeit hinaus."
            ],
            [
              "b",
              "night shifts",
              "Night shift is „die Nachtschicht“.",
              "Nachts arbeiten heißt „Nachtschicht“."
            ],
            [
              "c",
              "lunch breaks",
              "Lunch break is „die Mittagspause“.",
              "Essenspause heißt „Mittagspause“."
            ],
            [
              "d",
              "hourly wages",
              "Hourly wage is „der Stundenlohn“.",
              "Geld pro Stunde heißt „Stundenlohn“."
            ]
          ],
          "correct": "a",
          "shortDe": "„die Überstunden“ = overtime hours.",
          "shortEn": "“die Überstunden” = overtime hours.",
          "tipDe": "Wörtlich „über“ (over) + „Stunden“ (hours) = overtime! Verb dazu: „Überstunden machen / abbauen“.",
          "tipEn": "Easy literal match: „über“ + „Stunden“ = overtime! Phrase: „Überstunden machen“ (work overtime)."
      }),
      meaningItem({
          "num": 10,
          "id": "vm9-10",
          "term": "die Vertretung (-en)",
          "posDe": "Nomen",
          "sentenceDe": "Frau Klein ist heute krank; Herr Wagner übernimmt deshalb die Vertretung in ihrem Kurs.",
          "sentenceEn": "Ms. Klein is sick today; therefore Mr. Wagner is covering / substituting for her class.",
          "options": [
            [
              "a",
              "departure / farewell",
              "Departure is „die Abfahrt“ or „der Abschied“.",
              "Abfahren heißt „Abfahrt“."
            ],
            [
              "b",
              "cover / substitute",
              "Correct: „die Vertretung“ (Verb: vertreten) is a person or role covering for an absent colleague.",
              "Richtig: „die Vertretung“ springt vorübergehend für eine kranke oder abwesende Person ein."
            ],
            [
              "c",
              "meeting / discussion",
              "Meeting is „die Besprechung“.",
              "Treffen im Büro heißt „Besprechung“."
            ],
            [
              "d",
              "complaint / excuse",
              "Excuse is „die Entschuldigung“.",
              "Entschuldigung heißt „Entschuldigung“."
            ]
          ],
          "correct": "b",
          "shortDe": "„die Vertretung“ = substitute / cover (Verb: vertreten).",
          "shortEn": "“die Vertretung” = cover / substitute.",
          "tipDe": "Typisch in Schul-, Arzt- und Büro-E-Mails im telc B1 Test: „Ab Montag vertritt mich Kollege X“ / „meine Vertretung“.",
          "tipEn": "Very common in out-of-office & clinic notices: „in Vertretung“ / „die Vertretung übernehmen“ (= cover for someone)."
      }),
      meaningItem({
          "num": 11,
          "id": "vm9-11",
          "term": "die Behandlung (-en)",
          "posDe": "Nomen",
          "sentenceDe": "Nach der Operation und einer vierwöchigen Behandlung kann er wieder schmerzfrei laufen.",
          "sentenceEn": "After the operation and a four-week treatment, he can walk pain-free again.",
          "options": [
            [
              "a",
              "trading / commerce",
              "Trade/commerce is „der Handel“.",
              "Warenverkauf heißt „Handel“."
            ],
            [
              "b",
              "schedule / timetable",
              "Appointment is „der Termin“.",
              "Arztzeit heißt „Termin“."
            ],
            [
              "c",
              "treatment / handling",
              "Correct: „die Behandlung“ (from „behandeln“) means medical care/therapy or how someone is treated.",
              "Richtig: „die Behandlung“ bezeichnet eine medizinische Therapie beim Arzt oder im Krankenhaus."
            ],
            [
              "d",
              "recipe / prescription",
              "Prescription is „das Rezept“.",
              "Medikamentenzettel heißt „Rezept“."
            ]
          ],
          "correct": "c",
          "shortDe": "„die Behandlung“ = treatment (Verb: behandeln).",
          "shortEn": "“die Behandlung” = medical treatment (or handling).",
          "tipDe": "Gesundheitswort im B1-Test: „in Behandlung sein“ (= undergo medical treatment), „Zahnbehandlung“ (= dental treatment).",
          "tipEn": "Key B1 health noun: „ärztliche Behandlung“ = medical treatment (from „behandeln“ = to treat)."
      }),
      meaningItem({
          "num": 12,
          "id": "vm9-12",
          "term": "untersuchen",
          "posDe": "Verb",
          "sentenceDe": "Die Ärztin hat das Knie des Sportlers gründlich untersucht und geröntgt.",
          "sentenceEn": "The doctor thoroughly examined and X-rayed the athlete’s knee.",
          "options": [
            [
              "a",
              "to hide / look under",
              "Do not translate literally! „untersuchen“ is an inseparable verb meaning to examine/inspect.",
              "Keine Ortsangabe! „untersuchen“ (untrennbar) heißt genau prüfen/checken."
            ],
            [
              "b",
              "to avoid / dodge",
              "To hide is „verstecken“.",
              "Verbergen heißt „verstecken“."
            ],
            [
              "c",
              "to sign / confirm",
              "To sign is „unterschreiben“.",
              "Unterschreiben heißt „unterschreiben“."
            ],
            [
              "d",
              "to examine / inspect",
              "Correct: „untersuchen“ means a doctor checks a patient or researchers investigate a topic.",
              "Richtig: „untersuchen“ heißt medizinisch checken oder wissenschaftlich erforschen."
            ]
          ],
          "correct": "d",
          "shortDe": "„untersuchen“ = to examine / investigate (die Untersuchung).",
          "shortEn": "“untersuchen” = to examine / investigate.",
          "tipDe": "Nomen dazu in telc-Texten: „die Untersuchung“ (medical checkup or scientific study/investigation).",
          "tipEn": "Noun: „die Untersuchung“ = medical exam/checkup OR study/investigation."
      }),
      meaningItem({
          "num": 13,
          "id": "vm9-13",
          "term": "verschreiben",
          "posDe": "Verb",
          "sentenceDe": "Gegen die starke Entzündung hat der Arzt mir ein anderes Medikament verschrieben.",
          "sentenceEn": "For the severe inflammation, the doctor prescribed me a different medicine.",
          "options": [
            [
              "a",
              "to prescribe",
              "Correct: „verschreiben“ is used when a doctor prescribes medicine/therapy via a „Rezept“.",
              "Richtig: Der Arzt verschreibt ein Medikament („auf dem Rezept verordnen“)."
            ],
            [
              "b",
              "to describe",
              "Notice the prefix! „beschreiben“ (with be-) = describe; „verschreiben“ (with ver-) = prescribe!",
              "Wichtig: „BEschreiben“ = describe, „VERschreiben“ = prescribe (Rezept)!"
            ],
            [
              "c",
              "to sign off",
              "To sign is „unterschreiben“.",
              "Unterschrift geben heißt „unterschreiben“."
            ],
            [
              "d",
              "to postpone",
              "To postpone is „verschieben“.",
              "Verlegen heißt „verschieben“."
            ]
          ],
          "correct": "a",
          "shortDe": "„verschreiben“ = to prescribe (vs. beschreiben = describe!).",
          "shortEn": "“verschreiben” = to prescribe.",
          "tipDe": "Präfix-Paar: „etwas BEschreiben“ (= describe) vs. „Medikamente VERschreiben“ (= prescribe)!",
          "tipEn": "Prefix contrast: „beschreiben“ = describe vs. „verschreiben“ = prescribe."
      }),
      meaningItem({
          "num": 14,
          "id": "vm9-14",
          "term": "gesundheitlich",
          "posDe": "Adjektiv",
          "sentenceDe": "Aus gesundheitlichen Gründen musste Herr Becker leider früher in Rente gehen.",
          "sentenceEn": "For health reasons, Mr. Becker unfortunately had to retire earlier.",
          "options": [
            [
              "a",
              "healthy / nutritious",
              "Healthy (good for health) is „gesund“.",
              "Was gut für den Körper ist, heißt „gesund“."
            ],
            [
              "b",
              "health-related / medical",
              "Correct: „gesundheitlich“ means relating to health (especially „aus gesundheitlichen Gründen“).",
              "Richtig: „gesundheitlich“ bedeutet „die Gesundheit betreffend“ (oft bei Gründen oder Problemen)."
            ],
            [
              "c",
              "dangerous / hazardous",
              "Harmful is „schädlich“.",
              "Ungesund heißt „schädlich“."
            ],
            [
              "d",
              "careful / considerate",
              "Careful is „vorsichtig“.",
              "Achtsam heißt „vorsichtig“."
            ]
          ],
          "correct": "b",
          "shortDe": "„gesundheitlich“ = health-related („aus gesundheitlichen Gründen“).",
          "shortEn": "“gesundheitlich” = health-related.",
          "tipDe": "Standardformel in telc Schreiben & Hörverstehen: „aus gesundheitlichen Gründen“ = for health reasons!",
          "tipEn": "Must-know B1 phrase: „aus gesundheitlichen Gründen“ = due to health reasons."
      }),
      meaningItem({
          "num": 15,
          "id": "vm9-15",
          "term": "körperlich",
          "posDe": "Adjektiv",
          "sentenceDe": "Regelmäßige körperliche Bewegung hilft nicht nur dem Rücken, sondern baut auch Stress ab.",
          "sentenceEn": "Regular physical exercise helps not only the back, but also reduces stress.",
          "options": [
            [
              "a",
              "mental / emotional",
              "Emotional is „seelisch“ or „psychisch“.",
              "Gefühlsmäßig heißt „seelisch“."
            ],
            [
              "b",
              "personal / private",
              "Personal is „persönlich“.",
              "Privat heißt „persönlich“."
            ],
            [
              "c",
              "physical / bodily",
              "Correct: „körperlich“ (from „der Körper“ = body) means physical.",
              "Richtig: „körperlich“ gehört zu „der Körper“ und beschreibt physische Arbeit oder Bewegung."
            ],
            [
              "d",
              "daily / regular",
              "Daily is „täglich“.",
              "Jeden Tag heißt „täglich“."
            ]
          ],
          "correct": "c",
          "shortDe": "„körperlich“ = physical (der Körper = the body).",
          "shortEn": "“körperlich” = physical.",
          "tipDe": "Wichtige Kombinationen: „körperliche Arbeit“ (manual/physical labor), „körperlich aktiv sein“ (be physically active).",
          "tipEn": "Easy root: „der Körper“ (body) -> „körperlich“ = physical."
      }),
      meaningItem({
          "num": 16,
          "id": "vm9-16",
          "term": "erschöpft",
          "posDe": "Adjektiv",
          "sentenceDe": "Nach der langen Arbeitswoche und der Zugverspätung fühle ich mich heute total erschöpft.",
          "sentenceEn": "After the long work week and the train delay, I feel completely exhausted today.",
          "options": [
            [
              "a",
              "excited / thrilled",
              "Thrilled is „begeistert“.",
              "Voll Freude heißt „begeistert“."
            ],
            [
              "b",
              "relaxed / rested",
              "Rested is „erholt“ (opposite!).",
              "Ausgeruht heißt „erholt“."
            ],
            [
              "c",
              "surprised / amazed",
              "Surprised is „überrascht“.",
              "Verwundert heißt „überrascht“."
            ],
            [
              "d",
              "exhausted / worn out",
              "Correct: „erschöpft“ means extremely tired or drained of energy.",
              "Richtig: „erschöpft“ bedeutet „sehr müde / völlig ausgepowert“."
            ]
          ],
          "correct": "d",
          "shortDe": "„erschöpft“ = exhausted / drained.",
          "shortEn": "“erschöpft” = exhausted / worn out.",
          "tipDe": "Stärker als „müde“ (= tired): „erschöpft“ (= exhausted/drained). Gegenteil: „erholt“ (= rested).",
          "tipEn": "Stronger B1 synonym for „sehr müde“: „erschöpft“ (exhausted) vs. „erholt“ (rested)."
      }),
      meaningItem({
          "num": 17,
          "id": "vm9-17",
          "term": "sich erholen",
          "posDe": "Verb",
          "sentenceDe": "Im Urlaub am Meer möchte ich einfach abschalten und mich vom Arbeitsstress erholen.",
          "sentenceEn": "On holiday by the sea, I simply want to switch off and rest/recover from work stress.",
          "options": [
            [
              "a",
              "to recover / rest",
              "Correct: „sich erholen (von)“ means to regain energy, rest, and recover.",
              "Richtig: „sich erholen“ heißt „ausruhen / neue Kraft sammeln“ (die Erholung)."
            ],
            [
              "b",
              "to repeat / echo",
              "Repeat is „wiederholen“ (classic B1 confusion: erholen vs. wiederholen!).",
              "Verwechslungsgefahr! „wiederholen“ = repeat, „sich erholen“ = rest/recover!"
            ],
            [
              "c",
              "to fetch / collect",
              "Pick up is „abholen“.",
              "Mitnehmen heißt „abholen“."
            ],
            [
              "d",
              "to argue / protest",
              "Complain is „sich beschweren“.",
              "Schimpfen heißt „sich beschweren“."
            ]
          ],
          "correct": "a",
          "shortDe": "„sich erholen“ = to recover / rest (vs. wiederholen = repeat!).",
          "shortEn": "“sich erholen” = to rest / recover.",
          "tipDe": "Achte auf die „-holen“-Familie: „abholen“ (pick up), „wiederholen“ (repeat), „sich erholen“ (recover/rest)!",
          "tipEn": "Essential „-holen“ trio: „abholen“ (pick up), „wiederholen“ (repeat), „sich erholen“ (rest/recover)."
      }),
      meaningItem({
          "num": 18,
          "id": "vm9-18",
          "term": "schädlich",
          "posDe": "Adjektiv",
          "sentenceDe": "Zu wenig Bewegung und zu viel Zucker sind langfristig für die Gesundheit sehr schädlich.",
          "sentenceEn": "Too little exercise and too much sugar are very harmful to health in the long run.",
          "options": [
            [
              "a",
              "sad / unfortunate",
              "Unfortunate/pity is „schade“ (not „schädlich“!).",
              "Nicht verwechseln: „schade“ = pity/shame, „schädlich“ = harmful!"
            ],
            [
              "b",
              "harmful / damaging",
              "Correct: „schädlich“ (from „der Schaden“ = damage) means bad/harmful for health or the environment.",
              "Richtig: „schädlich“ kommt von „der Schaden“ und bedeutet ungesund oder schadend."
            ],
            [
              "c",
              "shy / quiet",
              "Shy is „schüchtern“.",
              "Zurückhaltend heißt „schüchtern“."
            ],
            [
              "d",
              "helpful / useful",
              "Useful is „nützlich“ (opposite!).",
              "Gut nutzbar heißt „nützlich“."
            ]
          ],
          "correct": "b",
          "shortDe": "„schädlich“ = harmful (z. B. umweltschädlich, gesundheitsschädlich).",
          "shortEn": "“schädlich” = harmful / damaging.",
          "tipDe": "Wortfamilie: „der Schaden“ (damage) -> „schädlich“ (harmful) -> „umweltschädlich“ (harmful to the environment)!",
          "tipEn": "Look for „Schaden“ (harm/damage): „schädlich“ = harmful (opposite: „nützlich“)."
      }),
      meaningItem({
          "num": 19,
          "id": "vm9-19",
          "term": "nützlich",
          "posDe": "Adjektiv",
          "sentenceDe": "Auf dieser Lernseite gibt es viele nützliche Tipps für die Vorbereitung auf telc B1.",
          "sentenceEn": "On this learning site, there are many useful tips for preparing for telc B1.",
          "options": [
            [
              "a",
              "necessary / required",
              "Necessary is „notwendig“.",
              "Unbedingt gebraucht heißt „notwendig“."
            ],
            [
              "b",
              "free / complimentary",
              "Free is „kostenlos“.",
              "Ohne Kosten heißt „kostenlos“."
            ],
            [
              "c",
              "useful / helpful",
              "Correct: „nützlich“ (from „der Nutzen“ / „nutzen“) means practical and helpful.",
              "Richtig: „nützlich“ bedeutet „praktisch / sinnvoll / sehr hilfreich“."
            ],
            [
              "d",
              "useless / worthless",
              "Useless is „nutzlos“ (opposite!).",
              "Ohne Wert heißt „nutzlos“."
            ]
          ],
          "correct": "c",
          "shortDe": "„nützlich“ = useful / helpful (Gegenteil: nutzlos).",
          "shortEn": "“nützlich” = useful / helpful.",
          "tipDe": "Gegenteil-Suffix merken: „-lich“ = voll von Nutzen (useful), „-los“ = ohne Nutzen (nutzlos = useless)!",
          "tipEn": "Easy suffix rule: „nützlich“ (useful) vs. „nutzlos“ (useless)!"
      }),
      meaningItem({
          "num": 20,
          "id": "vm9-20",
          "term": "die Erholung",
          "posDe": "Nomen",
          "sentenceDe": "Ein Spaziergang im Wald bietet am Wochenende die beste Erholung vom Büroalltag.",
          "sentenceEn": "A walk in the forest offers the best relaxation/rest from everyday office life on the weekend.",
          "options": [
            [
              "a",
              "review / repetition",
              "Repetition is „die Wiederholung“.",
              "Nochmaliges Üben heißt „Wiederholung“."
            ],
            [
              "b",
              "success / promotion",
              "Success is „der Erfolg“.",
              "Gutes Ergebnis heißt „Erfolg“."
            ],
            [
              "c",
              "excursion / outing",
              "Excursion is „der Ausflug“.",
              "Kurze Reise heißt „Ausflug“."
            ],
            [
              "d",
              "rest / relaxation",
              "Correct: „die Erholung“ is physical or mental recovery and relaxation.",
              "Richtig: „die Erholung“ bedeutet Entspannung, Ruhe und Regeneration."
            ]
          ],
          "correct": "d",
          "shortDe": "„die Erholung“ = relaxation / recovery (Verb: sich erholen).",
          "shortEn": "“die Erholung” = rest / relaxation / recovery.",
          "tipDe": "Steht oft auf Touristik-Tafeln im Lesen: „Erholungsgebiet“ (= recreation/relaxation area), „Gute Erholung!“ (= Rest well!).",
          "tipEn": "Travel & health word: „die Erholung“ = relaxation/recovery (vs. „Wiederholung“ = repetition)."
      }),
    ],
  },
  {
    id: "vocab-meaning-10",
    orderNumber: 10,
    cefrLevel: "B1",
    testType: "meaning_match",
    titleDe: "B1 Bedeutungen 10 · Abschluss-Training & Top-Fallen",
    titleEn: "B1 Meaning 10 · Final Mastery & High-Trap Review",
    themeDe: "Wichtige Kernwörter + gezielte Wiederholung der häufigsten Prüfungsfallen",
    themeEn: "Key formal words + smart spaced recall of top telc B1 exam traps",
    descriptionDe: "6 neue B1-Schlüsselwörter plus gezieltes Wiederholungstraining der 14 schwierigsten und häufigsten telc-B1-Wörter in neuen Prüfungssätzen.",
    descriptionEn: "6 more formal B1 words plus high-yield spaced repetition of the 14 trickiest telc B1 words in fresh exam contexts.",
    recommendedMinutes: 15,
    passThreshold: 12,
    questions: [
      meaningItem({
          "num": 1,
          "id": "vm10-01",
          "term": "beeinflussen",
          "posDe": "Verb",
          "sentenceDe": "Werbung in sozialen Medien kann das Kaufverhalten junger Menschen stark beeinflussen.",
          "sentenceEn": "Advertising on social media can strongly influence young people’s buying behavior.",
          "options": [
            [
              "a",
              "to influence / affect",
              "Correct: „beeinflussen“ (from „der Einfluss“) means to influence decisions or opinions.",
              "Richtig: „beeinflussen“ heißt „auf eine Meinung oder Handlung einwirken“."
            ],
            [
              "b",
              "to avoid / stop",
              "To avoid is „vermeiden“.",
              "Verhindern/umgehen heißt „vermeiden“."
            ],
            [
              "c",
              "to prove / verify",
              "To prove is „beweisen“.",
              "Belegen heißt „beweisen“."
            ],
            [
              "d",
              "to understand / follow",
              "To understand is „verstehen“.",
              "Begreifen heißt „verstehen“."
            ]
          ],
          "correct": "a",
          "shortDe": "„beeinflussen“ = to influence / affect (der Einfluss).",
          "shortEn": "“beeinflussen” = to influence / affect.",
          "tipDe": "Schlüsselwort in telc Lesen Teil 2 (Meinungs- und Studientexte): „Einfluss haben auf“ / „stark beeinflussen“.",
          "tipEn": "Appears heavily in Lesen Teil 2 articles: „der Einfluss“ (influence) -> „beeinflussen“ (to influence)."
      }),
      meaningItem({
          "num": 2,
          "id": "vm10-02",
          "term": "behaupten",
          "posDe": "Verb",
          "sentenceDe": "Der Verkäufer hat behauptet, dass die Jacke wasserdicht ist – das stimmt aber leider nicht.",
          "sentenceEn": "The salesperson claimed that the jacket is waterproof — unfortunately that is not true.",
          "options": [
            [
              "a",
              "to confirm / prove",
              "To prove is „beweisen“; „behaupten“ means claiming something without certain proof yet!",
              "„beweisen“ ist gesichert, aber „behaupten“ heißt „etwas (ohne Beweis) sagen“!"
            ],
            [
              "b",
              "to claim / assert",
              "Correct: „behaupten“ means to state or claim something as true (even if doubtful).",
              "Richtig: „behaupten“ heißt, eine Aussage fest zu vertreten (manchmal zweifelhaft)."
            ],
            [
              "c",
              "to hold / keep",
              "To keep is „behalten“ (watch „behalten“ vs. „behaupten“!).",
              "Nicht verwechseln: „behalten“ = keep, „behaupten“ = claim!"
            ],
            [
              "d",
              "to refuse / deny",
              "To deny is „bestreiten“.",
              "Abstreiten heißt „bestreiten“."
            ]
          ],
          "correct": "b",
          "shortDe": "„behaupten“ = to claim / assert (vs. behalten = keep!).",
          "shortEn": "“behaupten” = to claim / state.",
          "tipDe": "Typisch für telc Lesen Richtig/Falsch-Fragen: Wenn im Text „Er behauptet“ steht, ist es oft nur seine Meinung, kein Fakt!",
          "tipEn": "Huge True/False clue in Lesen: „behaupten“ means someone *claims* something, not necessarily a verified fact!"
      }),
      meaningItem({
          "num": 3,
          "id": "vm10-03",
          "term": "berücksichtigen",
          "posDe": "Verb",
          "sentenceDe": "Bei der Planung der Reise müssen wir auch das Budget und die Ferienzeiten berücksichtigen.",
          "sentenceEn": "When planning the trip, we also have to take into account / consider the budget and holiday dates.",
          "options": [
            [
              "a",
              "to forget / overlook",
              "To overlook is „übersehen“.",
              "Nicht beachten heißt „übersehen“."
            ],
            [
              "b",
              "to refuse / reject",
              "To reject is „ablehnen“.",
              "Nicht akzeptieren heißt „ablehnen“."
            ],
            [
              "c",
              "to consider / factor in",
              "Correct: „berücksichtigen“ means remembering and factoring something into a decision.",
              "Richtig: „berücksichtigen“ heißt „beachten / in eine Planung einbeziehen“."
            ],
            [
              "d",
              "to visit / inspect",
              "To inspect is „besichtigen“.",
              "Anschauen heißt „besichtigen“."
            ]
          ],
          "correct": "c",
          "shortDe": "„berücksichtigen“ = to consider / take into account.",
          "shortEn": "“berücksichtigen” = to take into account / consider.",
          "tipDe": "Steht oft in Behörden- und Kursregeln: „Spätere Anmeldungen können nicht berücksichtigt werden“ (= cannot be considered).",
          "tipEn": "Formal notice favorite: „berücksichtigen“ = to take into account / factor in."
      }),
      meaningItem({
          "num": 4,
          "id": "vm10-04",
          "term": "darüber hinaus",
          "posDe": "Adverb",
          "sentenceDe": "Der Kurs vermittelt sichere Grammatik; darüber hinaus üben wir viel freies Sprechen.",
          "sentenceEn": "The course teaches solid grammar; furthermore / beyond that, we practice a lot of free speaking.",
          "options": [
            [
              "a",
              "outside / out of doors",
              "Outside is „draußen“.",
              "Außerhalb eines Gebäudes heißt „draußen“."
            ],
            [
              "b",
              "above / over the door",
              "Physical position is not the meaning here.",
              "Keine Ortsangabe, sondern Textverknüpfung!"
            ],
            [
              "c",
              "afterward / subsequently",
              "Afterward is „danach“.",
              "Später heißt „danach“."
            ],
            [
              "d",
              "furthermore / in addition",
              "Correct: „darüber hinaus“ is an elevated synonym for „außerdem“ (= moreover/furthermore).",
              "Richtig: „darüber hinaus“ = „außerdem / zusätzlich“ (top für Schreiben & Lesen!)."
            ]
          ],
          "correct": "d",
          "shortDe": "„darüber hinaus“ = furthermore / moreover (= außerdem).",
          "shortEn": "“darüber hinaus” = furthermore / beyond that.",
          "tipDe": "Wunderbares Übergangswort für B1 Schreiben/Sprechen: „darüber hinaus“ (= furthermore / in addition).",
          "tipEn": "Great formal synonym for „außerdem“ in reading articles and writing tasks: „darüber hinaus“ = furthermore."
      }),
      meaningItem({
          "num": 5,
          "id": "vm10-05",
          "term": "deswegen",
          "posDe": "Adverb / Konjunktion",
          "sentenceDe": "Die Bahnstrecke wurde gestern überschwemmt; deswegen fahren heute nur Ersatzbusse.",
          "sentenceEn": "The rail line was flooded yesterday; therefore only replacement buses are running today.",
          "options": [
            [
              "a",
              "therefore / thus",
              "Correct: „deswegen“ (= deshalb / daher) gives the consequence or reason why.",
              "Richtig: „deswegen“ drückt genau wie „deshalb“ eine Folge aus (= darum)."
            ],
            [
              "b",
              "although / though",
              "Although is „obwohl“.",
              "Gegensatz heißt „obwohl“."
            ],
            [
              "c",
              "nevertheless / yet",
              "Nevertheless is „trotzdem“ or „dennoch“.",
              "Trotz eines Hindernisses heißt „trotzdem“."
            ],
            [
              "d",
              "instead / rather",
              "Instead is „stattdessen“.",
              "Als Alternative heißt „stattdessen“."
            ]
          ],
          "correct": "a",
          "shortDe": "„deswegen“ = therefore / that’s why (= deshalb).",
          "shortEn": "“deswegen” = therefore / for that reason.",
          "tipDe": "Merke die ganze Folge-Familie: „deshalb = deswegen = daher = darum“ (Position 1, dann sofort das Verb!).",
          "tipEn": "Remember the full consequence group: „deshalb“ = „deswegen“ = „daher“ = therefore."
      }),
      meaningItem({
          "num": 6,
          "id": "vm10-06",
          "term": "zwar ... aber",
          "posDe": "Konjunktion",
          "sentenceDe": "Das Apartment ist zwar ziemlich klein, aber es liegt direkt am Park und ist hell.",
          "sentenceEn": "The apartment is admittedly rather small, (yet/but) it is right by the park and bright.",
          "options": [
            [
              "a",
              "either ... or",
              "Either ... or is „entweder ... oder“.",
              "Entscheidung heißt „entweder ... oder“."
            ],
            [
              "b",
              "admittedly ... but",
              "Correct: „zwar ... aber“ acknowledges a point first before adding a stronger contrast.",
              "Richtig: „zwar ... aber“ räumt zuerst einen Punkt ein und nennt dann den Gegensatz („einerseits zwar..., aber...“)."
            ],
            [
              "c",
              "neither ... nor",
              "Neither ... nor is „weder ... noch“.",
              "Verneinung heißt „weder ... noch“."
            ],
            [
              "d",
              "not only ... but also",
              "Not only ... but also is „nicht nur ... sondern auch“.",
              "Erweiterung heißt „nicht nur ... sondern auch“."
            ]
          ],
          "correct": "b",
          "shortDe": "„zwar ... aber“ = admittedly ... but (= it’s true that ..., however ...).",
          "shortEn": "“zwar ... aber” = admittedly ... but.",
          "tipDe": "Lieblingsstruktur in telc Sprachbausteine Teil 1 & Lesen! Nach „zwar“ folgt fast immer ein „aber“ oder „jedoch“!",
          "tipEn": "Huge Sprachbausteine clue: Whenever you see „zwar“ in clause 1, expect „aber“ (or „jedoch“) in clause 2!"
      }),
      meaningItem({
          "num": 7,
          "id": "vm10-07",
          "term": "aktuell (Wiederholung)",
          "posDe": "Adjektiv",
          "sentenceDe": "Auf unserer Homepage finden Sie jederzeit die aktuellen Preise und Sonderangebote.",
          "sentenceEn": "On our homepage you can always find the current/up-to-date prices and special offers.",
          "options": [
            [
              "a",
              "real / actual",
              "False friend trap! Real/actual is „tatsächlich“ or „eigentlich“.",
              "Falscher Freund! „actual“ heißt „tatsächlich“ — hier geht es um die jetzigen/neuen Preise!"
            ],
            [
              "b",
              "previous / former",
              "Former is „früher“ or „vorherig“.",
              "Alt/früher heißt „vorherig“."
            ],
            [
              "c",
              "current / up-to-date",
              "Correct: „aktuell“ always means current, present-day, or updated right now.",
              "Richtig: „aktuell“ = gegenwärtig / auf dem neuesten Stand."
            ],
            [
              "d",
              "urgent / sudden",
              "Urgent is „dringend“.",
              "Eilig heißt „dringend“."
            ]
          ],
          "correct": "c",
          "shortDe": "Wiederholung: „aktuell“ = current / up-to-date (nie „actual“!).",
          "shortEn": "Recall: “aktuell” = current / latest (never “actual”!).",
          "tipDe": "Wiederholungshilfe: „aktuell“ = right now / current! Englisch „actually“ = „eigentlich / tatsächlich“.",
          "tipEn": "Spaced recall: „aktuell“ = current/today’s; English “actually” = „eigentlich / tatsächlich“."
      }),
      meaningItem({
          "num": 8,
          "id": "vm10-08",
          "term": "bekommen (Wiederholung)",
          "posDe": "Verb",
          "sentenceDe": "Wenn Sie heute bestellen, bekommen Sie das Paket schon übermorgen geliefert.",
          "sentenceEn": "If you order today, you will receive/get the parcel delivered the day after tomorrow.",
          "options": [
            [
              "a",
              "to become / turn into",
              "False friend trap! „to become“ is „werden“ in German.",
              "Falscher Freund! „to become“ heißt „werden“, nicht „bekommen“!"
            ],
            [
              "b",
              "to order / reserve",
              "To order is „bestellen“.",
              "Ordern heißt „bestellen“."
            ],
            [
              "c",
              "to bring / carry",
              "To bring is „bringen“.",
              "Mitbringen heißt „bringen“."
            ],
            [
              "d",
              "to receive / get",
              "Correct: „bekommen“ always means to receive/get something.",
              "Richtig: „bekommen“ = erhalten / geliefert kriegen."
            ]
          ],
          "correct": "d",
          "shortDe": "Wiederholung: „bekommen“ = to receive / get (werden = become!).",
          "shortEn": "Recall: “bekommen” = to receive / get.",
          "tipDe": "Kurzer Merkcheck: Paket bekommen = receive a parcel; müde werden = become tired!",
          "tipEn": "Quick memory check: „bekommen“ = receive; „werden“ = become."
      }),
      meaningItem({
          "num": 9,
          "id": "vm10-09",
          "term": "eventuell (Wiederholung)",
          "posDe": "Adverb",
          "sentenceDe": "Nimm sicherheitshalber einen Regenschirm mit – eventuell regnet es am Abend doch noch.",
          "sentenceEn": "Take an umbrella just in case — possibly/perhaps it will rain in the evening after all.",
          "options": [
            [
              "a",
              "possibly / perhaps",
              "Correct: „eventuell“ means maybe / if it turns out that way (not “eventually”!).",
              "Richtig: „eventuell“ heißt „möglicherweise / vielleicht“."
            ],
            [
              "b",
              "eventually / finally",
              "False friend trap! English “eventually” is „schließlich / am Ende“.",
              "Falscher Freund! Englisch „eventually“ heißt „schließlich“, nie „eventuell“!"
            ],
            [
              "c",
              "always / certainly",
              "Certainly is „bestimmt“ or „sicherlich“.",
              "Bestimmt heißt „sicherlich“."
            ],
            [
              "d",
              "rarely / almost never",
              "Rarely is „selten“.",
              "Kaum je heißt „selten“."
            ]
          ],
          "correct": "a",
          "shortDe": "Wiederholung: „eventuell“ = possibly / maybe.",
          "shortEn": "Recall: “eventuell” = possibly / perhaps (not “eventually”!).",
          "tipDe": "Wiederholungshilfe: Englisch „eventually“ = „schließlich“; Deutsch „eventuell“ = „vielleicht / falls nötig“!",
          "tipEn": "Recall rule: „eventuell“ = maybe/possibly; „schließlich“ = eventually/in the end."
      }),
      meaningItem({
          "num": 10,
          "id": "vm10-10",
          "term": "ausfallen (Wiederholung)",
          "posDe": "Verb",
          "sentenceDe": "Wegen eines technischen Defekts fällt heute die letzte S-Bahn um 23:45 Uhr aus.",
          "sentenceEn": "Because of a technical fault, the last suburban train at 11:45 p.m. is canceled today.",
          "options": [
            [
              "a",
              "to fall out / drop",
              "Do not translate literally! In B1 schedules, „ausfallen“ means canceled/called off!",
              "Wichtige Prüfungsbedeutung: Bei Kursen, Terminen & Zügen heißt „ausfallen“ = nicht stattfinden / abgesagt sein!"
            ],
            [
              "b",
              "to be canceled / fail",
              "Correct: „ausfallen“ means a train, class, power, or event is canceled / breaks down.",
              "Richtig: Der Zug / der Kurs fällt aus = findet heute nicht statt!"
            ],
            [
              "c",
              "to be delayed / stall",
              "Delayed is „Verspätung haben“; „ausfallen“ means completely canceled!",
              "Verspätung heißt „verspätet sein“, „ausfallen“ heißt kompletter Ausfall!"
            ],
            [
              "d",
              "to depart / leave",
              "Depart earlier is „früher abfahren“.",
              "Vorzeitig starten heißt „früher abfahren“."
            ]
          ],
          "correct": "b",
          "shortDe": "Wiederholung: „ausfallen“ = to be canceled / fail (Kurs/Zug fällt aus).",
          "shortEn": "Recall: “ausfallen” = to be canceled (class/train/power).",
          "tipDe": "Jeder telc B1 Hör- & Lesetest hat Ansagen wie: „Der Zug nach Köln fällt heute leider aus“ (= is canceled)!",
          "tipEn": "Guaranteed B1 Listening/Reading verb: „fällt aus“ = is canceled (not just delayed!)."
      }),
      meaningItem({
          "num": 11,
          "id": "vm10-11",
          "term": "kündigen (Wiederholung)",
          "posDe": "Verb",
          "sentenceDe": "Wenn man seinen Internetvertrag nicht rechtzeitig schriftlich kündigt, verlängert er sich automatisch.",
          "sentenceEn": "If you don’t cancel/terminate your internet contract in writing in time, it renews automatically.",
          "options": [
            [
              "a",
              "to sign / confirm",
              "To sign is „unterschreiben“.",
              "Unterschreiben heißt „unterschreiben“."
            ],
            [
              "b",
              "to announce / post",
              "Watch out for „ankündigen“ (= announce) vs. „kündigen“ (= cancel/terminate a contract or job)!",
              "Achtung: „ANkündigen“ = announce, „kündigen“ = terminate/cancel!"
            ],
            [
              "c",
              "to cancel / terminate",
              "Correct: „kündigen“ means ending a job, rental agreement, or subscription.",
              "Richtig: „kündigen“ heißt, einen Vertrag oder ein Arbeitsverhältnis offiziell zu beenden."
            ],
            [
              "d",
              "to extend / renew",
              "To extend is „verlängern“ (opposite!).",
              "Länger laufen lassen heißt „verlängern“."
            ]
          ],
          "correct": "c",
          "shortDe": "Wiederholung: „kündigen“ = to cancel / resign / terminate.",
          "shortEn": "Recall: “kündigen” = to cancel a contract / quit.",
          "tipDe": "Paarcheck: „kündigen“ (end/cancel) vs. „verlängern“ (extend/renew) vs. „ankündigen“ (announce)!",
          "tipEn": "Triple contrast: „kündigen“ (terminate/cancel) vs. „verlängern“ (renew) vs. „ankündigen“ (announce)."
      }),
      meaningItem({
          "num": 12,
          "id": "vm10-12",
          "term": "verlängern (Wiederholung)",
          "posDe": "Verb",
          "sentenceDe": "Könnten Sie meine ausgeliehenen Bücher aus der Bibliothek bitte um zwei Wochen verlängern?",
          "sentenceEn": "Could you please renew/extend my borrowed library books for two weeks?",
          "options": [
            [
              "a",
              "to return / give back",
              "To return is „zurückgeben“.",
              "Wieder abgeben heißt „zurückgeben“."
            ],
            [
              "b",
              "to shorten / reduce",
              "To shorten is „verkürzen“ (opposite!).",
              "Kürzer machen heißt „verkürzen“."
            ],
            [
              "c",
              "to reserve / order",
              "To reserve is „reservieren“.",
              "Vorbestellen heißt „reservieren“."
            ],
            [
              "d",
              "to extend / renew",
              "Correct: „verlängern“ means extending a loan, visa, deadline, or contract.",
              "Richtig: „verlängern“ heißt „die Zeit oder Gültigkeit ausdehnen“ (die Verlängerung)."
            ]
          ],
          "correct": "d",
          "shortDe": "Wiederholung: „verlängern“ = to extend / renew.",
          "shortEn": "Recall: “verlängern” = to extend / renew.",
          "tipDe": "Erkenne „länger“ (= longer) in „verlängern“ (= make longer / renew)!",
          "tipEn": "Spot „länger“ (longer) inside „verlängern“ -> extend / renew!"
      }),
      meaningItem({
          "num": 13,
          "id": "vm10-13",
          "term": "beantragen (Wiederholung)",
          "posDe": "Verb",
          "sentenceDe": "Für die neue Stelle beim Amt müssen Sie rechtzeitig ein polizeiliches Führungszeugnis beantragen.",
          "sentenceEn": "For the new position at the office, you have to apply for a police clearance certificate in good time.",
          "options": [
            [
              "a",
              "to apply for / request",
              "Correct: „beantragen“ (einen Antrag stellen) means officially requesting a document, permit, or benefit.",
              "Richtig: „beantragen“ benutzt man bei Visa, Ausweisen, Urlaub oder Fördergeld."
            ],
            [
              "b",
              "to answer / respond",
              "To answer is „beantworten“ (classic „be-ant-“ look-alike!).",
              "Achtung: „beANTWORTen“ = answer, „beANTRAGen“ = apply formally!"
            ],
            [
              "c",
              "to cancel / withdraw",
              "To withdraw is „zurückziehen“.",
              "Zurücknehmen heißt „zurückziehen“."
            ],
            [
              "d",
              "to pay / settle up",
              "To pay is „bezahlen“.",
              "Zahlen heißt „bezahlen“."
            ]
          ],
          "correct": "a",
          "shortDe": "Wiederholung: „beantragen“ = to apply for (vs. beantworten!).",
          "shortEn": "Recall: “beantragen” = to apply formally for a permit/visa/grant.",
          "tipDe": "Unterscheide: „auf eine Frage beantworten“ (answer) vs. „ein Visum / Kindergeld beantragen“ (der Antrag)!",
          "tipEn": "Never mix „beantworten“ (answer) with „beantragen“ (der Antrag = formal application)!"
      }),
      meaningItem({
          "num": 14,
          "id": "vm10-14",
          "term": "allerdings (Wiederholung)",
          "posDe": "Adverb",
          "sentenceDe": "Das neue Hotel liegt sehr zentral, allerdings ist es nachts durch die Straßenbahn ziemlich laut.",
          "sentenceEn": "The new hotel is very central; however / admittedly it is quite noisy at night because of the tram.",
          "options": [
            [
              "a",
              "everywhere / always",
              "Don’t confuse with „all“! „allerdings“ introduces a limitation (“however / though”).",
              "Keine Orts-/Zeitangabe („immer/überall“), sondern eine Einschränkung!"
            ],
            [
              "b",
              "however / admittedly",
              "Correct: „allerdings“ signals an important “however / mind you / though” caveat.",
              "Richtig: „allerdings“ drückt eine klare Einschränkung aus (= jedoch / aber leider)."
            ],
            [
              "c",
              "therefore / thus",
              "Therefore is „deshalb“.",
              "Als Folge heißt „deshalb“."
            ],
            [
              "d",
              "mostly / especially",
              "Mostly is „meistens“.",
              "Häufig heißt „meistens“."
            ]
          ],
          "correct": "b",
          "shortDe": "Wiederholung: „allerdings“ = however / though / admittedly.",
          "shortEn": "Recall: “allerdings” = however / though.",
          "tipDe": "Im B1-Leseverstehen bedeutet „allerdings“ fast immer: Positives erwähnt, ABER jetzt kommt ein wichtiger Haken!",
          "tipEn": "Reading alert: „allerdings“ almost always signals a “however / on the other hand” catch!"
      }),
      meaningItem({
          "num": 15,
          "id": "vm10-15",
          "term": "trotzdem (Wiederholung)",
          "posDe": "Adverb",
          "sentenceDe": "Obwohl ich gestern Kopfschmerzen hatte, bin ich trotzdem zum Deutschkurs gegangen.",
          "sentenceEn": "Although I had a headache yesterday, I still / nevertheless went to the German class.",
          "options": [
            [
              "a",
              "therefore / as a result",
              "Because of that is „deshalb“ (opposite logic!).",
              "Das wäre „deshalb“ — „trotzdem“ zeigt einen Gegensatz!"
            ],
            [
              "b",
              "instead / rather",
              "Instead is „stattdessen“.",
              "Als Alternative heißt „stattdessen“."
            ],
            [
              "c",
              "nevertheless / even so",
              "Correct: „trotzdem“ means doing something despite an obstacle (= nonetheless).",
              "Richtig: „trotzdem“ bedeutet „obwohl ein Problem da war / dennoch“."
            ],
            [
              "d",
              "afterward / soon",
              "Afterward is „danach“.",
              "Später heißt „danach“."
            ]
          ],
          "correct": "c",
          "shortDe": "Wiederholung: „trotzdem“ = nevertheless / still.",
          "shortEn": "Recall: “trotzdem” = nevertheless / even so.",
          "tipDe": "Merke die 3 Gegensatzwörter: „obwohl“ (Nebensatz), „trotzdem“ = „dennoch“ (Hauptsatz, Verb folgt sofort!).",
          "tipEn": "Core concession triad: „obwohl“ (subordinate) + „trotzdem“ / „dennoch“ (main clause, verb next!)."
      }),
      meaningItem({
          "num": 16,
          "id": "vm10-16",
          "term": "überzeugen (Wiederholung)",
          "posDe": "Verb",
          "sentenceDe": "Die guten Argumente und fairen Preise haben uns schließlich von dem Angebot überzeugt.",
          "sentenceEn": "The good arguments and fair prices finally convinced us of the offer.",
          "options": [
            [
              "a",
              "to surprise / shock",
              "To surprise is „überraschen“.",
              "Staunen lassen heißt „überraschen“."
            ],
            [
              "b",
              "to translate / explain",
              "To translate is „übersetzen“.",
              "In andere Sprache übertragen heißt „übersetzen“."
            ],
            [
              "c",
              "to exaggerate / boast",
              "To exaggerate is „übertreiben“.",
              "Größer machen als nötig heißt „übertreiben“."
            ],
            [
              "d",
              "to convince / persuade",
              "Correct: „jemanden (von etwas) überzeugen“ means to win someone over with good reasons.",
              "Richtig: „überzeugen“ heißt, jemanden mit Argumenten auf seine Seite zu ziehen („überzeugt sein von“)."
            ]
          ],
          "correct": "d",
          "shortDe": "Wiederholung: „überzeugen“ = to convince / persuade.",
          "shortEn": "Recall: “überzeugen” = to convince.",
          "tipDe": "Passende Adjektive: „überzeugend“ (convincing, z. B. ein überzeugendes Argument) & „überzeugt von“ (convinced of).",
          "tipEn": "Look for „überzeugt sein von“ (to be convinced of) in debates and reading texts."
      }),
      meaningItem({
          "num": 17,
          "id": "vm10-17",
          "term": "begründen (Wiederholung)",
          "posDe": "Verb",
          "sentenceDe": "Bitte begründen Sie Ihre Meinung mit mindestens zwei Beispielen aus Ihrem Alltag.",
          "sentenceEn": "Please explain/justify your opinion with at least two examples from your everyday life.",
          "options": [
            [
              "a",
              "to justify / explain",
              "Correct: „begründen“ means giving clear reasons why („der Grund“ = reason).",
              "Richtig: „begründen“ = Gründe für eine Aussage oder Entscheidung angeben."
            ],
            [
              "b",
              "to found / establish",
              "To found is „gründen“ (without be-!).",
              "Einen Verein starten heißt „gründen“."
            ],
            [
              "c",
              "to welcome / greet",
              "To greet is „begrüßen“ (watch „grüßen“ vs. „gründen“!).",
              "Hallo sagen heißt „begrüßen“."
            ],
            [
              "d",
              "to doubt / question",
              "To doubt is „zweifeln“.",
              "Unsicher sein heißt „zweifeln“."
            ]
          ],
          "correct": "a",
          "shortDe": "Wiederholung: „begründen“ = to give reasons / justify.",
          "shortEn": "Recall: “begründen” = to explain reasons / justify.",
          "tipDe": "Wortkern: „der Grund“ (reason) -> „be-gründen“ = Gründe nennen! Kommt fast immer im Prüfungsauftrag.",
          "tipEn": "Root check: „der Grund“ = reason -> „begründen“ = give reasons (always in Writing & Speaking prompts!)."
      }),
      meaningItem({
          "num": 18,
          "id": "vm10-18",
          "term": "verzichten (Wiederholung)",
          "posDe": "Verb",
          "sentenceDe": "Aus Umweltgründen verzichtet unsere Familie im Alltag immer öfter auf Plastiktüten.",
          "sentenceEn": "For environmental reasons, our family increasingly does without / gives up plastic bags in daily life.",
          "options": [
            [
              "a",
              "to rely on / trust",
              "To rely on is „sich verlassen auf“.",
              "Vertrauen heißt „sich verlassen auf“."
            ],
            [
              "b",
              "to give up / do without",
              "Correct: „verzichten auf (+ Akk.)“ means giving up or foregoing something willingly.",
              "Richtig: „auf etwas verzichten“ = freiwillig ohne etwas auskommen."
            ],
            [
              "c",
              "to report / announce",
              "To report is „berichten“ (don’t confuse „berichten“ with „verzichten“!).",
              "Nicht verwechseln: „berichten“ = report, „verzichten“ = verzichten/aufgeben!"
            ],
            [
              "d",
              "to insist on / demand",
              "To insist on is „bestehen auf“ (opposite!).",
              "Fordern heißt „bestehen auf“."
            ]
          ],
          "correct": "b",
          "shortDe": "Wiederholung: „verzichten auf“ = to do without / give up.",
          "shortEn": "Recall: “verzichten auf” = to do without / give up.",
          "tipDe": "Präposition gleich mitmerken: „auf etwas (Akk.) verzichten“ = do without sth. (Nie mit „berichten“ verwechseln!).",
          "tipEn": "Always pairs with „auf“: „auf das Auto verzichten“ = do without the car."
      }),
      meaningItem({
          "num": 19,
          "id": "vm10-19",
          "term": "die Auskunft (Wiederholung)",
          "posDe": "Nomen",
          "sentenceDe": "Wenn Ihr Anschlusszug weg ist, bekommen Sie an der Auskunft eine neue Verbindung.",
          "sentenceEn": "If your connecting train has left, you will get a new connection at the information desk.",
          "options": [
            [
              "a",
              "hotel room / lodging",
              "Lodging is „die Unterkunft“ (classic „-kunft“ trap!).",
              "Achtung „-kunft“-Falle: „Unterkunft“ = hotel/lodging, „Auskunft“ = info/inquiry!"
            ],
            [
              "b",
              "exit / departure gate",
              "Exit is „der Ausgang“.",
              "Tür nach draußen heißt „Ausgang“."
            ],
            [
              "c",
              "information / info desk",
              "Correct: „die Auskunft“ is specific helpful information or the information counter.",
              "Richtig: „die Auskunft“ = Information(en) oder der Informationsschalter."
            ],
            [
              "d",
              "future / tomorrow",
              "Future is „die Zukunft“.",
              "Kommende Zeit heißt „Zukunft“."
            ]
          ],
          "correct": "c",
          "shortDe": "Wiederholung: „die Auskunft“ = information (vs. Unterkunft / Zukunft!).",
          "shortEn": "Recall: “die Auskunft” = information / info desk.",
          "tipDe": "Merkhilfe: „Auskunft“ = info asked OUT/given out; „Unterkunft“ = roof OVER/UNDER your head (= lodging); „Zukunft“ = future!",
          "tipEn": "Lock in the „-kunft“ trio: „Auskunft“ (info), „Unterkunft“ (accommodation), „Zukunft“ (future)."
      }),
      meaningItem({
          "num": 20,
          "id": "vm10-20",
          "term": "die Gebühr (Wiederholung)",
          "posDe": "Nomen",
          "sentenceDe": "Beim Geldabheben an fremden Automaten verlangt die Bank oft eine zusätzliche Gebühr.",
          "sentenceEn": "When withdrawing cash at another bank’s ATM, the bank often charges an extra fee.",
          "options": [
            [
              "a",
              "voucher / discount",
              "Discount is „der Rabatt“.",
              "Preisnachlass heißt „Rabatt“."
            ],
            [
              "b",
              "birth / origin",
              "Watch out: „die Geburt“ = birth; „die Gebühr“ = official/service fee!",
              "Nicht verwechseln: „Geburt“ = birth, „Gebühr“ = fee!"
            ],
            [
              "c",
              "salary / bonus",
              "Salary is „das Gehalt“.",
              "Lohn heißt „Gehalt“."
            ],
            [
              "d",
              "fee / service charge",
              "Correct: „die Gebühr“ is an official, bank, library, or exam fee.",
              "Richtig: „die Gebühr“ ist ein festgelegtes Entgelt für einen Service oder ein Amt."
            ]
          ],
          "correct": "d",
          "shortDe": "Wiederholung: „die Gebühr“ = fee (gebührenfrei = free of charge).",
          "shortEn": "Recall: “die Gebühr” = fee / charge.",
          "tipDe": "Prüfe die Adjektive: „gebührenfrei“ (free / no fee) vs. „gebührenpflichtig“ (requires a fee)!",
          "tipEn": "Key notice adjectives: „gebührenfrei“ (no fee) vs. „gebührenpflichtig“ (fee applies)."
      }),
    ],
  },
];

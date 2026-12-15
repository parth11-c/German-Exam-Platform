import { extremeItem } from './builders';
import type { VocabTestDefinition } from '@/types/vocab';

export const VOCAB_EXTREME_SETS: VocabTestDefinition[] = [
  {
    id: "vocab-extreme-01",
    orderNumber: 31,
    cefrLevel: 'B1',
    testType: 'extreme_important',
    titleDe: "Extrem B1 1 · Konnektoren & komplexe Satzlogik",
    titleEn: "Extreme B1 1 · High-Stakes Exam Connectors & Logic",
    themeDe: "indem, damit, um...zu, falls, sofern, je...desto, sowohl...als auch, weder...noch",
    themeEn: "indem, damit, um...zu, falls, sofern, je...desto, sowohl...als auch, weder...noch",
    descriptionDe: "20 der wichtigsten Konnektoren und Doppelkonjunktionen für telc Sprachbausteine, Schreiben und Leseverstehen Teil 2.",
    descriptionEn: "20 essential exam connectors and two-part conjunctions that decide telc Sprachbausteine, Writing, and Lesen Teil 2.",
    recommendedMinutes: 14,
    passThreshold: 12,
    questions: [
      extremeItem({
          "num": 1,
          "id": "vx1-01",
          "term": "indem",
          "posDe": "Konjunktion",
          "sentenceDe": "Man lernt neue Wörter am schnellsten, indem man sie sofort in eigenen Sätzen benutzt.",
          "sentenceEn": "You learn new words fastest by using them immediately in your own sentences.",
          "options": [
            [
              "a",
              "by (doing) / in that",
              "Correct: „indem“ explains HOW / by what method something is achieved (verb goes to end).",
              "Richtig: „indem“ erklärt das Mittel oder die Methode (= dadurch, dass...)."
            ],
            [
              "b",
              "in order to / so that",
              "Purpose („so that“) is „damit“ or „um ... zu“.",
              "Absicht/Ziel heißt „damit“."
            ],
            [
              "c",
              "although / even though",
              "Contrast („although“) is „obwohl“.",
              "Gegensatz heißt „obwohl“."
            ],
            [
              "d",
              "because / since",
              "Reason („because“) is „weil“ or „da“.",
              "Grund heißt „weil“."
            ]
          ],
          "correct": "a",
          "shortDe": "„indem“ = by (doing) / by means of (Methode: Wie?).",
          "shortEn": "“indem” = by (doing something) / through.",
          "tipDe": "Wichtiger telc-Klassiker für Erörterungen: „Man schützt die Umwelt, INDEM man Wasser spart!“ (= by saving water).",
          "tipEn": "Answers “HOW?”: „Man verbessert sein Deutsch, INDEM man liest“ = by reading! (Verb at end)."
      }),
      extremeItem({
          "num": 2,
          "id": "vx1-02",
          "term": "damit",
          "posDe": "Konjunktion",
          "sentenceDe": "Ich schreibe dir die genaue Adresse auf, damit du den Eingang sofort findest.",
          "sentenceEn": "I’ll write down the exact address for you so that you find the entrance immediately.",
          "options": [
            [
              "a",
              "with it / using it",
              "Watch out! With position 1/mid-clause (`Ich bin damit zufrieden`), „damit“ = with it; as a SUBORDINATING conjunction (verb at end!), „damit“ = so that (purpose)!",
              "Achtung Doppelrolle! Mit Verb am Ende („...sofort findest“) bedeutet „damit“ = „mit dem Ziel, dass / so that“!"
            ],
            [
              "b",
              "so that / in order that (different subjects)",
              "Correct: „damit + Nebensatz (Verb am Ende)“ states the goal/purpose when subjects differ („ich ... du“).",
              "Richtig: „damit“ leitet einen Zielsatz ein (meistens bei zwei verschiedenen Subjekten!)."
            ],
            [
              "c",
              "because / therefore",
              "Consequence is „deshalb“.",
              "Folge heißt „deshalb“."
            ],
            [
              "d",
              "while / during",
              "Time „while“ is „während“.",
              "Zeitgleich heißt „während“."
            ]
          ],
          "correct": "b",
          "shortDe": "„damit“ (Nebensatz) = so that / in order that.",
          "shortEn": "“damit” (subordinating) = so that / in order that.",
          "tipDe": "Unterscheide sauber: 2 verschiedene Subjekte („Ich lerne, DAMIT meine Kinder...“) -> `damit`; 1 gleiches Subjekt („Ich lerne, UM Deutsch zu sprechen“) -> `um...zu`!",
          "tipEn": "Two subjects (`I ... you`) = `damit`; same subject (`I ... I`) = `um ... zu`!"
      }),
      extremeItem({
          "num": 3,
          "id": "vx1-03",
          "term": "um ... zu",
          "posDe": "Konjunktion",
          "sentenceDe": "Viele Menschen ziehen in die Stadt, um schneller zur Arbeit zu kommen.",
          "sentenceEn": "Many people move to the city in order to get to work faster.",
          "options": [
            [
              "a",
              "without doing",
              "Without doing is „ohne ... zu“.",
              "Ohne etwas heißt „ohne ... zu“."
            ],
            [
              "b",
              "instead of doing",
              "Instead of is „anstatt ... zu“.",
              "Anstatt heißt „anstatt ... zu“."
            ],
            [
              "c",
              "in order to (same subject)",
              "Correct: „um + ... + zu + Infinitiv“ expresses purpose when both clauses share the same subject.",
              "Richtig: „um ... zu + Infinitiv“ nennt das Ziel/den Zweck (bei gleichem Subjekt)."
            ],
            [
              "d",
              "around / roughly",
              "Roughly is „ungefähr“.",
              "Etwa heißt „ungefähr“."
            ]
          ],
          "correct": "c",
          "shortDe": "„um ... zu + Infinitiv“ = in order to (gleiches Subjekt!).",
          "shortEn": "“um ... zu + infinitive” = in order to.",
          "tipDe": "Testfrage in Sprachbausteine: „um“ + trennbares Verb = „zu“ steht DAZWISCHEN (`um rechtzeitig anzukommen`)!",
          "tipEn": "With separable verbs, `zu` slips inside: `um früh aufzustehen` (in order to get up early)!"
      }),
      extremeItem({
          "num": 4,
          "id": "vx1-04",
          "term": "falls",
          "posDe": "Konjunktion",
          "sentenceDe": "Rufen Sie mich bitte auf dem Handy an, falls Sie unsere Haustür nicht finden können.",
          "sentenceEn": "Please call me on my mobile in case / if you cannot find our front door.",
          "options": [
            [
              "a",
              "because / since",
              "Reason is „weil“.",
              "Grund heißt „weil“."
            ],
            [
              "b",
              "although / though",
              "Although is „obwohl“.",
              "Obwohl heißt „obwohl“."
            ],
            [
              "c",
              "until / before",
              "Before is „bevor“.",
              "Vorher heißt „bevor“."
            ],
            [
              "d",
              "in case / if (uncertain condition)",
              "Correct: „falls“ (= wenn einmal / für den Fall, dass) introduces a possible condition.",
              "Richtig: „falls“ drückt eine mögliche Bedingung aus (= für den Fall, dass)."
            ]
          ],
          "correct": "d",
          "shortDe": "„falls“ = if / in case (Bedingung).",
          "shortEn": "“falls” = if / in case.",
          "tipDe": "Unterscheide: „wenn“ (if OR whenever in past/general), „falls“ (ONLY “in case / if it happens”), „wann“ (question time: When?)!",
          "tipEn": "Sharp B1 triad: `falls` = in case (condition), `wenn` = if/when, `wann` = when? (question)!"
      }),
      extremeItem({
          "num": 5,
          "id": "vx1-05",
          "term": "sofern",
          "posDe": "Konjunktion",
          "sentenceDe": "Die Veranstaltung findet im Park statt, sofern es am Samstag nicht stark regnet.",
          "sentenceEn": "The event will take place in the park provided that / as long as it doesn’t rain heavily on Saturday.",
          "options": [
            [
              "a",
              "provided that / as long as / if",
              "Correct: „sofern“ is a formal B1 condition word (“provided that / on the condition that”).",
              "Richtig: „sofern“ = unter der Bedingung, dass / falls (oft in offiziellen Texten)."
            ],
            [
              "b",
              "immediately / right away",
              "Immediately is „sofort“ (`sofort` vs. `sofern`!).",
              "Vorsicht: „sofort“ = immediately, „sofern“ = provided that!"
            ],
            [
              "c",
              "far away / distant",
              "Distant is „fern / entfernt“.",
              "Weit weg heißt „entfernt“."
            ],
            [
              "d",
              "even though / despite",
              "Even though is „obwohl“.",
              "Gegengrund heißt „obwohl“."
            ]
          ],
          "correct": "a",
          "shortDe": "„sofern“ = provided that / as long as (vs. sofort!).",
          "shortEn": "“sofern” = provided that / if (not „sofort“!).",
          "tipDe": "Kommt oft in Bahn- und Eventhinweisen: „sofern Plätze frei sind“ (= provided seats are available)! Nicht mit `sofort` verwechseln!",
          "tipEn": "Formal exam condition (`≈ falls`): `sofern` = provided that (watch spelling against `sofort` = immediately!)."
      }),
      extremeItem({
          "num": 6,
          "id": "vx1-06",
          "term": "solange",
          "posDe": "Konjunktion",
          "sentenceDe": "Solange die Ampel noch rot zeigt, dürfen Fußgänger die Straße nicht überqueren.",
          "sentenceEn": "As long as / while the traffic light is still red, pedestrians may not cross the street.",
          "options": [
            [
              "a",
              "as soon as",
              "As soon as is „sobald“ (`solange` vs. `sobald`!).",
              "Sobald = ZeitPUNKT, solange = ZeitDAUER!"
            ],
            [
              "b",
              "as long as / while (duration)",
              "Correct: „solange“ covers the entire time period during which a condition holds.",
              "Richtig: „solange“ bezeichnet die gesamte Dauer bis zum Ende eines Zustands."
            ],
            [
              "c",
              "so often / whenever",
              "Whenever is „sooft“.",
              "Immer wenn heißt „sooft“."
            ],
            [
              "d",
              "because / therefore",
              "Therefore is „deshalb“.",
              "Folge heißt „deshalb“."
            ]
          ],
          "correct": "b",
          "shortDe": "„solange“ = as long as (Zeitdauer!).",
          "shortEn": "“solange” = as long as / for as long as.",
          "tipDe": "Wichtige „so-“-Konnektoren: `sobald` (as soon as -> Zeitpunkt), `solange` (as long as -> Dauer), `sodass` (so that -> Folge)!",
          "tipEn": "Master the `so-` family: `sobald` (as soon as), `solange` (as long as), `sodass` (with the result that), `sofern` (provided that)!"
      }),
      extremeItem({
          "num": 7,
          "id": "vx1-07",
          "term": "sobald",
          "posDe": "Konjunktion",
          "sentenceDe": "Ich schicke dir sofort eine kurze Nachricht, sobald ich sicher am Flughafen gelandet bin.",
          "sentenceEn": "I will send you a quick message immediately as soon as I have landed safely at the airport.",
          "options": [
            [
              "a",
              "as long as",
              "As long as is „solange“.",
              "Für Dauer nutzt man „solange“."
            ],
            [
              "b",
              "before / prior to",
              "Before is „bevor“.",
              "Vorher heißt „bevor“."
            ],
            [
              "c",
              "as soon as (the very moment)",
              "Correct: „sobald“ (= gleich wenn) marks the exact moment something finishes or starts.",
              "Richtig: „sobald“ nennt den genauen Zeitpunkt, ab dem sofort etwas passiert (`gleich danach`)."
            ],
            [
              "d",
              "unless / except",
              "Except is „außer“.",
              "Ausgenommen heißt „außer“."
            ]
          ],
          "correct": "c",
          "shortDe": "„sobald“ = as soon as (Zeitpunkt!).",
          "shortEn": "“sobald” = as soon as.",
          "tipDe": "Schau aufs Wortende: „bald“ (soon) -> „so-bald“ = as soon as! Danach wandert das Verb ans Satzende.",
          "tipEn": "Spot `bald` (soon): `sobald` = as soon as (`sobald der Zug ankommt`)."
      }),
      extremeItem({
          "num": 8,
          "id": "vx1-08",
          "term": "seitdem",
          "posDe": "Konjunktion / Adverb",
          "sentenceDe": "Seitdem sie regelmäßig Fahrrad fährt, fühlt sie sich morgens viel fitter.",
          "sentenceEn": "Since (the time) she has been riding a bike regularly, she feels much fitter in the morning.",
          "options": [
            [
              "a",
              "from then on / ever since (a past point until now)",
              "Since (causally = because) is „da / weil“; „seitdem“ ALWAYS means time since a starting point!",
              "Im Deutschen ist „seit / seitdem“ IMMER zeitlich (Grund = weil/da)!"
            ],
            [
              "b",
              "after / later",
              "After (finished action) is „nachdem“.",
              "Nach Abschluss heißt „nachdem“."
            ],
            [
              "c",
              "before / previously",
              "Before is „bevor“.",
              "Vorher heißt „bevor“."
            ],
            [
              "d",
              "since (time — from a past start up to now)",
              "Correct: „seitdem“ (or „seit“ as conjunction) expresses an ongoing action continuing from the past into the present (`Präsens`!).",
              "Richtig: „seitdem“ verbindet Vergangenheit und Gegenwart (`immer noch aktiv -> Präsens!`)."
            ]
          ],
          "correct": "d",
          "shortDe": "„seitdem“ = since (nur zeitlich! Nie als Grund „because“!).",
          "shortEn": "“seitdem” = since (time from past to present, NEVER causal “because”!).",
          "tipDe": "RIESEN-UNTERSCHIED ZUM ENGLISCHEN: Englisch „since“ = Zeit ODER Grund („because“). Deutsch „seitdem / seit“ = NUR ZEIT! (Grund = `da` / `weil`)!",
          "tipEn": "Critical trap: English “since” can mean “because”, German `seit / seitdem` is ONLY time (ongoing into present -> use Präsens!)."
      }),
      extremeItem({
          "num": 9,
          "id": "vx1-09",
          "term": "während",
          "posDe": "Konjunktion / Präposition",
          "sentenceDe": "Während die anderen Gäste im Garten saßen, bereitete Marco in der Küche das Dessert vor.",
          "sentenceEn": "While the other guests sat in the garden, Marco prepared the dessert in the kitchen.",
          "options": [
            [
              "a",
              "while / whereas (simultaneous OR contrast)",
              "Correct: „während“ = during/while (two things happening at the same time) OR contrast (“whereas”).",
              "Richtig: „während“ = zur selben Zeit (`während des Essens`) ODER Gegensatz zweier Gruppen (`während A..., ist B...`)."
            ],
            [
              "b",
              "after / afterwards",
              "After is „nachdem“.",
              "Danach heißt „nachdem“."
            ],
            [
              "c",
              "until / up to",
              "Until is „bis“.",
              "Bis zu heißt „bis“."
            ],
            [
              "d",
              "instead of",
              "Instead of is „anstatt“.",
              "Stattdessen heißt „anstatt“."
            ]
          ],
          "correct": "a",
          "shortDe": "„während“ = while / during / whereas (+ Genitiv als Präposition!).",
          "shortEn": "“während” = while / during / whereas.",
          "tipDe": "Als Präposition regiert „während“ GENITIV: „während der Arbeit“, „während des Kurses“ (= during the course)!",
          "tipEn": "Two exam faces of `während`: conjunction (`while / whereas`) & Genitive preposition (`während des Urlaubs` = during vacation)!"
      }),
      extremeItem({
          "num": 10,
          "id": "vx1-10",
          "term": "bevor",
          "posDe": "Konjunktion",
          "sentenceDe": "Bevor Sie den Vertrag unterschreiben, sollten Sie unbedingt jede einzelne Seite prüfen.",
          "sentenceEn": "Before you sign the contract, you should definitely check every single page.",
          "options": [
            [
              "a",
              "earlier than / ago",
              "Ago is „vor“ + noun (`vor zwei Tagen`); clause „before“ is „bevor“!",
              "Vor Nomen (`vor 2 Tagen`) nutzt man `vor`; für ganze Nebensätze `bevor`!"
            ],
            [
              "b",
              "before (clause)",
              "Correct: „bevor“ (= ehe) introduces the action that happens later (`Bevor du gehst...`).",
              "Richtig: „bevor“ leitet den Nebensatz ein (Gegenteil: nachdem!)."
            ],
            [
              "c",
              "after / once",
              "After is „nachdem“.",
              "Danach heißt „nachdem“."
            ],
            [
              "d",
              "besides / already",
              "Already is „bereits“.",
              "Schon heißt „bereits“."
            ]
          ],
          "correct": "b",
          "shortDe": "„bevor“ = before (Nebensatz; vor Nomen -> vor!).",
          "shortEn": "“bevor” = before (+ verb at end; before noun -> `vor`!).",
          "tipDe": "Satzglied vs. Nebensatz in Sprachbausteine: `VOR dem Essen` (Präposition + Nomen) vs. `BEVOR wir essen` (Konjunktion + Verb am Ende)!",
          "tipEn": "Sprachbausteine killer check: `VOR` + Noun (`vor der Prüfung`) vs. `BEVOR` + Clause (`bevor die Prüfung beginnt`)!"
      }),
      extremeItem({
          "num": 11,
          "id": "vx1-11",
          "term": "nachdem",
          "posDe": "Konjunktion",
          "sentenceDe": "Nachdem wir alle Koffer gepackt hatten, sind wir direkt zum Flughafen gefahren.",
          "sentenceEn": "After we had packed all the suitcases, we drove straight to the airport.",
          "options": [
            [
              "a",
              "therefore / then",
              "Then/afterward (main clause!) is „danach“; subordinating conjunction = „nachdem“!",
              "Hauptsatz („danach fuhren wir“) vs. Nebensatz mit Verb am Ende („nachdem wir ... hatten“)!"
            ],
            [
              "b",
              "because / since",
              "Because is „weil“.",
              "Weil heißt „weil“."
            ],
            [
              "c",
              "after (preceding event — time shift!)",
              "Correct: „nachdem“ describes the earlier finished step (`Plusquamperfekt/Perfekt` + main clause in `Präteritum/Perfekt`).",
              "Richtig: „nachdem“ zeigt Vorzeitigkeit (was zuerst fertig war -> Plusquamperfekt `hatte/war + Partizip II`)!"
            ],
            [
              "d",
              "during / while",
              "While is „während“.",
              "Während heißt „während“."
            ]
          ],
          "correct": "c",
          "shortDe": "„nachdem“ = after (Vorzeitigkeit -> Plusquamperfekt! vs. danach).",
          "shortEn": "“nachdem” = after (clause — triggers tense step back!).",
          "tipDe": "GRAMMATIK-LIEBLING IN B1: `NACH dem Essen` (Präp.) vs. `DANACH` (Hauptsatz, Pos. 1) vs. `NACHDEM` (Nebensatz, Verb hinten + eine Zeitstufe zurück: `hatten/waren`)!",
          "tipEn": "Master all 3: `nach` (prep + Dat.) vs. `danach` (main clause adverb) vs. `nachdem` (subordinate clause, 1 tense step earlier)!"
      }),
      extremeItem({
          "num": 12,
          "id": "vx1-12",
          "term": "je ... desto",
          "posDe": "Doppelkonjunktion",
          "sentenceDe": "Je öfter man auf Deutsch liest und hört, desto leichter versteht man lange Texte.",
          "sentenceEn": "The more often you read and listen in German, the easier you understand long texts.",
          "options": [
            [
              "a",
              "both ... and",
              "Both ... and is „sowohl ... als auch“.",
              "Beides heißt „sowohl ... als auch“."
            ],
            [
              "b",
              "either ... or",
              "Either ... or is „entweder ... oder“.",
              "Wahl heißt „entweder ... oder“."
            ],
            [
              "c",
              "neither ... nor",
              "Neither ... nor is „weder ... noch“.",
              "Verneinung heißt „weder ... noch“."
            ],
            [
              "d",
              "the (more) ... the (more/easier) (+ Komparativ!)",
              "Correct: „je + Komparativ ... desto/umso + Komparativ“ expresses proportional growth.",
              "Richtig: „je + Komparativ (Verb hinten), desto + Komparativ (Verb sofort dahinter)!“"
            ]
          ],
          "correct": "d",
          "shortDe": "„je + Komparativ ..., desto + Komparativ“ = the ... the ...",
          "shortEn": "“je ... desto” = the (more) ..., the (more) ...",
          "tipDe": "Wortstellung in B1-Grammatik: Nach `je` steht der Komparativ + Verb am ENDE; nach `desto` steht Komparativ + Verb DIREKT dahinter (`desto besser wird es`)!",
          "tipEn": "Strict word order: `je` + comparative ... verb AT END, `desto` + comparative + VERB IMMEDIATELY NEXT!"
      }),
      extremeItem({
          "num": 13,
          "id": "vx1-13",
          "term": "sowohl ... als auch",
          "posDe": "Doppelkonjunktion",
          "sentenceDe": "Für diese Stelle braucht man sowohl gute Deutschkenntnisse als auch sichere PC-Erfahrung.",
          "sentenceEn": "For this position you need both good German skills and solid PC experience.",
          "options": [
            [
              "a",
              "both ... and (as well as)",
              "Correct: „sowohl A als auch B“ connects two positive elements (“both A and B”).",
              "Richtig: „sowohl ... als auch“ verbindet zwei gleichwertige positive Punkte (= und beide)."
            ],
            [
              "b",
              "neither ... nor",
              "Negative double („neither ... nor“) is „weder ... noch“!",
              "Verneinung beider Teile heißt „weder ... noch“!"
            ],
            [
              "c",
              "either ... or",
              "Choice („either ... or“) is „entweder ... oder“!",
              "Alternative heißt „entweder ... oder“!"
            ],
            [
              "d",
              "instead of ... rather",
              "Contrast is „nicht ... sondern“.",
              "Gegensatz heißt „nicht ... sondern“."
            ]
          ],
          "correct": "a",
          "shortDe": "„sowohl ... als auch“ = both ... and (beide positiv!).",
          "shortEn": "“sowohl ... als auch” = both ... and.",
          "tipDe": "Doppelkonjunktions-Quartett in telc B1: `sowohl...als auch` (A+B), `weder...noch` (neither A nor B), `entweder...oder` (A or B), `nicht nur...sondern auch`!",
          "tipEn": "Essential B1 double pairs: `sowohl...als auch` (+/+), `weder...noch` (-/-), `entweder...oder` (A/B), `nicht nur...sondern auch`!"
      }),
      extremeItem({
          "num": 14,
          "id": "vx1-14",
          "term": "weder ... noch",
          "posDe": "Doppelkonjunktion",
          "sentenceDe": "In diesem Jahr hatten wir weder einen langen Urlaub noch genug freie Wochenenden.",
          "sentenceEn": "This year we had neither a long vacation nor enough free weekends.",
          "options": [
            [
              "a",
              "both ... and",
              "Both ... and is „sowohl ... als auch“.",
              "Beides heißt „sowohl ... als auch“."
            ],
            [
              "b",
              "neither ... nor (no extra `nicht`!)",
              "Correct: „weder A noch B“ negates BOTH items (already negative — never add `kein` or `nicht`!).",
              "Richtig: „weder ... noch“ verneint beide Teile (= keines von beiden; ohne extra `nicht`)!"
            ],
            [
              "c",
              "either ... or",
              "Either ... or is „entweder ... oder“.",
              "Wahl heißt „entweder ... oder“."
            ],
            [
              "d",
              "whether ... or",
              "Whether is „ob“.",
              "Ob heißt „ob“."
            ]
          ],
          "correct": "b",
          "shortDe": "„weder ... noch“ = neither ... nor (schon verneint!).",
          "shortEn": "“weder ... noch” = neither ... nor.",
          "tipDe": "WICHTIGE REGEL: Bei „weder ... noch“ darf KEIN zusätzliches `nicht` oder `kein` im Satz stehen (`Ich trinke weder Kaffee noch Tee`)!",
          "tipEn": "Never double-negate with `weder ... noch` (`Ich habe weder Zeit noch Geld` — no `kein`!)."
      }),
      extremeItem({
          "num": 15,
          "id": "vx1-15",
          "term": "entweder ... oder",
          "posDe": "Doppelkonjunktion",
          "sentenceDe": "Am Freitag können wir entweder gemeinsam ins Kino gehen oder zu Hause kochen.",
          "sentenceEn": "On Friday we can either go to the cinema together or cook at home.",
          "options": [
            [
              "a",
              "neither ... nor",
              "Neither ... nor is „weder ... noch“.",
              "Verneinung heißt „weder ... noch“."
            ],
            [
              "b",
              "not only ... but also",
              "Not only ... but also is „nicht nur ... sondern auch“.",
              "Beide Punkte heißt „nicht nur ... sondern auch“."
            ],
            [
              "c",
              "either ... or (choice of two)",
              "Correct: „entweder A oder B“ presents two mutually exclusive alternatives.",
              "Richtig: „entweder ... oder“ zeigt eine Wahl zwischen zwei Möglichkeiten."
            ],
            [
              "d",
              "on the one hand ... on the other hand",
              "On the one/other hand is „einerseits ... andererseits“.",
              "Gegenüberstellung heißt „einerseits ... andererseits“."
            ]
          ],
          "correct": "c",
          "shortDe": "„entweder ... oder“ = either ... or.",
          "shortEn": "“entweder ... oder” = either ... or.",
          "tipDe": "Super praktisch für telc Sprechen Teil 3 (Vorschläge machen): „Entweder wir nehmen den Zug, oder wir fahren mit dem Auto!“",
          "tipEn": "Great Speaking phrase when negotiating options: `Entweder ..., oder ...`!"
      }),
      extremeItem({
          "num": 16,
          "id": "vx1-16",
          "term": "nicht nur ... sondern auch",
          "posDe": "Doppelkonjunktion",
          "sentenceDe": "Ein Ehrenamt hilft nicht nur anderen Menschen, sondern macht auch selbst sehr zufrieden.",
          "sentenceEn": "Volunteering not only helps other people, but also makes oneself very happy/satisfied.",
          "options": [
            [
              "a",
              "either ... or",
              "Either ... or is „entweder ... oder“.",
              "Alternative heißt „entweder ... oder“."
            ],
            [
              "b",
              "neither ... nor",
              "Neither ... nor is „weder ... noch“.",
              "Verneinung heißt „weder ... noch“."
            ],
            [
              "c",
              "admittedly ... but",
              "Admittedly ... but is „zwar ... aber“.",
              "Einschränkung heißt „zwar ... aber“."
            ],
            [
              "d",
              "not only ... but also",
              "Correct: „nicht nur ... sondern auch“ emphasizes adding an even stronger second point.",
              "Richtig: „nicht nur ... sondern auch“ steigert und ergänzt eine positive oder wichtige Aussage."
            ]
          ],
          "correct": "d",
          "shortDe": "„nicht nur ... sondern auch“ = not only ... but also.",
          "shortEn": "“nicht nur ... sondern auch” = not only ... but also.",
          "tipDe": "Schau genau auf „sondern“ vs. „aber“: Nach „nicht nur“ folgt IMMER „sondern auch“ (niemals „aber auch“ allein in Sprachbausteinen)!",
          "tipEn": "Exam gap alert: Whenever clause 1 has `nicht nur`, clause 2 ALWAYS needs `sondern auch`!"
      }),
      extremeItem({
          "num": 17,
          "id": "vx1-17",
          "term": "trotz (Präposition)",
          "posDe": "Präposition (+ Genitiv / Dativ)",
          "sentenceDe": "Trotz des schlechten Wetters sind hunderte Besucher zum Stadtfest gekommen.",
          "sentenceEn": "Despite / in spite of the bad weather, hundreds of visitors came to the city festival.",
          "options": [
            [
              "a",
              "despite / in spite of",
              "Correct: „trotz (+ Genitiv!)“ expresses doing something despite an obstacle (= although there was...).",
              "Richtig: „trotz + Genitiv“ („trotz des Regens / trotz der Kälte“) bedeutet „ungeachtet eines Hindernisses“!"
            ],
            [
              "b",
              "because of / due to",
              "Because of is „wegen“ (`trotz` = contrast, `wegen` = cause!).",
              "Grund heißt „wegen“ — „trotz“ zeigt einen Gegensatz (`trotzdem`!)."
            ],
            [
              "c",
              "instead of",
              "Instead of is „statt / anstatt“.",
              "Alternative heißt „statt“."
            ],
            [
              "d",
              "during / while",
              "During is „während“.",
              "Zeitgleich heißt „während“."
            ]
          ],
          "correct": "a",
          "shortDe": "„trotz (+ Genitiv)“ = despite / in spite of (vs. obwohl / trotzdem!).",
          "shortEn": "“trotz (+ Genitive)” = despite / in spite of.",
          "tipDe": "ALLE 3 GEGENSATZ-STRUKTUREN IN B1: `OBWOHL es regnet` (Nebensatz), `TROTZ des Regens` (Präposition + Nomen!), `Es regnet. TROTZDEM gehe ich` (Hauptsatz)!",
          "tipEn": "All 3 concession tools: `obwohl` (clause), `trotz` (+ Genitive noun!), `trotzdem` (main clause)!"
      }),
      extremeItem({
          "num": 18,
          "id": "vx1-18",
          "term": "wegen (Präposition)",
          "posDe": "Präposition (+ Genitiv / Dativ)",
          "sentenceDe": "Wegen einer technischen Störung auf der Strecke fährt der ICE heute 25 Minuten später.",
          "sentenceEn": "Because of / due to a technical disruption on the line, the ICE runs 25 minutes later today.",
          "options": [
            [
              "a",
              "despite / even though",
              "Despite is „trotz“.",
              "Gegensatz heißt „trotz“."
            ],
            [
              "b",
              "because of / due to",
              "Correct: „wegen (+ Genitiv!)“ names the cause before a noun phrase (`wegen der Verspätung`).",
              "Richtig: „wegen“ nennt die Ursache vor einem Nomen (`wegen des Staus` / `wegen Krankheit`)!"
            ],
            [
              "c",
              "instead of",
              "Instead of is „anstatt“.",
              "Stattdessen heißt „anstatt“."
            ],
            [
              "d",
              "against / versus",
              "Against is „gegen“.",
              "Gegen heißt „gegen“."
            ]
          ],
          "correct": "b",
          "shortDe": "„wegen (+ Genitiv)“ = because of / due to (vs. weil / deshalb!).",
          "shortEn": "“wegen (+ Genitive)” = because of / due to.",
          "tipDe": "ALLE 3 GRUND-STRUKTUREN: `WEIL ein Stau ist` (Nebensatz), `WEGEN des Staus` (Präp. + Nomen!), `Es ist Stau, DESHALB...` (Hauptsatz)!",
          "tipEn": "All 3 cause tools: `weil/da` (clause), `wegen` (+ noun phrase!), `deshalb/daher` (main clause)!"
      }),
      extremeItem({
          "num": 19,
          "id": "vx1-19",
          "term": "sodass (so dass)",
          "posDe": "Konjunktion",
          "sentenceDe": "Die Wohnung liegt direkt an der U-Bahn, sodass man in zehn Minuten im Zentrum ist.",
          "sentenceEn": "The apartment is right next to the subway, so that / with the result that you reach the center in ten minutes.",
          "options": [
            [
              "a",
              "provided that / if",
              "Condition is „sofern“.",
              "Bedingung heißt „sofern“."
            ],
            [
              "b",
              "although / despite",
              "Although is „obwohl“.",
              "Gegensatz heißt „obwohl“."
            ],
            [
              "c",
              "so that / with the result that (consequence)",
              "Correct: „sodass“ expresses the factual result/consequence of the first clause.",
              "Richtig: „sodass“ nennt das tatsächliche Ergebnis / die logische Folge!"
            ],
            [
              "d",
              "as soon as",
              "As soon as is „sobald“.",
              "Zeitpunkt heißt „sobald“."
            ]
          ],
          "correct": "c",
          "shortDe": "„sodass“ = so that / with the result that (Folge!).",
          "shortEn": "“sodass” = so that / therefore (result).",
          "tipDe": "Ergebnis-Unterschied in B1: „damit“ = geplante Absicht (`so that`, intent); „sodass“ = automatische Folge (`with the result that`)!",
          "tipEn": "Key B1 distinction: `damit` = intentional goal vs. `sodass` = factual consequence/result!"
      }),
      extremeItem({
          "num": 20,
          "id": "vx1-20",
          "term": "anstatt ... zu (statt ... zu)",
          "posDe": "Konjunktion",
          "sentenceDe": "Anstatt am Sonntag früh aufzustehen, sind wir bis mittags gemütlich im Bett geblieben.",
          "sentenceEn": "Instead of getting up early on Sunday, we stayed cozily in bed until noon.",
          "options": [
            [
              "a",
              "in order to",
              "In order to is „um ... zu“.",
              "Ziel heißt „um ... zu“."
            ],
            [
              "b",
              "without (doing)",
              "Without doing is „ohne ... zu“.",
              "Ohne etwas zu tun heißt „ohne ... zu“."
            ],
            [
              "c",
              "because of doing",
              "Cause uses „weil“ or „wegen“.",
              "Grund heißt „weil“."
            ],
            [
              "d",
              "instead of (doing something)",
              "Correct: „(an)statt ... zu + Infinitiv“ replaces an expected action with another.",
              "Richtig: „anstatt ... zu + Infinitiv“ drückt aus, dass man etwas anderes macht als erwartet!"
            ]
          ],
          "correct": "d",
          "shortDe": "„anstatt ... zu + Infinitiv“ = instead of (doing).",
          "shortEn": "“anstatt ... zu + infinitive” = instead of (doing).",
          "tipDe": "Die 3 wichtigen `zu`-Infinitiv-Konstruktionen in B1: `um ... zu` (in order to), `ohne ... zu` (without doing), `(an)statt ... zu` (instead of doing)!",
          "tipEn": "Master all 3 infinitive clauses: `um ... zu` (purpose), `ohne ... zu` (without -ing), `(an)statt ... zu` (instead of -ing)!"
      }),
    ],
  },
  {
    id: "vocab-extreme-02",
    orderNumber: 32,
    cefrLevel: 'B1',
    testType: 'extreme_important',
    titleDe: "Extrem B1 2 · Vertrag, Amt & Reklamation (Schlüsselwörter)",
    titleEn: "Extreme B1 2 · Hardest Contracts, Official Rules & Complaints",
    themeDe: "Pflicht, Anspruch, Ausnahme, Vorschrift, Ersatz, Mangel, Schaden, einhalten, vorlegen",
    themeEn: "Pflicht, Anspruch, Ausnahme, Vorschrift, Ersatz, Mangel, Schaden, vorlegen, einhalten",
    descriptionDe: "20 anspruchsvolle B1-Nomen und -Verben aus Prüfungsordnungen, Mietverträgen, Beschwerdebriefen und offiziellen Schildern.",
    descriptionEn: "20 high-stakes formal nouns and verbs from official telc B1 notices, contracts, rental rules, and complaint letters.",
    recommendedMinutes: 14,
    passThreshold: 12,
    questions: [
      extremeItem({
          "num": 1,
          "id": "vx2-01",
          "term": "die Pflicht (-en)",
          "posDe": "Nomen",
          "sentenceDe": "In diesem Unternehmen besteht für alle Mitarbeitenden eine strenge Pflicht zum Tragen von Schutzhelmen.",
          "sentenceEn": "In this company there is a strict obligation/duty for all employees to wear safety helmets.",
          "options": [
            [
              "a",
              "duty / legal obligation / requirement",
              "Correct: „die Pflicht“ (e.g. `Schulpflicht`, `Helmpflicht`, `verpflichtend`) = mandatory duty/obligation.",
              "Richtig: „die Pflicht“ = gesetzliche oder vertragliche Vorgabe, die man einhalten MUSS!"
            ],
            [
              "b",
              "voluntary option",
              "Voluntary is „freiwillig“ (opposite!).",
              "Ohne Zwang heißt „freiwillig“."
            ],
            [
              "c",
              "punishment / fine",
              "Fine is „die Strafe“.",
              "Strafe heißt „Strafe“."
            ],
            [
              "d",
              "permission / pass",
              "Permission is „die Erlaubnis“.",
              "Erlaubnis heißt „Erlaubnis“."
            ]
          ],
          "correct": "a",
          "shortDe": "„die Pflicht“ = duty / obligation (`-pflichtig` = mandatory).",
          "shortEn": "“die Pflicht” = duty / mandatory obligation.",
          "tipDe": "Baut wichtige Zusammensetzungen in telc Lesen Teil 1/3: `Pflichtfach` (compulsory subject), `Helmpflicht`, `gebührenpflichtig`!",
          "tipEn": "Essential `-pflicht` family: `Schulpflicht`, `Maskenpflicht`, `gebührenpflichtig` (fee required)!"
      }),
      extremeItem({
          "num": 2,
          "id": "vx2-02",
          "term": "der Anspruch (Ansprüche)",
          "posDe": "Nomen",
          "sentenceDe": "Bei einer Verspätung über zwei Stunden haben Bahnreisende Anspruch auf eine finanzielle Entschädigung.",
          "sentenceEn": "In case of a delay over two hours, train passengers are entitled to / have a claim to financial compensation.",
          "options": [
            [
              "a",
              "apology / regret",
              "Apology is „die Entschuldigung“.",
              "Entschuldigung heißt „Entschuldigung“."
            ],
            [
              "b",
              "entitlement / legal right / claim",
              "Correct: „Anspruch haben auf (+ Akk.)“ means having a legal or fair right to something (`hohe Ansprüche` = high expectations).",
              "Richtig: „Anspruch auf etwas haben“ = ein klares Recht oder Forderungsrecht auf eine Leistung haben!"
            ],
            [
              "c",
              "announcement / speech",
              "Speech is „die Ansprache“ (`Ansprache` vs. `Anspruch`!).",
              "Nicht verwechseln: „Ansprache“ = speech, „Anspruch“ = right/claim!"
            ],
            [
              "d",
              "objection / complaint",
              "Complaint is „der Widerspruch“.",
              "Widerspruch heißt „Widerspruch“."
            ]
          ],
          "correct": "b",
          "shortDe": "„der Anspruch (auf + Akk.)“ = entitlement / right / demand.",
          "shortEn": "“der Anspruch (auf)” = right / entitlement / standard.",
          "tipDe": "Sehr typisch in Verbraucherrecht-Artikeln (Lesen Teil 2): „Anspruch haben auf“ (= be entitled to) & „anspruchsvoll“ (= demanding/challenging)!",
          "tipEn": "Consumer rights phrase: `Anspruch auf Ersatz / Urlaub haben` = be entitled to replacement / leave!"
      }),
      extremeItem({
          "num": 3,
          "id": "vx2-03",
          "term": "die Ausnahme (-n)",
          "posDe": "Nomen",
          "sentenceDe": "Das Mitbringen von Hunden ist verboten; eine Ausnahme gilt nur für ausgebildete Blindenhunde.",
          "sentenceEn": "Bringing dogs is prohibited; an exception applies only to trained guide dogs.",
          "options": [
            [
              "a",
              "admission / photo",
              "Admission/recording is „die Aufnahme“ (`Auf-nahme` vs. `Aus-nahme`!).",
              "RIESEN-VERWECHSLUNG! „Aufnahme“ = admission/photo, „Ausnahme“ = exception!"
            ],
            [
              "b",
              "exit / way out",
              "Exit is „der Ausgang“.",
              "Ausgang heißt „Ausgang“."
            ],
            [
              "c",
              "exception (`ohne Ausnahme`)",
              "Correct: „die Ausnahme“ = something excluded from the general rule (`ausnahmsweise` = as an exception).",
              "Richtig: „die Ausnahme“ = Abweichung von einer festen Regel (`keine Ausnahmen` = no exceptions!)."
            ],
            [
              "d",
              "choice / selection",
              "Selection is „die Auswahl“.",
              "Auswahl heißt „Auswahl“."
            ]
          ],
          "correct": "c",
          "shortDe": "„die Ausnahme“ = exception (`ausnahmsweise` · vs. Aufnahme!).",
          "shortEn": "“die Ausnahme” = exception (vs. `Aufnahme`!).",
          "tipDe": "Unterscheide das ähnliche Paar im Lesen: `Aus-nahme` (= taking OUT = exception) vs. `Auf-nahme` (= taking IN = admission/recording)!",
          "tipEn": "Literal prefix trick: `Aus-nahme` (taken OUT = exception) vs. `Auf-nahme` (taken IN = photo/recording/admission)!"
      }),
      extremeItem({
          "num": 4,
          "id": "vx2-04",
          "term": "die Vorschrift (-en)",
          "posDe": "Nomen",
          "sentenceDe": "In diesem Labor müssen alle Personen streng nach den Sicherheitsvorschriften arbeiten.",
          "sentenceEn": "In this laboratory all people must work strictly according to the safety regulations.",
          "options": [
            [
              "a",
              "signature / autograph",
              "Signature is „die Unterschrift“ (`Unter-schrift` vs. `Vor-schrift`!).",
              "Unterschrift = signature; Vorschrift = regulation!"
            ],
            [
              "b",
              "magazine / journal",
              "Magazine is „die Zeitschrift“ (`Zeit-schrift`!).",
              "Zeitschrift = magazine; Vorschrift = rule!"
            ],
            [
              "c",
              "headline / title",
              "Headline is „die Überschrift“ (`Über-schrift`!).",
              "Überschrift = heading; Vorschrift = regulation!"
            ],
            [
              "d",
              "regulation / official rule",
              "Correct: „die Vorschrift“ (from `vorschreiben` = prescribe/dictate) = official rule/regulation.",
              "Richtig: „die Vorschrift“ = verbindliche Regel (`Verkehrsvorschriften`, `Sicherheitsvorschriften`)!"
            ]
          ],
          "correct": "d",
          "shortDe": "„die Vorschrift“ = rule / regulation (`-schrift` Familie!).",
          "shortEn": "“die Vorschrift” = regulation / official rule.",
          "tipDe": "Die 4 wichtigsten „-schrift“-Wörter: `Unterschrift` (signature), `Überschrift` (heading), `Zeitschrift` (magazine), `Vorschrift` (regulation)!",
          "tipEn": "Master the `-schrift` family: `Vorschrift` (regulation), `Unterschrift` (signature), `Überschrift` (heading), `Zeitschrift` (magazine)!"
      }),
      extremeItem({
          "num": 5,
          "id": "vx2-05",
          "term": "der Zweck (-e)",
          "posDe": "Nomen",
          "sentenceDe": "Ihre persönlichen Daten werden ausschließlich für den Zweck der Kursanmeldung gespeichert.",
          "sentenceEn": "Your personal data is stored exclusively for the purpose of course registration.",
          "options": [
            [
              "a",
              "purpose / aim (`zu diesem Zweck`)",
              "Correct: „der Zweck“ = specific purpose or function (`zwecklos` = pointless).",
              "Richtig: „der Zweck“ = Absicht oder Verwendungsziel (`Welchen Zweck hat das?`)."
            ],
            [
              "b",
              "twin / pair",
              "Twin is „der Zwilling“.",
              "Zwilling heißt „Zwilling“."
            ],
            [
              "c",
              "doubt / skepticism",
              "Doubt is „der Zweifel“ (`Zweifel` vs. `Zweck`!).",
              "Zweifel = doubt; Zweck = purpose!"
            ],
            [
              "d",
              "compulsion / force",
              "Force/compulsion is „der Zwang“.",
              "Zwang heißt „Zwang“."
            ]
          ],
          "correct": "a",
          "shortDe": "„der Zweck“ = purpose / point (`sinn- & zwecklos`).",
          "shortEn": "“der Zweck” = purpose / aim.",
          "tipDe": "Sehr häufig in Datenschutzhinweisen & Lesen: „für diesen Zweck“ (= for this purpose) und „Das hat keinen Zweck!“ (= There’s no point!)!",
          "tipEn": "Common privacy/exam phrase: `zu diesem Zweck` (for this purpose) and `Das hat keinen Zweck` (No point doing it!)."
      }),
      extremeItem({
          "num": 6,
          "id": "vx2-06",
          "term": "der Ersatz",
          "posDe": "Nomen",
          "sentenceDe": "Weil die S-Bahn heute ausfällt, fahren am Ausgang Ost kostenlose Busse als Ersatz.",
          "sentenceEn": "Because the suburban train is canceled today, free buses are running as a replacement at the East exit.",
          "options": [
            [
              "a",
              "sentence / phrase",
              "Look closely: „der Satz“ = sentence; „der ER-satz“ = replacement/substitute!",
              "Nicht wegen „-satz“ verwechseln: „Satz“ = sentence, „Er-satz“ = replacement (`Schienenersatzverkehr`)!"
            ],
            [
              "b",
              "replacement / substitute",
              "Correct: „der Ersatz“ (`Ersatzteil`, `Schienenersatzverkehr` = rail replacement bus) = substitute/replacement.",
              "Richtig: „der Ersatz“ = etwas Neues als Ausgleich für etwas Defektes oder Ausgefallenes (`ersetzen`)!"
            ],
            [
              "c",
              "addition / bonus",
              "Addition is „der Zusatz“ (`Zu-satz` vs. `Er-satz`!).",
              "Zusatz = addition; Ersatz = replacement!"
            ],
            [
              "d",
              "deposit / fee",
              "Deposit is „die Kaution“.",
              "Pfand/Kaution heißt „Kaution“."
            ]
          ],
          "correct": "b",
          "shortDe": "„der Ersatz“ = replacement / substitute (`ersetzen`, `Ersatzteil`).",
          "shortEn": "“der Ersatz” = replacement / substitute.",
          "tipDe": "Jeder Bahnfahrer in Deutschland kennt „Schienenersatzverkehr“ (= bus replacement service for trains) & `Ersatzteil` (= spare part)!",
          "tipEn": "Essential transit & warranty word: `als Ersatz` (as replacement), `Ersatzteil` (spare part), `ersetzen` (to replace)!"
      }),
      extremeItem({
          "num": 7,
          "id": "vx2-07",
          "term": "der Mangel (Mängel)",
          "posDe": "Nomen",
          "sentenceDe": "Der Mieter hat mehrere Mängel an der Heizung und am Fenster sofort schriftlich gemeldet.",
          "sentenceEn": "The tenant immediately reported several defects/faults with the heating and window in writing.",
          "options": [
            [
              "a",
              "crowd / huge amount",
              "LOOK CLOSELY AT GENDER & LETTER: „die Menge“ (with `e`) = quantity/crowd; „der Mangel“ (with `a`) = defect/lack!",
              "RIESEN-FALLE! „die MEnge“ = large amount, „der MAngel“ = defect / shortage!"
            ],
            [
              "b",
              "coat / jacket",
              "Coat is „der Mantel“ (`Mantel` vs. `Mangel`!).",
              "Kleidungsstück heißt „Mantel“ (mit t)!"
            ],
            [
              "c",
              "defect / flaw / shortage (`Mängel melden`)",
              "Correct: „der Mangel“ (Plural: `die Mängel`) = fault/defect in a flat/product OR lack/shortage (`Zeitmangel`).",
              "Richtig: „der Mangel“ = Fehler/Defekt an Ware/Wohnung ODER das Fehlen von etwas (`Personalmangel`)."
            ],
            [
              "d",
              "almond / nut",
              "Almond is „die Mandel“ (`Mandel` vs. `Mangel`!).",
              "Nuss heißt „Mandel“."
            ]
          ],
          "correct": "c",
          "shortDe": "„der Mangel (Mängel)“ = defect / flaw / shortage (`Personalmangel`).",
          "shortEn": "“der Mangel” = defect / flaw / shortage (vs. Menge = amount!).",
          "tipDe": "Wichtige Reklamations- & Nachrichtenkombinationen: `Mängel beheben` (fix defects), `Zeitmangel` (lack of time), `Personalmangel` (staff shortage)!",
          "tipEn": "Watch `Mangel` (defect/shortage -> `Mängel`) vs. `Menge` (quantity) vs. `Mantel` (coat)!"
      }),
      extremeItem({
          "num": 8,
          "id": "vx2-08",
          "term": "der Schaden (Schäden)",
          "posDe": "Nomen",
          "sentenceDe": "Nach dem starken Sturm muss die Versicherung den Schaden am Dach komplett bezahlen.",
          "sentenceEn": "After the heavy storm, the insurance has to pay completely for the damage to the roof.",
          "options": [
            [
              "a",
              "pity / shame (`Schade!`)",
              "Wait: „Schade!“ (adjective) = Too bad / What a pity!; „DER Schaden“ (noun) = physical or financial damage!",
              "Unterschied: „Schade!“ = What a pity, aber „der Schaden (Plural: Schäden)“ = damage (z. B. Wasserschaden)!"
            ],
            [
              "b",
              "shade / shadow",
              "Shadow is „der Schatten“.",
              "Schatten heißt „Schatten“."
            ],
            [
              "c",
              "guilt / debt",
              "Guilt/debt is „die Schuld“.",
              "Schuld heißt „Schuld“."
            ],
            [
              "d",
              "damage / harm / loss",
              "Correct: „der Schaden“ (`Schäden`, `Wasserschaden`, `Schadensersatz`) = damage/harm.",
              "Richtig: „der Schaden“ = Beschädigung oder Verlust (`einen Schaden melden`)!"
            ]
          ],
          "correct": "d",
          "shortDe": "„der Schaden (Schäden)“ = damage / harm (`Wasserschaden`, `schädlich`).",
          "shortEn": "“der Schaden” = damage / harm.",
          "tipDe": "Achte auf die Endung und den Umlaut: Plural ist `die Schäden` (z. B. `Schäden am Auto`). Verb: `schaden (+ Dativ)` (`Rauchen schadet der Gesundheit`)!",
          "tipEn": "Noun `der Schaden` (plural `die Schäden` = damage), Verb `schaden (+ Dative)` = to harm!"
      }),
      extremeItem({
          "num": 9,
          "id": "vx2-09",
          "term": "die Haftung",
          "posDe": "Nomen",
          "sentenceDe": "Für verlorene Jacken an der unbewachten Garderobe übernimmt das Restaurant keine Haftung.",
          "sentenceEn": "For lost jackets at the unguarded coat rack, the restaurant assumes no liability/responsibility.",
          "options": [
            [
              "a",
              "legal liability / responsibility",
              "Correct: „die Haftung“ (Verb: `haften für`) = legal/financial liability (`Keine Haftung!` on public signs).",
              "Richtig: „die Haftung“ = rechtliche Verantwortung / Schadensersatzpflicht (`Haftung übernehmen`)!"
            ],
            [
              "b",
              "imprisonment / arrest",
              "Arrest/custody is „die Haft“; in business/coatroom notices `Haftung` = legal liability!",
              "Auf Hinweisschildern heißt „Haftung“ immer: Verantwortung für Schäden/Verlust (`haftpflicht`)!"
            ],
            [
              "c",
              "half / portion",
              "Half is „die Hälfte“ (`Hälfte` vs. `Haftung`!).",
              "Hälfte = half; Haftung = liability!"
            ],
            [
              "d",
              "hope / wish",
              "Hope is „die Hoffnung“ (`Hoffnung` vs. `Haftung`!).",
              "Hoffnung = hope; Haftung = liability!"
            ]
          ],
          "correct": "a",
          "shortDe": "„die Haftung“ = liability (`Keine Haftung!` / `Haftpflicht`).",
          "shortEn": "“die Haftung” = legal liability / responsibility.",
          "tipDe": "Steht auf fast jedem Parkhaus- & Garderobenschild im telc Lesen Teil 3: „Für Schäden keine Haftung!“ (= Not liable for damages!).",
          "tipEn": "Classic sign in Germany (`Lesen Teil 3`): `Keine Haftung für Garderobe` = No liability assumed! Also `Haftpflichtversicherung` (liability insurance)!"
      }),
      extremeItem({
          "num": 10,
          "id": "vx2-10",
          "term": "die Rückerstattung (-en)",
          "posDe": "Nomen",
          "sentenceDe": "Nach dem Rückversand der falschen Größe warte ich noch auf die Rückerstattung meines Geldes.",
          "sentenceEn": "After sending back the wrong size, I am still waiting for the refund/reimbursement of my money.",
          "options": [
            [
              "a",
              "return shipment",
              "Return shipping of goods is „die Rücksendung“.",
              "Ware zurückschicken heißt „Rücksendung“!"
            ],
            [
              "b",
              "refund / reimbursement (of money)",
              "Correct: „die Rückerstattung“ (from `zurückerstatten`) = getting paid money back (`Erstattung`).",
              "Richtig: „die Rückerstattung“ = Geldrückzahlung durch Händler, Bahn oder Versicherung!"
            ],
            [
              "c",
              "callback / return phone call",
              "Callback is „der Rückruf“.",
              "Zurückrufen heißt „Rückruf“."
            ],
            [
              "d",
              "resignation / withdrawal",
              "Stepping down/withdrawal is „der Rücktritt“.",
              "Absage eines Vertrags heißt „Rücktritt“."
            ]
          ],
          "correct": "b",
          "shortDe": "„die Rückerstattung“ = refund / reimbursement (Geld zurück!).",
          "shortEn": "“die Rückerstattung” = refund / reimbursement.",
          "tipDe": "Unterscheide beim Online-Einkauf: `Rücksendung` (sending the item back) -> `Rückerstattung` (getting the money refunded)!",
          "tipEn": "Clean complaint pair: `Rücksendung` (returning goods) vs. `Rückerstattung` (refunding the money)!"
      }),
      extremeItem({
          "num": 11,
          "id": "vx2-11",
          "term": "die Kündigungsfrist (-en)",
          "posDe": "Nomen",
          "sentenceDe": "Bei dieser Wohnung beträgt die gesetzliche Kündigungsfrist für Mieter genau drei Monate.",
          "sentenceEn": "For this apartment, the statutory notice period (for cancellation) for tenants is exactly three months.",
          "options": [
            [
              "a",
              "rental deposit",
              "Deposit is „die Kaution“.",
              "Sicherheitssumme heißt „Kaution“."
            ],
            [
              "b",
              "registration deadline",
              "Registration deadline is „Anmeldefrist“.",
              "Anmeldezeit heißt „Anmeldefrist“."
            ],
            [
              "c",
              "cancellation notice period",
              "Correct: „Kündigungsfrist“ = how far in advance you must cancel a flat, job, or gym contract.",
              "Richtig: „Kündigungsfrist“ = Zeitraum vor Vertragsende, bis wann gekündigt werden muss (`3 Monate`)."
            ],
            [
              "d",
              "probation period",
              "Probation period is „die Probezeit“.",
              "Testzeit im Job heißt „Probezeit“."
            ]
          ],
          "correct": "c",
          "shortDe": "„die Kündigungsfrist“ = cancellation notice period.",
          "shortEn": "“die Kündigungsfrist” = notice period for canceling.",
          "tipDe": "Zwei Wörter kombiniert: `Kündigung` (cancellation) + `Frist` (deadline/period) -> cancellation notice period!",
          "tipEn": "Compound breakdown: `Kündigung` (termination/cancellation) + `Frist` (period/deadline)!"
      }),
      extremeItem({
          "num": 12,
          "id": "vx2-12",
          "term": "sich wenden an (+ Akk.)",
          "posDe": "Verb",
          "sentenceDe": "Bei technischen Problemen wenden Sie sich bitte direkt an unseren Hausmeister im Erdgeschoss.",
          "sentenceEn": "In case of technical problems, please contact / turn to our caretaker directly on the ground floor.",
          "options": [
            [
              "a",
              "to turn a car around",
              "Turning a car around is „umkehren / wenden“ (without `sich ... an`)!",
              "Auto drehen = `wenden` (ohne sich/an); `sich an jemanden wenden` = contact/ask someone!"
            ],
            [
              "b",
              "to avoid someone",
              "Avoid is „meiden“.",
              "Ausweichen heißt „meiden“."
            ],
            [
              "c",
              "to complain loudly",
              "Complain is „sich beschweren“.",
              "Schimpfen heißt „sich beschweren“."
            ],
            [
              "d",
              "to turn to / contact someone (for help/info)",
              "Correct: „sich wenden an + Akk.“ (wandte/wendete sich an · hat sich gewandt/gewendet) = contact / reach out to someone.",
              "Richtig: „sich an jemanden wenden“ = jemanden gezielt um Rat, Hilfe oder Info bitten!"
            ]
          ],
          "correct": "d",
          "shortDe": "„sich wenden an (+ Akk.)“ = contact / turn to someone.",
          "shortEn": "“sich wenden an (+ Acc.)” = to contact / approach someone.",
          "tipDe": "Steht auf fast jedem Amtsschild & in B1-Briefen: „Bitte wenden Sie sich AN Herrn/Frau ... / AN die Information!“",
          "tipEn": "Every official notice in Germany uses: `Bitte wenden Sie sich an ...` = Please contact / apply to ...!"
      }),
      extremeItem({
          "num": 13,
          "id": "vx2-13",
          "term": "beachten",
          "posDe": "Verb",
          "sentenceDe": "Bitte beachten Sie beim Besuch der Ausstellung, dass das Fotografieren verboten ist.",
          "sentenceEn": "Please pay attention to / note when visiting the exhibition that taking photos is prohibited.",
          "options": [
            [
              "a",
              "to pay attention to / observe (a rule/notice)",
              "Correct: „beachten“ = follow/keep in mind a rule, sign, or deadline (`Bitte beachten Sie!`).",
              "Richtig: „beachten“ = einen Hinweis lesen und sich danach richten (`Beachten Sie bitte...`)!"
            ],
            [
              "b",
              "to expect / wait for",
              "Expect is „erwarten“.",
              "Erwarten heißt „erwarten“."
            ],
            [
              "c",
              "to confirm / prove",
              "Confirm is „bestätigen“.",
              "Bestätigen heißt „bestätigen“."
            ],
            [
              "d",
              "to ignore / overlook",
              "Ignore is „ignorieren / übersehen“ (opposite!).",
              "Nicht sehen heißt „übersehen“."
            ]
          ],
          "correct": "a",
          "shortDe": "„beachten“ = to note / observe / obey (Hinweis/Regel).",
          "shortEn": "“beachten” = to note / follow / pay attention to.",
          "tipDe": "Wichtige Abgrenzung: `beachten` (follow a rule/notice, direct Akk.) vs. `achten AUF + Akk.` (watch out for)!",
          "tipEn": "Grammar edge: `beachten` takes NO preposition (`Beachten Sie den Hinweis!`), while `achten` takes `auf`!"
      }),
      extremeItem({
          "num": 14,
          "id": "vx2-14",
          "term": "einhalten",
          "posDe": "Verb",
          "sentenceDe": "Die Handwerker konnten den vereinbarten Liefertermin leider nicht genau einhalten.",
          "sentenceEn": "Unfortunately the tradespeople could not keep/meet the agreed delivery date exactly.",
          "options": [
            [
              "a",
              "to stop a bus",
              "Stop a bus is „anhalten“ (`an-halten` vs. `ein-halten`!).",
              "Bus stoppen = „anhalten“, Regeln/Termine erfüllen = „einhalten“!"
            ],
            [
              "b",
              "to keep / stick to / meet (a promise, deadline, rule)",
              "Correct: „einhalten“ (hält ein · hielt ein · hat eingehalten) = comply with rules or keep deadlines/promises.",
              "Richtig: „einhalten“ = eine Abmachung, Frist, Regel oder Diät genau befolgen!"
            ],
            [
              "c",
              "to include / contain",
              "Contain is „enthalten“ (`ent-halten` vs. `ein-halten`!).",
              "Inklusiv sein heißt „enthalten“ (`ent-` vs. `ein-`)!"
            ],
            [
              "d",
              "to maintain / keep",
              "Keep for yourself is „behalten“ (`be-halten`!).",
              "Behalten = keep; einhalten = stick to (a rule/date)!"
            ]
          ],
          "correct": "b",
          "shortDe": "„einhalten“ = adhere to / keep (Frist, Regel, Versprechen).",
          "shortEn": "“einhalten” = to comply with / meet (a deadline or rule).",
          "tipDe": "HALTEN-MEISTERGRUPPE: `anhalten` (stop), `behalten` (keep), `enthalten` (contain), `einhalten` (keep a deadline/rule), `unterhalten` (chat/entertain)!",
          "tipEn": "Master `-halten` prefixes: `anhalten` (stop), `behalten` (keep), `enthalten` (contain), `einhalten` (stick to rule/deadline)!"
      }),
      extremeItem({
          "num": 15,
          "id": "vx2-15",
          "term": "vorlegen",
          "posDe": "Verb",
          "sentenceDe": "Bei der Anmeldung müssen Sie Ihren gültigen Personalausweis im Original vorlegen.",
          "sentenceEn": "Upon registration you must present / submit your valid ID card in the original.",
          "options": [
            [
              "a",
              "to read aloud",
              "Read aloud is „vorlesen“ (`vor-lesen` vs. `vor-legen`!).",
              "Laut vorlesen = „vorlesen“; Ausweis zeigen = „vorlegen“!"
            ],
            [
              "b",
              "to postpone / move",
              "Postpone is „verlegen / verschieben“.",
              "Verschieben heißt „verschieben“."
            ],
            [
              "c",
              "to present / submit (a document/ID for inspection)",
              "Correct: „vorlegen“ = officially show or submit documents (`einen Nachweis / Pass vorlegen`).",
              "Richtig: „vorlegen“ = ein amtliches Dokument zur Prüfung auf den Tisch legen / einreichen!"
            ],
            [
              "d",
              "to put away",
              "Put away is „weglegen“.",
              "Wegräumen heißt „weglegen“."
            ]
          ],
          "correct": "c",
          "shortDe": "„vorlegen“ = to present / submit (Ausweis, Attest, Zeugnis).",
          "shortEn": "“vorlegen” = to present / show (official documents).",
          "tipDe": "Steht fast immer in offiziellen Schreiben (`Lesen Teil 3`!): „Bitte legen Sie ein ärztliches Attest / Ihren Ausweis vor!“",
          "tipEn": "Think literally: `vor` (in front of clerk) + `legen` (lay down) -> present/submit documents!"
      }),
      extremeItem({
          "num": 16,
          "id": "vx2-16",
          "term": "ausstellen",
          "posDe": "Verb",
          "sentenceDe": "Das Einwohnermeldeamt kann Ihnen die neue Meldebestätigung sofort ausstellen.",
          "sentenceEn": "The residents’ registration office can issue the new registration certificate to you right away.",
          "options": [
            [
              "a",
              "to turn off a light",
              "Turn off is „ausmachen / abstellen“.",
              "Ausschalten heißt „ausmachen“."
            ],
            [
              "b",
              "to introduce someone",
              "Introduce is „vorstellen“ (`vor-stellen` vs. `aus-stellen`!).",
              "Vorstellen = introduce; ausstellen = issue a document / exhibit!"
            ],
            [
              "c",
              "to deliver / ship",
              "Deliver is „zustellen“.",
              "Ausliefern heißt „zustellen“."
            ],
            [
              "d",
              "to issue (an official document) / exhibit (art)",
              "Correct: „ausstellen“ = officially issue a certificate/visa/invoice OR display art (`die Ausstellung`).",
              "Richtig: „ausstellen“ = amtliche Bescheinigungen/Rechnungen erstellen ODER Kunst zeigen (`Ausstellung`)."
            ]
          ],
          "correct": "d",
          "shortDe": "„ausstellen“ = to issue (document) / exhibit (`die Ausstellung`).",
          "shortEn": "“ausstellen” = to issue (a certificate/ID) / exhibit.",
          "tipDe": "Zwei häufige B1-Nutzungen: „einen Pass / ein Attest ausstellen“ (issue) UND „Bilder ausstellen“ (exhibit -> `die Ausstellung`)!",
          "tipEn": "Covers both `Amt` (`einen Pass ausstellen` = issue) & `Kultur` (`eine Ausstellung` = exhibition)!"
      }),
      extremeItem({
          "num": 17,
          "id": "vx2-17",
          "term": "nachholen",
          "posDe": "Verb",
          "sentenceDe": "Wer den Test wegen Krankheit verpasst hat, darf ihn nächste Woche am Freitag nachholen.",
          "sentenceEn": "Anyone who missed the test due to illness is allowed to make it up / catch up on it next Friday.",
          "options": [
            [
              "a",
              "to make up / catch up on (something missed)",
              "Correct: „nachholen“ = complete missed classes, exams, or sleep later on.",
              "Richtig: „nachholen“ = etwas Versäumtes (Unterricht, Prüfung, Schlaf) später noch erledigen!"
            ],
            [
              "b",
              "to pick up a guest",
              "Pick up is „abholen“ (`ab-holen` vs. `nach-holen`!).",
              "Abholen = pick up; nachholen = make up missed work/exam!"
            ],
            [
              "c",
              "to repeat / say again",
              "Repeat is „wiederholen“ (`wieder-holen` vs. `nach-holen`!).",
              "Wiederholen = repeat; nachholen = make up sth missed!"
            ],
            [
              "d",
              "to relax / rest",
              "Rest is „sich erholen“.",
              "Ausruhen heißt „sich erholen“."
            ]
          ],
          "correct": "a",
          "shortDe": "„nachholen“ = to make up / catch up on (missed test/lesson).",
          "shortEn": "“nachholen” = to catch up / make up (something missed).",
          "tipDe": "Alle 4 `-holen`-Verben auf einen Blick: `abholen` (pick up), `wiederholen` (repeat), `sich erholen` (recover/rest), `nachholen` (make up missed)!",
          "tipEn": "Complete the `-holen` quartet: `abholen` (pick up), `wiederholen` (repeat), `erholen` (rest), `nachholen` (make up)!"
      }),
      extremeItem({
          "num": 18,
          "id": "vx2-18",
          "term": "abschließen",
          "posDe": "Verb",
          "sentenceDe": "Bevor Sie für längere Zeit ins Ausland reisen, sollten Sie eine Auslandskrankenversicherung abschließen.",
          "sentenceEn": "Before traveling abroad for a longer period, you should take out / conclude international health insurance.",
          "options": [
            [
              "a",
              "to lock a door",
              "Remember! Literally „die Tür abschließen“ = lock the door; in contracts/studies, it means conclude/complete!",
              "„die Tür abschließen“ = zuschließen, aber bei Verträgen/Versicherung/Ausbildung = verbindlich starten oder fertig machen!"
            ],
            [
              "b",
              "to take out (insurance/contract) / finish (school/training) / lock",
              "Correct: „abschließen“ (schloss ab · abgeschlossen) = sign/take out a contract (`Vertrag abschließen`), complete a degree (`Abschluss`), OR lock a door.",
              "Richtig: „einen Vertrag / eine Versicherung abschließen“ = unterschreiben; `eine Ausbildung abschließen` = beenden!"
            ],
            [
              "c",
              "to cancel / terminate",
              "Terminate is „kündigen“ (exact opposite for contracts!).",
              "Beenden/stornieren heißt „kündigen“."
            ],
            [
              "d",
              "to unlock / open",
              "Unlock is „aufschließen“.",
              "Aufmachen heißt „aufschließen“."
            ]
          ],
          "correct": "b",
          "shortDe": "„abschließen“ = sign/take out (contract) / complete (`der Abschluss`) / lock.",
          "shortEn": "“abschließen” = conclude (contract) / finish (`Abschluss`) / lock.",
          "tipDe": "Wichtige Nomen-Verb-Verbindungen in telc Lesen: `einen Vertrag abschließen` (sign/enter into), `eine Versicherung abschließen` (take out insurance), `der Schulabschluss`!",
          "tipEn": "Essential B1 collocations: `Vertrag/Versicherung abschließen` (take out/sign) & `Abschluss` (graduation/conclusion)!"
      }),
      extremeItem({
          "num": 19,
          "id": "vx2-19",
          "term": "reklamieren",
          "posDe": "Verb",
          "sentenceDe": "Da der neue Drucker schon nach zwei Tagen defekt war, haben wir ihn sofort im Geschäft reklamiert.",
          "sentenceEn": "Since the new printer was already defective after two days, we immediately complained / filed a claim at the shop.",
          "options": [
            [
              "a",
              "to advertise / promote",
              "Advertise is „werben / Reklame machen“ (false friend!).",
              "Falscher Freund! „Reklame“ = Werbung, aber Verb „reklamieren“ = Ware wegen Fehler beanstanden!"
            ],
            [
              "b",
              "to repair / fix",
              "Repair is „reparieren“.",
              "Reparieren heißt „reparieren“."
            ],
            [
              "c",
              "to complain formally / make a warranty claim (about faulty goods)",
              "Correct: „reklamieren“ (`die Reklamation`) = formally complain about defective goods/service and request repair/refund.",
              "Richtig: „reklamieren“ = eine fehlerhafte Ware oder Leistung beim Verkäufer beanstanden (`Reklamation`)!"
            ],
            [
              "d",
              "to recommend / praise",
              "Recommend is „empfehlen“.",
              "Empfehlen heißt „empfehlen“."
            ]
          ],
          "correct": "c",
          "shortDe": "„reklamieren“ = make a formal complaint/claim (`die Reklamation`).",
          "shortEn": "“reklamieren” = to file a complaint / claim on faulty goods.",
          "tipDe": "Schlüsselwort in telc B1 Schreiben (Beschwerdebrief): `die Reklamation` (= formal product/service complaint)!",
          "tipEn": "Essential `-ieren` verb (no `ge-`: `hat reklamiert`): formal product/service complaint (`Reklamation`)!"
      }),
      extremeItem({
          "num": 20,
          "id": "vx2-20",
          "term": "genehmigen",
          "posDe": "Verb",
          "sentenceDe": "Mein Abteilungsleiter hat meinen Urlaubsantrag für Ende August zum Glück sofort genehmigt.",
          "sentenceEn": "Fortunately my department head approved my vacation request for the end of August right away.",
          "options": [
            [
              "a",
              "to reject / deny",
              "Reject is „ablehnen“ (exact opposite!).",
              "Ablehnen ist das Gegenteil (`ablehnen`)."
            ],
            [
              "b",
              "to apply for",
              "Apply for is „beantragen“ (you `beantragen`, the boss/office `genehmigt`!).",
              "Du „beantragst“ etwas -> das Amt/der Chef „genehmigt“ es!"
            ],
            [
              "c",
              "to cancel / postpone",
              "Postpone is „verschieben“.",
              "Verlegen heißt „verschieben“."
            ],
            [
              "d",
              "to approve / authorize / grant",
              "Correct: „genehmigen“ (`die Genehmigung`) = officially approve a request, leave, or building permit.",
              "Richtig: „genehmigen“ = einen Antrag offiziell erlauben / bewilligen (`die Genehmigung`)!"
            ]
          ],
          "correct": "d",
          "shortDe": "„genehmigen“ = to approve / grant (`die Genehmigung`).",
          "shortEn": "“genehmigen” = to approve / authorize.",
          "tipDe": "Prozess-Paar im Büro & beim Amt: 1. `einen Antrag stellen / beantragen` (apply) -> 2. `der Antrag wird genehmigt` (is approved) oder `abgelehnt` (rejected)!",
          "tipEn": "Office workflow: Step 1 `beantragen` (apply for) -> Step 2 `genehmigen` (approve) OR `ablehnen` (reject)!"
      }),
    ],
  },
  {
    id: "vocab-extreme-03",
    orderNumber: 33,
    cefrLevel: 'B1',
    testType: 'extreme_important',
    titleDe: "Extrem B1 3 · Die 20 gefährlichsten Verwechslungen",
    titleEn: "Extreme B1 3 · Deadliest B1 Traps & Look-Alikes",
    themeDe: "eigentlich vs aktuell, erleben vs ergeben, enthalten vs erhalten, Bedingung vs Bedienung",
    themeEn: "Deadliest confusables: eigentlich/aktuell, erleben/ergeben, enthalten/erhalten, Bedingung/Bedienung",
    descriptionDe: "Trainiert gezielt die 20 Paare, bei denen Deutsch-Lernende durch ähnliche Schreibweise oder falsche Freunde im telc-Test am häufigsten reinfallen.",
    descriptionEn: "Specifically drills the 20 deadliest look-alikes and false friends where B1 learners lose easy marks in reading and listening.",
    recommendedMinutes: 14,
    passThreshold: 12,
    questions: [
      extremeItem({
          "num": 1,
          "id": "vx3-01",
          "term": "regieren vs. reagieren",
          "posDe": "Verb",
          "sentenceDe": "Wie viele Parteien regieren momentan in diesem Bundesland zusammen?",
          "sentenceEn": "How many parties are currently governing/ruling together in this federal state?",
          "options": [
            [
              "a",
              "to govern / rule (a country/state)",
              "Correct: „regieren“ (only 1 `a`-less syllable: `re-gieren`, `die Regierung`) = govern/rule; whereas `re-a-gieren` = react!",
              "Richtig: „regieren“ (ohne a -> `die Regierung`) = ein Land führen; „reAgieren“ = antworten/reagieren!"
            ],
            [
              "b",
              "to react / respond",
              "Watch the spelling! To react is „reAgieren“ (`re-a-gieren` with an `a`) — `regieren` means govern!",
              "KLASSISCHE FALLE! `re-A-gieren` = react; `regieren` (ohne a!) = govern!"
            ],
            [
              "c",
              "to register / sign up",
              "Register is „registrieren“.",
              "Eintragen heißt „registrieren“."
            ],
            [
              "d",
              "to reign / rain",
              "Rain is „regnen“.",
              "Regnen heißt „regnen“."
            ]
          ],
          "correct": "a",
          "shortDe": "„regieren“ = to govern (`die Regierung` · vs. reAgieren = react!).",
          "shortEn": "“regieren” = to govern / rule (vs. `reagieren` = react!).",
          "tipDe": "Ein einziger Buchstabe (`a`) ändert die Welt: `reAgieren` (= react) vs. `regieren` (= govern -> `Regierung`)!",
          "tipEn": "One letter separates two news words: `reagieren` (react) vs. `regieren` (govern -> `die Regierung`)!"
      }),
      extremeItem({
          "num": 2,
          "id": "vx3-02",
          "term": "erhalten vs. enthalten",
          "posDe": "Verb",
          "sentenceDe": "Nach Ihrer Online-Buchung erhalten Sie innerhalb weniger Minuten eine Bestätigung per E-Mail.",
          "sentenceEn": "After your online booking, you receive/get a confirmation by email within a few minutes.",
          "options": [
            [
              "a",
              "to include / contain inside",
              "Watch the second letter! `enThalten` = contain/include; `erhalten` = receive/get!",
              "Präfix-Falle! `enThalten` (mit t) = be included/contain; `erhalten` = bekommen/receive!"
            ],
            [
              "b",
              "to receive / get (formal synonym for `bekommen`)",
              "Correct: „erhalten“ (erhält · erhielt · hat erhalten) = formally receive (`eine Antwort erhalten`).",
              "Richtig: „erhalten“ = bekommen (formelles Wort in Briefen & E-Mails)!"
            ],
            [
              "c",
              "to keep / maintain only",
              "Note: „erhalten“ can also mean preserve (`Gesundheit erhalten`), while in bookings/emails it ALWAYS means receive!",
              "In Buchungen & E-Mails heißt „erhalten“ immer „bekommen / zugesandt kriegen“!"
            ],
            [
              "d",
              "to stop / pause",
              "Stop is „anhalten“.",
              "Stoppen heißt „anhalten“."
            ]
          ],
          "correct": "b",
          "shortDe": "„erhalten“ = to receive (`bekommen`) vs. „enthalten“ = contain!",
          "shortEn": "“erhalten” = to receive (vs. `enthalten` = contain/include!).",
          "tipDe": "Unbedingt trennen in B1-Briefen: `erhalten` (= receive -> Antwort erhalten) vs. `enthalten` (= contain -> Frühstück enthalten)!",
          "tipEn": "Crucial formal pair: `erhalten` = receive (`erhält`) vs. `enthalten` = contain/include!"
      }),
      extremeItem({
          "num": 3,
          "id": "vx3-03",
          "term": "die Bedienung vs. die Bedingung",
          "posDe": "Nomen",
          "sentenceDe": "Im Café war das Essen zwar lecker, aber die Bedienung war leider sehr unfreundlich.",
          "sentenceEn": "At the café the food was tasty, it’s true, but the service / waiter was unfortunately very unfriendly.",
          "options": [
            [
              "a",
              "condition / requirement",
              "Watch the `g`! `die BedinGung` (with g) = condition/terms; `die Bedienung` (no g) = service/waitstaff/operating a device!",
              "BUCHSTABEN-FALLE! `BedinGung` (mit g) = condition, `Bedienung` (ohne g) = Service/Kellner!"
            ],
            [
              "b",
              "contract / invoice",
              "Invoice is „die Rechnung“.",
              "Rechnung heißt „Rechnung“."
            ],
            [
              "c",
              "service / waitstaff (or device operation)",
              "Correct: „die Bedienung“ (from `bedienen` = serve / operate a machine, e.g. `Bedienungsanleitung` = user manual!).",
              "Richtig: „die Bedienung“ = Kellner/Service im Lokal ODER Nutzung eines Geräts (`Bedienungsanleitung`)!"
            ],
            [
              "d",
              "decision / choice",
              "Decision is „die Entscheidung“.",
              "Entscheidung heißt „Entscheidung“."
            ]
          ],
          "correct": "c",
          "shortDe": "„die Bedienung“ = service / waitstaff / operation (vs. BedinGung = condition!).",
          "shortEn": "“die Bedienung” = service / operation (vs. `Bedingung`!).",
          "tipDe": "Schau auf das `g`: `Bedin-G-ung` (= condition/terms -> Teilnahmebedingungen) vs. `Bedien-ung` (= service / `Bedienungsanleitung` = instruction manual)!",
          "tipEn": "One `g` flips the whole word: `Bedingung` (condition) vs. `Bedienung` (service / user manual)!"
      }),
      extremeItem({
          "num": 4,
          "id": "vx3-04",
          "term": "das Erlebnis vs. das Ergebnis",
          "posDe": "Nomen",
          "sentenceDe": "Die Ballonfahrt über die Alpen war für uns alle ein ganz unvergessliches Erlebnis!",
          "sentenceEn": "The hot-air balloon ride over the Alps was a truly unforgettable experience for all of us!",
          "options": [
            [
              "a",
              "test score / result",
              "Result/outcome is „das ErgeBnis“ (`g`, from `ergeben`)!",
              "Verwechslung: `ErgeBnis` (mit g) = result/score; `ErleBnis` (mit l) = experience!"
            ],
            [
              "b",
              "written permission",
              "Permission is „die Erlaubnis“ (`Erlaubnis`!).",
              "Erlaubnis = permission; Erlebnis = experience!"
            ],
            [
              "c",
              "income / salary",
              "Income is „das Einkommen“.",
              "Einkommen heißt „Einkommen“."
            ],
            [
              "d",
              "experience / memorable event",
              "Correct: „das Erlebnis“ (from `erleben` = live through) = memorable personal experience.",
              "Richtig: „das Erlebnis“ = etwas Besonderes, das man persönlich erlebt hat!"
            ]
          ],
          "correct": "d",
          "shortDe": "„das Erlebnis“ = experience (vs. Ergebnis = result / Erlaubnis = permission!).",
          "shortEn": "“das Erlebnis” = experience (`erleben`).",
          "tipDe": "Das große „Er-...-nis“-Trio: `ErLEBnis` (leben -> experience), `ErGEBnis` (result), `ErLAUBnis` (erlauben -> permission)!",
          "tipEn": "Trace the middle verb: `er-LEB-nis` (live -> experience), `er-GEB-nis` (result), `er-LAUB-nis` (permit -> permission)!"
      }),
      extremeItem({
          "num": 5,
          "id": "vx3-05",
          "term": "der Vortrag vs. der Vertrag",
          "posDe": "Nomen",
          "sentenceDe": "Morgen Abend hält eine bekannte Ärztin im Rathaus einen interessanten Vortrag über gesunden Schlaf.",
          "sentenceEn": "Tomorrow evening a well-known doctor is giving an interesting talk/lecture at town hall on healthy sleep.",
          "options": [
            [
              "a",
              "talk / lecture / presentation",
              "Correct: „der Vortrag (Vorträge)“ (`einen Vortrag halten`) = spoken presentation/talk.",
              "Richtig: „der Vortrag“ (`o`! von `vortragen`) = ein Referat oder eine Rede vor Publikum!"
            ],
            [
              "b",
              "legal contract / agreement",
              "Contract is „der VErtrag“ (with `e`, not `o`!)!",
              "RIESEN-VOKAL-FALLE! `VErtrag` (mit e) = contract; `VOrtrag` (mit o) = presentation/talk!"
            ],
            [
              "c",
              "membership fee / article",
              "Fee/article is „der BEItrag“!",
              "`BEItrag` = contribution/article; `VOrtrag` = talk/lecture!"
            ],
            [
              "d",
              "suggestion / proposal",
              "Suggestion is „der Vorschlag“ (`Vorschlag` vs. `Vortrag`!).",
              "Vorschlag = suggestion; Vortrag = presentation!"
            ]
          ],
          "correct": "a",
          "shortDe": "„der Vortrag“ = lecture / talk (vs. Vertrag = contract / Vorschlag = suggestion!).",
          "shortEn": "“der Vortrag” = lecture / presentation (vs. `Vertrag` = contract!).",
          "tipDe": "Eselsbrücke über den Vokal: Im `vOrtrag` steht man `vOr` dem Publikum (`vortragen`); den `vErtrag` unterschreibt man fest (`verbindlich`)!",
          "tipEn": "Easy mnemonic: `VOrtrag` = stand `vOr` (in front of) audience = talk; `VErtrag` = legal contract!"
      }),
      extremeItem({
          "num": 6,
          "id": "vx3-06",
          "term": "die Werbung vs. die Bewertung",
          "posDe": "Nomen",
          "sentenceDe": "Bevor ich ein Hotel buche, lese ich immer zuerst jede aktuelle Bewertung früherer Gäste.",
          "sentenceEn": "Before I book a hotel, I always first read every recent review/rating from previous guests.",
          "options": [
            [
              "a",
              "job application",
              "Job application is „die BEwerbung“!",
              "Bewerbung (mit `Be-` ohne `t`!) = job application!"
            ],
            [
              "b",
              "review / rating / evaluation",
              "Correct: „die Bewertung“ (from `der Wert` / `bewerten`) = review/score/rating.",
              "Richtig: „die Bewertung“ = Urteil / Sterne-Bewertung / Note!"
            ],
            [
              "c",
              "advertising / commercial",
              "Advertising is „die Werbung“!",
              "Werbung = ads/commercials!"
            ],
            [
              "d",
              "explanation / statement",
              "Explanation is „die Erklärung“.",
              "Erklärung heißt „Erklärung“."
            ]
          ],
          "correct": "b",
          "shortDe": "„die Bewertung“ = rating / review (vs. Bewerbung = job application!).",
          "shortEn": "“die Bewertung” = review / rating (vs. `Bewerbung`!).",
          "tipDe": "Erkenne `der Wert` (value/rating) in `BeWERTung` (= evaluation/review) vs. `Bewerbung` (application) vs. `Werbung` (advertising)!",
          "tipEn": "Spot `Wert` (value/score) inside `BeWERTung` = review/rating vs. `Bewerbung` (application) vs. `Werbung` (ads)!"
      }),
      extremeItem({
          "num": 7,
          "id": "vx3-07",
          "term": "der Beweis vs. der Hinweis",
          "posDe": "Nomen",
          "sentenceDe": "Die Polizei sucht nach einem sicheren Beweis dafür, wer den Unfall verursacht hat.",
          "sentenceEn": "The police are looking for solid proof/evidence of who caused the accident.",
          "options": [
            [
              "a",
              "instruction / notice / tip",
              "Instruction/tip is „der HINweis“.",
              "Tipp/Anweisung heißt „Hinweis“."
            ],
            [
              "b",
              "receipt / proof document",
              "Status certificate/document is „der NACHweis“ (whereas `Beweis` = evidence proving truth/guilt!).",
              "Hinweis = hint/notice, Beweis = evidence/proof!"
            ],
            [
              "c",
              "proof / evidence (`beweisen`)",
              "Correct: „der Beweis“ (Verb: `beweisen` -> `bewies · bewiesen`) = hard proof or evidence.",
              "Richtig: „der Beweis“ = sicherer Beleg für eine Tatsache (`beweisen`)!"
            ],
            [
              "d",
              "white color / wisdom",
              "White is „weiß“ (`weiß` vs. `Beweis`!).",
              "Farbe heißt „weiß“."
            ]
          ],
          "correct": "c",
          "shortDe": "„der Beweis“ = proof / evidence (`beweisen`, vs. Hinweis = tip/notice!).",
          "shortEn": "“der Beweis” = proof / evidence (vs. `Hinweis`!).",
          "tipDe": "Alles auf einen Blick: `Hinweis` (hint/notice), `Nachweis` (certificate/proof doc), `Beweis` (hard evidence), `Ausweis` (ID card)!",
          "tipEn": "Master the 4 `-weis` nouns: `Hinweis` (notice/tip), `Nachweis` (document), `Beweis` (proof/evidence), `Ausweis` (ID)!"
      }),
      extremeItem({
          "num": 8,
          "id": "vx3-08",
          "term": "verschwenden vs. verschwinden",
          "posDe": "Verb",
          "sentenceDe": "Schalt die Heizung ab, wenn das Fenster offen steht – wir sollten keine teure Energie verschwenden!",
          "sentenceEn": "Turn off the heating when the window is open — we shouldn’t waste expensive energy!",
          "options": [
            [
              "a",
              "to vanish / disappear",
              "Disappear is „verschwinden“ (`i` -> `verschwand · ist verschwunden`)!",
              "VOKAL-FALLE! „verschwInden“ = disappear, „verschwEnden“ = waste!"
            ],
            [
              "b",
              "to send away",
              "Send away is „verschicken“.",
              "Wegschicken heißt „verschicken“."
            ],
            [
              "c",
              "to turn around",
              "Turn around is „sich umdrehen“.",
              "Umdrehen heißt „umdrehen“."
            ],
            [
              "d",
              "to waste / squander (money, time, water)",
              "Correct: „verschwenden“ (regular: `verschwendete · verschwendet`) = waste resources (`die Verschwendung`).",
              "Richtig: „verschwenden“ = unnötig verbrauchen (Zeit, Geld, Strom, Wasser)!"
            ]
          ],
          "correct": "d",
          "shortDe": "„verschwenden“ (`e`) = to waste (vs. `verschwinden` = disappear!).",
          "shortEn": "“verschwenden” = to waste (resources/time/money).",
          "tipDe": "Umwelt- & Geld-Thema in B1: `Wasser / Geld / Zeit verschwEnden` (waste -> regelmäßig) vs. `spurlos verschwInden` (disappear -> `ist verschwunden`)!",
          "tipEn": "Easy contrast: `verschwEnden` (spend/waste — regular `verschwendet`) vs. `verschwInden` (disappear — `ist verschwunden`)!"
      }),
      extremeItem({
          "num": 9,
          "id": "vx3-09",
          "term": "ersetzen vs. übersetzen",
          "posDe": "Verb",
          "sentenceDe": "Kein Computerprogramm kann beim Lernen ein gutes Gespräch mit echten Menschen komplett ersetzen.",
          "sentenceEn": "No computer program can completely replace a good conversation with real people when learning.",
          "options": [
            [
              "a",
              "to replace / substitute / compensate",
              "Correct: „ersetzen“ (`er-setzen`, `ersetzte · hat ersetzt`) = replace something/someone (`der Ersatz`).",
              "Richtig: „ersetzen“ = an die Stelle von etwas treten / austauschen (`Ersatz`)!"
            ],
            [
              "b",
              "to translate into another language",
              "Translate is „ÜBERsetzen“ (`über-setzen` vs. `er-setzen`!).",
              "Präfix-Falle! „ÜBERsetzen“ = translate; „ERsetzen“ = replace!"
            ],
            [
              "c",
              "to sit down across",
              "Sit down is „sich setzen“.",
              "Hinsetzen heißt „sich setzen“."
            ],
            [
              "d",
              "to pass / overtake",
              "Overtake is „überholen“.",
              "Überholen heißt „überholen“."
            ]
          ],
          "correct": "a",
          "shortDe": "„ersetzen“ = to replace (vs. `übersetzen` = translate!).",
          "shortEn": "“ersetzen” = to replace (vs. `übersetzen` = translate!).",
          "tipDe": "Wichtige `-setzen`-Verben in B1: `ersetzen` (replace), `übersetzen` (translate), `fortsetzen` (continue), `voraussetzen` (require)!",
          "tipEn": "Key `-setzen` family: `ersetzen` (replace), `übersetzen` (translate), `fortsetzen` (continue), `voraussetzen` (require)!"
      }),
      extremeItem({
          "num": 10,
          "id": "vx3-10",
          "term": "übertreiben vs. übersetzen / unterbrechen",
          "posDe": "Verb",
          "sentenceDe": "Er übertreibt mal wieder total – der Weg zum Bahnhof dauert doch höchstens zehn Minuten!",
          "sentenceEn": "He is totally exaggerating again — the walk to the station takes ten minutes at most!",
          "options": [
            [
              "a",
              "to stay overnight",
              "Stay overnight is „übernachten“.",
              "Schlafen heißt „übernachten“."
            ],
            [
              "b",
              "to exaggerate / overdo it",
              "Correct: „übertreiben“ (`übertrieb · hat übertrieben`) = make something sound bigger/worse than it really is.",
              "Richtig: „übertreiben“ = maßlos vergrößern (`übertrieben` = exaggerated)!"
            ],
            [
              "c",
              "to overtake a car",
              "Overtake is „überholen“.",
              "Auto überholen heißt „überholen“."
            ],
            [
              "d",
              "to convince",
              "Convince is „überzeugen“.",
              "Überzeugen heißt „überzeugen“."
            ]
          ],
          "correct": "b",
          "shortDe": "„übertreiben“ = to exaggerate (`übertrieb · hat übertrieben`).",
          "shortEn": "“übertreiben” = to exaggerate / overdo.",
          "tipDe": "Wörtlich „über“ (over) + „treiben“ (drive/push) -> push over the top = exaggerate! Gegenteil: `untertreiben` (= understate)!",
          "tipEn": "Great pair: `übertreiben` (`übertrieb · übertrieben` = exaggerate) vs. `untertreiben` (understate)!"
      }),
      extremeItem({
          "num": 11,
          "id": "vx3-11",
          "term": "vermissen vs. verpassen",
          "posDe": "Verb",
          "sentenceDe": "Seit ich in einer anderen Stadt wohne, vermisse ich meine Familie und alten Freunde sehr.",
          "sentenceEn": "Since living in another city, I miss my family and old friends very much.",
          "options": [
            [
              "a",
              "to miss a train or deadline",
              "RIESIGE ENGLISCH-FALLE! „I miss the bus“ = `verpassen`; „I miss my friends“ = `vermissen`!",
              "KLASSISCHER ENGLISCH-FEHLER! Zug/Termin = `verpassen`; Person/Heimat emotional = `vermissen`!"
            ],
            [
              "b",
              "to measure wrongly",
              "Measure wrongly is „sich vermessen“.",
              "Falsch messen heißt „sich vermessen“."
            ],
            [
              "c",
              "to miss emotionally (person/home) / notice sth gone",
              "Correct: „vermissen“ = emotionally miss someone (`Ich vermisse dich`) or notice an object is missing (`Geldbeutel vermisst`).",
              "Richtig: „vermissen“ = jemandes Nähe schmerzlich wünschen oder merken, dass etwas fehlt!"
            ],
            [
              "d",
              "to cancel / forbid",
              "Forbid is „verbieten“.",
              "Verbieten heißt „verbieten“."
            ]
          ],
          "correct": "c",
          "shortDe": "„vermissen“ = miss (person/feeling) vs. „verpassen“ = miss (bus/chance)!",
          "shortEn": "“vermissen” = to miss emotionally (vs. `verpassen` = miss train!).",
          "tipDe": "Einer der wichtigsten Englisch-Deutsch-Unterschiede: `Zug / Chance verpassen` vs. `Freunde / Heimat vermissen`!",
          "tipEn": "English “miss” splits strictly in German: `verpassen` (miss bus/deadline) vs. `vermissen` (miss people/feelings)!"
      }),
      extremeItem({
          "num": 12,
          "id": "vx3-12",
          "term": "widersprechen (+ Dativ)",
          "posDe": "Verb",
          "sentenceDe": "Da muss ich Ihnen leider widersprechen – die neue Regel hat in der Praxis viele Vorteile.",
          "sentenceEn": "I must unfortunately disagree with / contradict you there — the new rule has many advantages in practice.",
          "options": [
            [
              "a",
              "to repeat / say again",
              "Repeat is „wiederholen“ (`wIEder-` with `ie` = again vs. `wIder-` with `i` = against!).",
              "SCHREIBWEISE CHECK! `wIEderholen` = again/repeat; `wIder-sprechen` (ohne `e`!) = speak against/contradict!"
            ],
            [
              "b",
              "to promise / pledge",
              "Promise is „versprechen“.",
              "Zusagen heißt „versprechen“."
            ],
            [
              "c",
              "to discuss peacefully",
              "Discuss is „besprechen“.",
              "Besprechen heißt „besprechen“."
            ],
            [
              "d",
              "to contradict / disagree with (+ Dativ)",
              "Correct: „jemandem widersprechen“ (widerspricht · widersprach · hat widersprochen) = contradict/disagree (`der Widerspruch`).",
              "Richtig: „widersprechen“ (+ Dativ!) = eine gegenteilige Meinung vertreten (`Widerspruch einlegen`)!"
            ]
          ],
          "correct": "d",
          "shortDe": "„widersprechen (+ Dativ)“ = to contradict / disagree (`hat widersprochen`).",
          "shortEn": "“widersprechen (+ Dative)” = to contradict / disagree with.",
          "tipDe": "Achte aufs `i` ohne `e`: `wider` = against (`widersprechen` = speak against; kein `ge-` im Perfekt!) vs. `wieder` = again (`wiederholen`)!",
          "tipEn": "Spelling rule: `wider` (no `e`) = against (`widersprechen · widersprach · hat widersprochen`) + DATIVE (`Ich widerspreche dir`)!"
      }),
      extremeItem({
          "num": 13,
          "id": "vx3-13",
          "term": "ausmachen (mehrere Kontexte? -> Kernbedeutung)",
          "posDe": "Verb",
          "sentenceDe": "Können wir für nächste Woche einen neuen Termin beim Zahnarzt ausmachen?",
          "sentenceEn": "Can we arrange/agree on a new appointment at the dentist for next week?",
          "options": [
            [
              "a",
              "to arrange / agree on (or turn off a light / matter: `Macht nichts aus!`)",
              "Correct: „ausmachen“ = arrange a time/date (`einen Termin ausmachen`), switch off (`Licht ausmachen`), or matter (`Macht es dir etwas aus?`).",
              "Richtig: „ausmachen“ = vereinbaren (`Termin`), ausschalten (`Licht`) oder stören (`Das macht mir nichts aus!`)!"
            ],
            [
              "b",
              "to open / unlock",
              "Open is „aufmachen“ (`auf-` vs. `aus-`!).",
              "Öffnen heißt „aufmachen“."
            ],
            [
              "c",
              "to take off clothes",
              "Take off is „ausziehen“.",
              "Kleidung ausziehen heißt „ausziehen“."
            ],
            [
              "d",
              "to clean up",
              "Clean is „sauber machen“.",
              "Putzen heißt „sauber machen“."
            ]
          ],
          "correct": "a",
          "shortDe": "„ausmachen“ = arrange (date) / turn off (light) / mind (`Macht nichts aus`).",
          "shortEn": "“ausmachen” = arrange / switch off / matter.",
          "tipDe": "Unverzichtbare Frage im telc B1 Gespräch: „Macht es Ihnen etwas aus, wenn ich das Fenster öffne?“ (= Do you mind if...?)!",
          "tipEn": "Essential polite phrase: `Macht es dir etwas aus, wenn...?` (= Do you mind if...?) & `einen Termin ausmachen` (= set a date)!"
      }),
      extremeItem({
          "num": 14,
          "id": "vx3-14",
          "term": "eigentlich vs. aktuell (Direkt-Test)",
          "posDe": "Adjektiv / Adverb",
          "sentenceDe": "Eigentlich wollte ich heute früh schlafen gehen, aber der Film war einfach zu spannend.",
          "sentenceEn": "Actually / originally I wanted to go to sleep early today, but the movie was just too exciting.",
          "options": [
            [
              "a",
              "at the moment / currently",
              "Currently is „aktuell / momentan“.",
              "Momentan heißt „aktuell“."
            ],
            [
              "b",
              "actually / really / in truth",
              "Correct: „eigentlich“ (like „tatsächlich“) = actually / originally (“actually, I wanted to...”).",
              "Richtig: „eigentlich“ = im Grunde genommen / ursprünglich („actually“)!"
            ],
            [
              "c",
              "especially / particularly",
              "Especially is „besonders“.",
              "Vor allem heißt „besonders“."
            ],
            [
              "d",
              "usually / mostly",
              "Usually is „meistens“.",
              "Meistens heißt „meistens“."
            ]
          ],
          "correct": "b",
          "shortDe": "„eigentlich“ = actually / originally (NICHT „aktuell“!).",
          "shortEn": "“eigentlich” = actually / really (not „aktuell“!).",
          "tipDe": "Endgültig im Kopf speichern: English `actual(ly)` = `tatsächlich / eigentlich`; English `current(ly)` = `aktuell`!",
          "tipEn": "Lock this forever: `aktuell` = current; `eigentlich / tatsächlich` = actual(ly)!"
      }),
      extremeItem({
          "num": 15,
          "id": "vx3-15",
          "term": "umgehen vs. umziehen (Kultur/Alltag)",
          "posDe": "Verb",
          "sentenceDe": "Unser Chef geht auch bei großen Problemen immer ruhig und fair mit seinen Mitarbeitern um.",
          "sentenceEn": "Even with big problems, our boss always deals calmly and fairly with his employees.",
          "options": [
            [
              "a",
              "to walk around a building",
              "Notice the separation: `geht ... MIT ihnen UM` = deals with/treats them! Inseparable `umGEHEN` = bypass/avoid.",
              "Trennbares `mit jemandem umgehen` = jemanden behandeln / mit etwas klarkommen!"
            ],
            [
              "b",
              "to move to a new apartment",
              "Move apartments is „umziehen“.",
              "Wohnung wechseln heißt „umziehen“."
            ],
            [
              "c",
              "to deal with / treat / handle (`mit + Dativ`)",
              "Correct: „mit jemandem/etwas umgehen“ (`ging um · ist umgegangen`) = handle/treat/cope with.",
              "Richtig: „mit Menschen/Stress umgehen“ = richtig behandeln oder klarkommen (`der Umgang`)."
            ],
            [
              "d",
              "to turn around",
              "Turn around is „umkehren“.",
              "Zurückgehen heißt „umkehren“."
            ]
          ],
          "correct": "c",
          "shortDe": "„umgehen mit (+ Dat.)“ = deal with / handle / treat.",
          "shortEn": "“umgehen mit” = to handle / deal with.",
          "tipDe": "Perfekt mit `sein` (`ist gut mit Kunden umgegangen`). Substantiv: `der Umgang mit Medien` (= handling/use of media)!",
          "tipEn": "Stammformen: `umgehen · ging um · ist umgegangen mit`! Noun: `der Umgang` (handling/conduct)."
      }),
      extremeItem({
          "num": 16,
          "id": "vx3-16",
          "term": "verlangen vs. verlängern",
          "posDe": "Verb",
          "sentenceDe": "Für die Reparatur außerhalb der Garantiezeit verlangt die Werkstatt 120 Euro.",
          "sentenceEn": "For the repair outside the warranty period, the workshop demands/charges 120 euros.",
          "options": [
            [
              "a",
              "to extend / make longer",
              "WATCH THE UMLAUT `ä`! `verlÄngern` = make longer/extend; `verlAngen` (with `a`) = demand/charge!",
              "RIESEN-UMLAUT-FALLE! `verlÄngern` (mit ä) = extend; `verlAngen` (mit a) = demand/charge!"
            ],
            [
              "b",
              "to arrive / get to",
              "Arrive/get somewhere is „gelangen“ (`ge-langen` vs. `ver-langen`!).",
              "Nicht verwechseln: „gelangen“ = reach/arrive; „verlangen“ = demand/charge!"
            ],
            [
              "c",
              "to apologize / excuse",
              "Apologize is „sich entschuldigen“.",
              "Entschuldigen heißt „entschuldigen“."
            ],
            [
              "d",
              "to demand / ask for / charge (a price)",
              "Correct: „verlangen“ (= fordern) = demand rights/answers OR charge a fee/price.",
              "Richtig: „verlangen“ = nachdrücklich fordern oder einen bestimmten Preis berechnen!"
            ]
          ],
          "correct": "d",
          "shortDe": "„verlangen“ (`a`) = demand / charge (vs. `verlängern` `ä` = extend!).",
          "shortEn": "“verlangen” = to demand / charge (vs. `verlängern` = extend!).",
          "tipDe": "Nur 1 Umlaut trennt zwei Top-Prüfungswörter: `verlAngen` (= fordern/Preis nehmen) vs. `verlÄngern` (= länger machen/renew)!",
          "tipEn": "Watch the `a` vs. `ä`: `verlangen` (demand/charge) vs. `verlängern` (extend/renew)!"
      }),
      extremeItem({
          "num": 17,
          "id": "vx3-17",
          "term": "beschließen vs. schließen",
          "posDe": "Verb",
          "sentenceDe": "Nach langen Diskussionen hat der Stadtrat gestern beschlossen, eine neue Fahrradbrücke zu bauen.",
          "sentenceEn": "After long discussions, the city council decided yesterday to build a new bicycle bridge.",
          "options": [
            [
              "a",
              "to decide officially / resolve",
              "Correct: „beschließen“ (`beschloss · hat beschlossen`) = officially decide (`der Beschluss`).",
              "Richtig: „beschließen“ = einen gemeinsamen Entschluss fassen (`eine Maßnahme beschließen`)!"
            ],
            [
              "b",
              "to lock a building",
              "Lock a door is „abschließen“ (`ab-schließen` vs. `be-schließen`!).",
              "Tür zuschließen = `abschließen`; offiziell entscheiden = `beschließen`!"
            ],
            [
              "c",
              "to finish school",
              "Finish school is „abschließen“.",
              "Schule beenden heißt „abschließen“."
            ],
            [
              "d",
              "to shoot / fire",
              "Shoot is „schießen“.",
              "Schießen heißt „schießen“."
            ]
          ],
          "correct": "a",
          "shortDe": "„beschließen“ = officially decide (`beschloss · hat beschlossen`).",
          "shortEn": "“beschließen” = to officially decide / resolve.",
          "tipDe": "Alle „-schließen“-Verben in B1: `schließen` (close), `abschließen` (lock/finish/sign contract), `aufschließen` (unlock), `beschließen` (decide officially)!",
          "tipEn": "Master all 4 `-schließen` verbs: `schließen` (close), `aufschließen` (unlock), `abschließen` (lock/sign), `beschließen` (decide)!"
      }),
      extremeItem({
          "num": 18,
          "id": "vx3-18",
          "term": "beraten vs. raten",
          "posDe": "Verb",
          "sentenceDe": "Im Fachgeschäft hat uns ein Mitarbeiter ausführlich über die verschiedenen Fahrräder beraten.",
          "sentenceEn": "In the specialty shop, an employee advised us in detail about the various bicycles.",
          "options": [
            [
              "a",
              "to guess only",
              "Guess (or advise informally with Dativ) is `raten` (`rät · riet · geraten`); `jemanden (Akk.) beraten` = give professional advice!",
              "Raten = guess/advise; beraten (+ Akkusativ!) = professionell beraten (`die Beratung`)!"
            ],
            [
              "b",
              "to advise / consult (`die Beratung`)",
              "Correct: „jemanden beraten“ (`berät · beriet · hat beraten`) = give expert/personal advice (`Kundenberatung`).",
              "Richtig: „beraten“ = kompetenten Rat geben (`Beratungsstelle` = advice center)!"
            ],
            [
              "c",
              "to fry / roast",
              "Roast/fry is „braten“ (`braten` vs. `beraten`!).",
              "FLEISCH-FALLE! „braten“ (ohne `e`!) = fry/roast; „beraten“ = advise!"
            ],
            [
              "d",
              "to bet / gamble",
              "Bet is „wetten“.",
              "Wetten heißt „wetten“."
            ]
          ],
          "correct": "b",
          "shortDe": "„beraten“ = to advise (`berät · beriet · beraten`, `Beratungsstelle`).",
          "shortEn": "“beraten” = to advise (vs. `braten` = fry/roast!).",
          "tipDe": "Steht auf fast jedem Amt/Verein in Deutschland: `Beratungsstelle` (counseling/advice center), `Kundenberatung` (customer advice)!",
          "tipEn": "Look for `Rat` (advice): `beraten` (to advise) -> `Beratung` (consultation/advice). Don’t confuse with `braten` (fry)!"
      }),
      extremeItem({
          "num": 19,
          "id": "vx3-19",
          "term": "sich bewerben vs. erwerben",
          "posDe": "Verb",
          "sentenceDe": "Während dieses Praktikums können Studierende wichtige praktische Fähigkeiten für den Beruf erwerben.",
          "sentenceEn": "During this internship, students can acquire/gain important practical skills for the profession.",
          "options": [
            [
              "a",
              "to apply for a job",
              "Apply for a job is `sich BEwerben` (`um/bei`); `erwerben` (without `be-`) means acquire/purchase!",
              "Präfix-Falle! `sich BEwerben` = apply for a job; `ERwerben` = acquire/gain/buy!"
            ],
            [
              "b",
              "to advertise on TV",
              "Advertise is `werben` (`Werbung`).",
              "Werbung machen heißt `werben`."
            ],
            [
              "c",
              "to acquire / gain / purchase",
              "Correct: „erwerben“ (`erwirbt · erwarb · hat erworben`) = acquire skills/a ticket/property (`der Erwerb`).",
              "Richtig: „erwerben“ = Kenntnisse, einen Führerschein oder Eigentum offiziell bekommen/kaufen!"
            ],
            [
              "d",
              "to inherit / receive",
              "Inherit is `erben` (`erben` vs. `erwerben`!).",
              "Erben heißt `erben`."
            ]
          ],
          "correct": "c",
          "shortDe": "„erwerben“ = acquire / gain / purchase (vs. `sich bewerben`!).",
          "shortEn": "“erwerben” = to acquire / gain / purchase.",
          "tipDe": "Wichtige `-werben`-Familie im Lesen: `werben` (advertise), `sich bewerben` (apply), `erwerben` (acquire skills or buy a ticket)!",
          "tipEn": "Notice formal Bahn/museum signs: `Tickets am Automat erwerben` (= purchase tickets at the machine)!"
      }),
      extremeItem({
          "num": 20,
          "id": "vx3-20",
          "term": "aufgeben vs. ausgeben",
          "posDe": "Verb",
          "sentenceDe": "Obwohl die B1-Prüfung beim ersten Mal knapp nicht geklappt hat, sollte man niemals aufgeben!",
          "sentenceEn": "Although the B1 exam barely didn’t work out the first time, one should never give up!",
          "options": [
            [
              "a",
              "to spend money",
              "Spend money is „AUSgeben“ (`aus-` vs. `auf-`!).",
              "Geld zahlen = „ausgeben“; kapitulieren/Paket schicken = „aufgeben“!"
            ],
            [
              "b",
              "to give back / return",
              "Return is „zurückgeben“.",
              "Zurückgeben heißt „zurückgeben“."
            ],
            [
              "c",
              "to hand out / distribute",
              "Distribute is „austeilen“.",
              "Verteilen heißt „austeilen“."
            ],
            [
              "d",
              "to give up / quit (or drop off mail/order)",
              "Correct: „aufgeben“ (`gibt auf · gab auf · aufgegeben`) = give up (`Gib nicht auf!`), mail a letter/luggage, or place an order/ad.",
              "Richtig: „aufgeben“ = die Hoffnung/ein Ziel beenden (`nicht aufgeben!`) ODER ein Paket/eine Anzeige aufgeben!"
            ]
          ],
          "correct": "d",
          "shortDe": "„aufgeben“ = give up / mail a parcel (vs. `ausgeben` = spend!).",
          "shortEn": "“aufgeben” = to give up / drop off (parcel/ad).",
          "tipDe": "Gegensatz merken: `Geld ausgeben` (spend money) vs. `nicht aufgeben` (never give up) / `Gepäck am Schalter aufgeben` (check in luggage)!",
          "tipEn": "Don’t confuse `ausgeben` (spend money) with `aufgeben` (give up OR check luggage/mail a parcel)!"
      }),
    ],
  },
  {
    id: "vocab-extreme-04",
    orderNumber: 34,
    cefrLevel: 'B1',
    testType: 'extreme_important',
    titleDe: "Extrem B1 4 · Lesen Teil 2 & Meinungs-Wortschatz (Oberes B1)",
    titleEn: "Extreme B1 4 · Advanced B1 Reading, Opinion & Media Verbs",
    themeDe: "sich weigern, sich leisten, bevorzugen, feststellen, betonen, scheitern, senken, steigern, umsetzen",
    themeEn: "sich weigern, sich leisten, bevorzugen, feststellen, betonen, scheitern, senken, steigern",
    descriptionDe: "20 hochfrequente Verben aus Zeitungsartikeln, Studien und Kommentaren (telc Lesen Teil 2 & Sprachbausteine).",
    descriptionEn: "20 high-frequency upper-B1 verbs from newspaper articles, studies, and opinion pieces (telc Lesen Teil 2 & Sprachbausteine).",
    recommendedMinutes: 14,
    passThreshold: 12,
    questions: [
      extremeItem({
          "num": 1,
          "id": "vx4-01",
          "term": "sich weigern",
          "posDe": "Verb",
          "sentenceDe": "Der Vermieter weigert sich leider noch immer, das kaputte Dachfenster zu reparieren.",
          "sentenceEn": "Unfortunately the landlord still refuses to repair the broken roof window.",
          "options": [
            [
              "a",
              "to refuse / decline firmly",
              "Correct: „sich weigern (+ zu + Inf.)“ means strictly refusing to do something.",
              "Richtig: „sich weigern“ = kategorisch Nein sagen und etwas nicht tun wollen!"
            ],
            [
              "b",
              "to complain / argue",
              "Complain is „sich beschweren“.",
              "Sich beklagen heißt „sich beschweren“."
            ],
            [
              "c",
              "to apologize",
              "Apologize is „sich entschuldigen“.",
              "Entschuldigen heißt „sich entschuldigen“."
            ],
            [
              "d",
              "to hesitate / wait",
              "Hesitate is „zögern“.",
              "Zögern heißt „zögern“."
            ]
          ],
          "correct": "a",
          "shortDe": "„sich weigern (etwas zu tun)“ = to refuse firmly.",
          "shortEn": "“sich weigern” = to refuse (to do something).",
          "tipDe": "Stärker als „ablehnen“: „ablehnen“ = politely decline/reject an offer; „sich weigern“ = flatly refuse to act!",
          "tipEn": "Very common in Lesen Teil 2 & complaint reports: `sich weigern, zu zahlen` = refuse to pay!"
      }),
      extremeItem({
          "num": 2,
          "id": "vx4-02",
          "term": "sich leisten (können)",
          "posDe": "Verb",
          "sentenceDe": "Durch die stark gestiegenen Mieten können sich viele Familien keine große Wohnung mehr leisten.",
          "sentenceEn": "Because of the sharply risen rents, many families can no longer afford a big apartment.",
          "options": [
            [
              "a",
              "to borrow / lend",
              "Borrow is „sich leihen“ (`leihen` vs. `sich leisten`!).",
              "Vorsicht: „sich leihen“ = borrow, „sich (Dat.) leisten“ = afford!"
            ],
            [
              "b",
              "to afford (`sich etwas leisten`)",
              "Correct: „sich (Dativ) etwas leisten“ = be able to afford financially (`Wir können uns keinen Urlaub leisten`).",
              "Richtig: „sich etwas leisten können“ = genug Geld haben, um etwas zu bezahlen!"
            ],
            [
              "c",
              "to guide / lead",
              "Guide/lead is „leiten“ (`leiten` vs. `leisten`!).",
              "Führen heißt „leiten“."
            ],
            [
              "d",
              "to promise / pledge",
              "Promise is „versprechen“.",
              "Versprechen heißt „versprechen“."
            ]
          ],
          "correct": "b",
          "shortDe": "„sich (Dativ) etwas leisten“ = to afford something.",
          "shortEn": "“sich (Dative) etwas leisten” = to afford.",
          "tipDe": "Achte auf die zwei Bedeutungen von `leisten`: 1. `gute Arbeit leisten` (perform/achieve good work) vs. 2. `sich ein Auto leisten` (afford)!",
          "tipEn": "Look for reflexive `sich` + `können`: `Ich kann mir das leisten` = I can afford it!"
      }),
      extremeItem({
          "num": 3,
          "id": "vx4-03",
          "term": "bevorzugen",
          "posDe": "Verb",
          "sentenceDe": "Laut einer neuen Umfrage bevorzugen die meisten Reisenden direkte Zugverbindungen ohne Umsteigen.",
          "sentenceEn": "According to a new survey, most travelers prefer direct train connections without transferring.",
          "options": [
            [
              "a",
              "to suggest / propose",
              "Suggest is „vorschlagen“.",
              "Vorschlagen heißt „vorschlagen“."
            ],
            [
              "b",
              "to avoid / prevent",
              "Avoid is „vermeiden“.",
              "Vermeiden heißt „vermeiden“."
            ],
            [
              "c",
              "to prefer / favor",
              "Correct: „bevorzugen“ (= lieber mögen / vorziehen) means to prefer one option over another.",
              "Richtig: „bevorzugen“ = einer Sache oder Person den Vorzug geben (= lieber nehmen)!"
            ],
            [
              "d",
              "to force / require",
              "Require is „fordern“.",
              "Fordern heißt „fordern“."
            ]
          ],
          "correct": "c",
          "shortDe": "„bevorzugen“ = to prefer (= vorziehen / lieber mögen).",
          "shortEn": "“bevorzugen” = to prefer.",
          "tipDe": "Steht oft als Synonym für „lieber mögen“ in telc Lesen Teil 2 Richtig/Falsch-Fragen (`bevorzugt` = preferred)!",
          "tipEn": "Spot `vor` (ahead/in front): putting sth first = `bevorzugen` (to prefer)!"
      }),
      extremeItem({
          "num": 4,
          "id": "vx4-04",
          "term": "feststellen",
          "posDe": "Verb",
          "sentenceDe": "Bei der Untersuchung haben die Ärzte festgestellt, dass ihm nur einige Vitamine fehlen.",
          "sentenceEn": "During the examination, the doctors discovered / found out / established that he only lacks a few vitamins.",
          "options": [
            [
              "a",
              "to place firmly / lock",
              "Lock in position is physical, whereas with facts/`dass` it ALWAYS means discover/determine!",
              "In Texten und Studien heißt „feststellen (dass...)“ immer: bemerken, erkennen oder nachweisen!"
            ],
            [
              "b",
              "to cancel / stop",
              "Cancel is „absagen“.",
              "Absagen heißt „absagen“."
            ],
            [
              "c",
              "to introduce someone",
              "Introduce is „vorstellen“.",
              "Vorstellen heißt „vorstellen“."
            ],
            [
              "d",
              "to find out / determine / notice (a fact)",
              "Correct: „feststellen“ (trennbar: stellte fest · hat festgestellt) = notice, establish, or find out through checking.",
              "Richtig: „feststellen“ = durch Prüfung erkennen oder bemerken (`eine Studie stellt fest, dass...`)."
            ]
          ],
          "correct": "d",
          "shortDe": "„feststellen“ = to find out / notice / determine (`stellte fest`).",
          "shortEn": "“feststellen” = to discover / notice / establish.",
          "tipDe": "Top-Studienverb in B1-Artikeln: „Forscher haben festgestellt, dass...“ (= Researchers found/established that...)!",
          "tipEn": "Separable verb in every B1 study article: `feststellen (hat festgestellt)` = find out / determine!"
      }),
      extremeItem({
          "num": 5,
          "id": "vx4-05",
          "term": "betonen",
          "posDe": "Verb",
          "sentenceDe": "Die Schulleiterin betonte in ihrer Rede noch einmal, wie wichtig Bewegung für Kinder ist.",
          "sentenceEn": "In her speech, the principal emphasized once again how important exercise is for children.",
          "options": [
            [
              "a",
              "to emphasize / stress (a point)",
              "Correct: „betonen“ (`betonte · hat betont`) = stress/highlight an important point (`die Betonung`).",
              "Richtig: „betonen“ = einen Punkt als besonders wichtig hervorheben!"
            ],
            [
              "b",
              "to pour concrete",
              "Noun `der Beton` = concrete; verb `beTONen` (`der Ton` = tone!) = put stress/emphasis on words!",
              "Lustige Falle! `Beton` = concrete, aber Verb `betonen` = besonders unterstreichen (`Ton` = tone)!"
            ],
            [
              "c",
              "to doubt / deny",
              "Doubt is „bezweifeln“.",
              "Bezweifeln heißt „bezweifeln“."
            ],
            [
              "d",
              "to apologize",
              "Apologize is „entschuldigen“.",
              "Entschuldigen heißt „entschuldigen“."
            ]
          ],
          "correct": "a",
          "shortDe": "„betonen“ = to emphasize / stress (`der Ton` = tone).",
          "shortEn": "“betonen” = to emphasize / highlight.",
          "tipDe": "Schau auf „der Ton“ (tone/stress): `etwas betonen` = emphasize something (`die Betonung` = word stress/emphasis)!",
          "tipEn": "Inseparable verb (`hat betont`, no `ge-`!): `betonen` = emphasize (`Sie betonte, dass...`)."
      }),
      extremeItem({
          "num": 6,
          "id": "vx4-06",
          "term": "kritisieren",
          "posDe": "Verb",
          "sentenceDe": "Viele Fahrgäste kritisieren an der neuen Bahnlinie die hohen Ticketpreise und seltenen Abfahrten.",
          "sentenceEn": "Many passengers criticize the high ticket prices and infrequent departures on the new rail line.",
          "options": [
            [
              "a",
              "to praise / admire",
              "Praise is „loben“ (opposite!).",
              "Positiv erwähnen heißt „loben“."
            ],
            [
              "b",
              "to criticize / find fault with",
              "Correct: „kritisieren“ (`hat kritisiert`) = express criticism (`die Kritik`).",
              "Richtig: „kritisieren“ = etwas negativ bewerten / Fehler ansprechen (`Kritik üben`)!"
            ],
            [
              "c",
              "to organize / plan",
              "Organize is „organisieren“.",
              "Planen heißt „organisieren“."
            ],
            [
              "d",
              "to confirm / accept",
              "Accept is „akzeptieren“.",
              "Annehmen heißt „akzeptieren“."
            ]
          ],
          "correct": "b",
          "shortDe": "„kritisieren“ = to criticize (`die Kritik`, Gegenteil: loben).",
          "shortEn": "“kritisieren” = to criticize (`hat kritisiert`).",
          "tipDe": "Gegenteil-Paar in Kommentaren & Lesen: `kritisieren` (criticize -> `Kritik`) vs. `loben` (praise -> `Lob`)!",
          "tipEn": "Important opinion pair: `kritisieren` (criticize) vs. `loben` (praise)!"
      }),
      extremeItem({
          "num": 7,
          "id": "vx4-07",
          "term": "scheitern",
          "posDe": "Verb",
          "sentenceDe": "Das tolle Nachbarschaftsprojekt ist leider am Ende wegen fehlenden Geldes gescheitert.",
          "sentenceEn": "Unfortunately the great neighborhood project failed in the end due to a lack of money.",
          "options": [
            [
              "a",
              "to shine brightly",
              "Shine is „scheinen“.",
              "Leuchten heißt „scheinen“."
            ],
            [
              "b",
              "to succeed / flourish",
              "Succeed is „gelingen“ (exact opposite!).",
              "Erfolg haben heißt „gelingen“."
            ],
            [
              "c",
              "to fail / fall through (a plan/project)",
              "Correct: „scheitern (an + Dativ)“ (`ist gescheitert`!) = fail/collapse.",
              "Richtig: „scheitern“ = keinen Erfolg haben / nicht klappen (Perfekt mit SEIN: `ist gescheitert`)!"
            ],
            [
              "d",
              "to shiver / freeze",
              "Freeze is „frieren“.",
              "Kalt haben heißt „frieren“."
            ]
          ],
          "correct": "c",
          "shortDe": "„scheitern (an + Dat.)“ = to fail (`ist gescheitert` · Gegenteil: gelingen).",
          "shortEn": "“scheitern” = to fail (`ist gescheitert`).",
          "tipDe": "Beachte das Perfekt mit SEIN: `Das Projekt IST gescheitert` (failed) vs. `Das Projekt IST gelungen` (succeeded)!",
          "tipEn": "Clean B1 opposite with `sein`: `ist gelungen` (succeeded) vs. `ist gescheitert` (failed)!"
      }),
      extremeItem({
          "num": 8,
          "id": "vx4-08",
          "term": "sich eignen (für + Akk.)",
          "posDe": "Verb",
          "sentenceDe": "Dieses leichte Wörterbuch eignet sich besonders gut für Lernende ab dem Niveau A2/B1.",
          "sentenceEn": "This lightweight dictionary is particularly suitable / well suited for learners from level A2/B1.",
          "options": [
            [
              "a",
              "to own / buy",
              "Own is „besitzen“ (`eigen` = own, but `sich eignen für` = be suitable for = `geeignet sein`)!",
              "Falscher Rückschluss aus `eigen`! `sich eignen für` heißt immer `geeignet / passend sein für`!"
            ],
            [
              "b",
              "to agree / unite",
              "Agree on something is „sich einigen“ (`sich eInIgen` vs. `sich eIgnen`!).",
              "VORSICHT! `sich eInIgen` = reach agreement, `sich eIgnen` = be suitable!"
            ],
            [
              "c",
              "to hurry / rush",
              "Hurry is „sich beeilen“.",
              "Beeilen heißt „sich beeilen“."
            ],
            [
              "d",
              "to be suitable / suited (for)",
              "Correct: „sich eignen für + Akk.“ = „geeignet sein für“ (ideal for/suited to).",
              "Richtig: „sich eignen für“ bedeutet „passend / gut nutzbar sein für jemanden oder etwas“!"
            ]
          ],
          "correct": "d",
          "shortDe": "„sich eignen für“ = to be suitable for (`geeignet sein`, vs. `sich einigen`!).",
          "shortEn": "“sich eignen für” = to be suitable for (vs. `sich einigen` = agree!).",
          "tipDe": "Wichtiger Unterschied: `sich eignen für` (be suitable -> `geeignet`) vs. `sich einigen auf` (reach an agreement -> `einig`)!",
          "tipEn": "Watch this pair closely: `sich eignen für` (be suitable) vs. `sich einigen` (agree on a deal)!"
      }),
      extremeItem({
          "num": 9,
          "id": "vx4-09",
          "term": "verwirren",
          "posDe": "Verb",
          "sentenceDe": "Die vielen widersprüchlichen Schilder im Bahnhof haben alle Touristen total verwirrt.",
          "sentenceEn": "The many contradictory signs in the station totally confused all the tourists.",
          "options": [
            [
              "a",
              "to confuse / bewilder",
              "Correct: „verwirren“ (`verwirrend` = confusing, `ich bin verwirrt` = I am confused).",
              "Richtig: „verwirren“ = durcheinanderbringen (`verwirrt sein` = nicht mehr durchblicken)!"
            ],
            [
              "b",
              "to lose / misplace",
              "Lose is „verlieren“ (`verlieren` vs. `verwirren`!).",
              "Verlieren = lose; verwirren = confuse!"
            ],
            [
              "c",
              "to convince / satisfy",
              "Convince is „überzeugen“.",
              "Überzeugen heißt „überzeugen“."
            ],
            [
              "d",
              "to hurt / injure",
              "Injure is „verletzen“.",
              "Verletzen heißt „verletzen“."
            ]
          ],
          "correct": "a",
          "shortDe": "„verwirren“ = to confuse (`verwirrt` = confused, `verwirrend` = confusing).",
          "shortEn": "“verwirren” = to confuse (`verwirrt` / `verwirrend`).",
          "tipDe": "Wichtige Adjektiv-Paare: `verwirrt` (confused person) vs. `verwirrend` (confusing explanation)!",
          "tipEn": "Participle contrast: `Ich bin verwirrt` (confused) vs. `Die Regel ist verwirrend` (confusing)!"
      }),
      extremeItem({
          "num": 10,
          "id": "vx4-10",
          "term": "zusammenfassen",
          "posDe": "Verb",
          "sentenceDe": "Könnten Sie die wichtigsten Ergebnisse des Meetings am Ende noch einmal kurz zusammenfassen?",
          "sentenceEn": "Could you briefly summarize the most important results of the meeting once more at the end?",
          "options": [
            [
              "a",
              "to grab together / touch",
              "Touch is „anfassen“.",
              "Berühren heißt „anfassen“."
            ],
            [
              "b",
              "to summarize / sum up (`Zusammenfassung`)",
              "Correct: „zusammenfassen“ = condense main points briefly (`die Zusammenfassung` = summary).",
              "Richtig: „zusammenfassen“ = das Wichtigste kurz auf den Punkt bringen (`Zusammenfassung`)!"
            ],
            [
              "c",
              "to organize / join",
              "Organize is „organisieren“.",
              "Planen heißt „organisieren“."
            ],
            [
              "d",
              "to cancel / stop",
              "Stop is „aufhören“.",
              "Beenden heißt „aufhören“."
            ]
          ],
          "correct": "b",
          "shortDe": "„zusammenfassen“ = to summarize (`die Zusammenfassung`).",
          "shortEn": "“zusammenfassen” = to summarize (`Zusammenfassung`).",
          "tipDe": "Perfekt für den Schlusssatz in B1 Sprechen Teil 2 (Präsentation): „Zusammenfassend möchte ich sagen, dass...“ (= In summary...)!",
          "tipEn": "B1 Speaking Part 2 golden transition: `Zusammenfassend lässt sich sagen...` (To summarize...)!"
      }),
      extremeItem({
          "num": 11,
          "id": "vx4-11",
          "term": "beurteilen",
          "posDe": "Verb",
          "sentenceDe": "Ohne genaue Informationen kann man diese schwierige Situation nur schwer fair beurteilen.",
          "sentenceEn": "Without exact information it is hard to judge/evaluate this difficult situation fairly.",
          "options": [
            [
              "a",
              "to share / divide",
              "Divide is „teilen“ / „verteilen“ (`Vor-teil` vs. `Ur-teil`!).",
              "Teilen = `teilen`; eine Meinung/Bewertung abgeben = `beurteilen` (`Urteil`)!"
            ],
            [
              "b",
              "to accelerate / rush",
              "Hurry is „beschleunigen“.",
              "Schneller machen heißt „beschleunigen“."
            ],
            [
              "c",
              "to judge / assess / evaluate",
              "Correct: „beurteilen“ (from `das Urteil` = judgment/verdict) = assess quality or judge a situation.",
              "Richtig: „beurteilen“ = eine Sache prüfen und ein Urteil / eine Bewertung abgeben (`die Beurteilung`)!"
            ],
            [
              "d",
              "to complain about",
              "Complain is „sich beschweren“.",
              "Beklagen heißt „sich beschweren“."
            ]
          ],
          "correct": "c",
          "shortDe": "„beurteilen“ = to judge / evaluate (`das Urteil` vs. `der Vorteil`!).",
          "shortEn": "“beurteilen” = to assess / judge (`Urteil`).",
          "tipDe": "Unterscheide: `Vorteil` (advantage), `Vorurteil` (prejudice), `Urteil` (judgment/verdict) -> `beurteilen` (assess/judge)!",
          "tipEn": "Look inside the word: `das Urteil` (verdict/judgment) -> `beurteilen` (to assess/judge)!"
      }),
      extremeItem({
          "num": 12,
          "id": "vx4-12",
          "term": "nachweisen",
          "posDe": "Verb",
          "sentenceDe": "Für die Bewerbung an der Hochschule müssen Bewerber Sprachkenntnisse auf Niveau C1 nachweisen.",
          "sentenceEn": "To apply at the university, applicants must prove / provide documentary proof of C1 language skills.",
          "options": [
            [
              "a",
              "to repeat / copy",
              "Repeat is „wiederholen“.",
              "Wiederholen heißt „wiederholen“."
            ],
            [
              "b",
              "to expect / suppose",
              "Suppose is „vermuten“.",
              "Vermuten heißt „vermuten“."
            ],
            [
              "c",
              "to refuse / turn down",
              "Refuse is „abweisen“ (`ab-weisen` vs. `nach-weisen`!).",
              "Ablehnen heißt „abweisen“."
            ],
            [
              "d",
              "to prove / verify with documents (`der Nachweis`)",
              "Correct: „nachweisen“ (`wies nach · hat nachgewiesen`) = prove officially with certificates/data (`der Nachweis`).",
              "Richtig: „nachweisen“ = durch Zeugnisse, Tests oder Fakten eindeutig belegen!"
            ]
          ],
          "correct": "d",
          "shortDe": "„nachweisen“ = prove / document (`wies nach · nachgewiesen`).",
          "shortEn": "“nachweisen” = to prove / provide verification (`der Nachweis`).",
          "tipDe": "Verb zu „der Nachweis“ (`certificate/proof`)! Kommt in fast jeder Job- & Uni-Anzeige in Lesen Teil 1/3!",
          "tipEn": "Verb behind `der Nachweis` (proof document): `Kenntnisse nachweisen` (`wies nach · hat nachgewiesen`)!"
      }),
      extremeItem({
          "num": 13,
          "id": "vx4-13",
          "term": "befürchten",
          "posDe": "Verb",
          "sentenceDe": "Viele Fahrgäste befürchten, dass die Ticketpreise im neuen Jahr noch weiter steigen.",
          "sentenceEn": "Many passengers fear/are afraid that ticket prices will rise even further in the new year.",
          "options": [
            [
              "a",
              "to fear / worry (that sth bad will happen)",
              "Correct: „befürchten“ (from `Furcht` = fear!) = worry/fear an unpleasant outcome (`die Befürchtung`).",
              "Richtig: „befürchten“ = Sorge haben, dass etwas Negatives passiert!"
            ],
            [
              "b",
              "to hope / wish",
              "Hope is „hoffen“ (opposite!).",
              "Positiv erwarten heißt „hoffen“."
            ],
            [
              "c",
              "to investigate / study",
              "Investigate is „erforschen“.",
              "Untersuchen heißt „erforschen“."
            ],
            [
              "d",
              "to confirm / assure",
              "Assure is „versichern“.",
              "Zusagen heißt „versichern“."
            ]
          ],
          "correct": "a",
          "shortDe": "„befürchten“ = to fear / be afraid that (`die Befürchtung`).",
          "shortEn": "“befürchten” = to fear / worry that...",
          "tipDe": "Tolles Gegensatzpaar in Nachrichten & Lesen: „hoffen, dass...“ (hope that) vs. „befürchten, dass...“ (fear that)!",
          "tipEn": "Formal synonym for `Angst haben, dass`: `befürchten, dass...` (opposite of `hoffen`)!"
      }),
      extremeItem({
          "num": 14,
          "id": "vx4-14",
          "term": "auslösen",
          "posDe": "Verb",
          "sentenceDe": "Die plötzliche Schließung der Fabrik hat in der ganzen Region große Proteste ausgelöst.",
          "sentenceEn": "The sudden closure of the factory triggered/sparked major protests across the entire region.",
          "options": [
            [
              "a",
              "to solve a puzzle",
              "Solve a problem/puzzle is „lösen“ (without `aus-`)!",
              "Problem beheben = „lösen“; eine Reaktion/Krise starten = „auslösen“!"
            ],
            [
              "b",
              "to trigger / spark / set off",
              "Correct: „auslösen“ = trigger an alarm, allergic reaction, debate, or crisis (`der Auslöser` = trigger).",
              "Richtig: „auslösen“ = eine Reaktion, Debatte, einen Alarm oder eine Allergie hervorrufen/starten!"
            ],
            [
              "c",
              "to turn off / extinguish",
              "Extinguish/delete is „löschen“.",
              "Feuer/Daten entfernen heißt „löschen“."
            ],
            [
              "d",
              "to choose / pick",
              "Choose is „auswählen“.",
              "Wählen heißt „auswählen“."
            ]
          ],
          "correct": "b",
          "shortDe": "„auslösen“ = to trigger / spark (Alarm, Allergie, Diskussion).",
          "shortEn": "“auslösen” = to trigger / cause (`der Auslöser`).",
          "tipDe": "Unterscheide: `ein Problem lösen` (solve!) vs. `einen Alarm / eine Diskussion auslösen` (trigger/set off)!",
          "tipEn": "Never mix `lösen` (solve) with `auslösen` (trigger/set off an alarm, reaction, or debate)!"
      }),
      extremeItem({
          "num": 15,
          "id": "vx4-15",
          "term": "senken",
          "posDe": "Verb",
          "sentenceDe": "Durch neue Energiesparfenster konnte die Familie ihre Heizkosten um ein Drittel senken.",
          "sentenceEn": "Through new energy-saving windows, the family was able to lower/reduce their heating costs by a third.",
          "options": [
            [
              "a",
              "to sink down by itself (like a ship/prices falling)",
              "Look carefully at the vowel! `sInken` (`sank · ist gesunken`) = drop on its own; `sEnken` (`senkte · hat gesenkt`) = actively lower something!",
              "PROFI-PAAR! `sInken` = von allein fallen (`Preise sinken`); `sEnken` = aktiv nach unten drücken (`Kosten senken`)!"
            ],
            [
              "b",
              "to increase / raise",
              "Raise/increase is „steigern / erhöhen“ (exact opposite!).",
              "Höher machen heißt „steigern / erhöhen“."
            ],
            [
              "c",
              "to lower / reduce (costs, speed, prices)",
              "Correct: „senken“ (`hat gesenkt`) = actively reduce prices, energy use, noise, or speed (`Kosten senken`).",
              "Richtig: „senken“ = Kosten, Preise, Tempo oder Verbrauch gezielt verringern!"
            ],
            [
              "d",
              "to send / mail",
              "Send is „senden“.",
              "Schicken heißt „senden“."
            ]
          ],
          "correct": "c",
          "shortDe": "„senken“ = to lower / reduce (`Kosten senken`, vs. sinken!).",
          "shortEn": "“senken” = to lower / cut (`Kosten senken`).",
          "tipDe": "Wichtige Umwelt- & Wirtschaftspaare: `Preise sinken` (fall by themselves) vs. `wir senken die Kosten` (we lower costs)! Gegenteil: `erhöhen / steigern`!",
          "tipEn": "Transitive vs. Intransitive: `Die Kosten sinken` (drop themselves) vs. `Wir senken die Kosten` (we cut them)!"
      }),
      extremeItem({
          "num": 16,
          "id": "vx4-16",
          "term": "steigern",
          "posDe": "Verb",
          "sentenceDe": "Regelmäßige Bewegung an der frischen Luft kann Ihre Konzentration am Nachmittag deutlich steigern.",
          "sentenceEn": "Regular exercise in the fresh air can noticeably boost/increase your concentration in the afternoon.",
          "options": [
            [
              "a",
              "to rise / go up by itself",
              "Go up on its own (`Preise steigen`) is „steigen“ (`stieg · gestiegen`); actively boost sth = „steigern“ (`steigerte`)!",
              "Wie `sinken/senken`: `Zahlen steigen` (von allein) vs. `Leistung steigern` (aktiv erhöhen)!"
            ],
            [
              "b",
              "to reduce / cut down",
              "Reduce is „senken“.",
              "Verringern heißt „senken“."
            ],
            [
              "c",
              "to climb stairs",
              "Climb stairs is „Treppen steigen“.",
              "Klettern heißt „steigen“."
            ],
            [
              "d",
              "to increase / boost / enhance",
              "Correct: „steigern“ (`hat gesteigert`) = actively increase quality, sales, motivation, or output (`die Steigerung`).",
              "Richtig: „steigern“ = Umsatz, Qualität oder Leistung gezielt verbessern/erhöhen!"
            ]
          ],
          "correct": "d",
          "shortDe": "„steigern“ = to boost / increase (`Qualität steigern`, Gegenteil: senken).",
          "shortEn": "“steigern” = to boost / raise.",
          "tipDe": "Perfektes Gegensatzpaar für B1 Lesen Teil 2: `steigern / erhöhen` (boost/raise) vs. `senken / reduzieren` (lower/cut)!",
          "tipEn": "Article vocabulary pair: `steigern` (boost/increase) vs. `senken` (lower/reduce)!"
      }),
      extremeItem({
          "num": 17,
          "id": "vx4-17",
          "term": "einschränken",
          "posDe": "Verb",
          "sentenceDe": "Wer abnehmen möchte, muss nicht auf alles verzichten, aber den Zuckerkonsum etwas einschränken.",
          "sentenceEn": "Anyone who wants to lose weight doesn’t have to give up everything, but must restrict/cut back on sugar consumption somewhat.",
          "options": [
            [
              "a",
              "to limit / restrict / cut back on",
              "Correct: „einschränken“ (`die Einschränkung`) = reduce or put limits on usage, freedom, or consumption.",
              "Richtig: „einschränken“ = etwas begrenzen / weniger konsumieren oder erlauben (`die Einschränkung`)!"
            ],
            [
              "b",
              "to lock into a cabinet",
              "Notice `der Schrank` (cabinet) vs. `einschränken` (= restrict/limit)!",
              "Wortbild: `Schranke` (barrier) -> `einschränken` = Grenzen setzen = limit/restrict!"
            ],
            [
              "c",
              "to expand / enlarge",
              "Expand is „erweitern“ (opposite!).",
              "Größer machen heißt „erweitern“."
            ],
            [
              "d",
              "to completely forbid",
              "Forbid totally is „verbieten“.",
              "Ganz untersagen heißt „verbieten“."
            ]
          ],
          "correct": "a",
          "shortDe": "„einschränken“ = to limit / restrict / cut down on (`Einschränkung`).",
          "shortEn": "“einschränken” = to restrict / limit.",
          "tipDe": "Steht oft in Bahn- & Verkehrshinweisen: „eingeschränkter Betrieb“ (= limited/reduced service), „sich einschränken“ (= cut back)!",
          "tipEn": "Very common in transit & health texts: `eingeschränkter Service` = limited service; `die Einschränkung` = restriction!"
      }),
      extremeItem({
          "num": 18,
          "id": "vx4-18",
          "term": "umsetzen",
          "posDe": "Verb",
          "sentenceDe": "Die guten Ideen aus dem Workshop möchte das Team schon nächste Woche im Büro umsetzen.",
          "sentenceEn": "The team wants to implement / put into practice the good ideas from the workshop already next week at the office.",
          "options": [
            [
              "a",
              "to change seats only",
              "Change seats is „sich umsetzen“ (reflexive)! Without `sich`, `ein Projekt / eine Idee umsetzen` = implement!",
              "Ohne `sich`: `Ideen/Pläne umsetzen` = praktisch ausführen/realisieren (`die Umsetzung`)!"
            ],
            [
              "b",
              "to implement / put into practice (`eine Idee umsetzen`)",
              "Correct: „umsetzen“ (`hat umgesetzt`) = turn plans, rules, or ideas into real action (`die Umsetzung`).",
              "Richtig: „umsetzen“ = Pläne, Maßnahmen oder Ideen in die Realität bringen!"
            ],
            [
              "c",
              "to translate a book",
              "Translate is „übersetzen“.",
              "Übersetzen heißt „übersetzen“."
            ],
            [
              "d",
              "to cancel a plan",
              "Cancel is „verwerfen / absagen“.",
              "Absagen heißt „absagen“."
            ]
          ],
          "correct": "b",
          "shortDe": "„umsetzen“ = implement / put into practice (`die Umsetzung`).",
          "shortEn": "“umsetzen” = to implement / put into practice.",
          "tipDe": "Modernes B1/B2-Projektverb im Lesen Teil 2: „Pläne / Maßnahmen / Ideen erfolgreich umsetzen“ (= successfully implement)!",
          "tipEn": "Key article/workplace phrase: `einen Plan umsetzen` = put a plan into action (`die Umsetzung`)!"
      }),
      extremeItem({
          "num": 19,
          "id": "vx4-19",
          "term": "widerspiegeln / darstellen -> darstellen",
          "posDe": "Verb",
          "sentenceDe": "Die Grafik auf Seite 4 stellt sehr übersichtlich dar, wie viel Wasser ein Haushalt verbraucht.",
          "sentenceEn": "The chart on page 4 clearly shows/depicts how much water a household consumes.",
          "options": [
            [
              "a",
              "to put away",
              "Put away is „wegstellen“.",
              "Wegräumen heißt „wegstellen“."
            ],
            [
              "b",
              "to question / doubt",
              "Question is „in Frage stellen“.",
              "Zweifeln heißt „in Frage stellen“."
            ],
            [
              "c",
              "to depict / show / represent (in a chart/text)",
              "Correct: „darstellen“ (trennbar: stellt dar · dargestellt) = show, present, or represent (`die Darstellung`).",
              "Richtig: „darstellen“ = etwas bildlich zeigen, beschreiben oder ein Problem bedeuten (`eine Gefahr darstellen`)!"
            ],
            [
              "d",
              "to manufacture goods",
              "Manufacture is „herstellen“ (`her-` vs. `dar-`!).",
              "Produzieren heißt „herstellen“; zeigen/repräsentieren heißt „darstellen“!"
            ]
          ],
          "correct": "c",
          "shortDe": "„darstellen“ = depict / show / represent (vs. herstellen = manufacture!).",
          "shortEn": "“darstellen” = to depict / represent / pose.",
          "tipDe": "Alle „-stellen“-Verben im B1-Test: `bestellen` (order), `vorstellen` (introduce), `herstellen` (produce), `feststellen` (find out), `darstellen` (depict/represent)!",
          "tipEn": "Complete the `-stellen` family: `bestellen` (order), `vorstellen` (introduce), `herstellen` (produce), `feststellen` (notice), `darstellen` (show/represent)!"
      }),
      extremeItem({
          "num": 20,
          "id": "vx4-20",
          "term": "auswirken (sich auswirken auf)",
          "posDe": "Verb",
          "sentenceDe": "Schlafmangel wirkt sich oft sehr negativ auf die Stimmung und Konzentration am nächsten Tag aus.",
          "sentenceEn": "Lack of sleep often has a very negative effect on mood and concentration the next day.",
          "options": [
            [
              "a",
              "to cancel out / erase",
              "Cancel out is „aufheben“.",
              "Beenden heißt „aufheben“."
            ],
            [
              "b",
              "to avoid / prevent",
              "Prevent is „verhindern“.",
              "Verhindern heißt „verhindern“."
            ],
            [
              "c",
              "to work overtime",
              "Work overtime is „Überstunden machen“.",
              "Überstunden machen heißt „Überstunden machen“."
            ],
            [
              "d",
              "to have an effect / impact on (`auf + Akk.`)",
              "Correct: „sich auswirken auf + Akk.“ = affect/impact (`die Auswirkung` = impact/consequence).",
              "Richtig: „sich auswirken auf“ = eine bestimmte Wirkung oder Folge haben (`die Auswirkungen`)!"
            ]
          ],
          "correct": "d",
          "shortDe": "„sich auswirken auf (+ Akk.)“ = affect / have an impact on (`die Auswirkung`).",
          "shortEn": "“sich auswirken auf” = to impact / affect.",
          "tipDe": "Wortfamilie zu `die Wirkung` (effect): `sich positiv/negativ auswirken auf` (= have a positive/negative impact on) -> `die Auswirkungen` (effects/impacts)!",
          "tipEn": "Connect to `die Wirkung` (effect): `sich auf die Umwelt auswirken` = impact the environment (`Auswirkungen`)!"
      }),
    ],
  },
  {
    id: "vocab-extreme-05",
    orderNumber: 35,
    cefrLevel: 'B1',
    testType: 'extreme_important',
    titleDe: "Extrem B1 5 · Ultimatives telc-B1 Meister-Finale",
    titleEn: "Extreme B1 5 · Ultimate telc B1 Mastery Capstone",
    themeDe: "Die 20 härtesten Prüfungsaufgaben: Konnektoren, Verben, Präpositionen & Fallstricke",
    themeEn: "Mixed elite challenge of the 20 single hardest telc B1 connectors, traps & grammar items",
    descriptionDe: "Das finale Meister-Quiz nach Abschluss aller Übungssets: kombiniert die 20 schwierigsten telc-B1-Entscheidungen aus allen Prüfungsbereichen.",
    descriptionEn: "The ultimate capstone exam after finishing the practice tracks: 20 high-stakes telc B1 challenges across connectors, formal vocab, traps, and prepositions.",
    recommendedMinutes: 14,
    passThreshold: 12,
    questions: [
      extremeItem({
          "num": 1,
          "id": "vx5-01",
          "term": "trotzdem vs. obwohl (Satzbau-Test)",
          "posDe": "Konnektor-Test",
          "sentenceDe": "Die Miete ist sehr hoch; ___ möchten wir die zentrale Wohnung unbedingt nehmen.",
          "sentenceEn": "The rent is very high; nevertheless / even so we definitely want to take the central apartment.",
          "options": [
            [
              "a",
              "trotzdem",
              "Correct: The verb („möchten“) comes IMMEDIATELY after the gap (Position 2) -> requires main-clause adverb „trotzdem“ (or „dennoch“)!",
              "Richtig: Direkt hinter der Lücke steht das Verb (`möchten` auf Position 2!) -> also Hauptsatz-Adverb „trotzdem“ (nicht `obwohl`)!"
            ],
            [
              "b",
              "obwohl",
              "Word-order trap! „obwohl“ is a subordinating conjunction that sends „möchten“ to the very END of the sentence!",
              "WORTSTELLUNGS-FALLE! „obwohl“ schickt das Verb `möchten` ans Satzende — hier steht `möchten` direkt auf Position 2!"
            ],
            [
              "c",
              "trotz",
              "„trotz“ is a preposition needing a noun („trotz der hohen Miete“), NOT a verb!",
              "„trotz“ braucht ein Nomen, kein Verb!"
            ],
            [
              "d",
              "deshalb",
              "Wrong logic: high rent does not cause wanting the flat — it’s a contrast!",
              "Logikfehler: Hohe Miete ist ein Hindernis (Gegensatz), kein Grund (`deshalb`)!"
            ]
          ],
          "correct": "a",
          "shortDe": "Verb auf Position 2 („möchten wir“) -> trotzdem (nicht obwohl!).",
          "shortEn": "Verb in Pos. 2 -> `trotzdem` (never `obwohl`!).",
          "tipDe": "Wichtigster telc Sprachbausteine-Trick: Siehst du direkt nach der Lücke das konjugierte Verb -> `trotzdem / deshalb`! Steht das Verb ganz am ENDE -> `obwohl / weil`!",
          "tipEn": "Fastest Sprachbausteine rule: Verb IMMEDIATELY next = `trotzdem / deshalb`; Verb AT THE END = `obwohl / weil`!"
      }),
      extremeItem({
          "num": 2,
          "id": "vx5-02",
          "term": "bevor vs. vor (Satzbau-Test)",
          "posDe": "Konnektor-Test",
          "sentenceDe": "Bitte prüfen Sie noch einmal alle Daten, ___ Sie das Formular endgültig abschicken.",
          "sentenceEn": "Please check all details once more before you finally send off the form.",
          "options": [
            [
              "a",
              "vor",
              "„vor“ only works before a NOUN (`vor dem Abschicken`), whereas here there is a full clause with verb „abschicken“ at the end!",
              "„vor“ steht nur vor Nomen (`vor dem Termin`), hier steht ein ganzer Nebensatz mit Verb am Ende -> „bevor“!"
            ],
            [
              "b",
              "bevor",
              "Correct: „bevor“ is required before a full clause with a conjugated verb at the end („...abschicken“)!",
              "Richtig: Vor einem vollständigen Nebensatz steht die Konjunktion „bevor“!"
            ],
            [
              "c",
              "vorher",
              "„vorher“ is a standalone adverb (“earlier”) that cannot link two clauses like this.",
              "„vorher“ leitet keinen Nebensatz ein!"
            ],
            [
              "d",
              "seitdem",
              "Wrong time direction: checking happens BEFORE sending, not since!",
              "Zeitrichtung falsch: Erst prüfen, dann schicken (`bevor`)."
            ]
          ],
          "correct": "b",
          "shortDe": "Vollständiger Nebensatz (Verb am Ende) -> bevor (vor Nomen: vor).",
          "shortEn": "Full clause with verb at end -> `bevor` (noun -> `vor`).",
          "tipDe": "Kombiniere beide sauber: „VOR dem Abschicken“ (= Präposition + Nomen) vs. „BEVOR Sie abschicken“ (= Konjunktion + Nebensatz)!",
          "tipEn": "Notice the boundary: `vor + Noun` vs. `bevor + Clause`!"
      }),
      extremeItem({
          "num": 3,
          "id": "vx5-03",
          "term": "interessiert sein vs. sich interessieren (Kasus-Falle)",
          "posDe": "Präposition & Kasus",
          "sentenceDe": "Unser Unternehmen ist sehr ___ einer langfristigen Zusammenarbeit mit Ihrer Firma interessiert.",
          "sentenceEn": "Our company is very interested in a long-term cooperation with your firm.",
          "options": [
            [
              "a",
              "für",
              "CAREFUL! The sentence uses adjective „ist ... interessiert“, NOT the verb „interessiert sich“ -> takes „AN + Dativ“ (`einer`)!",
              "SUPER-FALLE! Hier steht das Adjektiv „ist ... interessiert“ (Dativ `einer`!) -> zwingend „AN“, NICHT „für“!"
            ],
            [
              "b",
              "über",
              "„über“ does not pair with „interessiert“.",
              "„über“ passt nicht."
            ],
            [
              "c",
              "an",
              "Correct: „interessiert sein AN + Dativ“ (“an einer langfristigen Zusammenarbeit”)!",
              "Richtig: Adjektiv „interessiert sein an + Dativ“!"
            ],
            [
              "d",
              "auf",
              "„auf“ is wrong.",
              "„auf“ ist falsch."
            ]
          ],
          "correct": "c",
          "shortDe": "ist ... interessiert AN + Dativ (vs. sich interessieren FÜR + Akk.!).",
          "shortEn": "Adjective `interessiert` -> `AN + Dative` (not `für`!).",
          "tipDe": "Checke beide Hinweise im Satz: 1. Kein „sich“ (`ist interessiert` = Adjektiv), 2. Dativ `-r` (`eineR Zusammenarbeit`) -> garantiert `AN`!",
          "tipEn": "Two proofs right in the sentence: 1) No `sich` (`ist interessiert`), 2) Dative `einer` -> MUST be `an`!"
      }),
      extremeItem({
          "num": 4,
          "id": "vx5-04",
          "term": "sich freuen auf vs. über (Zeit-Falle)",
          "posDe": "Präposition-Falle",
          "sentenceDe": "Vielen Dank für die nette Karte aus Berlin – ich habe mich riesig ___ gefreut!",
          "sentenceEn": "Thank you very much for the nice card from Berlin — I was hugely happy about it!",
          "options": [
            [
              "a",
              "darauf",
              "Look at the tense (`habe gefreut` = already received the card!) -> past/present gift = `über` -> `darüber`, NOT future `darauf`!",
              "ZEIT-FALLE! Die Karte ist schon da (`habe mich gefreut`) -> Vergangenheit = `über` -> `darüber`!"
            ],
            [
              "b",
              "daran",
              "„daran“ goes with „denken/erinnern an“.",
              "„daran“ passt nicht zu „sich freuen“."
            ],
            [
              "c",
              "dafür",
              "„dafür“ goes with „danken für“.",
              "„dafür“ passt nicht zu „sich freuen“."
            ],
            [
              "d",
              "darüber",
              "Correct: „sich freuen ÜBER“ (something already received) -> „darüber“!",
              "Richtig: Über etwas schon Erhaltenes freut man sich `darüber`!"
            ]
          ],
          "correct": "d",
          "shortDe": "habe mich gefreut (bereits passiert!) -> über -> darüber.",
          "shortEn": "Past gift/news (`sich freuen über`) -> `darüber`.",
          "tipDe": "Kombination aus zwei B1-Regeln: 1. Vergangenheit -> `sich freuen ÜBER`, 2. Sache -> `da + r + über = darüber`!",
          "tipEn": "Double B1 skill: past reaction = `über` + thing pronoun = `da-r-über`!"
      }),
      extremeItem({
          "num": 5,
          "id": "vx5-05",
          "term": "bestehen auf vs. aus (Kasus- & Bedeutungs-Falle)",
          "posDe": "Präposition-Falle",
          "sentenceDe": "Da der Fehler beim Hersteller lag, bestand die Kundin zu Recht ___ einem kostenlosen Austausch.",
          "sentenceEn": "Since the fault lay with the manufacturer, the customer rightly insisted on a free replacement.",
          "options": [
            [
              "a",
              "auf",
              "Correct: „bestehen auf + Dativ“ (“auf einem kostenlosen Austausch”) = firmly insist on something!",
              "Richtig: Auf einer Forderung beharren = „bestehen auf + Dativ“ (`auf einem Austausch`)!"
            ],
            [
              "b",
              "aus",
              "„bestehen aus“ means \"consist of parts\", whereas insisting on a right/replacement takes „auf“!",
              "„aus“ heißt „aus Teilen zusammengesetzt“ — fordern heißt „bestehen auf“!"
            ],
            [
              "c",
              "für",
              "„bestehen“ never takes „für“.",
              "„für“ passt nicht zu „bestehen“."
            ],
            [
              "d",
              "über",
              "„bestehen“ never takes „über“.",
              "„über“ ist falsch."
            ]
          ],
          "correct": "a",
          "shortDe": "bestehen AUF + Dativ = insist on (`auf einem Austausch`).",
          "shortEn": "bestehen AUF + Dative = insist on.",
          "tipDe": "Wichtige Dative-Ausnahme bei `auf`: Fast alle `auf`-Verben nehmen Akkusativ, aber `bestehen auf` nimmt DATIV (`auf einem Austausch`)!",
          "tipEn": "Rare Dative exception: `auf` with verbs is normally Accusative, EXCEPT `bestehen auf` = Dative (`einem Austausch`)!"
      }),
      extremeItem({
          "num": 6,
          "id": "vx5-06",
          "term": "der Nachweis vs. der Hinweis vs. der Beweis",
          "posDe": "Nomen-Falle",
          "sentenceDe": "Ohne einen gültigen Einkommensnachweis oder eine Bürgschaft vergibt der Vermieter die Wohnung nicht.",
          "sentenceEn": "Without valid proof/documentation of income or a guarantee, the landlord will not let the apartment.",
          "options": [
            [
              "a",
              "instruction / notice",
              "Notice/tip is „Hinweis“.",
              "Tipp/Info heißt „Hinweis“."
            ],
            [
              "b",
              "proof document / verification certificate",
              "Correct: „-nachweis“ (Einkommensnachweis, Sprachnachweis) = official verification/proof document!",
              "Richtig: „Einkommensnachweis“ = offizielles Dokument zum Belegen des Einkommens!"
            ],
            [
              "c",
              "rental contract",
              "Contract is „Mietvertrag“.",
              "Vertrag heißt „Mietvertrag“."
            ],
            [
              "d",
              "advance deposit",
              "Deposit is „Kaution“.",
              "Sicherheit heißt „Kaution“."
            ]
          ],
          "correct": "b",
          "shortDe": "„Einkommensnachweis“ = official proof of income.",
          "shortEn": "“Einkommensnachweis” = proof/certificate of income.",
          "tipDe": "Wohnungssuche in Deutschland (`Lesen Teil 1/3`): `Einkommensnachweis` (proof of income), `Schufa-Auskunft`, `Kaution` (deposit)!",
          "tipEn": "Essential apartment-hunting term: `Nachweis` = official proof document (`Einkommensnachweis`)!"
      }),
      extremeItem({
          "num": 7,
          "id": "vx5-07",
          "term": "die Aufnahme vs. die Ausnahme",
          "posDe": "Nomen-Falle",
          "sentenceDe": "Während der gesamten Theatervorstellung sind Blitzlichtfotos sowie Ton- und Videoaufnahmen streng untersagt.",
          "sentenceEn": "During the entire theater performance, flash photos as well as audio and video recordings are strictly prohibited.",
          "options": [
            [
              "a",
              "exceptions / exemptions",
              "Look at the second letter! `Ausnahme` = exception; `Aufnahme` (`Ton-/Videoaufnahme`) = recording / photo / admission!",
              "VERWECHSLUNGS-FALLE! `AUSnahme` = exception; `AUFnahme` = recording / photo!"
            ],
            [
              "b",
              "exits / emergencies",
              "Exits is „Ausgänge“.",
              "Ausgänge heißt „Ausgänge“."
            ],
            [
              "c",
              "recordings / shots / photos",
              "Correct: „Aufnahmen“ (here `Ton- und Videoaufnahmen`) = audio/video recordings or photos.",
              "Richtig: „Aufnahmen“ = Fotos, Ton- oder Videoaufzeichnungen (auch: Aufnahme in einen Verein)!"
            ],
            [
              "d",
              "entrance tickets",
              "Tickets is „Eintrittskarten“.",
              "Karten heißt „Eintrittskarten“."
            ]
          ],
          "correct": "c",
          "shortDe": "„Aufnahme“ = recording / photo / admission (vs. `Ausnahme`!).",
          "shortEn": "“Aufnahme” = recording / photo / admission.",
          "tipDe": "Steht auf fast jedem Veranstaltungs-/Museumshinweis (`Lesen Teil 3`): „Aufnahmen verboten“ (No photos/recording) vs. „keine Ausnahmen“ (No exceptions)!",
          "tipEn": "Never confuse `Aufnahme` (recording/photo) with `Ausnahme` (exception) on event signs!"
      }),
      extremeItem({
          "num": 8,
          "id": "vx5-08",
          "term": "indem vs. während vs. nachdem",
          "posDe": "Konnektor-Test",
          "sentenceDe": "Sie können die monatlichen Stromkosten leicht senken, ___ Sie alte Geräte nachts komplett ausschalten.",
          "sentenceEn": "You can easily lower monthly electricity costs by completely switching off old devices at night.",
          "options": [
            [
              "a",
              "obwohl",
              "Wrong logic: turning off devices is HOW you save electricity, not a contrast!",
              "Logikfehler: Ausschalten ist die Methode (`Wie?`), kein Gegensatz!"
            ],
            [
              "b",
              "falls",
              "„falls“ states a hypothetical “if”, whereas „indem“ directly explains the method (“by doing”)!",
              "Für die konkrete Methode („dadurch, dass / by -ing“) braucht man „indem“!"
            ],
            [
              "c",
              "damit",
              "„damit“ gives a purpose; here clause 1 is already the result and clause 2 tells HOW (`indem`)!",
              "Nicht Ziel („um/damit“), sondern Weg/Methode -> „indem“!"
            ],
            [
              "d",
              "indem",
              "Correct: „indem“ (= dadurch, dass = by -ing) explains HOW you lower electricity costs!",
              "Richtig: Methode auf die Frage „Wie senkt man Kosten?“ = „indem“!"
            ]
          ],
          "correct": "d",
          "shortDe": "Methode („Wie? by doing...“) -> indem!",
          "shortEn": "Method (“How? by -ing”) -> `indem`!",
          "tipDe": "Goldene Logik-Probe: Kann man im Englischen „by [Verb]-ing“ sagen? Dann ist im Deutschen fast immer `indem` richtig!",
          "tipEn": "Quick English check: whenever English says `by + verb-ing` (“by turning off”), German uses `indem`!"
      }),
      extremeItem({
          "num": 9,
          "id": "vx5-09",
          "term": "anbieten vs. bitten (Stammformen-Falle)",
          "posDe": "Verb-Falle",
          "sentenceDe": "Unser Vermieter hat uns freundlicherweise ___ , die alte Waschmaschine kostenlos abzubauen.",
          "sentenceEn": "Our landlord kindly offered (us) to dismantle the old washing machine free of charge.",
          "options": [
            [
              "a",
              "angeboten",
              "Correct: „anbieten -> hat angeboten“ (with `o`!) = offered! Notice „hat ... gebeten“ (with `e`) would mean asked/requested!",
              "Richtig: `anbieten` -> `hat angeboten` (mit `o`!) = offered!"
            ],
            [
              "b",
              "gebeten",
              "TRAP! „gebeten“ comes from `bitten` (to ask politely), NOT `anbieten` (to offer)! Plus `anbieten` uses `zu`-clause differently as offer!",
              "STAMMFORM-FALLE! „gebeten“ kommt von `bitten` (ask); „hat uns ANGEBOTEN“ kommt von `anbieten` (offer)!"
            ],
            [
              "c",
              "verboten",
              "„verboten“ comes from `verbieten` (= forbade)!",
              "„verboten“ bedeutet das Gegenteil (= forbade)!"
            ],
            [
              "d",
              "geboten",
              "Without separable `an-`, standard meaning is `anbieten -> angeboten`!",
              "Das Verb für „offer“ heißt `anbieten` -> Partizip II `angeboten`!"
            ]
          ],
          "correct": "a",
          "shortDe": "„anbieten -> hat angeboten“ (vs. bitten -> gebeten / verbieten -> verboten!).",
          "shortEn": "“anbieten -> angeboten” (vs. `gebeten` / `verboten`!).",
          "tipDe": "Immer mit `an` zusammen im Partizip II: `angeboten` (offered) vs. `gebeten` (asked) vs. `verboten` (forbidden)!",
          "tipEn": "Stammform trio: `anbieten -> angeboten`, `bitten -> gebeten`, `verbieten -> verboten`!"
      }),
      extremeItem({
          "num": 10,
          "id": "vx5-10",
          "term": "sich weigern vs. verweigern / verzichten",
          "posDe": "Verb",
          "sentenceDe": "Der Kunde weigerte sich strikt, die beschädigte Lieferung anzunehmen.",
          "sentenceEn": "The customer strictly refused to accept the damaged delivery.",
          "options": [
            [
              "a",
              "hesitated slightly",
              "Hesitated is „zögerte“.",
              "Zögern heißt „zögerte“."
            ],
            [
              "b",
              "refused firmly",
              "Correct: „sich weigern“ = firmly refuse to accept or do something.",
              "Richtig: „sich weigern“ = strikt ablehnen, etwas zu tun oder anzunehmen!"
            ],
            [
              "c",
              "apologized politely",
              "Apologized is „entschuldigte sich“.",
              "Entschuldigen heißt „entschuldigte sich“."
            ],
            [
              "d",
              "agreed immediately",
              "Agreed is „stimmte zu“.",
              "Zustimmen heißt „stimmte zu“."
            ]
          ],
          "correct": "b",
          "shortDe": "„sich weigern“ = to refuse firmly.",
          "shortEn": "“sich weigern” = to refuse firmly.",
          "tipDe": "Wichtig für Reklamationen & Berichte im Präteritum: `er weigerte sich` = he refused!",
          "tipEn": "Frequent in B1 Reading stories/reports: `weigerte sich` = refused!"
      }),
      extremeItem({
          "num": 11,
          "id": "vx5-11",
          "term": "anspruchsvoll vs. ansprechend",
          "posDe": "Adjektiv",
          "sentenceDe": "Die Arbeit als Projektleiter ist sehr anspruchsvoll, macht mir aber jeden Tag große Freude.",
          "sentenceEn": "Working as a project manager is very demanding/challenging, yet gives me great joy every day.",
          "options": [
            [
              "a",
              "easy / relaxing",
              "Relaxing is „entspannt“.",
              "Entspannt heißt „entspannt“."
            ],
            [
              "b",
              "boring / repetitive",
              "Boring is „langweilig“.",
              "Langweilig heißt „langweilig“."
            ],
            [
              "c",
              "demanding / challenging / high-standard",
              "Correct: „anspruchsvoll“ (`hohe Ansprüche`) = demanding/sophisticated/challenging (positive or high standard!).",
              "Richtig: „anspruchsvoll“ = erfordert hohes Können oder hat hohe Qualität/Erwartungen!"
            ],
            [
              "d",
              "unfair / rude",
              "Rude is „unhöflich“.",
              "Unhöflich heißt „unhöflich“."
            ]
          ],
          "correct": "c",
          "shortDe": "„anspruchsvoll“ = demanding / high-standard / challenging.",
          "shortEn": "“anspruchsvoll” = demanding / sophisticated.",
          "tipDe": "Von `der Anspruch` (demand/standard) + `-voll`: `anspruchsvoll` = challenging/high-level (z. B. `eine anspruchsvolle Aufgabe`)!",
          "tipEn": "Positive/high-level job-ad adjective: `eine anspruchsvolle Tätigkeit` = a challenging/demanding role!"
      }),
      extremeItem({
          "num": 12,
          "id": "vx5-12",
          "term": "weder ... noch (Satzbau & Negation)",
          "posDe": "Konnektor-Test",
          "sentenceDe": "Bei dieser preiswerten Unterkunft gibt es leider ___ WLAN noch ein eigenes Badezimmer.",
          "sentenceEn": "At this inexpensive accommodation there is unfortunately neither Wi-Fi nor a private bathroom.",
          "options": [
            [
              "a",
              "entweder",
              "„entweder“ ALWAYS pairs with „oder“, whereas the sentence has „noch“!",
              "Das Partnerwort zu „noch“ heißt immer „weder“ (nicht „entweder ... oder“)!"
            ],
            [
              "b",
              "kein",
              "Never combine „kein“ with „noch“! Two negatives in German form „weder ... noch“!",
              "Man sagt niemals „kein ... noch“, sondern immer „weder ... noch“!"
            ],
            [
              "c",
              "sowohl",
              "„sowohl“ pairs with „als auch“, not „noch“!",
              "„sowohl“ braucht „als auch“!"
            ],
            [
              "d",
              "weder",
              "Correct: „weder ... noch“ = neither ... nor (and notice there is no extra `kein` before `WLAN`)!",
              "Richtig: „weder ... noch“ (= weder WLAN noch Bad)!"
            ]
          ],
          "correct": "d",
          "shortDe": "Partner von „noch“ = „weder“ (nie `kein` dazu!).",
          "shortEn": "Pairs with `noch` -> `weder ... noch` (no `kein`!).",
          "tipDe": "Schnelltest in Sprachbausteine: Siehst du weiter hinten `noch`? Prüfe sofort, ob `weder` die Lücke perfekt schließt!",
          "tipEn": "Quick Sprachbausteine scan: spot `noch` later in the sentence -> look immediately for `weder`!"
      }),
      extremeItem({
          "num": 13,
          "id": "vx5-13",
          "term": "sofern vs. sofort vs. sobald (Bedeutungs-Test)",
          "posDe": "Konnektor-Test",
          "sentenceDe": "Wir schicken Ihnen das neue Gerät zu, ___ die alte Lieferung wieder bei uns angekommen ist.",
          "sentenceEn": "We will send you the new device as soon as the old shipment has arrived back with us.",
          "options": [
            [
              "a",
              "sobald",
              "Correct: „sobald“ (= the moment that / as soon as) marks the exact trigger moment (`angekommen ist`) + verb at end!",
              "Richtig: „sobald“ = direkt in dem Moment, wenn das alte Paket angekommen ist (`Verb am Ende`)!"
            ],
            [
              "b",
              "sofort",
              "„sofort“ is a main-clause adverb (“immediately”), NOT a conjunction sending `ist` to the end!",
              "„sofort“ kann keinen Nebensatz mit Verb am Ende einleiten (`...angekommen ist`)!"
            ],
            [
              "c",
              "damit",
              "Wrong logic: the return already arriving isn’t a purpose of sending the new one.",
              "Logik falsch: Es ist die zeitliche Reihenfolge („sobald“), kein Ziel!"
            ],
            [
              "d",
              "obwohl",
              "Wrong logic: not a contrast!",
              "Kein Gegensatz!"
            ]
          ],
          "correct": "a",
          "shortDe": "Zeitlicher Trigger im Nebensatz -> „sobald“ (nie Adverb „sofort“!).",
          "shortEn": "Subordinate trigger time -> `sobald` (never adverb `sofort`!).",
          "tipDe": "Wichtiger Unterschied: `sofort` (Adverb -> Verb auf Pos. 2) vs. `sobald` (Konjunktion -> Verb am Ende)!",
          "tipEn": "Grammar check: `sofort` = adverb (main clause); `sobald` = conjunction (`... angekommen ist` at the end)!"
      }),
      extremeItem({
          "num": 14,
          "id": "vx5-14",
          "term": "der Vergleich vs. das Verhältnis vs. das Verhalten",
          "posDe": "Nomen-Trio",
          "sentenceDe": "Das Preis-Leistungs-___ bei diesem günstigen Sprachkurs ist wirklich ausgezeichnet.",
          "sentenceEn": "The price-performance ratio of this affordable language course is really excellent.",
          "options": [
            [
              "a",
              "Verhalten",
              "„das Verhalten“ means behavior/conduct, NOT ratio (`Preis-Leistungs-Verhältnis`)!",
              "„Verhalten“ = behavior; `Preis-Leistungs-Verhältnis` = price-quality ratio!"
            ],
            [
              "b",
              "Verhältnis",
              "Correct: „das Preis-Leistungs-Verhältnis“ = ratio / value for money (also: relationship between people)!",
              "Richtig: „das Verhältnis“ = Relation/Verbindung (`Preis-Leistungs-Verhältnis` = value for money)!"
            ],
            [
              "c",
              "Verständnis",
              "„Verständnis“ means understanding/sympathy.",
              "„Verständnis“ = understanding."
            ],
            [
              "d",
              "Vergleich",
              "Comparison is `der Vergleich`, whereas `Preis-Leistungs-Verhältnis` is the fixed German compound for value for money!",
              "Fester Prüfungsbegriff in Anzeigen & Tests: `Preis-Leistungs-Verhältnis`!"
            ]
          ],
          "correct": "b",
          "shortDe": "„Preis-Leistungs-Verhältnis“ = value for money (price-performance ratio).",
          "shortEn": "“Preis-Leistungs-Verhältnis” = price-to-quality ratio (value for money).",
          "tipDe": "Steht in fast jedem telc-B1-Verbrauchertext: `Preis-Leistungs-Verhältnis`! Und `Verhalten` = behavior vs. `Verhältnis` = ratio/relationship!",
          "tipEn": "Essential consumer-article compound: `Preis-Leistungs-Verhältnis` = value for money!"
      }),
      extremeItem({
          "num": 15,
          "id": "vx5-15",
          "term": "ausstellen vs. reklamieren vs. erstatten (Logik)",
          "posDe": "Verb-Logik",
          "sentenceDe": "Wenn eine Fahrkarte wegen Streiks nicht genutzt werden konnte, wird der volle Preis auf Antrag ___ .",
          "sentenceEn": "If a ticket could not be used due to a strike, the full price is refunded upon request.",
          "options": [
            [
              "a",
              "reklamiert",
              "The passenger „reklamiert“ (complains), whereas the rail company refunds (`erstattet`) the price!",
              "Der Kunde reklamiert — die Bahn „erstattet“ (zahlt zurück) den Preis!"
            ],
            [
              "b",
              "beantragt",
              "You apply for (`beantragt`) a refund; „auf Antrag“ already means “upon request”, so the missing verb is „erstattet“ (refunded)!",
              "„auf Antrag“ steht schon im Satz — gesucht ist „wird der Preis erstattet (= refunded)“!"
            ],
            [
              "c",
              "erstattet",
              "Correct: „der Preis wird erstattet“ (from `erstatten`) = the fare is refunded/reimbursed!",
              "Richtig: „erstattet“ = zurückgezahlt (`Rückerstattung`)!"
            ],
            [
              "d",
              "unterschrieben",
              "Prices are paid/refunded, not signed („unterschrieben“).",
              "Einen Preis unterschreibt man nicht, sondern erstattet man!"
            ]
          ],
          "correct": "c",
          "shortDe": "„der Preis wird erstattet“ = the price is refunded.",
          "shortEn": "“der Preis wird erstattet” = the price is refunded.",
          "tipDe": "Passiv im B1-Verbraucherschutz: `die Kosten werden erstattet` (= expenses are reimbursed)!",
          "tipEn": "Passive voice staple in telc Reading: `Kosten werden erstattet` = costs are refunded!"
      }),
      extremeItem({
          "num": 16,
          "id": "vx5-16",
          "term": "gelingen vs. scheitern (Perfekt-Falle)",
          "posDe": "Verb-Grammatik",
          "sentenceDe": "Unser geplantes Picknick im Park ___ leider wegen des starken Gewitters total gescheitert.",
          "sentenceEn": "Our planned picnic in the park unfortunately completely failed due to the heavy thunderstorm.",
          "options": [
            [
              "a",
              "hat",
              "CAREFUL! „scheitern“ (like „gelingen“) ALWAYS forms Perfekt with `SEIN` (`ist gescheitert`), NEVER `hat`!",
              "PERFEKT-FALLE! „scheitern“ bildet das Perfekt immer mit `SEIN` (`ist gescheitert`), genau wie „gelingen“!"
            ],
            [
              "b",
              "wurde",
              "With `ist gescheitert` (active Perfekt of change/state) you use `ist`, not passive `wurde`!",
              "Passiv `wurde gescheitert` gibt es hier nicht — Aktiv Perfekt mit `ist`!"
            ],
            [
              "c",
              "hätte",
              "Not Konjunktiv II — it actually failed in reality (`ist gescheitert`)!",
              "Kein Konjunktiv — es ist wirklich passiert (`ist`)!"
            ],
            [
              "d",
              "ist",
              "Correct: „scheitern“ takes `sein` -> „Unser Picknick IST gescheitert“!",
              "Richtig: `scheitern` nutzt im Perfekt immer `sein` (`ist gescheitert`)!"
            ]
          ],
          "correct": "d",
          "shortDe": "„scheitern“ -> Perfekt mit SEIN (`ist gescheitert`).",
          "shortEn": "“scheitern” uses `sein` (`ist gescheitert`).",
          "tipDe": "Beide Erfolgs-/Misserfolgsverben im B1 nutzen SEIN: `ist gelungen` (succeeded) & `ist gescheitert` (failed)!",
          "tipEn": "Both result verbs take `sein`: `Es ist gelungen` (it succeeded) & `Es ist gescheitert` (it failed)!"
      }),
      extremeItem({
          "num": 17,
          "id": "vx5-17",
          "term": "sich weigern vs. vermeiden vs. verhindern",
          "posDe": "Verb-Unterschied",
          "sentenceDe": "Durch eine rechtzeitige Wartung der Heizung lassen sich teure Schäden im Winter gut ___ .",
          "sentenceEn": "Through timely maintenance of the heating, expensive damages in winter can easily be prevented / avoided.",
          "options": [
            [
              "a",
              "verhindern",
              "Correct: „Schäden verhindern / vermeiden“ = stop/prevent damage from happening!",
              "Richtig: „Schäden verhindern“ = dafür sorgen, dass ein Problem gar nicht erst entsteht!"
            ],
            [
              "b",
              "verursachen",
              "Watch the exact opposite! Maintenance PREVENTS (`verhindern`) damage; it does NOT cause (`verursachen`) it!",
              "LOGIK-GEGENTEIL! „verursachen“ = cause damage; „verhindern“ = prevent damage!"
            ],
            [
              "c",
              "verlängern",
              "Extending damage makes no sense here!",
              "„verlängern“ (= extend) passt logisch nicht zu Schäden!"
            ],
            [
              "d",
              "weigern",
              "„weigern“ means refusing personally (reflexive `sich weigern`), not preventing damage!",
              "„sich weigern“ heißt ablehnen (nur Personen!)."
            ]
          ],
          "correct": "a",
          "shortDe": "„verhindern“ = prevent vs. „verursachen“ = cause!",
          "shortEn": "“verhindern” = prevent (vs. `verursachen` = cause!).",
          "tipDe": "Richtig/Falsch-Schalter im B1-Leseverstehen: `verhindern` (stop/prevent) vs. `verursachen` (cause)!",
          "tipEn": "Massive Lesen Teil 2 contrast: `verhindern` (prevent) vs. `verursachen` (cause)!"
      }),
      extremeItem({
          "num": 18,
          "id": "vx5-18",
          "term": "wovor vs. wofür vs. worauf (Präpositionalfrage-Test)",
          "posDe": "wo(r)- Pronomen",
          "sentenceDe": "Im Straßenverkehr muss man viele Regeln beachten – ___ hat der Fahrlehrer besonders gewarnt?",
          "sentenceEn": "In road traffic you must observe many rules — what did the driving instructor especially warn about?",
          "options": [
            [
              "a",
              "Worüber",
              "Avoid English “warn ABOUT”! German says `warnen VOR + Dativ`, so the question word is `Wovor?`!",
              "ENGLISCH-FALLE („warn ABOUT“): Auf Deutsch immer `warnen VOR` -> Fragewort `Wovor?`!"
            ],
            [
              "b",
              "Wovor",
              "Correct: „warnen VOR (+ Dativ)“ -> question word = „Wovor?“!",
              "Richtig: `warnen vor` -> Fragewort `Wovor?`!"
            ],
            [
              "c",
              "Wofür",
              "„warnen“ does not take „für“.",
              "„für“ passt nicht zu „warnen“."
            ],
            [
              "d",
              "Wovon",
              "„warnen“ uses „vor“, NOT „von“!",
              "„warnen“ braucht „vor“, nie „von“!"
            ]
          ],
          "correct": "b",
          "shortDe": "warnen vor -> Fragewort: „Wovor?“ (nie `Worüber`!).",
          "shortEn": "warnen vor -> `Wovor?` (not `Worüber`!).",
          "tipDe": "Wie bei `Angst haben vor` & `schützen vor`: warnen nimmt `vor` -> `Wovor?` / `Davor!`",
          "tipEn": "Danger verbs all pair with `vor`: `warnen vor` / `schützen vor` / `Angst haben vor` -> `Wovor?`!"
      }),
      extremeItem({
          "num": 19,
          "id": "vx5-19",
          "term": "zweifeln an vs. glauben an (Kasus-Test)",
          "posDe": "Präposition & Kasus",
          "sentenceDe": "Viele Anwohner zweifeln ehrlich gesagt ___ Erfolg dieser teuren Baumaßnahme.",
          "sentenceEn": "Many residents honestly doubt the success of this expensive construction measure.",
          "options": [
            [
              "a",
              "an den",
              "TRAP! `glauben an` takes Accusative (`an den Erfolg`), whereas `zweifeln an` ALWAYS takes Dative -> `am` (`an dem`)!",
              "KASUS-KILLER! `glauben an + Akk.` (`an den`), aber `zweifeln an + DATIV` (`an dem` = `am`)!"
            ],
            [
              "b",
              "über den",
              "„zweifeln“ never takes „über“.",
              "„über“ ist falsch bei „zweifeln“."
            ],
            [
              "c",
              "am",
              "Correct: „zweifeln an + Dativ“ (`an dem Erfolg` -> contracted to `am Erfolg`)!",
              "Richtig: `zweifeln an + Dativ` (`an dem Erfolg` -> `am Erfolg`)!"
            ],
            [
              "d",
              "für den",
              "„für“ is wrong with „zweifeln“.",
              "„für“ passt nicht."
            ]
          ],
          "correct": "c",
          "shortDe": "zweifeln AN + Dativ (`am Erfolg`) vs. glauben AN + Akk. (`an den`)!",
          "shortEn": "zweifeln AN + Dative (`am Erfolg`)!",
          "tipDe": "Eines der härtesten B1-Kasus-Paare: `glauben an DEN Erfolg` (Akkusativ) vs. `zweifeln AM Erfolg` (`an + dem` = Dativ)!",
          "tipEn": "Elite case pair: `glauben an den Erfolg` (Acc.) vs. `zweifeln am Erfolg` (`an + dem` = Dat.)!"
      }),
      extremeItem({
          "num": 20,
          "id": "vx5-20",
          "term": "sich bewerben um vs. bei (Final-Check)",
          "posDe": "Präposition-Falle",
          "sentenceDe": "Mein Bruder bewirbt sich heute schriftlich ___ die Stelle als Teamleiter bei einer Bank.",
          "sentenceEn": "My brother is applying in writing today for the position as team leader at a bank.",
          "options": [
            [
              "a",
              "bei",
              "Notice „bei einer Bank“ ALREADY names the company! For „die Stelle“ (the job position, Accusative), use „UM“!",
              "„bei einer Bank“ steht schon hinten! Für „die Stelle“ gilt zwingend „UM“!"
            ],
            [
              "b",
              "für",
              "Avoid English “apply FOR” -> standard telc B1 requires „um“!",
              "Englische Falle („apply FOR“) -> auf Deutsch immer „sich bewerben UM“!"
            ],
            [
              "c",
              "an",
              "„an“ does not pair with „sich bewerben“.",
              "„an“ ist falsch."
            ],
            [
              "d",
              "um",
              "Correct: „sich bewerben UM + Akkusativ“ (position) + „BEI + Dativ“ (company)!",
              "Richtig: „sich bewerben UM die Stelle BEI einer Bank“!"
            ]
          ],
          "correct": "d",
          "shortDe": "sich bewerben UM + Akk. (Stelle) BEI + Dat. (Firma)!",
          "shortEn": "sich bewerben UM (job) BEI (company)!",
          "tipDe": "Vollständiger Bewerbungssatz als Merkhilfe: „Ich bewerbe mich UM die Stelle BEI Ihrer Firma!“",
          "tipEn": "Final check sentence: `Ich bewerbe mich UM die Stelle BEI Ihrer Firma`!"
      }),
    ],
  },
];

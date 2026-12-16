import { dailyItem } from './builders';
import type { VocabTestDefinition } from '@/types/vocab';

export const VOCAB_DAILY_SETS: VocabTestDefinition[] = [
  {
    id: "vocab-daily-01",
    orderNumber: 21,
    cefrLevel: "B1",
    testType: "daily_everyday",
    titleDe: "Alltagswörter 1 · Häufige Adverbien & Zeitwörter",
    titleEn: "Daily Words 1 · Everyday Adverbs & Time Words",
    themeDe: "vielleicht, sicher, bestimmt, manchmal, meistens, bald, früher, gemeinsam",
    themeEn: "vielleicht, sicher, bestimmt, manchmal, meistens, bald, früher, gemeinsam",
    descriptionDe: "20 ganz alltägliche Wörter für Häufigkeit, Sicherheit und Reihenfolge, die man im B1-Test ständig hört und liest.",
    descriptionEn: "20 everyday German adverbs for certainty, frequency, and order that come up constantly in B1 reading and listening.",
    recommendedMinutes: 12,
    passThreshold: 12,
    questions: [
      dailyItem({
          "num": 1,
          "id": "vd1-01",
          "term": "vielleicht",
          "posDe": "Adverb",
          "sentenceDe": "Am Samstag fahren wir vielleicht an den See, wenn das Wetter schön bleibt.",
          "sentenceEn": "On Saturday we might/maybe drive to the lake if the weather stays nice.",
          "options": [
            [
              "a",
              "maybe / perhaps",
              "Correct: „vielleicht“ expresses possibility (“maybe / perhaps”).",
              "Richtig: „vielleicht“ bedeutet möglicherweise / eventuell."
            ],
            [
              "b",
              "definitely / for sure",
              "For sure is „bestimmt“ or „sicher“.",
              "Ganz bestimmt heißt „sicher“ oder „bestimmt“."
            ],
            [
              "c",
              "always / often",
              "Always is „immer“.",
              "Immer heißt „immer“."
            ],
            [
              "d",
              "already / yet",
              "Already is „schon“.",
              "Schon heißt „schon“."
            ]
          ],
          "correct": "a",
          "shortDe": "„vielleicht“ = maybe / perhaps.",
          "shortEn": "“vielleicht” = maybe / perhaps.",
          "tipDe": "Synonyme im B1-Hören: „vielleicht“ = „eventuell“ = „möglicherweise“.",
          "tipEn": "Common synonyms in Listening: „vielleicht“ ≈ „eventuell“ ≈ „möglicherweise“."
      }),
      dailyItem({
          "num": 2,
          "id": "vd1-02",
          "term": "sicher",
          "posDe": "Adjektiv / Adverb",
          "sentenceDe": "Bist du sicher, dass der Kurs heute um 18 Uhr in Raum 204 beginnt?",
          "sentenceEn": "Are you sure that the course starts at 6 p.m. today in room 204?",
          "options": [
            [
              "a",
              "sick / unwell",
              "Sick is „krank“.",
              "Krank heißt „krank“."
            ],
            [
              "b",
              "sure / certain",
              "Correct: „sicher“ means certain/sure („sicher sein“) or safe („sicher fahren“).",
              "Richtig: „sicher“ heißt „ganz gewiss“ oder „ohne Gefahr“."
            ],
            [
              "c",
              "slow / quiet",
              "Slow is „langsam“.",
              "Langsam heißt „langsam“."
            ],
            [
              "d",
              "rare / seldom",
              "Rare is „selten“.",
              "Selten heißt „selten“."
            ]
          ],
          "correct": "b",
          "shortDe": "„sicher“ = sure / certain / safe.",
          "shortEn": "“sicher” = sure / certain / safe.",
          "tipDe": "Wichtige Ausdrücke: „Ich bin mir sicher“ (I am sure), „ganz sicher!“ (definitely!), „Sicherheit“ (safety/security).",
          "tipEn": "Two core uses: „Ich bin sicher“ (I’m sure) and „ein sicheres Passwort“ (a safe password)."
      }),
      dailyItem({
          "num": 3,
          "id": "vd1-03",
          "term": "bestimmt",
          "posDe": "Adverb / Adjektiv",
          "sentenceDe": "Mach dir keine Sorgen, dein Schlüssel taucht bestimmt gleich wieder auf.",
          "sentenceEn": "Don’t worry, your key will definitely turn up again soon.",
          "options": [
            [
              "a",
              "barely / scarcely",
              "Barely is „kaum“.",
              "Kaum heißt „kaum“."
            ],
            [
              "b",
              "maybe / possibly",
              "Maybe is „vielleicht“.",
              "Vielleicht heißt „vielleicht“."
            ],
            [
              "c",
              "definitely / surely",
              "Correct: „bestimmt“ expresses strong certainty (“for sure / definitely”). Also as adjective: „ein bestimmter Termin“ (= specific).",
              "Richtig: Als Adverb bedeutet „bestimmt“ ganz sicher / auf jeden Fall."
            ],
            [
              "d",
              "almost / nearly",
              "Almost is „fast“.",
              "Beinahe heißt „fast“."
            ]
          ],
          "correct": "c",
          "shortDe": "„bestimmt“ = definitely / certainly (oder: specific).",
          "shortEn": "“bestimmt” = definitely / certainly.",
          "tipDe": "Wird oft zum Beruhigen im Dialog gesagt: „Das klappt bestimmt!“ (= That will definitely work!).",
          "tipEn": "Very common in conversations: „Das stimmt bestimmt“ = That’s definitely true!"
      }),
      dailyItem({
          "num": 4,
          "id": "vd1-04",
          "term": "wahrscheinlich",
          "posDe": "Adverb / Adjektiv",
          "sentenceDe": "Wegen des starken Regens fällt das Open-Air-Konzert heute wahrscheinlich aus.",
          "sentenceEn": "Because of the heavy rain, the open-air concert will probably be canceled today.",
          "options": [
            [
              "a",
              "impossible / never",
              "Impossible is „unmöglich“.",
              "Unmöglich heißt „unmöglich“."
            ],
            [
              "b",
              "rarely / seldom",
              "Rarely is „selten“.",
              "Selten heißt „selten“."
            ],
            [
              "c",
              "honestly / truly",
              "Honestly is „ehrlich gesagt“.",
              "Ehrlich heißt „ehrlich“."
            ],
            [
              "d",
              "probably / likely",
              "Correct: „wahrscheinlich“ means very likely / probably (~80% chance).",
              "Richtig: „wahrscheinlich“ bedeutet „mit großer Sicherheit / vermutlich“."
            ]
          ],
          "correct": "d",
          "shortDe": "„wahrscheinlich“ = probably / likely.",
          "shortEn": "“wahrscheinlich” = probably / likely.",
          "tipDe": "Skala merken: „bestimmt / sicher“ (100%) > „wahrscheinlich“ (80%) > „vielleicht“ (50%) > „kaum“ (10%).",
          "tipEn": "Probability ladder: „sicher“ (100%) > „wahrscheinlich“ (80%) > „vielleicht“ (50%) > „kaum“ (10%)."
      }),
      dailyItem({
          "num": 5,
          "id": "vd1-05",
          "term": "unbedingt",
          "posDe": "Adverb",
          "sentenceDe": "Wenn du nach Berlin fährst, musst du unbedingt das Pergamonmuseum besuchen.",
          "sentenceEn": "When you go to Berlin, you definitely / absolutely have to visit the Pergamon Museum.",
          "options": [
            [
              "a",
              "absolutely / without fail",
              "Correct: „unbedingt“ adds strong urgency (“by all means / definitely / must”).",
              "Richtig: „unbedingt“ verstärkt eine Empfehlung oder Pflicht („auf jeden Fall“)."
            ],
            [
              "b",
              "never / under no condition",
              "Under no circumstances is „auf keinen Fall“.",
              "Niemals heißt „auf keinen Fall“."
            ],
            [
              "c",
              "sometimes / occasionally",
              "Sometimes is „manchmal“.",
              "Manchmal heißt „manchmal“."
            ],
            [
              "d",
              "slowly / very carefully",
              "Carefully is „vorsichtig“.",
              "Vorsichtig heißt „vorsichtig“."
            ]
          ],
          "correct": "a",
          "shortDe": "„unbedingt“ = definitely / by all means / absolutely.",
          "shortEn": "“unbedingt” = absolutely / without fail.",
          "tipDe": "Steht oft in Hinweisen & Tipps: „Bitte bringen Sie unbedingt Ihren Ausweis mit!“",
          "tipEn": "Strong emphasis word in notices & recommendations: „Sie müssen das unbedingt probieren!“"
      }),
      dailyItem({
          "num": 6,
          "id": "vd1-06",
          "term": "manchmal",
          "posDe": "Adverb",
          "sentenceDe": "Normalerweise trinke ich morgens Kaffee, aber manchmal nehme ich auch Tee.",
          "sentenceEn": "Normally I drink coffee in the morning, but sometimes I also have tea.",
          "options": [
            [
              "a",
              "always / every single day",
              "Always is „immer“.",
              "Immer heißt „immer“."
            ],
            [
              "b",
              "sometimes / occasionally",
              "Correct: „manchmal“ means occasionally / sometimes.",
              "Richtig: „manchmal“ bedeutet „hin und wieder / ab und zu“."
            ],
            [
              "c",
              "never / not a single time",
              "Never is „nie“.",
              "Nie heißt „nie“."
            ],
            [
              "d",
              "immediately / right away",
              "Right now is „sofort“.",
              "Sofort heißt „sofort“."
            ]
          ],
          "correct": "b",
          "shortDe": "„manchmal“ = sometimes.",
          "shortEn": "“manchmal” = sometimes.",
          "tipDe": "Häufigkeits-Reihe: immer (100%) -> meistens (85%) -> oft/häufig (70%) -> manchmal (40%) -> selten (15%) -> nie (0%).",
          "tipEn": "Frequency order: immer > meistens > oft/häufig > manchmal > selten > nie."
      }),
      dailyItem({
          "num": 7,
          "id": "vd1-07",
          "term": "meistens",
          "posDe": "Adverb",
          "sentenceDe": "Am Wochenende schlafe ich meistens bis neun Uhr, außer wenn ich arbeiten muss.",
          "sentenceEn": "On the weekend I mostly/usually sleep until nine o’clock, except when I have to work.",
          "options": [
            [
              "a",
              "seldom / rarely",
              "Rarely is „selten“.",
              "Selten heißt „selten“."
            ],
            [
              "b",
              "never / hardly",
              "Hardly is „kaum“.",
              "Kaum heißt „kaum“."
            ],
            [
              "c",
              "mostly / usually",
              "Correct: „meistens“ (synonym: „in der Regel“) means most of the time / usually.",
              "Richtig: „meistens“ bedeutet „in den meisten Fällen / gewöhnlich“."
            ],
            [
              "d",
              "suddenly / once",
              "Suddenly is „plötzlich“.",
              "Plötzlich heißt „plötzlich“."
            ]
          ],
          "correct": "c",
          "shortDe": "„meistens“ = mostly / usually.",
          "shortEn": "“meistens” = mostly / usually.",
          "tipDe": "Wichtig für telc Hören Teil 1 (Richtig/Falsch): „meistens“ heißt NICHT „immer“ (ausnahmen möglich)!",
          "tipEn": "Exam trap alert in Listening: „meistens“ (usually) is NOT „immer“ (always — exceptions exist)!"
      }),
      dailyItem({
          "num": 8,
          "id": "vd1-08",
          "term": "normalerweise",
          "posDe": "Adverb",
          "sentenceDe": "Normalerweise dauert die Fahrt 20 Minuten, aber heute war viel Stau.",
          "sentenceEn": "Normally the ride takes 20 minutes, but today there was a lot of traffic.",
          "options": [
            [
              "a",
              "unfortunately / sadly",
              "Unfortunately is „leider“.",
              "Leider heißt „leider“."
            ],
            [
              "b",
              "already / yet",
              "Already is „schon“.",
              "Schon heißt „schon“."
            ],
            [
              "c",
              "barely / scarcely",
              "Barely is „kaum“.",
              "Kaum heißt „kaum“."
            ],
            [
              "d",
              "normally / usually",
              "Correct: „normalerweise“ describes what happens in normal everyday situations.",
              "Richtig: „normalerweise“ bedeutet „im Normalfall / üblicherweise“."
            ]
          ],
          "correct": "d",
          "shortDe": "„normalerweise“ = normally / usually.",
          "shortEn": "“normalerweise” = normally / usually.",
          "tipDe": "Achte auf das Suffix „-erweise“ (wie „glücklicherweise“, „leider“, „komischerweise“): Danach kommt immer direkt das Verb!",
          "tipEn": "Word-order note: „Normalerweise“ in Pos. 1 puts the conjugated verb immediately in Pos. 2!"
      }),
      dailyItem({
          "num": 9,
          "id": "vd1-09",
          "term": "häufig",
          "posDe": "Adjektiv / Adverb",
          "sentenceDe": "Dieser Fehler passiert am Anfang sehr häufig, wird aber mit Übung schnell besser.",
          "sentenceEn": "This mistake happens very frequently/often at the start, but quickly gets better with practice.",
          "options": [
            [
              "a",
              "frequently / often",
              "Correct: „häufig“ is a slightly more formal synonym for „oft“ (= frequently).",
              "Richtig: „häufig“ bedeutet „oft / viele Male“ (Gegenteil: selten)."
            ],
            [
              "b",
              "rarely / seldom",
              "Rarely is „selten“ (opposite!).",
              "Das Gegenteil heißt „selten“."
            ],
            [
              "c",
              "cheap / affordable",
              "Affordable is „günstig“.",
              "Billig heißt „günstig“."
            ],
            [
              "d",
              "noisy / loud",
              "Loud is „laut“.",
              "Laut heißt „laut“."
            ]
          ],
          "correct": "a",
          "shortDe": "„häufig“ = frequently / often (Gegenteil: selten).",
          "shortEn": "“häufig” = frequently / often.",
          "tipDe": "Sehr beliebt in Zeitungstexten & Hörverstehen als Synonym für „oft“ -> Substantiv: „die Häufigkeit“.",
          "tipEn": "Formal synonym for „oft“ used in articles & surveys (opposite: „selten“ = rarely)."
      }),
      dailyItem({
          "num": 10,
          "id": "vd1-10",
          "term": "bald",
          "posDe": "Adverb",
          "sentenceDe": "Bis bald! Ich schreibe dir nächste Woche, wenn unser Urlaub vorbei ist.",
          "sentenceEn": "See you soon! I’ll write to you next week when our vacation is over.",
          "options": [
            [
              "a",
              "early / ago",
              "Ago is „vor“, early is „früh“.",
              "Früh heißt „früh“."
            ],
            [
              "b",
              "soon / shortly",
              "Correct: „bald“ means in the near future (“soon”). False friend: NOT English “bald” (glatzköpfig)!",
              "Richtig: „bald“ bedeutet „in kurzer Zeit / demnächst“ (z. B. Bis bald!)."
            ],
            [
              "c",
              "never / later",
              "Never is „nie“.",
              "Nie heißt „nie“."
            ],
            [
              "d",
              "fast / quickly",
              "Quickly is „schnell“.",
              "Schnell heißt „schnell“."
            ]
          ],
          "correct": "b",
          "shortDe": "„bald“ = soon (z. B. Bis bald!).",
          "shortEn": "“bald” = soon (never English “bald”!).",
          "tipDe": "Wichtige Brief-Endungen: „Bis bald!“ (informal), „Ich hoffe, bald von Ihnen zu hören“ (formal)!",
          "tipEn": "Classic letter phrase: „Ich hoffe, bald von Ihnen zu hören“ = I hope to hear from you soon!"
      }),
      dailyItem({
          "num": 11,
          "id": "vd1-11",
          "term": "gleich",
          "posDe": "Adverb / Adjektiv",
          "sentenceDe": "Einen Moment bitte, der Arzt hat gleich Zeit für Sie.",
          "sentenceEn": "One moment please, the doctor will have time for you right away / in a moment.",
          "options": [
            [
              "a",
              "wrong / badly damaged",
              "Broken is „kaputt“.",
              "Kaputt heißt „kaputt“."
            ],
            [
              "b",
              "later / late tonight",
              "Later is „später“.",
              "Später heißt „später“."
            ],
            [
              "c",
              "right away / the same",
              "Correct: As a time adverb „gleich“ means right away/in a minute; as an adjective „der gleiche Bus“ means the same.",
              "Richtig: Zeitlich bedeutet „gleich“ „in wenigen Augenblicken / sofort danach“; als Adjektiv „identisch“."
            ],
            [
              "d",
              "hardly / barely ever",
              "Barely is „kaum“.",
              "Kaum heißt „kaum“."
            ]
          ],
          "correct": "c",
          "shortDe": "„gleich“ = in a moment / right away (oder: same).",
          "shortEn": "“gleich” = in a minute / right away (or same).",
          "tipDe": "Im Alltagsgespräch super häufig: „Ich komme gleich!“ (= I’ll be right there!), „Bis gleich!“ (= See you in a minute!).",
          "tipEn": "Every dialogue uses „Bis gleich!“ (See you shortly!) and „Es geht gleich los“ (Starting any minute!)."
      }),
      dailyItem({
          "num": 12,
          "id": "vd1-12",
          "term": "ungefähr",
          "posDe": "Adverb",
          "sentenceDe": "Die Fahrt mit der Regionalbahn dauert ungefähr anderthalb Stunden.",
          "sentenceEn": "The ride with the regional train takes approximately/about an hour and a half.",
          "options": [
            [
              "a",
              "unsafe / very dangerous",
              "Watch out for „gefährlich“ (dangerous)! „ungefähr“ means approximately / about!",
              "Große Falle! „gefährlich“ = dangerous, aber „UN-gefähr“ = circa / etwa!"
            ],
            [
              "b",
              "exact / quite precise",
              "Exact is „genau“ (opposite!).",
              "Ganz exakt heißt „genau“."
            ],
            [
              "c",
              "at least / at a minimum",
              "At least is „mindestens“.",
              "Minimum heißt „mindestens“."
            ],
            [
              "d",
              "approximately / roughly",
              "Correct: „ungefähr“ (= etwa / circa) gives an estimated number or time.",
              "Richtig: „ungefähr“ = „etwa / ca.“ bei groben Zeit- oder Preisangaben."
            ]
          ],
          "correct": "d",
          "shortDe": "„ungefähr“ = approximately / about (= etwa, ca.).",
          "shortEn": "“ungefähr” = approximately / roughly (NOT dangerous!).",
          "tipDe": "Riesige Hörverstehen-Falle: „gefährlich“ = dangerous, aber „ungefähr“ = about/approximately! (Synonym: „etwa“).",
          "tipEn": "Huge trap word: „gefährlich“ = dangerous, whereas „ungefähr“ = approximately / about!"
      }),
      dailyItem({
          "num": 13,
          "id": "vd1-13",
          "term": "früher",
          "posDe": "Adverb",
          "sentenceDe": "Früher hatten wir kein Internet auf dem Handy, sondern haben Stadtpläne benutzt.",
          "sentenceEn": "In the past / previously we didn’t have internet on phones, and used city maps instead.",
          "options": [
            [
              "a",
              "previously / in the past",
              "Correct: „früher“ means in the past / used to (or earlier, comparative of „früh“).",
              "Richtig: „früher“ bedeutet „damals in der Vergangenheit“ oder „zeitiger als geplant“."
            ],
            [
              "b",
              "later / sometime tomorrow",
              "Later is „später“.",
              "Später heißt „später“."
            ],
            [
              "c",
              "finally / at the very end",
              "Finally is „endlich“.",
              "Endlich heißt „endlich“."
            ],
            [
              "d",
              "usually / most of the time",
              "Usually is „meistens“.",
              "Meistens heißt „meistens“."
            ]
          ],
          "correct": "a",
          "shortDe": "„früher“ = in the past / used to (oder: earlier).",
          "shortEn": "“früher” = formerly / in the past (or earlier).",
          "tipDe": "Standort-Satz im Sprechen/Lesen: „Früher (= used to), heute (= today)“! Perfekt für Vergleiche früher vs. heute.",
          "tipEn": "Classic Speaking/Reading contrast: „Früher“ (in the past / used to) vs. „Heute“ (nowadays)."
      }),
      dailyItem({
          "num": 14,
          "id": "vd1-14",
          "term": "danach",
          "posDe": "Adverb",
          "sentenceDe": "Zuerst gehen wir einkaufen, und danach kochen wir gemeinsam etwas Leckeres.",
          "sentenceEn": "First we go shopping, and afterward/then we cook something tasty together.",
          "options": [
            [
              "a",
              "before that / earlier",
              "Before that is „davor“ or „vorher“.",
              "Vorher heißt „davor“ oder „vorher“."
            ],
            [
              "b",
              "afterward / after that",
              "Correct: „danach“ (= nachher) indicates the next step after an earlier action.",
              "Richtig: „danach“ bedeutet „anschließend / nach dieser Sache“."
            ],
            [
              "c",
              "nevertheless / despite",
              "Despite is „trotzdem“.",
              "Trotzdem heißt „trotzdem“."
            ],
            [
              "d",
              "meanwhile / during it",
              "Meanwhile is „inzwischen“.",
              "Inzwischen heißt „inzwischen“."
            ]
          ],
          "correct": "b",
          "shortDe": "„danach“ = afterward / after that (zuerst ... danach ...).",
          "shortEn": "“danach” = afterward / then.",
          "tipDe": "Wichtige Reihenfolge für Nacherzählungen & Briefe: „zuerst“ (first) -> „dann / danach“ (then) -> „zuletzt / am Ende“ (finally)!",
          "tipEn": "Essential storytelling order: „zuerst“ (first) -> „danach“ (afterward) -> „zuletzt“ (lastly)!"
      }),
      dailyItem({
          "num": 15,
          "id": "vd1-15",
          "term": "zuerst",
          "posDe": "Adverb",
          "sentenceDe": "Wenn man ein Visum braucht, muss man zuerst alle Unterlagen beim Amt abgeben.",
          "sentenceEn": "When you need a visa, you first have to hand in all documents at the office.",
          "options": [
            [
              "a",
              "lastly / at the end",
              "Lastly is „zuletzt“.",
              "Ganz am Ende heißt „zuletzt“."
            ],
            [
              "b",
              "almost / very nearly",
              "Nearly is „fast“.",
              "Beinahe heißt „fast“."
            ],
            [
              "c",
              "first / at the start",
              "Correct: „zuerst“ (= zunächst) introduces the very first step.",
              "Richtig: „zuerst“ markiert Schritt Nummer 1 („als Erstes“)."
            ],
            [
              "d",
              "free / at no charge",
              "Free is „umsonst“.",
              "Gratis heißt „kostenlos“."
            ]
          ],
          "correct": "c",
          "shortDe": "„zuerst“ = first / at first (als Erstes).",
          "shortEn": "“zuerst” = first / initially.",
          "tipDe": "Gegensatz merken: „zuERST“ (= first) vs. „zuLETZT“ (= last/finally)!",
          "tipEn": "Easy pair: „zuERST“ (at first) vs. „zuLETZT“ (last/lastly)!"
      }),
      dailyItem({
          "num": 16,
          "id": "vd1-16",
          "term": "zuletzt",
          "posDe": "Adverb",
          "sentenceDe": "Wir packen zuerst die Kleidung ein, und zuletzt kommen die wichtigen Dokumente obenauf.",
          "sentenceEn": "First we pack the clothes, and lastly/at the end the important documents go on top.",
          "options": [
            [
              "a",
              "at first / initially",
              "Initially is „zuerst“.",
              "Am Anfang heißt „zuerst“."
            ],
            [
              "b",
              "soon / right away",
              "Soon is „bald“.",
              "Bald heißt „bald“."
            ],
            [
              "c",
              "often / frequently",
              "Often is „oft“.",
              "Oft heißt „oft“."
            ],
            [
              "d",
              "lastly / most recently",
              "Correct: „zuletzt“ means as the final step (or “most recently / last time”).",
              "Richtig: „zuletzt“ bedeutet „als Letztes“ oder „das letzte Mal“!"
            ]
          ],
          "correct": "d",
          "shortDe": "„zuletzt“ = last / lastly / most recently.",
          "shortEn": "“zuletzt” = lastly / last time.",
          "tipDe": "Beide Bedeutungen nützlich: „am Ende (lastly)“ UND „Wann hast du ihn zuletzt gesehen? (last time)“!",
          "tipEn": "Two handy uses: „zuletzt“ = lastly (in a list) AND last time („Wann waren Sie zuletzt hier?“)."
      }),
      dailyItem({
          "num": 17,
          "id": "vd1-17",
          "term": "zusammen",
          "posDe": "Adverb",
          "sentenceDe": "Können wir nach der Arbeit vielleicht zusammen einen Kaffee trinken gehen?",
          "sentenceEn": "Could we maybe go have a coffee together after work?",
          "options": [
            [
              "a",
              "together / jointly",
              "Correct: „zusammen“ (= gemeinsam) means with each other / together.",
              "Richtig: „zusammen“ bedeutet „mit anderen vereint / gemeinsam“."
            ],
            [
              "b",
              "alone / by oneself",
              "Alone is „allein“ (opposite!).",
              "Ohne Begleitung heißt „allein“."
            ],
            [
              "c",
              "separately / apart",
              "Separately is „getrennt“ (e.g., „Zusammen oder getrennt bezahlen?“).",
              "Einzeln heißt „getrennt“."
            ],
            [
              "d",
              "around / roughly",
              "Roughly is „ungefähr“.",
              "Etwa heißt „ungefähr“."
            ]
          ],
          "correct": "a",
          "shortDe": "„zusammen“ = together (Gegenteil: getrennt / allein).",
          "shortEn": "“zusammen” = together.",
          "tipDe": "Im Restaurant in Deutschland fragt der Kellner immer: „Zusammen oder getrennt?“ (= Paying together or separately?)!",
          "tipEn": "Classic restaurant question in Germany: „Zusammen oder getrennt?“ = Together on one bill or separate?"
      }),
      dailyItem({
          "num": 18,
          "id": "vd1-18",
          "term": "gemeinsam",
          "posDe": "Adjektiv / Adverb",
          "sentenceDe": "In der Prüfung müssen Sie gemeinsam eine kleine Geburtstagsfeier für Ihren Kollegen planen.",
          "sentenceEn": "In the exam you have to plan a small birthday party for your colleague together.",
          "options": [
            [
              "a",
              "boring / ordinary",
              "Watch out for „gemein“ (mean/nasty)! „gemeinsam“ = together / shared / joint!",
              "Nicht verwechseln: „gemein“ = fies, aber „gemeinSAM“ = zusammen / mit anderen!"
            ],
            [
              "b",
              "together / shared",
              "Correct: „gemeinsam“ is the standard formal/exam word for doing something together (= zusammen).",
              "Richtig: „gemeinsam“ heißt „zusammen / miteinander“ (z. B. gemeinsame Interessen)."
            ],
            [
              "c",
              "lonely / all alone",
              "Lonely is „einsam“ (watch „Einsam“ vs. „Gemeinsam“!).",
              "Tolles Gegenteil-Paar: „einsam“ (= lonely), „gemeinsam“ (= together)!"
            ],
            [
              "d",
              "private / personal",
              "Private is „privat“.",
              "Privat heißt „privat“."
            ]
          ],
          "correct": "b",
          "shortDe": "„gemeinsam“ = together / joint (Gegenteil: einsam).",
          "shortEn": "“gemeinsam” = together / shared.",
          "tipDe": "Steht direkt in telc Sprechen Teil 3: „Gemeinsam etwas planen“! Und super Reimpaar: „einsam“ (lonely) vs. „gemeinsam“ (together)!",
          "tipEn": "Literally the title of telc Speaking Part 3: „Gemeinsam etwas planen“ (Plan something together)! Opposite: „einsam“ (lonely)."
      }),
      dailyItem({
          "num": 19,
          "id": "vd1-19",
          "term": "allein",
          "posDe": "Adjektiv / Adverb",
          "sentenceDe": "Seit meine Mitbewohnerin ausgezogen ist, wohne ich wieder allein in der Wohnung.",
          "sentenceEn": "Since my roommate moved out, I am living alone in the apartment again.",
          "options": [
            [
              "a",
              "with everyone / all",
              "Don’t get tricked by „all“! „allein“ means alone / by oneself!",
              "Keine Verwechslung mit „alle“! „allein“ bedeutet ohne andere Menschen!"
            ],
            [
              "b",
              "always / forever",
              "Always is „immer“.",
              "Immer heißt „immer“."
            ],
            [
              "c",
              "alone / by oneself",
              "Correct: „allein“ (or „alleine“) means without anyone else.",
              "Richtig: „allein“ heißt „ohne Begleitung / für sich selbst“."
            ],
            [
              "d",
              "already / yet",
              "Already is „schon“.",
              "Schon heißt „schon“."
            ]
          ],
          "correct": "c",
          "shortDe": "„allein“ = alone / on one’s own.",
          "shortEn": "“allein” = alone / by oneself.",
          "tipDe": "Achte auf das Paar: „alle“ = everyone vs. „allein“ = alone (all + one)!",
          "tipEn": "Easy etymology: „all“ + „ein“ (all one) -> alone!"
      }),
      dailyItem({
          "num": 20,
          "id": "vd1-20",
          "term": "genau",
          "posDe": "Adjektiv / Adverb",
          "sentenceDe": "Hör bitte genau zu, wann der Bus heute Abend vom Bahnhof abfährt.",
          "sentenceEn": "Please listen carefully/closely to when the bus departs from the station tonight.",
          "options": [
            [
              "a",
              "enough / sufficient",
              "Watch out: „genug“ = enough; „genau“ = exact / precise / carefully!",
              "Nicht verwechseln: „genug“ = enough, „genau“ = exakt / genau!"
            ],
            [
              "b",
              "friendly / polite",
              "Friendly is „freundlich“.",
              "Nett heißt „freundlich“."
            ],
            [
              "c",
              "fast / very quick",
              "Fast is „schnell“.",
              "Schnell heißt „schnell“."
            ],
            [
              "d",
              "exact / accurate",
              "Correct: „genau“ means exact, accurate, or “Exactly!” in conversation.",
              "Richtig: „genau“ bedeutet „präzise / exakt / richtig“."
            ]
          ],
          "correct": "d",
          "shortDe": "„genau“ = exact / accurate / exactly! (vs. genug = enough!).",
          "shortEn": "“genau” = exact / exactly.",
          "tipDe": "Sehr häufige Verwechslung beim Lernen: „genAU“ (= exact/precisely) vs. „genUG“ (= enough)!",
          "tipEn": "Common B1 mix-up to lock down: „genAU“ = exactly vs. „genUG“ = enough!"
      }),
    ],
  },
  {
    id: "vocab-daily-02",
    orderNumber: 22,
    cefrLevel: "B1",
    testType: "daily_everyday",
    titleDe: "Alltagswörter 2 · Menge, Sicherheit & Pronomen",
    titleEn: "Daily Words 2 · Quantity, Everyday Pronouns & Mood",
    themeDe: "ziemlich, genug, hoffentlich, leider, irgendwo, niemand, beide, sonst",
    themeEn: "ziemlich, genug, hoffentlich, leider, irgendwo, niemand, beide, sonst",
    descriptionDe: "20 unverzichtbare Alltagswörter (niemand, jemand, überall, mindestens, hoffentlich, sonst), die in fast jedem Hörtext und Lesetext vorkommen.",
    descriptionEn: "20 essential everyday qualifiers, pronouns, and adverbs (niemand, überall, mindestens, sonst, hoffentlich) that appear in almost every B1 test.",
    recommendedMinutes: 12,
    passThreshold: 12,
    questions: [
      dailyItem({
          "num": 1,
          "id": "vd2-01",
          "term": "ziemlich",
          "posDe": "Adverb",
          "sentenceDe": "Die Wohnung war eigentlich schön, aber die Miete war leider ziemlich hoch.",
          "sentenceEn": "The apartment was actually nice, but unfortunately the rent was quite/rather high.",
          "options": [
            [
              "a",
              "quite / fairly",
              "Correct: „ziemlich“ means noticeably / pretty / rather (stronger than „etwas“, softer than „sehr“).",
              "Richtig: „ziemlich“ verstärkt Adjektive („recht / ziemlich teuer / ziemlich müde“)."
            ],
            [
              "b",
              "hardly / barely",
              "Hardly is „kaum“.",
              "Kaum heißt „kaum“."
            ],
            [
              "c",
              "never / not once",
              "Not at all is „gar nicht“.",
              "Gar nicht heißt „gar nicht“."
            ],
            [
              "d",
              "exact / precise",
              "Exact is „genau“.",
              "Exakt heißt „genau“."
            ]
          ],
          "correct": "a",
          "shortDe": "„ziemlich“ = quite / pretty / rather.",
          "shortEn": "“ziemlich” = quite / fairly.",
          "tipDe": "Im Alltag & Hören ständig vor Adjektiven: „ziemlich kalt“, „ziemlich gut“, „ziemlich lange“!",
          "tipEn": "Everyday intensifier: „ziemlich gut / teuer / schwer“ = pretty good / expensive / hard!"
      }),
      dailyItem({
          "num": 2,
          "id": "vd2-02",
          "term": "genug",
          "posDe": "Adverb",
          "sentenceDe": "Haben wir noch genug Milch für das Frühstück morgen früh im Kühlschrank?",
          "sentenceEn": "Do we still have enough milk in the fridge for breakfast tomorrow morning?",
          "options": [
            [
              "a",
              "exact / accurate",
              "Exact is „genau“ (watch „genug“ vs. „genau“!).",
              "Achtung: „genau“ = exact, „genug“ = enough!"
            ],
            [
              "b",
              "enough / sufficient",
              "Correct: „genug“ means as much/many as needed (= enough).",
              "Richtig: „genug“ bedeutet „ausreichend / so viel wie nötig“."
            ],
            [
              "c",
              "almost / nearly",
              "Almost is „fast“.",
              "Beinahe heißt „fast“."
            ],
            [
              "d",
              "excessive / too much",
              "Too much is „zu viel“.",
              "Übermäßig heißt „zu viel“."
            ]
          ],
          "correct": "b",
          "shortDe": "„genug“ = enough (genug Zeit, gut genug).",
          "shortEn": "“genug” = enough.",
          "tipDe": "Wortstellung: vor Nomen („genug Zeit“), aber HINTER Adjektiven („schnell genug“ — wie im Englischen fast enough!).",
          "tipEn": "Word order: „genug Geld“ (before noun) vs. „groß genug“ (after adjective, just like English)!"
      }),
      dailyItem({
          "num": 3,
          "id": "vd2-03",
          "term": "wirklich",
          "posDe": "Adjektiv / Adverb",
          "sentenceDe": "Vielen Dank für das Geschenk, ich habe mich wirklich sehr darüber gefreut!",
          "sentenceEn": "Thank you very much for the gift, I was really very happy about it!",
          "options": [
            [
              "a",
              "effective / working",
              "Effective is „wirksam“.",
              "Wirksam heißt „wirksam“."
            ],
            [
              "b",
              "maybe / possibly",
              "Possibly is „vielleicht“.",
              "Vielleicht heißt „vielleicht“."
            ],
            [
              "c",
              "really / genuinely",
              "Correct: „wirklich“ means truly / really / genuine.",
              "Richtig: „wirklich“ bedeutet „echt / tatsächlich / wirklich sehr“."
            ],
            [
              "d",
              "rarely / barely",
              "Barely is „kaum“.",
              "Kaum heißt „kaum“."
            ]
          ],
          "correct": "c",
          "shortDe": "„wirklich“ = really / truly.",
          "shortEn": "“wirklich” = really / genuinely.",
          "tipDe": "Häufiger Ausruf im Hörverstehen: „Wirklich?!“ (= Really?!) & „ein wirklicher Freund“ (= a true friend)!",
          "tipEn": "Super common reaction in Listening dialogues: „Wirklich?“ = Really?!"
      }),
      dailyItem({
          "num": 4,
          "id": "vd2-04",
          "term": "hoffentlich",
          "posDe": "Adverb",
          "sentenceDe": "Hoffentlich bleibt das Wetter am Wochenende trocken, damit wir grillen können!",
          "sentenceEn": "Hopefully the weather stays dry on the weekend so we can have a barbecue!",
          "options": [
            [
              "a",
              "unfortunately",
              "Sadly is „leider“ (opposite feeling!).",
              "Trauriges Bedauern heißt „leider“."
            ],
            [
              "b",
              "probably",
              "Probably is „wahrscheinlich“.",
              "Vermutlich heißt „wahrscheinlich“."
            ],
            [
              "c",
              "naturally",
              "Of course is „natürlich“.",
              "Selbstverständlich heißt „natürlich“."
            ],
            [
              "d",
              "hopefully",
              "Correct: „hoffentlich“ (from „hoffen“) expresses a wish or hope.",
              "Richtig: „hoffentlich“ drückt einen Wunsch oder eine Hoffnung aus!"
            ]
          ],
          "correct": "d",
          "shortDe": "„hoffentlich“ = hopefully.",
          "shortEn": "“hoffentlich” = hopefully.",
          "tipDe": "Schau auf den Wortstamm: „hoffen“ (= hope) + „-entlich“ -> hopefully! Super für E-Mail-Schlüsse: „Hoffentlich klappt es!“",
          "tipEn": "Spot „hoffen“ (hope) at the start -> hopefully! Great in informal B1 letters."
      }),
      dailyItem({
          "num": 5,
          "id": "vd2-05",
          "term": "leider",
          "posDe": "Adverb",
          "sentenceDe": "Ich kann morgen leider nicht zur Feier kommen, weil ich arbeiten muss.",
          "sentenceEn": "Unfortunately I cannot come to the party tomorrow because I have to work.",
          "options": [
            [
              "a",
              "unfortunately / sadly",
              "Correct: „leider“ expresses polite regret (“unfortunately”). False friend: NOT “leader”!",
              "Richtig: „leider“ drückt Bedauern aus (= bedauerlicherweise / schade)."
            ],
            [
              "b",
              "luckily / fortunately",
              "Luckily is „zum Glück“ (opposite!).",
              "Das Gegenteil heißt „zum Glück“."
            ],
            [
              "c",
              "quietly / softly",
              "Watch out for „leise“ (= quiet) vs. „leider“ (= unfortunately)!",
              "Nicht mit „leise“ (= leise) oder „Leiter“ (= ladder/leader) verwechseln!"
            ],
            [
              "d",
              "later / afterward",
              "Later is „später“.",
              "Später heißt „später“."
            ]
          ],
          "correct": "a",
          "shortDe": "„leider“ = unfortunately / sadly (Gegenteil: zum Glück).",
          "shortEn": "“leider” = unfortunately.",
          "tipDe": "Erste Wort bei Absagen (Lesen/Schreiben/Hören): „Es tut mir leid, ich habe leider keine Zeit!“",
          "tipEn": "Important in True/False Listening: „leider“ often signals a polite refusal or bad news!"
      }),
      dailyItem({
          "num": 6,
          "id": "vd2-06",
          "term": "natürlich",
          "posDe": "Adjektiv / Adverb",
          "sentenceDe": "Kannst du mir morgen kurz beim Tragen helfen? – Ja, natürlich sehr gern!",
          "sentenceEn": "Can you help me carry briefly tomorrow? — Yes, of course / naturally very gladly!",
          "options": [
            [
              "a",
              "suddenly / by chance",
              "By chance is „zufällig“.",
              "Zufällig heißt „zufällig“."
            ],
            [
              "b",
              "of course / naturally",
              "Correct: „natürlich“ (= selbstverständlich / klar) means yes, of course (or natural vs. artificial).",
              "Richtig: Im Gespräch bedeutet „natürlich“ „klar / selbstverständlich“."
            ],
            [
              "c",
              "difficult / tricky",
              "Difficult is „schwierig“.",
              "Schwierig heißt „schwierig“."
            ],
            [
              "d",
              "late / delayed",
              "Late is „spät“.",
              "Spät heißt „spät“."
            ]
          ],
          "correct": "b",
          "shortDe": "„natürlich“ = of course / naturally.",
          "shortEn": "“natürlich” = of course / natural.",
          "tipDe": "Wichtige Synonyme im telc B1 Gespräch: „natürlich“ = „klar“ = „selbstverständlich“ (= of course)!",
          "tipEn": "Dialogue synonyms for “of course”: „natürlich“ ≈ „selbstverständlich“ ≈ „klar“."
      }),
      dailyItem({
          "num": 7,
          "id": "vd2-07",
          "term": "mindestens",
          "posDe": "Adverb",
          "sentenceDe": "Für die Gruppenführung brauchen wir mindestens zehn angemeldete Personen.",
          "sentenceEn": "For the group tour, we need at least ten registered people.",
          "options": [
            [
              "a",
              "at most / maximum",
              "At most is „höchstens“ (exact opposite!).",
              "Das Maximum heißt „höchstens“ (Gegenteil!)."
            ],
            [
              "b",
              "less / even fewer",
              "Fewer is „weniger“.",
              "Weniger heißt „weniger“."
            ],
            [
              "c",
              "at least / minimum",
              "Correct: „mindestens“ sets the lower limit (“not fewer than / at least”).",
              "Richtig: „mindestens“ nennt die Untergrenze („nicht weniger als ...“)."
            ],
            [
              "d",
              "almost / nearly",
              "Nearly is „fast“.",
              "Beinahe heißt „fast“."
            ]
          ],
          "correct": "c",
          "shortDe": "„mindestens“ = at least (Gegenteil: höchstens).",
          "shortEn": "“mindestens” = at least (minimum).",
          "tipDe": "KLASSIKER IN TELC LESEN/HÖREN: „mindestens“ (≥ minimum) vs. „höchstens“ (≤ maximum) — entscheidet oft Richtig/Falsch!",
          "tipEn": "Exam True/False decisive pair: „mindestens“ (at least ≥) vs. „höchstens“ (at most ≤)!"
      }),
      dailyItem({
          "num": 8,
          "id": "vd2-08",
          "term": "höchstens",
          "posDe": "Adverb",
          "sentenceDe": "Die Reparatur Ihres Fahrrads kostet höchstens 30 Euro, wahrscheinlich sogar weniger.",
          "sentenceEn": "Repairing your bicycle will cost at most 30 euros, probably even less.",
          "options": [
            [
              "a",
              "at least / minimum",
              "At least is „mindestens“ (opposite!).",
              "Untergrenze heißt „mindestens“."
            ],
            [
              "b",
              "around / approximately",
              "Approximately is „ungefähr“.",
              "Etwa heißt „ungefähr“."
            ],
            [
              "c",
              "often / usually",
              "Usually is „meistens“.",
              "Meistens heißt „meistens“."
            ],
            [
              "d",
              "at most / maximum",
              "Correct: „höchstens“ (from „hoch“ = high) sets the upper limit (“no more than”).",
              "Richtig: „höchstens“ nennt die Obergrenze („maximal / nicht mehr als“)."
            ]
          ],
          "correct": "d",
          "shortDe": "„höchstens“ = at most / maximum (von „hoch“!).",
          "shortEn": "“höchstens” = at most / at most up to.",
          "tipDe": "Merkhilfe: „HOCH -> höchstens“ = Obergrenze (max)! „MINDEST -> mindestens“ = Untergrenze (min)!",
          "tipEn": "Easy link: „hoch“ (high ceiling) -> „höchstens“ (at most); „minimum“ -> „mindestens“ (at least)."
      }),
      dailyItem({
          "num": 9,
          "id": "vd2-09",
          "term": "irgendwo",
          "posDe": "Adverb",
          "sentenceDe": "Ich habe meinen Regenschirm bestimmt irgendwo im Büro oder in der Bahn vergessen.",
          "sentenceEn": "I must have forgotten my umbrella somewhere in the office or on the train.",
          "options": [
            [
              "a",
              "somewhere",
              "Correct: „irgendwo“ means in some unknown place (“somewhere”).",
              "Richtig: „irgendwo“ bezeichnet einen unbestimmten Ort (= an irgendeinem Platz)."
            ],
            [
              "b",
              "nowhere",
              "Nowhere is „nirgends“ or „nirgendwo“.",
              "Kein Ort heißt „nirgends“."
            ],
            [
              "c",
              "everywhere",
              "Everywhere is „überall“.",
              "An allen Orten heißt „überall“."
            ],
            [
              "d",
              "sometime",
              "Sometime (time!) is „irgendwann“.",
              "Unbekannte Zeit heißt „irgendwann“."
            ]
          ],
          "correct": "a",
          "shortDe": "„irgendwo“ = somewhere (vs. irgendwann = sometime).",
          "shortEn": "“irgendwo” = somewhere.",
          "tipDe": "„irgend-“-Familie: „irgendwo“ (somewhere), „irgendwann“ (sometime), „irgendwie“ (somehow), „irgendjemand“ (someone)!",
          "tipEn": "Smart „irgend-“ pattern: „wo“ -> somewhere, „wann“ -> sometime, „wie“ -> somehow!"
      }),
      dailyItem({
          "num": 10,
          "id": "vd2-10",
          "term": "irgendwann",
          "posDe": "Adverb",
          "sentenceDe": "Ich möchte irgendwann gern einmal eine lange Zugreise durch ganz Europa machen.",
          "sentenceEn": "I would like to take a long train trip across all of Europe sometime / someday.",
          "options": [
            [
              "a",
              "somewhere / anywhere",
              "Place („wo“) is „irgendwo“!",
              "Ort („wo“) heißt „irgendwo“ — „wann“ fragt nach der Zeit!"
            ],
            [
              "b",
              "sometime / someday",
              "Correct: „irgendwann“ refers to an unspecified time in the future or past.",
              "Richtig: „irgendwann“ meint einen unbestimmten Zeitpunkt („eines Tages“)."
            ],
            [
              "c",
              "never / at no time",
              "Never is „nie“.",
              "Nie heißt „nie“."
            ],
            [
              "d",
              "always / anytime",
              "Always is „immer“.",
              "Immer heißt „immer“."
            ]
          ],
          "correct": "b",
          "shortDe": "„irgendwann“ = sometime / someday (wann = Zeit!).",
          "shortEn": "“irgendwann” = sometime / one day.",
          "tipDe": "Achte auf das Fragewort am Ende: „irgendWANN“ (time!) vs. „irgendWO“ (place!) vs. „irgendWIE“ (manner!).",
          "tipEn": "Look at the question word at the end: „wann“ = time -> sometime!"
      }),
      dailyItem({
          "num": 11,
          "id": "vd2-11",
          "term": "überall",
          "posDe": "Adverb",
          "sentenceDe": "Mit diesem Ticket können Sie in der ganzen Stadt überall kostenlos parken.",
          "sentenceEn": "With this ticket you can park for free everywhere across the whole city.",
          "options": [
            [
              "a",
              "nowhere",
              "Nowhere is „nirgends“.",
              "Nirgendwo heißt „nirgends“."
            ],
            [
              "b",
              "especially",
              "Watch out: „vor allem“ = above all/especially! „überall“ = everywhere (spatial)!",
              "Falle! „vor allem“ = above all/especially, „überall“ = in every place!"
            ],
            [
              "c",
              "everywhere",
              "Correct: „überall“ means in all places / everywhere.",
              "Richtig: „überall“ bedeutet „an jedem Ort / allerorts“."
            ],
            [
              "d",
              "outside",
              "Outdoors is „draußen“.",
              "Draußen heißt „draußen“."
            ]
          ],
          "correct": "c",
          "shortDe": "„überall“ = everywhere (Gegenteil: nirgends).",
          "shortEn": "“überall” = everywhere.",
          "tipDe": "Gegenteil-Paar für Lesen & Hören: „überall“ (everywhere) vs. „nirgends / nirgendwo“ (nowhere)!",
          "tipEn": "Clean opposite pair: „überall“ (everywhere) vs. „nirgends“ (nowhere)."
      }),
      dailyItem({
          "num": 12,
          "id": "vd2-12",
          "term": "nirgends",
          "posDe": "Adverb",
          "sentenceDe": "Ich habe schon im ganzen Haus gesucht, aber meine Brille ist nirgends zu finden.",
          "sentenceEn": "I already searched the whole house, but my glasses are nowhere to be found.",
          "options": [
            [
              "a",
              "never / at no time",
              "Never is „nie“ or „niemals“.",
              "Zeitlich „nie“ heißt „niemals“."
            ],
            [
              "b",
              "nobody / no person",
              "Nobody is „niemand“ (or „keiner“).",
              "Keine Person heißt „niemand“."
            ],
            [
              "c",
              "almost / very nearly",
              "Nearly is „fast“.",
              "Beinahe heißt „fast“."
            ],
            [
              "d",
              "nowhere / in no place",
              "Correct: „nirgends“ (or „nirgendwo“) means in no place / nowhere.",
              "Richtig: „nirgends“ bedeutet „an keinem einzigen Ort“!"
            ]
          ],
          "correct": "d",
          "shortDe": "„nirgends“ = nowhere (an keinem Ort).",
          "shortEn": "“nirgends” = nowhere.",
          "tipDe": "Alle „ni-“ Wörter auseinanderhalten: „nie“ (never), „niemand“ (nobody), „nichts“ (nothing), „nirgends“ (nowhere)!",
          "tipEn": "Master all 4 „ni-“ negatives: „nie“ (never), „niemand“ (nobody), „nichts“ (nothing), „nirgends“ (nowhere)!"
      }),
      dailyItem({
          "num": 13,
          "id": "vd2-13",
          "term": "niemand",
          "posDe": "Pronomen",
          "sentenceDe": "Es hat geklingelt, aber als ich die Tür öffnete, stand leider niemand davor.",
          "sentenceEn": "The doorbell rang, but when I opened the door, unfortunately nobody/no one was standing outside.",
          "options": [
            [
              "a",
              "nobody / no one",
              "Correct: „niemand“ (opposite of „jemand“) means no person.",
              "Richtig: „niemand“ heißt „keine einzige Person“ (Dativ: niemandem, Akk.: niemanden)."
            ],
            [
              "b",
              "someone / anyone",
              "Someone is „jemand“ (opposite!).",
              "Eine unbekannte Person heißt „jemand“."
            ],
            [
              "c",
              "nothing / none",
              "Nothing (things) is „nichts“; for people use „niemand“!",
              "Für Sachen gilt „nichts“, für Personen „niemand“!"
            ],
            [
              "d",
              "everyone / everybody",
              "Everyone is „jeder“ or „alle“.",
              "Alle Personen heißt „alle“ / „jeder“."
            ]
          ],
          "correct": "a",
          "shortDe": "„niemand“ = nobody / no one (Gegenteil: jemand).",
          "shortEn": "“niemand” = nobody / no one.",
          "tipDe": "Reimpaar zum Merken: „JEmand“ (somebody) vs. „NIEmand“ (nobody)! Steht immer mit Singular-Verb (`niemand ist da`).",
          "tipEn": "Easy rhyme: „jemand“ (someone) vs. „niemand“ (no one) — both always take singular verbs!"
      }),
      dailyItem({
          "num": 14,
          "id": "vd2-14",
          "term": "jemand",
          "posDe": "Pronomen",
          "sentenceDe": "Weiß hier vielleicht jemand, wann der nächste Bus in Richtung Innenstadt fährt?",
          "sentenceEn": "Does anyone/someone here perhaps know when the next bus toward the city center leaves?",
          "options": [
            [
              "a",
              "nobody / no one",
              "Nobody is „niemand“ (opposite!).",
              "Das Gegenteil heißt „niemand“."
            ],
            [
              "b",
              "someone / anybody",
              "Correct: „jemand“ refers to an unspecified person (“someone / anybody”).",
              "Richtig: „jemand“ steht für eine nicht genannte Person („irgendeine Person“)."
            ],
            [
              "c",
              "everyone / each",
              "Everyone is „jeder“.",
              "Alle einzeln heißt „jeder“."
            ],
            [
              "d",
              "something / anything",
              "Something (a thing) is „etwas“.",
              "Für Sachen sagt man „etwas“."
            ]
          ],
          "correct": "b",
          "shortDe": "„jemand“ = someone / anybody (Singular-Verb!).",
          "shortEn": "“jemand” = someone / anyone.",
          "tipDe": "Unterscheide: „jemand“ (= someone — Person) vs. „etwas“ (= something — Sache)!",
          "tipEn": "People vs. Things: „jemand“ (someone) vs. „etwas“ (something)."
      }),
      dailyItem({
          "num": 15,
          "id": "vd2-15",
          "term": "etwas",
          "posDe": "Pronomen / Adverb",
          "sentenceDe": "Möchtest du vor der Abfahrt noch etwas trinken oder eine Kleinigkeit essen?",
          "sentenceEn": "Would you like to drink something or eat a little bite before departure?",
          "options": [
            [
              "a",
              "nothing / none",
              "Nothing is „nichts“ (opposite!).",
              "Das Gegenteil heißt „nichts“."
            ],
            [
              "b",
              "everything / all",
              "Everything is „alles“.",
              "Alles heißt „alles“."
            ],
            [
              "c",
              "something / a bit",
              "Correct: „etwas“ means something (“etwas essen”) or slightly/a little (“etwas teurer” = slightly more expensive).",
              "Richtig: „etwas“ bedeutet „irgendeine Sache“ oder vor Adjektiven „ein bisschen“ (z. B. etwas teurer)."
            ],
            [
              "d",
              "someone / anyone",
              "Someone is „jemand“.",
              "Personen heißen „jemand“."
            ]
          ],
          "correct": "c",
          "shortDe": "„etwas“ = something / a bit (z. B. etwas größer = a bit bigger).",
          "shortEn": "“etwas” = something / slightly.",
          "tipDe": "In telc Lesen Teil 2 steht oft „etwas teurer / etwas besser“ = slightly more expensive / better!",
          "tipEn": "Two major uses: „etwas zu essen“ (something to eat) AND „etwas billiger“ (a little cheaper)."
      }),
      dailyItem({
          "num": 16,
          "id": "vd2-16",
          "term": "nichts",
          "posDe": "Pronomen",
          "sentenceDe": "Danke für die Nachfrage, aber ich brauche im Moment nichts – mir fehlt nichts.",
          "sentenceEn": "Thanks for asking, but I don’t need anything / I need nothing right now.",
          "options": [
            [
              "a",
              "never / not ever",
              "Time „never“ is „nie“.",
              "Zeitlich heißt „nie“."
            ],
            [
              "b",
              "nobody / no one",
              "Person „nobody“ is „niemand“.",
              "Für Personen heißt es „niemand“."
            ],
            [
              "c",
              "not even / merely",
              "Only is „nur“.",
              "Nur heißt „nur“."
            ],
            [
              "d",
              "nothing / none",
              "Correct: „nichts“ means nothing / zero things (Gegenteil: alles).",
              "Richtig: „nichts“ (immer mit -s!) bedeutet „keine einzige Sache“ (vs. „nicht“ = not!)."
            ]
          ],
          "correct": "d",
          "shortDe": "„nichts“ = nothing (nicht vergessen: -s am Ende vs. „nicht“ = not!).",
          "shortEn": "“nichts” = nothing (vs. „nicht“ = not).",
          "tipDe": "Achte beim Schreiben auf das -s! „nicht“ = not; „nichtS“ = nothing (`Das macht nichts!` = Never mind!).",
          "tipEn": "Keep that `-s` sharp: „nicht“ = not vs. „nichts“ = nothing („Das macht nichts“ = No problem)!"
      }),
      dailyItem({
          "num": 17,
          "id": "vd2-17",
          "term": "beide",
          "posDe": "Pronomen / Artikelwort",
          "sentenceDe": "Ich habe zwei Angebote bekommen – beide Firmen bezahlen gut und liegen sehr zentral.",
          "sentenceEn": "I got two offers — both companies pay well and are very centrally located.",
          "options": [
            [
              "a",
              "both",
              "Correct: „beide“ refers to two people or things together (“both”).",
              "Richtig: „beide“ bezeichnet genau zwei Personen oder Dinge zusammen (immer Plural!)."
            ],
            [
              "b",
              "either",
              "Either one is „eines von beiden“.",
              "Nur eines heißt „eines von beiden“."
            ],
            [
              "c",
              "neither",
              "Neither is „keines von beiden“.",
              "Gar keins heißt „keines von beiden“."
            ],
            [
              "d",
              "several",
              "Look carefully! „beide“ (both) vs. „bleiben“ (stay)!",
              "Keine Verwechslung mit Verben — „beide“ = 2 Stück / both!"
            ]
          ],
          "correct": "a",
          "shortDe": "„beide“ = both (immer Plural-Verb!).",
          "shortEn": "“beide” = both.",
          "tipDe": "Wichtiger Ausdruck in telc Sprechen/Lesen: „alle beide“ (both of them), „wir beide“ (the two of us)!",
          "tipEn": "Useful phrases: „wir beide“ (both of us), „beide Möglichkeiten“ (both options)."
      }),
      dailyItem({
          "num": 18,
          "id": "vd2-18",
          "term": "außer",
          "posDe": "Präposition / Konjunktion",
          "sentenceDe": "Unser Geschäft hat jeden Tag bis 19 Uhr geöffnet, außer sonntags und an Feiertagen.",
          "sentenceEn": "Our shop is open every day until 7 p.m., except on Sundays and public holidays.",
          "options": [
            [
              "a",
              "moreover / besides",
              "Watch out! „außerdem“ = moreover/besides, whereas „außer“ alone = except (for)!",
              "Große Falle! „außerDEM“ = außerdem/zusätzlich, aber „außer“ allein = außer/ausgenommen!"
            ],
            [
              "b",
              "except / apart from",
              "Correct: „außer (+ Dativ)“ excludes an item or group (“except / apart from”).",
              "Richtig: „außer“ schließt etwas aus („alle außer mir“ = everyone except me)!"
            ],
            [
              "c",
              "inside / within",
              "Inside is „innerhalb“.",
              "Drinnen heißt „innerhalb“."
            ],
            [
              "d",
              "instead of / rather",
              "Instead of is „statt“.",
              "Stattdessen heißt „statt“."
            ]
          ],
          "correct": "b",
          "shortDe": "„außer (+ Dativ)“ = except (vs. außerdem = besides/moreover!).",
          "shortEn": "“außer” = except for (vs. „außerdem“ = moreover).",
          "tipDe": "Steht auf fast jedem Ladenschild im telc Leseverstehen: „täglich geöffnet, außer montags“ (= closed Mondays)!",
          "tipEn": "Key exception word on opening-hours signs: „außer“ = except (don’t mix with „außerdem“ = moreover)!"
      }),
      dailyItem({
          "num": 19,
          "id": "vd2-19",
          "term": "sonst",
          "posDe": "Adverb / Konjunktion",
          "sentenceDe": "Wir müssen jetzt schnell zum Gleis gehen, sonst verpassen wir den Anschlusszug!",
          "sentenceEn": "We have to go to the platform quickly now, otherwise we’ll miss the connecting train!",
          "options": [
            [
              "a",
              "therefore / thus",
              "Therefore is „deshalb“.",
              "Als Folge heißt „deshalb“."
            ],
            [
              "b",
              "earlier / before",
              "Earlier is „vorher“.",
              "Zuvor heißt „vorher“."
            ],
            [
              "c",
              "otherwise / or else",
              "Correct: „sonst“ warns of a negative consequence (“otherwise / or else”) or asks “Was noch / sonst noch etwas?” (“anything else?”).",
              "Richtig: „sonst“ bedeutet „andernfalls“ oder in Fragen „darüber hinaus noch“ („Sonst noch etwas?“)."
            ],
            [
              "d",
              "rarely / never",
              "Rarely is „selten“.",
              "Selten heißt „selten“."
            ]
          ],
          "correct": "c",
          "shortDe": "„sonst“ = otherwise / or else (oder: else -> Sonst noch etwas?).",
          "shortEn": "“sonst” = otherwise / or else.",
          "tipDe": "Zwei superschnelle Alltagshits: „Beeil dich, SONST kommen wir zu spät!“ & an der Kasse: „Sonst noch etwas?“ (= Anything else?)!",
          "tipEn": "Two must-know uses: „sonst“ = otherwise („Hurry up, otherwise...“), AND „Sonst noch etwas?“ = Anything else?"
      }),
      dailyItem({
          "num": 20,
          "id": "vd2-20",
          "term": "ebenfalls",
          "posDe": "Adverb",
          "sentenceDe": "Ich wünsche Ihnen ein schönes Wochenende! – Vielen Dank, Ihnen ebenfalls!",
          "sentenceEn": "I wish you a nice weekend! — Thank you very much, likewise / you too!",
          "options": [
            [
              "a",
              "nevertheless / yet",
              "However is „trotzdem“.",
              "Dennoch heißt „trotzdem“."
            ],
            [
              "b",
              "never / not at all",
              "Never is „niemals“.",
              "Niemals heißt „niemals“."
            ],
            [
              "c",
              "rarely / only once",
              "Only once is „einmal“.",
              "Einmal heißt „einmal“."
            ],
            [
              "d",
              "likewise / you too",
              "Correct: „ebenfalls“ (= auch / gleichfalls) is the polite way to say “same to you / also”.",
              "Richtig: „ebenfalls“ bedeutet „auch / ebenso / danke gleichfalls!“."
            ]
          ],
          "correct": "d",
          "shortDe": "„ebenfalls“ = also / likewise / same to you.",
          "shortEn": "“ebenfalls” = likewise / also / you too.",
          "tipDe": "Höflichste Antwort auf Wünsche in Deutschland: „Schönen Feierabend!“ -> „Danke, ebenfalls!“ (= Thanks, you too!).",
          "tipEn": "Standard polite reply in Germany: „Schönes Wochenende!“ -> „Danke, ebenfalls!“ (= You too!)."
      }),
    ],
  },
  {
    id: "vocab-daily-03",
    orderNumber: 23,
    cefrLevel: "B1",
    testType: "daily_everyday",
    titleDe: "Alltagswörter 3 · Wichtige Alltagsverben (ver- / er- / be-)",
    titleEn: "Daily Words 3 · Core Everyday Verbs (ver- / er- / be-)",
    themeDe: "versuchen, vergessen, verlieren, versprechen, erklären, erleben, behalten, passieren",
    themeEn: "versuchen, vergessen, verlieren, versprechen, erklären, erleben, behalten, passieren",
    descriptionDe: "20 super häufige Verben mit den Vorsilben ver-, er-, be- und -ieren, die man im Alltag und in jedem telc B1 Text ständig braucht.",
    descriptionEn: "20 essential everyday ver-, er-, be-, and -ieren verbs that appear constantly in B1 listening, reading, and speaking.",
    recommendedMinutes: 12,
    passThreshold: 12,
    questions: [
      dailyItem({
          "num": 1,
          "id": "vd3-01",
          "term": "versuchen",
          "posDe": "Verb",
          "sentenceDe": "Ich weiß nicht, ob die Tür aufgeht, aber wir können es einfach mal versuchen.",
          "sentenceEn": "I don’t know whether the door opens, but we can just try / give it a try.",
          "options": [
            [
              "a",
              "to try / attempt",
              "Correct: „versuchen“ (der Versuch = attempt) means to try doing something.",
              "Richtig: „versuchen“ bedeutet „ausprobieren / sich bemühen, etwas zu schaffen“."
            ],
            [
              "b",
              "to search / seek",
              "Watch out: „suchen“ (without ver-) = look for; „versuchen“ = try! „besuchen“ = visit!",
              "Präfix-Falle! „suchen“ = search, „besuchen“ = visit, „versuchen“ = try!"
            ],
            [
              "c",
              "to examine / check",
              "To examine medically is „untersuchen“.",
              "Prüfen heißt „untersuchen“."
            ],
            [
              "d",
              "to visit / call on",
              "Visit is „besuchen“.",
              "Freunde besuchen heißt „besuchen“."
            ]
          ],
          "correct": "a",
          "shortDe": "„versuchen“ = to try (vs. suchen = search / besuchen = visit).",
          "shortEn": "“versuchen” = to try / attempt.",
          "tipDe": "Merke die ganze „-suchen“-Familie: suchen (look for), besuchen (visit), versuchen (try), untersuchen (examine)!",
          "tipEn": "Master the „-suchen“ family: „suchen“ (search), „besuchen“ (visit), „versuchen“ (try), „untersuchen“ (examine)."
      }),
      dailyItem({
          "num": 2,
          "id": "vd3-02",
          "term": "vergessen",
          "posDe": "Verb",
          "sentenceDe": "Oh nein, ich habe schon wieder meinen Hausschlüssel auf dem Küchentisch vergessen!",
          "sentenceEn": "Oh no, I forgot my house key on the kitchen table again!",
          "options": [
            [
              "a",
              "to dine",
              "„essen“ = eat; „vergessen“ = forget! (Same irregular pattern: vergisst, vergaß, hat vergessen!)",
              "Nicht wegen „-essen“ verwechseln: „vergessen“ = nicht mehr dran denken!"
            ],
            [
              "b",
              "to forget",
              "Correct: „vergessen“ (vergisst · vergaß · hat vergessen) means to forget something.",
              "Richtig: „vergessen“ bedeutet „nicht daran denken / aus dem Gedächtnis verlieren“."
            ],
            [
              "c",
              "to remember",
              "Remember is „sich erinnern“ (opposite!).",
              "Sich besinnen heißt „sich erinnern“."
            ],
            [
              "d",
              "to misplace",
              "Lose is „verlieren“.",
              "Verlegen/verlieren heißt „verlieren“."
            ]
          ],
          "correct": "b",
          "shortDe": "„vergessen“ = to forget (vergisst · vergaß · vergessen).",
          "shortEn": "“vergessen” = to forget.",
          "tipDe": "Unregelmäßige Formen merken: er vergisst, er vergaß, er hat vergessen (wie „essen“, kein „ge-“ im Partizip II)!",
          "tipEn": "Irregular verb forms: „du vergisst“, past „vergaß“, Partizip II „hat vergessen“ (NO „ge-“ because of „ver-“!)."
      }),
      dailyItem({
          "num": 3,
          "id": "vd3-03",
          "term": "verlieren",
          "posDe": "Verb",
          "sentenceDe": "Unser Fußballverein hat das Spiel am Sonntag leider knapp mit 1:2 verloren.",
          "sentenceEn": "Unfortunately our soccer club narrowly lost the match 1–2 on Sunday.",
          "options": [
            [
              "a",
              "to find / discover",
              "Find is „finden“.",
              "Entdecken heißt „finden“."
            ],
            [
              "b",
              "to lend / borrow",
              "Lend is „verleihen“.",
              "Ausborgen heißt „verleihen“."
            ],
            [
              "c",
              "to lose / misplace",
              "Correct: „verlieren“ (verlor · hat verloren) means to lose keys, money, time, or a game.",
              "Richtig: „verlieren“ heißt „etwas verlegen/nicht mehr haben“ oder „ein Spiel nicht gewinnen“."
            ],
            [
              "d",
              "to win / triumph",
              "Win is „gewinnen“ (opposite!).",
              "Siegen heißt „gewinnen“."
            ]
          ],
          "correct": "c",
          "shortDe": "„verlieren“ = to lose (verlor · hat verloren).",
          "shortEn": "“verlieren” = to lose.",
          "tipDe": "Gegensatzpaar mit Stammformen: „gewinnen (gewann · gewonnen)“ vs. „verlieren (verlor · verloren)“!",
          "tipEn": "Clean opposite pair: „verlieren (verlor · verloren)“ = lose vs. „gewinnen (gewann · gewonnen)“ = win!"
      }),
      dailyItem({
          "num": 4,
          "id": "vd3-04",
          "term": "versprechen",
          "posDe": "Verb",
          "sentenceDe": "Ich verspreche dir, dass ich nächstes Mal bestimmt pünktlich zum Treffen komme!",
          "sentenceEn": "I promise you that next time I will definitely arrive on time for the meeting!",
          "options": [
            [
              "a",
              "to discuss",
              "To discuss is „besprechen“ (note „be-“ vs. „ver-“!).",
              "Über etwas reden heißt „besprechen“ (mit „be-“)!"
            ],
            [
              "b",
              "to argue",
              "Note: reflexive „sich versprechen“ = make a slip of the tongue; normal „versprechen“ = promise!",
              "„etwas versprechen“ = ein Versprechen geben (nur „sich versprechen“ = falsch sagen)."
            ],
            [
              "c",
              "to explain",
              "Explain is „erklären“.",
              "Deutlich machen heißt „erklären“."
            ],
            [
              "d",
              "to promise",
              "Correct: „jemandem etwas versprechen“ (verspricht · versprach · hat versprochen) = to promise.",
              "Richtig: „versprechen“ bedeutet „fest zusagen, dass man etwas tut“ (das Versprechen)."
            ]
          ],
          "correct": "d",
          "shortDe": "„versprechen“ = to promise (verspricht · versprach · versprochen).",
          "shortEn": "“versprechen” = to promise.",
          "tipDe": "Wichtige Verben auf „-sprechen“: sprechen (speak), besprechen (discuss), versprechen (promise), entsprechen (correspond to)!",
          "tipEn": "Irregular „-sprechen“ family: „du versprichst“, „versprach“, „hat versprochen“."
      }),
      dailyItem({
          "num": 5,
          "id": "vd3-05",
          "term": "verstehen",
          "posDe": "Verb",
          "sentenceDe": "Könnten Sie den letzten Satz bitte noch einmal langsamer wiederholen? Ich habe nicht alles verstanden.",
          "sentenceEn": "Could you please repeat the last sentence more slowly? I didn’t understand everything.",
          "options": [
            [
              "a",
              "to understand / get along",
              "Correct: „verstehen“ (verstand · hat verstanden) = understand (or „sich gut mit jemandem verstehen“ = get along well!).",
              "Richtig: „verstehen“ = etwas begreifen / hören können (und „sich mit jemandem gut verstehen“)."
            ],
            [
              "b",
              "to stand / wait outside",
              "Wait: „stehen“ = stand; „verstehen“ = understand!",
              "Nicht wörtlich nehmen: „ver-stehen“ = begreifen/kapieren!"
            ],
            [
              "c",
              "to forgive / excuse",
              "Forgive is „verzeihen“.",
              "Entschuldigen heißt „verzeihen“."
            ],
            [
              "d",
              "to move / change place",
              "Move is „umziehen“.",
              "Wechseln heißt „umziehen“."
            ]
          ],
          "correct": "a",
          "shortDe": "„verstehen“ = to understand (verstand · hat verstanden).",
          "shortEn": "“verstehen” = to understand (or „sich verstehen“ = get along).",
          "tipDe": "Zwei zentrale Bedeutungen: „Deutsch verstehen“ (understand) & „Wir verstehen uns gut“ (we get along well)!",
          "tipEn": "Stammformen: „verstehen · verstand · hat verstanden“ (just like „stehen · stand · gestanden“, minus `ge-`)!"
      }),
      dailyItem({
          "num": 6,
          "id": "vd3-06",
          "term": "vergleichen",
          "posDe": "Verb",
          "sentenceDe": "Bevor man ein neues Handy kauft, sollte man die Preise in verschiedenen Geschäften vergleichen.",
          "sentenceEn": "Before buying a new phone, one should compare the prices in different stores.",
          "options": [
            [
              "a",
              "to balance",
              "To pay is „bezahlen“.",
              "Zahlen heißt „bezahlen“."
            ],
            [
              "b",
              "to compare",
              "Correct: „vergleichen (mit + Dativ)“ (verglich · hat verglichen) = compare two options.",
              "Richtig: „vergleichen“ bedeutet Unterschiede und Gemeinsamkeiten prüfen (der Vergleich)."
            ],
            [
              "c",
              "to forget",
              "Forget is „vergessen“.",
              "Vergessen heißt „vergessen“."
            ],
            [
              "d",
              "to copy",
              "Copy is „kopieren“.",
              "Nachmachen heißt „kopieren“."
            ]
          ],
          "correct": "b",
          "shortDe": "„vergleichen“ = to compare (verglich · hat verglichen).",
          "shortEn": "“vergleichen” = to compare.",
          "tipDe": "Steht oft in B1-Verbrauchertipps & Sprechen Teil 2: „Preise / Angebote / Länder vergleichen“!",
          "tipEn": "Irregular past: „vergleichen · verglich · hat verglichen“. Noun: „der Vergleich“ (comparison)."
      }),
      dailyItem({
          "num": 7,
          "id": "vd3-07",
          "term": "erklären",
          "posDe": "Verb",
          "sentenceDe": "Unsere Lehrerin hat diese schwierige Grammatikregel mit vielen Beispielen ganz einfach erklärt.",
          "sentenceEn": "Our teacher explained this difficult grammar rule very simply using many examples.",
          "options": [
            [
              "a",
              "to learn / study",
              "To study/learn is „lernen“.",
              "Lernen heißt „lernen“."
            ],
            [
              "b",
              "to argue / complain",
              "To argue is „sich streiten“.",
              "Streiten heißt „sich streiten“."
            ],
            [
              "c",
              "to explain / clarify",
              "Correct: „erklären“ (erklärte · hat erklärt) means to explain clearly („die Erklärung“).",
              "Richtig: „erklären“ = etwas so beschreiben, dass andere es verstehen."
            ],
            [
              "d",
              "to erase / delete",
              "To delete is „löschen“.",
              "Entfernen heißt „löschen“."
            ]
          ],
          "correct": "c",
          "shortDe": "„erklären“ = to explain (die Erklärung = explanation).",
          "shortEn": "“erklären” = to explain.",
          "tipDe": "Erkenne „klar“ (= clear) inside „er-klär-en“ -> make clear = explain!",
          "tipEn": "Look inside the word: „klar“ (clear) -> „erklären“ = to make clear / explain!"
      }),
      dailyItem({
          "num": 8,
          "id": "vd3-08",
          "term": "erzählen",
          "posDe": "Verb",
          "sentenceDe": "Erzähl mir doch morgen beim Mittagessen genau, wie dein erster Arbeitstag war!",
          "sentenceEn": "Tell me all about how your first day at work was tomorrow at lunch!",
          "options": [
            [
              "a",
              "to count / calculate",
              "Notice the difference: „zählen“ = count; „er-zählen“ = tell (a story/news)!",
              "Vorsicht: „zählen“ = count numbers, „er-zählen“ = berichten/eine Geschichte sagen!"
            ],
            [
              "b",
              "to pay / transfer",
              "To pay is „bezahlen“ (note „be-“ vs. „er-“!).",
              "Geld geben heißt „bezahlen“ (mit „be-“)!"
            ],
            [
              "c",
              "to ask / inquire",
              "To ask is „fragen“.",
              "Fragen heißt „fragen“."
            ],
            [
              "d",
              "to tell / narrate",
              "Correct: „erzählen“ means to tell someone about an experience, story, or day.",
              "Richtig: „erzählen“ heißt „von einem Erlebnis oder einer Geschichte berichten“ (die Erzählung)."
            ]
          ],
          "correct": "d",
          "shortDe": "„erzählen“ = to tell (vs. zählen = count / bezahlen = pay).",
          "shortEn": "“erzählen” = to tell / narrate.",
          "tipDe": "Großartiges „-zählen/-zahlen“-Trio: zählen (count), bezahlen (pay), erzählen (tell)!",
          "tipEn": "Essential trio: „zählen“ (count), „bezahlen“ (pay), „erzählen“ (tell/recount)!"
      }),
      dailyItem({
          "num": 9,
          "id": "vd3-09",
          "term": "erkennen",
          "posDe": "Verb",
          "sentenceDe": "Mit ihrer neuen Brille und kurzen Haaren habe ich meine alte Schulfreundin kaum erkannt!",
          "sentenceEn": "With her new glasses and short hair, I barely recognized my old school friend!",
          "options": [
            [
              "a",
              "to recognize / realize",
              "Correct: „erkennen“ (erkannte · hat erkannt) means to recognize someone or realize a fact.",
              "Richtig: „erkennen“ bedeutet „jemanden wiedererkennen“ oder „etwas klar bemerken“."
            ],
            [
              "b",
              "to explain / describe",
              "Explain is „erklären“.",
              "Deutlich machen heißt „erklären“."
            ],
            [
              "c",
              "to remember / remind",
              "Remember is „sich erinnern“.",
              "Zurückdenken heißt „sich erinnern“."
            ],
            [
              "d",
              "to meet / get to know",
              "Meet for the first time is „kennenlernen“.",
              "Neu kennen heißt „kennenlernen“."
            ]
          ],
          "correct": "a",
          "shortDe": "„erkennen“ = to recognize / realize (erkannte · hat erkannt).",
          "shortEn": "“erkennen” = to recognize / realize.",
          "tipDe": "Unregelmäßig wie „kennen“: erkannte · hat erkannt! (kennen = know, kennenlernen = meet, erkennen = recognize).",
          "tipEn": "Same irregular past as „kennen“: „erkannte · hat erkannt“!"
      }),
      dailyItem({
          "num": 10,
          "id": "vd3-10",
          "term": "erleben",
          "posDe": "Verb",
          "sentenceDe": "Auf unserer Rundreise durch Süddeutschland haben wir viele tolle Dinge erlebt.",
          "sentenceEn": "On our tour through southern Germany, we experienced many great things.",
          "options": [
            [
              "a",
              "to survive / stay alive",
              "Survive is „überleben“.",
              "Durchkommen heißt „überleben“."
            ],
            [
              "b",
              "to experience / witness",
              "Correct: „erleben“ means to actively experience an event, trip, or adventure („das Erlebnis“).",
              "Richtig: „erleben“ bedeutet, selbst etwas Spannendes, Schönes oder Besonderes mitzumachen."
            ],
            [
              "c",
              "to earn / work hard",
              "Work is „arbeiten“.",
              "Jobben heißt „arbeiten“."
            ],
            [
              "d",
              "to settle / complete",
              "Finish/do errands is „erledigen“ (watch „erleben“ vs. „erledigen“!).",
              "Nicht verwechseln: „erledigen“ = Aufgaben machen, „erleben“ = Erfahrungen machen!"
            ]
          ],
          "correct": "b",
          "shortDe": "„erleben“ = to experience (das Erlebnis = experience).",
          "shortEn": "“erleben” = to experience.",
          "tipDe": "Kommt von „leben“ (live) -> „etwas er-leben“ = live through something = experience it!",
          "tipEn": "Spot „leben“ (live) inside „erleben“ -> to live through / experience („ein tolles Erlebnis“)."
      }),
      dailyItem({
          "num": 11,
          "id": "vd3-11",
          "term": "behalten",
          "posDe": "Verb",
          "sentenceDe": "Den Rest des Wechselgeldes können Sie gern als kleines Trinkgeld behalten.",
          "sentenceEn": "You are welcome to keep the rest of the change as a small tip.",
          "options": [
            [
              "a",
              "to stop / pause",
              "Stop is „anhalten“.",
              "Stoppen heißt „anhalten“."
            ],
            [
              "b",
              "to hold / carry",
              "Hold in your hand is „halten“.",
              "Festhalten heißt „halten“."
            ],
            [
              "c",
              "to keep / retain",
              "Correct: „behalten“ (behält · behielt · hat behalten) means to keep something (not give back).",
              "Richtig: „behalten“ heißt „etwas nicht zurückgeben / für sich nehmen“ (oder „im Kopf behalten“)."
            ],
            [
              "d",
              "to claim / state",
              "Claim is „behaupten“ (watch „behalten“ vs. „behaupten“!).",
              "Nicht mit „behaupten“ (= claim) verwechseln!"
            ]
          ],
          "correct": "c",
          "shortDe": "„behalten“ = to keep / retain (behält · behielt · behalten).",
          "shortEn": "“behalten” = to keep.",
          "tipDe": "Standardphrase in Läden/Restaurants: „Das können Sie behalten!“ (= You can keep it!) und „im Kopf behalten“ (= keep in mind).",
          "tipEn": "Follows „halten“: „du behältst“, „behielt“, „hat behalten“ (no „ge-“!)."
      }),
      dailyItem({
          "num": 12,
          "id": "vd3-12",
          "term": "besuchen",
          "posDe": "Verb",
          "sentenceDe": "Am Wochenende besuchen wir meine Großeltern auf dem Land und bleiben bis Sonntagabend.",
          "sentenceEn": "On the weekend we are visiting my grandparents in the countryside and staying until Sunday evening.",
          "options": [
            [
              "a",
              "to look for / seek",
              "Look for is „suchen“.",
              "Etwas suchen heißt „suchen“."
            ],
            [
              "b",
              "to try / attempt",
              "Try is „versuchen“.",
              "Probieren heißt „versuchen“."
            ],
            [
              "c",
              "to invite / ask",
              "Invite is „einladen“.",
              "Bitten zu kommen heißt „einladen“."
            ],
            [
              "d",
              "to visit / attend",
              "Correct: „besuchen“ means to visit people or attend a course/school/museum („der Besuch“).",
              "Richtig: „besuchen“ = jemanden treffen gehen oder regelmäßig an einem Kurs teilnehmen."
            ]
          ],
          "correct": "d",
          "shortDe": "„besuchen“ = to visit (people) / attend (a course).",
          "shortEn": "“besuchen” = to visit (someone) / attend (a class).",
          "tipDe": "Wird auch für Schule/Kurse benutzt: „Ich besuche seit Januar einen Deutschkurs“ (= I am attending a German course)!",
          "tipEn": "Two major uses: „Oma besuchen“ (visit grandma) AND „einen Kurs besuchen“ (attend a course)!"
      }),
      dailyItem({
          "num": 13,
          "id": "vd3-13",
          "term": "benutzen",
          "posDe": "Verb",
          "sentenceDe": "Im Prüfungsraum dürfen Sie kein Wörterbuch und kein Handy benutzen.",
          "sentenceEn": "In the exam room you may not use a dictionary or a mobile phone.",
          "options": [
            [
              "a",
              "to use / make use of",
              "Correct: „benutzen“ (like „nutzen“ / „verwenden“) means to use an object, tool, or transport.",
              "Richtig: „benutzen“ bedeutet „ein Gerät, Hilfsmittel oder Verkehrsmittel verwenden“."
            ],
            [
              "b",
              "to clean / wipe",
              "Clean is „putzen“!",
              "Vorsicht vor „putzen“ (= saubermachen)!"
            ],
            [
              "c",
              "to protect / guard",
              "Protect is „schützen“.",
              "Bewahren heißt „schützen“."
            ],
            [
              "d",
              "to need / require",
              "Need is „brauchen“.",
              "Nötig haben heißt „brauchen“."
            ]
          ],
          "correct": "a",
          "shortDe": "„benutzen“ = to use (vs. brauchen = need / putzen = clean).",
          "shortEn": "“benutzen” = to use.",
          "tipDe": "Klares Trio beim B1-Sprechen: „brauchen“ (need), „benutzen“ (use), „putzen“ (clean)!",
          "tipEn": "Keep clear: „brauchen“ = to need vs. „benutzen“ = to use vs. „putzen“ = to clean."
      }),
      dailyItem({
          "num": 14,
          "id": "vd3-14",
          "term": "bestellen",
          "posDe": "Verb",
          "sentenceDe": "Wir möchten erst noch die Getränke bestellen, bevor wir das Hauptgericht wählen.",
          "sentenceEn": "We’d like to order the drinks first before we choose the main course.",
          "options": [
            [
              "a",
              "to place / set down",
              "Put upright is „stellen“.",
              "Hinstellen heißt „stellen“."
            ],
            [
              "b",
              "to order / request",
              "Correct: „bestellen“ means to order food at a café or goods online („die Bestellung“).",
              "Richtig: „bestellen“ heißt Speisen, Tickets oder Artikel im Internet ordern."
            ],
            [
              "c",
              "to deliver / ship",
              "Deliver is „liefern“.",
              "Bringen/schicken heißt „liefern“."
            ],
            [
              "d",
              "to introduce / show",
              "Introduce is „vorstellen“.",
              "Bekanntmachen heißt „vorstellen“."
            ]
          ],
          "correct": "b",
          "shortDe": "„bestellen“ = to order (die Bestellung = order).",
          "shortEn": "“bestellen” = to order.",
          "tipDe": "In E-Commerce-Beschwerden (Schreiben B1): „Ich habe am ... bei Ihnen eine Lampe bestellt (Bestellnummer ...).“",
          "tipEn": "Ordering cycle: „bestellen“ (order) -> „bezahlen“ (pay) -> „liefern“ (deliver) -> „umtauschen“ (exchange)."
      }),
      dailyItem({
          "num": 15,
          "id": "vd3-15",
          "term": "bezahlen",
          "posDe": "Verb",
          "sentenceDe": "Kann man an dieser Kasse auch mit EC-Karte bezahlen oder nur bar?",
          "sentenceEn": "Can one also pay by debit card at this register, or only in cash?",
          "options": [
            [
              "a",
              "to count",
              "Count is „zählen“ (no „be-“ and with ä!).",
              "Zählen (mit ä) = count; be-zahlen = pay!"
            ],
            [
              "b",
              "to tell",
              "Tell is „erzählen“.",
              "Berichten heißt „erzählen“."
            ],
            [
              "c",
              "to pay",
              "Correct: „bezahlen“ (= zahlen) means to pay a bill or price.",
              "Richtig: „bezahlen“ = Geld für Ware oder eine Rechnung geben."
            ],
            [
              "d",
              "to save",
              "Save money is „sparen“.",
              "Geld zurücklegen heißt „sparen“."
            ]
          ],
          "correct": "c",
          "shortDe": "„bezahlen“ = to pay (bar / mit Karte bezahlen).",
          "shortEn": "“bezahlen” = to pay.",
          "tipDe": "Wichtige Zahlungsarten in B1: „bar bezahlen“ (cash), „mit Karte bezahlen“ (by card), „per Überweisung“ (bank transfer).",
          "tipEn": "Notice there is NO preposition „für“ needed when saying „die Rechnung bezahlen“ (= pay the bill)!"
      }),
      dailyItem({
          "num": 16,
          "id": "vd3-16",
          "term": "bedeuten",
          "posDe": "Verb",
          "sentenceDe": "Entschuldigung, können Sie mir kurz sagen, was dieses schwierige Wort bedeutet?",
          "sentenceEn": "Excuse me, can you briefly tell me what this difficult word means?",
          "options": [
            [
              "a",
              "to point / show",
              "Point at something is „deuten auf“.",
              "Zeigen heißt „zeigen“."
            ],
            [
              "b",
              "to explain / clarify",
              "Explain is „erklären“.",
              "Erklären heißt „erklären“."
            ],
            [
              "c",
              "to translate / interpret",
              "Translate is „übersetzen“.",
              "Übertragen heißt „übersetzen“."
            ],
            [
              "d",
              "to mean / signify",
              "Correct: „bedeuten“ means what a word, symbol, or event signifies („die Bedeutung“ = meaning).",
              "Richtig: „bedeuten“ nennt den Sinn oder die Definition von etwas."
            ]
          ],
          "correct": "d",
          "shortDe": "„bedeuten“ = to mean / signify (die Bedeutung = meaning).",
          "shortEn": "“bedeuten” = to mean / signify.",
          "tipDe": "Der wichtigste Satz beim Deutschlernen: „Was bedeutet ... auf Englisch?“ = What does ... mean in English?",
          "tipEn": "Essential classroom/exam question: „Was bedeutet das?“ = What does that mean?"
      }),
      dailyItem({
          "num": 17,
          "id": "vd3-17",
          "term": "passieren",
          "posDe": "Verb",
          "sentenceDe": "Auf der Autobahn ist heute Morgen leider wieder ein kleiner Unfall passiert.",
          "sentenceEn": "Unfortunately another small accident happened on the highway this morning.",
          "options": [
            [
              "a",
              "to happen / occur",
              "Correct: „passieren“ (ist passiert!) means to happen — false friend: NOT “to pass an exam” (= bestehen)!",
              "Richtig: „passieren“ heißt „geschehen / vorfallen“ (Perfekt mit SEIN: ist passiert!)."
            ],
            [
              "b",
              "to pass / succeed",
              "BIG FALSE FRIEND! Passing an exam is „eine Prüfung bestehen“ — NOT „passieren“!",
              "RIESIGER FALSCHER FREUND! Eine Prüfung „bestehen“, aber ein Unfall „ist passiert“ (= happened)!"
            ],
            [
              "c",
              "to fit / match up",
              "Fit is „passen“ (with double s and no -ieren!).",
              "Vorsicht: „passen“ = fit/suit; „passieren“ = happen!"
            ],
            [
              "d",
              "to wait / stop by",
              "Wait is „warten“.",
              "Warten heißt „warten“."
            ]
          ],
          "correct": "a",
          "shortDe": "„passieren (ist passiert)“ = to happen (NICHT pass exam!).",
          "shortEn": "“passieren” = to happen (never “pass an exam”!).",
          "tipDe": "Zwei Riesen-Fallen auf einmal: „passieren“ = happen (Perfekt mit „sein“: Was ist passiert?), Examen schaffen = „bestehen“!",
          "tipEn": "Crucial: „passieren“ takes „sein“ (`Was ist passiert?` = What happened?). Passing a test = „bestehen“!"
      }),
      dailyItem({
          "num": 18,
          "id": "vd3-18",
          "term": "funktionieren",
          "posDe": "Verb",
          "sentenceDe": "Unser WLAN funktioniert seit heute Vormittag überhaupt nicht mehr richtig.",
          "sentenceEn": "Our Wi-Fi has not been working properly at all since this morning.",
          "options": [
            [
              "a",
              "to work / do a job",
              "Human working at a job is „arbeiten“; machines/systems working properly is „funktionieren“!",
              "Menschen „arbeiten“ — Geräte, Systeme & Pläne „funktionieren“!"
            ],
            [
              "b",
              "to work / function",
              "Correct: „funktionieren“ means a machine, Wi-Fi, plan, or system works properly.",
              "Richtig: „funktionieren“ nutzt man bei Technik, Geräten oder Abläufen (= laufen / klappen)."
            ],
            [
              "c",
              "to repair / mend",
              "Repair is „reparieren“.",
              "Ganz machen heißt „reparieren“."
            ],
            [
              "d",
              "to break / crash",
              "Break is „kaputtgehen“.",
              "Defekt werden heißt „kaputtgehen“."
            ]
          ],
          "correct": "b",
          "shortDe": "„funktionieren“ = to work / function (Geräte/Technik).",
          "shortEn": "“funktionieren” = to work (for machines/systems).",
          "tipDe": "Wichtige Regel für Beschwerden: Menschen „arbeiten“, aber die Heizung / das Handy „funktioniert nicht“!",
          "tipEn": "People „arbeiten“, while appliances, Wi-Fi, and plans „funktionieren“ (or „funktionieren nicht“)!"
      }),
      dailyItem({
          "num": 19,
          "id": "vd3-19",
          "term": "reparieren",
          "posDe": "Verb",
          "sentenceDe": "Der Mechaniker konnte unser Auto zum Glück innerhalb von zwei Stunden reparieren.",
          "sentenceEn": "Luckily the mechanic was able to repair our car within two hours.",
          "options": [
            [
              "a",
              "to prepare / make ready",
              "BIG LOOK-ALIKE TRAP! Prepare = „vorbereiten“; repair = „reparieren“!",
              "Riesen-Falle! Englisch „prepare“ = vorbereiten; „repair“ = reparieren!"
            ],
            [
              "b",
              "to repeat / do again",
              "Repeat = „wiederholen“.",
              "Nochmal machen heißt „wiederholen“."
            ],
            [
              "c",
              "to repair / fix",
              "Correct: „reparieren“ (die Reparatur) means to fix something broken.",
              "Richtig: „reparieren“ = etwas Kaputtes wieder ganz machen (ohne „ge-“: repariert!)."
            ],
            [
              "d",
              "to replace / refund",
              "Replace = „ersetzen“.",
              "Austauschen heißt „ersetzen“."
            ]
          ],
          "correct": "c",
          "shortDe": "„reparieren“ = to repair / fix (Partizip II: repariert!).",
          "shortEn": "“reparieren” = to repair / fix.",
          "tipDe": "Alle „-ieren“ Verben (reparieren, funktionieren, organisieren) haben im Partizip II KEIN „ge-“: hat repariert, hat funktioniert!",
          "tipEn": "Grammar bonus: ALL `-ieren` verbs NEVER take `ge-` in Perfekt (`hat repariert`, `hat organisiert`)!"
      }),
      dailyItem({
          "num": 20,
          "id": "vd3-20",
          "term": "organisieren",
          "posDe": "Verb",
          "sentenceDe": "Wer hilft mir nächste Woche dabei, das Sommerfest für unsere Kursteilnehmer zu organisieren?",
          "sentenceEn": "Who will help me organize the summer party for our course participants next week?",
          "options": [
            [
              "a",
              "to forget / cancel",
              "Cancel is „absagen“.",
              "Absagen heißt „absagen“."
            ],
            [
              "b",
              "to recommend / suggest",
              "Recommend is „empfehlen“.",
              "Vorschlagen heißt „empfehlen“."
            ],
            [
              "c",
              "to participate / attend",
              "Attend is „teilnehmen“.",
              "Mitmachen heißt „teilnehmen“."
            ],
            [
              "d",
              "to organize / arrange",
              "Correct: „organisieren“ (hat organisiert) means to plan and arrange an event or trip.",
              "Richtig: „organisieren“ = ein Fest, eine Reise oder Arbeitsschritte gut planen."
            ]
          ],
          "correct": "d",
          "shortDe": "„organisieren“ = to organize (Perfekt: hat organisiert).",
          "shortEn": "“organisieren” = to organize.",
          "tipDe": "Standardverb in telc Sprechen Teil 3 & Schreiben: „einen Ausflug / eine Party organisieren“!",
          "tipEn": "Core B1 exam planning verb: „organisieren“ -> Partizip II „hat organisiert“ (no `ge-`!)."
      }),
    ],
  },
  {
    id: "vocab-daily-04",
    orderNumber: 24,
    cefrLevel: "B1",
    testType: "daily_everyday",
    titleDe: "Alltagswörter 4 · Unterwegs, Übernachten & Tagesablauf",
    titleEn: "Daily Words 4 · Out & About, Staying & Daily Routine",
    themeDe: "übernachten, einsteigen, aussteigen, mitnehmen, abholen, aufräumen, leihen",
    themeEn: "übernachten, einsteigen, aussteigen, mitnehmen, abholen, aufräumen, leihen",
    descriptionDe: "20 alltägliche Reise-, Einkaufs- und Haushaltsverben (wie übernachten, abholen, aufstehen, zurückgeben), die im Hörverstehen und Alltag unverzichtbar sind.",
    descriptionEn: "20 everyday travel, shopping, and household routine verbs (like übernachten, abholen, einpacken, leihen) tested in daily dialogues.",
    recommendedMinutes: 12,
    passThreshold: 12,
    questions: [
      dailyItem({
          "num": 1,
          "id": "vd4-01",
          "term": "übernachten",
          "posDe": "Verb",
          "sentenceDe": "Während unserer Reise nach Hamburg übernachten wir in einer kleinen Pension am Hafen.",
          "sentenceEn": "During our trip to Hamburg, we are staying overnight in a small guesthouse at the harbor.",
          "options": [
            [
              "a",
              "to stay overnight",
              "Correct: „übernachten“ (über + Nacht!) means to sleep somewhere overnight (z. B. die Übernachtung).",
              "Richtig: „übernachten“ bedeutet „eine oder mehrere Nächte irgendwo schlafen“!"
            ],
            [
              "b",
              "to work nights",
              "Work night shift is „Nachtschicht arbeiten“.",
              "Nachts arbeiten heißt „Nachtschicht haben“."
            ],
            [
              "c",
              "to wake up late",
              "Oversleep is „verschlafen“.",
              "Zu lange schlafen heißt „verschlafen“."
            ],
            [
              "d",
              "to party at night",
              "Celebrate is „feiern“.",
              "Party machen heißt „feiern“."
            ]
          ],
          "correct": "a",
          "shortDe": "„übernachten“ = to stay overnight (die Übernachtung).",
          "shortEn": "“übernachten” = to spend the night / stay overnight.",
          "tipDe": "Wörtlich „über“ + „Nacht“ = overnight! In Hotelangeboten steht immer „Übernachtung mit Frühstück“ (= Bed & Breakfast)!",
          "tipEn": "Look for „Nacht“ inside „übernachten“ -> spend the night! Hotel ads say „Übernachtung mit Frühstück“ (B&B)."
      }),
      dailyItem({
          "num": 2,
          "id": "vd4-02",
          "term": "ankommen",
          "posDe": "Verb",
          "sentenceDe": "Der Zug aus Wien kommt heute pünktlich um 14:22 Uhr auf Gleis 5 an.",
          "sentenceEn": "The train from Vienna arrives punctually today at 2:22 p.m. on platform 5.",
          "options": [
            [
              "a",
              "to depart / leave",
              "Depart is „abfahren“ (opposite!).",
              "Wegfahren heißt „abfahren“."
            ],
            [
              "b",
              "to arrive / reach",
              "Correct: „ankommen“ (kommt an · kam an · ist angekommen) = arrive (`die Ankunft`).",
              "Richtig: „ankommen“ = das Reiseziel erreichen (Perfekt mit SEIN: ist angekommen!)."
            ],
            [
              "c",
              "to come along / join",
              "Come along is „mitkommen“.",
              "Begleiten heißt „mitkommen“."
            ],
            [
              "d",
              "to return / go back",
              "Come back is „zurückkommen“.",
              "Wiederkommen heißt „zurückkommen“."
            ]
          ],
          "correct": "b",
          "shortDe": "„ankommen“ = to arrive (ist angekommen · die Ankunft).",
          "shortEn": "“ankommen” = to arrive.",
          "tipDe": "Bahnhof-Tafel: „Ankunft“ (Arrival = ankommen) vs. „Abfahrt“ (Departure = abfahren)! Perfekt: „ist angekommen“.",
          "tipEn": "Train station pair: „ankommen -> die Ankunft“ (Arrival) vs. „abfahren -> die Abfahrt“ (Departure)!"
      }),
      dailyItem({
          "num": 3,
          "id": "vd4-03",
          "term": "abfahren",
          "posDe": "Verb",
          "sentenceDe": "Beeil dich, unser Fernbus fährt schon in zehn Minuten vom ZOB ab!",
          "sentenceEn": "Hurry up, our long-distance coach departs from the central bus station in just ten minutes!",
          "options": [
            [
              "a",
              "to arrive / check in",
              "Arrive is „ankommen“.",
              "Ankommen heißt „ankommen“."
            ],
            [
              "b",
              "to drive down / ski",
              "Ski down is „hinunterfahren“.",
              "Runterfahren ist räumlich."
            ],
            [
              "c",
              "to depart / set off",
              "Correct: „abfahren“ (fährt ab · fuhr ab · ist abgefahren) = depart (`die Abfahrt`).",
              "Richtig: „abfahren“ = mit Bus, Zug oder Auto losfahren (trennbar!)."
            ],
            [
              "d",
              "to park / pull over",
              "Park is „parken“.",
              "Abstellen heißt „parken“."
            ]
          ],
          "correct": "c",
          "shortDe": "„abfahren“ = to depart (fährt ab · fuhr ab · ist abgefahren).",
          "shortEn": "“abfahren” = to depart.",
          "tipDe": "Wichtige Vorsilben beim Verkehr: „ab-“ (away/depart -> abfahren/abfliegen) vs. „an-“ (arrive -> ankommen)!",
          "tipEn": "Transport prefixes: „ab-“ = leave/depart (`abfahren`, `abfliegen`); „an-“ = arrive (`ankommen`)."
      }),
      dailyItem({
          "num": 4,
          "id": "vd4-04",
          "term": "einsteigen",
          "posDe": "Verb",
          "sentenceDe": "Bitte schnell einsteigen – die Türen der U-Bahn schließen sich gleich!",
          "sentenceEn": "Please get on / board quickly — the subway doors are closing right away!",
          "options": [
            [
              "a",
              "to step out / get off",
              "Get off is „aussteigen“ (opposite!).",
              "Aus der Bahn gehen heißt „aussteigen“."
            ],
            [
              "b",
              "to transfer / change",
              "Change trains is „umsteigen“.",
              "Den Zug wechseln heißt „umsteigen“."
            ],
            [
              "c",
              "to sit down / settle",
              "Sit down is „sich hinsetzen“.",
              "Sich setzen heißt „hinsetzen“."
            ],
            [
              "d",
              "to get on / board",
              "Correct: „einsteigen“ (stieg ein · ist eingestiegen) = get into a vehicle/train.",
              "Richtig: „einsteigen“ = in Bus, Bahn oder Auto steigen („ein-“ = hinein!)."
            ]
          ],
          "correct": "d",
          "shortDe": "„einsteigen“ = to get on / board (ist eingestiegen).",
          "shortEn": "“einsteigen” = to board / get on.",
          "tipDe": "Die 3 Steigen-Verben im Nahverkehr: „einsteigen“ (get on) -> „umsteigen“ (transfer) -> „aussteigen“ (get off)!",
          "tipEn": "All 3 transit verbs together: „einsteigen“ (get on), „umsteigen“ (transfer), „aussteigen“ (get off)!"
      }),
      dailyItem({
          "num": 5,
          "id": "vd4-05",
          "term": "aussteigen",
          "posDe": "Verb",
          "sentenceDe": "Am Hauptbahnhof müssen wir leider aussteigen und den Rest des Weges zu Fuß gehen.",
          "sentenceEn": "At the main station we unfortunately have to get off and walk the rest of the way.",
          "options": [
            [
              "a",
              "to get off / step out",
              "Correct: „aussteigen“ (stieg aus · ist ausgestiegen) = get off a bus/train/car.",
              "Richtig: „aussteigen“ = aus Bus, Bahn oder Auto herausgehen („aus-“ = hinaus!)."
            ],
            [
              "b",
              "to board / get on",
              "Get in is „einsteigen“ (opposite!).",
              "Hineingehen heißt „einsteigen“."
            ],
            [
              "c",
              "to climb up / rise",
              "Climb up/increase is „steigen“ or „ansteigen“.",
              "Nach oben gehen heißt „hinaufsteigen“."
            ],
            [
              "d",
              "to cancel / resign",
              "Wait: „aussteigen“ only means step off (or idiomatically drop out of a project).",
              "Im Verkehr heißt es immer „aussteigen“ = get off!"
            ]
          ],
          "correct": "a",
          "shortDe": "„aussteigen“ = to get off / exit a vehicle.",
          "shortEn": "“aussteigen” = to get off.",
          "tipDe": "Auf Bahnsteigen im Hörverstehen: „In Fahrtrichtung rechts aussteigen!“ (= Exit on the right!).",
          "tipEn": "Heard on every German train announcement: „Ausstieg rechts/links“ (from „aussteigen“)!"
      }),
      dailyItem({
          "num": 6,
          "id": "vd4-06",
          "term": "mitnehmen",
          "posDe": "Verb",
          "sentenceDe": "Vergiss nicht, heute einen warmen Pullover und deine Wasserflasche ins Büro mitzunehmen!",
          "sentenceEn": "Don’t forget to take a warm sweater and your water bottle along to the office today!",
          "options": [
            [
              "a",
              "to take away / seize",
              "Take away is „wegnehmen“.",
              "Wegnehmen heißt „wegnehmen“."
            ],
            [
              "b",
              "to take along / carry",
              "Correct: „mitnehmen“ (nimmt mit · nahm mit · mitgenommen) = take along with you.",
              "Richtig: „mitnehmen“ = etwas von hier dorthin mit sich führen („mit + nehmen“)."
            ],
            [
              "c",
              "to accept / adopt",
              "Accept is „annehmen“.",
              "Akzeptieren heißt „annehmen“."
            ],
            [
              "d",
              "to lose weight / slim",
              "Lose weight is „abnehmen“.",
              "Schlanker werden heißt „abnehmen“."
            ]
          ],
          "correct": "b",
          "shortDe": "„mitnehmen“ = to take along (nimmt mit · nahm mit · mitgenommen).",
          "shortEn": "“mitnehmen” = to take along (with you).",
          "tipDe": "Auch beim Essen to-go: „Hier essen oder zum Mitnehmen?“ (= Eat here or to take away/to-go?)!",
          "tipEn": "Café classic: „Zum Hieressen oder zum Mitnehmen?“ = For here or to go?"
      }),
      dailyItem({
          "num": 7,
          "id": "vd4-07",
          "term": "mitbringen",
          "posDe": "Verb",
          "sentenceDe": "Soll ich heute Abend zu eurer Einweihungsfeier noch einen frischen Salat mitbringen?",
          "sentenceEn": "Should I bring along a fresh salad to your housewarming party tonight?",
          "options": [
            [
              "a",
              "to pick up",
              "Pick up from somewhere is „abholen“.",
              "Holen heißt „abholen“."
            ],
            [
              "b",
              "to give back",
              "Give back is „zurückbringen“.",
              "Wiedergeben heißt „zurückbringen“."
            ],
            [
              "c",
              "to bring along",
              "Correct: „mitbringen“ (brachte mit · hat mitgebracht) = bring something along when coming.",
              "Richtig: „mitbringen“ = etwas zu einem Treffen oder zu Freunden dorthin bringen!"
            ],
            [
              "d",
              "to spend time",
              "Spend time is „verbringen“ (watch „mit-bringen“ vs. „ver-bringen“!).",
              "Vorsicht: „Zeit VERbringen“ (spend time), „Salat MITbringen“ (bring along)!"
            ]
          ],
          "correct": "c",
          "shortDe": "„mitbringen“ = to bring along (brachte mit · mitgebracht).",
          "shortEn": "“mitbringen” = to bring along.",
          "tipDe": "Nicht mit „verbringen“ (spend time) verwechseln! Und Richtung merken: „mitbringen“ = Richtung HIER/Treffpunkt; „mitnehmen“ = Richtung WEG von hier!",
          "tipEn": "Pair check: „mitbringen“ (bring to destination/party) vs. „verbringen“ (spend time)."
      }),
      dailyItem({
          "num": 8,
          "id": "vd4-08",
          "term": "abholen",
          "posDe": "Verb",
          "sentenceDe": "Wenn dein Zug spät ankommt, kann ich dich gern mit dem Auto vom Bahnhof abholen.",
          "sentenceEn": "If your train arrives late, I can gladly pick you up from the station by car.",
          "options": [
            [
              "a",
              "to catch up / repeat",
              "Repeat is „wiederholen“ (same root „holen“!).",
              "Nochmal sagen heißt „wiederholen“."
            ],
            [
              "b",
              "to relax / recover",
              "Relax is „sich erholen“ (same root „holen“!).",
              "Ausruhen heißt „sich erholen“."
            ],
            [
              "c",
              "to drop off / send",
              "Send off is „abschicken“.",
              "Wegschicken heißt „abschicken“."
            ],
            [
              "d",
              "to pick up / collect",
              "Correct: „abholen“ means picking someone up or collecting a parcel/order (`Abholung`).",
              "Richtig: „abholen“ = jemanden (vom Bahnhof) oder ein Paket (von der Post) holen."
            ]
          ],
          "correct": "d",
          "shortDe": "„abholen“ = to pick up / collect (vs. wiederholen / erholen).",
          "shortEn": "“abholen” = to pick up / collect.",
          "tipDe": "Wichtige Alltagssätze: „ein Paket bei der Post abholen“ & „vom Flughafen abholen“!",
          "tipEn": "Essential `-holen` verb: „abholen“ (pick up a person or parcel), „erholen“ (rest), „wiederholen“ (repeat)!"
      }),
      dailyItem({
          "num": 9,
          "id": "vd4-09",
          "term": "einkaufen",
          "posDe": "Verb",
          "sentenceDe": "Nach der Arbeit muss ich noch schnell im Supermarkt für das Abendessen einkaufen.",
          "sentenceEn": "After work I still have to quickly shop at the supermarket for dinner.",
          "options": [
            [
              "a",
              "to shop / buy goods",
              "Correct: „einkaufen“ (trennbar: Ich kaufe ein!) means buying groceries or regular supplies (`der Einkauf`).",
              "Richtig: „einkaufen“ = Lebensmittel oder alltägliche Dinge besorgen."
            ],
            [
              "b",
              "to sell / offer goods",
              "Sell is „verkaufen“ (watch „ein-kaufen“ vs. „ver-kaufen“!).",
              "Nicht verwechseln: „VERkaufen“ = sell, „EINkaufen“ = buy/shop!"
            ],
            [
              "c",
              "to pack up / wrap",
              "Pack is „einpacken“.",
              "In die Tasche tun heißt „einpacken“."
            ],
            [
              "d",
              "to pay / foot the bill",
              "Pay is „bezahlen“.",
              "Zahlen heißt „bezahlen“."
            ]
          ],
          "correct": "a",
          "shortDe": "„einkaufen“ = to shop / buy groceries (vs. verkaufen = sell).",
          "shortEn": "“einkaufen” = to shop / buy groceries.",
          "tipDe": "Präfix-Kontrast: „kaufen“ (buy something specific), „einkaufen“ (go shopping), „verkaufen“ (sell)!",
          "tipEn": "Prefix check: „kaufen“ (buy), „einkaufen“ (go grocery shopping), „verkaufen“ (sell)."
      }),
      dailyItem({
          "num": 10,
          "id": "vd4-10",
          "term": "einpacken",
          "posDe": "Verb",
          "sentenceDe": "Morgen fahren wir los, aber ich habe meinen Koffer noch gar nicht fertig eingepackt!",
          "sentenceEn": "Tomorrow we leave, but I haven’t finished packing my suitcase yet at all!",
          "options": [
            [
              "a",
              "to unpack / open",
              "Unpack is „auspacken“ (opposite!).",
              "Herausholen heißt „auspacken“."
            ],
            [
              "b",
              "to pack / wrap up",
              "Correct: „einpacken“ means packing items into a suitcase, bag, or gift wrap.",
              "Richtig: „einpacken“ = Kleidung in den Koffer tun oder ein Geschenk verpacken."
            ],
            [
              "c",
              "to park / pull up",
              "Park a car is „einparken“ (watch „paCKen“ vs. „paRKen“!).",
              "Achtung Rechtschreibung: „einpaRKen“ = park car, „einpaCKen“ = pack bag!"
            ],
            [
              "d",
              "to shop / browse",
              "Shop is „einkaufen“.",
              "Einkaufen heißt „einkaufen“."
            ]
          ],
          "correct": "b",
          "shortDe": "„einpacken“ = to pack / wrap (Gegenteil: auspacken).",
          "shortEn": "“einpacken” = to pack / wrap up.",
          "tipDe": "Paarcheck: „einpacken“ (pack) vs. „auspacken“ (unpack) vs. „einparken“ (park)!",
          "tipEn": "Look closely: „packen“ = pack vs. „parken“ = park a car!"
      }),
      dailyItem({
          "num": 11,
          "id": "vd4-11",
          "term": "aufräumen",
          "posDe": "Verb",
          "sentenceDe": "Bevor der Besuch kommt, müssen wir noch schnell das unordentliche Wohnzimmer aufräumen.",
          "sentenceEn": "Before the visitors arrive, we still have to quickly tidy up the messy living room.",
          "options": [
            [
              "a",
              "to move out / clear",
              "Move out is „ausziehen“ or „räumen“.",
              "Wohnung verlassen heißt „ausziehen“."
            ],
            [
              "b",
              "to dream / imagine",
              "Dream is „träumen“ (watch „räumen“ vs. „träumen“!).",
              "Nachts träumen heißt „träumen“ (mit t)!"
            ],
            [
              "c",
              "to tidy up / clean up",
              "Correct: „aufräumen“ means putting things back in order (`die Wohnung aufräumen`).",
              "Richtig: „aufräumen“ = Ordnung schaffen und Sachen wegräumen."
            ],
            [
              "d",
              "to wake up / get up",
              "Wake up is „aufwachen“.",
              "Wach werden heißt „aufwachen“."
            ]
          ],
          "correct": "c",
          "shortDe": "„aufräumen“ = to tidy up (Ordnung machen).",
          "shortEn": "“aufräumen” = to tidy up.",
          "tipDe": "Haushalts-Unterscheidung: „aufräumen“ = put objects back in order (tidy up) vs. „putzen / sauber machen“ = clean dirt/surfaces!",
          "tipEn": "Household difference: „aufräumen“ (tidy clutter) vs. „putzen“ (scrub/clean dirt)."
      }),
      dailyItem({
          "num": 12,
          "id": "vd4-12",
          "term": "aufstehen",
          "posDe": "Verb",
          "sentenceDe": "Unter der Woche stehe ich meistens schon um halb sieben Uhr auf.",
          "sentenceEn": "During the week, I usually get up already at 6:30 a.m.",
          "options": [
            [
              "a",
              "to stand / wait",
              "Stand is „stehen“.",
              "Stehen bleiben heißt „stehen“."
            ],
            [
              "b",
              "to lie down / rest",
              "Go to sleep is „schlafen gehen“.",
              "Ins Bett gehen heißt „schlafen gehen“."
            ],
            [
              "c",
              "to wake up / stir",
              "Waking up is „aufwachen“; getting out of bed is „aufstehen“!",
              "Augen öffnen = „aufwachen“, aus dem Bett steigen = „aufstehen“!"
            ],
            [
              "d",
              "to get up / stand up",
              "Correct: „aufstehen“ (stand auf · ist aufgestanden) = get out of bed or stand up.",
              "Richtig: „aufstehen“ = aus dem Bett oder vom Stuhl aufstehen (Perfekt mit SEIN!)."
            ]
          ],
          "correct": "d",
          "shortDe": "„aufstehen“ = to get up / stand up (ist aufgestanden).",
          "shortEn": "“aufstehen” = to get up / stand up.",
          "tipDe": "Wichtige Reihenfolge am Morgen: 1. „aufwachen“ (wake up) -> 2. „aufstehen“ (get up)! Beide nutzen „sein“ im Perfekt!",
          "tipEn": "Morning order: 1st „aufwachen“ (wake up) -> 2nd „aufstehen“ (get up)! Both take „sein“ (`ist aufgestanden`)."
      }),
      dailyItem({
          "num": 13,
          "id": "vd4-13",
          "term": "aufwachen",
          "posDe": "Verb",
          "sentenceDe": "Heute Morgen bin ich schon vor dem Klingeln des Weckers von allein aufgewacht.",
          "sentenceEn": "This morning I woke up on my own already before the alarm clock rang.",
          "options": [
            [
              "a",
              "to wake up",
              "Correct: „aufwachen“ (ist aufgewacht) means to stop sleeping and become awake.",
              "Richtig: „aufwachen“ = wach werden (Gegenteil: einschlafen!)."
            ],
            [
              "b",
              "to grow up",
              "Grow up is „aufwachsen“ (watch „aufwaCHen“ vs. „aufwaCHSen“!).",
              "Große Falle! „aufwaCHen“ = wake up; „aufwaCHSen“ = grow up!"
            ],
            [
              "c",
              "to wake someone",
              "Waking someone else up is „wecken“ („Kannst du mich wecken?“).",
              "Jemand anderen wecken heißt „wecken“ (nicht aufwachen)!"
            ],
            [
              "d",
              "to fall asleep",
              "Fall asleep is „einschlafen“ (opposite!).",
              "Schlafen beginnen heißt „einschlafen“."
            ]
          ],
          "correct": "a",
          "shortDe": "„aufwachen“ = to wake up (vs. aufwachsen = grow up!).",
          "shortEn": "“aufwachen” = to wake up (vs. aufwachsen = grow up).",
          "tipDe": "Klassische Verwechslung: „aufwachen“ (wake up, mit h) vs. „aufwachsen“ (grow up, mit chs -> wuchs auf)!",
          "tipEn": "Don’t mix these: „aufwachen“ (wake up -> ist aufgewacht) vs. „aufwachsen“ (grow up -> ist aufgewachsen)!"
      }),
      dailyItem({
          "num": 14,
          "id": "vd4-14",
          "term": "einschlafen",
          "posDe": "Verb",
          "sentenceDe": "Nach dem langen Spaziergang an der frischen Luft bin ich abends sofort eingeschlafen.",
          "sentenceEn": "After the long walk in the fresh air, I fell asleep immediately in the evening.",
          "options": [
            [
              "a",
              "to oversleep",
              "Oversleep is „verschlafen“ (`Ich habe verschlafen!`).",
              "Zu spät aufwachen heißt „verschlafen“!"
            ],
            [
              "b",
              "to fall asleep",
              "Correct: „einschlafen“ (schläft ein · schlief ein · ist eingeschlafen) = fall asleep.",
              "Richtig: „einschlafen“ = in den Schlaf gleiten (Perfekt mit SEIN!)."
            ],
            [
              "c",
              "to sleep deeply",
              "Be asleep is simply „schlafen“.",
              "Schlafend sein heißt „schlafen“."
            ],
            [
              "d",
              "to wake up",
              "Wake up is „aufwachen“.",
              "Wach werden heißt „aufwachen“."
            ]
          ],
          "correct": "b",
          "shortDe": "„einschlafen“ = to fall asleep (vs. verschlafen = oversleep!).",
          "shortEn": "“einschlafen” = to fall asleep (ist eingeschlafen).",
          "tipDe": "Drei wichtige Schlaf-Verben: „schlafen“ (be sleeping), „einschlafen“ (fall asleep, SEIN!), „verschlafen“ (oversleep, HABEN)!",
          "tipEn": "Clean sleep trio: „schlafen“ (sleep), „einschlafen“ (fall asleep — „ist eingeschlafen“), „verschlafen“ (oversleep)."
      }),
      dailyItem({
          "num": 15,
          "id": "vd4-15",
          "term": "fernsehen",
          "posDe": "Verb",
          "sentenceDe": "Abends schalte ich das Gerät nur selten ein, weil ich lieber lese als fernzusehen.",
          "sentenceEn": "In the evenings I rarely turn on the device because I prefer reading rather than watching TV.",
          "options": [
            [
              "a",
              "to look outside",
              "Look closely at the compound word: „fernsehen“ = watch television!",
              "Wörtlich „far + see“ = Television = Fernsehen!"
            ],
            [
              "b",
              "to see off",
              "See off is „verabschieden“.",
              "Lebwohl sagen heißt „verabschieden“."
            ],
            [
              "c",
              "to watch TV",
              "Correct: „fernsehen“ (sieht fern · sah fern · hat ferngesehen) = watch television.",
              "Richtig: „fernsehen“ (trennbar: Ich sehe fern!) = TV schauen."
            ],
            [
              "d",
              "to make a call",
              "Call on phone is „telefonieren“.",
              "Telefonieren heißt „telefonieren“."
            ]
          ],
          "correct": "c",
          "shortDe": "„fernsehen“ = to watch TV (sieht fern · sah fern · ferngesehen).",
          "shortEn": "“fernsehen” = to watch TV.",
          "tipDe": "Wichtige trennbare Struktur: „Ich sehe am Abend fern“, „Ich möchte gern fernsehen“ (`fern` + `sehen`)!",
          "tipEn": "Separable irregular verb: „du siehst fern“, „wir sahen fern“, „hat ferngesehen“ (with `zu`: „fernzusehen“)."
      }),
      dailyItem({
          "num": 16,
          "id": "vd4-16",
          "term": "spazieren gehen / wandern",
          "posDe": "Verb",
          "sentenceDe": "Am Sonntag möchten wir im Schwarzwald eine schöne Runde wandern gehen.",
          "sentenceEn": "On Sunday we would like to go hiking on a lovely loop in the Black Forest.",
          "options": [
            [
              "a",
              "to swim / bathe",
              "Swim is „schwimmen“.",
              "Schwimmen heißt „schwimmen“."
            ],
            [
              "b",
              "to climb / cycle",
              "Cycle is „Rad fahren“.",
              "Radfahren heißt „Rad fahren“."
            ],
            [
              "c",
              "to move / relocate",
              "Wait: „auswandern“ = emigrate; „wandern“ alone = hike in nature!",
              "Achtung: „AUSwandern“ = emigrate, aber „wandern“ allein = in den Bergen/Natur laufen!"
            ],
            [
              "d",
              "to stroll / hike",
              "Correct: „wandern“ means hiking in hills, forests, or mountains (`eine Wanderung machen`).",
              "Richtig: „wandern“ = längere Touren durch Natur, Wald oder Berge zu Fuß machen."
            ]
          ],
          "correct": "d",
          "shortDe": "„wandern“ = to hike (`der Wanderweg` = hiking trail).",
          "shortEn": "“wandern” = to hike.",
          "tipDe": "Guter Unterschied: „spazieren gehen“ = easy stroll in the park/town; „wandern“ = longer hike in nature/mountains (`Wanderung`)!",
          "tipEn": "Contrast: „spazieren gehen“ (short casual walk) vs. „wandern“ (nature hike)."
      }),
      dailyItem({
          "num": 17,
          "id": "vd4-17",
          "term": "leihen (ausleihen)",
          "posDe": "Verb",
          "sentenceDe": "Kannst du mir bis morgen dein Fahrrad leihen? Meins hat leider einen Platten.",
          "sentenceEn": "Can you lend me your bicycle until tomorrow? Mine unfortunately has a flat tire.",
          "options": [
            [
              "a",
              "to lend / borrow",
              "Correct: „leihen / ausleihen“ (lieh · hat geliehen) covers both lending (“dir leihen”) and borrowing (“sich etwas leihen”).",
              "Richtig: „jemandem etwas leihen“ = verborgen; „sich etwas (aus)leihen“ = ausborgen!"
            ],
            [
              "b",
              "to rent / pay rent",
              "Paying monthly rent for a flat/car is „mieten“.",
              "Gegen Geld mieten heißt „mieten“ (Wohnung/Auto)."
            ],
            [
              "c",
              "to buy / purchase",
              "Buy is „kaufen“.",
              "Kaufen heißt „kaufen“."
            ],
            [
              "d",
              "to suffer / endure",
              "Watch the spelling! „leiden“ (with d) = suffer; „leihen“ (with h) = lend/borrow!",
              "Achtung Rechtschreibung: „leiden“ = suffer, „leihen“ = lend/borrow!"
            ]
          ],
          "correct": "a",
          "shortDe": "„leihen / ausleihen“ = to lend / borrow (lieh · geliehen).",
          "shortEn": "“leihen” = to lend / borrow.",
          "tipDe": "Wichtiger Unterschied: kostenlos von Freunden/Bibliothek = „(aus)leihen“; gegen Geld (Wohnung/Auto) = „mieten“!",
          "tipEn": "Remember: „ausleihen“ = borrow for free (library/friends); „mieten“ = rent for money (apartment/car)!"
      }),
      dailyItem({
          "num": 18,
          "id": "vd4-18",
          "term": "zurückgeben",
          "posDe": "Verb",
          "sentenceDe": "Bitte vergessen Sie nicht, die ausgeliehenen Bücher pünktlich in der Bibliothek zurückzugeben.",
          "sentenceEn": "Please do not forget to return / give back the borrowed books to the library on time.",
          "options": [
            [
              "a",
              "to keep / hold onto",
              "Keep is „behalten“.",
              "Behalten heißt „behalten“."
            ],
            [
              "b",
              "to return / give back",
              "Correct: „zurückgeben“ (gibt zurück · gab zurück · zurückgegeben) = hand/give something back.",
              "Richtig: „zurückgeben“ bedeutet, etwas Geliehenes oder Gekauftes wieder abzugeben (`Rückgabe`)."
            ],
            [
              "c",
              "to spend / pay out",
              "Spend money is „ausgeben“.",
              "Geld ausgeben heißt „ausgeben“."
            ],
            [
              "d",
              "to give up / quit",
              "Give up is „aufgeben“.",
              "Aufgeben heißt „aufgeben“."
            ]
          ],
          "correct": "b",
          "shortDe": "„zurückgeben“ = to return / give back (`die Rückgabe`).",
          "shortEn": "“zurückgeben” = to return / give back.",
          "tipDe": "Schau auf alle „-geben“-Verben: geben (give), zurückgeben (return), aufgeben (give up), ausgeben (spend money)!",
          "tipEn": "Key `-geben` compounds: „zurückgeben“ (return), „ausgeben“ (spend), „aufgeben“ (give up)."
      }),
      dailyItem({
          "num": 19,
          "id": "vd4-19",
          "term": "wechseln",
          "posDe": "Verb",
          "sentenceDe": "Vor dem Abflug am Flughafen müssen wir noch schnell etwas Geld in die Landeswährung wechseln.",
          "sentenceEn": "Before departure at the airport, we still have to quickly exchange/change some money into local currency.",
          "options": [
            [
              "a",
              "to grow / increase",
              "Grow is „wachsen“ (watch „wachsen“ vs. „wechseln“!).",
              "Verwechslungsgefahr! „wachsen“ = grow, „wechseln“ = exchange/switch!"
            ],
            [
              "b",
              "to wash / clean up",
              "Wash is „waschen“.",
              "Waschen heißt „waschen“."
            ],
            [
              "c",
              "to change / swap",
              "Correct: „wechseln“ means exchanging currency or switching jobs, trains, lanes, or clothes.",
              "Richtig: „wechseln“ = tauschen oder ändern (Geld, Beruf, Wohnung, Reifen wechseln)."
            ],
            [
              "d",
              "to wait / hold on",
              "Wait is „warten“.",
              "Warten heißt „warten“."
            ]
          ],
          "correct": "c",
          "shortDe": "„wechseln“ = to exchange / switch (`das Wechselgeld` = change).",
          "shortEn": "“wechseln” = to exchange / change / switch.",
          "tipDe": "Unterscheide: „umtauschen“ = return defective/unfitting store goods; „wechseln“ = exchange money OR switch job/team/clothes!",
          "tipEn": "Notice: „Geld wechseln“ (exchange currency), „den Beruf wechseln“ (change jobs), „das Wechselgeld“ (change at register)!"
      }),
      dailyItem({
          "num": 20,
          "id": "vd4-20",
          "term": "sich beeilen",
          "posDe": "Verb",
          "sentenceDe": "Beeil dich bitte ein bisschen, sonst fährt uns die Straßenbahn direkt vor der Nase weg!",
          "sentenceEn": "Please hurry up a little, otherwise the tram will leave right in front of our noses!",
          "options": [
            [
              "a",
              "to relax / slow down",
              "Relax is „sich Zeit lassen“.",
              "Ruhig bleiben heißt „sich Zeit lassen“."
            ],
            [
              "b",
              "to wait / pause",
              "Wait is „warten“.",
              "Warten heißt „warten“."
            ],
            [
              "c",
              "to arrive / show up",
              "Be early is „früh ankommen“.",
              "Früh da sein heißt „früh ankommen“."
            ],
            [
              "d",
              "to hurry up / rush",
              "Correct: „sich beeilen“ (= schnell machen) means to hurry up.",
              "Richtig: „sich beeilen“ bedeutet „sich schnell bewegen / Eile haben“."
            ]
          ],
          "correct": "d",
          "shortDe": "„sich beeilen“ = to hurry up (es eilig haben = be in a hurry).",
          "shortEn": "“sich beeilen” = to hurry up.",
          "tipDe": "Zwei tolle Wege für „hurry“: Reflexiv „Beeil dich!“ (Hurry up!) & „Ich habe es eilig!“ (I am in a hurry!).",
          "tipEn": "Two essential B1 expressions: „sich beeilen“ (hurry up) & „es eilig haben“ (be in a hurry)!"
      }),
    ],
  },
  {
    id: "vocab-daily-05",
    orderNumber: 25,
    cefrLevel: "B1",
    testType: "daily_everyday",
    titleDe: "Alltagswörter 5 · Trennbare Verben im Alltag (an-, auf-, aus-, vor-)",
    titleEn: "Daily Words 5 · Separable Everyday Verbs (an-, auf-, aus-, vor-)",
    themeDe: "anbieten, anrufen, aufmachen, zumachen, aussehen, ausgeben, vorschlagen, nachsehen",
    themeEn: "anbieten, anrufen, aufmachen, zumachen, aussehen, ausgeben, vorschlagen, nachsehen",
    descriptionDe: "20 zentrale trennbare Verben für Alltag, Büro und Gespräche – mit klaren Satzbeispielen, damit die Vorsilbe sofort im Kopf bleibt.",
    descriptionEn: "20 high-frequency separable daily verbs (like anbieten, aufmachen, zumachen, aussehen, ausgeben, vorschlagen) that learners often mix up.",
    recommendedMinutes: 12,
    passThreshold: 12,
    questions: [
      dailyItem({
          "num": 1,
          "id": "vd5-01",
          "term": "anbieten",
          "posDe": "Verb",
          "sentenceDe": "Darf ich Ihnen vielleicht eine Tasse Kaffee oder ein Glas Wasser anbieten?",
          "sentenceEn": "May I perhaps offer you a cup of coffee or a glass of water?",
          "options": [
            [
              "a",
              "to offer / provide",
              "Correct: „anbieten“ (bot an · hat angeboten) means to offer a drink, help, or service (`das Angebot`).",
              "Richtig: „anbieten“ bedeutet „jemandem etwas zur Wahl oder als Hilfe geben“ (das Angebot)."
            ],
            [
              "b",
              "to ask for / beg",
              "Watch the spelling! „anbeten“ = worship, „bitten“ = ask nicely; „anbIEten“ = offer!",
              "Nicht mit „bitten“ (= ask) verwechseln: „anbIEten“ (ie) = offer!"
            ],
            [
              "c",
              "to accept / take",
              "Accept is „annehmen“ (opposite!).",
              "Akzeptieren heißt „annehmen“."
            ],
            [
              "d",
              "to forbid / ban",
              "Forbid is „verbieten“ (`verboten` vs. `angeboten`!).",
              "Vorsicht vor „verbieten“ (= forbid)!"
            ]
          ],
          "correct": "a",
          "shortDe": "„anbieten“ = to offer (`bot an · angeboten`, das Angebot).",
          "shortEn": "“anbieten” = to offer.",
          "tipDe": "Wichtige Verb-Paare mit „-ie-“: „anbieten“ (bot an -> offer) vs. „verbieten“ (verbot -> forbid) vs. „bitten“ (bat -> ask)!",
          "tipEn": "Irregular stem check: „anbieten · bot an · hat angeboten“ -> „das Angebot“ (the offer)!"
      }),
      dailyItem({
          "num": 2,
          "id": "vd5-02",
          "term": "anrufen",
          "posDe": "Verb",
          "sentenceDe": "Ich rufe dich heute Abend gegen 19 Uhr kurz an, wenn ich zu Hause bin.",
          "sentenceEn": "I’ll give you a quick phone call tonight around 7 p.m. when I’m home.",
          "options": [
            [
              "a",
              "to visit / drop by",
              "Visit is „besuchen“.",
              "Vorbeikommen heißt „besuchen“."
            ],
            [
              "b",
              "to call / phone",
              "Correct: „jemanden (Akk.!) anrufen“ (rief an · hat angerufen) = call someone on the phone.",
              "Richtig: „anrufen“ = jemanden per Telefon kontaktieren (`der Anruf`)."
            ],
            [
              "c",
              "to shout / yell out",
              "Shout is „rufen / schreien“.",
              "Laut schreien heißt „schreien“."
            ],
            [
              "d",
              "to cancel / call off",
              "Cancel is „absagen“.",
              "Absagen heißt „absagen“."
            ]
          ],
          "correct": "b",
          "shortDe": "„jemanden (Akk.) anrufen“ = to call on the phone (`rief an · angerufen`).",
          "shortEn": "“anrufen” = to phone / call someone.",
          "tipDe": "WICHTIGER KASUS-CHECK: „Ich rufe DICH (Akkusativ!) an“ (niemals „dir“ und keine Präposition „an“ danach)!",
          "tipEn": "Case alert: „anrufen“ takes ACCUSATIVE directly (`Ich rufe dich / ihn an`, NO „mit/zu“)!"
      }),
      dailyItem({
          "num": 3,
          "id": "vd5-03",
          "term": "aufpassen",
          "posDe": "Verb",
          "sentenceDe": "Pass auf der nassen Treppe bitte gut auf, damit du nicht ausrutschst!",
          "sentenceEn": "Please pay close attention / watch out on the wet stairs so you don’t slip!",
          "options": [
            [
              "a",
              "to try on / check fit",
              "Try on is „anprobieren“.",
              "Kleidung testen heißt „anprobieren“."
            ],
            [
              "b",
              "to miss / skip over",
              "Miss a bus is „verpassen“ (watch „auf-passen“ vs. „ver-passen“!).",
              "Große Falle! „verpassen“ = miss, „aufpassen“ = watch out/be careful!"
            ],
            [
              "c",
              "to watch out / be careful",
              "Correct: „aufpassen“ means to be careful, pay attention in class, or babysit (`auf die Kinder aufpassen`).",
              "Richtig: „aufpassen“ bedeutet „vorsichtig sein / genau zuhören / hüten“!"
            ],
            [
              "d",
              "to fit / match nicely",
              "Fit is „passen“.",
              "Gut sitzen heißt „passen“."
            ]
          ],
          "correct": "c",
          "shortDe": "„aufpassen (auf + Akk.)“ = watch out / pay attention / babysit.",
          "shortEn": "“aufpassen” = to pay attention / watch out.",
          "tipDe": "Merke die 3 „passen“-Verben: „passen“ (fit/suit), „aufpassen“ (watch out/pay attention), „verpassen“ (miss a train)!",
          "tipEn": "Keep the 3 „-passen“ verbs separate: „passen“ (fit), „aufpassen“ (watch out), „verpassen“ (miss)!"
      }),
      dailyItem({
          "num": 4,
          "id": "vd5-04",
          "term": "aufmachen",
          "posDe": "Verb",
          "sentenceDe": "Es ist ziemlich warm hier drin – soll ich kurz das Fenster aufmachen?",
          "sentenceEn": "It’s quite warm in here — should I open the window briefly?",
          "options": [
            [
              "a",
              "to clean up / tidy",
              "Tidy up is „aufräumen“.",
              "Ordnung machen heißt „aufräumen“."
            ],
            [
              "b",
              "to close / shut",
              "Close is „zumachen“ (exact opposite!).",
              "Schließen heißt „zumachen“."
            ],
            [
              "c",
              "to turn on / start",
              "Turn on a device is „anmachen / einschalten“.",
              "Bei Technik sagt man „einschalten“."
            ],
            [
              "d",
              "to open / unseal",
              "Correct: „aufmachen“ (= öffnen) is the standard everyday verb for opening things.",
              "Richtig: „aufmachen“ ist das ganz alltägliche Wort für „öffnen“ (Tür, Fenster, Geschäft)."
            ]
          ],
          "correct": "d",
          "shortDe": "„aufmachen“ = to open (= öffnen · Gegenteil: zumachen).",
          "shortEn": "“aufmachen” = to open (door/window/bottle).",
          "tipDe": "Alltagssprache vs. Schriftsprache: „aufmachen“ = „öffnen“ (open); „zumachen“ = „schließen“ (close)!",
          "tipEn": "Everyday pair vs. formal pair: „aufmachen / zumachen“ = „öffnen / schließen“ (open / close)!"
      }),
      dailyItem({
          "num": 5,
          "id": "vd5-05",
          "term": "zumachen",
          "posDe": "Verb",
          "sentenceDe": "Mach bitte die Wohnungstür richtig zu, wenn du als Letzter gehst!",
          "sentenceEn": "Please close the apartment door properly when you are the last one leaving!",
          "options": [
            [
              "a",
              "to close / shut",
              "Correct: „zumachen“ (= schließen) means to shut a door, window, bag, or shop.",
              "Richtig: „zumachen“ bedeutet „schließen“ (Gegenteil: aufmachen)."
            ],
            [
              "b",
              "to open / unlock",
              "Open is „aufmachen“.",
              "Öffnen heißt „aufmachen“."
            ],
            [
              "c",
              "to prepare / make ready",
              "Prepare is „vorbereiten“.",
              "Vorbereiten heißt „vorbereiten“."
            ],
            [
              "d",
              "to join in / participate",
              "Join in is „mitmachen“.",
              "Mitmachen heißt „mitmachen“."
            ]
          ],
          "correct": "a",
          "shortDe": "„zumachen“ = to close / shut (= schließen).",
          "shortEn": "“zumachen” = to close / shut.",
          "tipDe": "Vorsicht beim Unterschied zu Technik: Fenster/Tür = „auf-/zumachen“; Licht/Handy/Heizung = „ein-/ausschalten“!",
          "tipEn": "Doors/windows use „aufmachen / zumachen“; lights/devices use „anmachen/einschalten & ausmachen/ausschalten“!"
      }),
      dailyItem({
          "num": 6,
          "id": "vd5-06",
          "term": "aussehen",
          "posDe": "Verb",
          "sentenceDe": "Du siehst heute ein bisschen müde aus – hast du letzte Nacht schlecht geschlafen?",
          "sentenceEn": "You look a bit tired today — did you sleep badly last night?",
          "options": [
            [
              "a",
              "to look out / peek",
              "Looking out a window is „hinaussehen“.",
              "Nach draußen schauen heißt „hinausschauen“."
            ],
            [
              "b",
              "to look / appear",
              "Correct: „aussehen“ (sieht aus · sah aus · hat ausgesehen) = to look/appear a certain way (`Wie sieht er aus?`).",
              "Richtig: „aussehen“ beschreibt das äußere Erscheinungsbild oder Befinden (`gut / müde aussehen`)."
            ],
            [
              "c",
              "to watch / view",
              "Watch something is „ansehen“.",
              "Etwas betrachten heißt „ansehen“."
            ],
            [
              "d",
              "to choose / pick",
              "Choose is „aussuchen“.",
              "Wählen heißt „aussuchen“."
            ]
          ],
          "correct": "b",
          "shortDe": "„aussehen“ = to look / appear (`sieht aus · sah aus · ausgesehen`).",
          "shortEn": "“aussehen” = to look (appearance).",
          "tipDe": "Wichtige Sätze: „Das sieht gut aus!“ (That looks good!) & „Wie sieht die Wohnung aus?“ (What does the apartment look like?)!",
          "tipEn": "Never translate “What does it look like?” with `mag`! Use „Wie sieht ... aus?“ (`sieht aus · sah aus`)!"
      }),
      dailyItem({
          "num": 7,
          "id": "vd5-07",
          "term": "ausgeben",
          "posDe": "Verb",
          "sentenceDe": "Im Urlaub gebe ich leider immer viel mehr Geld für Essen und Souvenirs aus als geplant.",
          "sentenceEn": "On vacation I unfortunately always spend much more money on food and souvenirs than planned.",
          "options": [
            [
              "a",
              "to give up / quit",
              "Give up is „aufgeben“ (`aus-geben` vs. `auf-geben`!).",
              "Vorsicht: „aufgeben“ = give up; „ausgeben“ = spend money!"
            ],
            [
              "b",
              "to earn / make pay",
              "Earn money is „verdienen“.",
              "Geld bekommen durch Arbeit heißt „verdienen“."
            ],
            [
              "c",
              "to spend / pay out",
              "Correct: „Geld ausgeben (für)“ (gibt aus · gab aus · hat ausgegeben) = spend money.",
              "Richtig: „Geld ausgeben“ bedeutet „Geld beim Kaufen bezahlen / verbrauchen“ (`die Ausgaben` = expenses)."
            ],
            [
              "d",
              "to give back / return",
              "Give back is „zurückgeben“.",
              "Wiedergeben heißt „zurückgeben“."
            ]
          ],
          "correct": "c",
          "shortDe": "„ausgeben“ = to spend money (`die Ausgaben` = expenses).",
          "shortEn": "“ausgeben” = to spend (money).",
          "tipDe": "Wichtig im Finanzen-Kontext: „Geld ausgeben“ (spend money) vs. „Zeit verbringen“ (spend time)! Niemals „Zeit ausgeben“ sagen!",
          "tipEn": "BIG CONTRAST: spend MONEY = „Geld ausgeben“ vs. spend TIME = „Zeit verbringen“!"
      }),
      dailyItem({
          "num": 8,
          "id": "vd5-08",
          "term": "einschalten",
          "posDe": "Verb",
          "sentenceDe": "Es wird langsam dunkel im Zimmer – kannst du bitte die Schreibtischlampe einschalten?",
          "sentenceEn": "It is slowly getting dark in the room — can you please switch on the desk lamp?",
          "options": [
            [
              "a",
              "to turn off / switch off",
              "Switch off is „ausschalten“ (opposite!).",
              "Ausmachen heißt „ausschalten“."
            ],
            [
              "b",
              "to unplug / pull out",
              "Unplug is „ausstecken“.",
              "Kabel ziehen heißt „ausstecken“."
            ],
            [
              "c",
              "to lock / shut tight",
              "Lock is „abschließen“.",
              "Absperren heißt „abschließen“."
            ],
            [
              "d",
              "to turn on / switch on",
              "Correct: „einschalten“ (= anmachen) switches on electricity, lights, radio, or heating.",
              "Richtig: „einschalten“ (ein + schalten) nutzt man für Strom, Licht, TV, Handy oder Heizung."
            ]
          ],
          "correct": "d",
          "shortDe": "„einschalten“ = to turn/switch on (Geräte/Licht).",
          "shortEn": "“einschalten” = to turn on (a device/light).",
          "tipDe": "Gegensatzpaar für alle Geräte: „einschalten“ (turn ON -> anmachen) vs. „ausschalten“ (turn OFF -> ausmachen)!",
          "tipEn": "Clean device switch pair: „einschalten“ (switch ON) vs. „ausschalten“ (switch OFF)!"
      }),
      dailyItem({
          "num": 9,
          "id": "vd5-09",
          "term": "ausschalten",
          "posDe": "Verb",
          "sentenceDe": "Bitte schalten Sie Ihr Mobiltelefon vor Beginn der schriftlichen Prüfung komplett aus.",
          "sentenceEn": "Please turn off your mobile phone completely before the start of the written exam.",
          "options": [
            [
              "a",
              "to turn off / switch off",
              "Correct: „ausschalten“ (= ausmachen) turns off a phone, TV, stove, or light.",
              "Richtig: „ausschalten“ = ein elektronisches Gerät oder Licht abschalten."
            ],
            [
              "b",
              "to switch on / start up",
              "Switch on is „einschalten“.",
              "Starten heißt „einschalten“."
            ],
            [
              "c",
              "to charge / power up",
              "Charge a phone is „aufladen“.",
              "Akku füllen heißt „aufladen“."
            ],
            [
              "d",
              "to mute / put on silent",
              "Mute/silent is „lautlos stellen“.",
              "Stumm machen heißt „lautlos stellen“."
            ]
          ],
          "correct": "a",
          "shortDe": "„ausschalten“ = to turn/switch off.",
          "shortEn": "“ausschalten” = to switch off / turn off.",
          "tipDe": "Steht am Anfang fast jeder telc-Prüfungsanweisung: „Bitte schalten Sie Ihre Handys aus!“",
          "tipEn": "Heard at the start of every exam: „Handy ausschalten“ = turn off your phone!"
      }),
      dailyItem({
          "num": 10,
          "id": "vd5-10",
          "term": "vorbereiten",
          "posDe": "Verb",
          "sentenceDe": "Für die Präsentation morgen Abend muss ich heute noch ein paar Folien vorbereiten.",
          "sentenceEn": "For the presentation tomorrow evening, I still have to prepare a few slides today.",
          "options": [
            [
              "a",
              "to repair / fix",
              "Remember the false friend! „reparieren“ = repair; „vorbereiten“ = prepare!",
              "Verwechslungsgefahr! „reparieren“ = repair, „vorbereiten“ = prepare!"
            ],
            [
              "b",
              "to prepare / get ready",
              "Correct: „vorbereiten“ (`sich auf die Prüfung vorbereiten`) means to prepare for something (`die Vorbereitung`).",
              "Richtig: „vorbereiten“ = etwas für einen Termin oder Test fertigmachen."
            ],
            [
              "c",
              "to suggest / advise",
              "Suggest is „vorschlagen“.",
              "Eine Idee nennen heißt „vorschlagen“."
            ],
            [
              "d",
              "to delay / move",
              "Delay is „verschieben“.",
              "Auf später legen heißt „verschieben“."
            ]
          ],
          "correct": "b",
          "shortDe": "„vorbereiten“ = to prepare (`die Vorbereitung`, Partizip II: vorbereitet).",
          "shortEn": "“vorbereiten” = to prepare.",
          "tipDe": "Wörtlich „vor“ (before) + „bereiten“ (make ready) = make ready beforehand = prepare!",
          "tipEn": "Literal sense helps: „vor“ (before) + „bereiten“ (ready) -> prepare! Partizip II: „vorbereitet“."
      }),
      dailyItem({
          "num": 11,
          "id": "vd5-11",
          "term": "vorschlagen",
          "posDe": "Verb",
          "sentenceDe": "Ich schlage vor, dass wir uns schon um 17 Uhr vor dem Kinoeingang treffen.",
          "sentenceEn": "I suggest that we meet already at 5 p.m. in front of the cinema entrance.",
          "options": [
            [
              "a",
              "to hit / strike out",
              "Watch out: „schlagen“ alone = hit; „VOR-schlagen“ = suggest / propose (`der Vorschlag`)!",
              "Nicht wörtlich nehmen: „schlagen“ = schlagen, aber „vor-schlagen“ = eine Idee machen!"
            ],
            [
              "b",
              "to decide / choose",
              "Decide is „entscheiden“.",
              "Wählen heißt „entscheiden“."
            ],
            [
              "c",
              "to suggest / propose",
              "Correct: „vorschlagen“ (schlägt vor · schlug vor · vorgeschlagen) = make a suggestion.",
              "Richtig: „vorschlagen“ = einen Plan oder eine Idee einbringen (`der Vorschlag`)."
            ],
            [
              "d",
              "to look up / check",
              "Look up a word is „nachschlagen“ (`vor-` vs. `nach-`!).",
              "Ein Wort im Lexikon suchen heißt „nachschlagen“!"
            ]
          ],
          "correct": "c",
          "shortDe": "„vorschlagen“ = to suggest (`schlägt vor · schlug vor · vorgeschlagen`).",
          "shortEn": "“vorschlagen” = to suggest / propose.",
          "tipDe": "Top-Wort für telc Sprechen Teil 3: „Ich schlage vor, wir ...“ & „Das ist ein guter Vorschlag!“!",
          "tipEn": "Gold phrase for Speaking Part 3: „Ich schlage vor, dass ...“ (I suggest that...). Noun: „der Vorschlag“."
      }),
      dailyItem({
          "num": 12,
          "id": "vd5-12",
          "term": "vorstellen",
          "posDe": "Verb",
          "sentenceDe": "Zu Beginn des Kurses soll jeder sich und sein Heimatland kurz vorstellen.",
          "sentenceEn": "At the start of the course, everyone is supposed to briefly introduce themselves and their home country.",
          "options": [
            [
              "a",
              "to put / set outside",
              "Put outside is „rausstellen“.",
              "Nach draußen tun heißt „rausstellen“."
            ],
            [
              "b",
              "to order / deliver",
              "Order is „bestellen“.",
              "Ordern heißt „bestellen“."
            ],
            [
              "c",
              "to build / produce",
              "Manufacture is „herstellen“ (`vorstellen` vs. `herstellen`!).",
              "Produzieren heißt „herstellen“ (`her-` vs. `vor-`)!"
            ],
            [
              "d",
              "to introduce / imagine",
              "Correct: „vorstellen“ = introduce someone/yourself (`Darf ich mich vorstellen?`) OR „sich (Dat.) etwas vorstellen“ = imagine.",
              "Richtig: „vorstellen“ = jemanden bekannt machen (oder mit Dativ: sich etwas im Kopf ausmalen)."
            ]
          ],
          "correct": "d",
          "shortDe": "„vorstellen“ = to introduce (`vorstellen`) / imagine (`sich vorstellen`).",
          "shortEn": "“vorstellen” = to introduce (or imagine).",
          "tipDe": "Zwei häufige Sätze: „Darf ich mich vorstellen?“ (introduce myself) & „Das kann ich mir gut vorstellen!“ (I can imagine that!).",
          "tipEn": "Notice reflexive case: „Ich stelle MICH (Acc.) vor“ = introduce myself; „Ich stelle MIR (Dat.) etwas vor“ = imagine!"
      }),
      dailyItem({
          "num": 13,
          "id": "vd5-13",
          "term": "vorlesen",
          "posDe": "Verb",
          "sentenceDe": "Abends liest der Vater seinen Kindern vor dem Einschlafen noch eine kurze Geschichte vor.",
          "sentenceEn": "In the evening before bedtime, the father still reads a short story aloud to his children.",
          "options": [
            [
              "a",
              "to read aloud / recite",
              "Correct: „vorlesen“ (liest vor · las vor · vorgelesen) = read out loud so others can listen.",
              "Richtig: „vorlesen“ = einen Text laut für andere Zuhörer lesen."
            ],
            [
              "b",
              "to read quietly / scan",
              "Silent reading is „lesen“.",
              "Still für sich heißt „lesen“."
            ],
            [
              "c",
              "to prepare / study up",
              "Prepare is „vorbereiten“.",
              "Vorbereiten heißt „vorbereiten“."
            ],
            [
              "d",
              "to misread / mistake",
              "Misread is „sich verlesen“.",
              "Falsch lesen heißt „sich verlesen“."
            ]
          ],
          "correct": "a",
          "shortDe": "„vorlesen“ = to read aloud (`liest vor · las vor · vorgelesen`).",
          "shortEn": "“vorlesen” = to read aloud (to someone).",
          "tipDe": "Unterscheide: „Ich lese ein Buch“ (for myself) vs. „Ich lese dir die E-Mail vor“ (aloud for you)!",
          "tipEn": "Follows „lesen“ (`du liest vor · las vor · vorgelesen`). Think: read IN FRONT OF (`vor`) others = read aloud!"
      }),
      dailyItem({
          "num": 14,
          "id": "vd5-14",
          "term": "nachsehen",
          "posDe": "Verb",
          "sentenceDe": "Einen Moment bitte, ich sehe sofort im Computer nach, ob der Termin noch frei ist.",
          "sentenceEn": "One moment please, I will check in the computer right away whether the slot is still free.",
          "options": [
            [
              "a",
              "to watch TV / view",
              "Watch TV is „fernsehen“.",
              "TV schauen heißt „fernsehen“."
            ],
            [
              "b",
              "to check / look up",
              "Correct: „nachsehen / nachschauen“ (sieht nach · sah nach · nachgesehen) = check/look up info.",
              "Richtig: „nachsehen“ = etwas kurz prüfen oder nachschlagen, ob es stimmt/da ist."
            ],
            [
              "c",
              "to see off / wave",
              "Watch someone walk away is „hinterhersehen“.",
              "Hinterherschauen heißt „hinterhersehen“."
            ],
            [
              "d",
              "to overlook / miss",
              "Overlook is „übersehen“ (`über-` vs. `nach-`!).",
              "Nicht bemerken heißt „übersehen“!"
            ]
          ],
          "correct": "b",
          "shortDe": "„nachsehen“ = to check / look up (`sieht nach · sah nach`).",
          "shortEn": "“nachsehen” = to check / look into.",
          "tipDe": "Super häufig am Telefon / Empfang im Hörverstehen: „Ich sehe gleich mal nach!“ (= Let me check right away!).",
          "tipEn": "Common receptionist phrase in Listening: „Moment, ich sehe kurz nach“ = Wait, let me check!"
      }),
      dailyItem({
          "num": 15,
          "id": "vd5-15",
          "term": "nachfragen",
          "posDe": "Verb",
          "sentenceDe": "Wenn Ihnen im Brief etwas unklar ist, können Sie jederzeit telefonisch bei uns nachfragen.",
          "sentenceEn": "If anything in the letter is unclear to you, you can follow up / ask us by phone anytime.",
          "options": [
            [
              "a",
              "to answer / reply",
              "Answer is „antworten“.",
              "Antwort geben heißt „antworten“."
            ],
            [
              "b",
              "to apologize / excuse",
              "Apologize is „sich entschuldigen“.",
              "Um Entschuldigung bitten heißt „sich entschuldigen“."
            ],
            [
              "c",
              "to follow up / ask again",
              "Correct: „nachfragen“ means asking again / checking back for details (`die Nachfrage`).",
              "Richtig: „nachfragen“ = noch einmal genauer fragen, um sicherzugehen."
            ],
            [
              "d",
              "to ask / seek permission",
              "Ask permission is „um Erlaubnis bitten“.",
              "Um Erlaubnis fragen heißt „bitten“."
            ]
          ],
          "correct": "c",
          "shortDe": "„nachfragen“ = to follow up / ask again (`die Nachfrage`).",
          "shortEn": "“nachfragen” = to ask again / follow up.",
          "tipDe": "Wird oft in Anzeigen & Behördenbriefen benutzt: „Bei Rückfragen / Wenn Sie nachfragen möchten ...“!",
          "tipEn": "Easy root: „nach“ (again/follow-up) + „fragen“ (ask) -> follow up / inquire further."
      }),
      dailyItem({
          "num": 16,
          "id": "vd5-16",
          "term": "mitmachen",
          "posDe": "Verb",
          "sentenceDe": "Bei dem Fotowettbewerb unserer Stadt kann jeder kostenlos mitmachen.",
          "sentenceEn": "Anyone can join in / participate in our city’s photo contest for free.",
          "options": [
            [
              "a",
              "to watch / observe",
              "Watch is „zusehen“.",
              "Nur schauen heißt „zusehen“."
            ],
            [
              "b",
              "to organize / plan",
              "Organize is „organisieren“.",
              "Planen heißt „organisieren“."
            ],
            [
              "c",
              "to bring / take along",
              "Bring along is „mitbringen“.",
              "Mitnehmen heißt „mitnehmen“."
            ],
            [
              "d",
              "to join in / take part",
              "Correct: „mitmachen (bei + Dativ)“ = „teilnehmen“ (friendly everyday word for join in/participate).",
              "Richtig: „mitmachen“ = gemeinsam mit anderen an einer Aktion/einem Spiel teilnehmen!"
            ]
          ],
          "correct": "d",
          "shortDe": "„mitmachen (bei)“ = to join in / take part (= teilnehmen).",
          "shortEn": "“mitmachen” = to join in / participate.",
          "tipDe": "Alltags-Synonym für das formellere „teilnehmen an“: „Willst du bei unserem Spiel mitmachen?“ (= „teilnehmen“)!",
          "tipEn": "Casual synonym for „teilnehmen an“ (`mitmachen bei` = join in with)!"
      }),
      dailyItem({
          "num": 17,
          "id": "vd5-17",
          "term": "weitergehen",
          "posDe": "Verb",
          "sentenceDe": "Nach einer kurzen Kaffeepause geht unsere Sitzung pünktlich um 15 Uhr weiter.",
          "sentenceEn": "After a short coffee break, our meeting continues / goes on punctually at 3 p.m.",
          "options": [
            [
              "a",
              "to continue / carry on",
              "Correct: „weitergehen“ (`weiter` + `gehen`, ging weiter · ist weitergegangen) = go on / continue.",
              "Richtig: „weitergehen“ = fortgesetzt werden oder zu Fuß seinen Weg fortsetzen!"
            ],
            [
              "b",
              "to end / come to a stop",
              "End is „aufhören“.",
              "Zu Ende sein heißt „aufhören“."
            ],
            [
              "c",
              "to go away / head out",
              "Go away is „weggehen“.",
              "Sich entfernen heißt „weggehen“."
            ],
            [
              "d",
              "to turn around / go back",
              "Turn around is „umkehren“.",
              "Zurückgehen heißt „umkehren“."
            ]
          ],
          "correct": "a",
          "shortDe": "„weitergehen“ = to continue / go on (`Es geht weiter!`).",
          "shortEn": "“weitergehen” = to continue / carry on.",
          "tipDe": "„weiter-“ zeigt immer Fortsetzung: „weitergehen“ (continue), „weiterfahren“ (drive on), „weitermachen“ (keep going)!",
          "tipEn": "Prefix „weiter-“ always means “continue / keep going”: `weitergehen`, `weitermachen`, `weiterlesen`!"
      }),
      dailyItem({
          "num": 18,
          "id": "vd5-18",
          "term": "zurückkommen",
          "posDe": "Verb",
          "sentenceDe": "Wann kommst du ungefähr von deiner Dienstreise aus München wieder zurück?",
          "sentenceEn": "Around when are you coming back from your business trip from Munich?",
          "options": [
            [
              "a",
              "to depart / start",
              "Depart is „losfahren“.",
              "Starten heißt „losfahren“."
            ],
            [
              "b",
              "to come back / return",
              "Correct: „zurückkommen“ (kam zurück · ist zurückgekommen) = return / come back (`die Rückkehr`).",
              "Richtig: „zurückkommen“ = wieder an den Ausgangsort heimkehren (Perfekt mit SEIN!)."
            ],
            [
              "c",
              "to stay / remain put",
              "Stay is „bleiben“.",
              "Dableiben heißt „bleiben“."
            ],
            [
              "d",
              "to arrive / show up",
              "Be late is „sich verspäten“.",
              "Zu spät kommen heißt „sich verspäten“."
            ]
          ],
          "correct": "b",
          "shortDe": "„zurückkommen“ = to come back / return (`ist zurückgekommen`).",
          "shortEn": "“zurückkommen” = to come back / return.",
          "tipDe": "Immer mit SEIN im Perfekt: „Wann bist du zurückgekommen?“ (nicht `habe`)!",
          "tipEn": "Takes „sein“ in Perfekt (`ist zurückgekommen`). Notice „zurück“ separates at the end in present tense!"
      }),
      dailyItem({
          "num": 19,
          "id": "vd5-19",
          "term": "anziehen",
          "posDe": "Verb",
          "sentenceDe": "Draußen ist es sehr windig – zieh dir lieber deine warme Winterjacke an!",
          "sentenceEn": "It is very windy outside — better put on your warm winter jacket!",
          "options": [
            [
              "a",
              "to take off / undress",
              "Take off is „ausziehen“ (opposite!).",
              "Kleidung ablegen heißt „ausziehen“."
            ],
            [
              "b",
              "to move / relocate",
              "Move homes is „umziehen“ (look at all the `-ziehen` prefixes!).",
              "Die Wohnung wechseln heißt „umziehen“."
            ],
            [
              "c",
              "to put on / get dressed",
              "Correct: „(sich) etwas anziehen“ (zog an · angezogen) = put clothes on (`sich anziehen` = get dressed).",
              "Richtig: „anziehen“ = Kleidung anlegen (Gegenteil: ausziehen)."
            ],
            [
              "d",
              "to pull / drag away",
              "Pull away is „wegziehen“.",
              "Wegbewegen heißt „wegziehen“."
            ]
          ],
          "correct": "c",
          "shortDe": "„anziehen“ = to put on clothes (`zog an · hat angezogen`).",
          "shortEn": "“anziehen” = to put on (clothes) / get dressed.",
          "tipDe": "Wichtige Kleidungs-/Wohnungs-Verben mit „ziehen“: „anziehen“ (put on), „ausziehen“ (take off / move out), „umziehen“ (change clothes / move flat)!",
          "tipEn": "Essential „ziehen“ verbs: „anziehen“ (put on), „ausziehen“ (take off / move out), „umziehen“ (move house / change clothes)!"
      }),
      dailyItem({
          "num": 20,
          "id": "vd5-20",
          "term": "ausziehen",
          "posDe": "Verb",
          "sentenceDe": "Bei uns im Flur ziehen alle Gäste immer zuerst ihre nassen Schuhe aus.",
          "sentenceEn": "In our hallway, all guests always take off their wet shoes first.",
          "options": [
            [
              "a",
              "to put on / wear shoes",
              "Put on is „anziehen“ (opposite!).",
              "Schuhe anlegen heißt „anziehen“."
            ],
            [
              "b",
              "to clean / polish shoes",
              "Clean is „putzen“.",
              "Saubermachen heißt „putzen“."
            ],
            [
              "c",
              "to buy / shop for gear",
              "Buy is „kaufen“.",
              "Kaufen heißt „kaufen“."
            ],
            [
              "d",
              "to take off / move out",
              "Correct: „etwas ausziehen“ = take off shoes/coat; „aus einer Wohnung ausziehen“ (ist ausgezogen!) = move out.",
              "Richtig: „ausziehen“ = Kleidung ausziehen (mit haben) ODER aus der Wohnung wegziehen (mit sein)!"
            ]
          ],
          "correct": "d",
          "shortDe": "„ausziehen“ = take off (clothes) / move out (apartment).",
          "shortEn": "“ausziehen” = to take off (clothes) / move out.",
          "tipDe": "Perfekt-Wechsel beachten: „Ich HABE den Mantel ausgezogen“ (take off) vs. „Ich BIN aus der Wohnung ausgezogen“ (move out)!",
          "tipEn": "Two common B1 uses: „Schuhe ausziehen“ (take off shoes — `haben`) & „aus der Wohnung ausziehen“ (move out — `sein`)!"
      }),
    ],
  },
  {
    id: "vocab-daily-06",
    orderNumber: 26,
    cefrLevel: "B1",
    testType: "daily_everyday",
    titleDe: "Alltagswörter 6 · Unregelmäßige Verben 1 (Stammformen & Vokalwechsel)",
    titleEn: "Daily Words 6 · Core Irregular Verbs 1 (Stem Changes & Past)",
    themeDe: "tragen, halten, lassen, schlafen, nehmen, geben, treffen, werfen & Stammformen",
    themeEn: "tragen, halten, lassen, schlafen, nehmen, geben, treffen, werfen & past forms",
    descriptionDe: "20 zentrale unregelmäßige Verben mit Vokalwechsel (a->ä, e->i/ie) – trainiert gleichzeitig die Bedeutung und die unregelmäßigen Formen.",
    descriptionEn: "20 essential irregular German verbs with vowel changes (a->ä, e->i/ie), teaching both meaning and irregular present/past forms.",
    recommendedMinutes: 12,
    passThreshold: 12,
    questions: [
      dailyItem({
          "num": 1,
          "id": "vd6-01",
          "term": "tragen (trägt · trug · getragen)",
          "posDe": "Verb",
          "sentenceDe": "Im Winter trägt mein Großvater draußen immer einen warmen Mantel und eine Mütze.",
          "sentenceEn": "In winter my grandfather always wears a warm coat and a hat outside.",
          "options": [
            [
              "a",
              "to carry / wear",
              "Correct: „tragen“ means carrying a bag/box OR wearing clothes/glasses (`du trägst, er trägt, trug, hat getragen`).",
              "Richtig: „tragen“ = etwas heben/transportieren ODER Kleidung/Brille anhaben!"
            ],
            [
              "b",
              "to ask / question",
              "Watch out: „fragen“ (with f) = ask; „tragen“ (with t) = carry/wear!",
              "Nicht mit „fragen“ (= ask) verwechseln: „tragen“ = carry/wear!"
            ],
            [
              "c",
              "to hit / beat up",
              "Hit is „schlagen“.",
              "Schlagen heißt „schlagen“."
            ],
            [
              "d",
              "to drive / steer",
              "Drive is „fahren“.",
              "Fahren heißt „fahren“."
            ]
          ],
          "correct": "a",
          "shortDe": "„tragen“ = carry / wear (`trägt · trug · getragen`).",
          "shortEn": "“tragen” = to carry / wear.",
          "tipDe": "Wichtige Stammformen: er trägt (Umlaut a->ä!), Präteritum: trug, Perfekt: hat getragen!",
          "tipEn": "Irregular forms: `du trägst / er trägt`, past `trug`, Perfekt `hat getragen`. Covers both carry & wear!"
      }),
      dailyItem({
          "num": 2,
          "id": "vd6-02",
          "term": "fahren (fährt · fuhr · gefahren)",
          "posDe": "Verb",
          "sentenceDe": "Nächsten Monat fährt meine Kollegin für zwei Wochen mit dem Zug nach Italien.",
          "sentenceEn": "Next month my colleague is traveling/going to Italy by train for two weeks.",
          "options": [
            [
              "a",
              "to walk / go on foot",
              "Walk on foot is „zu Fuß gehen“ / „laufen“.",
              "Zu Fuß heißt „gehen“."
            ],
            [
              "b",
              "to drive / travel",
              "Correct: „fahren“ (fährt · fuhr · ist gefahren) = go by car, bike, bus, or train.",
              "Richtig: „fahren“ = sich mit einem Fahrzeug fortbewegen (Perfekt meistens mit SEIN!)."
            ],
            [
              "c",
              "to fly / take off",
              "Fly is „fliegen“.",
              "Mit dem Flugzeug heißt „fliegen“."
            ],
            [
              "d",
              "to fall / drop down",
              "Fall is „fallen“ (`fährt` vs. `fällt`!).",
              "Fallen heißt „fallen“ (`er fährt` vs. `er fällt`)!"
            ]
          ],
          "correct": "b",
          "shortDe": "„fahren“ = drive / ride / go (`fährt · fuhr · ist gefahren`).",
          "shortEn": "“fahren” = to drive / go (by vehicle).",
          "tipDe": "Stammformen: du fährst, er fährt -> Präteritum: fuhr -> Perfekt: ist gefahren (SEIN bei Ortswechsel!).",
          "tipEn": "Stammformen: `er fährt · fuhr · ist gefahren`. Use `sein` whenever going from A to B!"
      }),
      dailyItem({
          "num": 3,
          "id": "vd6-03",
          "term": "fallen (fällt · fiel · gefallen)",
          "posDe": "Verb",
          "sentenceDe": "Pass auf der glatten Straße auf, sonst fällst du noch hin und verletzt dich!",
          "sentenceEn": "Watch out on the slippery street, otherwise you’ll fall down and hurt yourself!",
          "options": [
            [
              "a",
              "to fill / pour",
              "Fill is „füllen“ (with ü)!",
              "Voll machen heißt „füllen“ (mit ü)."
            ],
            [
              "b",
              "to miss / lack",
              "Lack/be missing is „fehlen“ (watch `fallen` vs. `fehlen` vs. `fühlen`!).",
              "Vorsicht: „fehlen“ = be missing, „fühlen“ = feel, „fallen“ = fall!"
            ],
            [
              "c",
              "to fall / drop",
              "Correct: „fallen“ (fällt · fiel · ist gefallen) = to fall/drop down.",
              "Richtig: „fallen“ = stürzen / nach unten sinken (Perfekt mit SEIN!)."
            ],
            [
              "d",
              "to please / like",
              "Note: „gefallen“ (inseparable) means to like/appeal (`Es gefällt mir`), whereas „fallen“ = fall!",
              "„Es gefällt mir“ = I like it; „fallen“ = stürzen!"
            ]
          ],
          "correct": "c",
          "shortDe": "„fallen“ = to fall (`fällt · fiel · ist gefallen`).",
          "shortEn": "“fallen” = to fall.",
          "tipDe": "Achte auf die 4 ähnlichen Wörter: „fallen“ (fall), „fehlen“ (be missing), „fühlen“ (feel), „gefallen“ (please/like)!",
          "tipEn": "4 words learners mix up: `fallen` (fall), `fehlen` (lack), `fühlen` (feel), `gefallen` (like)!"
      }),
      dailyItem({
          "num": 4,
          "id": "vd6-04",
          "term": "halten (hält · hielt · gehalten)",
          "posDe": "Verb",
          "sentenceDe": "Entschuldigung, hält dieser Bus auch direkt am neuen Krankenhaus?",
          "sentenceEn": "Excuse me, does this bus also stop directly at the new hospital?",
          "options": [
            [
              "a",
              "to heal / cure",
              "Heal is „heilen“.",
              "Gesund werden heißt „heilen“."
            ],
            [
              "b",
              "to help / assist",
              "Help is „helfen“.",
              "Helfen heißt „helfen“."
            ],
            [
              "c",
              "to get / fetch",
              "Fetch is „holen“.",
              "Holen heißt „holen“."
            ],
            [
              "d",
              "to stop / hold",
              "Correct: „halten“ (hält · hielt · hat gehalten) = stop (`der Bus hält`), hold (`festhalten`), or keep (`ein Versprechen halten`).",
              "Richtig: „halten“ = stoppen (die Haltestelle!) oder etwas fest in der Hand halten."
            ]
          ],
          "correct": "d",
          "shortDe": "„halten“ = stop / hold (`hält · hielt · gehalten`, die Haltestelle).",
          "shortEn": "“halten” = to stop (bus/train) / hold.",
          "tipDe": "Daher kommt „die Haltestelle“ (= bus/tram stop)! Formen: du hältst, er hält -> hielt -> hat gehalten!",
          "tipEn": "Notice the link to „die Haltestelle“ (bus stop)! Forms: `er hält` (no extra `-t`!), `hielt`, `hat gehalten`."
      }),
      dailyItem({
          "num": 5,
          "id": "vd6-05",
          "term": "lassen (lässt · ließ · gelassen)",
          "posDe": "Verb",
          "sentenceDe": "Ich habe meinen Regenschirm gestern leider im Restaurant stehen lassen.",
          "sentenceEn": "Unfortunately I left my umbrella standing in the restaurant yesterday.",
          "options": [
            [
              "a",
              "to let / leave",
              "Correct: „lassen“ (lässt · ließ · hat gelassen) = let/allow, leave behind (`liegen lassen`), or have someone do something (`reparieren lassen`).",
              "Richtig: „lassen“ = erlauben, etwas irgendwo vergessen/zurücklassen oder etwas machen lassen!"
            ],
            [
              "b",
              "to read / study",
              "Watch out: „lesen“ (e->ie: liest!) = read; „lassen“ (a->ä: lässt!) = let/leave!",
              "Nicht verwechseln: „lesen (liest)“ = read, „lassen (lässt)“ = let/leave!"
            ],
            [
              "c",
              "to lend / borrow",
              "Borrow is „leihen“.",
              "Ausleihen heißt „leihen“."
            ],
            [
              "d",
              "to run / walk",
              "Run is „laufen“.",
              "Rennen heißt „laufen“."
            ]
          ],
          "correct": "a",
          "shortDe": "„lassen“ = let / allow / leave behind (`lässt · ließ · gelassen`).",
          "shortEn": "“lassen” = to let / leave / have (sth) done.",
          "tipDe": "3 Top-Strukturen in B1: „Lass mich in Ruhe!“ (let), „Handy zu Hause lassen“ (leave), „Auto reparieren lassen“ (have repaired)!",
          "tipEn": "Super versatile B1 verb: `du lässt / er lässt · ließ · hat gelassen` (let, leave behind, have sth done)."
      }),
      dailyItem({
          "num": 6,
          "id": "vd6-06",
          "term": "schlafen (schläft · schlief · geschlafen)",
          "posDe": "Verb",
          "sentenceDe": "Am Sonntag schläft die ganze Familie aus und frühstückt erst um zehn Uhr.",
          "sentenceEn": "On Sunday the whole family sleeps in and only has breakfast at ten o’clock.",
          "options": [
            [
              "a",
              "to strike",
              "Hit is „schlagen“ (`schlägt` vs. `schläft`!).",
              "Vorsicht: „schlagen“ = hit; „schlafen“ = sleep!"
            ],
            [
              "b",
              "to sleep",
              "Correct: „schlafen“ (schläft · schlief · hat geschlafen) means to sleep (`ausschlafen` = sleep in).",
              "Richtig: „schlafen“ = schlafen (`er schläft · schlief · geschlafen`)."
            ],
            [
              "c",
              "to lock",
              "Close is „schließen“ (`schloss · geschlossen`).",
              "Zumachen heißt „schließen“."
            ],
            [
              "d",
              "to pull",
              "Drag is „schleppen“.",
              "Schwer tragen heißt „schleppen“."
            ]
          ],
          "correct": "b",
          "shortDe": "„schlafen“ = to sleep (`schläft · schlief · geschlafen`).",
          "shortEn": "“schlafen” = to sleep.",
          "tipDe": "Stammformen merken: er schläft (ä!), er schlief (ie!), hat geschlafen! Mit „aus-“: „ausschlafen“ = sleep in!",
          "tipEn": "Stammformen: `er schläft · schlief · hat geschlafen` (also `ausschlafen` = sleep in!)."
      }),
      dailyItem({
          "num": 7,
          "id": "vd6-07",
          "term": "laufen (läuft · lief · gelaufen)",
          "posDe": "Verb",
          "sentenceDe": "Mein Computer läuft nach dem Update heute wieder super schnell!",
          "sentenceEn": "My computer is running super fast again today after the update!",
          "options": [
            [
              "a",
              "to buy / shop",
              "Watch out: „kaufen“ = buy; „laufen“ = walk/run!",
              "Nicht verwechseln: „kaufen“ (mit k) = buy, „laufen“ (mit l) = walk/run!"
            ],
            [
              "b",
              "to laugh / smile",
              "Laugh is „lachen“.",
              "Lachen heißt „lachen“."
            ],
            [
              "c",
              "to walk / run",
              "Correct: „laufen“ (läuft · lief · ist gelaufen) means walking briskly, jogging, OR running smoothly (`Alles läuft gut!`).",
              "Richtig: „laufen“ = zu Fuß gehen/rennen oder „funktionieren“ („Der Film läuft um 20 Uhr“)."
            ],
            [
              "d",
              "to borrow / lend",
              "Lend is „leihen“.",
              "Leihen heißt „leihen“."
            ]
          ],
          "correct": "c",
          "shortDe": "„laufen“ = walk / run / work (`läuft · lief · ist gelaufen`).",
          "shortEn": "“laufen” = to walk / run (or be running/showing).",
          "tipDe": "Toller Umlaut `au -> äu` (`er läuft`!) und Perfekt mit SEIN (`ist gelaufen`). Kino: „Welcher Film läuft heute?“ (= What’s playing?)!",
          "tipEn": "Vowel change `au -> äu`: `du läufst / er läuft`, past `lief`, Perfekt `ist gelaufen`. Also “What’s showing at the cinema?”"
      }),
      dailyItem({
          "num": 8,
          "id": "vd6-08",
          "term": "waschen (wäscht · wusch · gewaschen)",
          "posDe": "Verb",
          "sentenceDe": "Ich muss am Samstag dringend noch meine Arbeitskleidung waschen.",
          "sentenceEn": "On Saturday I urgently still have to wash my work clothes.",
          "options": [
            [
              "a",
              "to grow / increase",
              "Watch out: „wachsen“ (wächst · wuchs) = grow; „waschen“ (wäscht · wusch) = wash!",
              "RIESIGE SPELLING-FALLE! „waCHSen“ = grow, „waSCHen“ = wash!"
            ],
            [
              "b",
              "to wake / get up",
              "Wake up is „aufwachen“.",
              "Wach werden heißt „aufwachen“."
            ],
            [
              "c",
              "to wish / desire",
              "Wish is „wünschen“.",
              "Wünschen heißt „wünschen“."
            ],
            [
              "d",
              "to wash / clean",
              "Correct: „waschen“ (wäscht · wusch · hat gewaschen) = to wash.",
              "Richtig: „waschen“ = mit Wasser/Waschmittel sauber machen (`die Wäsche` = laundry)."
            ]
          ],
          "correct": "d",
          "shortDe": "„waschen“ = to wash (`wäscht · wusch · gewaschen`, vs. wachsen = grow!).",
          "shortEn": "“waschen” = to wash (vs. wachsen = grow!).",
          "tipDe": "Pass auf den Buchstabendreher auf: waSCHen (wash -> die Waschmaschine) vs. waCHSen (grow -> er wächst)!",
          "tipEn": "Classic look-alike pair: `waschen` (to wash -> `wäscht · wusch`) vs. `wachsen` (to grow -> `wächst · wuchs`)!"
      }),
      dailyItem({
          "num": 9,
          "id": "vd6-09",
          "term": "einladen (lädt ein · lud ein · eingeladen)",
          "posDe": "Verb",
          "sentenceDe": "Mein Kollege lädt am Freitag das ganze Team zu seinem runden Geburtstag ein.",
          "sentenceEn": "My colleague is inviting the whole team on Friday to his milestone birthday.",
          "options": [
            [
              "a",
              "to invite / load in",
              "Correct: „einladen“ (lädt ein · lud ein · hat eingeladen) = invite someone (`die Einladung`).",
              "Richtig: „einladen“ = jemanden als Gast zu einem Fest oder Essen bitten (`er lädt ein`!)."
            ],
            [
              "b",
              "to enter / go inside",
              "Watch out: „der Laden“ = shop; verb „einladen“ = invite!",
              "„der Laden“ = Geschäft, aber Verb „einladen“ = jemanden zu sich bitten!"
            ],
            [
              "c",
              "to arrive / check in",
              "Arrive is „ankommen“.",
              "Ankommen heißt „ankommen“."
            ],
            [
              "d",
              "to pack / unload",
              "Unload is „ausladen“.",
              "Auspacken heißt „ausladen“."
            ]
          ],
          "correct": "a",
          "shortDe": "„einladen“ = to invite (`du lädst ein / er lädt ein · lud ein · eingeladen`).",
          "shortEn": "“einladen” = to invite.",
          "tipDe": "Wichtige unregelmäßige 3. Person: `er lädt ... ein` (KEIN extra `-t` am Ende, `ä` + `d` + `t`!).",
          "tipEn": "Tricky conjugation in B1 Grammar: `du lädst ein`, `er/sie lädt ein` (NO `-et`!), past `lud ein`, `hat eingeladen`."
      }),
      dailyItem({
          "num": 10,
          "id": "vd6-10",
          "term": "backen (bäckt/backt · backte/buk · gebacken)",
          "posDe": "Verb",
          "sentenceDe": "Zum Sommerfest der Schule bäckt/backt meine Mutter immer einen großen Apfelkuchen.",
          "sentenceEn": "For the school’s summer party, my mother always bakes a large apple cake.",
          "options": [
            [
              "a",
              "to pack",
              "Pack is „packen“ (with p)!",
              "Nicht mit „packen“ (= pack) verwechseln!"
            ],
            [
              "b",
              "to bake",
              "Correct: „backen“ (bäckt/backt · backte · hat gebacken) = bake bread/cake (`die Bäckerei`).",
              "Richtig: „backen“ = Brot oder Kuchen im Ofen zubereiten (`hat gebacken`!)."
            ],
            [
              "c",
              "to fry",
              "Fry/roast in a pan is „braten“.",
              "In der Pfanne heißt „braten“."
            ],
            [
              "d",
              "to break",
              "Break is „brechen“.",
              "Kaputtmachen heißt „brechen“."
            ]
          ],
          "correct": "b",
          "shortDe": "„backen“ = to bake (`hat gebacken` · die Bäckerei).",
          "shortEn": "“backen” = to bake.",
          "tipDe": "Stammformen: Partizip II ist unregelmäßig `hat gebacken` (wie „die Bäckerei“ = bakery)!",
          "tipEn": "Easy link: „die Bäckerei“ (bakery) -> „backen“ (to bake), Partizip II `hat gebacken`!"
      }),
      dailyItem({
          "num": 11,
          "id": "vd6-11",
          "term": "geben (gibt · gab · gegeben)",
          "posDe": "Verb",
          "sentenceDe": "Können Sie mir bitte Bescheid geben, sobald das reparierte Fahrrad abholbereit ist?",
          "sentenceEn": "Can you please let me know / give me notice as soon as the repaired bike is ready for pickup?",
          "options": [
            [
              "a",
              "to go / walk",
              "Go is „gehen“.",
              "Gehen heißt „gehen“."
            ],
            [
              "b",
              "to take / get",
              "Take is „nehmen“.",
              "Nehmen heißt „nehmen“."
            ],
            [
              "c",
              "to give / hand",
              "Correct: „geben“ (gibt · gab · hat gegeben) = give (plus `es gibt` = there is/are!).",
              "Richtig: „geben“ = geben / reichen (und unpersönlich: `es gibt` = there is/are!)."
            ],
            [
              "d",
              "to own / hold",
              "Belong is „gehören“.",
              "Gehören heißt „gehören“."
            ]
          ],
          "correct": "c",
          "shortDe": "„geben“ = to give (`gibt · gab · gegeben`, `es gibt`).",
          "shortEn": "“geben” = to give (`es gibt` = there is/are).",
          "tipDe": "Vokalwechsel `e -> i`: `ich gebe, du gibst, er gibt` -> `gab` -> `hat gegeben`! Merke auch `Bescheid geben` (= let know)!",
          "tipEn": "Vowel change `e -> i`: `er gibt · gab · hat gegeben`! Also `es gibt` = there is/are (+ Accusative!)."
      }),
      dailyItem({
          "num": 12,
          "id": "vd6-12",
          "term": "nehmen (nimmt · nahm · genommen)",
          "posDe": "Verb",
          "sentenceDe": "Wenn es draußen regnet, nimmt sie morgens meistens die U-Bahn zur Arbeit.",
          "sentenceEn": "When it rains outside, she usually takes the subway to work in the morning.",
          "options": [
            [
              "a",
              "to name / call",
              "Name is „nennen“ (watch `nehmen` vs. `nennen`!).",
              "Nicht mit „nennen“ (= name) verwechseln!"
            ],
            [
              "b",
              "to lend / owe",
              "Borrow is „leihen“.",
              "Leihen heißt „leihen“."
            ],
            [
              "c",
              "to hear / note",
              "Listen is „hören“.",
              "Hören heißt „hören“."
            ],
            [
              "d",
              "to take / grab",
              "Correct: „nehmen“ (du nimmst, er nimmt · nahm · hat genommen) = take (a train, tablet, time).",
              "Richtig: „nehmen“ = nehmen (`er nimmt`, `nahm`, `hat genommen` mit Doppel-m!)."
            ]
          ],
          "correct": "d",
          "shortDe": "„nehmen“ = to take (`du nimmst · er nimmt · nahm · genommen`).",
          "shortEn": "“nehmen” = to take.",
          "tipDe": "Wichtige Doppel-m-Schreibung: `nimmt` und `genommen` verlieren das `h` und bekommen `mm`! (Aber `nahm` hat `h`).",
          "tipEn": "Watch the spelling change: `du nimmst, er nimmt`, `nahm`, `hat genommen` (`mm`, no `h`)!"
      }),
      dailyItem({
          "num": 13,
          "id": "vd6-13",
          "term": "lesen (liest · las · gelesen)",
          "posDe": "Verb",
          "sentenceDe": "Liest du morgens beim Frühstück lieber eine gedruckte Zeitung oder Nachrichten auf dem Handy?",
          "sentenceEn": "In the morning at breakfast, do you prefer reading a printed newspaper or news on your phone?",
          "options": [
            [
              "a",
              "to read",
              "Correct: „lesen“ (du liest, er liest · las · hat gelesen) = to read.",
              "Richtig: „lesen“ = Geschriebenes lesen (`du/er liest · las · gelesen`)."
            ],
            [
              "b",
              "to leave",
              "Let/leave is „lassen“ (`lässt` vs. `liest`!).",
              "Vorsicht: „lassen (lässt)“ = let/leave, „lesen (liest)“ = read!"
            ],
            [
              "c",
              "to listen",
              "Listen is „zuhören“.",
              "Zuhören heißt „zuhören“."
            ],
            [
              "d",
              "to write",
              "Write is „schreiben“.",
              "Schreiben heißt „schreiben“."
            ]
          ],
          "correct": "a",
          "shortDe": "„lesen“ = to read (`du/er liest · las · gelesen`).",
          "shortEn": "“lesen” = to read.",
          "tipDe": "Stammformen: `e -> ie` (`du liest, er liest` — beide gleich!), Präteritum `las`, Perfekt `hat gelesen`!",
          "tipEn": "Forms: `du liest` & `er liest` (identical!), past `las`, Perfekt `hat gelesen`."
      }),
      dailyItem({
          "num": 14,
          "id": "vd6-14",
          "term": "sehen (sieht · sah · gesehen)",
          "posDe": "Verb",
          "sentenceDe": "Siehst du das gelbe Schild da drüben an der Kreuzung? Dort müssen wir rechts abbiegen.",
          "sentenceEn": "Do you see that yellow sign over there at the intersection? We have to turn right there.",
          "options": [
            [
              "a",
              "to say / tell",
              "Say is „sagen“.",
              "Sagen heißt „sagen“."
            ],
            [
              "b",
              "to see / look",
              "Correct: „sehen“ (du siehst, er sieht · sah · hat gesehen) = to see.",
              "Richtig: „sehen“ = mit den Augen wahrnehmen (`sieht · sah · gesehen`)."
            ],
            [
              "c",
              "to sit / stay",
              "Sit is „sitzen“ (`saß · gesessen`).",
              "Sitzen heißt „sitzen“."
            ],
            [
              "d",
              "to search / look for",
              "Look for is „suchen“ (`sehen` vs. `suchen`!).",
              "Nicht mit „suchen“ (= search) verwechseln!"
            ]
          ],
          "correct": "b",
          "shortDe": "„sehen“ = to see (`sieht · sah · gesehen`).",
          "shortEn": "“sehen” = to see.",
          "tipDe": "Vokalwechsel `e -> ie`: `ich sehe`, `du siehst`, `er sieht`, Präteritum `sah`, Perfekt `hat gesehen`!",
          "tipEn": "Forms: `e -> ie` (`du siehst / er sieht`), past `sah`, Perfekt `hat gesehen` (`Wir sehen uns!` = See you!)."
      }),
      dailyItem({
          "num": 15,
          "id": "vd6-15",
          "term": "sprechen (spricht · sprach · gesprochen)",
          "posDe": "Verb",
          "sentenceDe": "Welche Sprachen spricht Ihre neue Kollegin aus Spanien eigentlich fließend?",
          "sentenceEn": "Which languages does your new colleague from Spain actually speak fluently?",
          "options": [
            [
              "a",
              "to promise / vow",
              "Promise is „versprechen“.",
              "Versprechen heißt „versprechen“."
            ],
            [
              "b",
              "to jump / leap",
              "Jump is „springen“ (`spricht` vs. `springt`!).",
              "Nicht mit „springen“ (= jump) verwechseln!"
            ],
            [
              "c",
              "to speak / talk",
              "Correct: „sprechen“ (spricht · sprach · hat gesprochen) = to speak a language or talk with someone.",
              "Richtig: „sprechen“ = reden / eine Sprache beherrschen (`spricht · sprach · gesprochen`)."
            ],
            [
              "d",
              "to break / crack",
              "Break is „brechen“.",
              "Brechen heißt „brechen“."
            ]
          ],
          "correct": "c",
          "shortDe": "„sprechen“ = to speak (`spricht · sprach · gesprochen`).",
          "shortEn": "“sprechen” = to speak / talk.",
          "tipDe": "Stammformen: `e -> i` (`du sprichst, er spricht`), Präteritum `sprach`, Perfekt `hat gesprochen`!",
          "tipEn": "Vowel pattern `e -> i -> a -> o`: `sprechen (spricht) · sprach · hat gesprochen`!"
      }),
      dailyItem({
          "num": 16,
          "id": "vd6-16",
          "term": "helfen (hilft · half · geholfen)",
          "posDe": "Verb",
          "sentenceDe": "Dieses warme Kräutergetränk hilft mir bei Halsschmerzen immer sehr schnell.",
          "sentenceEn": "This warm herbal drink always helps me very quickly with a sore throat.",
          "options": [
            [
              "a",
              "to hold / stop",
              "Hold is „halten“ (`hält` vs. `hilft`!).",
              "Halten heißt „halten“."
            ],
            [
              "b",
              "to hope / wish",
              "Hope is „hoffen“ (`hofft` vs. `hilft`!).",
              "Hoffen heißt „hoffen“."
            ],
            [
              "c",
              "to listen / hear",
              "Hear is „hören“.",
              "Hören heißt „hören“."
            ],
            [
              "d",
              "to help / assist",
              "Correct: „helfen“ (hilft · half · hat geholfen) takes Dative (`Hilf mir!` / `Es hilft mir`).",
              "Richtig: „jemandem (Dativ!) helfen“ (`du hilfst · er hilft · half · geholfen`)."
            ]
          ],
          "correct": "d",
          "shortDe": "„helfen (+ Dativ)“ = to help (`hilft · half · geholfen`).",
          "shortEn": "“helfen (+ Dative)” = to help.",
          "tipDe": "WICHTIG FÜR B1: „helfen“ regiert immer DATIV (`Kann ich Ihnen helfen?`, `Hilf mir!`)! Stammformen: `hilft · half · geholfen`.",
          "tipEn": "Always takes DATIVE (`Hilf mir!`, `Kann ich Ihnen helfen?`). Pattern: `helfen (hilft) · half · geholfen`."
      }),
      dailyItem({
          "num": 17,
          "id": "vd6-17",
          "term": "treffen (trifft · traf · getroffen)",
          "posDe": "Verb",
          "sentenceDe": "Am Samstagabend trifft Lukas seine Freunde vom Fußballverein in der Pizzeria.",
          "sentenceEn": "On Saturday evening, Lukas meets his friends from the soccer club at the pizzeria.",
          "options": [
            [
              "a",
              "to meet / hit",
              "Correct: „treffen“ (trifft · traf · hat getroffen) = meet someone (or `eine Entscheidung treffen` = make a decision!).",
              "Richtig: „treffen“ = sich begegnen (`trifft · traf · getroffen`) oder `eine Entscheidung treffen`."
            ],
            [
              "b",
              "to carry / wear",
              "Carry is „tragen“.",
              "Tragen heißt „tragen“."
            ],
            [
              "c",
              "to drink / sip",
              "Drink is „trinken“.",
              "Trinken heißt „trinken“."
            ],
            [
              "d",
              "to step / kick",
              "Step/kick is „treten“ (`tritt · trat`).",
              "Treten heißt „treten“."
            ]
          ],
          "correct": "a",
          "shortDe": "„treffen“ = to meet (`trifft · traf · getroffen`).",
          "shortEn": "“treffen” = to meet (also `eine Entscheidung treffen`).",
          "tipDe": "Achte auf `f -> ff` und `e -> i`: `ich treffe, du triffst, er trifft`, aber Präteritum `traf` (1 f!), `hat getroffen`!",
          "tipEn": "Spelling trap: `trifft` (ff) -> `traf` (single `f`!) -> `hat getroffen` (`ff`)."
      }),
      dailyItem({
          "num": 18,
          "id": "vd6-18",
          "term": "essen (isst · aß · gegessen)",
          "posDe": "Verb",
          "sentenceDe": "Was isst du mittags in der Kantine am liebsten, wenn es schnell gehen muss?",
          "sentenceEn": "What do you like eating most for lunch at the cafeteria when things have to go fast?",
          "options": [
            [
              "a",
              "to sit",
              "Sit is „sitzen“ (`saß · gesessen`).",
              "Sitzen heißt „sitzen“."
            ],
            [
              "b",
              "to eat",
              "Correct: „essen“ (du isst, er isst · aß · hat gegessen) = to eat (`das Essen`).",
              "Richtig: „essen“ = Nahrung zu sich nehmen (`aß · hat gegessen`)."
            ],
            [
              "c",
              "to forget",
              "Forget is „vergessen“ (`vergaß · vergessen`).",
              "Vergessen heißt „vergessen“."
            ],
            [
              "d",
              "to measure",
              "Measure is „messen“.",
              "Messen heißt „messen“."
            ]
          ],
          "correct": "b",
          "shortDe": "„essen“ = to eat (`du/er isst · aß · hat gegessen`).",
          "shortEn": "“essen” = to eat.",
          "tipDe": "Ungewöhnliches Partizip II merken: NICHT `ge-essen`, sondern `ge-G-essen` (`hat gegessen`)!",
          "tipEn": "Watch the extra `g` in Perfekt: `hat gegessen` (NOT `geessen`)! And `du/er isst` are identical!"
      }),
      dailyItem({
          "num": 19,
          "id": "vd6-19",
          "term": "bitten (bittet · bat · gebeten)",
          "posDe": "Verb",
          "sentenceDe": "Darf ich Sie kurz um einen kleinen Gefallen bitten? Das dauert nur eine Minute.",
          "sentenceEn": "May I briefly ask you for a small favor? It only takes a minute.",
          "options": [
            [
              "a",
              "to offer / bid",
              "Offer is „anbieten“ (`bietet · bot · geboten` vs. `bittet · bat · gebeten`!).",
              "GROSSE FALLE! „anbieten (ie)“ = offer, „bitten (i)“ = ask nicely (`bat · gebeten`)!"
            ],
            [
              "b",
              "to pray / worship",
              "Pray is „beten“.",
              "Beten heißt „beten“."
            ],
            [
              "c",
              "to ask / request",
              "Correct: „bitten (um + Akk.)“ (bat · hat gebeten) = ask/request politely.",
              "Richtig: „jemanden um etwas bitten“ (`bat · hat gebeten`)."
            ],
            [
              "d",
              "to wait / stay",
              "Wait is „warten“.",
              "Warten heißt „warten“."
            ]
          ],
          "correct": "c",
          "shortDe": "„bitten“ = to ask politely (`bat · gebeten` — vs. bieten = offer!).",
          "shortEn": "“bitten” = to request / ask nicely (vs. bieten = offer).",
          "tipDe": "KLASSISCHES FALLEN-PAAR: „bitten (i) -> bat -> gebeten“ (ask for) vs. „bieten (ie) -> bot -> geboten“ (offer)!",
          "tipEn": "Massive B1 pair: `bitten` (`bat · gebeten` = ask nicely) vs. `bieten` (`bot · geboten` = offer)!"
      }),
      dailyItem({
          "num": 20,
          "id": "vd6-20",
          "term": "werfen (wirft · warf · geworfen)",
          "posDe": "Verb",
          "sentenceDe": "Bitte werfen Sie kein altes Glas in die blaue Papiertonne, sondern in den Glascontainer!",
          "sentenceEn": "Please do not throw old glass into the blue paper bin, but into the glass container!",
          "options": [
            [
              "a",
              "to turn / rotate",
              "Turn is „drehen“.",
              "Drehen heißt „drehen“."
            ],
            [
              "b",
              "to become / get",
              "Become is „werden“ (`wird` vs. `wirft`!).",
              "Werden heißt „werden“ (`er wird` vs. `er wirft`)."
            ],
            [
              "c",
              "to warm / heat",
              "Heat is „wärmen“.",
              "Warm machen heißt „wärmen“."
            ],
            [
              "d",
              "to throw / toss",
              "Correct: „werfen“ (wirft · warf · hat geworfen) = throw (`wegwerfen` = throw away).",
              "Richtig: „werfen“ = mit der Hand schleudern (`wegwerfen` = in den Müll tun!)."
            ]
          ],
          "correct": "d",
          "shortDe": "„werfen“ = to throw (`wirft · warf · geworfen`, `wegwerfen`).",
          "shortEn": "“werfen” = to throw (e.g., `wegwerfen` = throw away).",
          "tipDe": "Müll- & Umwelt-Verb in B1: „wegwerfen“ (= throw away -> er wirft weg, warf weg, hat weggeworfen)!",
          "tipEn": "Stammformen: `er wirft · warf · hat geworfen`. Super common compound: `wegwerfen` (throw away)!"
      }),
    ],
  },
  {
    id: "vocab-daily-07",
    orderNumber: 27,
    cefrLevel: "B1",
    testType: "daily_everyday",
    titleDe: "Alltagswörter 7 · Unregelmäßige Verben 2 (Präteritum & Perfekt)",
    titleEn: "Daily Words 7 · Core Irregular Verbs 2 (Past & Partizip II)",
    themeDe: "ziehen, fliegen, schließen, sitzen, liegen, bleiben, schreiben, finden, beginnen, genießen",
    themeEn: "ziehen, fliegen, schließen, sitzen, liegen, bleiben, schreiben, finden, beginnen, genießen",
    descriptionDe: "20 weitere wichtige unregelmäßige Verben mit ihren typischen Vergangenheitsformen (zog, flog, schloss, saß, lag, blieb, fand, begann, genoss).",
    descriptionEn: "20 more core irregular German verbs with their essential Präteritum and Perfekt forms used in every B1 exam story and dialogue.",
    recommendedMinutes: 12,
    passThreshold: 12,
    questions: [
      dailyItem({
          "num": 1,
          "id": "vd7-01",
          "term": "ziehen (zieht · zog · gezogen)",
          "posDe": "Verb",
          "sentenceDe": "Letzten Sommer ist unsere Nachbarfamilie in eine größere Wohnung am Stadtrand gezogen.",
          "sentenceEn": "Last summer our neighboring family moved into a bigger apartment on the edge of town.",
          "options": [
            [
              "a",
              "to pull / move",
              "Correct: „ziehen“ (zog · gezogen) = pull (`an der Tür ziehen`) OR move residence (`nach Berlin ziehen` with `sein`!).",
              "Richtig: „ziehen“ = ziehen (mit `haben`) ODER umziehen in eine neue Stadt/Wohnung (mit `sein`)!"
            ],
            [
              "b",
              "to show / point",
              "Show is „zeigen“ (`zeigen` vs. `ziehen`!).",
              "Verwechslungsgefahr! „zeigen“ = show, „ziehen“ = pull/move!"
            ],
            [
              "c",
              "to count / pay",
              "Count is „zählen“.",
              "Zählen heißt „zählen“."
            ],
            [
              "d",
              "to aim / target",
              "Aim is „zielen“.",
              "Zielen heißt „zielen“."
            ]
          ],
          "correct": "a",
          "shortDe": "„ziehen“ = pull / move (`zog · gezogen`, vs. zeigen = show!).",
          "shortEn": "“ziehen” = to pull / move.",
          "tipDe": "Wichtige Stammformen: `zog · gezogen` (nicht `geziehn`!)! Nicht mit `zeigen` (= show -> `zeigte · gezeigt`) verwechseln!",
          "tipEn": "Look at the consonant flip: `ziehen · zog · gezogen`! Don’t mix with regular `zeigen` (to show)."
      }),
      dailyItem({
          "num": 2,
          "id": "vd7-02",
          "term": "fliegen (fliegt · flog · geflogen)",
          "posDe": "Verb",
          "sentenceDe": "Im Herbst fliegt mein Bruder geschäftlich für eine Woche nach London.",
          "sentenceEn": "In autumn my brother is flying to London on business for a week.",
          "options": [
            [
              "a",
              "to flee",
              "Flee is „fliehen“ (`floh` vs. `flog`!).",
              "Flüchten heißt „fliehen“ (mit h)."
            ],
            [
              "b",
              "to fly",
              "Correct: „fliegen“ (flog · ist geflogen) = fly (`der Flug`, `das Flugzeug`).",
              "Richtig: „fliegen“ = sich in der Luft bewegen / mit dem Flugzeug reisen (Perfekt mit SEIN!)."
            ],
            [
              "c",
              "to flow",
              "Flow is „fließen“ (`floss`).",
              "Strömen heißt „fließen“."
            ],
            [
              "d",
              "to follow",
              "Follow is „folgen“.",
              "Nachfolgen heißt „folgen“."
            ]
          ],
          "correct": "b",
          "shortDe": "„fliegen“ = to fly (`flog · ist geflogen` · der Flug).",
          "shortEn": "“fliegen” = to fly (`ist geflogen`).",
          "tipDe": "Stammformen `ie -> o -> o`: `fliegen · flog · ist geflogen` (mit `sein` bei Bewegung)!",
          "tipEn": "Clear vowel pattern `ie -> o -> o`: `fliegen · flog · ist geflogen` (same pattern: `ziehen`, `verlieren`, `schließen`)!"
      }),
      dailyItem({
          "num": 3,
          "id": "vd7-03",
          "term": "schließen (schließt · schloss · geschlossen)",
          "posDe": "Verb",
          "sentenceDe": "Die Stadtbibliothek schließt montags bis freitags pünktlich um 19 Uhr.",
          "sentenceEn": "The city library closes Monday through Friday punctually at 7 p.m.",
          "options": [
            [
              "a",
              "to open / unlock",
              "Open is „öffnen“ or „aufschließen“.",
              "Aufmachen heißt „öffnen“."
            ],
            [
              "b",
              "to shoot / kick",
              "Watch out: „schießen“ (no `l`!) = shoot; „schLießen“ = close/lock!",
              "Vorsicht vor „schießen“ (ohne l = shoot)! „schLießen“ = close/lock!"
            ],
            [
              "c",
              "to close / lock",
              "Correct: „schließen“ (schloss · hat geschlossen) = close/shut (`geschlossen` = closed).",
              "Richtig: „schließen“ = zumachen (`am Sonntag geschlossen` = closed on Sundays)."
            ],
            [
              "d",
              "to sleep / nap",
              "Sleep is „schlafen“.",
              "Schlafen heißt „schlafen“."
            ]
          ],
          "correct": "c",
          "shortDe": "„schließen“ = to close / lock (`schloss · geschlossen`).",
          "shortEn": "“schließen” = to close / shut (`geschlossen`).",
          "tipDe": "Steht auf fast jeder Ladentür: „geöffnet“ (open) vs. „geschlossen“ (closed)! Mit `ab-`: „abschließen“ (= lock / sign a contract)!",
          "tipEn": "Every shop sign: `geschlossen` = closed (past `schloss`). Note `abschließen` = lock a door OR finalize a contract!"
      }),
      dailyItem({
          "num": 4,
          "id": "vd7-04",
          "term": "frieren (friert · fror · gefroren)",
          "posDe": "Verb",
          "sentenceDe": "Ohne meine Handschuhe friere ich bei diesen Minustemperaturen sofort an den Händen!",
          "sentenceEn": "Without my gloves, I immediately feel freezing cold on my hands in these sub-zero temperatures!",
          "options": [
            [
              "a",
              "to sweat / feel hot",
              "Sweat is „schwitzen“.",
              "Heiß haben heißt „schwitzen“."
            ],
            [
              "b",
              "to fry / roast",
              "Wait: English “fry” looks like „frieren“, which actually means FREEZE / feel cold!",
              "Falscher Klang! „frieren“ bedeutet freeze / kalt haben (nicht „fry“ = braten)!"
            ],
            [
              "c",
              "to celebrate / party",
              "Celebrate is „feiern“ (`feiern` vs. `frieren`!).",
              "Vorsicht: „feiern“ = celebrate, „frieren“ = freeze!"
            ],
            [
              "d",
              "to freeze / feel cold",
              "Correct: „frieren“ (fror · hat/ist gefroren) = feel very cold or freeze (`einfrieren`).",
              "Richtig: „frieren“ = Kälte spüren („Mir ist kalt / Ich friere“) oder zu Eis werden (`Tiefkühl-`)."
            ]
          ],
          "correct": "d",
          "shortDe": "„frieren“ = to freeze / feel cold (`fror · gefroren`).",
          "shortEn": "“frieren” = to freeze / be freezing cold.",
          "tipDe": "Unterscheide sauber: „feiern“ (celebrate -> feierte) vs. „frieren“ (freeze -> fror · gefroren)!",
          "tipEn": "Don’t mix `feiern` (celebrate) with `frieren` (`fror · gefroren` = freeze / feel cold)!"
      }),
      dailyItem({
          "num": 5,
          "id": "vd7-05",
          "term": "biegen (biegt · bog · gebogen)",
          "posDe": "Verb",
          "sentenceDe": "Fahren Sie zuerst geradeaus und biegen Sie an der zweiten Ampel links ab!",
          "sentenceEn": "Drive straight ahead first, and turn left at the second traffic light!",
          "options": [
            [
              "a",
              "to turn / bend",
              "Correct: „abbiegen“ / „biegen“ (bog ab · ist abgebogen) = turn left/right or bend.",
              "Richtig: „abbiegen“ = mit Auto oder Fahrrad links/rechts abbiegen (`bog ab · ist abgebogen`)!"
            ],
            [
              "b",
              "to stay / remain",
              "Stay is „bleiben“.",
              "Bleiben heißt „bleiben“."
            ],
            [
              "c",
              "to offer / bid",
              "Offer is „bieten“ (`bot` vs. `bog`!).",
              "Anbieten heißt „anbieten“."
            ],
            [
              "d",
              "to bake / roast",
              "Bake is „backen“.",
              "Backen heißt „backen“."
            ]
          ],
          "correct": "a",
          "shortDe": "„(ab)biegen“ = to turn (corner) / bend (`bog ab · abgebogen`).",
          "shortEn": "“(ab)biegen” = to turn (left/right) / bend.",
          "tipDe": "Wegbeschreibung im Hören & Alltag: „nach links / rechts abbiegen“ (`bog ab · ist abgebogen`, mit `sein`!)!",
          "tipEn": "Essential directions verb: `links / rechts abbiegen` (`ist abgebogen`) — watch `biegen (bog)` vs. `bieten (bot)`!"
      }),
      dailyItem({
          "num": 6,
          "id": "vd7-06",
          "term": "bieten (bietet · bot · geboten)",
          "posDe": "Verb",
          "sentenceDe": "Dieses Familienhotel bietet seinen Gästen ein großes Frühstücksbuffet und kostenlose Fahrräder.",
          "sentenceEn": "This family hotel offers its guests a big breakfast buffet and free bicycles.",
          "options": [
            [
              "a",
              "to ask politely / beg",
              "Ask politely is „bitten“ (`bat · gebeten` — single vowel `i`!).",
              "Falle: „bitten (i)“ = ask nicely (`bat`), „bieten (ie)“ = offer (`bot`)!"
            ],
            [
              "b",
              "to offer / provide",
              "Correct: „bieten“ / „anbieten“ (bot · hat geboten) = offer/provide.",
              "Richtig: „bieten“ = etwas Schönes oder Nützliches bereitstellen / anbieten (`bot · geboten`)."
            ],
            [
              "c",
              "to pray / worship",
              "Pray is „beten“.",
              "Beten heißt „beten“."
            ],
            [
              "d",
              "to forbid / prohibit",
              "Forbid is „verbieten“.",
              "Untersagen heißt „verbieten“."
            ]
          ],
          "correct": "b",
          "shortDe": "„bieten“ = to offer (`bot · hat geboten`).",
          "shortEn": "“bieten” = to offer / provide.",
          "tipDe": "Merksatz für die `i/ie`-Falle: Ich b**i**tte (ask) um Hilfe -> b**a**t; sie b**ie**ten (offer) ein Zimmer -> b**o**ten!",
          "tipEn": "Irregular forms: `bieten · bot · hat geboten` (remember `das Angebot` = offer!)."
      }),
      dailyItem({
          "num": 7,
          "id": "vd7-07",
          "term": "sitzen (sitzt · saß · gesessen)",
          "posDe": "Verb",
          "sentenceDe": "Gestern Abend haben wir drei Stunden lang gemütlich im Biergarten gesessen und geredet.",
          "sentenceEn": "Yesterday evening we sat cozily in the beer garden for three hours and talked.",
          "options": [
            [
              "a",
              "to stand / stay",
              "Stand is „stehen“ (`stand · gestanden`).",
              "Stehen heißt „stehen“."
            ],
            [
              "b",
              "to put / place down",
              "Place someone/sit down is „setzen“ (`setzte · gesetzt` — regular transitive!).",
              "Aktiv hinsetzen = „setzen“ (`setzte`); schon sitzen = „sitzen“ (`saß · gesessen`)!"
            ],
            [
              "c",
              "to sit / be seated",
              "Correct: „sitzen“ (saß · hat gesessen) = be sitting somewhere (position!).",
              "Richtig: „sitzen“ = ruhig auf einem Stuhl oder Platz sein (`saß · gesessen`)."
            ],
            [
              "d",
              "to own / possess",
              "Own is „besitzen“ (uses exact same past: `besaß · besessen`!).",
              "„besitzen“ = own; „sitzen“ = sit!"
            ]
          ],
          "correct": "c",
          "shortDe": "„sitzen“ = to sit (`saß · gesessen`, vs. sich setzen = sit down!).",
          "shortEn": "“sitzen” = to sit (`saß · hat gesessen`).",
          "tipDe": "Positions-Paar: „sich setzen“ (Bewegung -> setzte · hat gesetzt) vs. „sitzen“ (Position -> saß · hat gesessen)!",
          "tipEn": "Action vs. Position: `sich setzen` (sit down -> `setzte`) vs. `sitzen` (be sitting -> `saß · gesessen`)!"
      }),
      dailyItem({
          "num": 8,
          "id": "vd7-08",
          "term": "liegen (liegt · lag · gelegen)",
          "posDe": "Verb",
          "sentenceDe": "Dein Handy lag vorhin auf dem Sofa – schau mal unter dem Kissen nach!",
          "sentenceEn": "Your phone was lying on the sofa earlier — check under the cushion!",
          "options": [
            [
              "a",
              "to lay / put flat",
              "Lay something down is „legen“ (`legte · gelegt` — regular transitive!).",
              "Aktiv hinlegen = „legen“ (`legte`); schon liegen = „liegen“ (`lag · gelegen`)!"
            ],
            [
              "b",
              "to lie / tell lies",
              "Tell a lie is „lügen“ (`log · gelogen` — watch the `ü`!).",
              "Falle! „lÜgen“ = tell a lie, „lIEgen“ = lie flat (`lag · gelegen`)!"
            ],
            [
              "c",
              "to fly / travel",
              "Fly is „fliegen“ (`flog · geflogen`).",
              "Fliegen heißt „fliegen“."
            ],
            [
              "d",
              "to lie / be located",
              "Correct: „liegen“ (lag · hat gelegen) = rest horizontally OR be located (`Die Stadt liegt am Rhein`).",
              "Richtig: „liegen“ = flach auf etwas ruhen ODER geografisch liegen (`lag · gelegen`)!"
            ]
          ],
          "correct": "d",
          "shortDe": "„liegen“ = to lie / be located (`lag · gelegen`).",
          "shortEn": "“liegen” = to lie / be located (`lag · hat gelegen`).",
          "tipDe": "Unterscheide drei Wörter: `liegen` (lie/located -> `lag`), `legen` (put flat -> `legte`), `lügen` (lie untruth -> `log`)!",
          "tipEn": "Essential trio: `liegen` (be lying/located -> `lag · gelegen`), `legen` (lay down -> `legte`), `lügen` (tell a lie -> `log`)!"
      }),
      dailyItem({
          "num": 9,
          "id": "vd7-09",
          "term": "stehen (steht · stand · gestanden)",
          "posDe": "Verb",
          "sentenceDe": "Alle wichtigen Prüfungstermine stehen auch noch einmal deutlich auf unserer Website.",
          "sentenceEn": "All important exam dates are also written/listed clearly once again on our website.",
          "options": [
            [
              "a",
              "to stand / be written",
              "Correct: „stehen“ (stand · hat gestanden) = stand upright OR be written in a text/sign (`Im Brief steht...`).",
              "Richtig: „stehen“ = aufrecht sein ODER in einem Text/auf einem Schild geschrieben sein!"
            ],
            [
              "b",
              "to place / set upright",
              "Place upright is „stellen“ (`stellte · gestellt`).",
              "Etwas hinstellen heißt „stellen“."
            ],
            [
              "c",
              "to grasp / understand",
              "Understand is „verstehen“.",
              "Verstehen heißt „verstehen“."
            ],
            [
              "d",
              "to pass / succeed",
              "Pass is „bestehen“.",
              "Bestehen heißt „bestehen“."
            ]
          ],
          "correct": "a",
          "shortDe": "„stehen“ = stand / be written (`stand · gestanden`).",
          "shortEn": "“stehen” = to stand / be written (on a sign/text).",
          "tipDe": "Sehr nützlich beim Lesen: „Was steht in der Zeitung?“ = What does the newspaper say/state? Formen: `stand · hat gestanden`!",
          "tipEn": "Also means “be written/printed” (`Im Text steht...`). Forms: `stehen · stand · hat gestanden`."
      }),
      dailyItem({
          "num": 10,
          "id": "vd7-10",
          "term": "bleiben (bleibt · blieb · geblieben)",
          "posDe": "Verb",
          "sentenceDe": "Wie lange sind Sie letztes Jahr im Sommer in Österreich geblieben?",
          "sentenceEn": "How long did you stay in Austria in the summer last year?",
          "options": [
            [
              "a",
              "to leave / depart",
              "Leave is „abfahren / verlassen“.",
              "Weggehen heißt „verlassen“."
            ],
            [
              "b",
              "to stay / remain",
              "Correct: „bleiben“ (blieb · ist geblieben!) = stay/remain (ALWAYS uses `sein` in Perfekt!).",
              "Richtig: „bleiben“ = an einem Ort bleiben (WICHTIG: Perfekt immer mit SEIN: `ist geblieben`!)."
            ],
            [
              "c",
              "to love / like",
              "Love is „lieben“.",
              "Lieben heißt „lieben“."
            ],
            [
              "d",
              "to write / note",
              "Write is „schreiben“.",
              "Schreiben heißt „schreiben“."
            ]
          ],
          "correct": "b",
          "shortDe": "„bleiben“ = to stay / remain (`blieb · IST geblieben`!).",
          "shortEn": "“bleiben” = to stay (`ist geblieben`!).",
          "tipDe": "WICHTIGE PERFEKT-AUSNAHME! Obwohl man sich nicht bewegt, benutzt „bleiben“ IMMER `sein`: `Ich bin zu Hause geblieben!`",
          "tipEn": "Top B1 Grammar rule: `bleiben` uses `SEIN` (`ist geblieben`), even without movement!"
      }),
      dailyItem({
          "num": 11,
          "id": "vd7-11",
          "term": "schreiben (schreibt · schrieb · geschrieben)",
          "posDe": "Verb",
          "sentenceDe": "Gestern habe ich dem Vermieter sofort eine freundliche E-Mail wegen der Heizung geschrieben.",
          "sentenceEn": "Yesterday I immediately wrote a friendly email to the landlord about the heating.",
          "options": [
            [
              "a",
              "to shout",
              "Scream is „schreien“ (`schrie · geschrien`!).",
              "Schreien heißt „schreien“."
            ],
            [
              "b",
              "to sign",
              "Sign is „unterschreiben“ (`unterschrieb · unterschrieben` — no `ge-`!).",
              "Unterschreiben heißt „unterschreiben“."
            ],
            [
              "c",
              "to write",
              "Correct: „schreiben“ (schrieb · hat geschrieben) = to write.",
              "Richtig: „schreiben“ (`ei -> ie -> ie`: schreibt · schrieb · hat geschrieben)!"
            ],
            [
              "d",
              "to describe",
              "Describe is „beschreiben“.",
              "Beschreiben heißt „beschreiben“."
            ]
          ],
          "correct": "c",
          "shortDe": "„schreiben“ = to write (`schrieb · geschrieben`).",
          "shortEn": "“schreiben” = to write (`schrieb · hat geschrieben`).",
          "tipDe": "Goldene `ei -> ie`-Reihe: schreiben (`schrieb · geschrieben`), bleiben (`blieb · geblieben`), steigen (`stieg · gestiegen`)!",
          "tipEn": "Easy `ei -> ie -> ie` group: `schreiben/schrieb/geschrieben`, `bleiben/blieb/geblieben`, `steigen/stieg/gestiegen`!"
      }),
      dailyItem({
          "num": 12,
          "id": "vd7-12",
          "term": "steigen (steigt · stieg · gestiegen)",
          "posDe": "Verb",
          "sentenceDe": "In den letzten zwei Jahren sind die Preise für Strom und Lebensmittel stark gestiegen.",
          "sentenceEn": "In the last two years, prices for electricity and groceries have risen sharply.",
          "options": [
            [
              "a",
              "to fall / drop",
              "Fall/drop is „fallen / sinken“ (opposite!).",
              "Sinken heißt „sinken“."
            ],
            [
              "b",
              "to show / point",
              "Show is „zeigen“.",
              "Zeigen heißt „zeigen“."
            ],
            [
              "c",
              "to get off / exit",
              "Get off is „aussteigen“.",
              "Aus der Bahn heißt „aussteigen“."
            ],
            [
              "d",
              "to rise / climb",
              "Correct: „steigen“ (stieg · ist gestiegen) = go up / rise (prices, temperatures, steps).",
              "Richtig: „steigen“ = höher werden (Preise/Zahlen steigen -> `ist gestiegen`, mit `sein`!)."
            ]
          ],
          "correct": "d",
          "shortDe": "„steigen“ = to rise / increase (`stieg · ist gestiegen`).",
          "shortEn": "“steigen” = to rise / climb (`ist gestiegen`).",
          "tipDe": "Sehr häufig in B1-Artikeln über Kosten/Wetter: „Die Preise / Temperaturen sind gestiegen“ (Perfekt mit `sein`!)!",
          "tipEn": "Very common in news articles: `Die Mieten sind gestiegen` (`sein` + `gestiegen`) = Rents have risen!"
      }),
      dailyItem({
          "num": 13,
          "id": "vd7-13",
          "term": "scheinen (scheint · schien · geschienen)",
          "posDe": "Verb",
          "sentenceDe": "Endlich scheint wieder die Sonne, nachdem es die ganze Woche nur geregnet hat!",
          "sentenceEn": "Finally the sun is shining again after it only rained the whole week!",
          "options": [
            [
              "a",
              "to shine / seem",
              "Correct: „scheinen“ (schien · hat geschienen) = shine (`Die Sonne scheint`) OR seem (`Es scheint, dass...`).",
              "Richtig: „scheinen“ = leuchten (Sonne) ODER den Eindruck machen (`Das scheint mir gut zu sein`)."
            ],
            [
              "b",
              "to cut / slice",
              "Watch out: „schneiden“ (`schnitt · geschnitten`) = cut; „scheinen“ (`schien`) = shine/seem!",
              "Nicht mit „schneiden“ (= cut) verwechseln!"
            ],
            [
              "c",
              "to shout / cry",
              "Cry out is „schreien“.",
              "Rufen/weinen heißt „schreien“."
            ],
            [
              "d",
              "to snow / hail",
              "Snow is „schneien“ (`es schneit · hat geschneit` — regular!).",
              "Vorsicht: „schneien“ (it snows) vs. „scheinen“ (shine/seem)!"
            ]
          ],
          "correct": "a",
          "shortDe": "„scheinen“ = shine / seem (`schien · geschienen`).",
          "shortEn": "“scheinen” = to shine / seem.",
          "tipDe": "Wetter & Meinung: „Die Sonne scheint“ (= shines) & „Das scheint mir sinnvoll“ (= seems sensible to me)!",
          "tipEn": "Two B1 meanings: `Die Sonne scheint` (shines) & `Es scheint gut zu sein` (seems). Past: `schien · geschienen`."
      }),
      dailyItem({
          "num": 14,
          "id": "vd7-14",
          "term": "schneiden (schneidet · schnitt · geschnitten)",
          "posDe": "Verb",
          "sentenceDe": "Vorsicht mit dem scharfen Küchenmesser, damit du dir nicht in den Finger schneidest!",
          "sentenceEn": "Careful with the sharp kitchen knife so you don’t cut your finger!",
          "options": [
            [
              "a",
              "to snow / sleet",
              "Snow is „schneien“ (`schneite · geschneit`).",
              "Schneien = snow; schneiden (mit d!) = cut!"
            ],
            [
              "b",
              "to cut / slice",
              "Correct: „schneiden“ (schnitt · hat geschnitten) = to cut (`Haare schneiden`, `Gemüse schneiden`).",
              "Richtig: „schneiden“ = mit Messer oder Schere teilen (`schnitt · geschnitten`)."
            ],
            [
              "c",
              "to shine / glow",
              "Shine is „scheinen“.",
              "Leuchten heißt „scheinen“."
            ],
            [
              "d",
              "to smell / sniff",
              "Smell is „riechen“.",
              "Duften heißt „riechen“."
            ]
          ],
          "correct": "b",
          "shortDe": "„schneiden“ = to cut (`schnitt · geschnitten`, vs. schneien = snow!).",
          "shortEn": "“schneiden” = to cut (`schnitt · hat geschnitten`).",
          "tipDe": "Schau aufs `d`: `schneiDen` (cut -> `schnitt · geschnitten` mit `tt`) vs. `schneien` (snow -> `schneite · geschneit`)!",
          "tipEn": "Notice the consonant doubling: `schneiden` (1 d) -> `schnitt · geschnitten` (`tt`)!"
      }),
      dailyItem({
          "num": 15,
          "id": "vd7-15",
          "term": "greifen (greift · griff · gegriffen)",
          "posDe": "Verb",
          "sentenceDe": "Als der Zug stark bremste, griff ich schnell nach der Haltestange neben mir.",
          "sentenceEn": "When the train braked hard, I quickly grabbed for the handrail next to me.",
          "options": [
            [
              "a",
              "to greet / welcome",
              "Greet is „begrüßen“.",
              "Hallo sagen heißt „begrüßen“."
            ],
            [
              "b",
              "to understand / learn",
              "Notice „begreifen“ (= grasp/understand, inseparable) uses the exact same stem `begriff · begriffen`!",
              "„begreifen“ = verstehen; „greifen (nach)“ = mit der Hand fassen!"
            ],
            [
              "c",
              "to grab / reach for",
              "Correct: „greifen (nach + Dativ)“ (griff · hat gegriffen) = grab/reach (`eingreifen` = intervene).",
              "Richtig: „greifen“ = etwas schnell mit der Hand fassen (`griff · gegriffen`)."
            ],
            [
              "d",
              "to complain / cry",
              "Cry is „weinen“.",
              "Weinen heißt „weinen“."
            ]
          ],
          "correct": "c",
          "shortDe": "„greifen“ = to grab / reach (`griff · gegriffen`).",
          "shortEn": "“greifen” = to grab / seize.",
          "tipDe": "Wie `schneiden` -> `schnitt`, so auch `greifen` -> `griff · gegriffen` (und `Maßnahmen ergreifen` = take measures)!",
          "tipEn": "Same vowel pattern as `schneiden`: `greifen · griff · hat gegriffen` (also `Maßnahmen ergreifen` = take action!)."
      }),
      dailyItem({
          "num": 16,
          "id": "vd7-16",
          "term": "finden (findet · fand · gefunden)",
          "posDe": "Verb",
          "sentenceDe": "Zum Glück hat ein ehrlicher Fahrgast meine verlorene Geldbörse im Bus gefunden.",
          "sentenceEn": "Luckily an honest passenger found my lost wallet on the bus.",
          "options": [
            [
              "a",
              "to search / seek",
              "Search is „suchen“.",
              "Suchen heißt „suchen“."
            ],
            [
              "b",
              "to invent / create",
              "Invent is „erfinden“ (`erfand · erfunden`).",
              "Neu entwickeln heißt „erfinden“."
            ],
            [
              "c",
              "to tie / bind up",
              "Bind is „binden“ (`band · gebunden`).",
              "Zusammenknoten heißt „binden“."
            ],
            [
              "d",
              "to find / consider",
              "Correct: „finden“ (fand · hat gefunden) = find (`Geldbörse finden`) OR express opinion (`Ich finde das gut!`).",
              "Richtig: „finden“ = etwas wiederentdecken ODER seine Meinung sagen (`Wie findest du das?`)!"
            ]
          ],
          "correct": "d",
          "shortDe": "„finden“ = to find / think (`fand · hat gefunden`).",
          "shortEn": "“finden” = to find / consider (`fand · gefunden`).",
          "tipDe": "Wichtige `i -> a -> u`-Reihe: finden (`fand · gefunden`), trinken (`trank · getrunken`), beginnen (`begann · begonnen`)!",
          "tipEn": "Classic `i -> a -> u` pattern: `finden · fand · hat gefunden` (also `stattfinden` = take place)!"
      }),
      dailyItem({
          "num": 17,
          "id": "vd7-17",
          "term": "trinken (trinkt · trank · getrunken)",
          "posDe": "Verb",
          "sentenceDe": "Früher trank ich jeden Tag vier Tassen Kaffee, heute trinke ich lieber viel Wasser.",
          "sentenceEn": "In the past I drank four cups of coffee every day; today I prefer drinking lots of water.",
          "options": [
            [
              "a",
              "to drink",
              "Correct: „trinken“ (trank · hat getrunken) = to drink (`das Getränk` = beverage).",
              "Richtig: „trinken“ (`trank · getrunken`) = Flüssigkeit zu sich nehmen."
            ],
            [
              "b",
              "to sink",
              "Sink is „sinken“ (`sank · gesunken`) / drown is „ertrinken“ (`ertrank`)!",
              "Vorsicht: „ertrinken“ = drown, „trinken“ = drink!"
            ],
            [
              "c",
              "to think",
              "Think is „denken“ (`dachte`).",
              "Denken heißt „denken“."
            ],
            [
              "d",
              "to thank",
              "Thank is „danken“.",
              "Danken heißt „danken“."
            ]
          ],
          "correct": "a",
          "shortDe": "„trinken“ = to drink (`trank · getrunken`).",
          "shortEn": "“trinken” = to drink.",
          "tipDe": "Stammformen: `i -> a -> u`: trinken · trank · hat getrunken -> Nomen: `das Getränk` (drink/beverage)!",
          "tipEn": "Clean `i -> a -> u`: `trinken · trank · hat getrunken` (Noun: `das Getränk`)!"
      }),
      dailyItem({
          "num": 18,
          "id": "vd7-18",
          "term": "beginnen (beginnt · begann · begonnen)",
          "posDe": "Verb",
          "sentenceDe": "Der neue Deutschkurs für B1 beginnt pünktlich nächsten Montag um 9 Uhr.",
          "sentenceEn": "The new German course for B1 begins punctually next Monday at 9 a.m.",
          "options": [
            [
              "a",
              "to win / earn",
              "Win is „gewinnen“ (`gewann · gewonnen`!).",
              "Siegen heißt „gewinnen“ (`beginnen` vs. `gewinnen`!)."
            ],
            [
              "b",
              "to begin / start",
              "Correct: „beginnen (mit + Dativ)“ (begann · hat begonnen) = begin/start (`der Beginn`).",
              "Richtig: „beginnen“ = starten / anfangen (`begann · begonnen` ohne `ge-`!)."
            ],
            [
              "c",
              "to end / stop",
              "End is „enden“ or „aufhören“.",
              "Aufhören heißt „aufhören“."
            ],
            [
              "d",
              "to think / consider",
              "Think is „sich besinnen“.",
              "Überlegen heißt „nachdenken“."
            ]
          ],
          "correct": "b",
          "shortDe": "„beginnen“ = to begin (`begann · hat begonnen`, ohne `ge-`!).",
          "shortEn": "“beginnen” = to begin (`begann · begonnen`).",
          "tipDe": "Kein `ge-` im Perfekt wegen „be-“! (`hat begonnen`, NICHT `gebegonnen`!). Gleich wie `gewinnen`: `begann · begonnen`!",
          "tipEn": "No `ge-` prefix because of `be-`! Pattern `i -> a -> o`: `beginnen · begann · hat begonnen`."
      }),
      dailyItem({
          "num": 19,
          "id": "vd7-19",
          "term": "gewinnen (gewinnt · gewann · gewonnen)",
          "posDe": "Verb",
          "sentenceDe": "Bei dem Preisausschreiben hat unsere Schulklasse einen Ausflug nach Hamburg gewonnen.",
          "sentenceEn": "In the prize competition, our school class won an excursion to Hamburg.",
          "options": [
            [
              "a",
              "to begin / start",
              "Begin is „beginnen“.",
              "Starten heißt „beginnen“."
            ],
            [
              "b",
              "to lose / forfeit",
              "Lose is „verlieren“ (opposite!).",
              "Verlieren heißt „verlieren“."
            ],
            [
              "c",
              "to win / gain",
              "Correct: „gewinnen“ (gewann · hat gewonnen) = win a game/prize or gain customers/time (`der Gewinn`).",
              "Richtig: „gewinnen“ = einen Sieg oder Preis holen (`gewann · hat gewonnen`, ohne extra `ge-`!)."
            ],
            [
              "d",
              "to earn / deserve",
              "Earn salary is „verdienen“.",
              "Gehalt bekommen heißt „verdienen“."
            ]
          ],
          "correct": "c",
          "shortDe": "„gewinnen“ = to win (`gewann · hat gewonnen`).",
          "shortEn": "“gewinnen” = to win (`gewann · gewonnen`).",
          "tipDe": "Vorsilbe `ge-` gehört schon zum Verb, also KEIN zweites `ge-` im Partizip II (`hat gewonnen`, niemals `gegewonnen`)!",
          "tipEn": "Already starts with `ge-`, so NO second `ge-`: `gewinnen · gewann · hat gewonnen`!"
      }),
      dailyItem({
          "num": 20,
          "id": "vd7-20",
          "term": "genießen (genießt · genoss · genossen)",
          "posDe": "Verb",
          "sentenceDe": "Am Sonntagmorgen genieße ich besonders die Ruhe beim Frühstück auf dem Balkon.",
          "sentenceEn": "On Sunday morning I especially enjoy the peace and quiet at breakfast on the balcony.",
          "options": [
            [
              "a",
              "to sneeze / cough",
              "Watch out: „niesen“ (without `ge-`) = sneeze; „genießen“ = enjoy (`genoss · genossen`)!",
              "Lustige Falle: „niesen“ = sneeze, „GEnießen“ = enjoy!"
            ],
            [
              "b",
              "to close / lock",
              "Close is „schließen“ (`schloss · geschlossen`).",
              "Zumachen heißt „schließen“."
            ],
            [
              "c",
              "to pour / water",
              "Water plants is „gießen“ (`goss · gegossen`).",
              "Blumen gießen heißt „gießen“."
            ],
            [
              "d",
              "to enjoy / savor",
              "Correct: „genießen“ (genoss · hat genossen) = enjoy free time, good food, a view, or silence (`der Genuss`).",
              "Richtig: „genießen“ = mit Freude erleben (`genoss · hat genossen`, ohne extra `ge-`!)."
            ]
          ],
          "correct": "d",
          "shortDe": "„genießen“ = to enjoy (`genoss · hat genossen`, kein `ge-`).",
          "shortEn": "“genießen” = to enjoy (`genoss · genossen`).",
          "tipDe": "Wichtig im Alltag & Sprechen: „Genieß deinen Urlaub!“ (`genoss · genossen`)! Nicht mit „gießen“ (water plants) verwechseln!",
          "tipEn": "Great everyday phrase: `Genieß das Wochenende!` Past forms: `genoss · hat genossen` (no extra `ge-`)."
      }),
    ],
  },
  {
    id: "vocab-daily-08",
    orderNumber: 28,
    cefrLevel: "B1",
    testType: "daily_everyday",
    titleDe: "Alltagswörter 8 · Unregelmäßige Verben 3 & Verwechslungen",
    titleEn: "Daily Words 8 · Irregular Verbs 3 & Look-Alike Verbs",
    themeDe: "wissen vs. kennen, legen vs. stellen vs. setzen, bringen, denken, gelingen, verschwinden",
    themeEn: "wissen vs. kennen, legen/stellen/setzen, bringen, denken, gelingen, verschwinden",
    descriptionDe: "20 weitere unregelmäßige und gemischte Verben – plus klassische Verbpaare wie wissen/kennen, stellen/stehen und legen/liegen.",
    descriptionEn: "20 essential mixed & strong verbs plus high-trap verb pairs like wissen/kennen, stellen/stehen, and legen/liegen.",
    recommendedMinutes: 12,
    passThreshold: 12,
    questions: [
      dailyItem({
          "num": 1,
          "id": "vd8-01",
          "term": "bringen (bringt · brachte · gebracht)",
          "posDe": "Verb",
          "sentenceDe": "Der Postbote hat mir heute früh endlich das lange erwartete Paket gebracht.",
          "sentenceEn": "Early today the mail carrier finally brought me the long-awaited parcel.",
          "options": [
            [
              "a",
              "to bring / take",
              "Correct: „bringen“ (brachte · hat gebracht) = bring someone something (or take a child to school).",
              "Richtig: „bringen“ = etwas hinbringen (`brachte · hat gebracht` — gemischtes Verb!)."
            ],
            [
              "b",
              "to burn / glow",
              "Burn is „brennen“ (`brannte · gebrannt`).",
              "Feuer haben heißt „brennen“."
            ],
            [
              "c",
              "to break / snap",
              "Break is „brechen“ (`brach · gebrochen`).",
              "Brechen heißt „brechen“."
            ],
            [
              "d",
              "to need / use",
              "Need is „brauchen“ (`brauchte · gebraucht`!).",
              "Vorsicht: „brauchen -> gebraucht“ (need), „bringen -> gebracht“ (bring)!"
            ]
          ],
          "correct": "a",
          "shortDe": "„bringen“ = to bring (`brachte · gebracht`, vs. brauchen = need!).",
          "shortEn": "“bringen” = to bring (`brachte · hat gebracht`).",
          "tipDe": "KLASSISCHER TESTFEHLER: `bringen -> hat gebracht` (bring) vs. `brauchen -> hat gebraucht` (need)!",
          "tipEn": "Massive Perfekt trap: `hat gebracht` = brought (`bringen`) vs. `hat gebraucht` = needed (`brauchen`)!"
      }),
      dailyItem({
          "num": 2,
          "id": "vd8-02",
          "term": "denken (denkt · dachte · gedacht)",
          "posDe": "Verb",
          "sentenceDe": "Ich habe gestern lange über deinen guten Vorschlag nachgedacht.",
          "sentenceEn": "Yesterday I thought about your good suggestion for a long time.",
          "options": [
            [
              "a",
              "to thank / praise",
              "Thank is „danken“ (`dankte · gedankt`!).",
              "Nicht verwechseln: „danken -> gedankt“ (thank), „denken -> gedacht“ (think)!"
            ],
            [
              "b",
              "to think / assume",
              "Correct: „denken“ (dachte · hat gedacht) = think (`nachdenken` -> `hat nachgedacht`).",
              "Richtig: „denken“ (`dachte · hat gedacht`!)."
            ],
            [
              "c",
              "to cover / set",
              "Set a table is „decken“ (`den Tisch decken`).",
              "Tisch vorbereiten heißt „decken“."
            ],
            [
              "d",
              "to print / press",
              "Press is „drücken“.",
              "Drücken heißt „drücken“."
            ]
          ],
          "correct": "b",
          "shortDe": "„denken“ = to think (`dachte · hat gedacht`, vs. danken!).",
          "shortEn": "“denken” = to think (`dachte · hat gedacht`).",
          "tipDe": "Gemischtes Verb: `denken · dachte · hat gedacht` (wie `bringen · brachte · hat gebracht`!).",
          "tipEn": "Notice the `-cht-` change shared by `bringen -> brachte/gebracht` and `denken -> dachte/gedacht`!"
      }),
      dailyItem({
          "num": 3,
          "id": "vd8-03",
          "term": "wissen (weiß · wusste · gewusst)",
          "posDe": "Verb",
          "sentenceDe": "Weißt du zufällig, wie spät es ist und wann die nächste Bahn fährt?",
          "sentenceEn": "Do you happen to know what time it is and when the next train leaves?",
          "options": [
            [
              "a",
              "to want / wish for",
              "Want is „wollen“ (`er will`).",
              "Wollen heißt „wollen“."
            ],
            [
              "b",
              "to meet / visit",
              "Meet/get to know is „kennenlernen“.",
              "Bekannt werden heißt „kennenlernen“."
            ],
            [
              "c",
              "to know / be aware",
              "Correct: „wissen“ (ich/er weiß, du weißt · wusste · hat gewusst) = know a fact or `dass / ob / wie` clause.",
              "Richtig: „wissen“ = eine Information, einen Fakt oder einen Nebensatz (`weiß, ob...`) kennen!"
            ],
            [
              "d",
              "to show / point",
              "Show is „zeigen“.",
              "Zeigen heißt „zeigen“."
            ]
          ],
          "correct": "c",
          "shortDe": "„wissen“ = know a fact (`ich/er weiß · wusste · gewusst`).",
          "shortEn": "“wissen” = to know (a fact/info).",
          "tipDe": "KONJUGATION & REGEL: `ich weiß` & `er/sie weiß` (beide ohne `-e/-t`!) -> für Fakten & Sätze (`Ich weiß, dass...`). Für Personen/Städte: `kennen`!",
          "tipEn": "Essential B1 pair: `wissen` (know facts/clauses: `ich weiß, er weiß`) vs. `kennen` (know people/places)!"
      }),
      dailyItem({
          "num": 4,
          "id": "vd8-04",
          "term": "kennen (kennt · kannte · gekannt)",
          "posDe": "Verb",
          "sentenceDe": "Kennen Sie schon das neue spanische Restaurant gleich um die Ecke?",
          "sentenceEn": "Do you already know (are you familiar with) the new Spanish restaurant right around the corner?",
          "options": [
            [
              "a",
              "to be able / can manage",
              "Can/be able to is „können“ (`kann · konnte · gekonnt`!).",
              "GROSSE FALLE! „können“ = can, „kennen“ = know (people/places)!"
            ],
            [
              "b",
              "to know facts / clauses",
              "Facts/clauses (`ob / wann / dass`) ALWAYS take `wissen`, never `kennen`!",
              "Fakten & `dass/ob`-Sätze brauchen „wissen“, Nomen/Personen brauchen „kennen“!"
            ],
            [
              "c",
              "to count / call by name",
              "Call/name is „nennen“.",
              "Bezeichnen heißt „nennen“."
            ],
            [
              "d",
              "to know / be acquainted",
              "Correct: „kennen“ (kannte · hat gekannt) = know a person, city, restaurant, or film (ALWAYS takes a direct noun/pronoun, never `dass`!).",
              "Richtig: „kennen“ = mit Menschen, Orten, Filmen oder Wörtern vertraut sein (`kannte · gekannt`)!"
            ]
          ],
          "correct": "d",
          "shortDe": "„kennen“ = know a person/place (`kannte · gekannt`, vs. können!).",
          "shortEn": "“kennen” = to know / be familiar with (person/place).",
          "tipDe": "Dreifache Merkregel: `wissen` (Fakt/Nebensatz), `kennen` (Person/Ort -> `kannte`), `können` (Fähigkeit -> `konnte`)!",
          "tipEn": "Never mix these three: `wissen` (know a fact), `kennen` (know person/place -> `kannte`), `können` (can -> `konnte`)!"
      }),
      dailyItem({
          "num": 5,
          "id": "vd8-05",
          "term": "nennen (nennt · nannte · genannt)",
          "posDe": "Verb",
          "sentenceDe": "Können Sie mir bitte zwei Gründe nennen, warum Ihnen der Kurs gut gefallen hat?",
          "sentenceEn": "Could you please name/give me two reasons why you liked the course?",
          "options": [
            [
              "a",
              "to name / mention",
              "Correct: „nennen“ (nannte · hat genannt) = name, list (`Beispiele nennen`), or call someone something.",
              "Richtig: „nennen“ = beim Namen sagen oder Beispiele/Gründe aufzählen (`nannte · genannt`)!"
            ],
            [
              "b",
              "to take / grab",
              "Take is „nehmen“ (`nahm · genommen`).",
              "Nehmen heißt „nehmen“."
            ],
            [
              "c",
              "to run / sprint",
              "Run fast is „rennen“ (`rannte · gerannt`).",
              "Schnell laufen heißt „rennen“."
            ],
            [
              "d",
              "to know / recognize",
              "Know someone is „kennen“ (`kannte · gekannt`).",
              "Kennen heißt „kennen“."
            ]
          ],
          "correct": "a",
          "shortDe": "„nennen“ = to name / mention (`nannte · genannt`).",
          "shortEn": "“nennen” = to name / call / list.",
          "tipDe": "Steht oft in telc B1 Aufgabenstellungen: „Nennen Sie Vor- und Nachteile!“ (= Name/State pros and cons!).",
          "tipEn": "Same `-annte` irregular pattern: `kennen -> kannte`, `nennen -> nannte`, `rennen -> rannte`, `brennen -> brannte`!"
      }),
      dailyItem({
          "num": 6,
          "id": "vd8-06",
          "term": "senden (sendet · sandte/sendete · gesandt/gesendet)",
          "posDe": "Verb",
          "sentenceDe": "Bitte senden Sie mir die unterschriebenen Unterlagen heute noch per E-Mail zu.",
          "sentenceEn": "Please send me the signed documents today by email.",
          "options": [
            [
              "a",
              "to end / come to stop",
              "End is „enden“ (`endete`).",
              "Aufhören heißt „beenden“."
            ],
            [
              "b",
              "to send / broadcast",
              "Correct: „senden“ (= schicken) means to send emails/packages OR broadcast a TV/radio show (`die Sendung`).",
              "Richtig: „senden“ = schicken (E-Mail/Paket) oder im Radio/TV ausstrahlen (`die Sendung`)!"
            ],
            [
              "c",
              "to find / detect",
              "Find is „finden“.",
              "Entdecken heißt „finden“."
            ],
            [
              "d",
              "to turn / flip over",
              "Turn around is „wenden“.",
              "Umdrehen heißt „wenden“."
            ]
          ],
          "correct": "b",
          "shortDe": "„senden“ = to send / broadcast (`die Sendung` = TV/radio show).",
          "shortEn": "“senden” = to send / broadcast.",
          "tipDe": "Daher kommt „die Sendung“ (TV/radio show AND postal shipment `Postsendung`)! Synonym: „schicken“.",
          "tipEn": "Two major nouns from `senden`: `Sendung` (TV/radio program) and `Postsendung` (postal parcel/letter)!"
      }),
      dailyItem({
          "num": 7,
          "id": "vd8-07",
          "term": "rennen (rennt · rannte · gerannt)",
          "posDe": "Verb",
          "sentenceDe": "Ich bin so schnell wie möglich zum Gleis gerannt, habe den Zug aber trotzdem gerade noch erwischt.",
          "sentenceEn": "I ran as fast as possible to the platform and still just barely caught the train.",
          "options": [
            [
              "a",
              "to walk / stroll",
              "Walk slowly is „schlendern“ / „langsam gehen“.",
              "Langsam gehen heißt „spazieren“."
            ],
            [
              "b",
              "to call / shout",
              "Shout is „rufen“.",
              "Schreien heißt „rufen“."
            ],
            [
              "c",
              "to run / sprint",
              "Correct: „rennen“ (rannte · ist gerannt!) means to run very quickly (`ist gerannt` mit `sein`!).",
              "Richtig: „rennen“ = sehr schnell laufen (`rannte · ist gerannt` mit SEIN)!"
            ],
            [
              "d",
              "to burn / glow",
              "Burn is „brennen“ (`brannte · gebrannt`).",
              "Feuer fangen heißt „brennen“."
            ]
          ],
          "correct": "c",
          "shortDe": "„rennen“ = to sprint / run fast (`rannte · ist gerannt`).",
          "shortEn": "“rennen” = to run fast / sprint.",
          "tipDe": "Beachte das Perfekt-Hilfsverb: `rennen` = Ortsbewegung -> `Ich BIN gerannt` (`sein`, nicht `haben`!)!",
          "tipEn": "Uses `sein` for Perfekt (`ist gerannt`) because it’s fast movement from A to B!"
      }),
      dailyItem({
          "num": 8,
          "id": "vd8-08",
          "term": "brennen (brennt · brannte · gebrannt)",
          "posDe": "Verb",
          "sentenceDe": "Im Wohnzimmer brennt noch das Licht, obwohl schon alle schlafen gegangen sind.",
          "sentenceEn": "In the living room the light is still on (lit), even though everyone has already gone to sleep.",
          "options": [
            [
              "a",
              "to break / crash",
              "Break is „brechen“.",
              "Zerbrechen heißt „brechen“."
            ],
            [
              "b",
              "to run / sprint",
              "Run is „rennen“.",
              "Laufen heißt „rennen“."
            ],
            [
              "c",
              "to bring / carry",
              "Bring is „bringen“ (`brachte`).",
              "Mitbringen heißt „bringen“."
            ],
            [
              "d",
              "to burn / be lit",
              "Correct: „brennen“ (brannte · hat gebrannt) = burn (`Das Haus brennt` / `Die Lampe brennt`) or sting.",
              "Richtig: „brennen“ = in Flammen stehen / leuchten (`brannte · hat gebrannt`)."
            ]
          ],
          "correct": "d",
          "shortDe": "„brennen“ = to burn / be lit (`brannte · gebrannt`).",
          "shortEn": "“brennen” = to burn / be burning (light/fire).",
          "tipDe": "Wichtiger Unterschied: „brennen“ = in flames / lit (`Die Kerze brennt`), „verbrennen“ = burn food/skin (`Ich habe mir die Hand verbrannt`)!",
          "tipEn": "Irregular forms: `brennen · brannte · hat gebrannt` (Noun: `der Brand` = fire emergency!)."
      }),
      dailyItem({
          "num": 9,
          "id": "vd8-09",
          "term": "legen (legt · legte · gelegt)",
          "posDe": "Verb",
          "sentenceDe": "Leg deine Schlüssel doch immer gleich neben die Tür, dann findest du sie morgens sofort!",
          "sentenceEn": "Always put/lay your keys right next to the door, then you’ll find them immediately in the morning!",
          "options": [
            [
              "a",
              "to lay / put flat",
              "Correct: „etwas irgendwohin legen“ (Akkusativ-Richtung!) = lay/put an object flat.",
              "Richtig: „legen“ = etwas aktiv waagerecht/flach irgendwohin tun (`Wohin?` + Akkusativ)!"
            ],
            [
              "b",
              "to lie / rest flat",
              "Resting in position (`Wo?` + Dativ) is irregular „liegen“ (`lag · gelegen`)!",
              "Schon dort liegen (`Wo?` + Dativ) = „liegen“; selbst hinlegen (`Wohin?`) = „legen“!"
            ],
            [
              "c",
              "to stand / stay up",
              "Put upright is „stellen“.",
              "Aufrecht stellen heißt „stellen“."
            ],
            [
              "d",
              "to read / recite",
              "Read is „lesen“.",
              "Lesen heißt „lesen“."
            ]
          ],
          "correct": "a",
          "shortDe": "„legen“ = put/lay flat (`Wohin?` + Akkusativ · vs. liegen!).",
          "shortEn": "“legen” = to lay / place flat (`Wohin?` + Acc.).",
          "tipDe": "WOHIN vs. WO: „Ich lege das Buch AUF DEN Tisch“ (Akkusativ = Action) -> Jetzt „liegt das Buch AUF DEM Tisch“ (Dativ = State)!",
          "tipEn": "Master the pair: `legen` (action -> `Wohin?` + Acc., regular `legte`) vs. `liegen` (state -> `Wo?` + Dat., irregular `lag`)!"
      }),
      dailyItem({
          "num": 10,
          "id": "vd8-10",
          "term": "stellen (stellt · stellte · gestellt)",
          "posDe": "Verb",
          "sentenceDe": "Stell die kalte Milch bitte wieder in den Kühlschrank, damit sie frisch bleibt!",
          "sentenceEn": "Please put the cold milk back into the fridge so it stays fresh!",
          "options": [
            [
              "a",
              "to stand / stay up",
              "Being upright (`Wo?`) is irregular „stehen“ (`stand · gestanden`)!",
              "Schon dort stehen (`Wo?`) = „stehen“; hinstellen (`Wohin?`) = „stellen“!"
            ],
            [
              "b",
              "to put / set upright",
              "Correct: „etwas irgendwohin stellen“ (`Wohin?` + Akkusativ) = stand/put upright (`eine Frage stellen` = ask a question!).",
              "Richtig: „stellen“ = etwas senkrecht/aufrecht irgendwohin tun (auch `eine Frage stellen` = ask)!"
            ],
            [
              "c",
              "to steal / rob",
              "Watch out: „stehlen“ (`stahl · gestohlen`) = steal; „stellen“ = put/place!",
              "Vorsicht: „stehlen“ = steal, „stellen“ = place/put upright!"
            ],
            [
              "d",
              "to order / book",
              "Order is „bestellen“.",
              "Bestellen heißt „bestellen“."
            ]
          ],
          "correct": "b",
          "shortDe": "„stellen“ = put upright (`eine Frage stellen` = ask a question!).",
          "shortEn": "“stellen” = to put upright (also `eine Frage stellen`).",
          "tipDe": "Achte auch auf das B1-Nomen-Verb-Paar: „eine Frage stellen“ = ask a question (`stellte · gestellt`)!",
          "tipEn": "Action (`Wohin?` `stellen`) vs. State (`Wo?` `stehen`), PLUS `eine Frage stellen` = ask a question!"
      }),
      dailyItem({
          "num": 11,
          "id": "vd8-11",
          "term": "setzen (setzt · setzte · gesetzt)",
          "posDe": "Verb",
          "sentenceDe": "Setzen Sie sich doch bitte auf den freien Stuhl dort am Fenster!",
          "sentenceEn": "Please have a seat / sit down on the free chair there by the window!",
          "options": [
            [
              "a",
              "to sit / stay seated",
              "Already seated (`Wo?`) is irregular „sitzen“ (`saß · gesessen`)!",
              "Schon sitzen (`Wo?`) = „sitzen“; sich hinsetzen (`Wohin?`) = „sich setzen“!"
            ],
            [
              "b",
              "to translate / turn",
              "Translate is „übersetzen“ (`über-setzen`).",
              "Übersetzen heißt „übersetzen“."
            ],
            [
              "c",
              "to sit down / place",
              "Correct: „sich setzen (auf + Akk.)“ = move from standing to sitting (“sit down / have a seat”).",
              "Richtig: „sich setzen“ = die Bewegung vom Stehen zum Sitzen (`Nehmen Sie Platz!`)!"
            ],
            [
              "d",
              "to break / destroy",
              "Destroy is „zerstören“.",
              "Kaputtmachen heißt „zerstören“."
            ]
          ],
          "correct": "c",
          "shortDe": "„sich setzen“ = to sit down (`Wohin?` + Akk. · vs. sitzen!).",
          "shortEn": "“sich setzen” = to sit down (`Wohin?` + Acc.).",
          "tipDe": "Alle 3 B1-Paare auf einen Blick (regelmäßig `Wohin + Akk.` vs. unregelmäßig `Wo + Dat.`): legen/liegen, stellen/stehen, setzen/sitzen!",
          "tipEn": "All 3 Action/State pairs: `legen/liegen`, `stellen/stehen`, `setzen/sitzen`!"
      }),
      dailyItem({
          "num": 12,
          "id": "vd8-12",
          "term": "hängen (hängt · hing/hängte · gehangen/gehängt)",
          "posDe": "Verb",
          "sentenceDe": "Wo hängt mein blauer Schal? – Er hängt doch seit gestern an der Garderobe!",
          "sentenceEn": "Where is my blue scarf hanging? — It’s been hanging on the coat rack since yesterday!",
          "options": [
            [
              "a",
              "to fold / crease",
              "Fold is „falten“ / „zusammenlegen“.",
              "Falten heißt „zusammenlegen“."
            ],
            [
              "b",
              "to wash / clean",
              "Wash is „waschen“.",
              "Waschen heißt „waschen“."
            ],
            [
              "c",
              "to pull / tug on",
              "Pull is „ziehen“.",
              "Ziehen heißt „ziehen“."
            ],
            [
              "d",
              "to hang / suspend",
              "Correct: „hängen“ works for hanging something up (`hängte · gehängt` + Akk.) AND already hanging somewhere (`hing · gehangen` + Dat.)!",
              "Richtig: „hängen“ bedeutet sowohl „aufhängen“ (aktiv) als auch „irgendwo hängen“ (Zustand: `hing · gehangen`)!"
            ]
          ],
          "correct": "d",
          "shortDe": "„hängen“ = to hang (`hängte` = put up · `hing · gehangen` = hanging).",
          "shortEn": "“hängen” = to hang (action `hängte` vs. state `hing`).",
          "tipDe": "Schlaues Doppelverb: „Ich hängte das Bild AN DIE Wand“ (action -> `hängte`) -> „Das Bild hing AN DER Wand“ (state -> `hing`)!",
          "tipEn": "Two past forms for `hängen`: regular `hängte` (hung it up, + Acc.) vs. irregular `hing · gehangen` (was hanging, + Dat.)!"
      }),
      dailyItem({
          "num": 13,
          "id": "vd8-13",
          "term": "stecken (steckt · steckte · gesteckt)",
          "posDe": "Verb",
          "sentenceDe": "Mist, mein Schlüssel steckt von innen in der Wohnungstür, und ich stehe draußen!",
          "sentenceEn": "Shoot, my key is stuck/in the apartment door from the inside, and I am standing outside!",
          "options": [
            [
              "a",
              "to stick / be stuck",
              "Correct: „stecken“ = put into a pocket/socket (`in die Tasche stecken`) OR be inserted/stuck (`Der Schlüssel steckt im Schloss`).",
              "Richtig: „stecken“ = etwas irgendwo hineintun ODER schon drin stecken (`im Stau stecken` = stuck in traffic)!"
            ],
            [
              "b",
              "to knit / stitch",
              "Knit is „stricken“ (`stricken` vs. `stecken`!).",
              "Wolle stricken heißt „stricken“."
            ],
            [
              "c",
              "to send / mail out",
              "Send is „schicken“ (`schicken` vs. `stecken`!).",
              "GROSSE FALLE! „schicken“ = send, „stecken“ = stick/be stuck!"
            ],
            [
              "d",
              "to taste / flavor",
              "Taste is „schmecken“.",
              "Schmecken heißt „schmecken“."
            ]
          ],
          "correct": "a",
          "shortDe": "„stecken“ = stick/put inside OR be stuck (`im Stau stecken`).",
          "shortEn": "“stecken” = to put inside / be stuck (`im Stau stecken`).",
          "tipDe": "Wichtige Alltagssätze: „im Stau stecken“ (stuck in traffic) & „Den Stecker in die Steckdose stecken“ (plug in)!",
          "tipEn": "Everyday uses: `im Stau stecken` (stuck in traffic), `Steckdose` (wall socket), `Geld in die Tasche stecken`!"
      }),
      dailyItem({
          "num": 14,
          "id": "vd8-14",
          "term": "schwimmen (schwimmt · schwamm · geschwommen)",
          "posDe": "Verb",
          "sentenceDe": "Im Sommer schwimmen wir fast jeden Feierabend eine halbe Stunde im Freibad.",
          "sentenceEn": "In summer we swim in the outdoor pool for half an hour almost every evening after work.",
          "options": [
            [
              "a",
              "to sweep / clean",
              "Sweep is „fegen“.",
              "Fegen heißt „fegen“."
            ],
            [
              "b",
              "to swim / float",
              "Correct: „schwimmen“ (schwamm · ist/hat geschwommen) = to swim.",
              "Richtig: „schwimmen“ = sich im Wasser bewegen (`schwamm · ist geschwommen`)."
            ],
            [
              "c",
              "to sweat / perspire",
              "Sweat is „schwitzen“.",
              "Schwitzen heißt „schwitzen“."
            ],
            [
              "d",
              "to swing / wave",
              "Swing is „schwingen“.",
              "Schaukeln heißt „schwingen“."
            ]
          ],
          "correct": "b",
          "shortDe": "„schwimmen“ = to swim (`schwamm · ist geschwommen`).",
          "shortEn": "“schwimmen” = to swim (`ist geschwommen`).",
          "tipDe": "Stammformen: `i -> a -> o` (`schwimmen · schwamm · geschwommen`), wie `beginnen · begann · begonnen`!",
          "tipEn": "Pattern `i -> a -> o`: `schwimmen · schwamm · ist geschwommen` (just like `beginnen` / `gewinnen`)!"
      }),
      dailyItem({
          "num": 15,
          "id": "vd8-15",
          "term": "singen (singt · sang · gesungen)",
          "posDe": "Verb",
          "sentenceDe": "Im Schulchor singt meine Tochter zweimal pro Woche alte und moderne Lieder.",
          "sentenceEn": "In the school choir my daughter sings old and modern songs twice a week.",
          "options": [
            [
              "a",
              "to sink",
              "Sink is „sinken“ (`sank · gesunken`).",
              "Nach unten sinken heißt „sinken“."
            ],
            [
              "b",
              "to bring",
              "Bring is „bringen“.",
              "Mitbringen heißt „bringen“."
            ],
            [
              "c",
              "to sing",
              "Correct: „singen“ (sang · hat gesungen) = to sing (`der Gesang` / `der Sänger`).",
              "Richtig: „singen“ (`i -> a -> u`: sang · hat gesungen)!"
            ],
            [
              "d",
              "to sit",
              "Sit is „sitzen“.",
              "Sitzen heißt „sitzen“."
            ]
          ],
          "correct": "c",
          "shortDe": "„singen“ = to sing (`sang · hat gesungen`).",
          "shortEn": "“singen” = to sing (`sang · gesungen`).",
          "tipDe": "Leicht zu merken durch die englische Parallele: sing/sang/sung = singen/sang/gesungen!",
          "tipEn": "Easy English cognates: sing-sang-sung = `singen · sang · gesungen`!"
      }),
      dailyItem({
          "num": 16,
          "id": "vd8-16",
          "term": "springen (springt · sprang · gesprungen)",
          "posDe": "Verb",
          "sentenceDe": "Die Kinder sind vor Freude in den kalten Pool gesprungen!",
          "sentenceEn": "The children jumped into the cold pool for joy!",
          "options": [
            [
              "a",
              "to speak / talk",
              "Speak is „sprechen“ (`spricht · sprach` — watch `spricht` vs. `springt`!).",
              "Vorsicht: „sprechen“ = speak, „springen“ = jump (`sprang · ist gesprungen`)!"
            ],
            [
              "b",
              "to bring / take",
              "Bring is „bringen“.",
              "Mitbringen heißt „bringen“."
            ],
            [
              "c",
              "to spray / splash",
              "Spray is „spritzen“.",
              "Spritzen heißt „spritzen“."
            ],
            [
              "d",
              "to jump / leap",
              "Correct: „springen“ (sprang · ist gesprungen!) = jump/leap (Perfekt mit `sein`!).",
              "Richtig: „springen“ = einen Sprung machen (`sprang · ist gesprungen` mit SEIN)!"
            ]
          ],
          "correct": "d",
          "shortDe": "„springen“ = to jump / leap (`sprang · ist gesprungen`).",
          "shortEn": "“springen” = to jump (`ist gesprungen`).",
          "tipDe": "Achte auf das `sein`-Perfekt: `Ich BIN gesprungen`, nicht `habe`! Stammformen: `springen · sprang · ist gesprungen`.",
          "tipEn": "Takes `sein` (`ist gesprungen`)! Same `i -> a -> u` pattern as `singen` and `trinken`."
      }),
      dailyItem({
          "num": 17,
          "id": "vd8-17",
          "term": "klingen (klingt · klang · geklungen)",
          "posDe": "Verb",
          "sentenceDe": "Dein Plan für den gemeinsamen Ausflug am Sonntag klingt richtig super!",
          "sentenceEn": "Your plan for the joint excursion on Sunday sounds really great!",
          "options": [
            [
              "a",
              "to sound",
              "Correct: „klingen“ (klang · hat geklungen) = sound (`Das klingt gut!`, `klingt interessant`).",
              "Richtig: „klingen“ = sich irgendwie anhören (`Das klingt toll / komisch!`)."
            ],
            [
              "b",
              "to ring a bell",
              "Ring the doorbell is regular „klingeln“ (`klingelte` -> `hat geklingelt`)!",
              "GROSSE FALLE! Türklingel drücken = „klingeln“ (mit l -> regelmäßig); wie etwas klingt = „klingen“ (`klang`)!"
            ],
            [
              "c",
              "to succeed",
              "Succeed is „gelingen“ (`gelang · gelungen`!).",
              "Klappt heißt „gelingen“."
            ],
            [
              "d",
              "to climb",
              "Climb is „klettern“.",
              "Klettern heißt „klettern“."
            ]
          ],
          "correct": "a",
          "shortDe": "„klingen“ = to sound (`Das klingt gut!` · `klang · geklungen`).",
          "shortEn": "“klingen” = to sound (like).",
          "tipDe": "Wichtiger Unterschied: „Es hat an der Tür geklingelt“ (doorbell = `klingeln`) vs. „Das klingt super!“ (sounds great = `klingen`)!",
          "tipEn": "Key B1 pair: `klingen` (`klang · geklungen` = sound like) vs. `klingeln` (`klingelte` = ring the doorbell)!"
      }),
      dailyItem({
          "num": 18,
          "id": "vd8-18",
          "term": "gelingen (gelingt · gelang · gelungen)",
          "posDe": "Verb",
          "sentenceDe": "Ist es dir gestern endlich gelungen, den Techniker telefonisch zu erreichen?",
          "sentenceEn": "Did you finally succeed / manage yesterday to reach the technician by phone?",
          "options": [
            [
              "a",
              "to bring / hand over",
              "Bring is „bringen“.",
              "Bringen heißt „bringen“."
            ],
            [
              "b",
              "to succeed / turn out",
              "Correct: „etwas gelingt jemandem“ (gelang · IST gelungen!) = someone manages/succeeds in doing something.",
              "Richtig: „gelingen“ = gut klappen / Erfolg haben (mit DATIV und SEIN: `Es ist mir gelungen`)!"
            ],
            [
              "c",
              "to sound / ring out",
              "Sound is „klingen“.",
              "Anhörbar sein heißt „klingen“."
            ],
            [
              "d",
              "to fail / fall short",
              "Fail is „misslingen“ (exact opposite!).",
              "Schiefgehen heißt „misslingen“."
            ]
          ],
          "correct": "b",
          "shortDe": "„gelingen“ = to succeed (`Es ist mir gelungen` · `gelang · ist gelungen`).",
          "shortEn": "“gelingen” = to succeed / manage (`ist gelungen`).",
          "tipDe": "Zwei Besonderheiten auf einmal: Dativ (`mir gelingt`) UND Perfekt mit SEIN (`Es ist mir gelungen`)! Gegenteil: `misslingen`.",
          "tipEn": "Two exam tricks in one verb: takes DATIVE (`mir`) AND `SEIN` in Perfekt (`Es ist mir gelungen`)!"
      }),
      dailyItem({
          "num": 19,
          "id": "vd8-19",
          "term": "verschwinden (verschwindet · verschwand · verschwunden)",
          "posDe": "Verb",
          "sentenceDe": "Wo ist bloß meine Fahrkarte? Eben war sie noch da, und jetzt ist sie spurlos verschwunden!",
          "sentenceEn": "Where on earth is my ticket? A moment ago it was still there, and now it has disappeared without a trace!",
          "options": [
            [
              "a",
              "to find / detect",
              "Find is „finden“ (`fand · gefunden`!).",
              "Wiederfinden heißt „finden“."
            ],
            [
              "b",
              "to waste / spend",
              "Waste is „verschwenden“ (`verschwenden` with `e` vs. `verschwinden` with `i`!).",
              "GROSSE SPELLING-FALLE! „verschwEnden“ = waste (money/time), „verschwInden“ = disappear!"
            ],
            [
              "c",
              "to disappear / vanish",
              "Correct: „verschwinden“ (verschwand · IST verschwunden!) = disappear/vanish.",
              "Richtig: „verschwinden“ = plötzlich nicht mehr da/sichtbar sein (Perfekt mit SEIN!)."
            ],
            [
              "d",
              "to forgive / excuse",
              "Forgive is „verzeihen“.",
              "Verzeihen heißt „verzeihen“."
            ]
          ],
          "correct": "c",
          "shortDe": "„verschwinden“ = to disappear (`verschwand · ist verschwunden`).",
          "shortEn": "“verschwinden” = to disappear (`ist verschwunden`).",
          "tipDe": "Unterscheide: `verschwInden` (disappear -> `ist verschwunden`) vs. `verschwEnden` (waste -> `hat verschwendet`)!",
          "tipEn": "Look closely at i vs. e: `verschwinden` (disappear -> `ist verschwunden`) vs. `verschwenden` (waste)!"
      }),
      dailyItem({
          "num": 20,
          "id": "vd8-20",
          "term": "entscheiden (entscheidet · entschied · entschieden)",
          "posDe": "Verb",
          "sentenceDe": "Wir haben uns nach langer Diskussion endlich für die rote Couch entschieden.",
          "sentenceEn": "After a long discussion, we finally decided on the red couch.",
          "options": [
            [
              "a",
              "to distinguish / differ",
              "Distinguish is „unterscheiden“ (`unter-` vs. `ent-` -> both use `schied · schieden`!).",
              "Unterschiede sehen heißt „unterscheiden“!"
            ],
            [
              "b",
              "to excuse / apologize",
              "Apologize is „entschuldigen“ (`entschuldigen` vs. `entscheiden`!).",
              "Vorsicht: „entSCHULDigen“ = apologize, „entSCHEIDen“ = decide!"
            ],
            [
              "c",
              "to divorce / separate",
              "Divorce is „sich scheiden lassen“.",
              "Ehe beenden heißt „sich scheiden lassen“."
            ],
            [
              "d",
              "to decide / choose",
              "Correct: „(sich) entscheiden“ (entschied · hat entschieden) = make a decision (`die Entscheidung`).",
              "Richtig: „entscheiden“ = eine Wahl treffen (`entschied · hat entschieden`, ohne `ge-`!)."
            ]
          ],
          "correct": "d",
          "shortDe": "„entscheiden“ = to decide (`entschied · hat entschieden`).",
          "shortEn": "“entscheiden” = to decide (`entschied · entschieden`).",
          "tipDe": "Nicht verwechseln: „entSCHEIDen“ (decide -> `entschied · entschieden`) vs. „entSCHULDigen“ (apologize -> `entschuldigte · entschuldigt`)!",
          "tipEn": "No `ge-` in Perfekt (`hat entschieden`). Watch `entscheiden` (decide) vs. `entschuldigen` (apologize)!"
      }),
    ],
  },
  {
    id: "vocab-daily-09",
    orderNumber: 29,
    cefrLevel: "B1",
    testType: "daily_everyday",
    titleDe: "Alltagswörter 9 · Wichtige Alltagsadjektive & Gegensätze",
    titleEn: "Daily Words 9 · Essential Everyday Adjectives & Opposites",
    themeDe: "leicht/schwer, früh/spät, hell/dunkel, sauber/schmutzig, leise/laut, leer/voll, kaputt, egal",
    themeEn: "leicht/schwer, früh/spät, hell/dunkel, sauber/schmutzig, leise/laut, kaputt, egal",
    descriptionDe: "20 alltägliche Adjektive und ihre Gegensätze (hell/dunkel, voll/leer, billig/teuer, leicht/schwer, kaputt, egal), die ständig in Wohnungs-, Einkaufs- und Hörtexten stehen.",
    descriptionEn: "20 everyday adjectives and clear opposites (like hell/dunkel, sauber/schmutzig, leer/voll, billig/teuer, egal) vital for daily comprehension.",
    recommendedMinutes: 12,
    passThreshold: 12,
    questions: [
      dailyItem({
          "num": 1,
          "id": "vd9-01",
          "term": "leicht",
          "posDe": "Adjektiv / Adverb",
          "sentenceDe": "Mein neuer Laptop wiegt weniger als ein Kilo und ist deshalb angenehm leicht.",
          "sentenceEn": "My new laptop weighs less than a kilo and is therefore pleasantly light (weight).",
          "options": [
            [
              "a",
              "light / easy",
              "Correct: „leicht“ means BOTH light in weight (like a bag) AND easy (not hard, like an exam).",
              "Richtig: „leicht“ ist das Gegenteil von „schwer“ — sowohl bei Gewicht als auch bei Aufgaben (`einfach`)!"
            ],
            [
              "b",
              "heavy / hard",
              "Heavy / difficult is „schwer“ (opposite!).",
              "Schwer heißt „schwer“."
            ],
            [
              "c",
              "bright / pale",
              "Watch out: English “light” for color/room is „hell“ in German, NOT „leicht“!",
              "Englische Falle („light blue / light room“): Bei Licht/Farben sagt man „hell“, nicht „leicht“!"
            ],
            [
              "d",
              "quiet / mute",
              "Quiet is „leise“.",
              "Leise heißt „leise“."
            ]
          ],
          "correct": "a",
          "shortDe": "„leicht“ = easy / light weight (hell = light/bright!).",
          "shortEn": "“leicht” = easy / light (in weight).",
          "tipDe": "Gegenteil für BEIDE Bedeutungen: „schwer“ (heavy & hard)! Und bei Licht/Farben -> immer „hell“ (bright/light)!",
          "tipEn": "English “light” splits in German: „leicht“ (weight/easy) vs. „hell“ (brightness/color)!"
      }),
      dailyItem({
          "num": 2,
          "id": "vd9-02",
          "term": "schwer",
          "posDe": "Adjektiv / Adverb",
          "sentenceDe": "Der große Koffer voller Bücher ist so schwer, dass ich ihn kaum allein tragen kann.",
          "sentenceEn": "The big suitcase full of books is so heavy that I can barely carry it alone.",
          "options": [
            [
              "a",
              "easy / simple",
              "Easy is „leicht“ or „einfach“.",
              "Einfach heißt „leicht“."
            ],
            [
              "b",
              "heavy / hard",
              "Correct: „schwer“ means heavy (weight), difficult (`schwierig`), or severe (`ein schwerer Unfall`).",
              "Richtig: „schwer“ bedeutet hohes Gewicht, schwierig oder stark/ernst (`eine schwere Erkältung`)."
            ],
            [
              "c",
              "clean / tidy",
              "Clean is „sauber“.",
              "Sauber heißt „sauber“."
            ],
            [
              "d",
              "dark / gloomy",
              "Dark is „dunkel“.",
              "Dunkel heißt „dunkel“."
            ]
          ],
          "correct": "b",
          "shortDe": "„schwer“ = heavy / difficult / serious.",
          "shortEn": "“schwer” = heavy / hard / severe.",
          "tipDe": "Wichtige Kombinationen: „ein schwerer Koffer“ (heavy), „schwer zu verstehen“ (hard), „schwer krank“ (seriously ill)!",
          "tipEn": "3 common B1 meanings: `schwerer Koffer` (heavy), `schweres Problem` (difficult), `schwer verletzt` (seriously injured)!"
      }),
      dailyItem({
          "num": 3,
          "id": "vd9-03",
          "term": "früh",
          "posDe": "Adjektiv / Adverb",
          "sentenceDe": "Der erste Zug am Morgen fährt schon ziemlich früh um 5:15 Uhr ab.",
          "sentenceEn": "The first train in the morning already departs quite early at 5:15 a.m.",
          "options": [
            [
              "a",
              "late / delayed",
              "Late is „spät“ (opposite!).",
              "Spät heißt „spät“."
            ],
            [
              "b",
              "free / open",
              "Watch out: „frei“ = free; „früh“ (with ü) = early!",
              "Nicht mit „frei“ (= free) verwechseln: „früh“ = zeitig am Tag!"
            ],
            [
              "c",
              "early / prompt",
              "Correct: „früh“ means early (`am frühen Morgen`, `früher` = earlier / in the past).",
              "Richtig: „früh“ = zeitig / zu Beginn des Tages (Gegenteil: spät!)."
            ],
            [
              "d",
              "happy / glad",
              "Happy is „froh“ (`froh` vs. `früh`!).",
              "Glücklich heißt „froh“."
            ]
          ],
          "correct": "c",
          "shortDe": "„früh“ = early (`morgens früh`, Gegenteil: spät).",
          "shortEn": "“früh” = early (vs. spät = late).",
          "tipDe": "Gegenteil-Paar: „früh“ (early -> `früher`) vs. „spät“ (late -> `später`)! Und `das Frühstück` = early piece = breakfast!",
          "tipEn": "Look for „früh“ inside „das Frühstück“ (breakfast = morning meal)! Opposite: „spät“."
      }),
      dailyItem({
          "num": 4,
          "id": "vd9-04",
          "term": "spät",
          "posDe": "Adjektiv / Adverb",
          "sentenceDe": "Wie spät ist es jetzt eigentlich? Es wird draußen schon ganz dunkel!",
          "sentenceEn": "What time is it actually right now? It’s already getting completely dark outside!",
          "options": [
            [
              "a",
              "early / punctual",
              "Early is „früh“.",
              "Zeitig heißt „früh“."
            ],
            [
              "b",
              "quiet / calm",
              "Calm is „ruhig“.",
              "Ruhig heißt „ruhig“."
            ],
            [
              "c",
              "tight / narrow",
              "Narrow is „eng“.",
              "Schmal heißt „eng“."
            ],
            [
              "d",
              "late / overdue",
              "Correct: „spät“ means late (`Wie spät ist es?` = What time is it?, `zu spät kommen` = arrive late).",
              "Richtig: „spät“ = nach der geplanten Zeit oder abends (`spätestens` = at the latest)."
            ]
          ],
          "correct": "d",
          "shortDe": "„spät“ = late (`zu spät` = too late, `spätestens` = at the latest).",
          "shortEn": "“spät” = late (`Wie spät ist es?`).",
          "tipDe": "Super wichtig auf B1-Terminen: „spätestens bis Freitag“ (= by Friday AT THE LATEST)! Gegenteil: „frühestens“ (= at the earliest)!",
          "tipEn": "Key exam deadline adverb: „spätestens“ = at the latest (vs. „frühestens“ = at the earliest)!"
      }),
      dailyItem({
          "num": 5,
          "id": "vd9-05",
          "term": "hell",
          "posDe": "Adjektiv",
          "sentenceDe": "Unsere neue Wohnung hat große Fenster nach Süden und ist deshalb den ganzen Tag schön hell.",
          "sentenceEn": "Our new apartment has big south-facing windows and is therefore nicely bright all day long.",
          "options": [
            [
              "a",
              "bright / light",
              "Correct: „hell“ describes bright rooms/sunlight or light colors (`hellblau` = light blue).",
              "Richtig: „hell“ = voll Licht / freundlich leuchtend (Gegenteil: dunkel!)."
            ],
            [
              "b",
              "dark / dim",
              "Dark is „dunkel“ (opposite!).",
              "Finster heißt „dunkel“."
            ],
            [
              "c",
              "hot / warm",
              "Hot is „heiß“.",
              "Warm/heiß heißt „heiß“."
            ],
            [
              "d",
              "loud / noisy",
              "Loud is „laut“.",
              "Laut heißt „laut“."
            ]
          ],
          "correct": "a",
          "shortDe": "„hell“ = bright / light-colored (Gegenteil: dunkel).",
          "shortEn": "“hell” = bright / light (light/color).",
          "tipDe": "Steht in fast jeder Wohnungsanzeige in telc Lesen: „helle 3-Zimmer-Wohnung“ (= bright 3-room apartment)!",
          "tipEn": "Every German apartment listing features „hell“ (bright/sunny) vs. „dunkel“ (dark)!"
      }),
      dailyItem({
          "num": 6,
          "id": "vd9-06",
          "term": "dunkel",
          "posDe": "Adjektiv",
          "sentenceDe": "Im Dezember wird es in Deutschland schon nachmittags um 16 Uhr ziemlich dunkel.",
          "sentenceEn": "In December in Germany it already gets quite dark around 4 p.m. in the afternoon.",
          "options": [
            [
              "a",
              "bright / sunny",
              "Bright is „hell“.",
              "Sonnig heißt „hell“."
            ],
            [
              "b",
              "dark / dim",
              "Correct: „dunkel“ means having little/no light (`ein dunkler Flur`) or dark colors (`dunkelblau`).",
              "Richtig: „dunkel“ = ohne Licht / finster (Beugung: `ein dunkler Raum` ohne `-e-`!)."
            ],
            [
              "c",
              "dirty / messy",
              "Dirty is „schmutzig“.",
              "Dreckig heißt „schmutzig“."
            ],
            [
              "d",
              "cold / chilly",
              "Cold is „kalt“.",
              "Kalt heißt „kalt“."
            ]
          ],
          "correct": "b",
          "shortDe": "„dunkel“ = dark (`ein dunkler Flur`, Gegenteil: hell).",
          "shortEn": "“dunkel” = dark.",
          "tipDe": "Rechtschreibung mit Endung: Das `-e-` fällt weg -> `ein dunkler Raum` (nicht `dunkeler`), wie `teuer -> ein teurer Mantel`!",
          "tipEn": "Spelling rule with endings: drops the `e` -> `ein dunkler Raum` (`dunkel` vs. `hell`)!"
      }),
      dailyItem({
          "num": 7,
          "id": "vd9-07",
          "term": "sauber",
          "posDe": "Adjektiv",
          "sentenceDe": "Die Zimmer im Hotel waren zwar klein, aber dafür wirklich sehr sauber und ordentlich.",
          "sentenceEn": "The rooms in the hotel were small, it’s true, but in return really very clean and tidy.",
          "options": [
            [
              "a",
              "sour / angry",
              "Watch out: „sauer“ = sour/angry; „sauber“ (with `b`) = clean!",
              "RIESIGE FALLE! „sauer“ (mit u) = sour/angry, „sauBer“ (mit b) = clean!"
            ],
            [
              "b",
              "dirty / dusty",
              "Dirty is „schmutzig“ (opposite!).",
              "Dreckig heißt „schmutzig“."
            ],
            [
              "c",
              "clean / spotless",
              "Correct: „sauber“ means clean/hygienic (`sauber machen` = clean up).",
              "Richtig: „sauber“ = ohne Schmutz / gepflegt (`die Sauberkeit`)."
            ],
            [
              "d",
              "safe / secure",
              "Safe is „sicher“.",
              "Ohne Gefahr heißt „sicher“."
            ]
          ],
          "correct": "c",
          "shortDe": "„sauber“ = clean (vs. sauer = sour/angry · Gegenteil: schmutzig!).",
          "shortEn": "“sauber” = clean (vs. schmutzig = dirty).",
          "tipDe": "Klassisches Reklamations-Gegenteil in B1-Briefen: „sauber“ (clean) vs. „schmutzig / dreckig“ (dirty)!",
          "tipEn": "Important complaint contrast: `sauber` (clean) vs. `schmutzig` (dirty). Don’t mix `sauber` with `sauer` (angry)!"
      }),
      dailyItem({
          "num": 8,
          "id": "vd9-08",
          "term": "schmutzig",
          "posDe": "Adjektiv",
          "sentenceDe": "Nach dem Fußballspiel im Regen waren die Schuhe und Hosen der Kinder völlig schmutzig.",
          "sentenceEn": "After the soccer game in the rain, the children’s shoes and pants were completely dirty.",
          "options": [
            [
              "a",
              "clean / tidy",
              "Clean is „sauber“.",
              "Rein heißt „sauber“."
            ],
            [
              "b",
              "funny / cute",
              "Funny is „lustig“ or „niedlich“.",
              "Witzig heißt „lustig“."
            ],
            [
              "c",
              "expensive / rare",
              "Expensive is „teuer“.",
              "Kostspielig heißt „teuer“."
            ],
            [
              "d",
              "dirty / filthy",
              "Correct: „schmutzig“ (from `der Schmutz` = dirt) = dirty/soiled (`dreckig`).",
              "Richtig: „schmutzig“ = voll Schmutz / unsauber (Gegenteil: sauber!)."
            ]
          ],
          "correct": "d",
          "shortDe": "„schmutzig“ = dirty / soiled (`der Schmutz` = dirt).",
          "shortEn": "“schmutzig” = dirty.",
          "tipDe": "Wichtige Reklamation im Hotel/Restaurant (Schreiben B1): „Die Handtücher / Der Boden waren schmutzig!“",
          "tipEn": "Complaint email staple: `schmutzig` (dirty) comes from `der Schmutz` (dirt) — remember `Schutz` = protection!"
      }),
      dailyItem({
          "num": 9,
          "id": "vd9-09",
          "term": "leise",
          "posDe": "Adjektiv / Adverb",
          "sentenceDe": "Bitte sprechen Sie im Lesesaal der Bibliothek möglichst leise, damit andere arbeiten können.",
          "sentenceEn": "Please speak as quietly as possible in the library reading room so others can work.",
          "options": [
            [
              "a",
              "quiet / soft",
              "Correct: „leise“ means low volume / quiet (`laut` = loud).",
              "Richtig: „leise“ = geringe Lautstärke / kaum hörbar (Gegenteil: laut!)."
            ],
            [
              "b",
              "loud / noisy",
              "Loud is „laut“.",
              "Unüberhörbar heißt „laut“."
            ],
            [
              "c",
              "lazy / idle",
              "Lazy is „faul“.",
              "Nicht fleißig heißt „faul“."
            ],
            [
              "d",
              "easy / light",
              "Easy is „leicht“ (`leise` vs. `leicht`!).",
              "Vorsicht: „leicht“ = easy, „leise“ = quiet!"
            ]
          ],
          "correct": "a",
          "shortDe": "„leise“ = quiet / soft volume (Gegenteil: laut).",
          "shortEn": "“leise” = quiet (low noise).",
          "tipDe": "Merke sauber: „leise“ (low volume -> opposite `laut`) vs. „ruhig“ (calm/peaceful without noise -> opposite `unruhig/laut`)!",
          "tipEn": "Nuance: `leise` = low sound volume (opposite `laut`); `ruhig` = peaceful/calm (like a `ruhige Straße`)."
      }),
      dailyItem({
          "num": 10,
          "id": "vd9-10",
          "term": "laut",
          "posDe": "Adjektiv / Adverb",
          "sentenceDe": "Wegen der Baustelle vor unserem Fenster ist es tagsüber leider extrem laut.",
          "sentenceEn": "Because of the construction site outside our window, it is unfortunately extremely loud during the day.",
          "options": [
            [
              "a",
              "quiet / gentle",
              "Quiet is „leise“.",
              "Ohne Lärm heißt „leise“."
            ],
            [
              "b",
              "loud / noisy",
              "Correct: „laut“ means high noise/volume (`die Lautstärke`, `der Lärm`).",
              "Richtig: „laut“ = große Lautstärke (Gegenteil: leise!)."
            ],
            [
              "c",
              "slow / sluggish",
              "Slow is „langsam“.",
              "Nicht schnell heißt „langsam“."
            ],
            [
              "d",
              "funny / cheerful",
              "Cheerful is „fröhlich“.",
              "Fröhlich heißt „fröhlich“."
            ]
          ],
          "correct": "b",
          "shortDe": "„laut“ = loud / noisy (`lauter stellen` = turn volume up).",
          "shortEn": "“laut” = loud / noisy.",
          "tipDe": "Geräte-Bedienung: „lauter“ (louder/turn up) vs. „leiser“ (quieter/turn down)! (`der Lärm` = noise).",
          "tipEn": "Volume controls: `lauter` (turn up) vs. `leiser` (turn down)! Notice preposition `laut` = “according to”!"
      }),
      dailyItem({
          "num": 11,
          "id": "vd9-11",
          "term": "leer",
          "posDe": "Adjektiv",
          "sentenceDe": "Mein Akku ist fast leer – hast du zufällig ein Ladekabel für mein Handy dabei?",
          "sentenceEn": "My battery is almost empty/dead — do you happen to have a charging cable for my phone with you?",
          "options": [
            [
              "a",
              "full / crowded",
              "Full is „voll“ (exact opposite!).",
              "Randvoll heißt „voll“."
            ],
            [
              "b",
              "heavy / loaded",
              "Heavy is „schwer“.",
              "Schwer heißt „schwer“."
            ],
            [
              "c",
              "empty / vacant",
              "Correct: „leer“ means containing nothing or drained (`Akku leer`, `eine leere Flasche`, `leerer Raum`).",
              "Richtig: „leer“ = ohne Inhalt / komplett verbraucht (Gegenteil: voll!)."
            ],
            [
              "d",
              "bright / clean",
              "Clean is „sauber“.",
              "Sauber heißt „sauber“."
            ]
          ],
          "correct": "c",
          "shortDe": "„leer“ = empty (`Akku leer` · Gegenteil: voll).",
          "shortEn": "“leer” = empty.",
          "tipDe": "Wortfamilie: `leer` (empty) -> `ausleeren` (empty out) -> gegenteil `voll` (full -> `ausfüllen` = fill out a form)!",
          "tipEn": "Clean pair: `leer` (empty — e.g. battery/glass/seat) vs. `voll` (full)!"
      }),
      dailyItem({
          "num": 12,
          "id": "vd9-12",
          "term": "voll",
          "posDe": "Adjektiv",
          "sentenceDe": "Morgens um acht Uhr sind die Straßenbahnen in Richtung Stadtmitte leider immer total voll.",
          "sentenceEn": "At 8 a.m. in the morning, the trams heading toward the city center are unfortunately always totally full/crowded.",
          "options": [
            [
              "a",
              "empty / vacant",
              "Empty is „leer“.",
              "Unbesetzt heißt „leer“."
            ],
            [
              "b",
              "expensive / pricey",
              "Expensive is „teuer“.",
              "Teuer heißt „teuer“."
            ],
            [
              "c",
              "safe / calm",
              "Calm is „ruhig“.",
              "Ruhig heißt „ruhig“."
            ],
            [
              "d",
              "full / crowded",
              "Correct: „voll“ means filled up or crowded with people (`Vollzeit` = full-time!).",
              "Richtig: „voll“ = komplett gefüllt oder sehr besucht (Gegenteil: leer!)."
            ]
          ],
          "correct": "d",
          "shortDe": "„voll“ = full / crowded (`Vollzeit` = full-time).",
          "shortEn": "“voll” = full / crowded.",
          "tipDe": "Steht in wichtigen B1-Wörtern: „Vollzeit“ (full-time job vs. `Teilzeit`), „vollkommen / völlig“ (completely)!",
          "tipEn": "Look for `voll` in `Vollzeit` (full-time vs. `Teilzeit` = part-time) & `völlig` (totally)!"
      }),
      dailyItem({
          "num": 13,
          "id": "vd9-13",
          "term": "kaputt",
          "posDe": "Adjektiv",
          "sentenceDe": "Leider ist unsere Waschmaschine schon wieder kaputt und läuft unten voller Wasser aus.",
          "sentenceEn": "Unfortunately our washing machine is broken again and is leaking water at the bottom.",
          "options": [
            [
              "a",
              "broken / ruined",
              "Correct: „kaputt“ (= defekt) means broken, damaged, or worn out (`kaputtgehen`).",
              "Richtig: „kaputt“ = nicht mehr funktionsfähig / zerbrochen / zerstört (`defekt`)."
            ],
            [
              "b",
              "brand new / intact",
              "Intact/working is „ganz“ or „heile“.",
              "Funktionierend heißt „ganz“."
            ],
            [
              "c",
              "clean / tidy",
              "Clean is „sauber“.",
              "Sauber heißt „sauber“."
            ],
            [
              "d",
              "locked / closed",
              "Locked is „abgeschlossen“.",
              "Verschlossen heißt „abgeschlossen“."
            ]
          ],
          "correct": "a",
          "shortDe": "„kaputt“ = broken / defective (= defekt).",
          "shortEn": "“kaputt” = broken / out of order.",
          "tipDe": "Synonym-Trio in Reklamationen & Durchsagen: „kaputt“ ≈ „defekt“ ≈ „beschädigt“ (= broken/damaged)!",
          "tipEn": "Everyday & complaint words for broken: „kaputt“ = „defekt“ = „außer Betrieb“ (out of service)!"
      }),
      dailyItem({
          "num": 14,
          "id": "vd9-14",
          "term": "ganz",
          "posDe": "Adjektiv / Adverb",
          "sentenceDe": "Ich habe am Wochenende das ganze Buch an nur zwei Tagen durchgelesen.",
          "sentenceEn": "On the weekend I read through the whole/entire book in just two days.",
          "options": [
            [
              "a",
              "half / partial",
              "Half is „halb“ (opposite!).",
              "Zur Hälfte heißt „halb“."
            ],
            [
              "b",
              "whole / quite",
              "Correct: Before a noun „der ganze Tag / das ganze Haus“ = the whole/entire ...; before adjectives „ganz gut“ = quite/very.",
              "Richtig: Vor Nomen bedeutet „ganz“ = komplett/gesamt (`die ganze Zeit`); vor Adjektiven = recht/sehr (`ganz toll`)."
            ],
            [
              "c",
              "broken / damaged",
              "Broken is „kaputt“.",
              "Defekt heißt „kaputt“."
            ],
            [
              "d",
              "empty / blank",
              "Empty is „leer“.",
              "Leer heißt „leer“."
            ]
          ],
          "correct": "b",
          "shortDe": "„ganz“ = whole / entire (`die ganze Woche`) or quite (`ganz gut`).",
          "shortEn": "“ganz” = whole / entire (or quite / completely).",
          "tipDe": "Unbedingt merken: „ganz“ vor Nomen (`das ganze Land` = the WHOLE country), `im Ganzen` (on the whole), `ganz bestimmt` (definitely)!",
          "tipEn": "Noun modifier: `der ganze Tag` = the WHOLE day! (Opposite: `halb` = half)."
      }),
      dailyItem({
          "num": 15,
          "id": "vd9-15",
          "term": "halb",
          "posDe": "Adjektiv / Adverb",
          "sentenceDe": "Unser Zug fährt genau um halb neun ab – wir sollten also gegen acht Uhr losgehen.",
          "sentenceEn": "Our train departs right at half past eight (8:30) — so we should leave around eight o’clock.",
          "options": [
            [
              "a",
              "whole",
              "Whole is „ganz“.",
              "Komplett heißt „ganz“."
            ],
            [
              "b",
              "double",
              "Double is „doppelt“.",
              "Zweifach heißt „doppelt“."
            ],
            [
              "c",
              "half",
              "Correct: „halb“ means half — WATCH OUT FOR TIME: „halb neun“ = HALF BEFORE 9 = 8:30!",
              "Richtig: „halb“ = 50 % / zur Hälfte (`eine halbe Stunde`). Bei der Uhrzeit: `halb neun` = 8:30 Uhr!"
            ],
            [
              "d",
              "quarter",
              "Quarter is „Viertel“.",
              "Ein Viertel heißt „Viertel“."
            ]
          ],
          "correct": "c",
          "shortDe": "„halb“ = half (Achtung Uhrzeit: `halb acht` = 7:30!).",
          "shortEn": "“halb” = half (Clock alert: `halb neun` = 8:30!).",
          "tipDe": "KLASSISCHE DEUTSCHE UHRZEIT-FALLE: „halb X“ zählt zur NÄCHSTEN Stunde! `halb zehn` = 9:30 Uhr (NOT 10:30)!",
          "tipEn": "BIG Listening trap: German `halb zehn` = half an hour BEFORE 10 = 9:30 (never 10:30)!"
      }),
      dailyItem({
          "num": 16,
          "id": "vd9-16",
          "term": "teuer",
          "posDe": "Adjektiv",
          "sentenceDe": "Das Essen im Restaurant direkt am Marktplatz schmeckt gut, ist aber ziemlich teuer.",
          "sentenceEn": "The food at the restaurant right on the market square tastes good, but is quite expensive.",
          "options": [
            [
              "a",
              "cheap / affordable",
              "Cheap/affordable is „billig / günstig“ (opposite!).",
              "Günstig heißt „billig“ / „günstig“."
            ],
            [
              "b",
              "new / modern",
              "New is „neu“.",
              "Modern heißt „neu“."
            ],
            [
              "c",
              "tiring / hard",
              "Tiring is „anstrengend“.",
              "Mühsam heißt „anstrengend“."
            ],
            [
              "d",
              "expensive / pricey",
              "Correct: „teuer“ means costing a lot of money (`ein teures Hotel` — drops the `-e-`!).",
              "Richtig: „teuer“ = hoher Preis (Gegenteil: billig / preiswert / günstig!)."
            ]
          ],
          "correct": "d",
          "shortDe": "„teuer“ = expensive (`ein teurer Preis` · Gegenteil: billig/günstig).",
          "shortEn": "“teuer” = expensive (vs. billig / günstig = cheap/affordable).",
          "tipDe": "Rechtschreibung mit Endung: `teuer` + `e` -> `teure` (dropped `-e-`, e.g., `eine teure Wohnung`)!",
          "tipEn": "Notice the spelling drop: `teuer` -> `teure Schuhe` (not `teuere`)! Opposite: `billig` / `günstig`."
      }),
      dailyItem({
          "num": 17,
          "id": "vd9-17",
          "term": "billig",
          "posDe": "Adjektiv",
          "sentenceDe": "Dieser gebrauchte Schreibtisch sieht noch gut aus und war mit 40 Euro richtig billig.",
          "sentenceEn": "This used desk still looks good and at 40 euros was really cheap.",
          "options": [
            [
              "a",
              "cheap / low-priced",
              "Correct: „billig“ means inexpensive / cheap (note: „günstig / preiswert“ sounds more positive than „billig“ = sometimes cheap quality).",
              "Richtig: „billig“ = sehr niedriger Preis (positiver klingt „günstig / preiswert“!)."
            ],
            [
              "b",
              "willing / ready",
              "Willing is „bereit“.",
              "Bereit heißt „bereit“."
            ],
            [
              "c",
              "expensive / luxury",
              "Expensive is „teuer“.",
              "Kostspielig heißt „teuer“."
            ],
            [
              "d",
              "broken / old",
              "Old is „alt“.",
              "Gebraucht/alt heißt „alt“."
            ]
          ],
          "correct": "a",
          "shortDe": "„billig“ = cheap (positiver in Anzeigen: günstig / preiswert!).",
          "shortEn": "“billig” = cheap (ads prefer `günstig` = affordable).",
          "tipDe": "Unterscheide für telc Lesen Teil 1/3: „billig“ (= low price, maybe low quality) vs. „günstig / preiswert“ (= great value/affordable)!",
          "tipEn": "Nuance in B1 ads: `billig` = cheap; `preiswert / günstig` = good value / affordable!"
      }),
      dailyItem({
          "num": 18,
          "id": "vd9-18",
          "term": "pünktlich",
          "posDe": "Adjektiv / Adverb",
          "sentenceDe": "Bei einem Vorstellungsgespräch ist es sehr wichtig, auf die Minute pünktlich zu erscheinen.",
          "sentenceEn": "At a job interview, it is very important to show up punctually to the minute.",
          "options": [
            [
              "a",
              "too late / delayed",
              "Delayed is „verspätet“ (opposite!).",
              "Zu spät heißt „verspätet“."
            ],
            [
              "b",
              "punctual / on time",
              "Correct: „pünktlich“ means arriving at the exact agreed time (`die Pünktlichkeit`).",
              "Richtig: „pünktlich“ = genau zur abgemachten Uhrzeit (`auf den Punkt`)!"
            ],
            [
              "c",
              "careful / thorough",
              "Thorough is „gründlich“ (`gründlich` vs. `pünktlich`!).",
              "Sorgfältig heißt „gründlich“."
            ],
            [
              "d",
              "friendly / polite",
              "Polite is „höflich“.",
              "Nett heißt „höflich“."
            ]
          ],
          "correct": "b",
          "shortDe": "„pünktlich“ = punctual / on time (Gegenteil: unpünktlich / verspätet).",
          "shortEn": "“pünktlich” = punctual / on time.",
          "tipDe": "Erkenne „Punkt“ (= dot/on the dot!) inside „pünktlich“ (= on the dot = on time)!",
          "tipEn": "Look for „Punkt“ (dot): being `pünktlich` = being on the dot / on time!"
      }),
      dailyItem({
          "num": 19,
          "id": "vd9-19",
          "term": "egal",
          "posDe": "Adjektiv / Adverb",
          "sentenceDe": "Gehen wir ins italienische oder ins indische Restaurant? – Mir ist das völlig egal, beides schmeckt super!",
          "sentenceEn": "Are we going to the Italian or the Indian restaurant? — I don’t mind / It’s all the same to me, both taste great!",
          "options": [
            [
              "a",
              "identical / exact same",
              "Equal in value/size is „gleich“; „Mir ist das egal“ = “I don’t care / Either way is fine with me”!",
              "Falscher Freund! „Mir ist das egal“ heißt nicht „gleich“, sondern „macht mir keinen Unterschied / ist mir recht“!"
            ],
            [
              "b",
              "important / essential",
              "Important is „wichtig“ (opposite!).",
              "Wichtig heißt „wichtig“."
            ],
            [
              "c",
              "no matter / either way",
              "Correct: „Das ist mir egal“ means it makes no difference to me / I don’t mind either way.",
              "Richtig: „(Mir) egal“ = macht keinen Unterschied / beides ist mir recht!"
            ],
            [
              "d",
              "impossible / very hard",
              "Impossible is „unmöglich“.",
              "Unmöglich heißt „unmöglich“."
            ]
          ],
          "correct": "c",
          "shortDe": "„(mir) egal“ = doesn’t matter / I don’t mind (nicht „equal“!).",
          "shortEn": "“egal” = doesn’t matter / either way is fine.",
          "tipDe": "Super häufig im telc Sprechen Teil 3 & Hören: „Welcher Tag ist dir lieber?“ – „Das ist mir egal, ich habe immer Zeit!“",
          "tipEn": "Must-know dialogue phrase: „Das ist mir egal“ = I don’t mind / Doesn’t matter to me!"
      }),
      dailyItem({
          "num": 20,
          "id": "vd9-20",
          "term": "möglich",
          "posDe": "Adjektiv",
          "sentenceDe": "Bitte rufen Sie mich heute noch an, wenn es irgendwie möglich ist!",
          "sentenceEn": "Please still call me today if it is somehow possible!",
          "options": [
            [
              "a",
              "mandatory",
              "Required is „notwendig“ / „verpflichtend“.",
              "Pflicht heißt „notwendig“."
            ],
            [
              "b",
              "modern",
              "Current is „aktuell“.",
              "Modern heißt „aktuell“."
            ],
            [
              "c",
              "tired",
              "Tired is „müde“.",
              "Schläfrig heißt „müde“."
            ],
            [
              "d",
              "possible",
              "Correct: „möglich“ = can be done (`unmöglich` = impossible, `so bald wie möglich` = as soon as possible).",
              "Richtig: „möglich“ = machbar (`die Möglichkeit` = possibility/option!)."
            ]
          ],
          "correct": "d",
          "shortDe": "„möglich“ = possible (`unmöglich` = impossible · `so ... wie möglich`).",
          "shortEn": "“möglich” = possible (`so schnell wie möglich` = ASAP).",
          "tipDe": "Unverzichtbare E-Mail-Floskel: „Bitte antworten Sie mir so schnell wie möglich!“ (= as soon as possible)!",
          "tipEn": "Two mega-useful B1 chunks: `so schnell wie möglich` (ASAP) & `Möglichkeit` (possibility/opportunity)!"
      }),
    ],
  },
  {
    id: "vocab-daily-10",
    orderNumber: 30,
    cefrLevel: "B1",
    testType: "daily_everyday",
    titleDe: "Alltagswörter 10 · Wichtige Alltags-Nomen für jeden Tag",
    titleEn: "Daily Words 10 · Essential Everyday Nouns",
    themeDe: "Alltag, Pause, Termin, Ausflug, Richtung, Stockwerk, Nachbar, Nachricht, Angebot, Fehler",
    themeEn: "Alltag, Pause, Termin, Ausflug, Richtung, Stockwerk, Nachbar, Nachricht, Fehler, Ende",
    descriptionDe: "20 ganz normale Alltags-Nomen mit Artikel und Plural, die in absolut jedem telc-B1-Lesetext, Hörtext und Brief auftauchen.",
    descriptionEn: "20 fundamental everyday German nouns (with article & plural) that appear across every B1 reading, listening, and writing test.",
    recommendedMinutes: 12,
    passThreshold: 12,
    questions: [
      dailyItem({
          "num": 1,
          "id": "vd10-01",
          "term": "der Alltag",
          "posDe": "Nomen",
          "sentenceDe": "Im stressigen Arbeitsalltag bleibt leider oft zu wenig Zeit für Sport und Familie.",
          "sentenceEn": "In stressful everyday work life, unfortunately too little time often remains for sports and family.",
          "options": [
            [
              "a",
              "everyday life / routine",
              "Correct: „der Alltag“ (all + Tag!) means ordinary daily life / routine (`alltäglich` = everyday).",
              "Richtig: „der Alltag“ = das normale tägliche Leben zwischen Arbeit, Haushalt und Einkauf!"
            ],
            [
              "b",
              "holiday / festive season",
              "Holiday is „der Feiertag“.",
              "Freier Festtag heißt „Feiertag“."
            ],
            [
              "c",
              "weekend / free time",
              "Weekend is „das Wochenende“.",
              "Wochenende heißt „Wochenende“."
            ],
            [
              "d",
              "birthday / anniversary",
              "Birthday is „der Geburtstag“.",
              "Geburtstag heißt „Geburtstag“."
            ]
          ],
          "correct": "a",
          "shortDe": "„der Alltag“ = everyday life / daily routine.",
          "shortEn": "“der Alltag” = everyday life / routine.",
          "tipDe": "Wörtlich „all“ + „Tag“ = every single day -> everyday life (`Berufsalltag` = daily work life)!",
          "tipEn": "Easy literal breakdown: `all` + `Tag` (every day) = everyday life (`im Alltag`)!"
      }),
      dailyItem({
          "num": 2,
          "id": "vd10-02",
          "term": "die Pause (-n)",
          "posDe": "Nomen",
          "sentenceDe": "Nach zwei Stunden Unterricht machen wir um 11 Uhr zwanzig Minuten Pause.",
          "sentenceEn": "After two hours of class, we take a twenty-minute break at 11 a.m.",
          "options": [
            [
              "a",
              "exam / quiz",
              "Exam is „die Prüfung“.",
              "Test heißt „Prüfung“."
            ],
            [
              "b",
              "break / rest",
              "Correct: „die Pause“ means a break at work/school (`Mittagspause`) or intermission at a theater.",
              "Richtig: „eine Pause machen“ = kurz aufhören, um sich auszuruhen (`Mittagspause`)."
            ],
            [
              "c",
              "flat / room",
              "Flat is „die Wohnung“.",
              "Wohnung heißt „Wohnung“."
            ],
            [
              "d",
              "question / query",
              "Question is „die Frage“.",
              "Frage heißt „Frage“."
            ]
          ],
          "correct": "b",
          "shortDe": "„die Pause“ = break / intermission (`eine Pause machen`).",
          "shortEn": "“die Pause” = break / pause.",
          "tipDe": "Verb dazu: immer „eine Pause MACHEN“ (= to take a break, NICHT `nehmen`)!",
          "tipEn": "Fixed German verb pairing: „eine Pause MACHEN“ = to TAKE a break (don’t use `nehmen`)!"
      }),
      dailyItem({
          "num": 3,
          "id": "vd10-03",
          "term": "der Termin (-e)",
          "posDe": "Nomen",
          "sentenceDe": "Ich habe nächste Woche Dienstag um 10 Uhr einen wichtigen Termin beim Zahnarzt.",
          "sentenceEn": "Next Tuesday at 10 a.m. I have an important appointment at the dentist.",
          "options": [
            [
              "a",
              "station / terminal",
              "Terminal is „das Terminal“.",
              "Flughafenteil heißt „Terminal“."
            ],
            [
              "b",
              "deadline / penalty",
              "Fine is „die Strafe“.",
              "Strafe heißt „Strafe“."
            ],
            [
              "c",
              "appointment / date",
              "Correct: „der Termin“ means an appointment (doctor/office) OR a fixed date (`Prüfungstermin`).",
              "Richtig: „der Termin“ = fest verabredete Zeit beim Arzt, Amt oder Friseur (`einen Termin vereinbaren`)."
            ],
            [
              "d",
              "ending / finish",
              "End is „das Ende“.",
              "Schluss heißt „Ende“."
            ]
          ],
          "correct": "c",
          "shortDe": "„der Termin“ = appointment / scheduled date.",
          "shortEn": "“der Termin” = appointment / date.",
          "tipDe": "Top-Verben für telc Schreiben/Sprechen: „einen Termin vereinbaren“ (make an appt), „verschieben“ (reschedule), „absagen“ (cancel)!",
          "tipEn": "Essential B1 collocations: `einen Termin vereinbaren` (make), `verschieben` (move), `absagen` (cancel)!"
      }),
      dailyItem({
          "num": 4,
          "id": "vd10-04",
          "term": "der Ausflug (Ausflüge)",
          "posDe": "Nomen",
          "sentenceDe": "Bei schönem Wetter möchten wir am Sonntag einen Tagesausflug ans Meer machen.",
          "sentenceEn": "If the weather is nice, we’d like to take a day trip / excursion to the sea on Sunday.",
          "options": [
            [
              "a",
              "exit / door out",
              "Exit door is „der Ausgang“ (`Ausgang` vs. `Ausflug`!).",
              "Verwechslungsgefahr: „Ausgang“ = exit, „Ausflug“ = day trip/excursion!"
            ],
            [
              "b",
              "flight / air trip",
              "Flight is „der Flug“; „der Ausflug“ can be by car, bike, or train too (= excursion/day trip)!",
              "„Ausflug“ ist eine kleine Freizeitfahrt (auch per Rad/Bahn, nicht unbedingt Flugzeug)!"
            ],
            [
              "c",
              "emergency / crisis",
              "Emergency is „der Notfall“.",
              "Notfall heißt „Notfall“."
            ],
            [
              "d",
              "day trip / outing",
              "Correct: „der Ausflug“ (`einen Ausflug machen`) means a short pleasure trip or excursion.",
              "Richtig: „der Ausflug“ = kurze Freizeittour oder Klassenfahrt (`Ausflüge`)."
            ]
          ],
          "correct": "d",
          "shortDe": "„der Ausflug“ = excursion / day trip (`einen Ausflug machen`).",
          "shortEn": "“der Ausflug” = excursion / day trip.",
          "tipDe": "Verb dazu: „einen Ausflug MACHEN“ (oder „unternehmen“)! Sehr oft Thema in telc Sprechen Teil 3!",
          "tipEn": "Frequent topic in telc Speaking Part 3: „einen Ausflug machen“ (plan a class/team excursion)!"
      }),
      dailyItem({
          "num": 5,
          "id": "vd10-05",
          "term": "die Richtung (-en)",
          "posDe": "Nomen",
          "sentenceDe": "Fährt diese U-Bahn auch wirklich in Richtung Hauptbahnhof oder in die andere Richtung?",
          "sentenceEn": "Does this subway really go in the direction of the main station or in the other direction?",
          "options": [
            [
              "a",
              "direction / way",
              "Correct: „die Richtung“ (`in Richtung Bahnhof`) means direction of travel or course.",
              "Richtig: „die Richtung“ = Kurs / Seite, wohin man fährt oder geht (`in Richtung...`)."
            ],
            [
              "b",
              "court / trial",
              "Court/dish is „das Gericht“ (`Gericht` vs. `Richtung`!).",
              "Gericht = court/meal; Richtung = direction!"
            ],
            [
              "c",
              "invoice / bill",
              "Invoice is „die Rechnung“ (`Rechnung` vs. `Richtung`!).",
              "Rechnung = bill; Richtung = direction!"
            ],
            [
              "d",
              "truth / justice",
              "Correct/right is „richtig“.",
              "Korrekt heißt „richtig“."
            ]
          ],
          "correct": "a",
          "shortDe": "„die Richtung“ = direction (`in Richtung ...`).",
          "shortEn": "“die Richtung” = direction.",
          "tipDe": "Steht auf jeder Anzeigetafel in Bahnhof & U-Bahn: „Zug in Richtung Hamburg“ (= Train bound for / toward Hamburg)!",
          "tipEn": "On every transit board: „in Richtung + City“ = heading toward [City]!"
      }),
      dailyItem({
          "num": 6,
          "id": "vd10-06",
          "term": "das Gebäude (-)",
          "posDe": "Nomen",
          "sentenceDe": "Unser Sprachinstitut befindet sich in dem großen modernen Gebäude direkt hinter dem Bahnhof.",
          "sentenceEn": "Our language institute is located in the large modern building right behind the station.",
          "options": [
            [
              "a",
              "basement / cellar",
              "Basement is „der Keller“.",
              "Unten im Haus heißt „Keller“."
            ],
            [
              "b",
              "building / structure",
              "Correct: „das Gebäude“ (same singular & plural!) comes from `bauen` (= build) -> building.",
              "Richtig: „das Gebäude“ (Plural: die Gebäude!) = ein großes Bauwerk wie Schule, Bürohaus oder Museum."
            ],
            [
              "c",
              "garden / yard",
              "Garden is „der Garten“.",
              "Garten heißt „Garten“."
            ],
            [
              "d",
              "neighborhood / street",
              "Street is „die Straße“.",
              "Straße heißt „Straße“."
            ]
          ],
          "correct": "b",
          "shortDe": "„das Gebäude“ = building (Plural: die Gebäude).",
          "shortEn": "“das Gebäude” = building.",
          "tipDe": "Erkenne „bauen“ (= to build) inside „das Ge-bäu-de“ -> a built thing = building!",
          "tipEn": "Look for `bauen` (to build) inside `das Gebäude` -> building! Same form in plural (`die Gebäude`)."
      }),
      dailyItem({
          "num": 7,
          "id": "vd10-07",
          "term": "das Stockwerk (-e)",
          "posDe": "Nomen",
          "sentenceDe": "Leider gibt es keinen Aufzug, und die Wohnung liegt ganz oben im vierten Stockwerk.",
          "sentenceEn": "Unfortunately there is no elevator, and the apartment is all the way up on the fourth floor.",
          "options": [
            [
              "a",
              "staircase / steps",
              "Stairs is „die Treppe“.",
              "Treppe heißt „Treppe“."
            ],
            [
              "b",
              "factory / plant",
              "Factory is „die Fabrik / das Werk“.",
              "Fabrik heißt „Werk“."
            ],
            [
              "c",
              "floor / story",
              "Correct: „das Stockwerk“ (= der Stock / die Etage) means floor/story (`im 2. Stock`).",
              "Richtig: „das Stockwerk“ = die Ebene / Etage in einem mehrstöckigen Haus!"
            ],
            [
              "d",
              "stick / cane",
              "„der Stock“ can mean stick, whereas „das Stockwerk“ ALWAYS means floor/level of a building!",
              "Im Haus heißt „Stock / Stockwerk“ immer Etage / floor!"
            ]
          ],
          "correct": "c",
          "shortDe": "„das Stockwerk“ = floor / story (= der Stock, die Etage).",
          "shortEn": "“das Stockwerk” = floor / story (in a building).",
          "tipDe": "Wichtige Kultur-Falle in Europa: „Erdgeschoss“ = ground floor; „1. Stock / 1. Stockwerk“ = one flight UP (American 2nd floor)!",
          "tipEn": "German floor synonyms: `das Stockwerk` = `die Etage` = `der Stock`. Remember `Erdgeschoss` = ground floor!"
      }),
      dailyItem({
          "num": 8,
          "id": "vd10-08",
          "term": "der Nachbar (-n)",
          "posDe": "Nomen",
          "sentenceDe": "Unsere netten Nachbarn von nebenan haben während unseres Urlaubs die Blumen gegossen.",
          "sentenceEn": "Our nice neighbors from next door watered the plants during our vacation.",
          "options": [
            [
              "a",
              "relative",
              "Relative is „der Verwandte“.",
              "Verwandte heißen „Verwandte“."
            ],
            [
              "b",
              "drawback",
              "Watch out: „Nachteil“ = disadvantage; „Nachbar“ = neighbor!",
              "Nicht mit „Nachteil“ (= disadvantage) verwechseln: „Nachbar“ = neighbor!"
            ],
            [
              "c",
              "colleague",
              "Coworker is „der Kollege“.",
              "Arbeitskollege heißt „Kollege“."
            ],
            [
              "d",
              "neighbor",
              "Correct: „der Nachbar“ (Plural: `die Nachbarn`, feminine `die Nachbarin`) = neighbor.",
              "Richtig: „der Nachbar“ = die Person, die nebenan wohnt (`die Nachbarschaft` = neighborhood)."
            ]
          ],
          "correct": "d",
          "shortDe": "„der Nachbar (-n)“ = neighbor (`die Nachbarin`).",
          "shortEn": "“der Nachbar” = neighbor.",
          "tipDe": "Wichtige n-Deklination & Plural: Singular „der Nachbar“, Akkusativ/Dativ Singular auch „den/dem Nachbarn“, Plural „die Nachbarn“!",
          "tipEn": "Weak noun rule: `der Nachbar`, `den/dem Nachbarn`, plural `die Nachbarn` (very common in housing disputes!)."
      }),
      dailyItem({
          "num": 9,
          "id": "vd10-09",
          "term": "der Kunde (-n)",
          "posDe": "Nomen",
          "sentenceDe": "Unser Geschäft hat heute viele zufriedene Kunden freundlich beraten.",
          "sentenceEn": "Our shop politely advised many satisfied customers today.",
          "options": [
            [
              "a",
              "customer / client",
              "Correct: „der Kunde / die Kundin“ (`Plural: die Kunden`) = customer (`Kundenservice` = customer service).",
              "Richtig: „der Kunde / die Kundin“ = Käufer oder Nutzer eines Services!"
            ],
            [
              "b",
              "news / message",
              "News/information is „die Kunde“ (archaic) or „die Nachricht“; „DER Kunde“ = customer!",
              "„die Nachricht“ = message, „der Kunde“ = customer!"
            ],
            [
              "c",
              "hour / lesson",
              "Hour/lesson is „die Stunde“ (`Stunde` vs. `Kunde`!).",
              "Nicht mit „Stunde“ (= hour) verwechseln!"
            ],
            [
              "d",
              "round / circle",
              "Round is „die Runde“.",
              "Runde heißt „Runde“."
            ]
          ],
          "correct": "a",
          "shortDe": "„der Kunde (-n)“ = customer (`die Kundin`, `Kundenservice`).",
          "shortEn": "“der Kunde” = customer / client.",
          "tipDe": "Erkenne das Wort in fast jeder telc-Anzeige & Reklamation: „Kundenservice“ (customer service), „Kundenkarte“ (loyalty card)!",
          "tipEn": "Watch `der Kunde` (customer) vs. `die Stunde` (hour)! Builds `Kundenservice`, `Kundennummer`."
      }),
      dailyItem({
          "num": 10,
          "id": "vd10-10",
          "term": "die Nachricht (-en)",
          "posDe": "Nomen",
          "sentenceDe": "Hast du meine kurze Sprachnachricht auf WhatsApp vorhin bekommen?",
          "sentenceEn": "Did you get my short voice message on WhatsApp earlier?",
          "options": [
            [
              "a",
              "night / midnight",
              "Don’t get tricked by „Nacht“! „Nach-richt“ (no `t` in `nach-`!) = message / news!",
              "Rechtschreibung beachten! „Nacht“ hat `t`, aber „NACH-richt“ (= message / Plural: `Nachrichten` = TV news)!"
            ],
            [
              "b",
              "message / news",
              "Correct: „die Nachricht“ = written/voice message; Plural `die Nachrichten` = TV/radio news.",
              "Richtig: „die Nachricht“ = Mitteilung (`Sprachnachricht`); im Plural „die Nachrichten“ (= News im TV/Radio)!"
            ],
            [
              "c",
              "sign / direction",
              "Direction is „die Richtung“.",
              "Richtung heißt „Richtung“."
            ],
            [
              "d",
              "lesson / lecture",
              "Lesson is „der Unterricht“ (`Unter-richt` vs. `Nach-richt`!).",
              "Vorsicht: „Unterricht“ = class/lesson, „Nachricht“ = message!"
            ]
          ],
          "correct": "b",
          "shortDe": "„die Nachricht“ = message (`die Nachrichten` = the news).",
          "shortEn": "“die Nachricht” = message (plural: the news).",
          "tipDe": "Tolles Paar: „der Unterricht“ (class/lesson) vs. „die Nachricht“ (message / news)!",
          "tipEn": "Singular = a text/voice message (`eine Nachricht schreiben`); Plural = the news (`Nachrichten hören`)!"
      }),
      dailyItem({
          "num": 11,
          "id": "vd10-11",
          "term": "das Paket (-e)",
          "posDe": "Nomen",
          "sentenceDe": "Weil niemand zu Hause war, hat der Paketbote das Paket beim Nachbarn abgegeben.",
          "sentenceEn": "Because nobody was home, the parcel courier dropped off the package at the neighbor’s.",
          "options": [
            [
              "a",
              "envelope / letter",
              "Envelope is „der Briefumschlag“.",
              "Briefhülle heißt „Umschlag“."
            ],
            [
              "b",
              "parking ticket / fine",
              "Parking ticket is „der Strafzettel“.",
              "Strafe beim Parken heißt „Strafzettel“."
            ],
            [
              "c",
              "package / parcel",
              "Correct: „das Paket“ (note only ONE `k` in German: `Paket`!) = package/parcel.",
              "Richtig: „das Paket“ = geschicktes Poststück in einem Karton (`Päckchen` = small parcel)."
            ],
            [
              "d",
              "receipt / label",
              "Receipt is „die Quittung“.",
              "Beleg heißt „Quittung“."
            ]
          ],
          "correct": "c",
          "shortDe": "„das Paket (-e)“ = parcel / package (nur 1 `k`!).",
          "shortEn": "“das Paket” = parcel / package.",
          "tipDe": "Rechtschreibung in B1-Briefen: `das Paket` hat KEIN `ck` (anders als „packen“)! Ein kleines Paket heißt `das Päckchen`!",
          "tipEn": "Spelling tip for Writing: `Paket` has NO `c` (only `k`)! Smaller version: `das Päckchen`."
      }),
      dailyItem({
          "num": 12,
          "id": "vd10-12",
          "term": "die Rechnung (-en)",
          "posDe": "Nomen",
          "sentenceDe": "Entschuldigung, könnten Sie uns bitte die Rechnung bringen? Wir möchten zahlen.",
          "sentenceEn": "Excuse me, could you please bring us the bill/check? We’d like to pay.",
          "options": [
            [
              "a",
              "direction / route",
              "Direction is „die Richtung“.",
              "Richtung heißt „Richtung“."
            ],
            [
              "b",
              "discount / coupon",
              "Discount is „der Rabatt“.",
              "Preisnachlass heißt „Rabatt“."
            ],
            [
              "c",
              "counting / tally",
              "Math calculation is „Rechnen“, whereas at restaurants/online shops `die Rechnung` = bill/invoice!",
              "Im Alltag bedeutet „die Rechnung“ immer: der Preisbeleg im Lokal oder von Firmen (`invoice/bill`)!"
            ],
            [
              "d",
              "bill / invoice",
              "Correct: „die Rechnung“ = restaurant bill OR official company invoice.",
              "Richtig: „die Rechnung“ = Zahlungsaufforderung im Restaurant, beim Handwerker oder im Online-Shop!"
            ]
          ],
          "correct": "d",
          "shortDe": "„die Rechnung“ = bill / check / invoice (`Zahlen, bitte!`).",
          "shortEn": "“die Rechnung” = bill / check / invoice.",
          "tipDe": "Unterscheide im Einkauf: `die Rechnung` (bill/invoice to pay) vs. `die Quittung / der Kassenbon` (receipt after paying)!",
          "tipEn": "Must-know restaurant/complaint word: `die Rechnung` (bill/invoice) — from `rechnen` (calculate)!"
      }),
      dailyItem({
          "num": 13,
          "id": "vd10-13",
          "term": "das Angebot (-e)",
          "posDe": "Nomen",
          "sentenceDe": "Diese Woche sind Äpfel und frisches Brot im Supermarkt günstig im Angebot.",
          "sentenceEn": "This week apples and fresh bread are cheaply on special offer at the supermarket.",
          "options": [
            [
              "a",
              "offer / special deal",
              "Correct: „das Angebot“ (`im Angebot` = on sale/special offer; `Kursangebot` = courses offered).",
              "Richtig: „das Angebot“ = verbilligter Aktionspreis (`Sonderangebot`) oder vorgeschlagene Offerte (`anbieten`)!"
            ],
            [
              "b",
              "prohibition / ban",
              "Ban is „das Verbot“ (`Verbot` vs. `Angebot`!).",
              "Vorsicht: „Verbot“ = ban, „Angebot“ = offer/deal!"
            ],
            [
              "c",
              "answer / response",
              "Answer is „die Antwort“.",
              "Antwort heißt „Antwort“."
            ],
            [
              "d",
              "task / assignment",
              "Task is „die Aufgabe“.",
              "Aufgabe heißt „Aufgabe“."
            ]
          ],
          "correct": "a",
          "shortDe": "„das Angebot“ = offer / deal (`im Angebot` = on sale).",
          "shortEn": "“das Angebot” = offer / special deal.",
          "tipDe": "Kommt vom Verb `anbieten (bot an -> angeboten)`! In Supermärkten: `im Sonderangebot` (= on special sale)!",
          "tipEn": "From `anbieten` (to offer): `das Angebot` = offer, `im Angebot` = on sale/discount!"
      }),
      dailyItem({
          "num": 14,
          "id": "vd10-14",
          "term": "die Größe (-n)",
          "posDe": "Nomen",
          "sentenceDe": "Die Jacke gefällt mir sehr, aber haben Sie sie vielleicht auch noch in Größe M?",
          "sentenceEn": "I really like the jacket, but do you perhaps also have it in size M?",
          "options": [
            [
              "a",
              "greeting / wish",
              "Greeting is „der Gruß“.",
              "Gruß heißt „Gruß“."
            ],
            [
              "b",
              "size / height",
              "Correct: „die Größe“ (from `groß`!) = clothing size (`Schuhgröße`), apartment area (`Wohnungsgröße`), or height.",
              "Richtig: „die Größe“ = Kleider-/Schuhgröße, Körpergröße oder Flächenmaß (`groß`)!"
            ],
            [
              "c",
              "price / cost",
              "Price is „der Preis“.",
              "Preis heißt „Preis“."
            ],
            [
              "d",
              "color / shade",
              "Color is „die Farbe“.",
              "Farbe heißt „Farbe“."
            ]
          ],
          "correct": "b",
          "shortDe": "„die Größe“ = size / height (von `groß`!).",
          "shortEn": "“die Größe” = size / height.",
          "tipDe": "Adjektiv -> Nomen mit Umlaut `o -> ö`: `groß -> die Größe`, `kalt -> die Kälte`, `warm -> die Wärme`, `lang -> die Länge`!",
          "tipEn": "Smart noun pattern (`add -e + umlaut`): `groß -> Größe` (size), `lang -> Länge` (length), `warm -> Wärme` (warmth)!"
      }),
      dailyItem({
          "num": 15,
          "id": "vd10-15",
          "term": "die Ecke (-n)",
          "posDe": "Nomen",
          "sentenceDe": "Die Bäckerei liegt ganz nah – gehen Sie einfach hier rechts um die Ecke!",
          "sentenceEn": "The bakery is very close — just go right around the corner here!",
          "options": [
            [
              "a",
              "oval",
              "Egg is „das Ei“.",
              "Ei heißt „Ei“."
            ],
            [
              "b",
              "bridge",
              "Bridge is „die Brücke“.",
              "Brücke heißt „Brücke“."
            ],
            [
              "c",
              "corner",
              "Correct: „die Ecke“ (`an der Ecke` / `gleich um die Ecke`) = street corner or corner of a room.",
              "Richtig: „die Ecke“ = Straßenecke oder Raumecke (`gleich um die Ecke` = right nearby)!"
            ],
            [
              "d",
              "oak tree",
              "Oak is „die Eiche“.",
              "Eiche heißt „Eiche“."
            ]
          ],
          "correct": "c",
          "shortDe": "„die Ecke“ = corner (`gleich um die Ecke` = right around the corner).",
          "shortEn": "“die Ecke” = corner.",
          "tipDe": "Wichtige Wegbeschreibungs-Formeln im Hören: „an der nächsten Ecke“ (at the next corner) & „um die Ecke“ (around the corner)!",
          "tipEn": "Very common in spoken directions: `um die Ecke` (around the corner), `an der Ecke` (on the corner)!"
      }),
      dailyItem({
          "num": 16,
          "id": "vd10-16",
          "term": "der Schmerz (-en)",
          "posDe": "Nomen",
          "sentenceDe": "Seit gestern habe ich starke Schmerzen im Rücken und kann kaum sitzen.",
          "sentenceEn": "Since yesterday I have had severe pain in my back and can barely sit.",
          "options": [
            [
              "a",
              "joke / fun",
              "WATCH OUT! „der Scherz“ (no `m`!) = joke; „der SchMerz“ (with `m`!) = pain/ache!",
              "RIESEN-FALLE! „SchERZ“ = joke; „SchMERZ“ (mit m!) = pain/ache!"
            ],
            [
              "b",
              "March / spring",
              "March is „der März“ (`März` vs. `Schmerz`!).",
              "Monat heißt „März“ — `Schmerz` = pain!"
            ],
            [
              "c",
              "sleep / rest",
              "Tiredness is „die Müdigkeit“.",
              "Müdigkeit heißt „Müdigkeit“."
            ],
            [
              "d",
              "pain / ache",
              "Correct: „der Schmerz“ (usually plural `Schmerzen` or compounds `Kopfschmerzen`, `Zahnschmerzen`) = pain/ache.",
              "Richtig: „der Schmerz / die Schmerzen“ = körperliches Weh (`Kopfschmerzen`, `Halsschmerzen`)."
            ]
          ],
          "correct": "d",
          "shortDe": "„der Schmerz (-en)“ = pain / ache (vs. Scherz = joke!).",
          "shortEn": "“der Schmerz / die Schmerzen” = pain / ache.",
          "tipDe": "Gesundheit in B1: Kombiniert sich mit jedem Körperteil (`Kopf-`, `Bauch-`, `Hals-`, `Rückenschmerzen`)! Nie mit `Scherz` (= joke) verwechseln!",
          "tipEn": "Attaches to any body part (`Kopfschmerzen`, `Rückenschmerzen`). Watch `Schmerz` (pain) vs. `Scherz` (joke)!"
      }),
      dailyItem({
          "num": 17,
          "id": "vd10-17",
          "term": "der Fehler (-)",
          "posDe": "Nomen",
          "sentenceDe": "Es tut mir leid, bei Ihrer Rechnung ist uns leider ein kleiner Fehler passiert.",
          "sentenceEn": "I am sorry, unfortunately we made a small mistake on your invoice.",
          "options": [
            [
              "a",
              "mistake / error",
              "Correct: „der Fehler“ (Plural: `die Fehler`, from `fehlen`!) = mistake/error/defect (`einen Fehler machen`).",
              "Richtig: „der Fehler“ = Irrtum, Schreibfehler oder technischer Mangel (`einen Fehler machen`)!"
            ],
            [
              "b",
              "feeling / mood",
              "Feeling is „das Gefühl“.",
              "Emotion heißt „Gefühl“."
            ],
            [
              "c",
              "feather / quill",
              "Feather is „die Feder“ (`Feder` vs. `Fehler`!).",
              "Vorsicht: „Feder“ = feather, „Fehler“ = mistake!"
            ],
            [
              "d",
              "helper / aide",
              "Helper is „der Helfer“ (`Helfer` vs. `Fehler`!).",
              "Dreher vermeiden: „Helfer“ = helper, „Fehler“ = error!"
            ]
          ],
          "correct": "a",
          "shortDe": "„der Fehler“ = mistake / error (`einen Fehler machen`).",
          "shortEn": "“der Fehler” = mistake / error.",
          "tipDe": "Wortfamilie: `der Fehler` (error), `fehlerfrei` (error-free / without mistakes), `einen Fehler korrigieren` (correct a mistake)!",
          "tipEn": "Same singular and plural (`der Fehler`, `die Fehler`). Phrase: `einen Fehler machen` = make a mistake."
      }),
      dailyItem({
          "num": 18,
          "id": "vd10-18",
          "term": "der Anfang (Anfänge)",
          "posDe": "Nomen",
          "sentenceDe": "Aller Anfang ist schwer, aber nach zwei Wochen versteht man schon viel mehr Deutsch.",
          "sentenceEn": "Every beginning is hard, but after two weeks you already understand much more German.",
          "options": [
            [
              "a",
              "request / inquiry",
              "Inquiry is „die Anfrage“ (`Anfrage` vs. `Anfang`!).",
              "Vorsicht: „Anfrage“ = inquiry, „Anfang“ = beginning!"
            ],
            [
              "b",
              "beginning / start",
              "Correct: „der Anfang“ (from `anfangen`!) = beginning/start (`am Anfang` = at the start).",
              "Richtig: „der Anfang“ = der Start oder Beginn (Gegenteil: das Ende!)."
            ],
            [
              "c",
              "middle / center",
              "Middle is „die Mitte“.",
              "Zentrum heißt „Mitte“."
            ],
            [
              "d",
              "arrival / entry",
              "Arrival is „die Ankunft“.",
              "Ankunft heißt „Ankunft“."
            ]
          ],
          "correct": "b",
          "shortDe": "„der Anfang“ = beginning / start (`am Anfang` · Gegenteil: Ende).",
          "shortEn": "“der Anfang” = beginning / start.",
          "tipDe": "Wichtige Zeitausdrücke: „am Anfang“ (at the beginning), „von Anfang an“ (from the start), „Anfang Januar“ (early January)!",
          "tipEn": "From `anfangen` (to begin): `am Anfang` (at the beginning), `Anfang Mai` (early May)!"
      }),
      dailyItem({
          "num": 19,
          "id": "vd10-19",
          "term": "das Ende",
          "posDe": "Nomen",
          "sentenceDe": "Am Ende des Films gab es eine große Überraschung, mit der niemand gerechnet hatte.",
          "sentenceEn": "At the end of the movie there was a big surprise that nobody had expected.",
          "options": [
            [
              "a",
              "duck / bird",
              "Watch out: „die Ente“ (with t) = duck; „das Ende“ = end!",
              "Lustige Falle: „Ente“ = duck, „Ende“ = end!"
            ],
            [
              "b",
              "start / opening",
              "Beginning is „der Anfang“.",
              "Start heißt „Anfang“."
            ],
            [
              "c",
              "end / finish",
              "Correct: „das Ende“ = end (`am Ende`, `Ende des Monats`, `zu Ende sein` = be over).",
              "Richtig: „das Ende“ = Schluss oder Abschluss (Gegenteil: der Anfang!)."
            ],
            [
              "d",
              "middle / half",
              "Middle is „die Mitte“.",
              "Mitte heißt „Mitte“."
            ]
          ],
          "correct": "c",
          "shortDe": "„das Ende“ = end (`am Ende`, `zu Ende sein`, `Ende Juni`).",
          "shortEn": "“das Ende” = end (`am Ende` = in the end).",
          "tipDe": "Top-Zeitrausdrücke im Lesen: „Anfang März“ (early March), „Mitte März“ (mid-March), „Ende März“ (late March)!",
          "tipEn": "Super practical month triad: `Anfang` (early), `Mitte` (mid-), `Ende` (late) + month name (`Ende Mai`)!"
      }),
      dailyItem({
          "num": 20,
          "id": "vd10-20",
          "term": "die Mitte",
          "posDe": "Nomen",
          "sentenceDe": "Mitte Juli fahren wir für zehn Tage in die Berge; genau in der Mitte des Raumes steht der Tisch.",
          "sentenceEn": "In mid-July we are going to the mountains for ten days; right in the middle of the room stands the table.",
          "options": [
            [
              "a",
              "noon / midday",
              "Noon is „der Mittag“.",
              "12 Uhr heißt „Mittag“."
            ],
            [
              "b",
              "wedge / edge",
              "Edge is „der Rand“.",
              "Rand heißt „Rand“."
            ],
            [
              "c",
              "means / tool",
              "Watch the gender & double consonant: „das Mittel“ = means/remedy; „die Mitte“ = the middle!",
              "Vorsicht: „das Mittel“ = means/medicine, „die Mitte“ = center/middle!"
            ],
            [
              "d",
              "middle / center",
              "Correct: „die Mitte“ = spatial center (`Stadtmitte`) OR mid-month/mid-week (`Mitte der Woche`).",
              "Richtig: „die Mitte“ = das Zentrum zwischen Anfang und Ende (`Stadtmitte`, `Mitte Oktober`)."
            ]
          ],
          "correct": "d",
          "shortDe": "„die Mitte“ = middle / center (`in der Mitte`, `Mitte Mai`).",
          "shortEn": "“die Mitte” = middle / center (`Stadtmitte`).",
          "tipDe": "Immer nützlich in B1: „Stadtmitte“ (city center), „Mitte der Woche“ (midweek), „in der Mitte“ (in the middle)!",
          "tipEn": "Notice `Stadtmitte` (downtown/city center) and `Mitte + month` (`Mitte April` = mid-April)!"
      }),
    ],
  },
];

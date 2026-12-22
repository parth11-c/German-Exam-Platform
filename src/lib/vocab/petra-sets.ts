import { petraItem } from './builders';
import type { VocabTestDefinition } from '@/types/vocab';

export const VOCAB_PETRA_SETS: VocabTestDefinition[] = [
  {
    id: "vocab-petra-01",
    orderNumber: 36,
    cefrLevel: 'B1',
    testType: 'petra_book',
    titleDe: "Petra-Buch 1 · Beruf, Praktikum & Bewerbung",
    titleEn: "Petra Book 1 · Work, Internships & Applications",
    themeDe: "absolvieren, hospitieren, Voraussetzung, Anforderung, Bewerber, Gehalt, Abteilung",
    themeEn: "absolvieren, hospitieren, Voraussetzung, Anforderung, Bewerber, Gehalt, Abteilung",
    descriptionDe: "20 zentrale Wörter zu Beruf, Praktikum und Stellenanzeigen direkt aus den Petra-Prüfungstexten.",
    descriptionEn: "20 core words on jobs, internships, and workplace texts drawn directly from the Petra B1 book.",
    recommendedMinutes: 12,
    passThreshold: 12,
    questions: [
      petraItem({
          "num": 1,
          "id": "vpb1-01",
          "term": "absolvieren",
          "posDe": "Verb",
          "sentenceDe": "Die junge Studentin absolviert derzeit ein dreimonatiges Praktikum in Kalifornien.",
          "sentenceEn": "The young student is currently completing a three-month internship in California.",
          "options": [
            [
              "a",
              "to complete / finish",
              "Correct: „absolvieren“ means to complete an internship, course, or training period.",
              "Richtig: „absolvieren“ = ein Praktikum, eine Ausbildung oder ein Studium durchlaufen."
            ],
            [
              "b",
              "to cancel / abandon",
              "Cancel is „abbrechen“ or „absagen“.",
              "Aufgeben heißt „abbrechen“."
            ],
            [
              "c",
              "to apply / request",
              "Apply is „sich bewerben“.",
              "Sich melden heißt „sich bewerben“."
            ],
            [
              "d",
              "to delay / postpone",
              "Postpone is „verschieben“.",
              "Später machen heißt „verschieben“."
            ]
          ],
          "correct": "a",
          "shortDe": "„absolvieren“ = ein Praktikum / eine Ausbildung abschließen.",
          "shortEn": "“absolvieren” = to complete / undergo (internship, training).",
          "tipDe": "Direkt aus Petra Test 1 (LV 2): „ein Praktikum absolvieren“.",
          "tipEn": "From Petra Test 1: „ein dreimonatiges Praktikum absolvieren“ = to complete an internship."
      }),
      petraItem({
          "num": 2,
          "id": "vpb1-02",
          "term": "hospitieren",
          "posDe": "Verb",
          "sentenceDe": "An der Universität darf sie neben dem Hospitieren auch selbst unterrichten.",
          "sentenceEn": "At the university she is allowed to teach herself alongside sitting in on classes.",
          "options": [
            [
              "a",
              "to treat / hospitalize",
              "Trap! „hospitieren“ is NOT hospital — it means observing a class or workplace as a guest.",
              "Falsche Fährte! „hospitieren“ hat nichts mit Hospital zu tun, sondern bedeutet „als Gast zuhören“!"
            ],
            [
              "b",
              "to observe / sit in",
              "Correct: „hospitieren“ means to sit in on lessons or work to learn by observing.",
              "Richtig: „hospitieren“ = im Unterricht oder Betrieb als Gast zuschauen und lernen."
            ],
            [
              "c",
              "to translate / edit",
              "Translate is „übersetzen“.",
              "Übersetzen ist „übersetzen“."
            ],
            [
              "d",
              "to grade / evaluate",
              "Grade is „benoten / bewerten“.",
              "Zensuren geben heißt „benoten“."
            ]
          ],
          "correct": "b",
          "shortDe": "„hospitieren“ = als Gast im Unterricht/Betrieb zusehen.",
          "shortEn": "“hospitieren” = to sit in on / observe a class.",
          "tipDe": "Kommt in Petra Test 1 vor: Lehrkräfte und Praktikanten hospitieren zuerst.",
          "tipEn": "Not “hospital”! In education/internships, “hospitieren” = observe classes."
      }),
      petraItem({
          "num": 3,
          "id": "vpb1-03",
          "term": "die Ausbildung",
          "posDe": "Nomen",
          "sentenceDe": "Nach dem Schulabschluss begann er eine kaufmännische Ausbildung in einer Bank.",
          "sentenceEn": "After finishing school, he started commercial vocational training at a bank.",
          "options": [
            [
              "a",
              "exhibition / display",
              "Exhibition is „die Ausstellung“.",
              "Schau heißt „die Ausstellung“."
            ],
            [
              "b",
              "equipment / gear",
              "Equipment is „die Ausrüstung“.",
              "Geräte heißen „die Ausrüstung“."
            ],
            [
              "c",
              "training / education",
              "Correct: „die Ausbildung“ covers vocational training, apprenticeship, or formal education.",
              "Richtig: „die Ausbildung“ = Berufsausbildung / Schulung."
            ],
            [
              "d",
              "exception / excuse",
              "Exception is „die Ausnahme“.",
              "Sonderfall heißt „die Ausnahme“."
            ]
          ],
          "correct": "c",
          "shortDe": "„die Ausbildung“ = vocational training / education.",
          "shortEn": "“die Ausbildung” = training / vocational education.",
          "tipDe": "Unterschied: „das Studium“ (Uni) vs. „die Ausbildung“ (Beruf/Lehre).",
          "tipEn": "“Ausbildung” is practical/vocational training, while “Studium” is university study."
      }),
      petraItem({
          "num": 4,
          "id": "vpb1-04",
          "term": "die Berufserfahrung",
          "posDe": "Nomen",
          "sentenceDe": "Für diese Stelle als Empfangsmitarbeiterin ist erste Berufserfahrung erwünscht.",
          "sentenceEn": "For this position as a receptionist, initial work experience is desired.",
          "options": [
            [
              "a",
              "career choice / path",
              "Career choice is „die Berufswahl“.",
              "Wahl des Berufs heißt „die Berufswahl“."
            ],
            [
              "b",
              "work experience / practice",
              "Correct: „die Berufserfahrung“ = prior experience gained on the job.",
              "Richtig: „die Berufserfahrung“ = praktische Erfahrung im Beruf."
            ],
            [
              "c",
              "job security / contract",
              "Job contract is „der Arbeitsvertrag“.",
              "Vertrag heißt „der Arbeitsvertrag“."
            ],
            [
              "d",
              "salary raise / bonus",
              "Raise is „die Gehaltserhöhung“.",
              "Mehr Lohn heißt „Gehaltserhöhung“."
            ]
          ],
          "correct": "b",
          "shortDe": "„die Berufserfahrung“ = work experience.",
          "shortEn": "“die Berufserfahrung” = work / professional experience.",
          "tipDe": "Sehr häufig in Petra LV 3 Stellenanzeigen!",
          "tipEn": "Compound noun: Beruf (profession) + Erfahrung (experience)."
      }),
      petraItem({
          "num": 5,
          "id": "vpb1-05",
          "term": "die Berufswahl",
          "posDe": "Nomen",
          "sentenceDe": "Informationsveranstaltungen sind wichtige Grundlagen für die eigene Berufswahl.",
          "sentenceEn": "Information events are important foundations for choosing one’s own career.",
          "options": [
            [
              "a",
              "career choice / decision",
              "Correct: „die Berufswahl“ means choosing a profession or career path.",
              "Richtig: „die Berufswahl“ = Entscheidung für einen bestimmten Beruf."
            ],
            [
              "b",
              "job center / agency",
              "Job agency is „die Arbeitsagentur“.",
              "Amt heißt „Arbeitsagentur“."
            ],
            [
              "c",
              "work clothes / uniform",
              "Uniform is „die Berufskleidung“.",
              "Kleidung heißt „Berufskleidung“."
            ],
            [
              "d",
              "office election / vote",
              "Election is „die Wahl“.",
              "Abstimmung ist „Wahl“."
            ]
          ],
          "correct": "a",
          "shortDe": "„die Berufswahl“ = Wahl des passenden Berufs.",
          "shortEn": "“die Berufswahl” = career choice.",
          "tipDe": "Titelthema in Petra LV 2: „Grundlagen für die Berufswahl“.",
          "tipEn": "Beruf (career) + Wahl (choice)."
      }),
      petraItem({
          "num": 6,
          "id": "vpb1-06",
          "term": "die Voraussetzung",
          "posDe": "Nomen",
          "sentenceDe": "Gute Englischkenntnisse sind eine wichtige Voraussetzung für das Austauschprogramm.",
          "sentenceEn": "Good English skills are an important prerequisite for the exchange program.",
          "options": [
            [
              "a",
              "summary / abstract",
              "Summary is „die Zusammenfassung“.",
              "Kurzfassung heißt „Zusammenfassung“."
            ],
            [
              "b",
              "forecast / outlook",
              "Forecast is „die Vorhersage“.",
              "Prognose heißt „Vorhersage“."
            ],
            [
              "c",
              "promotion / upgrade",
              "Promotion is „die Beförderung“.",
              "Aufstieg heißt „Beförderung“."
            ],
            [
              "d",
              "requirement / condition",
              "Correct: „die Voraussetzung“ = what must be fulfilled beforehand (prerequisite).",
              "Richtig: „die Voraussetzung“ = Bedingung, die man vorher erfüllen muss."
            ]
          ],
          "correct": "d",
          "shortDe": "„die Voraussetzung“ = Bedingung / requirement.",
          "shortEn": "“die Voraussetzung” = prerequisite / requirement.",
          "tipDe": "Schlüsselwort in fast jeder Kurs- und Jobanzeige in LV 3!",
          "tipEn": "Literally “placed ahead” = prerequisite / condition needed before starting."
      }),
      petraItem({
          "num": 7,
          "id": "vpb1-07",
          "term": "die Anforderung",
          "posDe": "Nomen",
          "sentenceDe": "Internationale Unternehmen stellen zumeist hohe Anforderungen an ihre Praktikanten.",
          "sentenceEn": "International companies usually place high demands on their interns.",
          "options": [
            [
              "a",
              "reply / response",
              "Reply is „die Antwort“.",
              "Reaktion heißt „Antwort“."
            ],
            [
              "b",
              "demand / standard",
              "Correct: „die Anforderung“ = expectation, demand, or job standard.",
              "Richtig: „die Anforderung“ = hoher Anspruch oder Erwartung im Beruf."
            ],
            [
              "c",
              "inquiry / order",
              "Inquiry is „die Anfrage“.",
              "Frage heißt „Anfrage“."
            ],
            [
              "d",
              "reward / prize",
              "Reward is „die Belohnung“.",
              "Preis heißt „Belohnung“."
            ]
          ],
          "correct": "b",
          "shortDe": "„die Anforderung“ = Anspruch / requirement / demand.",
          "shortEn": "“die Anforderung” = demand / expectation / requirement.",
          "tipDe": "Aus Petra Test 1: „hohe Anforderungen stellen“ = make high demands.",
          "tipEn": "Verb pair: „Anforderungen stellen / erfüllen“ = set / meet demands."
      }),
      petraItem({
          "num": 8,
          "id": "vpb1-08",
          "term": "die Tätigkeit",
          "posDe": "Nomen",
          "sentenceDe": "Die abwechslungsreiche Tätigkeit im Kundenservice macht ihr großen Spaß.",
          "sentenceEn": "She really enjoys the varied work/activity in customer service.",
          "options": [
            [
              "a",
              "vacation / time off",
              "Time off is „der Urlaub“.",
              "Frei heißt „Urlaub“."
            ],
            [
              "b",
              "reality / truth",
              "Reality is „die Wirklichkeit“.",
              "Wahrheit heißt „Wirklichkeit“."
            ],
            [
              "c",
              "activity / job role",
              "Correct: „die Tätigkeit“ means an ongoing task, role, or occupational work.",
              "Richtig: „die Tätigkeit“ = Beschäftigung, Arbeit oder Aufgabe."
            ],
            [
              "d",
              "ability / skill",
              "Ability is „die Fähigkeit“.",
              "Können heißt „Fähigkeit“."
            ]
          ],
          "correct": "c",
          "shortDe": "„die Tätigkeit“ = Arbeit / Beschäftigung / job role.",
          "shortEn": "“die Tätigkeit” = work / activity / job duties.",
          "tipDe": "Oft in Stellenanzeigen: „eine interessante Tätigkeit“, „berufliche Tätigkeit“.",
          "tipEn": "Adjective pair: „tätig sein als...“ = to work as..."
      }),
      petraItem({
          "num": 9,
          "id": "vpb1-09",
          "term": "die Halbtagstätigkeit",
          "posDe": "Nomen",
          "sentenceDe": "Für Studierende bietet die Firma eine gut bezahlte Halbtagstätigkeit am Nachmittag.",
          "sentenceEn": "For students, the company offers a well-paid half-day part-time job in the afternoon.",
          "options": [
            [
              "a",
              "part-time / half-day job",
              "Correct: „die Halbtagstätigkeit“ = work for half a day (part-time employment).",
              "Richtig: „die Halbtagstätigkeit“ = Arbeit für den halben Tag (Teilzeit)."
            ],
            [
              "b",
              "night shift / late duty",
              "Night shift is „die Nachtschicht“.",
              "Nachtarbeit heißt „Nachtschicht“."
            ],
            [
              "c",
              "full-time / daily shift",
              "Full-time is „die Vollzeitarbeit“.",
              "Ganzer Tag heißt „Vollzeit“."
            ],
            [
              "d",
              "volunteer / unpaid work",
              "Unpaid work is „das Ehrenamt“.",
              "Ohne Geld heißt „Ehrenamt“."
            ]
          ],
          "correct": "a",
          "shortDe": "„die Halbtagstätigkeit“ = half-day / part-time job.",
          "shortEn": "“die Halbtagstätigkeit” = half-day / part-time job.",
          "tipDe": "Direkt aus Petra LV 3: „Lukrativ – Halbtagstätigkeit“.",
          "tipEn": "Halb (half) + Tag (day) + Tätigkeit (job)."
      }),
      petraItem({
          "num": 10,
          "id": "vpb1-10",
          "term": "die Zeitarbeit",
          "posDe": "Nomen",
          "sentenceDe": "Über eine Agentur für Zeitarbeit fand der Student schnell einen passenden Ferienjob.",
          "sentenceEn": "Through a temporary staffing agency, the student quickly found a suitable holiday job.",
          "options": [
            [
              "a",
              "overtime / extra hours",
              "Overtime is „Überstunden“.",
              "Mehrarbeit heißt „Überstunden“."
            ],
            [
              "b",
              "shift change / rotation",
              "Shift work is „Schichtarbeit“.",
              "Schichtwechsel heißt „Schichtarbeit“."
            ],
            [
              "c",
              "early retirement / leave",
              "Retirement is „die Rente“.",
              "Ruhestand heißt „Rente“."
            ],
            [
              "d",
              "temp work / agency job",
              "Correct: „die Zeitarbeit“ = temporary work arranged via a staffing agency.",
              "Richtig: „die Zeitarbeit“ = befristete Arbeit über eine Leiharbeitsfirma."
            ]
          ],
          "correct": "d",
          "shortDe": "„die Zeitarbeit“ = temporary / agency work.",
          "shortEn": "“die Zeitarbeit” = temporary / agency work.",
          "tipDe": "Aus Petra LV 3: „PSA-Zeitarbeit – Nachhilfe und studentische Jobs“.",
          "tipEn": "Zeit (time/temp) + Arbeit (work) = temporary staffing work."
      }),
      petraItem({
          "num": 11,
          "id": "vpb1-11",
          "term": "der Bewerber",
          "posDe": "Nomen",
          "sentenceDe": "Unter über zweitausend Bewerbern wurden nur zwanzig junge Talente ausgewählt.",
          "sentenceEn": "Out of over two thousand applicants, only twenty young talents were selected.",
          "options": [
            [
              "a",
              "employer / boss",
              "Employer is „der Arbeitgeber“.",
              "Chef heißt „Arbeitgeber“."
            ],
            [
              "b",
              "applicant / candidate",
              "Correct: „der Bewerber / die Bewerberin“ = person applying for a job or spot.",
              "Richtig: „der Bewerber“ = Person, die sich um eine Stelle bewirbt."
            ],
            [
              "c",
              "reporter / writer",
              "Reporter is „der Journalist“.",
              "Journalist heißt „Reporter“."
            ],
            [
              "d",
              "visitor / guest",
              "Visitor is „der Besucher“.",
              "Gast heißt „Besucher“."
            ]
          ],
          "correct": "b",
          "shortDe": "„der Bewerber“ = applicant / candidate.",
          "shortEn": "“der Bewerber” = applicant / candidate.",
          "tipDe": "Aus Petra LV 2: „unter 2100 Bewerbern ausgewählt“.",
          "tipEn": "Comes from „sich bewerben um“ (to apply for)."
      }),
      petraItem({
          "num": 12,
          "id": "vpb1-12",
          "term": "die Bewerbung",
          "posDe": "Nomen",
          "sentenceDe": "Bitte senden Sie Ihre schriftliche Bewerbung mit Lebenslauf bis Freitag an uns.",
          "sentenceEn": "Please send your written application with a CV to us by Friday.",
          "options": [
            [
              "a",
              "complaint / protest",
              "Complaint is „die Beschwerde“.",
              "Kritik heißt „Beschwerde“."
            ],
            [
              "b",
              "evaluation / review",
              "Evaluation is „die Bewertung“.",
              "Beurteilung heißt „Bewertung“."
            ],
            [
              "c",
              "application / submission",
              "Correct: „die Bewerbung“ = job/program application (usually with CV and cover letter).",
              "Richtig: „die Bewerbung“ = Unterlagen für eine Stelle (Lebenslauf, Anschreiben)."
            ],
            [
              "d",
              "permission / consent",
              "Permission is „die Erlaubnis“.",
              "Genehmigung heißt „Erlaubnis“."
            ]
          ],
          "correct": "c",
          "shortDe": "„die Bewerbung“ = job application.",
          "shortEn": "“die Bewerbung” = application (for a job/course).",
          "tipDe": "Achtung Verwechslung: „Bewertung“ (rating) vs. „Bewerbung“ (application)!",
          "tipEn": "Don’t confuse „Bewerbung“ (application) with „Bewertung“ (rating)!"
      }),
      petraItem({
          "num": 13,
          "id": "vpb1-13",
          "term": "der Sachbearbeiter",
          "posDe": "Nomen",
          "sentenceDe": "AirPlus sucht einen freundlichen Sachbearbeiter für den telefonischen Kundendienst.",
          "sentenceEn": "AirPlus is looking for a friendly case handler/clerk for telephone customer service.",
          "options": [
            [
              "a",
              "office clerk / handler",
              "Correct: „der Sachbearbeiter“ = administrative clerk handling cases, claims, or orders.",
              "Richtig: „der Sachbearbeiter“ = Angestellter im Büro für bestimmte Vorgänge/Kunden."
            ],
            [
              "b",
              "building guard / porter",
              "Guard is „der Wachmann / Hausmeister“.",
              "Wächter heißt „Wachmann“."
            ],
            [
              "c",
              "delivery driver / courier",
              "Driver is „der Lieferant / Fahrer“.",
              "Bote heißt „Kurier“."
            ],
            [
              "d",
              "company founder / owner",
              "Owner is „der Inhaber / Gründer“.",
              "Besitzer heißt „Inhaber“."
            ]
          ],
          "correct": "a",
          "shortDe": "„der Sachbearbeiter“ = Sachbearbeiter im Büro / case clerk.",
          "shortEn": "“der Sachbearbeiter” = administrative clerk / case handler.",
          "tipDe": "Direkt aus Petra LV 3: „AirPlus sucht Sachbearbeiter(in) für Kundendienst“.",
          "tipEn": "Sache (matter/case) + Bearbeiter (handler/processor)."
      }),
      petraItem({
          "num": 14,
          "id": "vpb1-14",
          "term": "der Empfang",
          "posDe": "Nomen",
          "sentenceDe": "Das Hotel sucht zuverlässige Mitarbeiter für den Empfang an der Rezeption.",
          "sentenceEn": "The hotel is looking for reliable staff for the front desk / reception.",
          "options": [
            [
              "a",
              "kitchen / canteen",
              "Kitchen is „die Küche / Kantine“.",
              "Essbereich heißt „Kantine“."
            ],
            [
              "b",
              "basement / storage",
              "Storage is „das Lager“.",
              "Abstellraum heißt „Lager“."
            ],
            [
              "c",
              "balcony / terrace",
              "Terrace is „die Terrasse“.",
              "Außenbereich heißt „Terrasse“."
            ],
            [
              "d",
              "reception / front desk",
              "Correct: „der Empfang“ = reception / welcome desk (or signal reception).",
              "Richtig: „der Empfang“ = Rezeption / Eingangsbereich (auch Handy-Empfang)."
            ]
          ],
          "correct": "d",
          "shortDe": "„der Empfang“ = Rezeption / reception / welcome.",
          "shortEn": "“der Empfang” = reception / front desk.",
          "tipDe": "Aus Petra LV 3: „Blatti’s Hotels suchen Mitarbeiter/innen am Empfang“.",
          "tipEn": "Also used for phone signal („guter Handy-Empfang“)!"
      }),
      petraItem({
          "num": 15,
          "id": "vpb1-15",
          "term": "das Gehalt",
          "posDe": "Nomen",
          "sentenceDe": "Neben dem festen Gehalt bekommen die Mitarbeitenden auch bezahlte Überstunden.",
          "sentenceEn": "In addition to the fixed salary, employees also receive paid overtime.",
          "options": [
            [
              "a",
              "behavior / conduct",
              "Behavior is „das Verhalten“.",
              "Benehmen heißt „Verhalten“."
            ],
            [
              "b",
              "salary / monthly pay",
              "Correct: „das Gehalt“ = regular monthly pay for salaried employees.",
              "Richtig: „das Gehalt“ = monatlicher Lohn von Angestellten."
            ],
            [
              "c",
              "content / volume",
              "Watch the article! „der Inhalt“ = content; „DAS Gehalt“ = salary!",
              "Achtung: „der Inhalt“ = content, „DAS Gehalt“ = Lohn/Bezahlung!"
            ],
            [
              "d",
              "discount / price cut",
              "Discount is „der Rabatt“.",
              "Preisnachlass heißt „Rabatt“."
            ]
          ],
          "correct": "b",
          "shortDe": "„das Gehalt“ = monthly salary.",
          "shortEn": "“das Gehalt” = salary / pay.",
          "tipDe": "Merke das Artikel-Paar: „DAS Gehalt“ = salary („der Gehalt“ = content/amount).",
          "tipEn": "“das Gehalt” = monthly salary (very common in Petra work texts!)."
      }),
      petraItem({
          "num": 16,
          "id": "vpb1-16",
          "term": "die Abteilung",
          "posDe": "Nomen",
          "sentenceDe": "Bei Fragen zur Rechnung wenden Sie sich bitte direkt an unsere Buchhaltungsabteilung.",
          "sentenceEn": "If you have questions about the invoice, please contact our accounting department directly.",
          "options": [
            [
              "a",
              "conference / summit",
              "Conference is „die Konferenz“.",
              "Tagung heißt „Konferenz“."
            ],
            [
              "b",
              "resignation / notice",
              "Resignation is „die Kündigung“.",
              "Beendigung heißt „Kündigung“."
            ],
            [
              "c",
              "department / division",
              "Correct: „die Abteilung“ = department or section inside a company, store, or hospital.",
              "Richtig: „die Abteilung“ = Bereich in einer Firma, einem Kaufhaus oder Krankenhaus."
            ],
            [
              "d",
              "signature / autograph",
              "Signature is „die Unterschrift“.",
              "Name unten heißt „Unterschrift“."
            ]
          ],
          "correct": "c",
          "shortDe": "„die Abteilung“ = Bereich einer Firma / department.",
          "shortEn": "“die Abteilung” = department / section.",
          "tipDe": "Ab-teilen (divide off) -> Teilbereich = die Abteilung.",
          "tipEn": "Used for office departments AND store sections (e.g. Sportabteilung)."
      }),
      petraItem({
          "num": 17,
          "id": "vpb1-17",
          "term": "berufstätig",
          "posDe": "Adjektiv",
          "sentenceDe": "Viele berufstätige Eltern suchen eine zuverlässige Betreuung für den Nachmittag.",
          "sentenceEn": "Many working parents are looking for reliable childcare for the afternoon.",
          "options": [
            [
              "a",
              "employed / working",
              "Correct: „berufstätig“ = actively working / having a job.",
              "Richtig: „berufstätig“ = einen Beruf ausübend / arbeitend."
            ],
            [
              "b",
              "unemployed / idle",
              "Unemployed is „arbeitslos“.",
              "Ohne Job heißt „arbeitslos“."
            ],
            [
              "c",
              "retired / elderly",
              "Retired is „im Ruhestand / Rentner“.",
              "In Rente heißt „im Ruhestand“."
            ],
            [
              "d",
              "exhausted / tired",
              "Exhausted is „erschöpft“.",
              "Müde heißt „erschöpft“."
            ]
          ],
          "correct": "a",
          "shortDe": "„berufstätig“ = einen Beruf habend / working.",
          "shortEn": "“berufstätig” = working / gainfully employed.",
          "tipDe": "Sehr häufig in Petra-Diskussionen über Familie und Arbeit!",
          "tipEn": "Beruf (job) + tätig (active) = currently working/employed."
      }),
      petraItem({
          "num": 18,
          "id": "vpb1-18",
          "term": "selbstbewusst",
          "posDe": "Adjektiv",
          "sentenceDe": "Die 25-jährige Praktikantin tritt im Gespräch mit amerikanischen Kunden sehr selbstbewusst auf.",
          "sentenceEn": "The 25-year-old intern comes across as very self-confident in talks with American clients.",
          "options": [
            [
              "a",
              "absent-minded / shy",
              "Shy is „schüchtern“.",
              "Zurückhaltend heißt „schüchtern“."
            ],
            [
              "b",
              "selfish / greedy",
              "Trap! „selbstsüchtig / egoistisch“ = selfish; „selbstbewusst“ is positive: confident!",
              "Falle! Nicht „egoistisch“! „selbstbewusst“ ist positiv: sicher in sich selbst!"
            ],
            [
              "c",
              "unconscious / dizzy",
              "Unconscious is „bewusstlos“.",
              "Ohnmächtig heißt „bewusstlos“."
            ],
            [
              "d",
              "confident / assured",
              "Correct: „selbstbewusst“ = self-confident, self-assured.",
              "Richtig: „selbstbewusst“ = sicher und überzeugt vom eigenen Können."
            ]
          ],
          "correct": "d",
          "shortDe": "„selbstbewusst“ = self-confident.",
          "shortEn": "“selbstbewusst” = self-confident / self-assured.",
          "tipDe": "Kommt in Petra Test 1 vor: „sagt die 25-Jährige selbstbewusst“.",
          "tipEn": "Positive trait! Do not mix up with “egoistisch” (selfish)."
      }),
      petraItem({
          "num": 19,
          "id": "vpb1-19",
          "term": "lukrativ",
          "posDe": "Adjektiv",
          "sentenceDe": "Die Agentur sucht engagierte Studierende für eine lukrative Nebentätigkeit.",
          "sentenceEn": "The agency is looking for committed students for a lucrative/well-paying side job.",
          "options": [
            [
              "a",
              "dangerous / risky",
              "Risky is „gefährlich / riskant“.",
              "Unsicher heißt „riskant“."
            ],
            [
              "b",
              "profitable / well-paid",
              "Correct: „lukrativ“ = financially rewarding / well-paid.",
              "Richtig: „lukrativ“ = finanziell sehr lohnend / gut bezahlt."
            ],
            [
              "c",
              "temporary / brief",
              "Temporary is „befristet / vorübergehend“.",
              "Kurz heißt „vorübergehend“."
            ],
            [
              "d",
              "tiring / exhausting",
              "Tiring is „anstrengend“.",
              "Schwer heißt „anstrengend“."
            ]
          ],
          "correct": "b",
          "shortDe": "„lukrativ“ = gut bezahlt / profitable.",
          "shortEn": "“lukrativ” = lucrative / well-paid.",
          "tipDe": "Direkt aus Petra LV 3: „Lukrativ – Halbtagstätigkeit: New Media GmbH“.",
          "tipEn": "Same root as English “lucrative” = pays well / profitable."
      }),
      petraItem({
          "num": 20,
          "id": "vpb1-20",
          "term": "ehemalig",
          "posDe": "Adjektiv",
          "sentenceDe": "Bei dem Treffen tauschten sich ehemalige Kursteilnehmer über ihre neuen Jobs aus.",
          "sentenceEn": "At the meeting, former course participants exchanged news about their new jobs.",
          "options": [
            [
              "a",
              "future / upcoming",
              "Upcoming is „künftig / zukünftig“.",
              "Später heißt „künftig“."
            ],
            [
              "b",
              "married / wedded",
              "Trap! „ehelich / verheiratet“ = married; „ehemalig“ = former!",
              "Falle! Nicht „Ehe“ (marriage) — „ehe-malig“ bedeutet „früher / ex-“!"
            ],
            [
              "c",
              "former / previous",
              "Correct: „ehemalig“ = former, ex-, from an earlier time.",
              "Richtig: „ehemalig“ = früher / vormalig (z.B. ein ehemaliger Kollege)."
            ],
            [
              "d",
              "frequent / regular",
              "Regular is „regelmäßig“.",
              "Oft heißt „regelmäßig“."
            ]
          ],
          "correct": "c",
          "shortDe": "„ehemalig“ = former / previous.",
          "shortEn": "“ehemalig” = former / previous.",
          "tipDe": "Ehe- (= bevor/früher) + malig -> ehemalig = former!",
          "tipEn": "Trap alert: unrelated to „die Ehe“ (marriage)! Means “former”."
      }),
    ],
  },
  {
    id: "vocab-petra-02",
    orderNumber: 37,
    cefrLevel: 'B1',
    testType: 'petra_book',
    titleDe: "Petra-Buch 2 · Sachtexte, Forschung & Medien",
    titleEn: "Petra Book 2 · Reading Articles, Media & Science",
    themeDe: "Entwicklung, Erfindung, Forschung, Öffentlichkeit, Anerkennung, Gedächtnis, Umfrage",
    themeEn: "Entwicklung, Erfindung, Forschung, Öffentlichkeit, Anerkennung, Gedächtnis, Umfrage",
    descriptionDe: "20 häufige Nomen und Verben aus den Zeitungsartikeln (Leseverstehen Teil 2) des Petra-Buchs.",
    descriptionEn: "20 high-frequency nouns and verbs from Petra B1 newspaper articles (Leseverstehen Teil 2).",
    recommendedMinutes: 12,
    passThreshold: 12,
    questions: [
      petraItem({
          "num": 1,
          "id": "vpb2-01",
          "term": "die Entwicklung",
          "posDe": "Nomen",
          "sentenceDe": "Die wirtschaftliche Entwicklung der Region hat viele neue Arbeitsplätze geschaffen.",
          "sentenceEn": "The economic development of the region has created many new jobs.",
          "options": [
            [
              "a",
              "development / growth",
              "Correct: „die Entwicklung“ = development, progress, or evolution over time.",
              "Richtig: „die Entwicklung“ = Fortschritt, Werdegang oder Veränderung."
            ],
            [
              "b",
              "disappointment / shock",
              "Disappointment is „die Enttäuschung“.",
              "Frust heißt „Enttäuschung“."
            ],
            [
              "c",
              "excuse / apology",
              "Excuse is „die Entschuldigung“.",
              "Bitte um Verzeihung heißt „Entschuldigung“."
            ],
            [
              "d",
              "distance / gap",
              "Distance is „die Entfernung“.",
              "Abstand heißt „Entfernung“."
            ]
          ],
          "correct": "a",
          "shortDe": "„die Entwicklung“ = development / growth.",
          "shortEn": "“die Entwicklung” = development / progress.",
          "tipDe": "Wichtig für alle Sachtexte: „entwickeln -> die Entwicklung“.",
          "tipEn": "From verb „entwickeln“ (to develop)."
      }),
      petraItem({
          "num": 2,
          "id": "vpb2-02",
          "term": "die Erfindung",
          "posDe": "Nomen",
          "sentenceDe": "Die Erfindung des Telefons veränderte die Kommunikation weltweit.",
          "sentenceEn": "The invention of the telephone changed communication worldwide.",
          "options": [
            [
              "a",
              "feeling / emotion",
              "Trap! „die Empfindung“ = sensation/feeling; „die Erfindung“ = invention!",
              "Falle! Nicht „Empfindung“ — „erfinden -> die Erfindung“ = neue Technik/Idee!"
            ],
            [
              "b",
              "invention / creation",
              "Correct: „die Erfindung“ = a newly invented device, method, or creation.",
              "Richtig: „die Erfindung“ = etwas völlig Neues, das jemand erdacht hat."
            ],
            [
              "c",
              "survey / report",
              "Survey is „die Umfrage“.",
              "Befragung heißt „Umfrage“."
            ],
            [
              "d",
              "salary / bonus",
              "Salary is „das Gehalt“.",
              "Lohn heißt „Gehalt“."
            ]
          ],
          "correct": "b",
          "shortDe": "„die Erfindung“ = etwas neu Erfundenes / invention.",
          "shortEn": "“die Erfindung” = invention.",
          "tipDe": "Petra LV 2 Artikel: „Philipp Reis – der wahre Erfinder des Telefons?“.",
          "tipEn": "erfinden (invent) -> der Erfinder (inventor) -> die Erfindung (invention)."
      }),
      petraItem({
          "num": 3,
          "id": "vpb2-03",
          "term": "die Forschung",
          "posDe": "Nomen",
          "sentenceDe": "Die medizinische Forschung liefert ständig neue Erkenntnisse über unseren Schlaf.",
          "sentenceEn": "Medical research constantly provides new insights about our sleep.",
          "options": [
            [
              "a",
              "agriculture / farm",
              "Agriculture is „die Landwirtschaft“.",
              "Ackerbau heißt „Landwirtschaft“."
            ],
            [
              "b",
              "forestry / woods",
              "Trap! „der Forst“ = forest; „die Forschung“ = scientific research!",
              "Falle! Hat nichts mit „Forst“ (Wald) zu tun — „forschen“ = wissenschaftlich untersuchen!"
            ],
            [
              "c",
              "demand / claim",
              "Demand is „die Forderung“.",
              "Anspruch heißt „Forderung“."
            ],
            [
              "d",
              "research / study",
              "Correct: „die Forschung“ = scientific investigation and research.",
              "Richtig: „die Forschung“ = wissenschaftliche Untersuchung und Erkenntnissuche."
            ]
          ],
          "correct": "d",
          "shortDe": "„die Forschung“ = wissenschaftliche Arbeit / research.",
          "shortEn": "“die Forschung” = research / scientific study.",
          "tipDe": "Wortfamilie: forschen (research) · der Forscher · die Forschung.",
          "tipEn": "Look out for „Forschung“ (research) vs. „Forderung“ (demand)!"
      }),
      petraItem({
          "num": 4,
          "id": "vpb2-04",
          "term": "die Wissenschaft",
          "posDe": "Nomen",
          "sentenceDe": "In der Sendung mit der Maus werden Themen aus der Wissenschaft kindgerecht erklärt.",
          "sentenceEn": "In “Die Sendung mit der Maus”, topics from science are explained in a child-friendly way.",
          "options": [
            [
              "a",
              "economics / trade",
              "Economics is „die Wirtschaft“.",
              "Ökonomie heißt „Wirtschaft“."
            ],
            [
              "b",
              "science / academia",
              "Correct: „die Wissenschaft“ = science / scholarship / academic knowledge.",
              "Richtig: „die Wissenschaft“ = Forschung und systematisches Wissen."
            ],
            [
              "c",
              "knowledge / news",
              "News is „die Nachrichten“.",
              "Meldungen heißen „Nachrichten“."
            ],
            [
              "d",
              "company / shop",
              "Company is „das Geschäft / Unternehmen“.",
              "Laden heißt „Geschäft“."
            ]
          ],
          "correct": "b",
          "shortDe": "„die Wissenschaft“ = science / scholarship.",
          "shortEn": "“die Wissenschaft” = science / academia.",
          "tipDe": "Wichtiges Paar: „Wissenschaft“ (science) vs. „Wirtschaft“ (economy)!",
          "tipEn": "Classic pair: „Wissenschaft“ = science; „Wirtschaft“ = economy!"
      }),
      petraItem({
          "num": 5,
          "id": "vpb2-05",
          "term": "die Öffentlichkeit",
          "posDe": "Nomen",
          "sentenceDe": "In der amerikanischen Öffentlichkeit hält sich ein altes Bild von Deutschland.",
          "sentenceEn": "In the American public eye, an old image of Germany persists.",
          "options": [
            [
              "a",
              "openings / hours",
              "Opening hours are „Öffnungszeiten“.",
              "Zeiten heißen „Öffnungszeiten“."
            ],
            [
              "b",
              "privacy / secret",
              "Privacy is „die Privatsphäre“.",
              "Privatbereich heißt „Privatsphäre“."
            ],
            [
              "c",
              "the public / society",
              "Correct: „die Öffentlichkeit“ = the general public / public sphere.",
              "Richtig: „die Öffentlichkeit“ = die Allgemeinheit / alle Menschen zusammen."
            ],
            [
              "d",
              "traffic / transit",
              "Transit is „der Nahverkehr“.",
              "Bus & Bahn heißen „Nahverkehr“."
            ]
          ],
          "correct": "c",
          "shortDe": "„die Öffentlichkeit“ = die Allgemeinheit / the public.",
          "shortEn": "“die Öffentlichkeit” = the public / public eye.",
          "tipDe": "Aus Petra Test 1: „in der Öffentlichkeit“ = in the public eye.",
          "tipEn": "From „öffentlich“ (public) + „-keit“."
      }),
      petraItem({
          "num": 6,
          "id": "vpb2-06",
          "term": "die Anerkennung",
          "posDe": "Nomen",
          "sentenceDe": "Viele Jahre lang kämpfte der Erfinder vergeblich um wissenschaftliche Anerkennung.",
          "sentenceEn": "For many years, the inventor fought in vain for scientific recognition.",
          "options": [
            [
              "a",
              "recognition / credit",
              "Correct: „die Anerkennung“ = official recognition, appreciation, or credit.",
              "Richtig: „die Anerkennung“ = Wertschätzung, Lob oder offizielle Bestätigung."
            ],
            [
              "b",
              "announcement / notice",
              "Announcement is „die Ankündigung“.",
              "Mitteilung heißt „Ankündigung“."
            ],
            [
              "c",
              "complaint / objection",
              "Complaint is „die Beschwerde“.",
              "Kritik heißt „Beschwerde“."
            ],
            [
              "d",
              "registration / entry",
              "Registration is „die Anmeldung“.",
              "Eintragung heißt „Anmeldung“."
            ]
          ],
          "correct": "a",
          "shortDe": "„die Anerkennung“ = Respekt / offizielle Bestätigung / recognition.",
          "shortEn": "“die Anerkennung” = recognition / appreciation.",
          "tipDe": "Kommt beim Artikel über Philipp Reis und beim Thema Berufsabschlüsse vor!",
          "tipEn": "Also used for recognizing foreign degrees: „Anerkennung eines Abschlusses“!"
      }),
      petraItem({
          "num": 7,
          "id": "vpb2-07",
          "term": "die Grundlage",
          "posDe": "Nomen",
          "sentenceDe": "Eine gute Beratung bildet die sichere Grundlage für jede Entscheidung.",
          "sentenceEn": "Good advice forms the solid foundation for every decision.",
          "options": [
            [
              "a",
              "playground / field",
              "Playground is „der Spielplatz“.",
              "Platz heißt „Spielplatz“."
            ],
            [
              "b",
              "ceiling / rooftop",
              "Ceiling is „die Decke“.",
              "Oben heißt „Decke“."
            ],
            [
              "c",
              "neighborhood / zone",
              "Neighborhood is „die Umgebung“.",
              "Gebiet heißt „Umgebung“."
            ],
            [
              "d",
              "foundation / basis",
              "Correct: „die Grundlage“ = essential basis, groundwork, or foundation.",
              "Richtig: „die Grundlage“ = Basis oder Fundament für etwas."
            ]
          ],
          "correct": "d",
          "shortDe": "„die Grundlage“ = Basis / Fundament / basis.",
          "shortEn": "“die Grundlage” = basis / foundation.",
          "tipDe": "Grund (ground/base) + Lage (layer) = die Grundlage!",
          "tipEn": "Directly from Petra LV 2: „wichtige Grundlagen für die Berufswahl“."
      }),
      petraItem({
          "num": 8,
          "id": "vpb2-08",
          "term": "die Fähigkeit",
          "posDe": "Nomen",
          "sentenceDe": "Regelmäßiger Schlaf verbessert die Fähigkeit, neue Wörter schnell zu speichern.",
          "sentenceEn": "Regular sleep improves the ability to store new words quickly.",
          "options": [
            [
              "a",
              "vehicle / transport",
              "Vehicle is „das Fahrzeug“.",
              "Auto heißt „Fahrzeug“."
            ],
            [
              "b",
              "ability / capability",
              "Correct: „die Fähigkeit“ = mental or physical ability, skill, or competence.",
              "Richtig: „die Fähigkeit“ = geistiges oder praktisches Können / Talent."
            ],
            [
              "c",
              "obligation / duty",
              "Duty is „die Pflicht“.",
              "Aufgabe heißt „Pflicht“."
            ],
            [
              "d",
              "difficulty / problem",
              "Difficulty is „die Schwierigkeit“.",
              "Problem heißt „Schwierigkeit“."
            ]
          ],
          "correct": "b",
          "shortDe": "„die Fähigkeit“ = Können / Talente / ability.",
          "shortEn": "“die Fähigkeit” = ability / capability / skill.",
          "tipDe": "Von „fähig sein zu...“ (to be capable of).",
          "tipEn": "Key word in Petra “Geheimnisse des Schlafes” & job profiles."
      }),
      petraItem({
          "num": 9,
          "id": "vpb2-09",
          "term": "das Gedächtnis",
          "posDe": "Nomen",
          "sentenceDe": "Im Tiefschlaf sortiert das Gehirn die Erlebnisse des Tages und stärkt das Gedächtnis.",
          "sentenceEn": "During deep sleep, the brain sorts the day’s events and strengthens memory.",
          "options": [
            [
              "a",
              "poem / verse",
              "Trap! „das Gedicht“ = poem; „das Gedächtnis“ = memory!",
              "Falle! „das Gedicht“ = poem; „das Gedächtnis“ = Erinnerungsvermögen!"
            ],
            [
              "b",
              "thought / idea",
              "Thought is „der Gedanke“.",
              "Idee heißt „Gedanke“."
            ],
            [
              "c",
              "memory / recall",
              "Correct: „das Gedächtnis“ = human memory (the capacity to remember).",
              "Richtig: „das Gedächtnis“ = die Fähigkeit, sich Dinge zu merken."
            ],
            [
              "d",
              "patience / calm",
              "Patience is „die Geduld“.",
              "Ruhe heißt „Geduld“."
            ]
          ],
          "correct": "c",
          "shortDe": "„das Gedächtnis“ = memory (Erinnerungskraft).",
          "shortEn": "“das Gedächtnis” = memory.",
          "tipDe": "Merke die 3 „Ge-d...“-Wörter: Gedächtnis (memory), Gedanke (thought), Geduld (patience)!",
          "tipEn": "Don’t confuse: Gedächtnis (memory) vs. Gedicht (poem) vs. Geduld (patience)!"
      }),
      petraItem({
          "num": 10,
          "id": "vpb2-10",
          "term": "das Austauschprogramm",
          "posDe": "Nomen",
          "sentenceDe": "Durch ein studentisches Austauschprogramm verbrachte sie ein Semester in den Niederlanden.",
          "sentenceEn": "Through a student exchange program, she spent a semester in the Netherlands.",
          "options": [
            [
              "a",
              "exchange program / swap",
              "Correct: „das Austauschprogramm“ = organized study or work exchange abroad.",
              "Richtig: „das Austauschprogramm“ = organisiertes Programm für Studium/Arbeit im Ausland."
            ],
            [
              "b",
              "software update / fix",
              "Update is „das Update“.",
              "Software heißt „Update“."
            ],
            [
              "c",
              "refund policy / return",
              "Refund is „die Erstattung“.",
              "Geld zurück heißt „Erstattung“."
            ],
            [
              "d",
              "tv broadcast / show",
              "Broadcast is „die Sendung“.",
              "TV heißt „Sendung“."
            ]
          ],
          "correct": "a",
          "shortDe": "„das Austauschprogramm“ = exchange program.",
          "shortEn": "“das Austauschprogramm” = exchange program.",
          "tipDe": "Aus Petra Test 1: „im Rahmen studentischer Austauschprogramme“.",
          "tipEn": "Austausch (exchange) + Programm (program)."
      }),
      petraItem({
          "num": 11,
          "id": "vpb2-11",
          "term": "die Umfrage",
          "posDe": "Nomen",
          "sentenceDe": "Laut einer aktuellen Umfrage möchten mehr Menschen in Teilzeit arbeiten.",
          "sentenceEn": "According to a recent survey, more people would like to work part-time.",
          "options": [
            [
              "a",
              "detour / bypass",
              "Detour is „die Umleitung“.",
              "Anderer Weg heißt „Umleitung“."
            ],
            [
              "b",
              "survey / opinion poll",
              "Correct: „die Umfrage“ = survey or poll asking people for their opinion.",
              "Richtig: „die Umfrage“ = Befragung vieler Menschen zu einem Thema."
            ],
            [
              "c",
              "complaint / protest",
              "Complaint is „die Beschwerde“.",
              "Kritik heißt „Beschwerde“."
            ],
            [
              "d",
              "inquiry / booking",
              "Booking is „die Buchung“.",
              "Reservierung heißt „Buchung“."
            ]
          ],
          "correct": "b",
          "shortDe": "„die Umfrage“ = Befragung / survey / poll.",
          "shortEn": "“die Umfrage” = survey / poll.",
          "tipDe": "Typisch in HV Teil 2 und LV Teil 2: „Laut einer Umfrage...“.",
          "tipEn": "Literally “asking around” = survey / opinion poll."
      }),
      petraItem({
          "num": 12,
          "id": "vpb2-12",
          "term": "die Sendung",
          "posDe": "Nomen",
          "sentenceDe": "Am Sonntagabend schaut die ganze Familie gern eine Sendung über Technik.",
          "sentenceEn": "On Sunday evening the whole family enjoys watching a program/broadcast about technology.",
          "options": [
            [
              "a",
              "newspaper / issue",
              "Newspaper is „die Zeitung“.",
              "Blatt heißt „Zeitung“."
            ],
            [
              "b",
              "cinema / screen",
              "Cinema is „das Kino“.",
              "Filmhaus heißt „Kino“."
            ],
            [
              "c",
              "broadcast / TV show",
              "Correct: „die Sendung“ = TV/radio broadcast or program (and also a parcel shipment!).",
              "Richtig: „die Sendung“ = Radio-/Fernsehprogramm (oder Postpaket)."
            ],
            [
              "d",
              "library / archive",
              "Library is „die Bibliothek“.",
              "Bücherei heißt „Bibliothek“."
            ]
          ],
          "correct": "c",
          "shortDe": "„die Sendung“ = TV-/Radioprogramm (oder Paket).",
          "shortEn": "“die Sendung” = TV/radio broadcast (or parcel).",
          "tipDe": "Petra LV 2: „Die Sendung mit der Maus“ & „auf Sendung gehen“ (go on air)!",
          "tipEn": "Also means „shipment/parcel“ (Postsendung) in letters."
      }),
      petraItem({
          "num": 13,
          "id": "vpb2-13",
          "term": "der Erfolg",
          "posDe": "Nomen",
          "sentenceDe": "Die neue Methode hatte großen Erfolg bei erwachsenen Kursteilnehmern.",
          "sentenceEn": "The new method had great success with adult course participants.",
          "options": [
            [
              "a",
              "result / consequence",
              "Consequence is „die Folge“ (watch out: „Folge“ vs. „Erfolg“!).",
              "Achtung! „die Folge“ = result/episode; „der Erfolg“ = victory/success!"
            ],
            [
              "b",
              "failure / defeat",
              "Failure is „der Misserfolg“.",
              "Niederlage heißt „Misserfolg“."
            ],
            [
              "c",
              "delay / waiting",
              "Delay is „die Verspätung“.",
              "Zu spät heißt „Verspätung“."
            ],
            [
              "d",
              "success / achievement",
              "Correct: „der Erfolg“ = positive achievement or success.",
              "Richtig: „der Erfolg“ = positives Ergebnis / Gelingen."
            ]
          ],
          "correct": "d",
          "shortDe": "„der Erfolg“ = Gelingen / success.",
          "shortEn": "“der Erfolg” = success / achievement.",
          "tipDe": "„Viel Erfolg!“ = Good luck / wish you success (nicht „viel Glück“ bei Prüfungen in formeller Form)!",
          "tipEn": "Don’t mix up „der Erfolg“ (success) with „die Folge“ (consequence)!"
      }),
      petraItem({
          "num": 14,
          "id": "vpb2-14",
          "term": "die Lösung",
          "posDe": "Nomen",
          "sentenceDe": "Vielleicht könnten wir im Gespräch gemeinsam eine gute Lösung für das Problem finden.",
          "sentenceEn": "Perhaps we could find a good solution to the problem together in conversation.",
          "options": [
            [
              "a",
              "solution / answer",
              "Correct: „die Lösung“ = solution to a problem or correct answer key.",
              "Richtig: „die Lösung“ = Antwort oder Ausweg bei einem Problem."
            ],
            [
              "b",
              "promise / oath",
              "Promise is „das Versprechen“.",
              "Zusage heißt „Versprechen“."
            ],
            [
              "c",
              "mistake / error",
              "Mistake is „der Fehler“.",
              "Irrtum heißt „Fehler“."
            ],
            [
              "d",
              "lesson / unit",
              "Lesson is „die Lektion“.",
              "Kapitel heißt „Lektion“."
            ]
          ],
          "correct": "a",
          "shortDe": "„die Lösung“ = Ausweg / solution / answer key.",
          "shortEn": "“die Lösung” = solution / answer.",
          "tipDe": "Aus Petra SB 1 (Beschwerde an Herrn Meyerhofer): „eine gute Lösung finden“.",
          "tipEn": "From „lösen“ (to solve) -> „die Lösung“."
      }),
      petraItem({
          "num": 15,
          "id": "vpb2-15",
          "term": "die Auskunft",
          "posDe": "Nomen",
          "sentenceDe": "Weitere Auskünfte zu den Kurszeiten erhalten Sie täglich am Informationsschalter.",
          "sentenceEn": "You can obtain further information on course times daily at the information desk.",
          "options": [
            [
              "a",
              "origin / roots",
              "Origin is „die Herkunft“ (watch out: Her-kunft vs. Aus-kunft!).",
              "Achtung! „Herkunft“ = origin; „Auskunft“ = Info/Beratung!"
            ],
            [
              "b",
              "information / details",
              "Correct: „die Auskunft“ = factual information or help-desk inquiry answer.",
              "Richtig: „die Auskunft“ = Information, Antwort oder Info-Schalter."
            ],
            [
              "c",
              "exit / way out",
              "Exit is „der Ausgang“.",
              "Tür raus heißt „Ausgang“."
            ],
            [
              "d",
              "future / tomorrow",
              "Future is „die Zukunft“.",
              "Kommende Zeit heißt „Zukunft“."
            ]
          ],
          "correct": "b",
          "shortDe": "„die Auskunft“ = Information / Auskunftsschalter.",
          "shortEn": "“die Auskunft” = information / inquiry desk.",
          "tipDe": "Kenne die „-kunft“-Familie: Herkunft (origin), Zukunft (future), Auskunft (info), Unterkunft (lodging)!",
          "tipEn": "Master the `-kunft` words: Auskunft (info), Herkunft (origin), Zukunft (future), Unterkunft (lodging)!"
      }),
      petraItem({
          "num": 16,
          "id": "vpb2-16",
          "term": "die Einrichtung",
          "posDe": "Nomen",
          "sentenceDe": "Eine harmonische Einrichtung der Wohnung sorgt für mehr Ruhe nach der Arbeit.",
          "sentenceEn": "A harmonious furnishing/interior design of the apartment brings more calm after work.",
          "options": [
            [
              "a",
              "direction / route",
              "Direction is „die Richtung“.",
              "Weg heißt „Richtung“."
            ],
            [
              "b",
              "packing / luggage",
              "Luggage is „das Gepäck“.",
              "Koffer heißen „Gepäck“."
            ],
            [
              "c",
              "furnishing / facility",
              "Correct: „die Einrichtung“ = interior furnishing/decor OR an institution/facility.",
              "Richtig: „die Einrichtung“ = Möbel/Ausstattung ODER eine Institution."
            ],
            [
              "d",
              "invoice / bill",
              "Invoice is „die Rechnung“.",
              "Quittung heißt „Rechnung“."
            ]
          ],
          "correct": "c",
          "shortDe": "„die Einrichtung“ = Möbel & Dekor / institution.",
          "shortEn": "“die Einrichtung” = furnishing / facility.",
          "tipDe": "Aus Petra LV 2 „Raumberaterin“: „die Wohnung einrichten -> Einrichtung“.",
          "tipEn": "Means both “furnishing/interior” AND “facility/institution” (e.g. soziale Einrichtung)."
      }),
      petraItem({
          "num": 17,
          "id": "vpb2-17",
          "term": "die Veränderung",
          "posDe": "Nomen",
          "sentenceDe": "Seit dem Umzug gibt es viele positive Veränderungen in unserem Familienalltag.",
          "sentenceEn": "Since the move, there have been many positive changes in our everyday family life.",
          "options": [
            [
              "a",
              "change / alteration",
              "Correct: „die Veränderung“ = change, shift, or modification.",
              "Richtig: „die Veränderung“ = Wandel oder Umstellung."
            ],
            [
              "b",
              "prohibition / ban",
              "Ban is „das Verbot“.",
              "Regel heißt „Verbot“."
            ],
            [
              "c",
              "appointment / date",
              "Appointment is „die Verabredung“.",
              "Treffen heißt „Verabredung“."
            ],
            [
              "d",
              "responsibility / duty",
              "Responsibility is „die Verantwortung“.",
              "Pflicht heißt „Verantwortung“."
            ]
          ],
          "correct": "a",
          "shortDe": "„die Veränderung“ = Wandel / change.",
          "shortEn": "“die Veränderung” = change / shift.",
          "tipDe": "Von „verändern“ (to change).",
          "tipEn": "ver- + ändern -> Veränderung (change)."
      }),
      petraItem({
          "num": 18,
          "id": "vpb2-18",
          "term": "die Bewegung",
          "posDe": "Nomen",
          "sentenceDe": "Ärzte empfehlen tägliche Bewegung an der frischen Luft gegen Rückenschmerzen.",
          "sentenceEn": "Doctors recommend daily physical activity/movement in the fresh air for back pain.",
          "options": [
            [
              "a",
              "evaluation / grade",
              "Evaluation is „die Bewertung“.",
              "Urteil heißt „Bewertung“."
            ],
            [
              "b",
              "proof / evidence",
              "Proof is „der Beweis“.",
              "Nachweis heißt „Beweis“."
            ],
            [
              "c",
              "payment / fee",
              "Payment is „die Bezahlung“.",
              "Geld heißt „Bezahlung“."
            ],
            [
              "d",
              "movement / exercise",
              "Correct: „die Bewegung“ = physical movement, motion, or exercise.",
              "Richtig: „die Bewegung“ = körperliche Aktivität / sich bewegen."
            ]
          ],
          "correct": "d",
          "shortDe": "„die Bewegung“ = Sport / körperliche Aktivität / movement.",
          "shortEn": "“die Bewegung” = movement / physical exercise.",
          "tipDe": "Von „sich bewegen“ (to move / exercise).",
          "tipEn": "Very common in telc health articles!"
      }),
      petraItem({
          "num": 19,
          "id": "vpb2-19",
          "term": "die Reaktion",
          "posDe": "Nomen",
          "sentenceDe": "Die positive Reaktion der Chefin nahm der jungen Praktikantin sofort das Heimweh.",
          "sentenceEn": "The boss’s positive reaction immediately took away the young intern’s homesickness.",
          "options": [
            [
              "a",
              "government / rule",
              "Trap! „die Regierung“ = government; „die Reaktion“ = response/reaction!",
              "Achtung! „Regierung“ = government; „Reaktion“ = Antwort/Verhalten!"
            ],
            [
              "b",
              "response / reaction",
              "Correct: „die Reaktion“ = response or reaction to news/events.",
              "Richtig: „die Reaktion“ = Antwortverhalten auf etwas."
            ],
            [
              "c",
              "editorial / office",
              "Editorial office is „die Redaktion“.",
              "Zeitungsbüro heißt „Redaktion“."
            ],
            [
              "d",
              "repair / fix",
              "Repair is „die Reparatur“.",
              "Wartung heißt „Reparatur“."
            ]
          ],
          "correct": "b",
          "shortDe": "„die Reaktion“ = Antwort / response / reaction.",
          "shortEn": "“die Reaktion” = reaction / response.",
          "tipDe": "Merke: reAgieren -> Reaktion (response), reGieren -> Regierung (government)!",
          "tipEn": "Watch out for „Redaktion“ (editorial office) and „Regierung“ (government)!"
      }),
      petraItem({
          "num": 20,
          "id": "vpb2-20",
          "term": "zwingen",
          "posDe": "Verb",
          "sentenceDe": "Früher hat man linkshändige Kinder oft gezwungen, mit der rechten Hand zu schreiben.",
          "sentenceEn": "In the past, left-handed children were often forced to write with their right hand.",
          "options": [
            [
              "a",
              "to wink / blink",
              "Trap! „zwinkern“ = blink/wink; „zwingen“ = force!",
              "Achtung: „zwinkern“ = mit den Augen blinzeln; „zwingen“ = Druck machen!"
            ],
            [
              "b",
              "to persuade / urge",
              "Persuade is „überreden“.",
              "Bitten heißt „überreden“."
            ],
            [
              "c",
              "to force / compel",
              "Correct: „zwingen“ (zwang · hat gezwungen) = force someone to do something.",
              "Richtig: „zwingen“ = jemanden gegen seinen Willen zu etwas bringen."
            ],
            [
              "d",
              "to help / support",
              "Support is „unterstützen“.",
              "Helfen heißt „unterstützen“."
            ]
          ],
          "correct": "c",
          "shortDe": "„zwingen“ = jemanden verpflichten / to force.",
          "shortEn": "“zwingen” = to force / compel.",
          "tipDe": "Aus Petra LV 2 „Das machen wir mit links“: „gezwungen werden“.",
          "tipEn": "Irregular verb: zwingen · zwang · hat gezwungen!"
      }),
    ],
  },
  {
    id: "vocab-petra-03",
    orderNumber: 38,
    cefrLevel: 'B1',
    testType: 'petra_book',
    titleDe: "Petra-Buch 3 · Alltag, Gesundheit & Miteinander",
    titleEn: "Petra Book 3 · Everyday Life, Health & Habits",
    themeDe: "Heimweh, Gewohnheit, Erholung, Geduld, Höflichkeit, Betreuung, Verantwortung, genießen",
    themeEn: "Heimweh, Gewohnheit, Erholung, Geduld, Höflichkeit, Betreuung, Verantwortung, genießen",
    descriptionDe: "20 zentrale B1-Wörter zu Familie, Freizeit, Gesundheit und menschlichem Verhalten aus dem Petra-Buch.",
    descriptionEn: "20 essential B1 words on family, leisure, health, and social behavior from the Petra book.",
    recommendedMinutes: 12,
    passThreshold: 12,
    questions: [
      petraItem({
          "num": 1,
          "id": "vpb3-01",
          "term": "das Heimweh",
          "posDe": "Nomen",
          "sentenceDe": "Anfangs hatte die Praktikantin in Los Angeles großes Heimweh nach Leipzig.",
          "sentenceEn": "At first, the intern in Los Angeles felt very homesick for Leipzig.",
          "options": [
            [
              "a",
              "homesickness / longing",
              "Correct: „das Heimweh“ = feeling sad/homesick when far away from home.",
              "Richtig: „das Heimweh“ = Sehnsucht nach zu Hause."
            ],
            [
              "b",
              "headache / migraine",
              "Headache is „Kopfschmerzen“.",
              "Schmerz heißt „Kopfschmerzen“."
            ],
            [
              "c",
              "wanderlust / travel bug",
              "Exact opposite! „das Fernweh“ = wanderlust (desire to travel far)!",
              "Genau das Gegenteil! „Fernweh“ = Lust auf weite Reisen; „Heimweh“ = nach Hause wollen!"
            ],
            [
              "d",
              "nightmare / bad dream",
              "Nightmare is „der Albtraum“.",
              "Traum heißt „Albtraum“."
            ]
          ],
          "correct": "a",
          "shortDe": "„das Heimweh“ = Sehnsucht nach Hause / homesickness.",
          "shortEn": "“das Heimweh” = homesickness.",
          "tipDe": "Petra Test 1 (LV 2): „hatte ich großes Heimweh“ vs. „Fernweh“ (wanderlust)!",
          "tipEn": "Heim (home) + Weh (ache/pain) = homesickness!"
      }),
      petraItem({
          "num": 2,
          "id": "vpb3-02",
          "term": "die Gewohnheit",
          "posDe": "Nomen",
          "sentenceDe": "Aus alter Gewohnheit trinkt er jeden Morgen um sieben Uhr zuerst einen Kaffee.",
          "sentenceEn": "Out of old habit, he always drinks a coffee first at seven o’clock every morning.",
          "options": [
            [
              "a",
              "apartment / flat",
              "Trap! „die Wohnung“ = apartment; „die Gewohnheit“ = habit/routine!",
              "Achtung! „Wohnung“ = apartment; „Gewohnheit“ = tägliche Routine!"
            ],
            [
              "b",
              "habit / routine",
              "Correct: „die Gewohnheit“ = a regular habit or custom.",
              "Richtig: „die Gewohnheit“ = etwas, das man regelmäßig und automatisch tut."
            ],
            [
              "c",
              "reality / truth",
              "Truth is „die Wahrheit“.",
              "Fakt heißt „Wahrheit“."
            ],
            [
              "d",
              "salary / bonus",
              "Salary is „das Gehalt“.",
              "Geld heißt „Gehalt“."
            ]
          ],
          "correct": "b",
          "shortDe": "„die Gewohnheit“ = Routine / habit.",
          "shortEn": "“die Gewohnheit” = habit / routine.",
          "tipDe": "Wortfamilie: „gewohnt sein“ (used to), „sich gewöhnen an“ (get used to)!",
          "tipEn": "Comes from „gewohnt“ (accustomed), NOT „Wohnung“ (flat)!"
      }),
      petraItem({
          "num": 3,
          "id": "vpb3-03",
          "term": "die Erholung",
          "posDe": "Nomen",
          "sentenceDe": "Ein ruhiger Spaziergang im Wald bringt dem Körper echte Erholung nach einer langen Woche.",
          "sentenceEn": "A quiet walk in the woods brings the body real rest/recovery after a long week.",
          "options": [
            [
              "a",
              "cold / flu",
              "Trap! „die Erkältung“ = common cold; „die Erholung“ = rest/relaxation!",
              "Falle! „Erkältung“ = Schnupfen/Husten; „Erholung“ = Pause & Ruhe!"
            ],
            [
              "b",
              "repetition / review",
              "Repetition is „die Wiederholung“.",
              "Übung heißt „Wiederholung“."
            ],
            [
              "c",
              "explanation / note",
              "Explanation is „die Erklärung“.",
              "Hinweis heißt „Erklärung“."
            ],
            [
              "d",
              "rest / relaxation",
              "Correct: „die Erholung“ = rest, relaxation, or recovery.",
              "Richtig: „die Erholung“ = Entspannung / Regeneration nach Arbeit oder Krankheit."
            ]
          ],
          "correct": "d",
          "shortDe": "„die Erholung“ = Entspannung / rest / recovery.",
          "shortEn": "“die Erholung” = rest / relaxation / recovery.",
          "tipDe": "Aus „sich erholen“ (recover/relax) — verwechsle es nie mit „Erkältung“ (cold)!",
          "tipEn": "Common B1 pair: „Erholung“ (rest) vs. „Erkältung“ (cold) vs. „Wiederholung“ (repeat)!"
      }),
      petraItem({
          "num": 4,
          "id": "vpb3-04",
          "term": "die Geduld",
          "posDe": "Nomen",
          "sentenceDe": "Beim Erlernen einer Fremdsprache braucht man vor allem viel Zeit und Geduld.",
          "sentenceEn": "When learning a foreign language, you need plenty of time and patience above all.",
          "options": [
            [
              "a",
              "noise / racket",
              "Noise is „der Lärm“.",
              "Krach heißt „Lärm“."
            ],
            [
              "b",
              "guilt / blame",
              "Trap! „die Schuld“ = guilt/debt; „die Geduld“ = patience!",
              "Achtung! „Schuld“ = guilt; „Geduld“ = ruhiges Wartenkönnen!"
            ],
            [
              "c",
              "patience / calm",
              "Correct: „die Geduld“ = patience and staying calm while waiting or learning.",
              "Richtig: „die Geduld“ = Ruhe und Ausdauer beim Warten."
            ],
            [
              "d",
              "hurry / rush",
              "Hurry is „die Eile“.",
              "Hektik heißt „Eile“."
            ]
          ],
          "correct": "c",
          "shortDe": "„die Geduld“ = Ruhe beim Warten / patience.",
          "shortEn": "“die Geduld” = patience.",
          "tipDe": "Adjektiv: „geduldig“ (patient) vs. „ungeduldig“ (impatient)!",
          "tipEn": "Remember „Geduld“ (patience) vs. „Schuld“ (guilt/fault)!"
      }),
      petraItem({
          "num": 5,
          "id": "vpb3-05",
          "term": "die Höflichkeit",
          "posDe": "Nomen",
          "sentenceDe": "In manchen Situationen gilt die Anrede mit „Sie“ immer noch als Zeichen von Höflichkeit.",
          "sentenceEn": "In some situations, addressing someone with “Sie” is still considered a sign of politeness.",
          "options": [
            [
              "a",
              "politeness / courtesy",
              "Correct: „die Höflichkeit“ = politeness, courtesy, good manners.",
              "Richtig: „die Höflichkeit“ = freundliches und respektvolles Benehmen."
            ],
            [
              "b",
              "height / altitude",
              "Height is „die Höhe“.",
              "Größe heißt „Höhe“."
            ],
            [
              "c",
              "certainty / proof",
              "Certainty is „die Sicherheit“.",
              "Gewissheit heißt „Sicherheit“."
            ],
            [
              "d",
              "loneliness / solitude",
              "Loneliness is „die Einsamkeit“.",
              "Alleinsein heißt „Einsamkeit“."
            ]
          ],
          "correct": "a",
          "shortDe": "„die Höflichkeit“ = gutes Benehmen / politeness.",
          "shortEn": "“die Höflichkeit” = politeness / courtesy.",
          "tipDe": "Aus Petra LV 2 „Du oder Sie – das ist hier die Frage“!",
          "tipEn": "From „höflich“ (polite) vs. „unhöflich“ (rude)."
      }),
      petraItem({
          "num": 6,
          "id": "vpb3-06",
          "term": "die Umgangsformen",
          "posDe": "Nomen",
          "sentenceDe": "Gute Umgangsformen spielen sowohl im Privatleben als auch im Beruf eine große Rolle.",
          "sentenceEn": "Good manners/social etiquette play a big role both in private life and at work.",
          "options": [
            [
              "a",
              "clothing / outfits",
              "Outfits are „die Kleidung“.",
              "Anzüge heißen „Kleidung“."
            ],
            [
              "b",
              "manners / etiquette",
              "Correct: „die Umgangsformen“ (Plural) = social manners and polite etiquette.",
              "Richtig: „die Umgangsformen“ = Regeln des höflichen Miteinanders."
            ],
            [
              "c",
              "detours / bypasses",
              "Detours are „die Umleitungen“.",
              "Straßen heißen „Umleitungen“."
            ],
            [
              "d",
              "timetables / routes",
              "Timetables are „die Fahrpläne“.",
              "Pläne heißen „Fahrpläne“."
            ]
          ],
          "correct": "b",
          "shortDe": "„die Umgangsformen“ = höfliche Regeln / good manners.",
          "shortEn": "“die Umgangsformen” = manners / social etiquette.",
          "tipDe": "Wird fast immer im Plural verwendet („gute Umgangsformen“).",
          "tipEn": "Literally “forms of dealing with people” = manners / etiquette."
      }),
      petraItem({
          "num": 7,
          "id": "vpb3-07",
          "term": "die Schwierigkeit",
          "posDe": "Nomen",
          "sentenceDe": "Viele Linkshänder haben im Alltag kleine Schwierigkeiten mit Scheren oder Dosenöffnern.",
          "sentenceEn": "Many left-handers have small difficulties in everyday life with scissors or can openers.",
          "options": [
            [
              "a",
              "silence / quiet",
              "Silence is „die Stille“.",
              "Ruhe heißt „Stille“."
            ],
            [
              "b",
              "weight / heaviness",
              "Weight is „das Gewicht“.",
              "Masse heißt „Gewicht“."
            ],
            [
              "c",
              "speed / pace",
              "Speed is „die Geschwindigkeit“.",
              "Tempo heißt „Geschwindigkeit“."
            ],
            [
              "d",
              "difficulty / trouble",
              "Correct: „die Schwierigkeit“ = difficulty, problem, or obstacle.",
              "Richtig: „die Schwierigkeit“ = Problem / Hürde."
            ]
          ],
          "correct": "d",
          "shortDe": "„die Schwierigkeit“ = Problem / difficulty.",
          "shortEn": "“die Schwierigkeit” = difficulty / trouble.",
          "tipDe": "Von „schwierig“ (difficult) -> die Schwierigkeit (difficulty).",
          "tipEn": "Watch the ending: „Geschwindigkeit“ (speed) vs. „Schwierigkeit“ (difficulty)!"
      }),
      petraItem({
          "num": 8,
          "id": "vpb3-08",
          "term": "die Lebensqualität",
          "posDe": "Nomen",
          "sentenceDe": "Weniger Lärm und mehr Grünflächen erhöhen die Lebensqualität in Großstädten deutlich.",
          "sentenceEn": "Less noise and more green spaces clearly increase the quality of life in big cities.",
          "options": [
            [
              "a",
              "food supply / groceries",
              "Food is „die Lebensmittel“.",
              "Essen heißt „Lebensmittel“."
            ],
            [
              "b",
              "resume / life story",
              "Resume is „der Lebenslauf“.",
              "CV heißt „Lebenslauf“."
            ],
            [
              "c",
              "quality / standard of life",
              "Correct: „die Lebensqualität“ = quality of life / standard of daily wellbeing.",
              "Richtig: „die Lebensqualität“ = wie gut und angenehm man lebt."
            ],
            [
              "d",
              "cost of living / rent",
              "Cost of living is „Lebenshaltungskosten“.",
              "Preise heißen „Kosten“."
            ]
          ],
          "correct": "c",
          "shortDe": "„die Lebensqualität“ = quality of life.",
          "shortEn": "“die Lebensqualität” = quality of life.",
          "tipDe": "Verwandt aus Petra SB 1: „die Wohnqualität“ = quality of housing!",
          "tipEn": "Leben (life) + Qualität (quality)."
      }),
      petraItem({
          "num": 9,
          "id": "vpb3-09",
          "term": "die Wohnqualität",
          "posDe": "Nomen",
          "sentenceDe": "Seit der Eröffnung der lauten Bar hat sich die Wohnqualität im Haus verschlechtert.",
          "sentenceEn": "Since the opening of the noisy bar, the living/housing quality in the building has worsened.",
          "options": [
            [
              "a",
              "living / housing quality",
              "Correct: „die Wohnqualität“ = comfort and livability of an apartment or building.",
              "Richtig: „die Wohnqualität“ = Komfort und Ruhe beim Wohnen."
            ],
            [
              "b",
              "apartment size / area",
              "Size is „die Wohnfläche“.",
              "Quadratmeter heißt „Wohnfläche“."
            ],
            [
              "c",
              "deposit / rent fee",
              "Rent is „die Miete“.",
              "Zahlung heißt „Miete“."
            ],
            [
              "d",
              "furniture / kitchen",
              "Furniture is „die Möbel“.",
              "Tisch & Bett heißen „Möbel“."
            ]
          ],
          "correct": "a",
          "shortDe": "„die Wohnqualität“ = Komfort beim Wohnen / housing quality.",
          "shortEn": "“die Wohnqualität” = housing / living quality.",
          "tipDe": "Direkt aus Petra Test 1 (SB 1 Beschwerdebrief an Herrn Meyerhofer)!",
          "tipEn": "Wohnen (to live) + Qualität (quality)."
      }),
      petraItem({
          "num": 10,
          "id": "vpb3-10",
          "term": "die Nachhilfe",
          "posDe": "Nomen",
          "sentenceDe": "Erfahrene Studierende geben Schülern regelmäßig Nachhilfe in Mathematik und Englisch.",
          "sentenceEn": "Experienced university students regularly give school pupils tutoring in math and English.",
          "options": [
            [
              "a",
              "first aid / rescue",
              "First aid is „Erste Hilfe“.",
              "Notfall heißt „Erste Hilfe“."
            ],
            [
              "b",
              "tutoring / extra help",
              "Correct: „die Nachhilfe“ = private tutoring / extra academic help outside class.",
              "Richtig: „die Nachhilfe“ = zusätzlicher Einzelunterricht für Schüler."
            ],
            [
              "c",
              "night duty / care",
              "Night duty is „Nachtdienst“.",
              "Nachtschicht heißt „Nachtdienst“."
            ],
            [
              "d",
              "donation / charity",
              "Donation is „die Spende“.",
              "Geldgabe heißt „Spende“."
            ]
          ],
          "correct": "b",
          "shortDe": "„die Nachhilfe“ = privater Lernunterricht / tutoring.",
          "shortEn": "“die Nachhilfe” = tutoring / extra tuition.",
          "tipDe": "Kommt mehrfach in Petra LV 3 Anzeigen vor („Nachhilfe und studentische Jobs“).",
          "tipEn": "Verb expression: „Nachhilfe geben / nehmen“ = give / take tutoring."
      }),
      petraItem({
          "num": 11,
          "id": "vpb3-11",
          "term": "die Betreuung",
          "posDe": "Nomen",
          "sentenceDe": "Im Kindergarten ist eine liebevolle Betreuung kleiner Kinder rund um die Uhr gesichert.",
          "sentenceEn": "In the kindergarten, caring supervision/childcare for young children is ensured.",
          "options": [
            [
              "a",
              "betrayal / deceit",
              "Trap! „der Betrug“ = fraud/deceit; „die Betreuung“ = care/supervision!",
              "Achtung! „Betrug“ = fraud; „Betreuung“ = Pflege, Aufsicht oder Unterstützung!"
            ],
            [
              "b",
              "renovation / repair",
              "Renovation is „die Renovierung“.",
              "Umbau heißt „Renovierung“."
            ],
            [
              "c",
              "warning / caution",
              "Warning is „die Warnung“.",
              "Hinweis heißt „Warnung“."
            ],
            [
              "d",
              "care / supervision",
              "Correct: „die Betreuung“ = care, childcare, or personal support/supervision.",
              "Richtig: „die Betreuung“ = Versorgung, Aufsicht oder Begleitung."
            ]
          ],
          "correct": "d",
          "shortDe": "„die Betreuung“ = Aufsicht / Pflege / care & support.",
          "shortEn": "“die Betreuung” = care / supervision / support.",
          "tipDe": "Wichtig im Petra-Buch bei „Kinderbetreuung“ & „Kundenbetreuung“!",
          "tipEn": "From „betreuen“ (to look after/supervise). Never confuse with „Betrug“ (fraud)!"
      }),
      petraItem({
          "num": 12,
          "id": "vpb3-12",
          "term": "das Vertrauen",
          "posDe": "Nomen",
          "sentenceDe": "Gegenseitiges Vertrauen ist in einer guten Partnerschaft besonders wichtig.",
          "sentenceEn": "Mutual trust is especially important in a good partnership.",
          "options": [
            [
              "a",
              "trust / confidence",
              "Correct: „das Vertrauen“ = trust, faith, or confidence in someone.",
              "Richtig: „das Vertrauen“ = Glaube an die Zuverlässigkeit eines Menschen."
            ],
            [
              "b",
              "grief / sorrow",
              "Trap! „die Trauer“ = grief; „das Vertrauen“ = trust!",
              "Falle! „Trauer“ = sorrow/grief; „Vertrauen“ = fester Glaube an jemanden!"
            ],
            [
              "c",
              "doubt / worry",
              "Doubt is „der Zweifel“.",
              "Unsicherheit heißt „Zweifel“."
            ],
            [
              "d",
              "dream / wish",
              "Dream is „der Traum“.",
              "Schlafbild heißt „Traum“."
            ]
          ],
          "correct": "a",
          "shortDe": "„das Vertrauen“ = Verlässlichkeit / trust.",
          "shortEn": "“das Vertrauen” = trust / confidence.",
          "tipDe": "Verwechslungsgefahr: „die Trauer“ (grief) vs. „das Vertrauen“ (trust) vs. „sich trauen“ (dare)!",
          "tipEn": "Verb: „jemandem vertrauen (+ Dativ)“ = to trust someone!"
      }),
      petraItem({
          "num": 13,
          "id": "vpb3-13",
          "term": "die Verantwortung",
          "posDe": "Nomen",
          "sentenceDe": "Wer ein Haustier aufnimmt, übernimmt für viele Jahre große Verantwortung.",
          "sentenceEn": "Anyone who takes in a pet takes on great responsibility for many years.",
          "options": [
            [
              "a",
              "excuse / reason",
              "Excuse is „die Ausrede“.",
              "Grund heißt „Ausrede“."
            ],
            [
              "b",
              "reply / feedback",
              "Trap! „die Antwort“ = reply; „die Verantwortung“ = responsibility!",
              "Falle! „Antwort“ = answer; „Verantwortung“ = Pflicht / Zuständigkeit!"
            ],
            [
              "c",
              "responsibility / duty",
              "Correct: „die Verantwortung“ = responsibility or accountability.",
              "Richtig: „die Verantwortung“ = Pflicht, für Folgen einzustehen."
            ],
            [
              "d",
              "expectation / hope",
              "Expectation is „die Erwartung“.",
              "Hoffnung heißt „Erwartung“."
            ]
          ],
          "correct": "c",
          "shortDe": "„die Verantwortung“ = Zuständigkeit / responsibility.",
          "shortEn": "“die Verantwortung” = responsibility.",
          "tipDe": "Wichtige Verbindung: „Verantwortung übernehmen (für)“ = take responsibility!",
          "tipEn": "Collocation: „Verantwortung tragen / übernehmen“."
      }),
      petraItem({
          "num": 14,
          "id": "vpb3-14",
          "term": "die Sicherheit",
          "posDe": "Nomen",
          "sentenceDe": "Im Gebäude stand immer die Sicherheit und Ruhe aller Bewohner an erster Stelle.",
          "sentenceEn": "In the building, the safety and quiet of all residents always came first.",
          "options": [
            [
              "a",
              "certainty / habit",
              "Habit is „die Gewohnheit“.",
              "Routine heißt „Gewohnheit“."
            ],
            [
              "b",
              "safety / security",
              "Correct: „die Sicherheit“ = safety, security, or certainty.",
              "Richtig: „die Sicherheit“ = Schutz vor Gefahr (oder Gewissheit)."
            ],
            [
              "c",
              "silence / calm",
              "Silence is „die Ruhe“.",
              "Kein Lärm heißt „Ruhe“."
            ],
            [
              "d",
              "cleanliness / order",
              "Order is „die Ordnung“.",
              "Sauberkeit heißt „Ordnung“."
            ]
          ],
          "correct": "b",
          "shortDe": "„die Sicherheit“ = Schutz / safety / security.",
          "shortEn": "“die Sicherheit” = safety / security / certainty.",
          "tipDe": "Auch bekannt in der Redewendung: „mit Sicherheit“ = definitely / with certainty!",
          "tipEn": "From „sicher“ (safe/certain) -> „die Sicherheit“."
      }),
      petraItem({
          "num": 15,
          "id": "vpb3-15",
          "term": "genießen",
          "posDe": "Verb",
          "sentenceDe": "Am freien Wochenende möchten wir die Ruhe im Garten einfach in vollen Zügen genießen.",
          "sentenceEn": "On the free weekend, we simply want to enjoy the peace in the garden to the full.",
          "options": [
            [
              "a",
              "to recover / heal",
              "Recover is „genesen“ (watch: ge-nEsen vs. ge-nIEßen!).",
              "Falle! „genesen“ = gesund werden; „genießen“ = etwas schön finden!"
            ],
            [
              "b",
              "to sneeze / cough",
              "Sneeze is „niesen“.",
              "Schnupfen heißt „niesen“."
            ],
            [
              "c",
              "to force / press",
              "Force is „zwingen“.",
              "Druck machen heißt „zwingen“."
            ],
            [
              "d",
              "to enjoy / savor",
              "Correct: „genießen“ (genoss · hat genossen) = to enjoy, savor, relish.",
              "Richtig: „genießen“ = etwas Angenehmes mit Freude erleben."
            ]
          ],
          "correct": "d",
          "shortDe": "„genießen“ = Freude haben an / to enjoy.",
          "shortEn": "“genießen” = to enjoy / savor.",
          "tipDe": "Unregelmäßig: genießen · genoss · hat genossen!",
          "tipEn": "Irregular verb: genießen · genoss · hat genossen (similar sound to „niesen“ = sneeze!)."
      }),
      petraItem({
          "num": 16,
          "id": "vpb3-16",
          "term": "begleiten",
          "posDe": "Verb",
          "sentenceDe": "Darf ich dich heute Abend nach dem Sprachkurs noch ein Stück bis zum Bahnhof begleiten?",
          "sentenceEn": "May I accompany you a bit of the way to the station tonight after language class?",
          "options": [
            [
              "a",
              "to accompany / escort",
              "Correct: „begleiten“ = to go along with / accompany someone.",
              "Richtig: „begleiten“ = mit jemandem zusammen wohin gehen."
            ],
            [
              "b",
              "to pay / settle",
              "Pay is „begleichen / bezahlen“ (watch: be-gleichen vs. be-gleiten!).",
              "Achtung! „begleichen“ = Rechnung zahlen; „begleiten“ = mitgehen!"
            ],
            [
              "c",
              "to observe / watch",
              "Observe is „beobachten“.",
              "Zusehen heißt „beobachten“."
            ],
            [
              "d",
              "to greet / welcome",
              "Greet is „begrüßen“.",
              "Hallo sagen heißt „begrüßen“."
            ]
          ],
          "correct": "a",
          "shortDe": "„begleiten“ = mit jemandem gehen / to accompany.",
          "shortEn": "“begleiten” = to accompany / go with.",
          "tipDe": "Nomen dazu: „die Begleitung“ (company / escort).",
          "tipEn": "Don’t confuse „begleiten“ (accompany) with „begleichen“ (settle a bill)!"
      }),
      petraItem({
          "num": 17,
          "id": "vpb3-17",
          "term": "kennenlernen",
          "posDe": "Verb",
          "sentenceDe": "In Denver lernt die Studentin die spannende Arbeit eines Fernsehsenders kennen.",
          "sentenceEn": "In Denver, the student gets to know the exciting work of a TV station.",
          "options": [
            [
              "a",
              "to teach / instruct",
              "Teach is „unterrichten“.",
              "Lehren heißt „unterrichten“."
            ],
            [
              "b",
              "to memorize / study",
              "Study is „auswendig lernen“.",
              "Pauken heißt „auswendig lernen“."
            ],
            [
              "c",
              "to get to know / meet",
              "Correct: „kennenlernen“ (trennbar: lernt ... kennen) = meet or get to know for the first time.",
              "Richtig: „kennenlernen“ = neu kennen / erste Bekanntschaft machen."
            ],
            [
              "d",
              "to forget / overlook",
              "Forget is „vergessen“.",
              "Nicht wissen heißt „vergessen“."
            ]
          ],
          "correct": "c",
          "shortDe": "„kennenlernen“ = neu entdecken / get to know.",
          "shortEn": "“kennenlernen” = to get to know / meet.",
          "tipDe": "Trennbares Verb im Petra-Buch: „Ich habe viele nette Leute kennengelernt.“",
          "tipEn": "Separable! Notice the Petra sentence: „lernt ... kennen“."
      }),
      petraItem({
          "num": 18,
          "id": "vpb3-18",
          "term": "verbringen",
          "posDe": "Verb",
          "sentenceDe": "Unsere Familie möchte die Sommerferien in einem gemütlichen Ferienhaus am Meer verbringen.",
          "sentenceEn": "Our family would like to spend the summer holidays in a cozy holiday home by the sea.",
          "options": [
            [
              "a",
              "to deliver / ship",
              "Deliver is „überbringen / liefern“.",
              "Zustellen heißt „liefern“."
            ],
            [
              "b",
              "to spend / pass time",
              "Correct: „verbringen“ (verbrachte · verbracht) = spend time (NOT money!).",
              "Richtig: „verbringen“ = Zeit an einem Ort oder mit jemandem verleben."
            ],
            [
              "c",
              "to waste / spend cash",
              "Trap! Spend MONEY is „ausgeben“; spend TIME is „verbringen“!",
              "Falle! Geld = „ausgeben“, Zeit/Urlaub = „verbringen“!"
            ],
            [
              "d",
              "to cancel / delay",
              "Cancel is „absagen“.",
              "Stornieren heißt „absagen“."
            ]
          ],
          "correct": "b",
          "shortDe": "„verbringen“ = Zeit verleben / spend (time).",
          "shortEn": "“verbringen” = to spend (time / holidays).",
          "tipDe": "Goldene B1-Regel: Geld „ausgeben“, Zeit „verbringen“!",
          "tipEn": "Essential B1 rule: spend MONEY = ausgeben; spend TIME = verbringen!"
      }),
      petraItem({
          "num": 19,
          "id": "vpb3-19",
          "term": "abbauen",
          "posDe": "Verb",
          "sentenceDe": "Unser neuer Kurs hilft Erwachsenen dabei, ihre Angst vor schwierigen Texten abzubauen.",
          "sentenceEn": "Our new course helps adults reduce/overcome their fear of difficult texts.",
          "options": [
            [
              "a",
              "to construct / erect",
              "Exact opposite! „aufbauen“ = build up; „abbauen“ = dismantle/reduce!",
              "Gegenteil! „aufbauen“ = errichten; „abbauen“ = reduzieren / entfernen!"
            ],
            [
              "b",
              "to delay / prolong",
              "Delay is „verzögern“.",
              "Verschieben heißt „verzögern“."
            ],
            [
              "c",
              "to expand / enlarge",
              "Expand is „ausbauen“.",
              "Vergrößern heißt „ausbauen“."
            ],
            [
              "d",
              "to reduce / dismantle",
              "Correct: „abbauen“ = reduce (stress/fear) or dismantle/take down.",
              "Richtig: „abbauen“ = etwas langsam verringern (Stress, Angst) oder abmontieren."
            ]
          ],
          "correct": "d",
          "shortDe": "„abbauen“ = verringern / abmontieren / reduce.",
          "shortEn": "“abbauen” = to reduce / break down / dismantle.",
          "tipDe": "Petra LV 2 Titel: „Die Angst vor Buchstaben abbauen“.",
          "tipEn": "Notice „abbauen“ (reduce/take down) vs. „aufbauen“ (build up) vs. „ausbauen“ (expand)!"
      }),
      petraItem({
          "num": 20,
          "id": "vpb3-20",
          "term": "zuliebe",
          "posDe": "Präposition / Partikel",
          "sentenceDe": "Dem Kind zuliebe wartet die Mutter jeden Nachmittag geduldig am Bahnhof.",
          "sentenceEn": "For the child’s sake, the mother waits patiently at the station every afternoon.",
          "options": [
            [
              "a",
              "for the sake / benefit",
              "Correct: „jemandem zuliebe (+ Dativ)“ = out of love/consideration for someone; for someone’s sake.",
              "Richtig: „jemandem zuliebe“ = aus Liebe oder Rücksicht auf eine Person."
            ],
            [
              "b",
              "against wish / opposed",
              "Against is „gegen den Willen“.",
              "Gegenteil heißt „gegen“."
            ],
            [
              "c",
              "in secret / privately",
              "In secret is „heimlich“.",
              "Versteckt heißt „heimlich“."
            ],
            [
              "d",
              "instead of / rather",
              "Instead is „anstatt“.",
              "Stattdessen heißt „anstatt“."
            ]
          ],
          "correct": "a",
          "shortDe": "„(Dativ) + zuliebe“ = jemandem zuliebe / for someone’s sake.",
          "shortEn": "“zuliebe” = for the sake of (someone).",
          "tipDe": "Petra LV 2 Titel: „Dem Kind zuliebe in Kloten warten“ (steht NACH dem Nomen im Dativ!).",
          "tipEn": "Follows a Dative noun: „dir zuliebe“ = for your sake!"
      }),
    ],
  },
  {
    id: "vocab-petra-04",
    orderNumber: 39,
    cefrLevel: 'B1',
    testType: 'petra_book',
    titleDe: "Petra-Buch 4 · Briefe, Reklamation & Beratung",
    titleEn: "Petra Book 4 · Letters, Complaints & Advice",
    themeDe: "Beschwerde, Reklamation, Lieferung, Umtausch, Garantie, Rechnung, Ratschlag, Vorschlag",
    themeEn: "Beschwerde, Reklamation, Lieferung, Umtausch, Garantie, Rechnung, Ratschlag, Vorschlag",
    descriptionDe: "20 entscheidende Begriffe aus Kundenbriefen, E-Mails und Beschwerden (Lesen Teil 1, Sprachbausteine & Schreiben) im Petra-Buch.",
    descriptionEn: "20 key terms from letters, ads, and complaints (Lesen Teil 1, Grammar & Writing) in the Petra book.",
    recommendedMinutes: 12,
    passThreshold: 12,
    questions: [
      petraItem({
          "num": 1,
          "id": "vpb4-01",
          "term": "die Beschwerde",
          "posDe": "Nomen",
          "sentenceDe": "Frau Kühne schreibt eine formelle Beschwerde an den Vermieter wegen des Lärms.",
          "sentenceEn": "Ms. Kühne writes a formal complaint to the landlord because of the noise.",
          "options": [
            [
              "a",
              "complaint / grievance",
              "Correct: „die Beschwerde“ = formal complaint about a problem, noise, or poor service.",
              "Richtig: „die Beschwerde“ = Reklamation oder Protest wegen eines Missstands."
            ],
            [
              "b",
              "invitation / request",
              "Invitation is „die Einladung“.",
              "Fest heißt „Einladung“."
            ],
            [
              "c",
              "decision / verdict",
              "Decision is „die Entscheidung“.",
              "Urteil heißt „Entscheidung“."
            ],
            [
              "d",
              "agreement / treaty",
              "Agreement is „die Vereinbarung“.",
              "Abmachung heißt „Vereinbarung“."
            ]
          ],
          "correct": "a",
          "shortDe": "„die Beschwerde“ = Reklamation / formal complaint.",
          "shortEn": "“die Beschwerde” = complaint / grievance.",
          "tipDe": "Petra SB 1 Klassiker! Verb: „sich beschweren über (+ Akk.) / bei (+ Dat.)“.",
          "tipEn": "Top telc Writing & SB topic: „eine Beschwerde schreiben“."
      }),
      petraItem({
          "num": 2,
          "id": "vpb4-02",
          "term": "die Reklamation",
          "posDe": "Nomen",
          "sentenceDe": "Bei einer Reklamation sollten Sie immer den Kassenbon und das defekte Gerät mitbringen.",
          "sentenceEn": "When making a product complaint/claim, you should always bring the receipt and the faulty device.",
          "options": [
            [
              "a",
              "advertisement / flyer",
              "Trap! „die Reklame“ = advertisement; „die Reklamation“ = product complaint/claim!",
              "Riesige Falle! „Reklame“ = Werbung; „Reklamation“ = Beschwerde über defekte Ware!"
            ],
            [
              "b",
              "claim / product defect",
              "Correct: „die Reklamation“ = complaint about faulty or wrong goods/services.",
              "Richtig: „die Reklamation“ = Beanstandung wegen Mängeln an gekaufter Ware."
            ],
            [
              "c",
              "reservation / ticket",
              "Reservation is „die Reservierung“.",
              "Platz heißt „Reservierung“."
            ],
            [
              "d",
              "recommendation / tip",
              "Recommendation is „die Empfehlung“.",
              "Tipp heißt „Empfehlung“."
            ]
          ],
          "correct": "b",
          "shortDe": "„die Reklamation“ = Umtausch-Beschwerde / claim.",
          "shortEn": "“die Reklamation” = product complaint / claim.",
          "tipDe": "Falle! „Reklame“ = advertising, „Reklamation“ = customer complaint!",
          "tipEn": "Classic trap: „Reklame“ = advertising vs. „Reklamation“ = complaint/claim!"
      }),
      petraItem({
          "num": 3,
          "id": "vpb4-03",
          "term": "die Lieferung",
          "posDe": "Nomen",
          "sentenceDe": "Leider verzögert sich die Lieferung der bestellten Büromöbel um eine Woche.",
          "sentenceEn": "Unfortunately, the delivery of the ordered office furniture is delayed by one week.",
          "options": [
            [
              "a",
              "order / booking",
              "Order is „die Bestellung“.",
              "Auftrag heißt „Bestellung“."
            ],
            [
              "b",
              "factory / plant",
              "Factory is „die Fabrik“.",
              "Werk heißt „Fabrik“."
            ],
            [
              "c",
              "delivery / shipment",
              "Correct: „die Lieferung“ = delivery or shipment of goods.",
              "Richtig: „die Lieferung“ = Zustellung oder Sendung bestellter Waren."
            ],
            [
              "d",
              "invoice / payment",
              "Invoice is „die Rechnung“.",
              "Zahlung heißt „Rechnung“."
            ]
          ],
          "correct": "c",
          "shortDe": "„die Lieferung“ = Zustellung von Ware / delivery.",
          "shortEn": "“die Lieferung” = delivery / shipment.",
          "tipDe": "Verb: „liefern“ (deliver); „die Lieferzeit“ (delivery time).",
          "tipEn": "From „liefern“ (to deliver) -> „die Lieferung“."
      }),
      petraItem({
          "num": 4,
          "id": "vpb4-04",
          "term": "der Umtausch",
          "posDe": "Nomen",
          "sentenceDe": "Der Pullover passt nicht, deshalb ist ein Umtausch innerhalb von 14 Tagen möglich.",
          "sentenceEn": "The sweater does not fit, so an exchange is possible within 14 days.",
          "options": [
            [
              "a",
              "repair / service",
              "Repair is „die Reparatur“.",
              "Wartung heißt „Reparatur“."
            ],
            [
              "b",
              "delivery / shipping",
              "Shipping is „der Versand“.",
              "Paket heißt „Versand“."
            ],
            [
              "c",
              "receipt / check",
              "Receipt is „die Quittung“.",
              "Beleg heißt „Quittung“."
            ],
            [
              "d",
              "exchange / return",
              "Correct: „der Umtausch“ = exchanging purchased goods for another item or size.",
              "Richtig: „der Umtausch“ = Zurückgeben oder Tauschen gekaufter Ware."
            ]
          ],
          "correct": "d",
          "shortDe": "„der Umtausch“ = Tausch im Geschäft / exchange.",
          "shortEn": "“der Umtausch” = exchange / replacement.",
          "tipDe": "Verb: „umtauschen“ (exchange an item at a shop).",
          "tipEn": "Frequent shopping & complaint word: „vom Umtausch ausgeschlossen“ (non-exchangeable)!"
      }),
      petraItem({
          "num": 5,
          "id": "vpb4-05",
          "term": "die Garantie",
          "posDe": "Nomen",
          "sentenceDe": "Auf dieses neue Laptop erhalten Sie vom Hersteller volle zwei Jahre Garantie.",
          "sentenceEn": "On this new laptop you receive a full two-year warranty from the manufacturer.",
          "options": [
            [
              "a",
              "warranty / guarantee",
              "Correct: „die Garantie“ = manufacturer/seller warranty covering defects.",
              "Richtig: „die Garantie“ = Zusage, dass ein Gerät kostenlos repariert wird."
            ],
            [
              "b",
              "tax / customs fee",
              "Tax is „die Steuer“.",
              "Abgabe heißt „Steuer“."
            ],
            [
              "c",
              "discount / voucher",
              "Discount is „der Rabatt“.",
              "Nachlass heißt „Rabatt“."
            ],
            [
              "d",
              "insurance / policy",
              "Insurance is „die Versicherung“.",
              "Schutz heißt „Versicherung“."
            ]
          ],
          "correct": "a",
          "shortDe": "„die Garantie“ = Gewährleistung / warranty.",
          "shortEn": "“die Garantie” = warranty / guarantee.",
          "tipDe": "„Garantie geben / haben“ — sehr häufig in Beschwerdebriefen!",
          "tipEn": "Cognate with English “guarantee / warranty”."
      }),
      petraItem({
          "num": 6,
          "id": "vpb4-06",
          "term": "der Ersatz",
          "posDe": "Nomen",
          "sentenceDe": "Da der Drucker nicht mehr funktioniert, schickt die Firma kostenlosen Ersatz.",
          "sentenceEn": "Since the printer no longer works, the company sends a free replacement.",
          "options": [
            [
              "a",
              "damage / defect",
              "Damage is „der Schaden“.",
              "Defekt heißt „Schaden“."
            ],
            [
              "b",
              "replacement / backup",
              "Correct: „der Ersatz“ = replacement item, spare part, or substitute.",
              "Richtig: „der Ersatz“ = neuer Gegenstand oder Ausgleich für etwas Defektes."
            ],
            [
              "c",
              "discount / refund",
              "Refund is „die Erstattung“.",
              "Geld zurück heißt „Erstattung“."
            ],
            [
              "d",
              "manual / booklet",
              "Manual is „die Anleitung“.",
              "Heft heißt „Anleitung“."
            ]
          ],
          "correct": "b",
          "shortDe": "„der Ersatz“ = Austauschprodukt / replacement.",
          "shortEn": "“der Ersatz” = replacement / substitute.",
          "tipDe": "Wichtige Wörter: „das Ersatzteil“ (spare part), „der Schadenersatz“ (compensation)!",
          "tipEn": "Verb: „ersetzen“ (to replace) -> „der Ersatz“."
      }),
      petraItem({
          "num": 7,
          "id": "vpb4-07",
          "term": "der Gutschein",
          "posDe": "Nomen",
          "sentenceDe": "Als Entschädigung für die lange Wartezeit bot das Reisebüro einen Gutschein an.",
          "sentenceEn": "As compensation for the long wait, the travel agency offered a voucher.",
          "options": [
            [
              "a",
              "banknote / bill",
              "Trap! „der Geldschein“ = banknote; „der Gutschein“ = voucher/gift card!",
              "Achtung! „Schein“ ist nicht immer Geld — „Gut-schein“ = Voucher/Coupon!"
            ],
            [
              "b",
              "fine / penalty",
              "Fine is „das Bußgeld“.",
              "Strafe heißt „Bußgeld“."
            ],
            [
              "c",
              "voucher / coupon",
              "Correct: „der Gutschein“ = gift voucher, coupon, or credit note.",
              "Richtig: „der Gutschein“ = Wertcoupon zum Einlösen beim nächsten Einkauf."
            ],
            [
              "d",
              "passport / license",
              "Passport is „der Reisepass“.",
              "Ausweis heißt „Reisepass“."
            ]
          ],
          "correct": "c",
          "shortDe": "„der Gutschein“ = Coupon / voucher / gift card.",
          "shortEn": "“der Gutschein” = voucher / gift certificate.",
          "tipDe": "Sehr beliebt in Petra Schreiben-Aufgaben: „einen Gutschein als Entschädigung“!",
          "tipEn": "Gut (good/credit) + Schein (slip) = voucher / gift card."
      }),
      petraItem({
          "num": 8,
          "id": "vpb4-08",
          "term": "die Rechnung",
          "posDe": "Nomen",
          "sentenceDe": "Bitte überweisen Sie den Betrag auf der Rechnung innerhalb von zwei Wochen.",
          "sentenceEn": "Please transfer the amount on the invoice within two weeks.",
          "options": [
            [
              "a",
              "invoice / bill",
              "Correct: „die Rechnung“ = invoice or restaurant bill.",
              "Richtig: „die Rechnung“ = Zahlungsaufforderung (oder im Restaurant: „Die Rechnung, bitte!“)."
            ],
            [
              "b",
              "warning / fine",
              "Warning is „die Mahnung“.",
              "Erinnerung heißt „Mahnung“."
            ],
            [
              "c",
              "package / parcel",
              "Parcel is „das Paket“.",
              "Karton heißt „Paket“."
            ],
            [
              "d",
              "address / label",
              "Address is „die Anschrift“.",
              "Adresse heißt „Anschrift“."
            ]
          ],
          "correct": "a",
          "shortDe": "„die Rechnung“ = Zahlungsbeleg / invoice / bill.",
          "shortEn": "“die Rechnung” = invoice / bill.",
          "tipDe": "Wichtiger Unterschied: „die Rechnung“ (bill to pay) vs. „die Quittung“ (receipt paid).",
          "tipEn": "Used both for invoices („Rechnung bezahlen“) and restaurant checks!"
      }),
      petraItem({
          "num": 9,
          "id": "vpb4-09",
          "term": "der Kundendienst",
          "posDe": "Nomen",
          "sentenceDe": "Bei technischen Problemen erreichen Sie unseren Kundendienst montags bis freitags telefonisch.",
          "sentenceEn": "For technical problems, you can reach our customer service by phone Monday to Friday.",
          "options": [
            [
              "a",
              "checkout / cashier",
              "Checkout is „die Kasse“.",
              "Zahlstelle heißt „Kasse“."
            ],
            [
              "b",
              "parking / garage",
              "Parking is „der Parkplatz“.",
              "Stellplatz heißt „Parkplatz“."
            ],
            [
              "c",
              "security / patrol",
              "Security is „der Sicherheitsdienst“.",
              "Schutz heißt „Sicherheitsdienst“."
            ],
            [
              "d",
              "support / client help",
              "Correct: „der Kundendienst“ = customer service / after-sales support.",
              "Richtig: „der Kundendienst“ = Serviceabteilung für Fragen und Hilfe."
            ]
          ],
          "correct": "d",
          "shortDe": "„der Kundendienst“ = Kundenservice / customer service.",
          "shortEn": "“der Kundendienst” = customer service.",
          "tipDe": "Kunde (customer) + Dienst (service) — direkt aus Petra LV 3!",
          "tipEn": "Synonym in ads: „der Kundenservice“."
      }),
      petraItem({
          "num": 10,
          "id": "vpb4-10",
          "term": "die Reparatur",
          "posDe": "Nomen",
          "sentenceDe": "Die Reparatur der defekten Heizung dauerte wegen fehlender Ersatzteile drei Tage.",
          "sentenceEn": "The repair of the broken heating system took three days due to missing spare parts.",
          "options": [
            [
              "a",
              "cleaning / sweep",
              "Cleaning is „die Reinigung“.",
              "Putzen heißt „Reinigung“."
            ],
            [
              "b",
              "repair / fixing",
              "Correct: „die Reparatur“ = repair or fixing of something broken.",
              "Richtig: „die Reparatur“ = Behebung eines Schadens oder Defekts."
            ],
            [
              "c",
              "return / refund",
              "Return is „die Rückgabe“.",
              "Zurück heißt „Rückgabe“."
            ],
            [
              "d",
              "rental / leasing",
              "Rental is „die Vermietung“.",
              "Miete heißt „Vermietung“."
            ]
          ],
          "correct": "b",
          "shortDe": "„die Reparatur“ = Instandsetzung / repair.",
          "shortEn": "“die Reparatur” = repair / fixing.",
          "tipDe": "Verb: „reparieren“ (to repair). Im Petra-Buch oft in Handwerker-Texten!",
          "tipEn": "From „reparieren“ (to repair)."
      }),
      petraItem({
          "num": 11,
          "id": "vpb4-11",
          "term": "die Filiale",
          "posDe": "Nomen",
          "sentenceDe": "Nächsten Monat eröffnet die Bäckerei eine neue Filiale direkt am Hauptbahnhof.",
          "sentenceEn": "Next month, the bakery is opening a new branch store right at the main station.",
          "options": [
            [
              "a",
              "branch / store location",
              "Correct: „die Filiale“ = local branch of a bank, shop, or chain.",
              "Richtig: „die Filiale“ = Zweigstelle einer Bank, Post oder eines Geschäfts."
            ],
            [
              "b",
              "headquarters / office",
              "Headquarters is „die Zentrale“.",
              "Hauptbüro heißt „Zentrale“."
            ],
            [
              "c",
              "warehouse / depot",
              "Warehouse is „das Lagerhaus“.",
              "Halle heißt „Lagerhaus“."
            ],
            [
              "d",
              "apartment / studio",
              "Studio is „die Wohnung“.",
              "Zimmer heißt „Wohnung“."
            ]
          ],
          "correct": "a",
          "shortDe": "„die Filiale“ = Zweigstelle / branch store.",
          "shortEn": "“die Filiale” = branch (of a shop/bank).",
          "tipDe": "Häufig in Bank-, Post- und Supermarkt-Texten im Petra-Buch!",
          "tipEn": "Contrast: „die Zentrale“ (head office) vs. „die Filiale“ (local branch)."
      }),
      petraItem({
          "num": 12,
          "id": "vpb4-12",
          "term": "die Werbung",
          "posDe": "Nomen",
          "sentenceDe": "In der Fernsehwerbung wird leider oft mit unrealistischen Versprechen gearbeitet.",
          "sentenceEn": "In television advertising, unrealistic promises are unfortunately often used.",
          "options": [
            [
              "a",
              "application / CV",
              "Trap! „die Be-werbung“ = job application; „die Werbung“ = advertising!",
              "Achtung! „BEwerbung“ = application; „Werbung“ = Reklame/Marketing!"
            ],
            [
              "b",
              "evaluation / grade",
              "Evaluation is „die Bewertung“.",
              "Note heißt „Bewertung“."
            ],
            [
              "c",
              "advertising / ads",
              "Correct: „die Werbung“ = advertising, commercials, or publicity.",
              "Richtig: „die Werbung“ = Reklame in TV, Radio oder Zeitung."
            ],
            [
              "d",
              "warning / caution",
              "Warning is „die Warnung“.",
              "Alarm heißt „Warnung“."
            ]
          ],
          "correct": "c",
          "shortDe": "„die Werbung“ = Reklame / advertising.",
          "shortEn": "“die Werbung” = advertising / commercial.",
          "tipDe": "Petra Test 1 (LV 2): „in der Fernsehwerbung“ — verwechsle es nicht mit „Bewerbung“!",
          "tipEn": "Essential B1 pair: „Werbung“ (ads) vs. „Bewerbung“ (job application)!"
      }),
      petraItem({
          "num": 13,
          "id": "vpb4-13",
          "term": "die Auswahl",
          "posDe": "Nomen",
          "sentenceDe": "Das neue Geschäft überzeugt vor allem durch eine große Auswahl an frischem Obst.",
          "sentenceEn": "The new store impresses above all with a wide selection of fresh fruit.",
          "options": [
            [
              "a",
              "exit / way out",
              "Exit is „der Ausgang“.",
              "Tür heißt „Ausgang“."
            ],
            [
              "b",
              "election / vote",
              "Election is „die Wahl“.",
              "Abstimmung heißt „Wahl“."
            ],
            [
              "c",
              "expense / charge",
              "Expense is „die Ausgabe“.",
              "Kosten heißen „Ausgabe“."
            ],
            [
              "d",
              "selection / choice",
              "Correct: „die Auswahl“ = range, assortment, or selection to choose from.",
              "Richtig: „die Auswahl“ = Sortiment oder Möglichkeit zu wählen."
            ]
          ],
          "correct": "d",
          "shortDe": "„die Auswahl“ = Sortiment / selection / range.",
          "shortEn": "“die Auswahl” = selection / choice / range.",
          "tipDe": "Kommt in Petra LV 2 & LV 3 oft vor: „eine große Auswahl haben“.",
          "tipEn": "From „auswählen“ (to select/choose)."
      }),
      petraItem({
          "num": 14,
          "id": "vpb4-14",
          "term": "die Anfrage",
          "posDe": "Nomen",
          "sentenceDe": "Vielen Dank für Ihre freundliche Anfrage zu unseren Sprachkursen im September.",
          "sentenceEn": "Thank you very much for your kind inquiry about our language courses in September.",
          "options": [
            [
              "a",
              "application / form",
              "Form is „der Antrag“.",
              "Formular heißt „Antrag“."
            ],
            [
              "b",
              "inquiry / request",
              "Correct: „die Anfrage“ = inquiry / question asking for info or a quote.",
              "Richtig: „die Anfrage“ = höfliche Bitte um Auskunft oder ein Angebot."
            ],
            [
              "c",
              "announcement / news",
              "Announcement is „die Ansage“.",
              "Durchsage heißt „Ansage“."
            ],
            [
              "d",
              "complaint / blame",
              "Complaint is „die Beschwerde“.",
              "Kritik heißt „Beschwerde“."
            ]
          ],
          "correct": "b",
          "shortDe": "„die Anfrage“ = Bitte um Information / inquiry.",
          "shortEn": "“die Anfrage” = inquiry / request.",
          "tipDe": "E-Mail-Start im Petra-Buch: „Vielen Dank für Ihre Anfrage“!",
          "tipEn": "From „anfragen“ (to inquire) — not „Antrag“ (formal application)!"
      }),
      petraItem({
          "num": 15,
          "id": "vpb4-15",
          "term": "die Empfehlung",
          "posDe": "Nomen",
          "sentenceDe": "Auf Empfehlung einer guten Kollegin hat er sich für diesen Deutschkurs angemeldet.",
          "sentenceEn": "On the recommendation of a good colleague, he signed up for this German course.",
          "options": [
            [
              "a",
              "recommendation / tip",
              "Correct: „die Empfehlung“ = recommendation or positive suggestion.",
              "Richtig: „die Empfehlung“ = guter Rat oder Hinweis auf etwas Bewährtes."
            ],
            [
              "b",
              "reception / welcome",
              "Reception is „der Empfang“.",
              "Eingang heißt „Empfang“."
            ],
            [
              "c",
              "receipt / invoice",
              "Receipt is „die Quittung“.",
              "Beleg heißt „Quittung“."
            ],
            [
              "d",
              "distance / route",
              "Distance is „die Entfernung“.",
              "Strecke heißt „Entfernung“."
            ]
          ],
          "correct": "a",
          "shortDe": "„die Empfehlung“ = guter Tipp / recommendation.",
          "shortEn": "“die Empfehlung” = recommendation.",
          "tipDe": "Verb: „empfehlen“ (recommend) -> „auf Empfehlung von...“.",
          "tipEn": "Don’t mix up „Empfehlung“ (recommendation) with „Entfernung“ (distance)!"
      }),
      petraItem({
          "num": 16,
          "id": "vpb4-16",
          "term": "die Unterstützung",
          "posDe": "Nomen",
          "sentenceDe": "Ohne die finanzielle Unterstützung ihrer Eltern wäre das Auslandsjahr schwer gewesen.",
          "sentenceEn": "Without the financial support of her parents, the year abroad would have been difficult.",
          "options": [
            [
              "a",
              "interruption / break",
              "Interruption is „die Unterbrechung“.",
              "Pause heißt „Unterbrechung“."
            ],
            [
              "b",
              "accommodation / stay",
              "Accommodation is „die Unterkunft“.",
              "Zimmer heißt „Unterkunft“."
            ],
            [
              "c",
              "support / assistance",
              "Correct: „die Unterstützung“ = help, backing, or financial support.",
              "Richtig: „die Unterstützung“ = Hilfe oder Beistand."
            ],
            [
              "d",
              "signature / approval",
              "Signature is „die Unterschrift“.",
              "Name heißt „Unterschrift“."
            ]
          ],
          "correct": "c",
          "shortDe": "„die Unterstützung“ = Hilfe / Beistand / support.",
          "shortEn": "“die Unterstützung” = support / assistance.",
          "tipDe": "Verb: „jemanden unterstützen (+ Akk.)“ = to support someone.",
          "tipEn": "Notice all 4 words start with „Unter-“ — learn „Unterstützung“ = support!"
      }),
      petraItem({
          "num": 17,
          "id": "vpb4-17",
          "term": "der Vorschlag",
          "posDe": "Nomen",
          "sentenceDe": "Dein Vorschlag, uns schon am Vormittag im Café zu treffen, gefällt mir sehr gut.",
          "sentenceEn": "I really like your suggestion of meeting at the café in the morning.",
          "options": [
            [
              "a",
              "rule / regulation",
              "Trap! „die Vorschrift“ = rule/regulation; „der Vorschlag“ = suggestion!",
              "Falle! „Vorschrift“ = strict rule; „Vorschlag“ = nette Idee!"
            ],
            [
              "b",
              "advance / upfront",
              "Advance payment is „der Vorschuss“.",
              "Anzahlung heißt „Vorschuss“."
            ],
            [
              "c",
              "preview / forecast",
              "Preview is „die Vorschau“.",
              "Ausblick heißt „Vorschau“."
            ],
            [
              "d",
              "suggestion / proposal",
              "Correct: „der Vorschlag“ = suggestion, idea, or proposal.",
              "Richtig: „der Vorschlag“ = Idee oder Plan, den man vorschlägt."
            ]
          ],
          "correct": "d",
          "shortDe": "„der Vorschlag“ = Idee / suggestion / proposal.",
          "shortEn": "“der Vorschlag” = suggestion / proposal.",
          "tipDe": "Standard im Petra-Brief: „Ich habe einen Vorschlag: ...“.",
          "tipEn": "From „vorschlagen“ (suggest). Plural: „die Vorschläge“."
      }),
      petraItem({
          "num": 18,
          "id": "vpb4-18",
          "term": "das Gegenteil",
          "posDe": "Nomen",
          "sentenceDe": "Er ist überhaupt nicht unfreundlich – ganz im Gegenteil, er hilft immer sofort.",
          "sentenceEn": "He is not unfriendly at all — quite the opposite, he always helps right away.",
          "options": [
            [
              "a",
              "background / context",
              "Background is „der Hintergrund“.",
              "Kontext heißt „Hintergrund“."
            ],
            [
              "b",
              "opposite / contrary",
              "Correct: „das Gegenteil“ = the exact opposite (`im Gegenteil` = on the contrary).",
              "Richtig: „das Gegenteil“ = genau das andere Extrem (`ganz im Gegenteil`)."
            ],
            [
              "c",
              "the present / today",
              "Present is „die Gegenwart“.",
              "Jetzt heißt „Gegenwart“."
            ],
            [
              "d",
              "neighborhood / area",
              "Neighborhood is „die Gegend“.",
              "Ort heißt „Gegend“."
            ]
          ],
          "correct": "b",
          "shortDe": "„das Gegenteil“ = (im Gegenteil) / exact opposite.",
          "shortEn": "“das Gegenteil” = exact opposite / contrary.",
          "tipDe": "Feste Wendung im HV & LV: „Ganz im Gegenteil!“ = Quite the contrary!",
          "tipEn": "Always check for „im Gegenteil“ in Richtig/Falsch listening distractors!"
      }),
      petraItem({
          "num": 19,
          "id": "vpb4-19",
          "term": "der Gegensatz",
          "posDe": "Nomen",
          "sentenceDe": "Im Gegensatz zum letzten Sommer blieb das Wetter dieses Jahr deutlich kühler.",
          "sentenceEn": "In contrast to last summer, the weather stayed noticeably cooler this year.",
          "options": [
            [
              "a",
              "contrast / difference",
              "Correct: „der Gegensatz“ = contrast or stark difference (`im Gegensatz zu` = in contrast to).",
              "Richtig: „der Gegensatz“ = starker Unterschied (`im Gegensatz zu`)."
            ],
            [
              "b",
              "agreement / treaty",
              "Agreement is „die Einigung“.",
              "Konsens heißt „Einigung“."
            ],
            [
              "c",
              "present time / era",
              "Present is „die Gegenwart“.",
              "Heute heißt „Gegenwart“."
            ],
            [
              "d",
              "luggage / baggage",
              "Luggage is „das Gepäck“.",
              "Taschen heißen „Gepäck“."
            ]
          ],
          "correct": "a",
          "shortDe": "„der Gegensatz“ = (im Gegensatz zu) / contrast.",
          "shortEn": "“der Gegensatz” = contrast / difference.",
          "tipDe": "Wichtige Präpositionalphrase in Petra SB & LV: „im Gegensatz zu (+ Dativ)“!",
          "tipEn": "Compare: „im Gegenteil“ (on the contrary) vs. „im Gegensatz zu“ (in contrast to)!"
      }),
      petraItem({
          "num": 20,
          "id": "vpb4-20",
          "term": "der Ratschlag",
          "posDe": "Nomen",
          "sentenceDe": "Vielen Dank für deine hilfreichen Ratschläge zum Vorstellungsgespräch.",
          "sentenceEn": "Thank you very much for your helpful pieces of advice for the job interview.",
          "options": [
            [
              "a",
              "city hall / council",
              "City hall is „das Rathaus“.",
              "Gebäude heißt „Rathaus“."
            ],
            [
              "b",
              "puzzle / mystery",
              "Puzzle is „das Rätsel“.",
              "Frage heißt „Rätsel“."
            ],
            [
              "c",
              "advice / recommendation",
              "Correct: „der Ratschlag“ (Plural: die Ratschläge) = piece of advice / counsel.",
              "Richtig: „der Ratschlag“ = guter Tipp oder hilfreicher Rat."
            ],
            [
              "d",
              "discount / bargain",
              "Discount is „der Rabatt“.",
              "Preisnachlass heißt „Rabatt“."
            ]
          ],
          "correct": "c",
          "shortDe": "„der Ratschlag“ = hilfreicher Rat / piece of advice.",
          "shortEn": "“der Ratschlag” = advice / counsel.",
          "tipDe": "Wichtig für Petra Schreiben & Sprechen: „einen Ratschlag geben“!",
          "tipEn": "Plural: die Ratschläge (not *Ratschlägen in nominative)."
      }),
    ],
  },
  {
    id: "vocab-petra-05",
    orderNumber: 40,
    cefrLevel: 'B1',
    testType: 'petra_book',
    titleDe: "Petra-Buch 5 · Reisen, Veranstaltungen & Adverbien",
    titleEn: "Petra Book 5 · Travel, Events & Key Modifiers",
    themeDe: "Aufenthalt, Unterkunft, Verpflegung, Ausflug, Ermäßigung, ausdrücklich, zahlreich, gemütlich",
    themeEn: "Aufenthalt, Unterkunft, Verpflegung, Ausflug, Ermäßigung, ausdrücklich, zahlreich, gemütlich",
    descriptionDe: "20 wichtige Reise-, Veranstaltungs- und Prüfwörter aus den Petra-Hörtexten (HV 1–3) und Anzeigen (LV 3).",
    descriptionEn: "20 high-yield travel, event, and modifier words from Petra Listening (HV 1–3) and Classified Ads (LV 3).",
    recommendedMinutes: 12,
    passThreshold: 12,
    questions: [
      petraItem({
          "num": 1,
          "id": "vpb5-01",
          "term": "der Aufenthalt",
          "posDe": "Nomen",
          "sentenceDe": "Während meines vierwöchigen Aufenthalts in Wien habe ich viele Museen besucht.",
          "sentenceEn": "During my four-week stay in Vienna, I visited many museums.",
          "options": [
            [
              "a",
              "stay / visit period",
              "Correct: „der Aufenthalt“ = stay or temporary residence at a place.",
              "Richtig: „der Aufenthalt“ = Zeit, die man an einem Ort verbringt."
            ],
            [
              "b",
              "departure / takeoff",
              "Departure is „die Abreise“.",
              "Abfahrt heißt „Abreise“."
            ],
            [
              "c",
              "luggage / suitcase",
              "Luggage is „das Gepäck“.",
              "Koffer heißt „Gepäck“."
            ],
            [
              "d",
              "entrance / doorway",
              "Entrance is „der Eingang“.",
              "Tür heißt „Eingang“."
            ]
          ],
          "correct": "a",
          "shortDe": "„der Aufenthalt“ = Verweildauer / stay.",
          "shortEn": "“der Aufenthalt” = stay / sojourn.",
          "tipDe": "Verb: „sich aufhalten“ (stay/spend time). „Aufenthaltsort“ = place of stay.",
          "tipEn": "Very common in travel ads & letters: „angenehmer Aufenthalt“ = pleasant stay!"
      }),
      petraItem({
          "num": 2,
          "id": "vpb5-02",
          "term": "die Unterkunft",
          "posDe": "Nomen",
          "sentenceDe": "Im Reisepreis ist eine gemütliche Unterkunft mit Frühstück schon enthalten.",
          "sentenceEn": "A cozy accommodation with breakfast is already included in the travel price.",
          "options": [
            [
              "a",
              "information / desk",
              "Trap! „die Auskunft“ = information; „die Unterkunft“ = lodging/accommodation!",
              "Falle! „Auskunft“ = Info; „Unterkunft“ = Hotel, Pension oder Zimmer!"
            ],
            [
              "b",
              "lodging / accommodation",
              "Correct: „die Unterkunft“ = place to stay / accommodation (hotel, hostel, flat).",
              "Richtig: „die Unterkunft“ = Übernachtungsmöglichkeit auf Reisen."
            ],
            [
              "c",
              "entertainment / show",
              "Entertainment is „die Unterhaltung“.",
              "Spaß heißt „Unterhaltung“."
            ],
            [
              "d",
              "subway / underground",
              "Subway is „die U-Bahn“.",
              "Bahn heißt „U-Bahn“."
            ]
          ],
          "correct": "b",
          "shortDe": "„die Unterkunft“ = Übernachtungsort / accommodation.",
          "shortEn": "“die Unterkunft” = accommodation / lodging.",
          "tipDe": "Auskunft (info) vs. Unterkunft (lodging) — beide stehen ständig in LV 3 & HV 3!",
          "tipEn": "Don’t mix up „Auskunft“ (info) and „Unterkunft“ (lodging)!"
      }),
      petraItem({
          "num": 3,
          "id": "vpb5-03",
          "term": "die Verpflegung",
          "posDe": "Nomen",
          "sentenceDe": "Die Jugendherberge bietet günstige Zimmer inklusive voller Verpflegung an.",
          "sentenceEn": "The youth hostel offers affordable rooms including full board/meals.",
          "options": [
            [
              "a",
              "care / nursing",
              "Trap! „die Pflege“ = nursing; „die Verpflegung“ = food/meals/catering!",
              "Achtung! „Pflege“ = Krankenpflege; „Verpflegung“ = Essen & Trinken!"
            ],
            [
              "b",
              "cleaning / laundry",
              "Cleaning is „die Reinigung“.",
              "Waschen heißt „Reinigung“."
            ],
            [
              "c",
              "meals / catering",
              "Correct: „die Verpflegung“ = food, meals, and drinks provided during a trip/stay.",
              "Richtig: „die Verpflegung“ = Essen und Getränke (z.B. Vollpension / Halbpension)."
            ],
            [
              "d",
              "traffic / transport",
              "Traffic is „der Verkehr“.",
              "Fahrt heißt „Verkehr“."
            ]
          ],
          "correct": "c",
          "shortDe": "„die Verpflegung“ = Essen & Trinken / meals / board.",
          "shortEn": "“die Verpflegung” = meals / food & drink / board.",
          "tipDe": "Sehr typisch in Reiseangeboten: „ohne Verpflegung“ (self-catering) vs. „Vollverpflegung“.",
          "tipEn": "Appears in hostel/hotel ads and class trip texts in the Petra book!"
      }),
      petraItem({
          "num": 4,
          "id": "vpb5-04",
          "term": "der Ausflug",
          "posDe": "Nomen",
          "sentenceDe": "Am Samstag unternimmt die Reisegruppe einen ganztägigen Ausflug in die Berge.",
          "sentenceEn": "On Saturday the tour group is taking a full-day excursion into the mountains.",
          "options": [
            [
              "a",
              "flight / departure",
              "Trap! „der Abflug“ = flight departure; „der Ausflug“ = day trip/excursion!",
              "Achtung! „Abflug“ = Flugzeugstart; „Ausflug“ = kleine Reise / Tour!"
            ],
            [
              "b",
              "excuse / pretext",
              "Excuse is „die Ausrede“.",
              "Grund heißt „Ausrede“."
            ],
            [
              "c",
              "exit / highway ramp",
              "Highway exit is „die Ausfahrt“.",
              "Weg heißt „Ausfahrt“."
            ],
            [
              "d",
              "excursion / day trip",
              "Correct: „der Ausflug“ (Plural: die Ausflüge) = excursion or day trip.",
              "Richtig: „der Ausflug“ = kurze Freizeitfahrt oder Tour (z.B. einen Ausflug machen)."
            ]
          ],
          "correct": "d",
          "shortDe": "„der Ausflug“ = Tagestour / excursion / day trip.",
          "shortEn": "“der Ausflug” = excursion / day trip.",
          "tipDe": "Verben dazu: „einen Ausflug machen / unternehmen“!",
          "tipEn": "Look out: „Abflug“ (flight departure) vs. „Ausflug“ (day trip)!"
      }),
      petraItem({
          "num": 5,
          "id": "vpb5-05",
          "term": "die Besichtigung",
          "posDe": "Nomen",
          "sentenceDe": "Nach dem Mittagessen steht eine geführte Besichtigung des alten Schlosses auf dem Plan.",
          "sentenceEn": "After lunch, a guided tour/viewing of the old castle is on the schedule.",
          "options": [
            [
              "a",
              "tour / viewing",
              "Correct: „die Besichtigung“ = sightseeing tour or viewing of an apartment/monument.",
              "Richtig: „die Besichtigung“ = genaues Anschauen einer Sehenswürdigkeit oder Wohnung."
            ],
            [
              "b",
              "confirmation / receipt",
              "Confirmation is „die Bestätigung“.",
              "Zusage heißt „Bestätigung“."
            ],
            [
              "c",
              "employment / job",
              "Employment is „die Beschäftigung“.",
              "Arbeit heißt „Beschäftigung“."
            ],
            [
              "d",
              "order / parcel",
              "Order is „die Bestellung“.",
              "Kauf heißt „Bestellung“."
            ]
          ],
          "correct": "a",
          "shortDe": "„die Besichtigung“ = Führung / viewing / sightseeing.",
          "shortEn": "“die Besichtigung” = sightseeing tour / viewing.",
          "tipDe": "Wichtig im doppelten Sinn: „Stadtbesichtigung“ (city tour) UND „Wohnungsbesichtigung“ (flat viewing)!",
          "tipEn": "Used for both sightseeing („Schlossbesichtigung“) and viewing a flat („Wohnungsbesichtigung“)!"
      }),
      petraItem({
          "num": 6,
          "id": "vpb5-06",
          "term": "die Veranstaltung",
          "posDe": "Nomen",
          "sentenceDe": "Wegen des großen Interesses wird die Veranstaltung in einen größeren Saal verlegt.",
          "sentenceEn": "Due to great interest, the event is being moved to a larger hall.",
          "options": [
            [
              "a",
              "traffic / commute",
              "Traffic is „der Verkehr“.",
              "Straße heißt „Verkehr“."
            ],
            [
              "b",
              "event / gathering",
              "Correct: „die Veranstaltung“ = organized event, concert, talk, or public gathering.",
              "Richtig: „die Veranstaltung“ = organisiertes Treffen, Fest, Konzert oder Vortrag."
            ],
            [
              "c",
              "insurance / plan",
              "Insurance is „die Versicherung“.",
              "Schutz heißt „Versicherung“."
            ],
            [
              "d",
              "agreement / pact",
              "Agreement is „die Verabredung“.",
              "Termin heißt „Verabredung“."
            ]
          ],
          "correct": "b",
          "shortDe": "„die Veranstaltung“ = Event / public event.",
          "shortEn": "“die Veranstaltung” = event / function.",
          "tipDe": "Kommt in fast jedem Petra-Test in LV 3 & HV 3 vor!",
          "tipEn": "Verb: „veranstalten“ (to organize an event)."
      }),
      petraItem({
          "num": 7,
          "id": "vpb5-07",
          "term": "die Ausstellung",
          "posDe": "Nomen",
          "sentenceDe": "Im Stadtmuseum läuft bis Ende Oktober eine interessante Ausstellung über moderne Architektur.",
          "sentenceEn": "At the city museum, an interesting exhibition on modern architecture is running until the end of October.",
          "options": [
            [
              "a",
              "delivery / shipping",
              "Delivery is „die Zustellung“.",
              "Post heißt „Zustellung“."
            ],
            [
              "b",
              "imagination / idea",
              "Imagination is „die Vorstellung“.",
              "Idee heißt „Vorstellung“."
            ],
            [
              "c",
              "exhibition / display",
              "Correct: „die Ausstellung“ = museum exhibition, art show, or trade fair.",
              "Richtig: „die Ausstellung“ = Präsentation von Kunst oder Objekten im Museum."
            ],
            [
              "d",
              "appointment / job",
              "Appointment is „die Anstellung“.",
              "Stelle heißt „Anstellung“."
            ]
          ],
          "correct": "c",
          "shortDe": "„die Ausstellung“ = Kunst-/Messe-Schau / exhibition.",
          "shortEn": "“die Ausstellung” = exhibition / show.",
          "tipDe": "Vergleiche: „Ausstellung“ (exhibition) vs. „Vorstellung“ (show/performance/idea)!",
          "tipEn": "Common B1 trap: „Ausstellung“ (exhibition) vs. „Vorstellung“ (performance / idea)!"
      }),
      petraItem({
          "num": 8,
          "id": "vpb5-08",
          "term": "der Eintritt",
          "posDe": "Nomen",
          "sentenceDe": "Für Kinder unter zwölf Jahren ist der Eintritt ins Naturkundemuseum kostenlos.",
          "sentenceEn": "For children under twelve years old, admission to the natural history museum is free.",
          "options": [
            [
              "a",
              "admission / entry fee",
              "Correct: „der Eintritt“ = entry / admission fee to a museum, concert, or park.",
              "Richtig: „der Eintritt“ = Zugang und Ticketpreis (z.B. „Eintritt frei“)."
            ],
            [
              "b",
              "exit / way out",
              "Exit is „der Austritt“.",
              "Ausgang heißt „Austritt“."
            ],
            [
              "c",
              "step / stairs",
              "Stairs are „die Treppe“.",
              "Stufe heißt „Treppe“."
            ],
            [
              "d",
              "invitation / pass",
              "Invitation is „die Einladung“.",
              "Brief heißt „Einladung“."
            ]
          ],
          "correct": "a",
          "shortDe": "„der Eintritt“ = Zugang & Preis / admission.",
          "shortEn": "“der Eintritt” = admission / entrance fee.",
          "tipDe": "Ständig in HV 3 & LV 3: „Eintritt frei!“ (free admission) vs. „Eintrittspreis“!",
          "tipEn": "Phrase: „Der Eintritt ist frei“ = Admission is free!"
      }),
      petraItem({
          "num": 9,
          "id": "vpb5-09",
          "term": "die Gebühr",
          "posDe": "Nomen",
          "sentenceDe": "Für die Ausstellung eines neuen Passes fällt beim Bürgeramt eine kleine Gebühr an.",
          "sentenceEn": "A small fee applies at the citizens’ office for issuing a new passport.",
          "options": [
            [
              "a",
              "award / trophy",
              "Award is „der Preis / Pokal“.",
              "Sieg heißt „Pokal“."
            ],
            [
              "b",
              "birthday / date",
              "Birthday is „der Geburtstag“.",
              "Feier heißt „Geburtstag“."
            ],
            [
              "c",
              "area / region",
              "Area is „das Gebiet“.",
              "Zone heißt „Gebiet“."
            ],
            [
              "d",
              "fee / tariff",
              "Correct: „die Gebühr“ (Plural: Gebühren) = official, bank, course, or entry fee.",
              "Richtig: „die Gebühr“ = fester Preis für eine Leistung (z.B. Kursgebühr, Parkgebühr)."
            ]
          ],
          "correct": "d",
          "shortDe": "„die Gebühr“ = feste Kosten / fee / charge.",
          "shortEn": "“die Gebühr” = fee / charge.",
          "tipDe": "Wichtig im Alltag: Kursgebühr, Parkgebühr, Kontoführungsgebühr, „gebührenfrei“ (free of charge)!",
          "tipEn": "Look for „gebührenfrei“ (free of charge / no fee) in LV 3 & HV 3!"
      }),
      petraItem({
          "num": 10,
          "id": "vpb5-10",
          "term": "die Ermäßigung",
          "posDe": "Nomen",
          "sentenceDe": "Studierende und Senioren bekommen gegen Vorlage ihres Ausweises eine Ermäßigung.",
          "sentenceEn": "Students and seniors receive a discount/reduction upon showing their ID.",
          "options": [
            [
              "a",
              "surcharge / extra fee",
              "Surcharge is „der Zuschlag“.",
              "Aufpreis heißt „Zuschlag“."
            ],
            [
              "b",
              "discount / reduction",
              "Correct: „die Ermäßigung“ = price reduction/concession (for students, seniors, groups).",
              "Richtig: „die Ermäßigung“ = Preisnachlass / günstigerer Tarif (ermäßigt)."
            ],
            [
              "c",
              "permission / permit",
              "Permit is „die Genehmigung“.",
              "Erlaubnis heißt „Genehmigung“."
            ],
            [
              "d",
              "warning / penalty",
              "Penalty is „die Strafe“.",
              "Bußgeld heißt „Strafe“."
            ]
          ],
          "correct": "b",
          "shortDe": "„die Ermäßigung“ = Preisnachlass / discount / concession.",
          "shortEn": "“die Ermäßigung” = discount / price reduction.",
          "tipDe": "Adjektiv dazu in fast jedem Ticket-Text: „ermäßigt“ (discounted)!",
          "tipEn": "Used for student/senior ticket discounts („ermäßigter Eintritt“)."
      }),
      petraItem({
          "num": 11,
          "id": "vpb5-11",
          "term": "die Teilnahme",
          "posDe": "Nomen",
          "sentenceDe": "Für die Teilnahme am kostenlosen Workshop ist eine kurze Anmeldung erforderlich.",
          "sentenceEn": "A brief registration is required to participate in the free workshop.",
          "options": [
            [
              "a",
              "takeaway / pickup",
              "Pickup is „die Abholung“.",
              "Mitnahme heißt „Abholung“."
            ],
            [
              "b",
              "exception / excuse",
              "Exception is „die Ausnahme“.",
              "Sonderfall heißt „Ausnahme“."
            ],
            [
              "c",
              "joining / attendance",
              "Correct: „die Teilnahme (an + Dativ)“ = participation / taking part in a course or event.",
              "Richtig: „die Teilnahme“ = Mitmachen bei einem Kurs, Wettbewerb oder Treffen."
            ],
            [
              "d",
              "partial fee / share",
              "Installment is „die Teilzahlung“.",
              "Rate heißt „Teilzahlung“."
            ]
          ],
          "correct": "c",
          "shortDe": "„die Teilnahme“ = Mitmachen / participation.",
          "shortEn": "“die Teilnahme” = participation / attendance.",
          "tipDe": "Wortfamilie: „teilnehmen an“ -> „der Teilnehmer“ -> „die Teilnahme“!",
          "tipEn": "From „teilnehmen“ (to participate). Notice: „Ausnahme“ = exception, „Teilnahme“ = participation!"
      }),
      petraItem({
          "num": 12,
          "id": "vpb5-12",
          "term": "die Öffnungszeiten",
          "posDe": "Nomen",
          "sentenceDe": "Bitte beachten Sie unsere geänderten Öffnungszeiten während der Feiertage.",
          "sentenceEn": "Please note our changed opening hours during the public holidays.",
          "options": [
            [
              "a",
              "opening hours / schedule",
              "Correct: „die Öffnungszeiten“ (Plural) = business or opening hours.",
              "Richtig: „die Öffnungszeiten“ = Zeiten, zu denen ein Geschäft/Amt geöffnet ist."
            ],
            [
              "b",
              "public holidays / days",
              "Holidays are „die Feiertage“.",
              "Feste heißen „Feiertage“."
            ],
            [
              "c",
              "waiting times / queues",
              "Waiting times are „die Wartezeiten“.",
              "Stau heißt „Wartezeiten“."
            ],
            [
              "d",
              "flight departures / gates",
              "Departures are „die Abflugzeiten“.",
              "Flug heißt „Abflugzeiten“."
            ]
          ],
          "correct": "a",
          "shortDe": "„die Öffnungszeiten“ = Geschäftszeiten / opening hours.",
          "shortEn": "“die Öffnungszeiten” = opening hours.",
          "tipDe": "Kommt in HV 1 & HV 3 (Telefonansagen) fast in jedem Petra-Test vor!",
          "tipEn": "Always check „geänderte Öffnungszeiten“ in HV 3 announcements!"
      }),
      petraItem({
          "num": 13,
          "id": "vpb5-13",
          "term": "der Stadtrand",
          "posDe": "Nomen",
          "sentenceDe": "Das ruhige Seminarhotel liegt direkt am grünen Stadtrand von München.",
          "sentenceEn": "The quiet seminar hotel is located right on the green outskirts of Munich.",
          "options": [
            [
              "a",
              "city center / square",
              "City center is „das Stadtzentrum“.",
              "Mitte heißt „Stadtzentrum“."
            ],
            [
              "b",
              "main station / hub",
              "Station is „der Hauptbahnhof“.",
              "Bahnhof heißt „Hauptbahnhof“."
            ],
            [
              "c",
              "pedestrian zone / mall",
              "Mall is „die Fußgängerzone“.",
              "Einkauf heißt „Fußgängerzone“."
            ],
            [
              "d",
              "outskirts / edge of town",
              "Correct: „der Stadtrand“ = edge or outskirts of a city.",
              "Richtig: „der Stadtrand“ = äußerer Rand der Stadt (ruhiger als das Zentrum)."
            ]
          ],
          "correct": "d",
          "shortDe": "„der Stadtrand“ = äußerer Rand der Stadt / outskirts.",
          "shortEn": "“der Stadtrand” = outskirts / edge of town.",
          "tipDe": "Häufige LV 3 Falle: Suchende wollen „zentral“, Anzeige liegt „am Stadtrand“!",
          "tipEn": "Classic LV 3 trap: „am Stadtrand“ (outskirts) vs. „im Zentrum / zentral“ (central)!"
      }),
      petraItem({
          "num": 14,
          "id": "vpb5-14",
          "term": "das Verkehrsmittel",
          "posDe": "Nomen",
          "sentenceDe": "Öffentliche Verkehrsmittel wie Bus und Straßenbahn sind oft stressfreier als das Auto.",
          "sentenceEn": "Public transport such as buses and trams are often less stressful than driving.",
          "options": [
            [
              "a",
              "traffic light / signal",
              "Traffic light is „die Ampel“.",
              "Licht heißt „Ampel“."
            ],
            [
              "b",
              "transport / transit",
              "Correct: „das Verkehrsmittel“ = mode/means of transport (`öffentliche Verkehrsmittel` = public transit).",
              "Richtig: „das Verkehrsmittel“ = Fahrzeug zur Fortbewegung (Zug, Bus, Fahrrad)."
            ],
            [
              "c",
              "driving card / pass",
              "License is „der Führerschein“.",
              "Erlaubnis heißt „Führerschein“."
            ],
            [
              "d",
              "medicine / remedy",
              "Medicine is „das Heilmittel“.",
              "Medizin heißt „Heilmittel“."
            ]
          ],
          "correct": "b",
          "shortDe": "„das Verkehrsmittel“ = Bus, Bahn, Zug / means of transport.",
          "shortEn": "“das Verkehrsmittel” = means of transport.",
          "tipDe": "„öffentliche Verkehrsmittel“ (ÖPNV) = buses, trams, subways, trains!",
          "tipEn": "Verkehr (traffic) + Mittel (means) = means of transport."
      }),
      petraItem({
          "num": 15,
          "id": "vpb5-15",
          "term": "die Störung",
          "posDe": "Nomen",
          "sentenceDe": "Wegen einer technischen Störung fährt die S-Bahn heute leider nur im Halbstundentakt.",
          "sentenceEn": "Due to a technical disruption/fault, the S-Bahn is unfortunately only running every half hour today.",
          "options": [
            [
              "a",
              "discount / coupon",
              "Discount is „der Rabatt“.",
              "Nachlass heißt „Rabatt“."
            ],
            [
              "b",
              "seat / reservation",
              "Reservation is „die Platzkarte“.",
              "Sitz heißt „Platzkarte“."
            ],
            [
              "c",
              "disruption / fault",
              "Correct: „die Störung“ = disruption, technical breakdown, or disturbance.",
              "Richtig: „die Störung“ = Defekt, Problem oder Unterbrechung (auch „Schlafstörung“)."
            ],
            [
              "d",
              "announcement / stop",
              "Stop is „die Haltestelle“.",
              "Station heißt „Haltestelle“."
            ]
          ],
          "correct": "c",
          "shortDe": "„die Störung“ = technisches Problem / disruption / fault.",
          "shortEn": "“die Störung” = disruption / fault / disturbance.",
          "tipDe": "Ständig in HV 3 Bahnansagen („Betriebsstörung“) & Gesundheit („Schlafstörung“)!",
          "tipEn": "From „stören“ (to disturb/disrupt)."
      }),
      petraItem({
          "num": 16,
          "id": "vpb5-16",
          "term": "unvergesslich",
          "posDe": "Adjektiv",
          "sentenceDe": "Sie möchten mit Ihrer Familie ein unvergessliches Fest ohne Küchenstress feiern?",
          "sentenceEn": "Would you like to celebrate an unforgettable party with your family without kitchen stress?",
          "options": [
            [
              "a",
              "unforgettable / memorable",
              "Correct: „unvergesslich“ = unforgettable / memorable.",
              "Richtig: „unvergesslich“ = so schön oder besonders, dass man es nie vergisst."
            ],
            [
              "b",
              "unforgiving / strict",
              "Strict is „streng“.",
              "Hart heißt „streng“."
            ],
            [
              "c",
              "absent-minded / forgetful",
              "Forgetful is „vergesslich“ (watch: vergesslich vs. UNvergesslich!).",
              "Achtung! „vergesslich“ = forgetful; „UNvergesslich“ = memorable!"
            ],
            [
              "d",
              "inexpensive / cheap",
              "Cheap is „preiswert“.",
              "Billig heißt „preiswert“."
            ]
          ],
          "correct": "a",
          "shortDe": "„unvergesslich“ = man vergisst es nie / unforgettable.",
          "shortEn": "“unvergesslich” = unforgettable / memorable.",
          "tipDe": "Aus Petra LV 3: „Partyservice! – Sie wollen ein unvergessliches Fest feiern?“.",
          "tipEn": "Contrast: „vergesslich“ (forgetful) vs. „unvergesslich“ (unforgettable)!"
      }),
      petraItem({
          "num": 17,
          "id": "vpb5-17",
          "term": "anstrengend",
          "posDe": "Adjektiv",
          "sentenceDe": "Die lange Bergwanderung war zwar sehr anstrengend, aber die Aussicht hat sich gelohnt.",
          "sentenceEn": "The long mountain hike was very exhausting/strenuous, though the view was worth it.",
          "options": [
            [
              "a",
              "relaxing / peaceful",
              "Relaxing is „erholsam“.",
              "Ruhig heißt „erholsam“."
            ],
            [
              "b",
              "boring / dull",
              "Boring is „langweilig“.",
              "Öde heißt „langweilig“."
            ],
            [
              "c",
              "strict / rigid",
              "Trap! „streng“ = strict; „anstrengend“ = exhausting/tiring!",
              "Falle! „streng“ = strict; „anstrengend“ = mühsam / kräftezehrend!"
            ],
            [
              "d",
              "exhausting / tiring",
              "Correct: „anstrengend“ = tiring, strenuous, or demanding.",
              "Richtig: „anstrengend“ = viel Kraft oder Energie kostend."
            ]
          ],
          "correct": "d",
          "shortDe": "„anstrengend“ = mühsam / exhausting / strenuous.",
          "shortEn": "“anstrengend” = exhausting / strenuous.",
          "tipDe": "Verb: „sich anstrengen“ (make an effort). Nie mit „streng“ (strict) verwechseln!",
          "tipEn": "Don’t confuse „anstrengend“ (tiring) with „streng“ (strict)!"
      }),
      petraItem({
          "num": 18,
          "id": "vpb5-18",
          "term": "gemütlich",
          "posDe": "Adjektiv",
          "sentenceDe": "Am Abend saßen alle noch lange in einem gemütlichen kleinen Restaurant zusammen.",
          "sentenceEn": "In the evening, everyone sat together for a long time in a cozy little restaurant.",
          "options": [
            [
              "a",
              "noisy / crowded",
              "Crowded is „überfüllt“.",
              "Voll heißt „überfüllt“."
            ],
            [
              "b",
              "cozy / comfortable",
              "Correct: „gemütlich“ = warm, cozy, comfortable, and unhurried.",
              "Richtig: „gemütlich“ = behaglich, warm und entspannt."
            ],
            [
              "c",
              "polite / courteous",
              "Polite is „höflich“.",
              "Nett heißt „höflich“."
            ],
            [
              "d",
              "strict / formal",
              "Formal is „formell“.",
              "Steif heißt „formell“."
            ]
          ],
          "correct": "b",
          "shortDe": "„gemütlich“ = behaglich / cozy / comfortable.",
          "shortEn": "“gemütlich” = cozy / comfortable.",
          "tipDe": "Eines der wichtigsten deutschen Wörter für Lokale, Wohnungen & Abende im Petra-Buch!",
          "tipEn": "Iconic German word for cozy cafes, apartments, and relaxed evenings!"
      }),
      petraItem({
          "num": 19,
          "id": "vpb5-19",
          "term": "zahlreich",
          "posDe": "Adjektiv",
          "sentenceDe": "Zur Eröffnung der neuen Ausstellung kamen zahlreiche Gäste aus der ganzen Stadt.",
          "sentenceEn": "Numerous guests from all over the city came to the opening of the new exhibition.",
          "options": [
            [
              "a",
              "wealthy / affluent",
              "Trap! „reich“ = rich; „zahl-reich“ = numerous/many in number!",
              "Falle! Nicht „reich an Geld“, sondern „reich an ZAHL“ = sehr viele!"
            ],
            [
              "b",
              "valuable / pricey",
              "Valuable is „wertvoll“.",
              "Teuer heißt „wertvoll“."
            ],
            [
              "c",
              "numerous / plentiful",
              "Correct: „zahlreich“ = numerous, many in number.",
              "Richtig: „zahlreich“ = in großer Anzahl vorhanden / sehr viele."
            ],
            [
              "d",
              "punctual / timely",
              "Punctual is „pünktlich“.",
              "Rechtzeitig heißt „pünktlich“."
            ]
          ],
          "correct": "c",
          "shortDe": "„zahlreich“ = sehr viele / numerous.",
          "shortEn": "“zahlreich” = numerous / plentiful.",
          "tipDe": "Zahl (number) + reich (rich in) = zahlreich (numerous)!",
          "tipEn": "Literal tip: rich in NUMBER = numerous (NOT rich in money!)."
      }),
      petraItem({
          "num": 20,
          "id": "vpb5-20",
          "term": "ausdrücklich",
          "posDe": "Adjektiv / Adverb",
          "sentenceDe": "Die Reiseleiterin hat ausdrücklich darauf hingewiesen, dass der Bus pünktlich abfährt.",
          "sentenceEn": "The tour guide expressly/explicitly pointed out that the bus leaves on time.",
          "options": [
            [
              "a",
              "expressly / explicitly",
              "Correct: „ausdrücklich“ = explicitly, clearly, expressly stated.",
              "Richtig: „ausdrücklich“ = ganz klar und deutlich gesagt/betont."
            ],
            [
              "b",
              "accidentally / briefly",
              "Accidentally is „aus Versehen“.",
              "Zufällig heißt „versehentlich“."
            ],
            [
              "c",
              "impatiently / quickly",
              "Quickly is „hastig“.",
              "Schnell heißt „hastig“."
            ],
            [
              "d",
              "quietly / silently",
              "Quietly is „leise“.",
              "Still heißt „leise“."
            ]
          ],
          "correct": "a",
          "shortDe": "„ausdrücklich“ = ganz deutlich / explicitly / expressly.",
          "shortEn": "“ausdrücklich” = explicitly / expressly.",
          "tipDe": "Kommt oft in Petra HV 2/3 & LV 2 vor: „Sie betont ausdrücklich, dass...“!",
          "tipEn": "Often paired with „betonen / hinweisen / wünschen“ in B1 exams!"
      }),
    ],
  },
];

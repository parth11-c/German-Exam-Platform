import { meaningItem, multiItem, verbPrepItem } from './builders';
import type { VocabTestDefinition } from '@/types/vocab';

export const VOCAB_SETS_6_TO_10: VocabTestDefinition[] = [
  {
    id: 'vocab-06',
    orderNumber: 6,
    cefrLevel: 'B1',
    titleDe: 'B1 Wortschatz 6 · Wohnen, Nachbarn & Alltag',
    titleEn: 'B1 Vocabulary 6 · Housing, Neighbors & Contracts',
    themeDe: 'Umzug, Miete, Genehmigung & Alltags-Doppelbedeutungen',
    themeEn: 'Renting/moving vocabulary, zu/mit/an prepositions & housing polysemy',
    descriptionDe:
      'Rund um Wohnung & Alltag: umziehen, bequem, Beschwerde, Kaution, überhaupt, gewöhnen/passen/gehören zu sowie ausziehen, besetzen, Leitung, Decke & Grund.',
    descriptionEn:
      'Covers housing & everyday situations: umziehen, Kaution, Genehmigung, überhaupt, verbs with zu/an/mit, and multi-meaning ausziehen, besetzen, Leitung, Decke & Grund.',
    recommendedMinutes: 15,
    passThreshold: 12,
    questions: [
      meaningItem({
        num: 1,
        id: 'v6-01',
        term: 'umziehen',
        posDe: 'Verb',
        sentenceDe:
          'Ende des Monats ziehen wir in eine ruhigere Dreizimmerwohnung am Stadtrand um.',
        sentenceEn:
          'At the end of the month, we are moving into a quieter three-room apartment on the outskirts.',
        options: [
          [
            'a',
            'to move house / relocate (apartment)',
            'Correct: Inseparable vs separable? „úmzíehen“ (with stress on „um-“) means changing apartments or changing clothes („sich umziehen“)!',
            'Richtig: Trennbares Verb „umziehen“ (Wir ziehen um) = den Wohnort/die Wohnung wechseln!',
          ],
          [
            'b',
            'to move something slightly to the side',
            'Moving an object slightly is „verschieben“.',
            'Einen Gegenstand wegschieben heißt „verschieben“.',
          ],
          [
            'c',
            'to walk around a lake',
            '„einen See umziehen“ is rare; walking around is „um einen See herumgehen“.',
            'Um etwas herumgehen ist „herumgehen“.',
          ],
          [
            'd',
            'to pull down a curtain',
            'Pulling down is „herunterziehen“.',
            'Herunterziehen heißt „to pull down“.',
          ],
        ],
        correct: 'a',
        shortDe: '„umziehen“ = to move house (Perfekt: ist umgezogen; sich umziehen = change clothes).',
        shortEn: '“umziehen” = to move house (reflexive: to change clothes).',
        tipDe:
          'Achtung Reflexivpronomen: „Ich ziehe nächste Woche um“ (move house, Perfekt mit „sein“) vs. „Ich ziehe mich kurz um“ (change clothes, Perfekt mit „haben“)!',
        tipEn:
          'Check for „sich“: „Wir ziehen um“ = we are moving house; „Wir ziehen uns um“ = we are changing clothes.',
        contrast: [
          ['move house / relocate', 'umziehen (mit sein)', 'Die Familie ist nach Köln umgezogen.'],
          ['change clothes', 'sich umziehen (mit haben)', 'Nach dem Sport ziehe ich mich erst einmal um.'],
        ],
      }),
      meaningItem({
        num: 2,
        id: 'v6-02',
        term: 'bequem',
        posDe: 'Adjektiv',
        sentenceDe:
          'Das neue Sofa sieht nicht nur modern aus, sondern ist auch unglaublich bequem.',
        sentenceEn:
          'The new sofa not only looks modern, it is also unbelievably comfortable.',
        options: [
          [
            'a',
            'beautiful / pretty',
            'Beautiful is „schön“ (watch out not to mix „bequem“ and „schön“!).',
            'Schön heißt „pretty / beautiful“.',
          ],
          [
            'b',
            'comfortable / convenient',
            'Correct: Applies both to cozy furniture/shoes AND convenient transport or lazy habits.',
            'Richtig: „bequem“ = gemütlich (Möbel/Schuhe) oder praktisch/mühelos (online buchen).',
          ],
          [
            'c',
            'crowded / narrow',
            'Tight/narrow is „eng“.',
            'Eng/schmal heißt „eng“.',
          ],
          [
            'd',
            'calm / quiet',
            'Quiet is „ruhig“.',
            'Ruhig heißt „quiet / calm“.',
          ],
        ],
        correct: 'b',
        shortDe: '„bequem“ = comfortable / cozy / convenient (Gegenteil: unbequem).',
        shortEn: '“bequem” = comfortable / convenient.',
        tipDe:
          'Wird oft im B1-Schreiben und Lesen über Möbel, Kleidung („bequeme Schuhe“) oder Online-Shopping („bequem von zu Hause aus bestellen“) verwendet.',
        tipEn:
          'Covers both physical comfort („ein bequemer Sessel“) and convenience („bequem online bezahlen“).',
      }),
      meaningItem({
        num: 3,
        id: 'v6-03',
        term: 'die Beschwerde (-n)',
        posDe: 'Nomen',
        sentenceDe:
          'Nach mehreren schriftlichen Beschwerden der Mieter wurde die kaputte Haustür endlich repariert.',
        sentenceEn:
          'After several written complaints from the tenants, the broken front door was finally repaired.',
        options: [
          [
            'a',
            'heavy load / weight',
            'Weight/load is „das Gewicht / die Last“.',
            'Schweres Gewicht heißt „Last / Gewicht“.',
          ],
          [
            'b',
            'promise / assurance',
            'Promise is „das Versprechen“.',
            'Versprechen heißt „promise“.',
          ],
          [
            'c',
            'formal complaint (or health symptoms)',
            'Correct: From „sich beschweren“ — complaint about poor service, or in plural also physical ailments („Rückenschmerzen/Beschwerden“).',
            'Richtig: Von „sich beschweren“ -> Reklamation/Kritik (im medizinischen Plural auch „körperliche Beschwerden“ = symptoms).',
          ],
          [
            'd',
            'confirmation / receipt',
            'Confirmation is „die Bestätigung“.',
            'Bestätigung heißt „confirmation“.',
          ],
        ],
        correct: 'c',
        shortDe: '„die Beschwerde“ = complaint (bei Arzt: auch „Beschwerden“ = symptoms).',
        shortEn: '“die Beschwerde” = complaint (plural medical: symptoms/ailments).',
        tipDe:
          'Merke: Eines der wichtigsten B1-Prüfungsthemen (SA & Leseverstehen): „eine Beschwerde einreichen / schreiben“!',
        tipEn:
          'Dual B1 use: customer/tenant „Beschwerde“ = complaint; doctor „Haben Sie Beschwerden?“ = symptoms.',
      }),
      meaningItem({
        num: 4,
        id: 'v6-04',
        term: 'die Genehmigung (-en)',
        posDe: 'Nomen',
        sentenceDe:
          'Für den Bau einer größeren Terrasse im Garten braucht man eine offizielle Genehmigung der Stadt.',
        sentenceEn:
          'To build a larger terrace in the garden, you need official permission / approval from the city.',
        options: [
          [
            'a',
            'prohibition / ban',
            'Prohibition is „das Verbot“ (opposite!).',
            'Verbot ist genau das Gegenteil.',
          ],
          [
            'b',
            'payment receipt',
            'Receipt is „die Quittung / der Beleg“.',
            'Quittung heißt „receipt“.',
          ],
          [
            'c',
            'renovation plan',
            'Renovation is „die Renovierung“.',
            'Renovierung heißt „renovation“.',
          ],
          [
            'd',
            'official permission / approval / permit',
            'Correct: From „genehmigen“ (= to approve officially) -> permit, authorization, approval.',
            'Richtig: Von „genehmigen“ (= offiziell erlauben) -> schriftliche Erlaubnis / Bewilligung.',
          ],
        ],
        correct: 'd',
        shortDe: '„die Genehmigung“ = official permit / approval (Verb: genehmigen).',
        shortEn: '“die Genehmigung” = permission / approval / permit.',
        tipDe:
          'Formelleres Synonym für „die Erlaubnis“! Beispiel: „Arbeitserlaubnis / Baugenehmigung“.',
        tipEn:
          'Slightly more official synonym for „die Erlaubnis“ (e.g., „Ausnahmegenehmigung“, „Baugenehmigung“).',
      }),
      meaningItem({
        num: 5,
        id: 'v6-05',
        term: 'die Kaution (-en)',
        posDe: 'Nomen',
        sentenceDe:
          'Vor dem Einzug müssen die neuen Mieter drei Monatsmieten als Kaution hinterlegen.',
        sentenceEn:
          'Before moving in, the new tenants must pay three months’ rent as a security deposit.',
        options: [
          [
            'a',
            'security deposit (refundable)',
            'Correct: False friend! Not English "caution" — it is a refundable security deposit (for flats, rental cars, etc.).',
            'Richtig: Falscher Freund! Heißt nicht „Vorsicht“, sondern rückzahlbares Pfandgeld / Mietsicherheit (security deposit)!',
          ],
          [
            'b',
            'carefulness / caution sign',
            'False friend! English "caution" is „die Vorsicht“ in German.',
            'Falscher Freund! Englisch „caution“ heißt auf Deutsch „die Vorsicht“.',
          ],
          [
            'c',
            'monthly utility bill',
            'Utility bill is „die Nebenkosten(abrechnung)“.',
            'Nebenkosten sind „utility costs“.',
          ],
          [
            'd',
            'agency commission fee',
            'Real estate broker commission is „die Provision“.',
            'Maklergebühr heißt „die Provision“.',
          ],
        ],
        correct: 'a',
        shortDe: '„die Kaution“ = security deposit (nicht „caution“ = Vorsicht!).',
        shortEn: '“die Kaution” = security deposit (false friend for “caution”!).',
        tipDe:
          'Wichtiger B1-Wohnungs-Begriff: „Kaution“ (refundable deposit) vs. „Miete“ (monthly rent) vs. „Nebenkosten“ (utilities).',
        tipEn:
          'In every German rental ad: „Miete“ + „Nebenkosten“ + „Kaution“ (security deposit, up to 3 months cold rent).',
      }),
      meaningItem({
        num: 6,
        id: 'v6-06',
        term: 'überhaupt',
        posDe: 'Adverb',
        sentenceDe:
          'Tut mir leid, aber an diesem alten Vertrag verstehe ich überhaupt nichts.',
        sentenceEn:
          'I’m sorry, but I don’t understand anything at all in this old contract.',
        options: [
          [
            'a',
            'above one’s head',
            'Literal word-parts („über + Haupt“) deceive — it is an adverb meaning "at all / in general".',
            'Wörtlich „über dem Kopf“ stimmt nicht – als Adverb verstärkt es Fragen oder Verneinungen (= überhaupt nicht / at all)!',
          ],
          [
            'b',
            'at all / in general (emphatic)',
            'Correct: With negatives („überhaupt nicht/kein/nichts“ = not at all), in questions („Hast du überhaupt Zeit?“ = even / at all).',
            'Richtig: Mit Verneinung „gar nicht / not at all“, in Fragen „wirklich / überhaupt“.',
          ],
          [
            'c',
            'mostly / mainly',
            'Mostly/mainly is „hauptsächlich“ (notice „Haupt“ there means "main"!).',
            'Verwechslung: „hauptsächlich“ heißt „mainly“!',
          ],
          [
            'd',
            'suddenly / immediately',
            'Suddenly is „plötzlich“.',
            'Plötzlich heißt „suddenly“.',
          ],
        ],
        correct: 'b',
        shortDe: '„überhaupt (nicht)“ = (not) at all / even.',
        shortEn: '“überhaupt” = at all / in the first place.',
        tipDe:
          'Unterscheide „überhaupt nicht“ (not at all) vs. „hauptsächlich“ (mainly/chiefly)!',
        tipEn:
          'Contrast „überhaupt“ (at all: „überhaupt kein Problem“ = no problem at all) with „hauptsächlich“ (mainly).',
      }),
      meaningItem({
        num: 7,
        id: 'v6-07',
        term: 'inzwischen',
        posDe: 'Adverb',
        sentenceDe:
          'Vor fünf Jahren war das Viertel noch sehr ruhig; inzwischen gibt es hier viele Cafés und Geschäfte.',
        sentenceEn:
          'Five years ago the neighborhood was still very quiet; in the meantime / by now there are many cafés and shops here.',
        options: [
          [
            'a',
            'between two buildings',
            'Spatial "between" is the preposition „zwischen“; „inzwischen“ is always temporal (= meanwhile / by now).',
            'Räumlich sagt man „zwischen“, aber „inzwischen“ ist zeitlich (= mittlerweile / in the meantime)!',
          ],
          [
            'b',
            'afterwards / later',
            'Later/afterwards is „danach / später“.',
            'Später heißt „later / afterwards“.',
          ],
          [
            'c',
            'meanwhile / by now / in the meantime',
            'Correct: Shows how a situation has changed between the past and now (synonym: „mittlerweile“).',
            'Richtig: Synonym zu „mittlerweile“ (= in der Zwischenzeit / inzwischen).',
          ],
          [
            'd',
            'shortly before',
            'Shortly before is „kurz davor“.',
            'Kurz davor heißt „shortly before“.',
          ],
        ],
        correct: 'c',
        shortDe: '„inzwischen“ = meanwhile / by now (Synonym: mittlerweile).',
        shortEn: '“inzwischen” = in the meantime / by now.',
        tipDe:
          'Oft in Lesetexten, die „früher vs. heute“ vergleichen („Früher... inzwischen...“).',
        tipEn:
          'Frequently marks a contrast between past and present in Reading passages (synonym: „mittlerweile“).',
      }),
      meaningItem({
        num: 8,
        id: 'v6-08',
        term: 'begegnen',
        posDe: 'Verb',
        sentenceDe:
          'Auf dem Weg zur Arbeit bin ich zufällig meiner alten Deutschlehrerin begegnet.',
        sentenceEn:
          'On the way to work, I happened to run into / meet my old German teacher by chance.',
        options: [
          [
            'a',
            'to begin something new',
            'To begin is „beginnen“ (look-alike!).',
            'Verwechslung mit „beginnen“ (= to begin)!',
          ],
          [
            'b',
            'to complain politely',
            'To complain is „sich beschweren“.',
            'Sich beschweren heißt „to complain“.',
          ],
          [
            'c',
            'to request an item',
            'To request is „beantragen / bitten um“.',
            'Anfragen/bitten heißt nicht „begegnen“.',
          ],
          [
            'd',
            'to encounter / bump into (by chance)',
            'Correct: Takes Dative + Perfekt with „sein“ („Ich bin ihr begegnet“) — unplanned meeting!',
            'Richtig: Jemanden zufällig treffen (+ Dativ + Perfekt mit „sein“: Ich bin ihr begegnet).',
          ],
        ],
        correct: 'd',
        shortDe: '„begegnen (+ Dat.)“ = to run into / encounter unexpectedly.',
        shortEn: '“begegnen (+ Dat.)” = to bump into / encounter.',
        tipDe:
          'Wichtige Grammatik-Besonderheit: „treffen“ nimmt Akkusativ (Ich treffe dich — geplant), aber „begegnen“ nimmt Dativ + Perfekt mit „sein“ (Ich bin dir begegnet — zufällig)!',
        tipEn:
          'Grammar alert: „treffen + Acc.“ (planned meeting), vs. „begegnen + Dative + sein“ (chance encounter)!',
      }),
      verbPrepItem({
        num: 9,
        id: 'v6-09',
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
        num: 10,
        id: 'v6-10',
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
        num: 11,
        id: 'v6-11',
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
        num: 12,
        id: 'v6-12',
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
        num: 13,
        id: 'v6-13',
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
        num: 14,
        id: 'v6-14',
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
      multiItem({
        num: 15,
        id: 'v6-15',
        term: 'ausziehen',
        posDe: 'Verb',
        sentenceDe:
          'Weil der Lärm im Altbau nicht besser wurde, sind unsere Nachbarn schon nach einem Jahr wieder ausgezogen.',
        sentenceEn:
          'Because the noise in the old building didn’t improve, our neighbors moved out again after only one year.',
        options: [
          [
            'a',
            'to take off clothes or shoes',
            '„Die Schuhe/Jacke ausziehen“ uses „ausziehen“ with clothing/shoes (Perfekt with „haben“), not „sind ausgezogen“!',
            'Kleidung ausziehen nimmt Perfekt mit „haben“ („Er hat den Mantel ausgezogen“); mit „sind“ + Altbau heißt es aus der Wohnung ziehen!',
          ],
          [
            'b',
            'to move out of an apartment',
            'Correct: Without clothing object and with „sein“ („sind ausgezogen“), it means moving out of a home.',
            'Richtig: Aus einer Wohnung ausziehen (= to move out, Perfekt mit „sein“!).',
          ],
          [
            'c',
            'to stretch a folding sofa',
            'Pulling out a table/sofa is „ausziehen“ (transitive, e.g., „ein ausziehbares Sofa“), not what neighbors do.',
            'Ein Sofa ausziehen ist hier nicht gemeint.',
          ],
          [
            'd',
            'to undress someone in public',
            'Undressing is not indicated without an object/clothing.',
            'Ohne Kleidungsobjekt und mit „sein“ geht es um Wohnen.',
          ],
        ],
        correct: 'b',
        shortDe: '„sind ausgezogen“ = moved out of the apartment (sonst: Schuhe ausziehen).',
        shortEn: '“ausziehen” here = to move out (of a home/flat).',
        tipDe:
          'Doppel-Verb „ausziehen“ ↔ „einziehen“: im Wohnungsmarkt = move out / move in (Perfekt mit „sein“); bei Kleidung = take off / put on (Perfekt mit „haben“)!',
        tipEn:
          'Both „ausziehen“ and „einziehen“ change meaning + Perfekt auxiliary: housing = „sein“ (move out/in); clothes = „haben“ (take off/put on).',
        meanings: [
          ['to move out (flat)', 'Wohnung verlassen (mit sein)', 'Bis zum 31. Mai muss der alte Mieter ausziehen.'],
          ['to take off (clothes / shoes)', 'Kleidung ablegen (mit haben)', 'Bitte ziehen Sie im Flur die nassen Schuhe aus.'],
        ],
      }),
      multiItem({
        num: 16,
        id: 'v6-16',
        term: 'anziehen',
        posDe: 'Verb',
        sentenceDe:
          'Das bunte Stadtfest mit Live-Musik und Straßenkunst zieht jedes Jahr über zwanzigtausend Besucher an.',
        sentenceEn:
          'The colorful city festival with live music and street art attracts over twenty thousand visitors every year.',
        options: [
          [
            'a',
            'to get dressed / put on clothes',
            'Clothing takes „sich“ or an item of clothing („einen Pullover anziehen“), not 20,000 festival visitors.',
            'Kleidung anziehen braucht Kleidungsstücke als Objekt – ein Stadtfest „zieht Besucher an“ (= attract)!',
          ],
          [
            'b',
            'to attract / draw (people / interest)',
            'Correct: „Besucher / Touristen anziehen“ means to attract visitors or customers (cf. „Anziehungspunkt“).',
            'Richtig: Ein Fest/Museum „zieht Gäste/Touristen an“ (= attract).',
          ],
          [
            'c',
            'to tighten a screw',
            '„eine Schraube anziehen“ is technical for tightening screws.',
            'Schrauben festziehen passt hier nicht.',
          ],
          [
            'd',
            'to move into a new flat',
            'Moving into a flat is „einziehen“ (with „ein-“, not „an-“!).',
            'In eine Wohnung zieht man „ein“ („einziehen“), nicht „an“!',
          ],
        ],
        correct: 'b',
        shortDe: '„Besucher anziehen“ = to attract visitors (Alltag: Jacke anziehen = put on).',
        shortEn: '“anziehen” here = to attract (visitors / crowds).',
        tipDe:
          'Vergleiche „ein Fest zieht Touristen an“ (attracts) mit „sich warm anziehen“ (dress warmly) — und verwechsle nicht mit „einziehen“ (move in)!',
        tipEn:
          'Watch the object: „Jacke anziehen“ (put on jacket) vs. „Touristen anziehen“ (attract tourists) vs. „in die Wohnung einziehen“ (move in).',
        meanings: [
          ['to attract / draw (visitors/buyers)', 'anlocken', 'Günstige Preise ziehen viele Kunden an.'],
          ['to put on (clothes / dress oneself)', 'Kleidung anlegen', 'Zieh dir besser eine Regenjacke an!'],
        ],
      }),
      multiItem({
        num: 17,
        id: 'v6-17',
        term: 'besetzen',
        posDe: 'Verb',
        sentenceDe:
          'Entschuldigen Sie, ist dieser Fensterplatz noch frei oder schon besetzt?',
        sentenceEn:
          'Excuse me, is this window seat still free or already taken / occupied?',
        options: [
          [
            'a',
            'occupied / taken / busy',
            'Correct: Used for seats, tables, restrooms, or phone lines („Die Leitung ist besetzt“).',
            'Richtig: Bei Plätzen, WC oder Telefon heißt „besetzt“ „nicht frei / vergeben“.',
          ],
          [
            'b',
            'translated into German',
            'Translated is „übersetzt“ (very close visual trap!).',
            'Achtung Ähnlichkeit: „übersetzt“ = translated, „besetzt“ = occupied/taken!',
          ],
          [
            'c',
            'filled (a job vacancy)',
            '„Eine Stelle besetzen“ (fill a vacancy) uses the same verb in HR, though here it asks about a seat.',
            '„Eine freie Stelle besetzen“ passt zum Arbeitsmarkt, hier geht es um einen Sitzplatz.',
          ],
          [
            'd',
            'repaired / fixed',
            'Repaired is „repariert“ or „instand gesetzt“.',
            'Repariert heißt nicht „besetzt“.',
          ],
        ],
        correct: 'a',
        shortDe: '„besetzt“ = occupied / taken / busy (Platz, WC, Telefonleitung).',
        shortEn: '“besetzt” here = taken / occupied.',
        tipDe:
          'Begegnungen mit „besetzt/besetzen“: „Ist hier noch frei?“ – „Nein, leider besetzt“; „Die Telefonnummer ist besetzt“; „Die Stelle ist bereits besetzt“ (position filled).',
        tipEn:
          'One word across three situations: train seat taken, phone line busy, and job position filled („Die Stelle ist besetzt“).',
        meanings: [
          ['occupied / taken (seat, toilet, line)', 'vergeben / nicht frei', 'Auf dem Schild an der Tür steht „Besetzt“.'],
          ['to fill (a job position / role)', 'einstellen für eine Stelle', 'Die Stelle als Teamleiterin konnte schnell besetzt werden.'],
        ],
      }),
      multiItem({
        num: 18,
        id: 'v6-18',
        term: 'die Leitung (-en)',
        posDe: 'Nomen',
        sentenceDe:
          'Bitte legen Sie noch nicht auf, bleiben Sie kurz in der Leitung – ich verbinde Sie sofort mit der Chefin.',
        sentenceEn:
          'Please don’t hang up yet, stay on the line briefly — I will connect you with the boss right away.',
        options: [
          [
            'a',
            'management / leadership team',
            '„Schulleitung / Geschäftsleitung“ means management, yet „auflegen / verbinden“ signals a telephone call!',
            'Zwar heißt „Leitung“ oft „Management“ (Kursleitung), aber „nicht auflegen / verbinden“ zeigt das Telefonat!',
          ],
          [
            'b',
            'telephone line / connection',
            'Correct: In calls, „in der Leitung bleiben / die Leitung ist tot“ means phone line.',
            'Richtig: Am Telefon bedeutet „in der Leitung bleiben“ „am Apparat warten / hold the line“.',
          ],
          [
            'c',
            'water pipe or electrical cable',
            'Water/power cables use „Wasserleitung / Stromleitung“ in housing repairs.',
            'Im Haus sind „Wasser-/Stromleitung“ Rohre oder Kabel, kein Telefonanruf.',
          ],
          [
            'd',
            'performance / output',
            'Performance/output is „die Leistung“ (notice the extra „s“!).',
            'Verwechslung mit „die Leistung“ (performance/achievement, mit „s“)!',
          ],
        ],
        correct: 'b',
        shortDe: '„in der Leitung bleiben“ am Telefon = stay on the line.',
        shortEn: '“die Leitung” here = telephone line (other senses: management, pipe/wire).',
        tipDe:
          'Drei häufige Bedeutungen von „Leitung“: (1) Telefonleitung, (2) Wasser-/Stromleitung (pipe/wire), (3) Leitung einer Firma/Schule (management) — und nicht verwechseln mit „Leistung“ (performance)!',
        tipEn:
          'Distinguish „Leitung“ (phone line, pipe/cable, or management) from „Leistung“ (performance/achievement, with an s)!',
        meanings: [
          ['phone line', 'Telefonverbindung', 'Tut mir leid, die Leitung war gerade unterbrochen.'],
          ['management / leadership', 'Führung / Chefetage', 'Wenden Sie sich bitte direkt an die Kursleitung.'],
          ['pipe / cable / wire', 'Rohr / Kabel', 'Im Winter ist eine alte Wasserleitung im Keller geplatzt.'],
        ],
      }),
      multiItem({
        num: 19,
        id: 'v6-19',
        term: 'die Decke (-n)',
        posDe: 'Nomen',
        sentenceDe:
          'In dieser alten Altbauwohnung sind die Wände sehr weiß und die Decken fast vier Meter hoch.',
        sentenceEn:
          'In this old period apartment, the walls are very white and the ceilings are almost four meters high.',
        options: [
          [
            'a',
            'warm blanket on a bed',
            'A blanket on a bed/sofa is also „die Decke“ („Wolldecke“), but a blanket cannot be four meters high!',
            'Eine „Wolldecke“ legt man auf Bett oder Sofa – vier Meter hoch in der Wohnung ist die Raumdecke!',
          ],
          [
            'b',
            'room ceiling',
            'Correct: In architecture/housing descriptions, „die Decke“ means the ceiling overhead.',
            'Richtig: Im Zimmer/Altbau bedeutet „die Decke“ die obere Begrenzung des Raums (= ceiling).',
          ],
          [
            'c',
            'tablecloth',
            'Tablecloth is „die Tischdecke“.',
            'Tischtuch heißt „die Tischdecke“.',
          ],
          [
            'd',
            'roof above the house',
            'Outer roof of a house is „das Dach“.',
            'Das äußere Dach über dem Haus heißt „das Dach“.',
          ],
        ],
        correct: 'b',
        shortDe: '„vier Meter hohe Decken“ = four-meter-high ceilings (im Bett: blanket).',
        shortEn: '“die Decke” here = ceiling (in bedroom/camping: blanket).',
        tipDe:
          'Ein Wort für Dinge, die „oben“ bedecken: Raumdecke (ceiling), Bettdecke/Wolldecke (blanket), Tischdecke (tablecloth)!',
        tipEn:
          'In German, everything that covers from above shares „Decke“: ceiling („Zimmerdecke“), blanket („Wolldecke“), tablecloth („Tischdecke“).',
        meanings: [
          ['ceiling (of a room)', 'Raumabschluss oben', 'Die Lampe hängt genau in der Mitte der Decke.'],
          ['blanket / cover', 'Woll-/Bettdecke', 'Mir ist kalt, kannst du mir eine warme Decke geben?'],
        ],
      }),
      multiItem({
        num: 20,
        id: 'v6-20',
        term: 'der Grund (Gründe)',
        posDe: 'Nomen',
        sentenceDe:
          'Gibt es einen bestimmten Grund dafür, warum die Besprechung schon wieder verschoben wurde?',
        sentenceEn:
          'Is there a specific reason why the meeting was postponed once again?',
        options: [
          [
            'a',
            'bottom of a river or sea',
            'Bottom of water/valley is „der Grund“ too („auf den Grund gehen“), but not for cancelling a meeting.',
            '„Am Grund des Sees“ meint den Boden; bei Absagen/Entscheidungen heißt „Grund“ „Ursache / reason“.',
          ],
          [
            'b',
            'reason / cause / motive',
            'Correct: „aus diesem Grund / einen Grund haben“ = reason why something happens.',
            'Richtig: „einen Grund haben / aus welchem Grund?“ = Ursache / Motiv (= reason).',
          ],
          [
            'c',
            'piece of real estate / land',
            '„Grund und Boden / Grundstück“ refers to land/property.',
            'Grundstück/Boden passt nicht zu einer verschobenen Besprechung.',
          ],
          [
            'd',
            'floor of a room',
            'Floor of a room is „der (Fuß-)Boden“.',
            'Zimmerboden heißt „der Boden / Fußboden“.',
          ],
        ],
        correct: 'b',
        shortDe: '„ein bestimmter Grund“ = a specific reason (Verb/Präp.: aufgrund, im Grunde).',
        shortEn: '“der Grund” here = reason / cause.',
        tipDe:
          'Sehr nützlich im B1-Schreiben: „Aus gesundheitlichen Gründen“ (for health reasons), „im Grunde genommen“ (basically), „der Grund dafür ist...“.',
        tipEn:
          'Plural adds Umlaut: „die Gründe“. Core phrases: „aus diesem Grund“ (for this reason), „im Grunde“ (basically), „Grundstück“ (plot of land).',
        meanings: [
          ['reason / motive', 'Ursache / Erklärung', 'Aus privaten Gründen kann sie heute leider nicht kommen.'],
          ['land / property (Grund und Boden)', 'Grundstück', 'Die Preise für Grund und Boden sind stark gestiegen.'],
          ['bottom (sea/matter)', 'Boden / Basis', 'Wir müssen diesem Problem endlich auf den Grund gehen.'],
        ],
      }),
    ],
  },

  {
    id: 'vocab-07',
    orderNumber: 7,
    cefrLevel: 'B1',
    titleDe: 'B1 Wortschatz 7 · Bildung, Kurse & Wissen',
    titleEn: 'B1 Vocabulary 7 · Education, Study & Knowledge',
    themeDe: 'Schule & Ausbildung, typische Lern-Verben & Prüfungswortschatz',
    themeEn: 'Education false friends, aus/auf/nach/zu verbs & academic double meanings',
    descriptionDe:
      'Klärt „Gymnasium“ (kein Gym!), ausführlich, beweisen, bereits, bestehen aus vs. auf, beitragen/führen zu sowie Prüfung, setzen, stellen, Aufnahme & Zeichen.',
    descriptionEn:
      'Clarifies Gymnasium (not gym!), ausführlich, beweisen, bereits, bestehen aus vs. auf, and key academic multiple meanings like Prüfung, stellen, Aufnahme & Zeichen.',
    recommendedMinutes: 15,
    passThreshold: 12,
    questions: [
      meaningItem({
        num: 1,
        id: 'v7-01',
        term: 'das Gymnasium (Gymnasien)',
        posDe: 'Nomen',
        sentenceDe:
          'Nach der Grundschule hat sich unsere Tochter für ein sprachliches Gymnasium angemeldet.',
        sentenceEn:
          'After elementary school, our daughter registered for an academic high school / grammar school specializing in languages.',
        options: [
          [
            'a',
            'fitness center / gym',
            'Huge false friend! Fitness gym is „das Fitnessstudio“, and a school sports hall is „die Turnhalle“!',
            'Klassischer falscher Freund! Zum Sport geht man ins „Fitnessstudio“ oder in die „Turnhalle“!',
          ],
          [
            'b',
            'university campus',
            'University is „die Universität / Hochschule“.',
            'Universität kommt erst nach dem Abitur.',
          ],
          [
            'c',
            'academic secondary school (leading to Abitur)',
            'Correct: In Germany, Austria & Switzerland, „Gymnasium“ is the university-track secondary school.',
            'Richtig: Höhere weiterführende Schule (meist bis zum Abitur / zur Matura).',
          ],
          [
            'd',
            'kindergarten / preschool',
            'Preschool is „der Kindergarten“.',
            'Vorschule heißt „Kindergarten“.',
          ],
        ],
        correct: 'c',
        shortDe: '„das Gymnasium“ = academic high school / grammar school (Sport-Gym = Fitnessstudio).',
        shortEn: '“das Gymnasium” = academic secondary school (never sports gym!).',
        tipDe:
          'Der wahrscheinlich bekannteste falsche Freund im Themenbereich Schule & Sport: Gymnasium = school (grades 5–12/13); Gym = Fitnessstudio / Turnhalle!',
        tipEn:
          'Never confuse „Gymnasium“ (academic high school leading to Abitur) with English “gym” („Fitnessstudio“ / „Sporthalle“)!',
      }),
      meaningItem({
        num: 2,
        id: 'v7-02',
        term: 'die Erfahrung (-en)',
        posDe: 'Nomen',
        sentenceDe:
          'Für diese Führungsposition braucht man mindestens drei Jahre berufliche Erfahrung.',
        sentenceEn:
          'For this leadership position, you need at least three years of professional experience.',
        options: [
          [
            'a',
            'invention / discovery',
            'Invention is „die Erfindung“ (note the prefix „Erfind-“ vs „Erfahr-“!).',
            'Verwechslung: Invention heißt „die Erfindung“!',
          ],
          [
            'b',
            'practical experience',
            'Correct: Knowledge/skill gained over time through doing or living („Erfahrung sammeln / machen“).',
            'Richtig: Kenntnisse/Praxis, die man durch eigene Arbeit oder Erlebnisse gewonnen hat.',
          ],
          [
            'c',
            'expectation / hope',
            'Expectation is „die Erwartung“.',
            'Expectation heißt „die Erwartung“.',
          ],
          [
            'd',
            'explanation / reason',
            'Explanation is „die Erklärung“.',
            'Explanation heißt „die Erklärung“.',
          ],
        ],
        correct: 'b',
        shortDe: '„die Erfahrung“ = experience (Verb-Kollokation: Erfahrungen sammeln).',
        shortEn: '“die Erfahrung” = experience (usually „Erfahrung sammeln / machen“).',
        tipDe:
          'Merke: „Erfahrungen sammeln“ (gain experience) vs. „Erlebnis“ (a single memorable event). Nicht verwechseln mit „Erfindung“ (invention) oder „Erwartung“ (expectation)!',
        tipEn:
          'Commonly tested pairs: „Erfahrung“ (cumulative experience), „Erlebnis“ (single event), „Erfindung“ (invention).',
      }),
      meaningItem({
        num: 3,
        id: 'v7-03',
        term: 'ausführlich',
        posDe: 'Adjektiv / Adverb',
        sentenceDe:
          'Auf der Webseite finden Sie eine ausführliche Beschreibung aller Prüfungsaufgaben.',
        sentenceEn:
          'On the website you will find a detailed / comprehensive description of all exam tasks.',
        options: [
          [
            'a',
            'detailed / thorough / comprehensive',
            'Correct: „ausführlich“ means covering every point carefully without leaving gaps.',
            'Richtig: „ausführlich“ = genau / detailliert / gründlich (Gegenteil: kurz, knapp).',
          ],
          [
            'b',
            'brief / summarized',
            'Brief/concise is „kurz / knapp“ (exact opposite!).',
            'Kurz und knapp ist genau das Gegenteil.',
          ],
          [
            'c',
            'executable / clickable',
            'Executable is „ausführbar“ („-bar“ vs „-lich“!).',
            'Achtung Endung: „ausführbar“ (feasible/executable) vs. „ausführlich“ (detailed)!',
          ],
          [
            'd',
            'expensive / exclusive',
            'Exclusive/expensive is „exklusiv / teuer“.',
            'Teuer oder exklusiv hat mit „ausführlich“ nichts zu tun.',
          ],
        ],
        correct: 'a',
        shortDe: '„ausführlich“ = detailed / in depth (z. B. ausführlich erklären).',
        shortEn: '“ausführlich” = detailed / thorough / in full.',
        tipDe:
          'Häufiges Wort in Prüfungshinweisen und Kursbeschreibungen: „ausführliche Informationen / ausführlich diskutieren“.',
        tipEn:
          'Shows up constantly in course brochures & Reading ads: „ausführliche Beratung“ (detailed consultation).',
      }),
      meaningItem({
        num: 4,
        id: 'v7-04',
        term: 'empfehlen',
        posDe: 'Verb',
        sentenceDe:
          'Können Sie mir ein gutes zweisprachiges Wörterbuch für die B1-Vorbereitung empfehlen?',
        sentenceEn:
          'Can you recommend a good bilingual dictionary for B1 preparation to me?',
        options: [
          [
            'a',
            'to borrow / lend',
            'Borrow/lend is „ausleihen / verleihen“.',
            'Ausleihen heißt „ausleihen“.',
          ],
          [
            'b',
            'to order / command',
            'Ordering/commanding is „befehlen“ (only one letter off: „befehlen“ vs „empfehlen“!).',
            'Achtung Verwechslung: „befehlen“ = order/command, „empfehlen“ = recommend!',
          ],
          [
            'c',
            'to recommend / suggest',
            'Correct: „jemandem (Dat.) etwas (Akk.) empfehlen“ (Verb stammwechsel: er empfiehlt).',
            'Richtig: „jemandem einen Tipp geben / anraten“ (= to recommend; Nomen: die Empfehlung).',
          ],
          [
            'd',
            'to receive politely',
            'Receiving visitors is „empfangen“.',
            'Besuch empfangen heißt „empfangen“.',
          ],
        ],
        correct: 'c',
        shortDe: '„empfehlen (+ Dat.)“ = to recommend (er empfiehlt, hat empfohlen).',
        shortEn: '“empfehlen” = to recommend (noun: „die Empfehlung“).',
        tipDe:
          'Stammformen merken: empfehlen – empfiehlt – empfahl – hat empfohlen! Und in Sprechen Teil 1/3 Gold wert: „Ich kann Ihnen ... empfehlen“.',
        tipEn:
          'Notice the stem vowel change: „ich empfehle, du empfiehlst, er empfiehlt, empfohlen“ — don’t confuse with „befehlen“ (order).',
      }),
      meaningItem({
        num: 5,
        id: 'v7-05',
        term: 'erwähnen',
        posDe: 'Verb',
        sentenceDe:
          'In Ihrem Referat sollten Sie kurz erwähnen, warum erneuerbare Energien so wichtig sind.',
        sentenceEn:
          'In your presentation, you should briefly mention why renewable energies are so important.',
        options: [
          [
            'a',
            'to warn seriously',
            'Warning is „warnen“.',
            'Warnen heißt „warnen“.',
          ],
          [
            'b',
            'to choose / select',
            'Choosing/selecting is „auswählen“ (or „wählen“ — another „wähl-/wähn-“ sound trap!).',
            'Wählen heißt „auswählen“ (ohne „er-“ und mit „l“ statt „n“)!',
          ],
          [
            'c',
            'to wait patiently',
            'Waiting is „warten“.',
            'Warten heißt „to wait“.',
          ],
          [
            'd',
            'to mention / bring up',
            'Correct: „etwas (kurz/nebenbei) erwähnen“ = mention something in speech or writing.',
            'Richtig: „etwas kurz nennen / zur Sprache bringen“ (= to mention).',
          ],
        ],
        correct: 'd',
        shortDe: '„erwähnen“ = to mention („erwähnenswert“ = worth mentioning).',
        shortEn: '“erwähnen” = to mention.',
        tipDe:
          'Gern genutzt in telc Schreiben & Sprechen Teil 2: „Ich möchte noch erwähnen, dass...“ / „Wie bereits erwähnt...“.',
        tipEn:
          'Polite exam connector: „Wie bereits erwähnt...“ (As already mentioned...) / „Ich möchte noch erwähnen, dass...“.',
      }),
      meaningItem({
        num: 6,
        id: 'v7-06',
        term: 'beweisen',
        posDe: 'Verb',
        sentenceDe:
          'Mit dem Zertifikat können Sie offiziell beweisen, dass Sie das B1-Niveau erreicht haben.',
        sentenceEn:
          'With the certificate, you can officially prove that you have reached the B1 level.',
        options: [
          [
            'a',
            'to prove / demonstrate with evidence',
            'Correct: From „der Beweis“ (= proof) — to show clearly that something is true.',
            'Richtig: Durch Fakten oder Dokumente zeigen, dass etwas wahr ist (= to prove; Nomen: der Beweis).',
          ],
          [
            'b',
            'to move carefully',
            'Moving is „bewegen“.',
            'Bewegen heißt „to move“.',
          ],
          [
            'c',
            'to instruct / direct someone',
            'Directing/pointing out is „hinweisen / anweisen“.',
            'Hinweisen oder anweisen hat andere Vorsilben.',
          ],
          [
            'd',
            'to water plants',
            'Watering is „gießen / bewässern“.',
            'Gießen heißt „to water“.',
          ],
        ],
        correct: 'a',
        shortDe: '„beweisen“ = to prove (Nomen: der Beweis = proof).',
        shortEn: '“beweisen” = to prove (noun: „der Beweis“).',
        tipDe:
          'Stammformen: beweisen – bewies – hat bewiesen! Verwandt mit „hinweisen auf“ (point out) und „der Ausweis“ (ID card).',
        tipEn:
          'Part of a useful root family: „beweisen“ (prove), „hinweisen auf“ (point out), „der Ausweis“ (ID).',
      }),
      meaningItem({
        num: 7,
        id: 'v7-07',
        term: 'bereits',
        posDe: 'Adverb',
        sentenceDe:
          'Als wir um 18:10 Uhr ins Kino kamen, hatte der Hauptfilm bereits angefangen.',
        sentenceEn:
          'When we arrived at the cinema at 6:10 p.m., the main movie had already started.',
        options: [
          [
            'a',
            'ready / prepared',
            'False look-alike! Ready/prepared is „bereit“ (NO final -s!). „bereits“ means "already"!',
            'Riesige Falle! „bereit“ (ohne s) = ready; „bereits“ (mit s) = schon / already!',
          ],
          [
            'b',
            'already',
            'Correct: „bereits“ is a slightly more formal synonym for „schon“ (= already).',
            'Richtig: Gehobeneres Synonym für „schon“ (= already).',
          ],
          [
            'c',
            'wide / broad',
            'Wide/broad is „breit“ (no e before r!).',
            'Breit heißt „wide“ (ohne „e“ nach „b“).',
          ],
          [
            'd',
            'almost never',
            'Almost never is „fast nie“.',
            'Fast nie ist das Gegenteil.',
          ],
        ],
        correct: 'b',
        shortDe: '„bereits“ = already (vs. „bereit“ = ready!).',
        shortEn: '“bereits” = already (watch out: „bereit“ without -s = ready!).',
        tipDe:
          'Ein einziger Buchstabe ändert die ganze Bedeutung: „Sind Sie bereit?“ (Are you ready?) vs. „Sie ist bereits hier“ (She is already here)!',
        tipEn:
          'One -s changes everything: „bereit“ = ready; „bereits“ = already (synonym for „schon“); „breit“ = wide!',
        contrast: [
          ['already', 'bereits', 'Der Kurs hat bereits letzte Woche begonnen.'],
          ['ready', 'bereit', 'Bist du bereit für das Gespräch?'],
        ],
      }),
      meaningItem({
        num: 8,
        id: 'v7-08',
        term: 'eigentlich',
        posDe: 'Adverb / Partikel',
        sentenceDe:
          'Eigentlich wollte ich heute früh schlafen gehen, aber das Buch war einfach zu spannend.',
        sentenceEn:
          'Actually / originally I wanted to go to bed early today, but the book was simply too exciting.',
        options: [
          [
            'a',
            'self-owned / personal',
            'One’s own is „eigen“; „eigentlich“ introduces an original plan or polite casual question (= actually).',
            '„eigen“ heißt „own“, aber „eigentlich“ bedeutet „im Grunde / ursprünglich / actually“.',
          ],
          [
            'b',
            'actually / originally / as a matter of fact',
            'Correct: Used in two big ways: "actually/intended to... (but)" OR softening questions („Wo wohnst du eigentlich?“).',
            'Richtig: „Eigentlich..., aber...“ (ursprüngliche Absicht) oder in neugierigen Fragen (= by the way / actually).',
          ],
          [
            'c',
            'uniformly / identical',
            'Uniform is „einheitlich“.',
            'Einheitlich heißt „uniform“.',
          ],
          [
            'd',
            'strictly forbidden',
            'Forbidden is „verboten“.',
            'Verboten heißt „forbidden“.',
          ],
        ],
        correct: 'b',
        shortDe: '„eigentlich“ = actually / originally (oft vor „aber“ oder in Fragen).',
        shortEn: '“eigentlich” = actually / originally.',
        tipDe:
          'Wichtigste Verwendungsmuster: (1) „Eigentlich..., aber...“ (intended plan vs reality) und (2) in Fragen („Was machst du eigentlich beruflich?“ = So, what do you actually do?).',
        tipEn:
          'Never translate English “actually” as „aktuell“ — use „eigentlich“ (softening/plan vs reality) or „tatsächlich“ (factual fact)!',
      }),
      verbPrepItem({
        num: 9,
        id: 'v7-09',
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
        num: 10,
        id: 'v7-10',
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
      verbPrepItem({
        num: 11,
        id: 'v7-11',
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
        num: 12,
        id: 'v7-12',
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
        num: 13,
        id: 'v7-13',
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
        num: 14,
        id: 'v7-14',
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
      multiItem({
        num: 15,
        id: 'v7-15',
        term: 'die Prüfung (-en)',
        posDe: 'Nomen',
        sentenceDe:
          'Die technische Prüfung des Aufzugs findet morgen durch einen Experten statt, deshalb fährt der Lift zwischen 9 und 10 Uhr nicht.',
        sentenceEn:
          'The technical inspection / check of the elevator takes place tomorrow by an expert, so the lift will not run between 9 and 10 a.m.',
        options: [
          [
            'a',
            'academic school or language exam',
            'In school/courses „Prüfung“ means exam, yet an elevator undergoes a technical inspection!',
            'Im Kurs heißt „Prüfung“ Test/Examen, ein Aufzug macht aber eine technische Inspektion/Kontrolle!',
          ],
          [
            'b',
            'technical inspection / official review',
            'Correct: From „prüfen“ (= to test/inspect) -> technical check, audit, or review (like TÜV).',
            'Richtig: Von „prüfen“ (= kontrollieren) -> Überprüfung / technische Kontrolle (z. B. beim TÜV/Aufzug).',
          ],
          [
            'c',
            'practice rehearsal before a concert',
            'Rehearsal is „die Probe“ (often confused: „Probe“ = rehearsal/sample vs „Prüfung“ = test/inspection!).',
            'Verwechslung: Rehearsal heißt „die Probe“, nicht „Prüfung“.',
          ],
          [
            'd',
            'proof / receipt',
            'Proof is „der Nachweis / Beweis“.',
            'Proof heißt „Beweis / Nachweis“.',
          ],
        ],
        correct: 'b',
        shortDe: '„technische Prüfung“ eines Aufzugs = technical inspection / check.',
        shortEn: '“die Prüfung” here = technical inspection / check.',
        tipDe:
          '„Prüfung“ heißt nicht nur Sprach- oder Schulprüfung, sondern ganz allgemein jede Kontrolle/Inspektion (z. B. Fahrzeugprüfung, Qualitätsprüfung, Datenprüfung)!',
        tipEn:
          'Remember verb „prüfen“ (inspect, verify, test): „Prüfung“ means BOTH academic exam AND official/technical inspection!',
        meanings: [
          ['inspection / audit / quality check', 'Überprüfung / Kontrolle', 'Nach gründlicher Prüfung Ihrer Unterlagen erhalten Sie Antwort.'],
          ['exam / test', 'Examen / Leistungsnachweis', 'Nächste Woche habe ich meine B1-Deutschprüfung.'],
        ],
      }),
      multiItem({
        num: 16,
        id: 'v7-16',
        term: 'setzen',
        posDe: 'Verb',
        sentenceDe:
          'Zu Beginn des Kurses sollte sich jeder Lernende realistische und klare Wochenziele setzen.',
        sentenceEn:
          'At the beginning of the course, every learner should set realistic and clear weekly goals for themselves.',
        options: [
          [
            'a',
            'to sit down in a chair',
            'Sitting down („sich auf den Stuhl setzen“) applies to chairs/seats, not abstract weekly goals.',
            'Auf einen Stuhl setzen passt zu Orten, nicht zum Objekt „Ziele“.',
          ],
          [
            'b',
            'to set / establish (goals, deadlines, priorities)',
            'Correct: „sich (Dat.) ein Ziel / eine Frist setzen“ means to set a goal or deadline.',
            'Richtig: „sich ein Ziel / Prioritäten setzen“ = festlegen / bestimmen (= to set goals).',
          ],
          [
            'c',
            'to rely or bet on something (auf)',
            'Relying/investing in something uses „setzen auf + Akk.“ („Die Stadt setzt auf Solarenergie“).',
            '„auf Solarenergie setzen“ hat immer die Präposition „auf“.',
          ],
          [
            'd',
            'to save someone’s seat',
            'Saving a seat is „einen Platz freihalten“.',
            'Platz freihalten ist „freihalten“.',
          ],
        ],
        correct: 'b',
        shortDe: '„sich Ziele setzen“ = to set goals for oneself.',
        shortEn: '“setzen” here = to set (a goal / deadline).',
        tipDe:
          'Wichtige B1-Wendungen mit „setzen“: „sich setzen“ (sit down), „sich ein Ziel/Limit setzen“ (set a goal), „auf Qualität/Umwelt setzen“ (invest/bank on).',
        tipEn:
          'Also note „sich in den Bus setzen“ (sit down) vs. „etwas aufs Spiel setzen“ (put at risk) vs. „auf Digitalisierung setzen“ (focus/rely on).',
        meanings: [
          ['to set / establish (goal / deadline)', 'festlegen', 'Wir haben dem Handwerker eine Frist bis Freitag gesetzt.'],
          ['to sit down (sich setzen)', 'Platz nehmen', 'Bitte setzen Sie sich hier ans Fenster!'],
          ['to bank / rely on (setzen auf + Akk.)', 'vertrauen/investieren in', 'Viele Unternehmen setzen heute auf flexible Arbeitszeiten.'],
        ],
      }),
      multiItem({
        num: 17,
        id: 'v7-17',
        term: 'stellen',
        posDe: 'Verb',
        sentenceDe:
          'Am Ende des Vortrags hatten die Zuhörer fünfzehn Minuten Zeit, dem Referenten kritische Fragen zu stellen.',
        sentenceEn:
          'At the end of the talk, the audience had fifteen minutes to ask the speaker critical questions.',
        options: [
          [
            'a',
            'to place upright on a shelf or table',
            'Placing upright („die Vase auf den Tisch stellen“) fits physical objects, not questions.',
            'Physisch hinstellen (z. B. Flasche auf den Tisch) passt nicht zu „Fragen“.',
          ],
          [
            'b',
            'to ask / pose (a question) / submit (a request)',
            'Correct: In German you don’t "make" or "do" a question or request — „eine Frage / einen Antrag stellen“!',
            'Richtig: Feste deutsche Verbindung: „eine Frage stellen“ (= ask a question), „einen Antrag stellen“ (= submit an application)!',
          ],
          [
            'c',
            'to set an alarm clock',
            '„den Wecker stellen“ means setting an alarm clock.',
            '„den Wecker stellen“ bezieht sich auf Uhren/Wecker.',
          ],
          [
            'd',
            'to turn off a TV',
            'Turning off is „abstellen / ausschalten“.',
            'Ausschalten heißt „ausstellen / ausschalten“.',
          ],
        ],
        correct: 'b',
        shortDe: '„Fragen stellen“ = to ask questions (nie „Fragen machen“!).',
        shortEn: '“eine Frage stellen” = to ask / pose a question.',
        tipDe:
          'Pflicht-Kollokationen mit „stellen“ für B1: eine Frage stellen (ask a question), einen Antrag stellen (file a request), sich etwas vorstellen (imagine).',
        tipEn:
          'Key B1 collocations: „eine Frage stellen“ (ask a question), „einen Antrag stellen“ (apply), „den Wecker stellen“ (set alarm), „Vase auf den Tisch stellen“ (put upright).',
        meanings: [
          ['to ask / pose (a question / task)', 'vorbringen', 'Darf ich Ihnen noch eine persönliche Frage stellen?'],
          ['to file / submit (an application / deadline)', 'einreichen / setzen', 'Er hat beim Amt einen Antrag auf Wohngeld gestellt.'],
          ['to place upright / set (alarm)', 'hinstellen / einstellen', 'Ich habe meinen Wecker auf 6:30 Uhr gestellt.'],
        ],
      }),
      multiItem({
        num: 18,
        id: 'v7-18',
        term: 'die Aufnahme (-n)',
        posDe: 'Nomen',
        sentenceDe:
          'Vor der Aufnahme an dieser Musikhochschule müssen alle Bewerber ein kurzes Vorspiel bestehen.',
        sentenceEn:
          'Before admission to this music academy, all applicants must pass a short audition.',
        options: [
          [
            'a',
            'audio or video recording',
            '„Tonaufnahme / Fotoaufnahme“ relates to media recording, whereas here it precedes an audition at a university.',
            '„Ton-/Fotoaufnahme“ betrifft Medien; an einer Hochschule mit Vorspiel geht es um die Zulassung!',
          ],
          [
            'b',
            'admission / acceptance (into a school, club, hospital)',
            'Correct: From „aufnehmen“ (= to admit) — cf. „Aufnahmeprüfung“ (entrance exam)!',
            'Richtig: Von „aufnehmen“ (= zulassen) -> Zulassung / Immatrikulation (wie in „Aufnahmeprüfung“).',
          ],
          [
            'c',
            'snapshot / photograph',
            'Photo is also „Aufnahme“ in other contexts („eine tolle Aufnahme“), not university admission.',
            'Fotoaufnahme passt nicht zum Vorspiel vor Hochschulbeginn.',
          ],
          [
            'd',
            'bank loan approval',
            'Loan taking uses „Kreditaufnahme“.',
            'Kreditaufnahme gehört in die Finanzwelt.',
          ],
        ],
        correct: 'b',
        shortDe: '„Aufnahme an der Hochschule“ = admission / acceptance (wie in Aufnahmeprüfung).',
        shortEn: '“die Aufnahme” here = admission / acceptance.',
        tipDe:
          'Genau wie sein Verb „aufnehmen“ hat „die Aufnahme“ vier B1-Bedeutungen: Zulassung (admission), Ton-/Bildaufnahme (recording/photo), Krankenhausaufnahme (hospital intake), Kreditaufnahme (loan).',
        tipEn:
          'Connects directly to „aufnehmen“ and „Aufnahmeprüfung“ (entrance exam) / „Notaufnahme“ (emergency room intake).',
        meanings: [
          ['admission / intake (university, club, ER)', 'Zulassung', 'Die Aufnahme neuer Mitglieder erfolgt im September.'],
          ['recording / photograph', 'Audio-/Video- oder Fotoaufnahme', 'Die Live-Aufnahme des Konzerts klingt fantastisch.'],
        ],
      }),
      multiItem({
        num: 19,
        id: 'v7-19',
        term: 'das Zeichen (-)',
        posDe: 'Nomen',
        sentenceDe:
          'Als Zeichen der Dankbarkeit hat der ganze Kurs der Lehrerin zum Abschied Blumen geschenkt.',
        sentenceEn:
          'As a token / sign of gratitude, the whole course gave the teacher flowers as a farewell gift.',
        options: [
          [
            'a',
            'printed road sign',
            '„Verkehrszeichen“ is a road sign; „als Zeichen der Dankbarkeit“ means a symbolic gesture/token.',
            'Straßenschild ist „Verkehrszeichen“, aber Blumen als „Zeichen der Dankbarkeit“ ist ein Symbol!',
          ],
          [
            'b',
            'symbol / token / gesture',
            'Correct: „ein Zeichen von / für etwas“ = a clear sign or symbolic gesture of gratitude, peace, or respect.',
            'Richtig: „als Zeichen von/der ...“ bedeutet „als Symbol / Geste / Ausdruck“.',
          ],
          [
            'c',
            'sketch or drawing',
            'Drawing is „die Zeichnung“ (look-alike from the verb „zeichnen“ = to draw!).',
            'Achtung Verwechslung: Drawing heißt „die Zeichnung“, nicht „das Zeichen“!',
          ],
          [
            'd',
            'punctuation mark only',
            '„Satzzeichen / Fragezeichen“ is only one specific subtype (character/symbol).',
            'Satzzeichen (wie „?“) ist nur eine Teilbedeutung.',
          ],
        ],
        correct: 'b',
        shortDe: '„als Zeichen der Dankbarkeit“ = as a sign / token of gratitude.',
        shortEn: '“das Zeichen” here = token / symbol / gesture.',
        tipDe:
          '„das Zeichen“ (sign, symbol, character, gesture) vs. „die Zeichnung“ (drawing/sketch)! Also: „Verkehrszeichen“ (traffic sign), „Handzeichen“ (hand signal).',
        tipEn:
          'Check „Zeichen“ (sign/token/symbol/character) vs. „Zeichnung“ (drawing) vs. „Zeugnis“ (school report / reference letter)!',
        meanings: [
          ['sign / token / gesture (abstract)', 'Symbol / Geste', 'Das Händeschütteln gilt oft als Zeichen der Höflichkeit.'],
          ['traffic sign / character / signal', 'Schild / Schriftzeichen / Signal', 'Dieses Dokument darf maximal 500 Zeichen lang sein.'],
        ],
      }),
      multiItem({
        num: 20,
        id: 'v7-20',
        term: 'schreiben',
        posDe: 'Verb',
        sentenceDe:
          'Nächsten Mittwoch schreiben wir im Integrationskurs eine wichtige Zwischenprüfung über B1-Grammatik.',
        sentenceEn:
          'Next Wednesday in the integration course, we are taking / sitting an important midterm exam on B1 grammar.',
        options: [
          [
            'a',
            'to grade students’ homework as a teacher',
            'Students themselves say „eine Prüfung/Klausur schreiben“ (= to take a written exam)!',
            'Lehrer „korrigieren“ Prüfungen; Kursteilnehmer „schreiben eine Prüfung“ (= take an exam)!',
          ],
          [
            'b',
            'to take / sit a written test or exam',
            'Correct: In schools and universities, students say „eine Prüfung / Klassenarbeit / Klausur schreiben“ (= to take a test).',
            'Richtig: Im Deutschen sagt man „einen Test / eine Klausur schreiben“ = eine schriftliche Prüfung ablegen!',
          ],
          [
            'c',
            'to write a textbook for publication',
            'Writing a book isn’t done by the whole class together next Wednesday during a midterm.',
            'Als Kurs gemeinsam in 90 Minuten ist keine Buchveröffentlichung gemeint.',
          ],
          [
            'd',
            'to spell a word aloud',
            'Spelling a word aloud is „buchstabieren“ (or „Wie schreibt man das?“ = How is that spelled?).',
            'Laut Buchstaben nennen ist „buchstabieren“.',
          ],
        ],
        correct: 'b',
        shortDe: '„eine Prüfung schreiben“ = to take / sit an exam (nicht „eine Prüfung nehmen“!).',
        shortEn: '“eine Prüfung schreiben” = to take / sit a written exam.',
        tipDe:
          'Englisch „take an exam“ NIEMALS wörtlich mit „nehmen“ übersetzen! Auf Deutsch heißt es „eine Prüfung schreiben / machen / ablegen“!',
        tipEn:
          'Stop translating “take a test” as „einen Test nehmen“! In German students „schreiben“ (written) or „machen“ a test.',
        meanings: [
          ['to take / sit (an exam / test)', 'Prüfung ablegen', 'Habt ihr heute schon den Vokabeltest geschrieben?'],
          ['to spell (Wie schreibt man...?)', 'Rechtschreibung', 'Schreibt man „kennenlernen“ zusammen oder getrennt?'],
          ['to write (letter/message/essay)', 'verfassen', 'Ich schreibe dir heute Abend noch eine E-Mail.'],
        ],
      }),
    ],
  },

  {
    id: 'vocab-08',
    orderNumber: 8,
    cefrLevel: 'B1',
    titleDe: 'B1 Wortschatz 8 · Einkaufen, Preise & Geld',
    titleEn: 'B1 Vocabulary 8 · Shopping, Prices & Consumer Traps',
    themeDe: 'Verbraucher-Alltag, Konnektoren & Geld/Rechnungs-Bedeutungen',
    themeEn: 'Shopping false friends (Rezept, Fabrik, günstig), prepositions & consumer polysemy',
    descriptionDe:
      'Klärt typische Fallen wie „Rezept“ (recipe & prescription!) und „Fabrik“ (nie fabric!), Konnektoren (trotzdem, deshalb, wenigstens), verzichten/hoffen auf sowie Angebot, Schein & Rechnung.',
    descriptionEn:
      'Clarifies traps like Rezept (recipe & prescription) and Fabrik (factory, NOT fabric), consumer prepositions, and multi-meaning leisten, Angebot, Schein, kosten, wechseln & Rechnung.',
    recommendedMinutes: 15,
    passThreshold: 12,
    questions: [
      meaningItem({
        num: 1,
        id: 'v8-01',
        term: 'günstig',
        posDe: 'Adjektiv / Adverb',
        sentenceDe:
          'Im Winterschlussverkauf habe ich eine richtig gute Winterjacke sehr günstig bekommen.',
        sentenceEn:
          'In the winter clearance sale, I got a really good winter jacket at a very good / affordable price.',
        options: [
          [
            'a',
            'cheap / affordable / favorable',
            'Correct: Polite and positive way to say "inexpensive / good value" (better than „billig“, which can sound low-quality!).',
            'Richtig: Positives Wort für „preiswert / nicht teuer“ (oder bei Zeiten/Wetter: „günstige Gelegenheit / günstige Lage“).',
          ],
          [
            'b',
            'generous / kind-hearted',
            'Generous is „großzügig“.',
            'Generous heißt „großzügig“.',
          ],
          [
            'c',
            'overpriced / luxurious',
            'Overpriced is „überteuert“ (opposite).',
            'Überteuert ist das Gegenteil.',
          ],
          [
            'd',
            'suspicious / shady',
            'Suspicious is „verdächtig“.',
            'Verdächtig heißt „suspicious“.',
          ],
        ],
        correct: 'a',
        shortDe: '„günstig“ = affordable / good value / favorable (besser als „billig“).',
        shortEn: '“günstig” = inexpensive / good value / favorable.',
        tipDe:
          'Wichtige Nuance: „billig“ (cheap) klingt oft nach schlechter Qualität („billig gemacht“); „günstig / preiswert“ bedeutet „good price/value“!',
        tipEn:
          'Nuance tip: prefer „günstig“ or „preiswert“ over „billig“ when praising a good deal — „billig“ can imply shoddy quality.',
      }),
      meaningItem({
        num: 2,
        id: 'v8-02',
        term: 'das Rezept (-e)',
        posDe: 'Nomen',
        sentenceDe:
          'Für diese starken Antibiotika brauchen Sie unbedingt ein Rezept von Ihrem Hausarzt.',
        sentenceEn:
          'For these strong antibiotics, you definitely need a prescription from your family doctor.',
        options: [
          [
            'a',
            'shopping receipt / bill',
            'Huge false friend! Shopping receipt is „der Kassenbon / die Quittung“, NEVER „Rezept“!',
            'Riesiger falscher Freund! Der Einkaufszettel/Kassenbeleg heißt „Quittung / Kassenbon“, nie „Rezept“!',
          ],
          [
            'b',
            'cooking recipe OR doctor’s prescription',
            'Correct: „Rezept“ means BOTH a cooking recipe („Kochrezept“) and a medical prescription („Arztrezept“)!',
            'Richtig: In der Küche = „Kochrezept“, in der Apotheke/beim Arzt = „Arztrezept“ (prescription)!',
          ],
          [
            'c',
            'front desk / reception',
            'Reception desk is „die Rezeption“.',
            'Empfang im Hotel heißt „die Rezeption“.',
          ],
          [
            'd',
            'package leaflet inside medicine',
            'Package insert is „der Beipackzettel“.',
            'Der Zettel in der Medikamentenpackung heißt „Beipackzettel“.',
          ],
        ],
        correct: 'b',
        shortDe: '„das Rezept“ = medical prescription (Arzt) OR cooking recipe (Küche) — NIE receipt!',
        shortEn: '“das Rezept” = prescription OR recipe (never receipt = „Quittung/Kassenbon“!).',
        tipDe:
          'Doppelter Lernpunkt: „Rezept“ ≠ Receipt (= Quittung / Bon)! Stattdessen deckt „Rezept“ gleichzeitig Kochrezept UND ärztliches Rezept ab („rezeptpflichtig“ = prescription-only).',
        tipEn:
          'Two things at once: (1) NEVER confuse „Rezept“ with “receipt” („Kassenbon/Quittung“); (2) „Rezept“ means BOTH cooking recipe and doctor’s prescription!',
        contrast: [
          ['prescription (medical)', 'Arztrezept', 'Die Apotheke gibt dieses Medikament nur auf Rezept.'],
          ['recipe (cooking)', 'Kochrezept', 'Kannst du mir das Rezept für den Apfelkuchen geben?'],
          ['receipt (store proof of payment)', 'Kassenbon / Quittung', 'Haben Sie für den Umtausch noch den Kassenbon?'],
        ],
      }),
      meaningItem({
        num: 3,
        id: 'v8-03',
        term: 'die Fabrik (-en)',
        posDe: 'Nomen',
        sentenceDe:
          'Am Rand unserer Stadt steht eine moderne Fabrik, in der Autoteile hergestellt werden.',
        sentenceEn:
          'At the edge of our town stands a modern factory in which car parts are manufactured.',
        options: [
          [
            'a',
            'woven cloth / textile fabric',
            'False friend! Cloth/textile fabric is „der Stoff“ in German!',
            'Falscher Freund! Textilstoff heißt auf Deutsch „der Stoff“!',
          ],
          [
            'b',
            'department store',
            'Department store is „das Kaufhaus“.',
            'Kaufhaus heißt „department store“.',
          ],
          [
            'c',
            'factory / manufacturing plant',
            'Correct: Industrial plant where goods are manufactured (= „Werk“ / factory).',
            'Richtig: Industriebetrieb zur Produktion von Waren (= factory).',
          ],
          [
            'd',
            'brand / label',
            'Brand is „die Marke“.',
            'Marke heißt „brand“.',
          ],
        ],
        correct: 'c',
        shortDe: '„die Fabrik“ = factory (textile fabric = der Stoff!).',
        shortEn: '“die Fabrik” = factory (never English “fabric” = „der Stoff“).',
        tipDe:
          'Falscher Freund: „Fabrik“ = factory (wie „Fabrikarbeit“); Kleidungsstoff = „der Stoff“ (auch für Thema/Lernstoff)!',
        tipEn:
          'Don’t get caught by „Fabrik“ vs. English “fabric”! Factory = „Fabrik“; textile fabric = „Stoff“.',
      }),
      meaningItem({
        num: 4,
        id: 'v8-04',
        term: 'trotzdem',
        posDe: 'Adverb / Konnektor',
        sentenceDe:
          'Das Wetter war den ganzen Tag regnerisch; trotzdem haben wir einen langen Spaziergang gemacht.',
        sentenceEn:
          'The weather was rainy all day; nevertheless / even so, we went for a long walk.',
        options: [
          [
            'a',
            'therefore / for that reason',
            'Therefore is „deshalb / deswegen“ (cause -> expected effect, NOT unexpected contrast!).',
            '„deshalb“ nennt die logische Folge; „trotzdem“ drückt den Gegengrund / Widerspruch aus!',
          ],
          [
            'b',
            'although (subordinating conjunction)',
            '„obwohl“ sends the conjugated verb to the END; „trotzdem“ sits at Position 1 or 3 and keeps V2 word order!',
            '„obwohl“ ist ein Nebensatz-Verb-Ende-Wort; „trotzdem“ bedeutet trotzdem/nevertheless mit normaler Verbzweitstellung!',
          ],
          [
            'c',
            'in addition / besides',
            'In addition is „außerdem“.',
            'Außerdem heißt „besides / in addition“.',
          ],
          [
            'd',
            'nevertheless / even so / despite that',
            'Correct: Opposite of „deshalb“ — something happens against expectations („Es regnet -> trotzdem gehen wir raus“).',
            'Richtig: Gegenteil von „deshalb“ — etwas passiert entgegen der Erwartung (= trotzdem / dennoch).',
          ],
        ],
        correct: 'd',
        shortDe: '„trotzdem“ = nevertheless / even so (Position 1 + Verb!).',
        shortEn: '“trotzdem” = nevertheless / despite that.',
        tipDe:
          'B1-Konnektor-Test-Liebling: „Es regnet“ + (1) „trotzdem“ (überraschend rausgehen) vs. (2) „deshalb“ (logisch drinnen bleiben)!',
        tipEn:
          'In Sprachbausteine Part 1, check the logic: expected result = „deshalb“; surprising contrast = „trotzdem“ (always followed by conjugated Verb in main clause)!',
      }),
      meaningItem({
        num: 5,
        id: 'v8-05',
        term: 'deshalb',
        posDe: 'Adverb / Konnektor',
        sentenceDe:
          'Die Lieferkosten waren sehr hoch, deshalb haben wir die Möbel direkt im Laden abgeholt.',
        sentenceEn:
          'The delivery costs were very high; therefore / that’s why we picked up the furniture directly at the store.',
        options: [
          [
            'a',
            'therefore / that’s why / so',
            'Correct: „deshalb“ (= deswegen / darum) introduces a logical consequence.',
            'Richtig: „deshalb“ (Synonym: deswegen / darum) leitet die logische Folge ein (= therefore).',
          ],
          [
            'b',
            'because (subordinating)',
            '„weil“ introduces the REASON (verb at end); „deshalb“ introduces the CONSEQUENCE (verb immediately after)!',
            'Achtung Richtung! „weil“ nennt den Grund; „deshalb“ nennt die Konsequenz/Folge!',
          ],
          [
            'c',
            'despite that / however',
            'Despite that is „trotzdem“.',
            'Trotzdem ist genau die Gegenrichtung!',
          ],
          [
            'd',
            'halfway / partly',
            '„halb“ (half) inside „deshalb“ is NOT the word „halfway“ („teilweise“) — „des-halb“ means "for that reason".',
            '„halb“ hat hier nichts mit „50 % / teilweise“ zu tun – „deshalb“ = darum/therefore!',
          ],
        ],
        correct: 'a',
        shortDe: '„deshalb“ = therefore / that’s why (nennt die Folge + Verb Position 2).',
        shortEn: '“deshalb” = therefore / for that reason.',
        tipDe:
          'Richtung merken: Grund + deshalb + Folge („Es regnet, deshalb bleibe ich zu Hause“) ↔ Folge + weil + Grund („Ich bleibe zu Hause, weil es regnet“)!',
        tipEn:
          'Flip-rule: Cause -> „deshalb“ + Verb + Result; vs. Result -> „weil“ + Cause + Verb-at-end.',
      }),
      meaningItem({
        num: 6,
        id: 'v8-06',
        term: 'sogar',
        posDe: 'Gradpartikel / Adverb',
        sentenceDe:
          'Das neue Einkaufszentrum hat montags bis samstags geöffnet, und manche Bäckereien machen sogar am Sonntag auf.',
        sentenceEn:
          'The new shopping center is open Monday to Saturday, and some bakeries even open on Sunday.',
        options: [
          [
            'a',
            'not at all',
            '„gar nicht“ = not at all (opposite! Don’t mix up „sogar“ vs „gar nicht“!).',
            'Riesige Falle wegen „gar“! „gar nicht“ = not at all; „sogar“ = sogar / even (mehr als erwartet)!',
          ],
          [
            'b',
            'even (going beyond expectations)',
            'Correct: „sogar“ emphasizes something surprising that goes further than expected.',
            'Richtig: „sogar“ steigert eine Aussage (= sogar noch / überraschenderweise auch).',
          ],
          [
            'c',
            'usually / mostly',
            'Mostly is „meistens“.',
            'Meistens heißt „usually“.',
          ],
          [
            'd',
            'hardly / rarely',
            'Hardly/rarely is „kaum / selten“.',
            'Kaum oder selten ist das Gegenteil.',
          ],
        ],
        correct: 'b',
        shortDe: '„sogar“ = even (Steigerung über das Erwartete hinaus).',
        shortEn: '“sogar” = even (emphatic surprise).',
        tipDe:
          'Aufgepasst wegen ähnlichem Klang: „sogar“ (even — extra überraschend positiv/negativ) vs. „gar nicht“ (not at all) vs. „sofort“ (immediately)!',
        tipEn:
          'Don’t confuse „sogar“ (even: „Sie spricht sogar vier Sprachen“) with „gar nicht“ (not at all) or „sofort“ (immediately).',
      }),
      meaningItem({
        num: 7,
        id: 'v8-07',
        term: 'wenigstens',
        posDe: 'Adverb',
        sentenceDe:
          'Der Flug hatte zwar zwei Stunden Verspätung, aber wenigstens ist unser Gepäck komplett angekommen.',
        sentenceEn:
          'The flight was delayed by two hours, it’s true, but at least all our luggage arrived safely.',
        options: [
          [
            'a',
            'at the very most (maximum)',
            'Maximum is „höchstens“ (opposite direction!).',
            'Maximal heißt „höchstens“, genau entgegengesetzt!',
          ],
          [
            'b',
            'at least (silver lining / reassuring)',
            'Correct: Expresses relief that something positive still remained despite a drawback (cf. „zumindest“).',
            'Richtig: Drückt Erleichterung / einen kleinen Trost aus (= wenigstens / immerhin / at least).',
          ],
          [
            'c',
            'too little / insufficient',
            'Too little is „zu wenig“.',
            'Zu wenig heißt „too little“.',
          ],
          [
            'd',
            'the fewest / almost nobody',
            'The fewest is „die wenigsten“.',
            '„die wenigsten Menschen“ = fewest people; „wenigstens“ = at least (immerhin)!',
          ],
        ],
        correct: 'b',
        shortDe: '„wenigstens“ = at least (Trost/Erleichterung, oft nach „aber“).',
        shortEn: '“wenigstens” = at least (reassuring silver lining).',
        tipDe:
          '„wenigstens“ / „zumindest“ (at least) vs. „höchstens“ (at most) vs. „die wenigsten“ (the fewest)!',
        tipEn:
          'Compare three B1 quantity adverbs: „wenigstens / mindestens“ (at least), „höchstens“ (at most), „die wenigsten“ (the fewest people).',
      }),
      meaningItem({
        num: 8,
        id: 'v8-08',
        term: 'zufrieden',
        posDe: 'Adjektiv',
        sentenceDe:
          'Die Kunden waren mit dem freundlichen Service und der Qualität der Produkte sehr zufrieden.',
        sentenceEn:
          'The customers were very satisfied / pleased with the friendly service and the quality of the products.',
        options: [
          [
            'a',
            'accidental / by chance',
            'By chance is „zufällig“ (starts with „zuf-“, big confusion risk!).',
            'Verwechslung mit „zufällig“ (= accidental/by chance)!',
          ],
          [
            'b',
            'peaceful / quiet',
            'Peaceful is „friedlich“ (notice „Frieden“ = peace is inside „zufrieden“!).',
            'Friedlich heißt „friedlich“; mit „zu-“ heißt es „zufrieden“ (satisfied)!',
          ],
          [
            'c',
            'satisfied / content / pleased',
            'Correct: Expresses contentment/satisfaction („zufrieden sein mit + Dat.“).',
            'Richtig: „zufrieden (mit + Dat.)“ = glücklich über ein Ergebnis / zufrieden gestellt.',
          ],
          [
            'd',
            'frustrated / annoyed',
            'Frustrated/dissatisfied is „unzufrieden / enttäuscht“.',
            'Unzufrieden ist das Gegenteil.',
          ],
        ],
        correct: 'c',
        shortDe: '„zufrieden“ = satisfied / pleased (Gegenteil: unzufrieden).',
        shortEn: '“zufrieden” = satisfied / content.',
        tipDe:
          'Merkhilfe gegen Verwechslungen: „zuFRIEDen“ (inner peace -> satisfied); „zuFÄLLig“ (falls by chance -> accidental); „zuverLÄSSig“ (can rely -> reliable).',
        tipEn:
          'Three „zu-“ adjectives learners mix up: „zufrieden“ (satisfied), „zufällig“ (accidental), „zuverlässig“ (reliable).',
      }),
      verbPrepItem({
        num: 9,
        id: 'v8-09',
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
        num: 10,
        id: 'v8-10',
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
        num: 11,
        id: 'v8-11',
        term: 'riechen',
        sentenceDe:
          'Mmmh, in der Bäckerei riecht es morgens immer wunderbar ___ frischem Brot und Zimt.',
        sentenceEn:
          'Mmmh, in the bakery in the morning it always smells wonderful of fresh bread and cinnamon.',
        options: [
          [
            'a',
            'wie',
            'While „wie“ compares things, smelling/tasting OF a substance uses „riechen/schmecken nach + Dativ“!',
            'Geruch/Geschmack nach einem konkreten Inhalt verwendet „nach + Dativ“ (riechen nach frischem Brot)!',
          ],
          [
            'b',
            'von',
            'English "smell of" tricks learners into „von“ — German requires „nach + Dativ“!',
            'Englisch „smell of“ verführt zu „von“ – auf Deutsch sagt man „riechen nach + Dativ“!',
          ],
          [
            'c',
            'nach',
            'Correct: „riechen nach + Dativ“ („nach frischem Brot“).',
            'Richtig: „riechen nach + Dativ“ (= smell of).',
          ],
          [
            'd',
            'auf',
            '„auf“ is wrong after „riechen“.',
            '„auf“ passt nicht zu „riechen“.',
          ],
        ],
        correct: 'c',
        shortDe: 'riechen nach + Dativ (= to smell of, wie „schmecken nach“).',
        shortEn: 'riechen nach + Dative (= to smell of).',
        ruleDe:
          'Sinnesverben mit Inhaltsangabe nehmen immer „nach + Dativ“: „riechen nach“ (smell of) und „schmecken nach“ (taste of)!',
        ruleEn:
          'Sensory verbs take „nach + Dative“ (not „von“!): „riechen nach“ (smell of) and „schmecken nach“ (taste of).',
      }),
      verbPrepItem({
        num: 12,
        id: 'v8-12',
        term: 'schmecken',
        sentenceDe:
          'Dieses besondere Eis schmeckt überraschend intensiv ___ frischen Erdbeeren und Minze.',
        sentenceEn:
          'This special ice cream tastes surprisingly strongly of fresh strawberries and mint.',
        options: [
          [
            'a',
            'nach',
            'Correct: „schmecken nach + Dativ“ („nach frischen Erdbeeren“).',
            'Richtig: „schmecken nach + Dativ“ (Wonach schmeckt das? – nach Erdbeeren).',
          ],
          [
            'b',
            'von',
            '„von“ is wrong; tasting of an ingredient uses „nach“.',
            '„von“ steht nie bei „schmecken“.',
          ],
          [
            'c',
            'mit',
            '„mit“ describes an added topping, whereas „taste of“ is „schmecken nach“.',
            'Geschmacksrichtung selbst drückt man mit „schmecken nach + Dativ“ aus.',
          ],
          [
            'd',
            'für',
            '„für“ is incorrect after „schmecken“.',
            '„für“ passt nicht zu „schmecken“.',
          ],
        ],
        correct: 'a',
        shortDe: 'schmecken nach + Dativ (= to taste of/like a flavor).',
        shortEn: 'schmecken nach + Dative (= to taste of).',
        ruleDe:
          'Fragewort dazu: „Wonach schmeckt die Suppe?“ – „Nach Knoblauch!“ („nach + Dativ“).',
        ruleEn:
          'Question form: „Wonach schmeckt das?“ (= What does it taste of?) — „Nach + Dative“.',
      }),
      verbPrepItem({
        num: 13,
        id: 'v8-13',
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
        num: 14,
        id: 'v8-14',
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
      multiItem({
        num: 15,
        id: 'v8-15',
        term: 'leisten',
        posDe: 'Verb',
        sentenceDe:
          'Die Mieten im Stadtzentrum sind so hoch geworden, dass sich junge Familien dort kaum noch eine Wohnung leisten können.',
        sentenceEn:
          'Rents in the city center have become so high that young families can barely afford an apartment there anymore.',
        options: [
          [
            'a',
            'to afford financially (sich etwas leisten)',
            'Correct: Reflexive „sich (Dat.) etwas (Akk.) leisten können“ = to be able to afford something.',
            'Richtig: „sich (Dat.) etwas leisten können“ = genug Geld (oder Zeit) für etwas haben (= afford).',
          ],
          [
            'b',
            'to administer / provide first aid',
            '„Erste Hilfe leisten“ (provide first aid) or „einen Beitrag leisten“ is non-reflexive!',
            '„Erste Hilfe / einen Beitrag leisten“ steht ohne „sich“!',
          ],
          [
            'c',
            'to deliver parcels to homes',
            'Delivering is „liefern / zustellen“.',
            'Ausliefern heißt „liefern“.',
          ],
          [
            'd',
            'to lend money to a friend',
            'Lending is „leihen“ (close look-alike: „leihen“ vs „leisten“!).',
            'Geld leihen heißt „leihen“, nicht „leisten“.',
          ],
        ],
        correct: 'a',
        shortDe: '„sich etwas leisten können“ = to be able to afford something.',
        shortEn: '“sich leisten” = to afford (without sich: perform/provide e.g. Erste Hilfe).',
        tipDe:
          'Super wichtig: „sich (Dat.) etwas leisten“ = afford („Ich kann mir ein neues Auto nicht leisten“). Ohne „sich“: „Erste Hilfe leisten“ (render first aid), „einen Beitrag leisten“ (make a contribution).',
        tipEn:
          'Reflexive „sich etwas leisten“ = afford; non-reflexive „Erste Hilfe / einen Beitrag leisten“ = render/contribute. Don’t mix up with „leihen“ (lend)!',
        meanings: [
          ['to afford (sich Dat. + Akk.)', 'bezahlen können', 'Im Urlaub leisten wir uns diesmal ein besseres Hotel.'],
          ['to render / make (contribution, first aid)', 'erbringen', 'Bei einem Unfall muss jeder Erste Hilfe leisten.'],
        ],
      }),
      multiItem({
        num: 16,
        id: 'v8-16',
        term: 'das Angebot (-e)',
        posDe: 'Nomen',
        sentenceDe:
          'Bevor wir die Malerfirma beauftragen, holen wir erst ein schriftliches Angebot mit den genauen Preisen ein.',
        sentenceEn:
          'Before hiring the painting company, we will first obtain a written price quote / estimate with the exact prices.',
        options: [
          [
            'a',
            'supermarket discount / special on sale',
            '„Im Angebot sein“ in supermarkets means on special/discounted; with tradespeople it is a formal quote.',
            'Im Supermarkt heißt „im Angebot“ = reduziert; bei Handwerkern ist ein „Angebot“ der Kostenvoranschlag!',
          ],
          [
            'b',
            'written quote / cost estimate',
            'Correct: In services and B2B contracts, „ein Angebot einholen / annehmen“ = price quote/proposal.',
            'Richtig: Bei Firmen/Dienstleistern meint „Angebot“ einen verbindlichen Preisvorschlag / Kostenvoranschlag.',
          ],
          [
            'c',
            'command / instruction',
            'Instruction/command is „das Gebot / der Befehl“ (do not mix up „Gebot“ vs „Angebot“!).',
            'Befehl/Vorschrift heißt „Gebot“, nicht „Angebot“.',
          ],
          [
            'd',
            'invoice after work is finished',
            'Invoice after work is „die Rechnung“.',
            'Nach der Arbeit kommt erst „die Rechnung“, vorher fragt man nach dem „Angebot“.',
          ],
        ],
        correct: 'b',
        shortDe: '„schriftliches Angebot“ vor Auftrag = written quote / estimate.',
        shortEn: '“das Angebot” here = written price quote / proposal.',
        tipDe:
          'Drei Bedeutungen im B1-Alltag: (1) Job-/Stellenangebot (job offer), (2) Sonderangebot / im Angebot (on sale!), (3) schriftliches Preisangebot von Firmen (quote).',
        tipEn:
          'One word with 3 essential B1 meanings: „Sonderangebot“ (sale discount), „Stellenangebot“ (job offer), „Preisangebot“ (company quote).',
        meanings: [
          ['written quote / estimate', 'Preisvorschlag / Kostenvoranschlag', 'Die Firma hat uns ein faires Angebot geschickt.'],
          ['discount / special offer (im Angebot)', 'reduziert im Handel', 'Diese Woche sind Äpfel und Tomaten im Angebot.'],
          ['range of goods/courses / job offer', 'Auswahl / Offerte', 'Die Volkshochschule hat ein großes Kursangebot.'],
        ],
      }),
      multiItem({
        num: 17,
        id: 'v8-17',
        term: 'der Schein (-e)',
        posDe: 'Nomen',
        sentenceDe:
          'Tut mir leid, können Sie den 100-Euro-Schein wechseln? Ich habe leider keine kleineren Münzen dabei.',
        sentenceEn:
          'I’m sorry, can you change this 100-euro banknote / bill? Unfortunately I don’t have smaller coins with me.',
        options: [
          [
            'a',
            'glow / shine of a lamp',
            '„Sonnenschein / Kerzenschein“ means shine/glow of light.',
            'Lichtglanz (Sonnenschein) passt nicht zu 100 Euro und Münzen.',
          ],
          [
            'b',
            'official license or certificate',
            '„Führerschein / Impfschein / Krankenschein“ means certificate/license, whereas 100-Euro means paper money.',
            'Bei Dokumenten (Führerschein) meint „-schein“ Ausweis; mit „100-Euro“ meint es Papiergeld!',
          ],
          [
            'c',
            'appearance / illusion',
            '„Der Schein trügt“ (= Appearances are deceiving) is a fixed proverb.',
            '„Der Schein trügt“ (= äußerer Eindruck) passt nicht zu Münzen.',
          ],
          [
            'd',
            'banknote / paper bill',
            'Correct: In cash payments, „der Schein“ (= Geldschein) contrasts with „die Münze“ (coin).',
            'Richtig: Beim Bezahlen ist „der Schein“ (= Geldschein) das Papiergeld im Gegensatz zu Münzen.',
          ],
        ],
        correct: 'd',
        shortDe: '„100-Euro-Schein“ = 100-euro banknote / bill (auch in Führerschein / Sonnenschein).',
        shortEn: '“der Schein” here = banknote / bill.',
        tipDe:
          'Wortfamilie mit vier häufigen B1-Gesichtern: Geldschein (banknote), Führerschein (driver’s license), Sonnenschein (sunshine), „Der Schein trügt“ (appearances deceive).',
        tipEn:
          'Notice how „Schein“ appears everywhere at B1: „Geldschein“ (bill), „Führerschein“ (license), „Krankenschein“ (sick note), „Sonnenschein“ (sunshine).',
        meanings: [
          ['banknote / paper money', 'Geldschein', 'Haben Sie vielleicht einen kleineren Schein?'],
          ['certificate / license (-schein)', 'offizielles Dokument', 'Für diese Tätigkeit braucht man einen Führerschein.'],
          ['shine / glow / appearance', 'Licht / äußerer Eindruck', 'Wir saßen abends draußen bei Kerzenschein.'],
        ],
      }),
      multiItem({
        num: 18,
        id: 'v8-18',
        term: 'kosten',
        posDe: 'Verb',
        sentenceDe:
          'Eine völlig neue Fremdsprache bis zum B2-Niveau zu lernen, kostet viel Geduld, Zeit und Disziplin.',
        sentenceEn:
          'Learning a completely new foreign language up to B2 level takes / requires a lot of patience, time, and discipline.',
        options: [
          [
            'a',
            'to take / require (time, effort, patience)',
            'Correct: Figuratively, „kosten“ doesn’t just apply to money — it means costing/requiring effort, nerves, or time!',
            'Richtig: Nicht nur bei Geld – „viel Zeit/Kraft/Nerven kosten“ bedeutet „erfordern / verlangen“.',
          ],
          [
            'b',
            'to taste / try a spoonful of food',
            'Tasting food („die Suppe kosten“) is common in recipes/southern German, not with „Geduld“.',
            'Essen probieren („Suppe kosten“) passt nicht zu Geduld und Zeit.',
          ],
          [
            'c',
            'to buy on credit',
            'Buying on credit is „auf Kredit kaufen“.',
            'Auf Kredit kaufen hat nichts mit „kosten“ zu tun.',
          ],
          [
            'd',
            'to waste unnecessarily',
            'Wasting is „verschwenden“.',
            'Verschwenden heißt „to waste“.',
          ],
        ],
        correct: 'a',
        shortDe: '„Zeit / Geduld kosten“ = to take / require time or patience.',
        shortEn: '“kosten” here = to take / require (time, effort, nerves).',
        tipDe:
          'Ausdrucksstarke B1-Wendungen: „viel Zeit / Mühe / Nerven kosten“ (take effort/nerves) — und in Österreich/Süddeutschland heißt „kosten“ auch „probieren“ (taste food)!',
        tipEn:
          'Even if no price tag is mentioned, „etwas kostet Zeit / Überwindung / Nerven“ means it demands/takes effort!',
        meanings: [
          ['to take / require (effort, time, nerves)', 'verlangen / beanspruchen', 'Der Umzug hat uns viel Kraft und Nerven gekostet.'],
          ['to cost (money / price)', 'einen Preis haben', 'Wie viel kostet die Fahrkarte hin und zurück?'],
          ['to taste (food/drink, esp. regional)', 'probieren', 'Möchten Sie mal meinen selbst gemachten Käse kosten?'],
        ],
      }),
      multiItem({
        num: 19,
        id: 'v8-19',
        term: 'wechseln',
        posDe: 'Verb',
        sentenceDe:
          'Nach fünf Jahren in derselben Firma möchte Jonas endlich seinen Beruf wechseln und etwas Neues anfangen.',
        sentenceEn:
          'After five years at the same company, Jonas finally wants to change his job / profession and start something new.',
        options: [
          [
            'a',
            'to break money into smaller bills',
            'Breaking cash is „Geld wechseln“, whereas „Beruf wechseln“ means changing careers/roles.',
            'Geld in kleinere Münzen wechseln bezieht sich aufs Zahlen, hier wechselt Jonas den Beruf.',
          ],
          [
            'b',
            'to exchange / switch / change (career, lane, bank)',
            'Correct: In German, „wechseln“ replaces one X with another X (job, school, clothes, tires, money) — unlike „sich verändern“ (transform)!',
            'Richtig: „wechseln“ heißt, etwas A gegen ein neues B austauschen (Beruf, Schule, Reifen, Kontonummer).',
          ],
          [
            'c',
            'to modify one small paragraph',
            'Modifying/editing an existing thing is „ändern / verändern“.',
            'Bestehendes modifizieren heißt „ändern“, während „wechseln“ (exchange/switch) ein neues nimmt.',
          ],
          [
            'd',
            'to cancel without replacement',
            'Cancelling without replacement is „kündigen / streichen“.',
            'Komplett ohne Ersatz beenden heißt „kündigen“.',
          ],
        ],
        correct: 'b',
        shortDe: '„den Beruf wechseln“ = to switch/change careers (Geld/Schule/Spur wechseln).',
        shortEn: '“wechseln” here = to switch / change (from one to another).',
        tipDe:
          'Englisch „change“ = DREI deutsche Verben! (1) A durch B ersetzen -> wechseln (job, clothes, money), (2) modifizieren -> ändern/verändern (time, plan), (3) Zug/Bus -> umsteigen!',
        tipEn:
          'Master the English “change” split: „wechseln“ (swap A for B: money, job, tires, lane), „ändern“ (alter/modify: date, plan), „umsteigen“ (transfer trains)!',
        meanings: [
          ['to change / switch (job, school, lane, tires)', 'ersetzen / tauschen', 'Wir mussten die alte Firma verlassen und den Anbieter wechseln.'],
          ['to break / exchange (money / currency)', 'umtauschen', 'Wo kann ich hier Euro in Schweizer Franken wechseln?'],
        ],
      }),
      multiItem({
        num: 20,
        id: 'v8-20',
        term: 'die Rechnung (-en)',
        posDe: 'Nomen',
        sentenceDe:
          'Nach der Lieferung der neuen Waschmaschine haben wir die Rechnung innerhalb von zehn Tagen überwiesen.',
        sentenceEn:
          'After delivery of the new washing machine, we transferred / paid the invoice within ten days.',
        options: [
          [
            'a',
            'arithmetic calculation on a whiteboard',
            'Math calculation uses „Rechenaufgabe / Rechnung“, whereas transferring money after delivery refers to an invoice.',
            'Mathe-Rechnung passt nicht zu „überweisen“ nach einer Lieferung.',
          ],
          [
            'b',
            'official invoice / bill to be paid',
            'Correct: Both a restaurant bill („Die Rechnung, bitte!“) and a formal company invoice („Rechnung überweisen“) are „die Rechnung“.',
            'Richtig: Sowohl im Restaurant als auch nach Lieferungen heißt der Zahlungsbeleg „die Rechnung“ (= invoice / bill).',
          ],
          [
            'c',
            'warranty / repair certificate',
            'Warranty is „die Garantie“.',
            'Garantie heißt „die Garantie“.',
          ],
          [
            'd',
            'customer delivery order',
            'Order is „die Bestellung“.',
            'Bestellung heißt „order“.',
          ],
        ],
        correct: 'b',
        shortDe: '„Rechnung überweisen“ = pay the invoice / bill (Alltag: „Die Rechnung, bitte!“).',
        shortEn: '“die Rechnung” here = invoice / bill.',
        tipDe:
          'Nützliche B1-Phrasen: „auf Rechnung kaufen“ (buy on invoice/pay later), „Die Rechnung geht auf mich!“ (The bill is on me!), „eine Rechnung stellen/bezahlen“.',
        tipEn:
          'Remember: paper receipt already paid in cash/card at checkout = „Kassenbon / Quittung“; bill/invoice you still have to pay = „Rechnung“.',
        meanings: [
          ['invoice / bill', 'Zahlungsaufforderung', 'Zahlen Sie zusammen oder getrennt? – Getrennte Rechnungen, bitte!'],
          ['math calculation / account', 'Rechenvorgang / Kalkulation', 'Deine Rechnung am Ende geht leider nicht auf.'],
        ],
      }),
    ],
  },

  {
    id: 'vocab-09',
    orderNumber: 9,
    cefrLevel: 'B1',
    titleDe: 'B1 Wortschatz 9 · Gefühle, Charakter & Kontakte',
    titleEn: 'B1 Vocabulary 9 · Emotions, Character & Social Skills',
    themeDe: 'Menschen beschreiben, Gesprächsverben & emotionale Nuancen',
    themeEn: 'Character false friends (sensibel, vernünftig), mit/von/über verbs & polysemy',
    descriptionDe:
      'Klärt „sensibel“ (nie sensible!) vs. „vernünftig“, enttäuscht, begeistert, Verständnis, erzählen/unterhalten/umgehen mit sowie Einstellung, drücken, fremd & klappen.',
    descriptionEn:
      'Focuses on sensibel vs. vernünftig, character adjectives, social prepositional verbs (umgehen mit, sich unterhalten), and multi-meaning Einstellung, drücken, treten & klappen.',
    recommendedMinutes: 15,
    passThreshold: 12,
    questions: [
      meaningItem({
        num: 1,
        id: 'v9-01',
        term: 'sensibel',
        posDe: 'Adjektiv',
        sentenceDe:
          'Man sollte bei Kritik vorsichtig sprechen, weil Lukas sehr sensibel auf negative Bemerkungen reagiert.',
        sentenceEn:
          'One should speak carefully when giving criticism because Lukas reacts very sensitively to negative remarks.',
        options: [
          [
            'a',
            'sensible / practical / wise',
            'Classic false friend! English "sensible" is „vernünftig“, NEVER „sensibel“!',
            'Klassischer falscher Freund! Englisch „sensible“ heißt auf Deutsch „vernünftig“, nie „sensibel“!',
          ],
          [
            'b',
            'sensitive / easily hurt / delicate',
            'Correct: „sensibel“ = emotionally sensitive, delicate, or fragile (also „sensible Daten“ = sensitive data!).',
            'Richtig: „sensibel“ bedeutet „feinfühlig / empfindlich / verletzlich“ (= sensitive).',
          ],
          [
            'c',
            'strict / uncompromising',
            'Strict is „streng“.',
            'Streng heißt „strict“.',
          ],
          [
            'd',
            'rude / impolite',
            'Impolite is „unhöflich“.',
            'Unhöflich heißt „rude“.',
          ],
        ],
        correct: 'b',
        shortDe: '„sensibel“ = sensitive (NIE sensible = vernünftig!).',
        shortEn: '“sensibel” = sensitive (English “sensible” = „vernünftig“!).',
        tipDe:
          'Das Zwillings-Paar gegen falsche Freunde: sensibel = sensitive; vernünftig = sensible!',
        tipEn:
          'Flip the English trap in your head: „sensibel“ = sensitive; „vernünftig“ = sensible.',
        contrast: [
          ['sensitive (emotion / skin / data)', 'sensibel', 'Nach der Krankheit hat sie sehr sensibel reagiert.'],
          ['sensible / reasonable (mind)', 'vernünftig', 'Das ist eine sehr vernünftige Entscheidung.'],
        ],
      }),
      meaningItem({
        num: 2,
        id: 'v9-02',
        term: 'vernünftig',
        posDe: 'Adjektiv / Adverb',
        sentenceDe:
          'Es wäre wirklich vernünftig, vor dem Kauf der alten Waschmaschine noch einen Experten zu fragen.',
        sentenceEn:
          'It would really be sensible / reasonable to ask an expert before buying the old washing machine.',
        options: [
          [
            'a',
            'sensible / reasonable / wise',
            'Correct: Built from „die Vernunft“ (reason/common sense) — rational, sensible, practical.',
            'Richtig: Von „die Vernunft“ -> klug / realistisch / mit Verstand (= sensible / reasonable).',
          ],
          [
            'b',
            'unnecessary / pointless',
            'Pointless is „sinnlos / unnötig“.',
            'Sinnlos ist genau das Gegenteil.',
          ],
          [
            'c',
            'overly emotional',
            'Emotional/sensitive is „sensibel / emotional“.',
            'Gefühlvoll/emotional wäre „sensibel“.',
          ],
          [
            'd',
            'suspiciously cheap',
            'Cheap is „billig“.',
            'Billig heißt „cheap“.',
          ],
        ],
        correct: 'a',
        shortDe: '„vernünftig“ = sensible / reasonable (von „die Vernunft“).',
        shortEn: '“vernünftig” = sensible / reasonable.',
        tipDe:
          '„Sei doch vernünftig!“ = Be reasonable! Wird sehr oft in Diskussionen (Sprechen Teil 2/3) eingesetzt, um eine praktische Idee zu loben.',
        tipEn:
          'Great Speaking phrase: „Das klingt sehr vernünftig!“ (= That sounds very sensible/reasonable!).',
      }),
      meaningItem({
        num: 3,
        id: 'v9-03',
        term: 'enttäuscht',
        posDe: 'Adjektiv',
        sentenceDe:
          'Nachdem wir so lange auf das Konzert gewartet hatten, waren wir von dem kurzen Auftritt leider ziemlich enttäuscht.',
        sentenceEn:
          'After waiting so long for the concert, we were unfortunately quite disappointed with the short performance.',
        options: [
          [
            'a',
            'thrilled / delighted',
            'Delighted is „begeistert“ (exact opposite emotion!).',
            'Begeistert ist genau das Gegenteil!',
          ],
          [
            'b',
            'exchanged in a shop',
            'Exchanged is „umgetauscht“ (watch out: „tauschen“ [swap] vs „täuschen“ [deceive] -> „enttäuschen“ [disappoint]!).',
            'Achtung Verwechslung: „umgetauscht“ (mit au) = exchanged; „enttäuscht“ (mit äu) = disappointed!',
          ],
          [
            'c',
            'disappointed / let down',
            'Correct: „enttäuscht sein von + Dativ“ = feeling let down because expectations weren’t met.',
            'Richtig: „enttäuscht sein von + Dativ“ = unglücklich, weil es schlechter war als erwartet (= disappointed).',
          ],
          [
            'd',
            'confused / unsure',
            'Confused is „verwirrt“.',
            'Verwirrt heißt „confused“.',
          ],
        ],
        correct: 'c',
        shortDe: '„enttäuscht (von + Dat.)“ = disappointed (vs. umgetauscht = exchanged).',
        shortEn: '“enttäuscht” = disappointed.',
        tipDe:
          'Prüfungs-Präposition dazu: „enttäuscht von + Dativ“ (oder „über + Akk.“); Nomen: „die Enttäuschung“ (disappointment).',
        tipEn:
          'Keep spelling sharp: „täusch-“ (deceive -> enttäuscht = disappointed) vs. „tausch-“ (swap -> umtauschen = exchange a purchase).',
      }),
      meaningItem({
        num: 4,
        id: 'v9-04',
        term: 'begeistert',
        posDe: 'Adjektiv',
        sentenceDe:
          'Meine Eltern waren nach ihrer Reise nach Südtirol von den Bergen und dem Essen total begeistert.',
        sentenceEn:
          'After their trip to South Tyrol, my parents were totally enthusiastic / thrilled about the mountains and the food.',
        options: [
          [
            'a',
            'haunted / scared of ghosts',
            'Don’t be fooled by „Geist“ (spirit/ghost)! „begeistert“ means inspired / thrilled / enthusiastic!',
            'Lassen Sie sich nicht von „Geist“ täuschen! „begeistert“ heißt hellauf froh / enthusiastic!',
          ],
          [
            'b',
            'exhausted / worn out',
            'Exhausted is „erschöpft“.',
            'Erschöpft heißt „exhausted“.',
          ],
          [
            'c',
            'enthusiastic / thrilled / excited about',
            'Correct: „begeistert sein von + Dativ“ means deeply impressed and full of enthusiasm.',
            'Richtig: „begeistert sein von + Dativ“ = sehr beeindruckt und voller Freude (= enthusiastic).',
          ],
          [
            'd',
            'careless / absent-minded',
            'Absent-minded is „abwesend / geistesabwesend“.',
            'Geistesabwesend heißt „absent-minded“.',
          ],
        ],
        correct: 'c',
        shortDe: '„begeistert (von + Dat.)“ = thrilled / enthusiastic (Nomen: Begeisterung).',
        shortEn: '“begeistert” = enthusiastic / thrilled (with „von + Dat.“).',
        tipDe:
          'Genau wie sein Gegenteil „enttäuscht“ benutzt „begeistert“ oft „von + Dativ“: „Ich bin von dem Film begeistert!“',
        tipEn:
          'Great pair for B1 reviews and speaking: „begeistert von + Dat.“ (thrilled about) ↔ „enttäuscht von + Dat.“ (disappointed with).',
      }),
      meaningItem({
        num: 5,
        id: 'v9-05',
        term: 'neugierig',
        posDe: 'Adjektiv',
        sentenceDe:
          'Weil alle Kollegen so geheimnisvoll lächelten, wurde ich natürlich sofort neugierig.',
        sentenceEn:
          'Because all the colleagues smiled so mysteriously, I naturally became curious right away.',
        options: [
          [
            'a',
            'greedy / stingy',
            'Greedy is „gierig“ (by itself!), whereas „neu + gierig“ = eager for new information = curious!',
            '„gierig“ allein heißt greedy, aber „NEUgierig“ bedeutet wissbegierig / curious!',
          ],
          [
            'b',
            'brand new',
            'Brand new is „nagelneu“.',
            'Nagelneu heißt „brand new“.',
          ],
          [
            'c',
            'envious / jealous',
            'Envious is „neidisch“ (sound-alike: „neidisch“ vs „neugierig“!).',
            'Verwechslung: „neidisch“ = envious/jealous, „neugierig“ = curious!',
          ],
          [
            'd',
            'curious / inquisitive',
            'Correct: Wanting eagerly to find out what is going on or learn something new.',
            'Richtig: „neugierig (auf + Akk.)“ = interessiert herauszufinden, was passiert (= curious).',
          ],
        ],
        correct: 'd',
        shortDe: '„neugierig (auf + Akk.)“ = curious (nicht „neidisch“ = envious!).',
        shortEn: '“neugierig” = curious / inquisitive.',
        tipDe:
          '„neugierig“ (curious — „Ich bin neugierig auf deine Geschichte“) vs. „neidisch“ (envious/jealous — „neidisch auf seinen Erfolg“) — beide brauchen „auf + Akk.“!',
        tipEn:
          'Two distinct feelings sharing „auf + Acc.“: „neugierig auf“ (curious about) vs. „neidisch auf“ (jealous/envious of).',
      }),
      meaningItem({
        num: 6,
        id: 'v9-06',
        term: 'geduldig',
        posDe: 'Adjektiv',
        sentenceDe:
          'Unsere Fahrlehrerin erklärt jeden Schritt zehnmal in Ruhe – sie ist unglaublich geduldig.',
        sentenceEn:
          'Our driving instructor explains every step calmly ten times — she is unbelievably patient.',
        options: [
          [
            'a',
            'patient (able to wait calmly)',
            'Correct: From „die Geduld“ (= patience) — calm without getting angry during waits or mistakes.',
            'Richtig: Von „die Geduld“ (= patience) -> ruhig und gelassen bleiben (Gegenteil: ungeduldig).',
          ],
          [
            'b',
            'indebted / owing money',
            'In debt / guilty is „schuldig / verschuldet“ (note visual mix-up: „Schuld“ vs „Geduld“!).',
            'Achtung Reim-Falle: „schuldig“ = guilty/owing, „geduldig“ = patient!',
          ],
          [
            'c',
            'generous with tips',
            'Generous is „großzügig“.',
            'Großzügig heißt „generous“.',
          ],
          [
            'd',
            'impolite / impatient',
            'Impatient is „ungeduldig“ (opposite).',
            'Ungeduldig ist das Gegenteil.',
          ],
        ],
        correct: 'a',
        shortDe: '„geduldig“ = patient (Nomen: die Geduld, Gegenteil: ungeduldig).',
        shortEn: '“geduldig” = patient (noun: „die Geduld“).',
        tipDe:
          'Wortfamilie rund um die Ruhe: die Geduld (patience), geduldig (patient), ungeduldig (impatient), Geduld haben / verlieren.',
        tipEn:
          'Notice the root contrast: „Geduld“ (patience -> „geduldig“) vs. „Schuld“ (guilt/debt -> „schuldig“)!',
      }),
      meaningItem({
        num: 7,
        id: 'v9-07',
        term: 'höflich',
        posDe: 'Adjektiv / Adverb',
        sentenceDe:
          'Auch bei einer Reklamation sollte man in einer E-Mail immer sachlich und höflich bleiben.',
        sentenceEn:
          'Even when making a complaint, one should always stay objective and polite in an email.',
        options: [
          [
            'a',
            'hopeful / optimistic',
            'Hopeful is „hoffnungsvoll“ (don’t confuse „hoffen“ with „höflich“!).',
            'Nicht mit „hoffnungsvoll“ verwechseln – „höflich“ kommt historisch vom „Hof“ (gute Manieren)!',
          ],
          [
            'b',
            'helpful',
            'Helpful is „hilfsbereit“ (another frequent look-alike in B1 character descriptions!).',
            'Verwechslung: Helpful heißt „hilfsbereit“, „höflich“ heißt polite!',
          ],
          [
            'c',
            'honest / frank',
            'Honest is „ehrlich“.',
            'Honest heißt „ehrlich“.',
          ],
          [
            'd',
            'polite / courteous',
            'Correct: Having good manners, speaking respectfully („Siezen“, „Bitte“, „Danke“).',
            'Richtig: Gute Umgangsformen haben / respektvoll sein (= polite; Gegenteil: unhöflich).',
          ],
        ],
        correct: 'd',
        shortDe: '„höflich“ = polite / courteous (vs. hilfsbereit = helpful, ehrlich = honest).',
        shortEn: '“höflich” = polite / courteous.',
        tipDe:
          'Drei positive Charaktereigenschaften sauber trennen: höflich (polite), hilfsbereit (helpful), ehrlich (honest)!',
        tipEn:
          'Separate three common B1 character adjectives: „höflich“ (polite), „hilfsbereit“ (helpful), „ehrlich“ (honest).',
      }),
      meaningItem({
        num: 8,
        id: 'v9-08',
        term: 'das Verständnis',
        posDe: 'Nomen',
        sentenceDe:
          'Vielen Dank im Voraus für Ihr Verständnis wegen der kurzen Bauarbeiten im Flur!',
        sentenceEn:
          'Thank you very much in advance for your understanding regarding the brief construction work in the hallway!',
        options: [
          [
            'a',
            'comprehension / sympathy / understanding',
            'Correct: Covers both intellectual grasp („Leseverständnis“) and empathy/patience („Verständnis zeigen/haben“).',
            'Richtig: Empathie und Nachsicht („Verständnis für die Lage haben“) sowie geistiges Verstehen („Hörverständnis“).',
          ],
          [
            'b',
            'misunderstanding / error',
            'Misunderstanding is „das Missverständnis“.',
            'Misunderstanding heißt „das Missverständnis“.',
          ],
          [
            'c',
            'apology / excuse',
            'Excuse/apology is „die Entschuldigung“.',
            'Entschuldigung heißt „apology“.',
          ],
          [
            'd',
            'consent / signature',
            'Consent is „die Zustimmung / Einverständnis“.',
            'Consent heißt „Zustimmung / Einverständnis“.',
          ],
        ],
        correct: 'a',
        shortDe: '„das Verständnis“ = understanding / sympathy (z. B. „Ich bitte um Ihr Verständnis“).',
        shortEn: '“das Verständnis” = understanding / sympathy.',
        tipDe:
          'Unterschied bei den Verwandten: „das Verständnis“ = sympathy/comprehension („um Verständnis bitten“); „das Einverständnis“ = consent/permission; „das Missverständnis“ = misunderstanding!',
        tipEn:
          'Great B1 email family: „das Verständnis“ (understanding/empathy), „das Einverständnis“ (consent), „das Missverständnis“ (misunderstanding).',
      }),
      verbPrepItem({
        num: 9,
        id: 'v9-09',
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
        num: 10,
        id: 'v9-10',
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
        num: 11,
        id: 'v9-11',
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
        num: 12,
        id: 'v9-12',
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
        num: 13,
        id: 'v9-13',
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
        num: 14,
        id: 'v9-14',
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
      multiItem({
        num: 15,
        id: 'v9-15',
        term: 'die Einstellung (-en)',
        posDe: 'Nomen',
        sentenceDe:
          'Mit deiner positiven Einstellung und deiner Geduld schaffst du diese Herausforderung bestimmt!',
        sentenceEn:
          'With your positive attitude / mindset and your patience, you will definitely manage this challenge!',
        options: [
          [
            'a',
            'device settings menu on a phone',
            'Phone/computer „Einstellungen“ (plural!) are device settings, not paired with „positiv“ + „Geduld“.',
            'Im Plural auf dem Handy meint „Einstellungen“ (Settings) technische Optionen – hier geht es um Charakter.',
          ],
          [
            'b',
            'mindset / attitude toward life or work',
            'Correct: Abstract noun from „sich einstellen auf“ — inner attitude or viewpoint („eine positive Einstellung“).',
            'Richtig: Innere Haltung / Denkweise („eine optimistische Einstellung zum Leben / zur Arbeit“).',
          ],
          [
            'c',
            'hiring of new employees',
            'Hiring („Neueinstellung von Personal“) is an HR sense of „Einstellung“.',
            'Im Personalbüro meint „Einstellung“ das Einstellen neuer Mitarbeiter.',
          ],
          [
            'd',
            'discontinuation of a train route',
            '„Einstellung des Betriebs“ means discontinuation.',
            '„Einstellung einer Linie“ meint das Beenden – hier nicht passend.',
          ],
        ],
        correct: 'b',
        shortDe: '„positive Einstellung“ = positive attitude / mindset.',
        shortEn: '“die Einstellung” here = attitude / mindset.',
        tipDe:
          'Genau wie das Verb „einstellen“ trägt „Einstellung“ drei B1-Welten in sich: (1) Einstellung = mindset/attitude, (2) Handy-Einstellungen = settings, (3) Einstellung von Personal = hiring!',
        tipEn:
          'Notice how „Einstellung“ mirrors „einstellen“: „positive Einstellung“ (attitude), „Einstellungen“ (device settings), „Einstellung neuer Mitarbeiter“ (hiring).',
        meanings: [
          ['attitude / mindset', 'innere Haltung / Ansicht', 'Ihre offene Einstellung gefällt mir sehr.'],
          ['settings (usually plural: Einstellungen)', 'Konfiguration am Gerät', 'Sie können die Sprache in den Einstellungen ändern.'],
          ['hiring / recruitment', 'Anstellung', 'Nach dem Gespräch folgte direkt die Einstellung.'],
        ],
      }),
      multiItem({
        num: 16,
        id: 'v9-16',
        term: 'drücken',
        posDe: 'Verb',
        sentenceDe:
          'Wenn meine neuen Wanderschuhe vorn drücken, bekomme ich nach einer Stunde leider Blasen an den Zehen.',
        sentenceEn:
          'When my new hiking boots pinch / feel too tight at the front, I unfortunately get blisters on my toes after an hour.',
        options: [
          [
            'a',
            'to press a doorbell or elevator button',
            'Pressing a button („auf den Klingelknopf drücken“) involves fingers pushing a switch.',
            'Einen Knopf/eine Tür drücken passt zu Schaltern, nicht zu engen Schuhen am Fuß.',
          ],
          [
            'b',
            'to pinch / feel painfully tight (shoes, clothes)',
            'Correct: „Der Schuh drückt“ = the shoe pinches/presses uncomfortably against your foot!',
            'Richtig: Bei Schuhen oder enger Kleidung bedeutet „drücken“ „einengen / schmerzhaft pressen“.',
          ],
          [
            'c',
            'to print a PDF file',
            'Watch out! Printing is „drucken“ (NO umlaut!!). „drücken“ (with ü) = press/squeeze/pinch/hug!',
            'Riesige Umlaut-Falle! „drucken“ (ohne ü) = print; „drücken“ (mit ü) = push/press/pinch/hug!',
          ],
          [
            'd',
            'to hug warmly',
            '„jemanden drücken“ can mean hugging tightly („Ich drück dich!“), though not hiking boots.',
            '„Ich drücke dich“ (umarmen) passt nicht zu Wanderschuhen.',
          ],
        ],
        correct: 'b',
        shortDe: '„Wanderschuhe drücken“ = hiking boots pinch / are too tight (vs. drucken = print!).',
        shortEn: '“drücken” here = to pinch / press tightly (note „drucken“ = print!).',
        tipDe:
          'Umlaut-Alarm: „drucken“ (no ü) = print paper; „drücken“ (with ü) = push door, press button, shoes pinch, or „jemanden drücken“ (hug / „die Daumen drücken“ = keep fingers crossed)!',
        tipEn:
          'Huge B1 idiom + umlaut pair: „Ich drücke dir die Daumen!“ (Fingers crossed for your exam!); „drucken“ (without ü) = print!',
        meanings: [
          ['to pinch / press uncomfortably (shoes/collar)', 'einengen / wehtun', 'Der enge Kragen drückt am Hals.'],
          ['to push / press (door / button / thumbs)', 'pressen / betätigen', 'Ich drücke dir morgen ganz fest die Daumen!'],
          ['to hug affectionately', 'umarmen', 'Zum Abschied hat sie ihre Freundin fest gedrückt.'],
        ],
      }),
      multiItem({
        num: 17,
        id: 'v9-17',
        term: 'sich treffen / verhalten -> handeln',
        posDe: 'Verb',
        sentenceDe:
          'In meinem heutigen Lieblingsbuch handelt es sich um eine Familie, die ein altes Hotel in den Bergen übernimmt.',
        sentenceEn:
          'My favorite book today is about / deals with a family who takes over an old hotel in the mountains.',
        options: [
          [
            'a',
            'to act quickly in an emergency',
            '„schnell handeln“ means to take action, whereas impersonal „es handelt sich um / es handelt von“ describes a topic.',
            '„schnell handeln“ (= aktiv werden) steht persönlich ohne „es handelt sich um“.',
          ],
          [
            'b',
            'to bargain or trade goods',
            '„handeln mit + Dat.“ means trading goods or haggling on a market.',
            'Mit Waren handeln (= trade) passt nicht zu einem Roman.',
          ],
          [
            'c',
            'to be about / concern (es handelt sich um)',
            'Correct: In book/film summaries (Leseverstehen!), „Der Text / Film handelt von...“ & „Es handelt sich um...“ = it is about.',
            'Richtig: Bei Texten/Büchern/Filmen heißt „handeln von / es handelt sich um“ „das Thema sein / es geht um“!',
          ],
          [
            'd',
            'to touch carefully with hands',
            'Touching with hands is „anfassen / berühren“.',
            'Mit den Händen berühren heißt „anfassen“.',
          ],
        ],
        correct: 'c',
        shortDe: '„es handelt (sich) um / von“ = it is about / concerns (Film, Buch, Text).',
        shortEn: '“es handelt sich um” = it is about / concerns.',
        tipDe:
          'Perfekt für Inhaltsangaben und Sprechen Teil 1/2: „Der Artikel handelt von...“ (+ Dat.) oder „Es handelt sich um...“ (+ Akk.). Und im Alltag: „schnell handeln“ (act), „handeln mit“ (trade)!',
        tipEn:
          'Wait — look at the two story forms: „Der Film handelt von + Dat.“ (no „sich“) vs. „Es handelt sich um + Acc.“ (with „sich“)! Both mean “is about”.',
        meanings: [
          ['to be about (es handelt sich um / von)', 'Thema haben / betreffen', 'Wovon handelt dieser Roman eigentlich?'],
          ['to act / take action', 'tätig werden', 'Bei einem Brand muss man sofort überlegt handeln.'],
          ['to trade / negotiate price', 'Geschäfte machen / feilschen', 'Die Firma handelt weltweit mit Kaffee.'],
        ],
      }),
      multiItem({
        num: 18,
        id: 'v9-18',
        term: 'treten',
        posDe: 'Verb',
        sentenceDe:
          'Nach den öffentlichen Protesten über den Skandal ist der Minister gestern überraschend von seinem Amt zurückgetreten.',
        sentenceEn:
          'After the public protests over the scandal, the minister surprisingly resigned / stepped down from his office yesterday.',
        options: [
          [
            'a',
            'to treat patients medically',
            'False friend! English "treat" is „behandeln“ in German, NOT „treten“!',
            'Falscher Freund! Englisch „treat“ heißt „behandeln“, nicht „treten“!',
          ],
          [
            'b',
            'to resign / step down (zurücktreten)',
            'Correct: Here combined with „zurück-“ (= step down / resign from a political or team position).',
            'Richtig: „zurücktreten“ bedeutet im Beruf/in der Politik „sein Amt niederlegen“ (= resign).',
          ],
          [
            'c',
            'to kick a soccer ball hard',
            'Kicking („den Ball treten“) is literal „treten“ without „zurück-“.',
            'Ohne „zurück-“ heißt „treten“ z. B. gegen den Ball kicken oder versehentlich auf den Fuß treten.',
          ],
          [
            'd',
            'to pay a round of drinks (treat someone)',
            'Treating someone to dinner/coffee is „einladen / ausgeben“.',
            'Jemanden einladen heißt „ausgeben / einladen“.',
          ],
        ],
        correct: 'b',
        shortDe: '„zurücktreten“ = to step down / resign (Basisverb „treten“ = step / kick, NIE treat!).',
        shortEn: '“treten / zurücktreten” here = to resign / step down (never English “treat”!).',
        tipDe:
          'Englisch „treat“ ≠ „treten“! „treten“ heißt step/kick („auf die Bremse treten“ = hit the brake), plus wichtige Komposita: eintreten (enter/join club), zurücktreten (resign), auftreten (perform/occur)!',
        tipEn:
          'Look how productive „treten“ is with prefixes: „zurücktreten“ (resign), „auftreten“ (perform on stage / symptoms appear), „eintreten“ (enter / join a club)!',
        meanings: [
          ['to resign / step down (zurücktreten)', 'Amt aufgeben', 'Der Vereinspräsident tritt nach zehn Jahren zurück.'],
          ['to step / kick (pedal, ball, foot)', 'Fuß setzen / kicken', 'Er ist beim Absteigen leider in eine Pfütze getreten.'],
          ['to perform / occur (auftreten)', 'erscheinen / vorkommen', 'Solche Probleme treten leider häufiger auf.'],
        ],
      }),
      multiItem({
        num: 19,
        id: 'v9-19',
        term: 'fremd',
        posDe: 'Adjektiv',
        sentenceDe:
          'Vorsicht! Sie nehmen gerade einen fremden Schirm mit – Ihrer steht noch rechts im Ständer.',
        sentenceEn:
          'Careful! You are currently taking someone else’s umbrella — yours is still on the right in the stand.',
        options: [
          [
            'a',
            'from another country / exotic only',
            'It can mean foreign („Fremdsprache“), yet an umbrella in a stand belongs to another person (= someone else’s)!',
            '„Fremdsprache“ meint ausländisch; beim Regenschirm hier meint „fremd“ schlicht „gehört einer anderen Person“!',
          ],
          [
            'b',
            'strange / bizarre / weird',
            'Weird/strange is usually „komisch / seltsam / merkwürdig“!',
            'Komisch/seltsam heißt „komisch / seltsam“, nicht primär „fremd“.',
          ],
          [
            'c',
            'belonging to someone else (not yours)',
            'Correct: In everyday German, „fremd“ often simply means "someone else’s" (not owned/known by you).',
            'Richtig: „fremd“ bedeutet im Alltag „unbekannt“ oder einfach „einer anderen Person gehörend“ (= someone else’s).',
          ],
          [
            'd',
            'broken / unusable',
            'Broken is „kaputt“.',
            'Kaputt heißt „broken“.',
          ],
        ],
        correct: 'c',
        shortDe: '„ein fremder Schirm“ = someone else’s umbrella (nicht nur „foreign“!).',
        shortEn: '“fremd” here = someone else’s / unfamiliar.',
        tipDe:
          'Wichtige B1-Bedeutungen von „fremd“: (1) unfamiliar/unknown („Die Stadt ist mir fremd“), (2) foreign („Fremdsprache“), (3) belonging to someone else („fremdes Geld / ein fremder Mantel“)!',
        tipEn:
          'Remember: English “weird” is „komisch / seltsam“, whereas „fremd“ means unfamiliar, foreign („Fremdsprache“), or someone else’s!',
        meanings: [
          ['belonging to someone else', 'nicht eigen', 'Man soll nicht ohne Erlaubnis fremde Briefe öffnen.'],
          ['unfamiliar / unknown', 'noch nicht vertraut', 'Am Anfang fühlte ich mich in der großen Stadt ziemlich fremd.'],
          ['foreign (language / culture)', 'ausländisch', 'In der Schule lernen Kinder mindestens eine Fremdsprache.'],
        ],
      }),
      multiItem({
        num: 20,
        id: 'v9-20',
        term: 'klappen',
        posDe: 'Verb',
        sentenceDe:
          'Hoffentlich klappt am Freitag mit dem Zug alles gut, damit wir pünktlich zur Hochzeit kommen!',
        sentenceEn:
          'Hopefully everything works out / goes smoothly with the train on Friday so we get to the wedding on time!',
        options: [
          [
            'a',
            'to fold up or close down (table/laptop)',
            'Folding a laptop („zuklappen / aufklappen“) uses an object; „alles klappt“ means going smoothly!',
            'Einen Laptop „zuklappen“ betrifft das Gerät; „es klappt“ heißt „es gelingt / funktioniert“!',
          ],
          [
            'b',
            'to work out / go smoothly / succeed',
            'Correct: Extremely common spoken and written B1 verb: „Hat alles geklappt?“ (= Did everything work out?).',
            'Richtig: Super häufiges Alltagsverb: „Es hat alles gut geklappt!“ (= gelungen / funktioniert).',
          ],
          [
            'c',
            'to applaud with hands',
            'Clapping hands is „klatschen“ (big sound trap: „klatschen“ vs „klappen“!).',
            'Achtung Lautfalle! Hände klatschen (clap) heißt „klatschen“, nicht „klappen“!',
          ],
          [
            'd',
            'to complain loudly',
            'Complaining is „klagen“.',
            'Sich beklagen heißt „klagen“.',
          ],
        ],
        correct: 'b',
        shortDe: '„Alles klappt!“ = Everything works out / goes well (clap = klatschen!).',
        shortEn: '“klappen” here = to work out / go smoothly (not English “clap”!).',
        tipDe:
          'Super nützlich für E-Mails und Gespräche: „Klappt es bei dir am Montag?“ (Does Monday work out?), „Es hat leider nicht geklappt!“ — und Hände klatschen heißt „klatschen“!',
        tipEn:
          'Every native speaker uses „klappen“ daily („Das klappt bestimmt!“). Don’t confuse with English “clap” (= „klatschen“)!',
        meanings: [
          ['to work out / succeed / go well', 'funktionieren / gelingen', 'Mit etwas Vorbereitung klappt die Präsentation super!'],
          ['to fold up / open / close (hinged item)', 'auf-/zuklappen', 'Bitte klappen Sie im Zug den kleinen Tisch hoch.'],
        ],
      }),
    ],
  },

  {
    id: 'vocab-10',
    orderNumber: 10,
    cefrLevel: 'B1',
    titleDe: 'B1 Wortschatz 10 · Medien, Sachtexte & wo-/da-Wörter',
    titleEn: 'B1 Vocabulary 10 · News, Essays & wo-/da- Compounds',
    themeDe: 'Abstrakte Schlüsselwörter, Pronominaladverbien & finale Vieldeutigkeit',
    themeEn: 'Abstract B1 nouns/verbs, worauf/daran/damit/wofür & context polysemy',
    descriptionDe:
      'Abschluss-Set für sichere B1-Lesetexte & Grammatik: unabhängig, Zusammenhang, Gelegenheit, zutreffen, wo(r)-/da(r)- Pronominaladverbien sowie melden, folgen, schließen & verlangen.',
    descriptionEn:
      'Capstone B1 set combining abstract Reading/Listening words (unabhängig, Gelegenheit, zutreffen), tricky wo(r)-/da(r)- compounds, and melden, folgen, schließen & verlangen.',
    recommendedMinutes: 15,
    passThreshold: 12,
    questions: [
      meaningItem({
        num: 1,
        id: 'v10-01',
        term: 'unabhängig',
        posDe: 'Adjektiv / Adverb',
        sentenceDe:
          'Dank eines guten Nebenjobs ist er finanziell unabhängig von seinen Eltern.',
        sentenceEn:
          'Thanks to a good part-time job, he is financially independent of his parents.',
        options: [
          [
            'a',
            'independent / autonomous',
            'Correct: Opposite of „abhängig“ (dependent) — able to manage alone without relying on someone/something.',
            'Richtig: Gegenteil von „abhängig“ -> eigenständig / frei von (Präposition: unabhängig von + Dat.).',
          ],
          [
            'b',
            'unreliable / careless',
            'Unreliable is „unzuverlässig“.',
            'Unzuverlässig heißt „unreliable“.',
          ],
          [
            'c',
            'unhappy / depressed',
            'Unhappy is „unglücklich“.',
            'Unglücklich heißt „unhappy“.',
          ],
          [
            'd',
            'incomplete / unfinished',
            'Incomplete is „unvollständig“.',
            'Unvollständig heißt „incomplete“.',
          ],
        ],
        correct: 'a',
        shortDe: '„unabhängig (von + Dat.)“ = independent (of).',
        shortEn: '“unabhängig” = independent (from „abhängen von“).',
        tipDe:
          'Prüfungs-Familie: abhängen von (depend on), abhängig sein von (be dependent on), unabhängig sein von (be independent of), unabhängig davon (regardless of that).',
        tipEn:
          'Built straight from „abhängen von“: „unabhängig von“ also takes „von + Dative“! „Unabhängig vom Wetter“ = regardless of the weather.',
      }),
      meaningItem({
        num: 2,
        id: 'v10-02',
        term: 'verantwortlich',
        posDe: 'Adjektiv',
        sentenceDe:
          'Frau Becker ist in unserer Firma für das gesamte Ausbildungsprogramm verantwortlich.',
        sentenceEn:
          'Ms. Becker is responsible / in charge of the entire training program in our company.',
        options: [
          [
            'a',
            'sensitive to stress',
            'Sensitive is „empfindlich / sensibel“.',
            'Empfindlich heißt „sensitive“.',
          ],
          [
            'b',
            'responsible / accountable (für)',
            'Correct: From „die Verantwortung“ — in charge of or accountable for („verantwortlich sein für + Akk.“).',
            'Richtig: Von „die Verantwortung“ -> zuständig / geradestehen für („verantwortlich für + Akk.“).',
          ],
          [
            'c',
            'answerable only in writing',
            'Written is „schriftlich“.',
            'Schriftlich heißt „in writing“.',
          ],
          [
            'd',
            'acceptable / reasonable',
            'Acceptable is „akzeptabel / vertretbar“.',
            'Vertretbar heißt „acceptable“.',
          ],
        ],
        correct: 'b',
        shortDe: '„verantwortlich für + Akk.“ = responsible / in charge of.',
        shortEn: '“verantwortlich für” = responsible for.',
        tipDe:
          'Synonym in Firmen: „zuständig für + Akk.“ (in charge of tasks) ≈ „verantwortlich für + Akk.“ (responsible/accountable for).',
        tipEn:
          'Remember its preposition: „verantwortlich für + Acc.“ (just like „zuständig für + Acc.“).',
      }),
      meaningItem({
        num: 3,
        id: 'v10-03',
        term: 'die Unterstützung',
        posDe: 'Nomen',
        sentenceDe:
          'Ohne die tatkräftige Unterstützung meiner Freunde hätte ich den Umzug nie an einem Tag geschafft.',
        sentenceEn:
          'Without the active support / help of my friends, I would never have managed the move in one day.',
        options: [
          [
            'a',
            'suppression / censorship',
            'Suppression is „die Unterdrückung“ (close start „Unter-“, very different meaning!).',
            'Vorsicht bei „Unter-“-Nomen! „Unterdrückung“ = suppression, „Unterstützung“ = support/backing!',
          ],
          [
            'b',
            'interruption during a speech',
            'Interruption is „die Unterbrechung“.',
            'Unterbrechung heißt „interruption“.',
          ],
          [
            'c',
            'support / assistance / backing',
            'Correct: From „unterstützen“ (= to support/back) — practical, emotional, or financial help.',
            'Richtig: Von „unterstützen“ -> aktive Hilfe / Beistand / Förderung (= support).',
          ],
          [
            'd',
            'signature at the bottom',
            'Signature is „die Unterschrift“.',
            'Unterschrift heißt „signature“.',
          ],
        ],
        correct: 'c',
        shortDe: '„die Unterstützung“ = support / assistance (Verb: unterstützen + Akk.).',
        shortEn: '“die Unterstützung” = support / backing.',
        tipDe:
          'Alle „Unter-“-Nomen im Blick: Unterstützung (support), Unterkunft (lodging), Unterschrift (signature), Unterhaltung (chat/entertainment), Unterbrechung (break/interruption)!',
        tipEn:
          'Verb „unterstützen“ is inseparable („Ich unterstütze dich“, no „ge-“ in „hat unterstützt“)!',
      }),
      meaningItem({
        num: 4,
        id: 'v10-04',
        term: 'der Zusammenhang (Zusammenhänge)',
        posDe: 'Nomen',
        sentenceDe:
          'Wissenschaftler untersuchen den genauen Zusammenhang zwischen ausreichendem Schlaf und der Lernfähigkeit.',
        sentenceEn:
          'Scientists are investigating the exact connection / link between sufficient sleep and learning ability.',
        options: [
          [
            'a',
            'summary of a short book',
            'Summary is „die Zusammenfassung“ (frequently confused with „Zusammenhang“!).',
            'Klassische Verwechslung: „Zusammenfassung“ = summary, „Zusammenhang“ = connection / context!',
          ],
          [
            'b',
            'collaboration / teamwork',
            'Teamwork is „die Zusammenarbeit“.',
            'Teamwork heißt „die Zusammenarbeit“.',
          ],
          [
            'c',
            'connection / relationship / context',
            'Correct: Shows how two things link together OR the surrounding context („in diesem Zusammenhang“).',
            'Richtig: Logische Verbindung zwischen zwei Dingen („zwischen A und B“) oder Kontext („in diesem Zusammenhang“).',
          ],
          [
            'd',
            'traffic collision',
            'Collision is „der Zusammenstoß“.',
            'Kollision heißt „der Zusammenstoß“.',
          ],
        ],
        correct: 'c',
        shortDe: '„der Zusammenhang“ = connection / context (vs. Zusammenfassung = summary!).',
        shortEn: '“der Zusammenhang” = connection / link / context.',
        tipDe:
          'Die großen „Zusammen-“-Wörter: Zusammenhang (context/connection), Zusammenfassung (summary), Zusammenarbeit (cooperation)!',
        tipEn:
          'Keep three B1 Reading heavyweight nouns distinct: „Zusammenhang“ (connection/context), „Zusammenfassung“ (summary), „Zusammenarbeit“ (cooperation).',
      }),
      meaningItem({
        num: 5,
        id: 'v10-05',
        term: 'die Gelegenheit (-en)',
        posDe: 'Nomen',
        sentenceDe:
          'Während meines Praktikums in München hatte ich endlich die Gelegenheit, jeden Tag Deutsch zu sprechen.',
        sentenceEn:
          'During my internship in Munich, I finally had the opportunity / chance to speak German every day.',
        options: [
          [
            'a',
            'neighborhood / vicinity',
            'Vicinity/area is „die Gegend / Umgebung“ (both contain „geg-“, frequent visual trap!).',
            'Verwechslung wegen ähnlicher Buchstaben: „die Gegend“ = area/neighborhood, „Gelegenheit“ = opportunity!',
          ],
          [
            'b',
            'event / festival',
            'Event is „die Veranstaltung“.',
            'Event heißt „Veranstaltung“.',
          ],
          [
            'c',
            'opportunity / chance (right moment)',
            'Correct: „die Gelegenheit nutzen / bei Gelegenheit“ = a favorable chance or occasion to do something.',
            'Richtig: Eine passende Chance („die Gelegenheit nutzen / bei Gelegenheit“ = when the chance arises).',
          ],
          [
            'd',
            'distance / gap',
            'Distance is „die Entfernung“.',
            'Entfernung heißt „distance“.',
          ],
        ],
        correct: 'c',
        shortDe: '„die Gelegenheit“ = opportunity / chance (Gegend = area/region!).',
        shortEn: '“die Gelegenheit” = opportunity / occasion.',
        tipDe:
          'Nützliche Redewendungen: „die Gelegenheit nutzen“ (seize the opportunity), „bei Gelegenheit“ (whenever you get a chance). Und „gelegentlich“ = occasionally!',
        tipEn:
          'Note how „Gelegenheit“ = opportunity, while adjective „gelegentlich“ = occasionally!',
      }),
      meaningItem({
        num: 6,
        id: 'v10-06',
        term: 'zutreffen',
        posDe: 'Verb',
        sentenceDe:
          'Kreuzen Sie im Formular bitte an, welche Aussagen auf Ihre persönliche Situation zutreffen.',
        sentenceEn:
          'On the form, please check which statements apply to / are true for your personal situation.',
        options: [
          [
            'a',
            'to arrive on time',
            'Arriving on time is „rechtzeitig ankommen / eintreffen“.',
            'Ankommen wäre „eintreffen“.',
          ],
          [
            'b',
            'to happen unexpectedly',
            'Happening unexpectedly is „passieren / geschehen“.',
            'Plötzlich passieren ist „passieren“.',
          ],
          [
            'c',
            'to disagree sharply',
            'Disagreeing is „widersprechen“.',
            'Widersprechen heißt „to disagree“.',
          ],
          [
            'd',
            'to apply / be true / be accurate (auf + Akk.)',
            'Correct: Standard phrase in surveys, exams & instructions: „zutreffen auf“ (= be applicable / true; „Zutreffendes ankreuzen“).',
            'Richtig: Offizielle Formular- und Prüfungsformel: „etwas trifft auf jemanden zu“ (= gilt / stimmt für diese Person).',
          ],
        ],
        correct: 'd',
        shortDe: '„zutreffen (auf + Akk.)“ = to apply / be true for („Zutreffendes ankreuzen“).',
        shortEn: '“zutreffen” = to apply / be true / accurate.',
        tipDe:
          'Begegnet Ihnen auf fast jedem deutschen Formular: „Bitte kreuzen Sie Zutreffendes an!“ (= Please tick whatever applies!).',
        tipEn:
          'Seen on almost every German bureaucratic form & B1 test instruction: „Zutreffendes ankreuzen“ = Check all that apply!',
      }),
      meaningItem({
        num: 7,
        id: 'v10-07',
        term: 'bemerken',
        posDe: 'Verb',
        sentenceDe:
          'Erst als ich an der Kasse zahlen wollte, bemerkte ich, dass mein Geldbeutel fehlte.',
        sentenceEn:
          'Only when I wanted to pay at the checkout did I notice / realize that my wallet was missing.',
        options: [
          [
            'a',
            'to remember carefully (sich merken)',
            'Don’t confuse! „sich etwas merken“ = memorize/keep in mind; „etwas bemerken“ = notice/become aware of!',
            'Wichtiger Unterschied! „sich merken“ = im Kopf behalten (remember); „bemerken“ = entdecken/wahrnehmen (notice)!',
          ],
          [
            'b',
            'to notice / perceive / spot',
            'Correct: Becoming aware of a detail, change, or mistake (synonym: „merken“ without „sich“!).',
            'Richtig: Wahrnehmen / erkennen, dass etwas anders ist oder fehlt (= notice / spot).',
          ],
          [
            'c',
            'to mark with a highlighter',
            'Highlighting is „markieren“.',
            'Markieren heißt „markieren“.',
          ],
          [
            'd',
            'to evaluate or grade',
            'Grading/evaluating is „bewerten“.',
            'Bewerten heißt „evaluate / grade“.',
          ],
        ],
        correct: 'b',
        shortDe: '„bemerken“ = to notice / realize (vs. sich merken = remember!).',
        shortEn: '“bemerken” = to notice / realize (vs. „sich merken“ = memorize).',
        tipDe:
          'Spannende Verb-Familie: „merken“ / „bemerken“ = notice („Ich habe den Fehler bemerkt“); aber reflexiv „sich (Dat.) etwas merken“ = remember/memorize („Merk dir diese Nummer!“)!',
        tipEn:
          'Check for reflexive „sich“: „etwas (be)merken“ = notice/realize; „sich (Dat.) etwas merken“ = memorize/remember!',
        contrast: [
          ['to notice / realize', 'bemerken / merken', 'Hast du bemerkt, dass das Fenster offen war?'],
          ['to remember / memorize', 'sich (Dat.) merken', 'Ich kann mir Telefonnummern nur schwer merken.'],
        ],
      }),
      meaningItem({
        num: 8,
        id: 'v10-08',
        term: 'selten',
        posDe: 'Adverb / Adjektiv',
        sentenceDe:
          'Seit wir ein eigenes Haus haben, fahren wir im Urlaub nur noch selten ins Ausland.',
        sentenceEn:
          'Since we got our own house, we only rarely go abroad on vacation.',
        options: [
          [
            'a',
            'rarely / seldom (or rare)',
            'Correct: Opposite of „oft / häufig“ (frequently) — both adverb ("rarely") and adjective ("eine seltene Pflanze").',
            'Richtig: Gegenteil von „oft / häufig“ — „wenige Male“ (= rarely) oder „rar“ (= rare).',
          ],
          [
            'b',
            'strange / unusual',
            'Visual trap! Strange/unusual is „seltsam“ (with „-sam“!), whereas „selten“ = rarely/rare!',
            'Riesige B1-Falle! „seltsam“ = strange/weird, aber „selten“ = rarely/seldom!',
          ],
          [
            'c',
            'since / back then',
            'Since is „seit(dem)“.',
            'Seitdem heißt „since“.',
          ],
          [
            'd',
            'immediately / fast',
            'Immediately is „sofort“.',
            'Sofort heißt „immediately“.',
          ],
        ],
        correct: 'a',
        shortDe: '„selten“ = rarely / seldom (vs. seltsam = strange/odd!).',
        shortEn: '“selten” = rarely / seldom (not „seltsam“ = strange!).',
        tipDe:
          'Sehr beliebter Leseverstehen-Test: Häufigkeitswörter im Vergleich (nie → selten → manchmal → oft/häufig → meistens → immer). Nicht mit „seltsam“ (= strange) verwechseln!',
        tipEn:
          'Frequency scale: nie < selten < manchmal < oft/häufig < meistens < immer. Keep „selten“ (rarely) apart from „seltsam“ (strange)!',
      }),
      verbPrepItem({
        num: 9,
        id: 'v10-09',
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
        num: 10,
        id: 'v10-10',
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
        num: 11,
        id: 'v10-11',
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
        num: 12,
        id: 'v10-12',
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
        num: 13,
        id: 'v10-13',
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
        num: 14,
        id: 'v10-14',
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
      multiItem({
        num: 15,
        id: 'v10-15',
        term: 'melden',
        posDe: 'Verb',
        sentenceDe:
          'Vielen Dank für Ihre Bewerbung! Wir melden uns spätestens Anfang nächster Woche telefonisch bei Ihnen.',
        sentenceEn:
          'Thank you very much for your application! We will get in touch with you by phone at the beginning of next week at the latest.',
        options: [
          [
            'a',
            'to get in touch / contact someone (sich melden)',
            'Correct: Reflexive „sich melden bei + Dativ“ = contact / reply / check in (also: raise hand in class)!',
            'Richtig: „sich bei jemandem melden“ = sich rühren / Kontakt aufnehmen / zurückschreiben (= get in touch).',
          ],
          [
            'b',
            'to report a theft to the police',
            'Non-reflexive „einen Diebstahl melden“ means to report an incident.',
            'Ohne „sich“ („einen Schaden melden“) heißt „melden“ berichten/anzeigen.',
          ],
          [
            'c',
            'to sign up for a gym membership',
            'Registering/signing up is „sich anmelden“ (with „an-“!).',
            'Sich registrieren heißt „sich ANmelden“ (mit „an-“)!',
          ],
          [
            'd',
            'to melt butter in a pan',
            'Melting is „schmelzen“.',
            'Butter schmelzen heißt „schmelzen“.',
          ],
        ],
        correct: 'a',
        shortDe: '„wir melden uns bei Ihnen“ = we will get in touch with you.',
        shortEn: '“sich melden” here = to get in touch / reach out.',
        tipDe:
          'Super nützlich fürs B1-Schreiben: „Bitte melden Sie sich bald bei mir!“ (Please get back to me!). Und vergleiche: „sich melden“ (contact / raise hand in class) vs. „sich anmelden“ (register) vs. „etwas melden“ (report an incident)!',
        tipEn:
          'Essential email sign-off: „Ich melde mich bald wieder“ (I’ll be in touch soon). Contrast „sich anmelden“ (register) and „etwas melden“ (report).',
        meanings: [
          ['to get in touch / contact (sich melden)', 'sich rühren / Kontakt aufnehmen', 'Wenn du angekommen bist, melde dich bitte kurz!'],
          ['to raise one’s hand (in class/meeting)', 'Hand heben', 'Wenn Sie eine Frage haben, melden Sie sich einfach.'],
          ['to report officially (without sich)', 'anzeigen / berichten', 'Sie müssen den Verlust Ihrer Bankkarte sofort melden.'],
        ],
      }),
      multiItem({
        num: 16,
        id: 'v10-16',
        term: 'folgen',
        posDe: 'Verb',
        sentenceDe:
          'Wenn man im Museum einem bestimmten Thema tiefer nachgehen möchte, sollte man den Empfehlungen der Audiotour folgen.',
        sentenceEn:
          'If you want to explore a specific topic more deeply in the museum, you should follow / heed the recommendations of the audio tour.',
        options: [
          [
            'a',
            'to walk physically behind someone down the street',
            'Walking physically behind someone is literal „jemandem folgen“, whereas here you follow abstract advice/recommendations.',
            'Körperlich hinter jemandem hergehen passt nicht zu den „Empfehlungen einer Audiotour“.',
          ],
          [
            'b',
            'to heed / act according to (advice, rule, recommendation)',
            'Correct: Both physical following AND following advice/instructions/routes take „folgen + Dativ“ („den Empfehlungen“)!',
            'Richtig: „einem Rat / einer Regel / Empfehlung folgen“ (+ Dativ) bedeutet „befolgen / danach handeln“.',
          ],
          [
            'c',
            'to appear next in sequence',
            '„Nach dem Regen folgt Sonnenschein“ means comes next in time.',
            'Zeitlich „darauf kommen“ (Auf den Vortrag folgt eine Pause) passt hier nicht zu „Empfehlungen“.',
          ],
          [
            'd',
            'to punish rule-breakers',
            'Punishing is „bestrafen“.',
            'Bestrafen heißt „punish“.',
          ],
        ],
        correct: 'b',
        shortDe: '„Empfehlungen folgen (+ Dat.)“ = to follow / heed recommendations.',
        shortEn: '“folgen (+ Dat.)” here = to follow / act on advice or instructions.',
        tipDe:
          'Doppelte Grammatik-Erinnerung bei „folgen“: (1) Immer Dativ („Ich folge dir / den Schildern“), (2) Perfekt mit „sein“ („Wir sind seinem Rat gefolgt“)!',
        tipEn:
          'Remember two grammar quirks of „folgen“: it ALWAYS takes Dative („den Empfehlungen“), and Perfekt uses „sein“ („ist gefolgt“)!',
        meanings: [
          ['to follow / heed (advice, signs, tour)', 'befolgen (+ Dat.)', 'Folgen Sie einfach den blauen Schildern bis zum Ausgang.'],
          ['to follow (someone / a route)', 'hinterhergehen (+ Dat.)', 'Der kleine Hund folgt seinem Besitzer überallhin.'],
          ['to come next / ensue', 'danach kommen', 'Nach der Theorie folgt jetzt der praktische Teil.'],
        ],
      }),
      multiItem({
        num: 17,
        id: 'v10-17',
        term: 'schließen',
        posDe: 'Verb',
        sentenceDe:
          'Weil niemand mehr vor Ort einkaufte, musste die kleine Buchhandlung nach dreißig Jahren leider für immer schließen.',
        sentenceEn:
          'Because nobody shopped locally anymore, the small bookshop unfortunately had to shut down / close permanently after thirty years.',
        options: [
          [
            'a',
            'to shut down / go out of business permanently',
            'Correct: With „für immer“ and declining customers, „schließen“ means closing down a business permanently.',
            'Richtig: Bei Geschäften/Firmen heißt „für immer schließen“ „den Betrieb beenden / zumachen“.',
          ],
          [
            'b',
            'to lock the front door for the night',
            'Locking a door for the night uses „abschließen / zuschließen“, not „für immer“.',
            'Über Nacht zuschließen wäre „für heute schließen“, nicht „für immer“ nach 30 Jahren.',
          ],
          [
            'c',
            'to sign a contract or peace treaty',
            '„einen Vertrag / eine Freundschaft schließen“ uses an abstract noun.',
            '„Vertrag/Ehe schließen“ passt nicht zu einer Buchhandlung mit Kundenschwund.',
          ],
          [
            'd',
            'to conclude logically from data',
            '„aus etwas schließen“ (= conclude/infer) uses „aus + Dat.“.',
            'Logisch folgern braucht „schließen aus + Dativ“.',
          ],
        ],
        correct: 'a',
        shortDe: '„für immer schließen“ = to close down / go out of business.',
        shortEn: '“schließen” here = to shut down / close permanently.',
        tipDe:
          'Viele Gesichter von „schließen“: (1) Tür/Laden schließen (close), (2) Geschäft für immer schließen (shut down), (3) Freundschaft/Vertrag/Ehe schließen (form/enter into), (4) aus Fakten schließen (conclude)!',
        tipEn:
          'Notice how „schließen“ can mean physically close, shut down permanently, form a contract/friendship („Freundschaft schließen“), or deduce („daraus schließen“)!',
        meanings: [
          ['to close down / cease business', 'Betrieb beenden', 'Viele kleine Bäckereien mussten leider schließen.'],
          ['to shut / close (door, window, eyes)', 'zumachen', 'Um 19 Uhr schließen alle Museen.'],
          ['to sign / form (contract, marriage, friendship)', 'eingehen', 'Sie haben schon nach sechs Monaten einen Arbeitsvertrag geschlossen.'],
          ['to conclude / infer (aus + Dat.)', 'folgern', 'Aus seiner Reaktion schließe ich, dass er einverstanden ist.'],
        ],
      }),
      multiItem({
        num: 18,
        id: 'v10-18',
        term: 'der Schluss (Schlüsse)',
        posDe: 'Nomen',
        sentenceDe:
          'Am Schluss des Kurses bekommen alle Teilnehmer ein offizielles Zertifikat überreicht.',
        sentenceEn:
          'At the end / conclusion of the course, all participants are presented with an official certificate.',
        options: [
          [
            'a',
            'palace / bicycle lock',
            'Watch out!! Palace/lock is „das Schloss“ (with -o-), NOT „der Schluss“ (with -u-)!',
            'Riesige Vokal-Falle! „das Schloss“ (mit o) = castle/lock; „der Schluss“ (mit u) = end / conclusion!',
          ],
          [
            'b',
            'end / finale / closing part',
            'Correct: „am Schluss“ (= am Ende), „zum Schluss“ (= finally), „Ladenschluss“ (closing time).',
            'Richtig: „am Schluss“ = am Ende (Gegenteil: am Anfang).',
          ],
          [
            'c',
            'final logical deduction from evidence',
            '„einen Schluss ziehen“ means drawing a conclusion; „am Schluss des Kurses“ refers to the end timepoint.',
            '„einen Schluss ziehen“ meint logische Folgerung; „am Schluss“ ist schlicht der Endzeitpunkt.',
          ],
          [
            'd',
            'key to a classroom',
            'Key is „der Schlüssel“ (note „-ü-“ and „-el“!).',
            'Key heißt „der Schlüssel“.',
          ],
        ],
        correct: 'b',
        shortDe: '„am Schluss“ = at the end (vs. das Schloss = lock/palace, Schlüssel = key!).',
        shortEn: '“der Schluss” here = end / finale (never „Schloss“ = lock/palace!).',
        tipDe:
          'Drei verwandte, oft verwechselte Wörter rund um „schließen“: der Schluss (end/conclusion), das Schloss (lock/castle), der Schlüssel (key)!',
        tipEn:
          'All three come from „schließen“ (to close/lock), so keep the vowels distinct: Schluss (u = end/conclusion), Schloss (o = lock/palace), Schlüssel (ü = key)!',
        meanings: [
          ['end / finish (am / zum Schluss)', 'Ende / Abschluss', 'Zum Schluss möchte ich mich bei allen bedanken.'],
          ['logical conclusion (einen Schluss ziehen)', 'Folgerung', 'Daraus kann man nur einen Schluss ziehen: Wir müssen sparen.'],
        ],
      }),
      multiItem({
        num: 19,
        id: 'v10-19',
        term: 'spüren',
        posDe: 'Verb',
        sentenceDe:
          'Schon nach der ersten Therapiestunde konnte er eine deutliche Erleichterung im Rücken spüren.',
        sentenceEn:
          'Already after the first therapy session, he could feel / sense clear relief in his back.',
        options: [
          [
            'a',
            'to feel / sense physically or emotionally',
            'Correct: „spüren“ (= fühlen / wahrnehmen) applies to sensations inside the body (pain, warmth, relief) or vibes!',
            'Richtig: Körperliche oder innere Wahrnehmung („Schmerz, Kälte, Freude, Erleichterung spüren“ = feel/sense).',
          ],
          [
            'b',
            'to touch gently with fingers',
            'Touching something externally with your hand is „berühren / anfassen“, whereas internal feeling is „spüren“!',
            'Außen mit den Fingern testen heißt „anfassen / berühren“; innen wahrnehmen heißt „spüren“.',
          ],
          [
            'c',
            'to track down clues like a detective',
            'Tracking down is „aufspüren“ (with „auf-“!).',
            'Detektivisch suchen heißt „aufspüren“.',
          ],
          [
            'd',
            'to rinse dishes with water',
            'Rinsing dishes is „spülen“ (big vowel/consonant trap: „spülen“ = rinse vs „spüren“ = feel/sense!).',
            'Riesige Ähnlichkeits-Falle! Geschirr abwaschen heißt „spülen“ (mit l), wahrnehmen heißt „spüren“ (mit r)!',
          ],
        ],
        correct: 'a',
        shortDe: '„spüren“ = to feel / sense (vs. „spülen“ = rinse/wash dishes!).',
        shortEn: '“spüren” = to feel / sense (internally or physically).',
        tipDe:
          'Klang- und Rechtschreib-Falle: „spüRen“ = feel/sense („Kälte / Verantwortung / Erleichterung spüren“); „spüLen“ = wash dishes/flush („Spülmaschine“)!',
        tipEn:
          'One consonant shifts everything: „spüRen“ (sense/feel) vs. „spüLen“ (rinse/wash dishes -> Spülmaschine)!',
        meanings: [
          ['to feel (physical sensation: pain, cold, relief)', 'körperlich fühlen', 'Beim Aufstehen spürt man heute schon die kalte Herbstluft.'],
          ['to sense / perceive (emotion, tension, trust)', 'innerlich merken', 'Man spürt sofort die freundliche Atmosphäre im Team.'],
        ],
      }),
      multiItem({
        num: 20,
        id: 'v10-20',
        term: 'verlangen',
        posDe: 'Verb',
        sentenceDe:
          'Obwohl das Museum nur klein ist, verlangt es am Wochenende 18 Euro Eintritt pro Person.',
        sentenceEn:
          'Although the museum is only small, it charges / asks 18 euros admission per person on weekends.',
        options: [
          [
            'a',
            'to extend the opening hours',
            'Extending is „verlängern“ (with ä — huge trap!).',
            'Falle! „verlängern“ (mit ä) = länger machen; „verlangen“ = fordern / als Preis nehmen!',
          ],
          [
            'b',
            'to demand / charge (a fee or price)',
            'Correct: In addition to demanding effort/respect, „Geld/Eintritt verlangen“ means to charge a price/fee.',
            'Richtig: Neben „fordern“ bedeutet „einen Preis / Eintritt verlangen“ einfach „kassieren / berechnen“ (= charge).',
          ],
          [
            'c',
            'to arrive at the destination',
            'Arriving is „anlangen / ankommen“.',
            'Ankommen heißt „ankommen“.',
          ],
          [
            'd',
            'to offer free of charge',
            'Offering for free is the exact opposite.',
            'Kostenlos anbieten wäre genau das Gegenteil.',
          ],
        ],
        correct: 'b',
        shortDe: '„18 Euro Eintritt verlangen“ = to charge 18 euros admission (sonst: demand).',
        shortEn: '“verlangen” here = to charge / ask (a price), alongside “to demand”.',
        tipDe:
          'Nicht verwechseln: „verlAngen“ (demand / charge a price) vs. „verlÄngern“ (extend a visa/hours)! „verlangen“ verlangt „von + Dat.“ („Sie verlangen von mir zu viel Arbeit“).',
        tipEn:
          'Contrast „verlangen“ (demand / charge money) with „verlängern“ (extend time/visa)!',
        meanings: [
          ['to charge / ask (money, admission, fee)', 'als Preis fordern', 'Für Übergepäck verlangen viele Airlines eine hohe Gebühr.'],
          ['to demand / insist on receiving', 'nachdrücklich fordern', 'Die Kunden verlangen zu Recht eine Entschuldigung.'],
        ],
      }),
    ],
  },
];

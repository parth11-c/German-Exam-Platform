import type { ExamCategory, ExamSource, TelcB1ExamContent } from '@/types/exam';
import { LV1_BANK } from './pdf-bank/lv1';
import { LV2_BANK } from './pdf-bank/lv2';
import { LV3_BANK, type Lv3BankKey } from './pdf-bank/lv3';
import { SB1_BANK, SB2_BANK, type Sb1BankKey, type Sb2BankKey } from './pdf-bank/sb';
import {
  HV1_BANK,
  HV2_BANK,
  HV3_BANK,
  type Hv1BankKey,
  type Hv2BankKey,
  type Hv3BankKey,
} from './pdf-bank/hv';
import { SA_BANK, type SaBankKey } from './pdf-bank/sa';
import {
  PRUEFUNGSTRAINING_PART1,
  type PruefungstrainingBlueprint,
} from './pdf-bank/pruefungstraining-part1';
import { PRUEFUNGSTRAINING_PART2 } from './pdf-bank/pruefungstraining-part2';
import { MIT_ERFOLG_BLUEPRINTS } from './pdf-bank/mit-erfolg';

export interface SeedExamDefinition {
  id: string;
  slug: string;
  title: string;
  source?: ExamSource;
  category: ExamCategory;
  subtitle: string;
  description: string;
  isPublished: boolean;
  content: TelcB1ExamContent;
}

interface PdfBlueprint {
  num: number;
  title: string;
  subtitle: string;
  description: string;
  lv1: keyof typeof LV1_BANK;
  lv2: keyof typeof LV2_BANK;
  lv3: Lv3BankKey;
  sb1: Sb1BankKey;
  sb2: Sb2BankKey;
  hv1: Hv1BankKey;
  hv2: Hv2BankKey;
  hv3: Hv3BankKey;
  sa: SaBankKey;
  oral: TelcB1ExamContent['oral'];
}

const BLUEPRINTS: PdfBlueprint[] = [
  {
    num: 1,
    title: 'telc Deutsch B1 · Modelltest 1 (Petra)',
    subtitle: 'Zertifikat Deutsch · Disco, Leipzigerin & Wien',
    description:
      'Vollständiger Original-Modelltest aus der Prüfungsreihe „Petra“: Leseverstehen (Disco, Leipzigerin in den USA, Wien), Sprachbausteine (Meyerhofer, Blanco Ruiz), Hörverstehen mit Audio und Brief an Petra.',
    lv1: 'disco',
    lv2: 'leipzigerin',
    lv3: 'wien',
    sb1: 'meyerhofer',
    sb2: 'blancoRuiz',
    hv1: 'vater',
    hv2: 'schaefer',
    hv3: 'georgClaudia',
    sa: 'petra',
    oral: {
      part1Topics: ['Name & Herkunft', 'Familie & Wohnen', 'Alltag & Beruf', 'Sprachen & Freizeit'],
      part2Topic: 'Reisen und Urlaub: Urlaub im Ferienhaus oder im Hotel?',
      part2Prompt:
        'Berichten Sie über Ihre persönlichen Urlaubserfahrungen, wägen Sie Vor- und Nachteile von Ferienhaus- und Hotelurlaub ab und gehen Sie auf Rückfragen ein.',
      part3Scenario:
        'Sie und Ihre Gesprächspartnerin / Ihr Gesprächspartner möchten gemeinsam eine Woche Urlaub im Schwarzwald planen.',
      part3Points: [
        'Wann und wie wollen Sie anreisen?',
        'Wo möchten Sie übernachten?',
        'Welche Ausflüge und Aktivitäten planen Sie?',
        'Was müssen Sie vorher organisieren und mitbringen?',
      ],
    },
  },
  {
    num: 2,
    title: 'telc Deutsch B1 · Modelltest 2 (Eva)',
    subtitle: 'Zertifikat Deutsch · Lachen, Schlaf & Berufssuche',
    description:
      'Vollständiger Modelltest „Eva“: Leseverstehen (Lachen, Schlafstörungen, Anzeigen zur Jobsuche), Sprachbausteine (Buschhaus, Maier), Hörverstehen (Online-Shopping, Reisebüro) und Brief an Eva.',
    lv1: 'lachen',
    lv2: 'schlaf',
    lv3: 'berufSucht',
    sb1: 'buschhaus',
    sb2: 'maier',
    hv1: 'einkaeufeInternet',
    hv2: 'thurnherr',
    hv3: 'ingolstadt',
    sa: 'eva',
    oral: {
      part1Topics: ['Beruf & Ausbildung', 'Deutschlernen', 'Tagesablauf', 'Pläne für die Zukunft'],
      part2Topic: 'Berufswahl und Arbeitswelt: Traumberuf oder sicheres Einkommen?',
      part2Prompt:
        'Schildern Sie Ihre Erfahrungen beim Berufseinstieg oder Deutschlernen und diskutieren Sie die Rolle von Freude am Beruf im Vergleich zum Gehalt.',
      part3Scenario:
        'Eine gemeinsame Bekannte hat eine neue Arbeitsstelle in der Schweiz begonnen. Sie möchten ihr zusammen eine kleine Glückwunschfeier organisieren.',
      part3Points: [
        'Wann und wo soll gefeiert werden?',
        'Welches Geschenk passt zu ihrer neuen Stelle?',
        'Wer soll noch eingeladen werden?',
        'Wie bereiten Sie Essen und Getränke vor?',
      ],
    },
  },
  {
    num: 3,
    title: 'telc Deutsch B1 · Modelltest 3 (Sophie)',
    subtitle: 'Zertifikat Deutsch · Arbeitsplatz, Computermaus & Orient',
    description:
      'Vollständiger Modelltest „Sophie“: Leseverstehen (Arbeitsplatz, Computermaus, Kultur & Arbeit), Sprachbausteine (Vollzwinkler, Computerviren), Hörverstehen (Computer, Vaterzeit, Durchsagen) und E-Mail an Sophie.',
    lv1: 'arbeitsplatz',
    lv2: 'maus',
    lv3: 'arabisch',
    sb1: 'vollzwinkler',
    sb2: 'computerviren',
    hv1: 'computer',
    hv2: 'bachinger',
    hv3: 'fahrer',
    sa: 'sophie',
    oral: {
      part1Topics: ['Freizeit & Hobbys', 'Wohnort & Nachbarschaft', 'Medien im Alltag', 'Sprachkurse'],
      part2Topic: 'Neue Stadt, neue Kontakte: Wie findet man heute Freunde?',
      part2Prompt:
        'Sprechen Sie über Ihre eigenen Erfahrungen nach einem Umzug oder Kursbeginn und nennen Sie Möglichkeiten, in einer fremden Stadt Kontakte zu knüpfen.',
      part3Scenario:
        'Ihre Bekannte ist neu in Ihre Stadt gezogen. Sie und Ihre Gesprächspartnerin / Ihr Gesprächspartner möchten ihr am kommenden Samstag die Stadt zeigen.',
      part3Points: [
        'Wann und wo treffen Sie sich?',
        'Welche Sehenswürdigkeiten oder Orte zeigen Sie ihr?',
        'Wo möchten Sie gemeinsam essen oder Kaffee trinken?',
        'Wie können Sie ihr Tipps für Vereine oder Kurse geben?',
      ],
    },
  },
  {
    num: 4,
    title: 'telc Deutsch B1 · Modelltest 4 (Nadja)',
    subtitle: 'Zertifikat Deutsch · Kirche, Handys & Füssen',
    description:
      'Vollständiger Modelltest „Nadja“: Leseverstehen (Kinderkirche, Handy & Computer, Füssen/Allgäu), Sprachbausteine (Meyerhofer, Deutschkurs Klagenfurt), Hörverstehen (Einzelkind, Nordsee) und Brief an Nadja.',
    lv1: 'kirche',
    lv2: 'handy',
    lv3: 'fuessen',
    sb1: 'meyerhofer',
    sb2: 'klagenfurt',
    hv1: 'einzelkind',
    hv2: 'nordsee',
    hv3: 'ingolstadt',
    sa: 'nadja',
    oral: {
      part1Topics: ['Wohnen in der Stadt oder auf dem Land', 'Natur & Garten', 'Familie', 'Urlaubsziele'],
      part2Topic: 'Handy und Computer im Alltag: Erleichterung oder Stress?',
      part2Prompt:
        'Berichten Sie, wofür Sie Smartphone und Internet nutzen, und diskutieren Sie Vor- und Nachteile ständiger Erreichbarkeit.',
      part3Scenario:
        'Sie haben gemeinsam einen kleinen Schrebergarten am Stadtrand gemietet und wollen den ersten Arbeitssamstag im Garten planen.',
      part3Points: [
        'Welche Pflanzen, Gemüse oder Blumen möchten Sie setzen?',
        'Welche Werkzeuge und Materialien müssen gekauft werden?',
        'Wie teilen Sie die Aufgaben und Kosten auf?',
        'Was machen Sie abends nach der Arbeit im Garten?',
      ],
    },
  },
  {
    num: 5,
    title: 'telc Deutsch B1 · Modelltest 5 (Nicole)',
    subtitle: 'Zertifikat Deutsch · Computer, Kurse & Wintersport',
    description:
      'Vollständiger Modelltest „Nicole“: Leseverstehen (Computer, Computerkurse, Schikurs/Wien), Sprachbausteine (Thoma, Martinell), Hörverstehen (Sport vs. Kultur, Klassenfahrt, Stadt) und Brief an Nicole.',
    lv1: 'computer',
    lv2: 'computerkurse',
    lv3: 'schikurs',
    sb1: 'thoma',
    sb2: 'martinell',
    hv1: 'sportKultur',
    hv2: 'nordsee',
    hv3: 'innenstadt',
    sa: 'nicole',
    oral: {
      part1Topics: ['Sport & Bewegung', 'Kultur & Kino', 'Geschwister & Freunde', 'Lernen'],
      part2Topic: 'Fernsehen und Sportübertragungen in der Freizeit',
      part2Prompt:
        'Erzählen Sie, wie viel Zeit Sie oder Ihre Familie mit Fernsehen verbringen, und vergleichen Sie aktiven Sport mit passivem Zuschauen.',
      part3Scenario:
        'Ein Freund aus dem Ausland besucht Sie für eine Woche. Sie und Ihr Partner möchten ein abwechslungsreiches Abendprogramm ohne viel Fernsehen planen.',
      part3Points: [
        'Welche Ausflüge oder Sportaktivitäten schlagen Sie vor?',
        'Was möchten Sie kulturell besuchen (Kino, Theater, Ausstellung)?',
        'Wo und was möchten Sie abends zusammen essen?',
        'Wer organisiert die Eintrittskarten und den Transport?',
      ],
    },
  },
  {
    num: 6,
    title: 'telc Deutsch B1 · Modelltest 6 (Andreas)',
    subtitle: 'Zertifikat Deutsch · Märchen, Linkshänder & Eisenbahn',
    description:
      'Vollständiger Modelltest „Andreas“: Leseverstehen (Märchenfestspiele, Linkshänder, Bahnmuseum & Schweiz), Sprachbausteine (Jelena, Gauberger), Hörverstehen (Arbeitsweg, Lokführerin) und E-Mail an Andreas.',
    lv1: 'maerchen',
    lv2: 'linkshaender',
    lv3: 'eisenbahn',
    sb1: 'jelena',
    sb2: 'gauberger',
    hv1: 'busArbeit',
    hv2: 'reiter',
    hv3: 'fahrer',
    sa: 'andreasRoberto',
    oral: {
      part1Topics: ['Arbeit im Team', 'Arbeitsweg & Verkehr', 'Lesen & Märchen', 'Gesundheit'],
      part2Topic: 'Zusammenarbeit mit internationalen Kolleginnen und Kollegen',
      part2Prompt:
        'Sprechen Sie über Ihre Erfahrungen in Beruf oder Kurs mit Menschen aus verschiedenen Ländern und wie man neue Kollegen integriert.',
      part3Scenario:
        'Im Sprachkurs oder im Büro beginnt nächste Woche ein neuer Teilnehmer aus dem Ausland. Sie möchten ihn herzlich willkommen heißen.',
      part3Points: [
        'Wie bereiten Sie das Kennenlernen vor?',
        'Wohin gehen Sie nach dem Unterricht/der Arbeit gemeinsam?',
        'Welche praktischen Tipps für die Stadt braucht die neue Person?',
        'Wer kümmert sich um die Organisation?',
      ],
    },
  },
  {
    num: 7,
    title: 'telc Deutsch B1 · Modelltest 7 (Annika)',
    subtitle: 'Zertifikat Deutsch · Schülerprojekte, Philipp Reis & Eisenbahn',
    description:
      'Vollständiger Modelltest „Annika“: Leseverstehen (Förderprojekte, Erfinder Philipp Reis, Reise- & Kulturangebot), Sprachbausteine (Schröder, Luchsinger), Hörverstehen (Verkehrsmittel, UKI, Prag) und Brief an Annika.',
    lv1: 'unterstuetzung',
    lv2: 'philippReis',
    lv3: 'eisenbahn',
    sb1: 'schroeder',
    sb2: 'luchsinger',
    hv1: 'motorrad',
    hv2: 'uki',
    hv3: 'prag',
    sa: 'annika',
    oral: {
      part1Topics: ['Reisewünsche', 'Verkehrsmittel', 'Sport im Urlaub', 'Sparen im Alltag'],
      part2Topic: 'Günstig reisen: Camping, Jugendherberge oder Ferienwohnung?',
      part2Prompt:
        'Vergleichen Sie preiswerte Reiseformen mit Hotelurlauben und schildern Sie Ihre schönste günstige Reise.',
      part3Scenario:
        'Sie und Ihre Gesprächspartnerin / Ihr Gesprächspartner möchten gemeinsam einen günstigen fünftägigen Sommerurlaub planen.',
      part3Points: [
        'Welches Reiseziel (Meer oder Berge) wählen Sie?',
        'Wie möchten Sie günstig dorthin reisen?',
        'Wo übernachten Sie und wie verpflegen Sie sich?',
        'Welche Sport- oder Naturaktivitäten planen Sie?',
      ],
    },
  },
  {
    num: 8,
    title: 'telc Deutsch B1 · Modelltest 8 (Iris)',
    subtitle: 'Zertifikat Deutsch · Lachen, Berufswahl & Sprachkurse',
    description:
      'Vollständiger Modelltest „Iris“: Leseverstehen (Lachen, Berufswahl junger Menschen, Sprachkurs & Service), Sprachbausteine (Maria, Frankel), Hörverstehen (Eltern & Kinder, Torgau, Hauptbahnhof) und E-Mail an Iris.',
    lv1: 'lachen',
    lv2: 'berufswahl',
    lv3: 'sprachkurs',
    sb1: 'maria',
    sb2: 'frankel',
    hv1: 'kinderSchule',
    hv2: 'torgau',
    hv3: 'hauptbahnhof',
    sa: 'iris',
    oral: {
      part1Topics: ['Prüfungserfahrungen', 'Musik & Feiern', 'Feste im eigenen Land', 'Reisepläne'],
      part2Topic: 'Feste feiern nach einer bestandenen Prüfung oder im Kurs',
      part2Prompt:
        'Erzählen Sie von einer schönen Abschlussfeier und diskutieren Sie, ob ein Restaurantbesuch oder eine selbst organisierte Party besser passt.',
      part3Scenario:
        'Ihr Deutschkurs endet nächste Woche nach der Prüfung. Sie möchten gemeinsam das Abschlussfest organisieren.',
      part3Points: [
        'Wo findet das Fest statt (Kursraum, Park oder Restaurant)?',
        'Was gibt es zu essen und zu trinken?',
        'Welche Musik spielen Sie und gibt es Spiele oder Reden?',
        'Wer besorgt was und wie teilen Sie die Kosten?',
      ],
    },
  },
  {
    num: 9,
    title: 'telc Deutsch B1 · Modelltest 9 (Sonja)',
    subtitle: 'Zertifikat Deutsch · Kultur, Buchstaben & Musik in der Schweiz',
    description:
      'Vollständiger Modelltest „Sonja“: Leseverstehen (Schulprojekte, Geschichte der Schrift, Konzerte in der Schweiz), Sprachbausteine (Dominique, Borner), Hörverstehen (Internetkauf, Feuerwehr, Griechenland) und Brief an Sonja.',
    lv1: 'unterstuetzung',
    lv2: 'buchstaben',
    lv3: 'musikSchweiz',
    sb1: 'dominique',
    sb2: 'borner',
    hv1: 'einkaeufeInternet',
    hv2: 'wenger',
    hv3: 'griechenland',
    sa: 'sonja',
    oral: {
      part1Topics: ['Musikgeschmack', 'Konzerte & Festivals', 'Ernährung', 'Ehrenamt'],
      part2Topic: 'Livemusik und Festivals versus Musik zu Hause hören',
      part2Prompt:
        'Sprechen Sie über Konzerterlebnisse und darüber, welche Rolle Musik und Kultur in Ihrem Alltag spielen.',
      part3Scenario:
        'Am Wochenende findet ein Open-Air-Musikfestival in einer Nachbarstadt statt. Sie möchten zusammen mit Freunden hinfahren.',
      part3Points: [
        'Wie reisen Sie zum Festival (Zug, Auto oder Fahrgemeinschaft)?',
        'Wo übernachten Sie (Zeltplatz, Jugendherberge oder Rückfahrt)?',
        'Wen laden Sie noch ein mitzukommen?',
        'Was unternehmen Sie am nächsten Tag noch vor der Heimfahrt?',
      ],
    },
  },
  {
    num: 10,
    title: 'telc Deutsch B1 · Modelltest 10 (Caroline)',
    subtitle: 'Zertifikat Deutsch · Flughafen, Computer & Spezialitäten',
    description:
      'Vollständiger Modelltest „Caroline“: Leseverstehen (Frankfurter Flughafen, Schüler-Computer, Füssen), Sprachbausteine (Catherine/Jack, Lotto), Hörverstehen (Einzelkind, Wien/Rom, Ingolstadt) und E-Mail an Caroline.',
    lv1: 'flughafen',
    lv2: 'computerprobleme',
    lv3: 'fuessen',
    sb1: 'catherineJack',
    sb2: 'lotto',
    hv1: 'einzelkind',
    hv2: 'wallnerCalletti',
    hv3: 'ingolstadt',
    sa: 'caroline',
    oral: {
      part1Topics: ['Essen & Traditionen', 'Austausch & Gäste', 'Schulsysteme', 'Sprachen'],
      part2Topic: 'Schüleraustausch und Gäste aus dem Ausland aufnehmen',
      part2Prompt:
        'Berichten Sie über Gastfreundschaft in Ihrer Heimat und welche Tipps für internationale Gäste hilfreich sind.',
      part3Scenario:
        'Eine 16-jährige Austauschschülerin besucht Ihre Stadt für eine Woche. Sie möchten ein interessantes Wochenendprogramm vorbereiten.',
      part3Points: [
        'Welche lokalen Gerichte bereiten Sie vor oder gehen Sie essen?',
        'Welche Ausflüge und Sehenswürdigkeiten interessieren junge Gäste?',
        'Wie binden Sie Gleichaltrige ein?',
        'Was sollte man zur Erinnerung schenken?',
      ],
    },
  },
  {
    num: 11,
    title: 'telc Deutsch B1 · Modelltest 11 (Vera)',
    subtitle: 'Zertifikat Deutsch · Zeitung, Computerprojekt & Medien',
    description:
      'Vollständiger Modelltest „Vera“: Leseverstehen (Zeitungsangebote, Computerprojekt, Medien & Praktikum), Sprachbausteine (Beatrice, Grossmann), Hörverstehen (Arbeitsweg, Torgau, Griechenland) und Brief an Vera.',
    lv1: 'zeitung',
    lv2: 'computerprobleme',
    lv3: 'praktikumTV',
    sb1: 'beatrice',
    sb2: 'grossmann',
    hv1: 'busArbeit',
    hv2: 'torgau',
    hv3: 'griechenland',
    sa: 'vera',
    oral: {
      part1Topics: ['Arbeitsweg', 'Wohngemeinschaften', 'Alltag mit Familie', 'Hobbys am Wochenende'],
      part2Topic: 'Umweltfreundlich zur Arbeit: Fahrrad, Bahn oder Auto?',
      part2Prompt:
        'Vergleichen Sie verschiedene Verkehrsmittel für den täglichen Arbeitsweg anhand von Kosten, Zeit und Gesundheit.',
      part3Scenario:
        'Sie wollen am Sonntag einen gemeinsamen Ausflug ins Grüne mit Freunden und Kindern organisieren.',
      part3Points: [
        'Wohin geht der Ausflug (Park, See oder Spielpark)?',
        'Wie kommen alle Teilnehmer dorthin?',
        'Was bringen Sie fürs Picknick mit?',
        'Was machen Sie, falls das Wetter umschlägt?',
      ],
    },
  },
  {
    num: 12,
    title: 'telc Deutsch B1 · Modelltest 12 (Jennifer)',
    subtitle: 'Zertifikat Deutsch · Disco-Variante, Karl Popper & DB',
    description:
      'Vollständiger Modelltest „Jennifer“: Leseverstehen (Winterurlaub/Disco, Schule Karl Popper, Arbeit & Medien DB), Sprachbausteine (Fehmarn Olivia, Breisach), Hörverstehen (Online-Kauf, Praktikum, Norddeutschland) und Brief an Jennifer.',
    lv1: 'discoAlt',
    lv2: 'karlPopper',
    lv3: 'dbJennifer',
    sb1: 'olivia',
    sb2: 'schoeller',
    hv1: 'einkaeufeInternet',
    hv2: 'mahler',
    hv3: 'norddeutschland',
    sa: 'jennifer',
    oral: {
      part1Topics: ['Familienfeste & Hochzeiten', 'Radtouren', 'Praktikum & Beruf', 'Reisen'],
      part2Topic: 'Praktika vor Beruf und Studium – sinnvoll oder Ausbeutung?',
      part2Prompt:
        'Sprechen Sie über den Nutzen von Praktika für junge Menschen und worauf Unternehmen achten sollten.',
      part3Scenario:
        'Die Schwester eines Freundes heiratet bald. Sie und Ihr Gesprächspartner möchten gemeinsam ein passendes Hochzeitsgeschenk auswählen und den Besuch planen.',
      part3Points: [
        'Was schenken Sie dem Brautpaar gemeinsam?',
        'Wie viel Geld möchten Sie ausgeben?',
        'Wo übernachten Sie am Hochzeitswochenende?',
        'Wie reisen Sie an und bereiten einen kleinen Beitrag vor?',
      ],
    },
  },
  {
    num: 13,
    title: 'telc Deutsch B1 · Modelltest 13 (Thomas)',
    subtitle: 'Zertifikat Deutsch · Eine Karte, Du oder Sie & Medien',
    description:
      'Vollständiger Modelltest „Thomas“: Leseverstehen (Vorteilskarten, Du oder Sie im Betrieb, Stellen & Medien), Sprachbausteine (Samir Flugtickets, Breisach), Hörverstehen (Schule, Spielpark Hartenfels, Füssen) und E-Mail an Thomas.',
    lv1: 'karte',
    lv2: 'duOderSie',
    lv3: 'dbJennifer',
    sb1: 'samir',
    sb2: 'schoellerAlt',
    hv1: 'kinderSchule',
    hv2: 'torgau',
    hv3: 'fuessenHv3',
    sa: 'thomas',
    oral: {
      part1Topics: ['Ausflüge & Natur', 'Höflichkeit (Du/Sie)', 'Sport & Gesundheit', 'Reisen mit Bus/Schiff'],
      part2Topic: 'Höflichkeitsformen im Beruf: Wann sagt man Du, wann Sie?',
      part2Prompt:
        'Diskutieren Sie Unterschiede zwischen Ihrem Heimatland und deutschsprachigen Ländern bei der Anrede im Büro und Alltag.',
      part3Scenario:
        'Ein Freund hat sich beim Sport verletzt und kann nicht gut laufen. Sie möchten dennoch einen schönen Tagesausflug für ihn organisieren.',
      part3Points: [
        'Welches bequeme Ziel wählen Sie aus?',
        'Welches Verkehrsmittel (Bus, Schiff, Zug) ist barrierefrei und angenehm?',
        'Wann treffen Sie sich und was essen Sie unterwegs?',
        'Was machen Sie bei Regen als Alternative?',
      ],
    },
  },
  {
    num: 14,
    title: 'telc Deutsch B1 · Modelltest 14 (Tamara)',
    subtitle: 'Zertifikat Deutsch · Schweiz, Schule Popper & Möbel',
    description:
      'Vollständiger Modelltest „Tamara“: Leseverstehen (Schweiz-Themen, Ganztagsschule Karl Popper, Möbel & Freizeit), Sprachbausteine (Schmidt Flugbeschwerde, Frau Borner), Hörverstehen (Urlaub früher, Taxifahrer, Mannheim) und Brief an Tamara.',
    lv1: 'schweiz',
    lv2: 'karlPopper',
    lv3: 'moebel',
    sb1: 'schmidt',
    sb2: 'bornerAlt',
    hv1: 'urlaub',
    hv2: 'schuetz',
    hv3: 'mannheim',
    sa: 'tamara',
    oral: {
      part1Topics: ['Berufliche Reisen', 'Möbel & Einrichten', 'Ernährung', 'Treffen mit alten Freunden'],
      part2Topic: 'Beruf und Privatleben: Wie hält man Kontakt zu alten Freunden?',
      part2Prompt:
        'Sprechen Sie darüber, wie sich Freundschaften bei langen Arbeitszeiten oder Umzügen pflegen lassen.',
      part3Scenario:
        'Eine alte Freundin reist geschäftlich für zwei Tage in Ihre Stadt. Sie möchten ein gemütliches Abendprogramm planen.',
      part3Points: [
        'Wo und um wie viel Uhr treffen Sie sich?',
        'In welches Restaurant oder Café gehen Sie?',
        'Möchten Sie Familie oder weitere Freunde dazuholen?',
        'Was zeigen Sie ihr vorher oder danach noch in der Stadt?',
      ],
    },
  },
  {
    num: 15,
    title: 'telc Deutsch B1 · Modelltest 15 (Jan)',
    subtitle: 'Zertifikat Deutsch · Zeitung-Variante, Kinderbetreuung & Schweiz',
    description:
      'Vollständiger Modelltest „Jan“: Leseverstehen (Zeitung-Variante, Kinderbetreuung Kloten, Urlaub/Kurse Schweiz), Sprachbausteine (Schröder, Frau Bauer), Hörverstehen (Frühe Fremdsprachen, Spitex, Fahrer) und E-Mail an Jan.',
    lv1: 'zeitungAlt',
    lv2: 'kloten',
    lv3: 'schweizBaden',
    sb1: 'schroeder',
    sb2: 'bauer',
    hv1: 'fremdsprache',
    hv2: 'spitex',
    hv3: 'fahrerAlt',
    sa: 'jan',
    oral: {
      part1Topics: ['Lieblingsstädte', 'Fremdsprachen im Kindergarten', 'Konzerte & Musik', 'Urlaubspläne'],
      part2Topic: 'Fremdsprachen schon im Kindergarten lernen – pro und contra',
      part2Prompt:
        'Berichten Sie, wann Sie Ihre erste Fremdsprache gelernt haben, und erörtern Sie Vor- und Nachteile eines sehr frühen Sprachbeginns.',
      part3Scenario:
        'Ihr Freund Jan kehrt aus dem Urlaub zurück. Sie und Ihre Gesprächspartnerin möchten einen gemütlichen Foto- und Italienischabend bei sich planen.',
      part3Points: [
        'Wann laden Sie Jan ein und wo findet der Abend statt?',
        'Welches passende Essen und Getränke bereiten Sie zu?',
        'Welche Musik legen Sie auf?',
        'Welche kleine Überraschung (z.B. Fotobuch oder Dessert) planen Sie?',
      ],
    },
  },
  {
    num: 16,
    title: 'telc Deutsch B1 · Modelltest 16 (Viktor)',
    subtitle: 'Zertifikat Deutsch · Zugreisen, Raumberater & Wohnungsprobleme',
    description:
      'Vollständiger Modelltest „Viktor“: Leseverstehen (Zug-Nachrichten, Neue Berufe/Raumberater, Wohnungsprobleme), Sprachbausteine (Dominique Brüssel, Frau Campe), Hörverstehen (Handys, Kino Filmbühne, Nebel) und Brief an Viktor.',
    lv1: 'zug',
    lv2: 'raumberater',
    lv3: 'probleme',
    sb1: 'dominiqueViktor',
    sb2: 'campe',
    hv1: 'handys',
    hv2: 'kino',
    hv3: 'nebel',
    sa: 'viktor',
    oral: {
      part1Topics: ['Reiseberichte & Lesen', 'Hobbys (Fotografie/Kino)', 'Wohnen & Renovieren', 'Handynutzung'],
      part2Topic: 'Kleine Kinos und Buchhandlungen im Stadtviertel',
      part2Prompt:
        'Sprechen Sie über kulturelle Treffpunkte in Ihrer Nachbarschaft und warum es wichtig ist, sie zu erhalten.',
      part3Scenario:
        'Ein Freund bringt Ihnen ein Buch und tolle Urlaubsfotos von Malta mit. Sie möchten einen gemeinsamen Nachmittag mit Freunden organisieren.',
      part3Points: [
        'Wann und bei wem findet das Treffen statt?',
        'Wie möchten Sie die Fotos anschauen (Beamer, Laptop, Album)?',
        'Was servieren Sie zum Kaffee oder Abendessen?',
        'Welches nächste gemeinsame Reiseziel könnten Sie dabei planen?',
      ],
    },
  },
  {
    num: 17,
    title: 'telc Deutsch B1 · Modelltest 17 (Rita)',
    subtitle: 'Zertifikat Deutsch · Schokolade, Solarauto & Verkehrsmuseum',
    description:
      'Vollständiger Modelltest „Rita“: Leseverstehen (Schokolade, Sonnenenergie/Solarauto, Auto & Erfurt), Sprachbausteine (Tanja Babysitter, Frau Hermann Wohnungssuche), Hörverstehen & Brief an Rita.',
    lv1: 'schokolade',
    lv2: 'solarauto',
    lv3: 'autoErfurt',
    sb1: 'tanja',
    sb2: 'hermann',
    hv1: 'sportKultur',
    hv2: 'wenger',
    hv3: 'fuessenHv3',
    sa: 'rita',
    oral: {
      part1Topics: ['Umwelt & Solarenergie', 'Wohnungssuche', 'Hochzeitstraditionen', 'Mobilität'],
      part2Topic: 'Umweltfreundliche Mobilität der Zukunft (Solarautos, E-Bikes, ÖPNV)',
      part2Prompt:
        'Erklären Sie, welche umweltfreundlichen Verkehrsmittel Sie nutzen, und beurteilen Sie Chancen neuer Technologien wie Sonnenenergie.',
      part3Scenario:
        'Bekannte haben kürzlich geheiratet und suchen eine unvergessliche Hochzeitsreise. Sie helfen gemeinsam bei der Planung eines Reisetipps.',
      part3Points: [
        'Welches Land oder welche Region empfehlen Sie für welche Jahreszeit?',
        'Wie sollte das Paar reisen und wohnen?',
        'Welche besonderen Ausflüge gehören ins Programm?',
        'Wann möchten Sie die beiden bald besuchen, um die Ideen vorzustellen?',
      ],
    },
  },
  {
    num: 18,
    title: 'telc Deutsch B1 · Modelltest 18 (Andreas II · Thai-Küche)',
    subtitle: 'Zertifikat Deutsch · Kirche, Thailändische Küche & Computer',
    description:
      'Vollständiger Abschluss-Modelltest „Andreas II“: Leseverstehen (Kirche, Handy & Computer, Thailändische Küche/Umzug), Sprachbausteine (Samir, Frau Bauer), Hörverstehen (Urlaub, Taxifahrer, Norddeutschland) und Brief an Andreas.',
    lv1: 'kirche',
    lv2: 'handy',
    lv3: 'thai',
    sb1: 'samir',
    sb2: 'bauer',
    hv1: 'urlaub',
    hv2: 'schuetz',
    hv3: 'norddeutschland',
    sa: 'andreasWohnung',
    oral: {
      part1Topics: ['Kochen & internationale Küche', 'Wohnungseinrichtung', 'Computernutzung', 'Umzüge'],
      part2Topic: 'Wohnung einrichten & Umzug in eine andere Stadt',
      part2Prompt:
        'Berichten Sie über Ihre Erfahrungen bei einem Umzug und welche Möbel oder Räume Ihnen in einer Wohnung am wichtigsten sind.',
      part3Scenario:
        'Ein Freund hat gerade eine neue Wohnung bezogen und lädt zur Einweihungsparty ein. Sie wollen gemeinsam helfen und thailändisch kochen.',
      part3Points: [
        'Welches Menü möchten Sie gemeinsam einkaufen und kochen?',
        'Was bringen Sie als praktisches Einzugsgeschenk mit?',
        'Wann treffen Sie sich vor der Feier zum Helfen?',
        'Wie kümmern Sie sich um Musik und Dekoration?',
      ],
    },
  },
];

function buildBlueprintContent(bp: PdfBlueprint): TelcB1ExamContent {
  return {
    lv1: LV1_BANK[bp.lv1],
    lv2: LV2_BANK[bp.lv2],
    lv3: LV3_BANK[bp.lv3],
    sb1: SB1_BANK[bp.sb1],
    sb2: SB2_BANK[bp.sb2],
    hv1: HV1_BANK[bp.hv1],
    hv2: HV2_BANK[bp.hv2],
    hv3: HV3_BANK[bp.hv3],
    sa: SA_BANK[bp.sa],
    oral: bp.oral,
  };
}

function extractPersonaLabel(fullTitle: string): string {
  const match = fullTitle.match(/\(([^)]+)\)/);
  return match ? `(${match[1]})` : '';
}

const FULL_MOCK_EXAMS: SeedExamDefinition[] = BLUEPRINTS.map((bp) => ({
  id: `exam-pdf-${String(bp.num).padStart(2, '0')}`,
  slug: `telc-deutsch-b1-modelltest-${bp.num}`,
  title: bp.title,
  category: 'mock',
  subtitle: bp.subtitle,
  description: bp.description,
  isPublished: true,
  content: buildBlueprintContent(bp),
}));

const LESEN_EXAMS: SeedExamDefinition[] = BLUEPRINTS.map((bp) => {
  const content = buildBlueprintContent(bp);
  const persona = extractPersonaLabel(bp.title);
  const lv2Title = content.lv2.articleTitle;
  return {
    id: `exam-lesen-${String(bp.num).padStart(2, '0')}`,
    slug: `telc-deutsch-b1-lesen-${bp.num}`,
    title: `telc Deutsch B1 · Lesen ${bp.num} ${persona}`.trim(),
    category: 'lesen',
    subtitle: `Leseverstehen Teil 1–3 · ${lv2Title}`,
    description: `Eigenständiger Lesetest aus Modelltest ${bp.num} mit denselben Originalaufgaben: Teil 1 (Globalverstehen, 1–5), Teil 2 (Detailverstehen „${lv2Title}“, 6–10) und Teil 3 (Anzeigen, 11–20). 65 Min · 75 Punkte.`,
    isPublished: true,
    content,
  };
});

const GRAMMAR_EXAMS: SeedExamDefinition[] = BLUEPRINTS.map((bp) => {
  const content = buildBlueprintContent(bp);
  const persona = extractPersonaLabel(bp.title);
  const topic1 = content.sb1.textTitle ?? 'Teil 1';
  const topic2 = content.sb2.textTitle ?? 'Teil 2';
  return {
    id: `exam-grammar-${String(bp.num).padStart(2, '0')}`,
    slug: `telc-deutsch-b1-grammatik-${bp.num}`,
    title: `telc Deutsch B1 · Grammatik ${bp.num} ${persona}`.trim(),
    category: 'grammar',
    subtitle: `Sprachbausteine Teil 1 & Teil 2 · 20 Lücken · 30 Punkte`,
    description: `Eigenständiger Grammatik- und Wortschatztest aus Modelltest ${bp.num}: Teil 1 (${topic1}, Lücken 21–30) und Teil 2 (${topic2}, Lücken 31–40). 25 Min · 30 Punkte.`,
    isPublished: true,
    content,
  };
});

const LISTENING_EXAMS: SeedExamDefinition[] = BLUEPRINTS.map((bp) => {
  const content = buildBlueprintContent(bp);
  const persona = extractPersonaLabel(bp.title);
  return {
    id: `exam-listening-${String(bp.num).padStart(2, '0')}`,
    slug: `telc-deutsch-b1-listening-${bp.num}`,
    title: `telc Deutsch B1 · Hörverstehen ${bp.num} ${persona}`.trim(),
    category: 'listening',
    subtitle: 'Hörverstehen Teil 1–3 · 20 Aussagen · 75 Punkte',
    description: `Eigenständiger Hörverstehenstest mit deutschen Audioaufnahmen aus Modelltest ${bp.num}: Teil 1 (Global, 41–45), Teil 2 (Gespräch, 46–55) und Teil 3 (Durchsagen, 56–60). 30 Min · 75 Punkte.`,
    isPublished: true,
    content,
  };
});

const WRITING_EXAMS: SeedExamDefinition[] = BLUEPRINTS.map((bp) => {
  const content = buildBlueprintContent(bp);
  const persona = extractPersonaLabel(bp.title);
  const scenarioTitle = content.sa.scenarioTitle;
  return {
    id: `exam-writing-${String(bp.num).padStart(2, '0')}`,
    slug: `telc-deutsch-b1-writing-${bp.num}`,
    title: `telc Deutsch B1 · Schreiben ${bp.num} ${persona}`.trim(),
    category: 'writing',
    subtitle: `Schriftlicher Ausdruck · ${scenarioTitle}`,
    description: `Eigenständiger Schreibtest aus Modelltest ${bp.num}: Antwort-E-Mail/Brief an ${content.sa.senderName} zu 4 Leitpunkten (${scenarioTitle}). 30 Min · 45 Punkte.`,
    isPublished: true,
    content,
  };
});

const PRUEFUNGSTRAINING_BLUEPRINTS: PruefungstrainingBlueprint[] = [
  ...PRUEFUNGSTRAINING_PART1,
  ...PRUEFUNGSTRAINING_PART2,
];

const PT_MOCK_EXAMS: SeedExamDefinition[] = PRUEFUNGSTRAINING_BLUEPRINTS.map((bp) => ({
  id: `exam-pt-mock-${String(bp.num).padStart(2, '0')}`,
  slug: `telc-b1-pruefungstraining-mock-${bp.num}`,
  title: bp.title,
  source: 'pruefungstraining',
  category: 'mock',
  subtitle: bp.subtitle,
  description: bp.description,
  isPublished: true,
  content: bp.content,
}));

const PT_LESEN_EXAMS: SeedExamDefinition[] = PRUEFUNGSTRAINING_BLUEPRINTS.map((bp) => {
  const persona = extractPersonaLabel(bp.title);
  const lv2Title = bp.content.lv2.articleTitle;
  return {
    id: `exam-pt-lesen-${String(bp.num).padStart(2, '0')}`,
    slug: `telc-b1-pruefungstraining-lesen-${bp.num}`,
    title: `telc Deutsch B1 · Lesen ${bp.num} ${persona}`.trim(),
    source: 'pruefungstraining',
    category: 'lesen',
    subtitle: `Prüfungstraining · Leseverstehen Teil 1–3 · ${lv2Title}`,
    description: `Leseverstehen aus Prüfungstraining Set ${bp.num}: Teil 1 (Globalverstehen), Teil 2 („${lv2Title}“) und Teil 3 (Anzeigen). 65 Min · 75 Punkte.`,
    isPublished: true,
    content: bp.content,
  };
});

const PT_GRAMMAR_EXAMS: SeedExamDefinition[] = PRUEFUNGSTRAINING_BLUEPRINTS.map((bp) => {
  const persona = extractPersonaLabel(bp.title);
  const topic1 = bp.content.sb1.textTitle ?? 'Teil 1';
  const topic2 = bp.content.sb2.textTitle ?? 'Teil 2';
  return {
    id: `exam-pt-grammar-${String(bp.num).padStart(2, '0')}`,
    slug: `telc-b1-pruefungstraining-grammatik-${bp.num}`,
    title: `telc Deutsch B1 · Grammatik ${bp.num} ${persona}`.trim(),
    source: 'pruefungstraining',
    category: 'grammar',
    subtitle: 'Prüfungstraining · Sprachbausteine Teil 1 & Teil 2 · 20 Lücken',
    description: `Grammatik & Wortschatz aus Prüfungstraining Set ${bp.num}: Teil 1 (${topic1}) und Teil 2 (${topic2}). 25 Min · 30 Punkte.`,
    isPublished: true,
    content: bp.content,
  };
});

const PT_LISTENING_EXAMS: SeedExamDefinition[] = PRUEFUNGSTRAINING_BLUEPRINTS.map((bp) => {
  const persona = extractPersonaLabel(bp.title);
  return {
    id: `exam-pt-listening-${String(bp.num).padStart(2, '0')}`,
    slug: `telc-b1-pruefungstraining-listening-${bp.num}`,
    title: `telc Deutsch B1 · Hörverstehen ${bp.num} ${persona}`.trim(),
    source: 'pruefungstraining',
    category: 'listening',
    subtitle: 'Prüfungstraining · Hörverstehen Teil 1–3 · 20 Aussagen',
    description: `Hörverstehen mit Audio aus Prüfungstraining Set ${bp.num}: Teil 1 (Global), Teil 2 (Gespräch) und Teil 3 (Durchsagen). 30 Min · 75 Punkte.`,
    isPublished: true,
    content: bp.content,
  };
});

const PT_WRITING_EXAMS: SeedExamDefinition[] = PRUEFUNGSTRAINING_BLUEPRINTS.map((bp) => {
  const persona = extractPersonaLabel(bp.title);
  const scenarioTitle = bp.content.sa.scenarioTitle;
  return {
    id: `exam-pt-writing-${String(bp.num).padStart(2, '0')}`,
    slug: `telc-b1-pruefungstraining-writing-${bp.num}`,
    title: `telc Deutsch B1 · Schreiben ${bp.num} ${persona}`.trim(),
    source: 'pruefungstraining',
    category: 'writing',
    subtitle: `Prüfungstraining · Schriftlicher Ausdruck · ${scenarioTitle}`,
    description: `Schreibaufgabe aus Prüfungstraining Set ${bp.num}: Brief / E-Mail an ${bp.content.sa.senderName} zu 4 Leitpunkten (${scenarioTitle}). 30 Min · 45 Punkte.`,
    isPublished: true,
    content: bp.content,
  };
});

const ME_MOCK_EXAMS: SeedExamDefinition[] = MIT_ERFOLG_BLUEPRINTS.map((bp, idx) => ({
  id: `exam-me-mock-${String(idx + 1).padStart(2, '0')}`,
  slug: `telc-b1-mit-erfolg-${bp.key}-mock`,
  title: bp.title,
  source: 'mit_erfolg',
  category: 'mock',
  subtitle: bp.subtitle,
  description: bp.description,
  isPublished: true,
  content: bp.content,
}));

const ME_LESEN_EXAMS: SeedExamDefinition[] = MIT_ERFOLG_BLUEPRINTS.map((bp, idx) => {
  const persona = extractPersonaLabel(bp.title);
  const lv2Title = bp.content.lv2.articleTitle;
  const isShort = bp.variant === 'kurztest';
  const label = isShort ? `Kurztest ${bp.num}` : `Modelltest ${bp.num}`;
  const pts = isShort ? '45 Punkte' : '75 Punkte';
  const lvCount =
    bp.content.lv1.items.length +
    bp.content.lv2.items.length +
    bp.content.lv3.items.length;
  return {
    id: `exam-me-lesen-${String(idx + 1).padStart(2, '0')}`,
    slug: `telc-b1-mit-erfolg-${bp.key}-lesen`,
    title: `telc Deutsch B1 · Lesen · ${label} ${persona}`.trim(),
    source: 'mit_erfolg',
    category: 'lesen',
    subtitle: `Mit Erfolg Format · Leseverstehen (${lvCount} Aufgaben) · ${lv2Title}`,
    description: `Eigenständiger Lesetest aus ${label}: Teil 1–3 („${lv2Title}“, ${lvCount} Aufgaben). ${pts}.`,
    isPublished: true,
    content: bp.content,
  };
});

const ME_GRAMMAR_EXAMS: SeedExamDefinition[] = MIT_ERFOLG_BLUEPRINTS.map((bp, idx) => {
  const persona = extractPersonaLabel(bp.title);
  const isShort = bp.variant === 'kurztest';
  const label = isShort ? `Kurztest ${bp.num}` : `Modelltest ${bp.num}`;
  const sbCount = bp.content.sb1.items.length + bp.content.sb2.items.length;
  const pts = isShort ? '18 Punkte' : '30 Punkte';
  return {
    id: `exam-me-grammar-${String(idx + 1).padStart(2, '0')}`,
    slug: `telc-b1-mit-erfolg-${bp.key}-grammatik`,
    title: `telc Deutsch B1 · Grammatik · ${label} ${persona}`.trim(),
    source: 'mit_erfolg',
    category: 'grammar',
    subtitle: `Mit Erfolg Format · Sprachbausteine Teil 1 & 2 · ${sbCount} Lücken`,
    description: `Grammatik- und Wortschatztest aus ${label}: ${sbCount} Lücken. ${pts}.`,
    isPublished: true,
    content: bp.content,
  };
});

const ME_LISTENING_EXAMS: SeedExamDefinition[] = MIT_ERFOLG_BLUEPRINTS.map((bp, idx) => {
  const persona = extractPersonaLabel(bp.title);
  const isShort = bp.variant === 'kurztest';
  const label = isShort ? `Kurztest ${bp.num}` : `Modelltest ${bp.num}`;
  const hvCount =
    bp.content.hv1.items.length +
    bp.content.hv2.items.length +
    bp.content.hv3.items.length;
  const pts = isShort ? '45 Punkte' : '75 Punkte';
  return {
    id: `exam-me-listening-${String(idx + 1).padStart(2, '0')}`,
    slug: `telc-b1-mit-erfolg-${bp.key}-listening`,
    title: `telc Deutsch B1 · Hörverstehen · ${label} ${persona}`.trim(),
    source: 'mit_erfolg',
    category: 'listening',
    subtitle: `Mit Erfolg Format · Hörverstehen Teil 1–3 · ${hvCount} Aussagen`,
    description: `Hörverstehenstest mit mehrstimmigen deutschen Audioaufnahmen aus ${label}: ${hvCount} Aussagen. ${pts}.`,
    isPublished: true,
    content: bp.content,
  };
});

const ME_WRITING_EXAMS: SeedExamDefinition[] = MIT_ERFOLG_BLUEPRINTS.map((bp, idx) => {
  const persona = extractPersonaLabel(bp.title);
  const isShort = bp.variant === 'kurztest';
  const label = isShort ? `Kurztest ${bp.num}` : `Modelltest ${bp.num}`;
  const scenarioTitle = bp.content.sa.scenarioTitle;
  const pts = isShort ? '27 Punkte' : '45 Punkte';
  const bullets = bp.content.sa.leitpunkte.length;
  return {
    id: `exam-me-writing-${String(idx + 1).padStart(2, '0')}`,
    slug: `telc-b1-mit-erfolg-${bp.key}-writing`,
    title: `telc Deutsch B1 · Schreiben · ${label} ${persona}`.trim(),
    source: 'mit_erfolg',
    category: 'writing',
    subtitle: `Mit Erfolg Format · ${scenarioTitle} · ${pts}`,
    description: `Schreibaufgabe aus ${label}: Antwort an ${bp.content.sa.senderName} zu ${bullets} Leitpunkten (${scenarioTitle}). ${pts}.`,
    isPublished: true,
    content: bp.content,
  };
});

export const SEED_EXAMS: SeedExamDefinition[] = [
  ...FULL_MOCK_EXAMS.map((e) => ({ ...e, source: 'petra' as const })),
  ...LESEN_EXAMS.map((e) => ({ ...e, source: 'petra' as const })),
  ...GRAMMAR_EXAMS.map((e) => ({ ...e, source: 'petra' as const })),
  ...LISTENING_EXAMS.map((e) => ({ ...e, source: 'petra' as const })),
  ...WRITING_EXAMS.map((e) => ({ ...e, source: 'petra' as const })),
  ...PT_MOCK_EXAMS,
  ...PT_LESEN_EXAMS,
  ...PT_GRAMMAR_EXAMS,
  ...PT_LISTENING_EXAMS,
  ...PT_WRITING_EXAMS,
  ...ME_MOCK_EXAMS,
  ...ME_LESEN_EXAMS,
  ...ME_GRAMMAR_EXAMS,
  ...ME_LISTENING_EXAMS,
  ...ME_WRITING_EXAMS,
];

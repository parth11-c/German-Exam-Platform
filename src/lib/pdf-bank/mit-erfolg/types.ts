import type { TelcB1ExamContent } from '@/types/exam';

export interface MitErfolgBlueprint {
  /** Display number within Mit Erfolg series (1..2 Modelltests, 3..6 or 1..4 Kurztests) */
  num: number;
  /** 'modelltest' (full telc B1) or 'kurztest' (official Klett 60% short test) */
  variant: 'modelltest' | 'kurztest';
  /** Short ID prefix used in exam IDs/slugs and audio filenames, e.g. 'mt1', 'kt1' */
  key: 'mt1' | 'mt2' | 'kt1' | 'kt2' | 'kt3' | 'kt4';
  title: string;
  subtitle: string;
  description: string;
  content: TelcB1ExamContent;
}

export const ME_LV1_INSTRUCTION_FULL =
  'Lesen Sie zuerst die zehn Überschriften. Lesen Sie dann die fünf Texte und entscheiden Sie, welcher Text (1–5) am besten zu welcher Überschrift (a–j) passt.';
export const ME_LV1_INSTRUCTION_SHORT =
  'Bitte lesen Sie zuerst die drei Texte (1–3). Lesen Sie dann die sechs Überschriften (a–f). Notieren Sie, welche Überschrift am besten zu welchem Text passt. Verwenden Sie dabei jede Überschrift nur einmal.';
export const ME_LV2_INSTRUCTION =
  'Lesen Sie den folgenden Text und entscheiden Sie, welche Lösung (a, b oder c) richtig ist.';
export const ME_LV3_INSTRUCTION_FULL =
  'Lesen Sie zuerst die zehn Situationen (11–20) und dann die zwölf Anzeigen (a–l). Welche Anzeige passt zu welcher Situation? Sie können jede Anzeige nur einmal verwenden. Wenn keine Anzeige passt, wählen Sie X.';
export const ME_LV3_INSTRUCTION_SHORT =
  'Lesen Sie die folgenden Situationen und die acht Anzeigen (a–h). Welche Anzeige passt zu welcher Situation? Sie können jede Anzeige nur einmal verwenden. Wenn keine Anzeige passt, wählen Sie X.';
export const ME_SB1_INSTRUCTION_FULL =
  'Lesen Sie den folgenden Text und entscheiden Sie, welches Wort (a, b oder c) in die Lücken 21–30 passt.';
export const ME_SB1_INSTRUCTION_SHORT =
  'Lesen Sie den folgenden Text und kreuzen Sie für jede Lücke das richtige Wort (a, b oder c) an.';
export const ME_SB2_INSTRUCTION_FULL =
  'Lesen Sie den folgenden Text und entscheiden Sie, welches Wort aus dem Kasten (a–o) in die Lücken 31–40 passt. Jedes Wort darf nur einmal verwendet werden.';
export const ME_SB2_INSTRUCTION_SHORT =
  'Lesen Sie den folgenden Text und setzen Sie für jede Lücke das passende Wort aus dem Kasten (a–j) ein. Jedes Wort darf nur einmal verwendet werden.';
export const ME_HV1_INSTRUCTION_FULL =
  'Sie hören nun fünf kurze Texte. Dazu sollen Sie fünf Aufgaben lösen. Sie hören diese Texte nur einmal. Entscheiden Sie beim Hören, ob die Aussagen richtig oder falsch sind.';
export const ME_HV1_INSTRUCTION_SHORT =
  'Sie hören nun drei Stellungnahmen zu einem Thema. Sie hören diese Texte nur einmal. Entscheiden Sie beim Hören, ob die Aussagen richtig oder falsch sind.';
export const ME_HV2_INSTRUCTION =
  'Sie hören nun ein Gespräch. Dazu sollen Sie die folgenden Aufgaben lösen. Sie hören das Gespräch zweimal. Entscheiden Sie beim Hören, ob die Aussagen richtig oder falsch sind.';
export const ME_HV3_INSTRUCTION_FULL =
  'Sie hören nun fünf kurze Texte. Dazu sollen Sie fünf Aufgaben lösen. Sie hören jeden Text zweimal. Entscheiden Sie beim Hören, ob die Aussagen richtig oder falsch sind.';
export const ME_HV3_INSTRUCTION_SHORT =
  'Sie hören nun drei kurze Texte. Dazu sollen Sie drei Aufgaben lösen. Sie hören jeden Text zweimal. Entscheiden Sie beim Hören, ob die Aussagen richtig oder falsch sind.';

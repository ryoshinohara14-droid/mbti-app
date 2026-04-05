// 診断ロジック: スコア集計とタイプ判定
import { Question } from '../data/questions';

export interface AxisScores { EI: number; SN: number; TF: number; JP: number; }
export type Answers = Record<number, 'yes' | 'no'>;

const FIRST: Record<string, string> = { EI: 'E', SN: 'S', TF: 'T', JP: 'J' };

// yes → positive 方向 +1、no → -1
export function calcScores(questions: Question[], answers: Answers): AxisScores {
  const sc: AxisScores = { EI: 0, SN: 0, TF: 0, JP: 0 };
  for (const q of questions) {
    const ans = answers[q.id];
    if (!ans) continue;
    const positiveIsFirst = FIRST[q.axis] === q.positive;
    const delta = ans === 'yes' ? 1 : -1;
    sc[q.axis] += positiveIsFirst ? delta : -delta;
  }
  return sc;
}

// スコアの符号で4文字を決定
export function determineType(sc: AxisScores): string {
  return (sc.EI >= 0 ? 'E' : 'I') + (sc.SN >= 0 ? 'S' : 'N') +
         (sc.TF >= 0 ? 'T' : 'F') + (sc.JP >= 0 ? 'J' : 'P');
}

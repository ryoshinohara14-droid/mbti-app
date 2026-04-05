// 診断質問データ
export type Axis = 'EI' | 'SN' | 'TF' | 'JP';
export interface Question { id: number; text: string; axis: Axis; positive: string; }

export const questions: Question[] = [
  { id:  1, text: '初対面の人とも気軽に話せる方だ',           axis: 'EI', positive: 'E' },
  { id:  2, text: '一人で過ごす時間がないと疲れる',           axis: 'EI', positive: 'I' },
  { id:  3, text: '大人数の場にいるとエネルギーが湧いてくる', axis: 'EI', positive: 'E' },
  { id:  4, text: '考え事をするときは一人の方が集中できる',   axis: 'EI', positive: 'I' },
  { id:  5, text: '現実的で具体的な情報を重視する',           axis: 'SN', positive: 'S' },
  { id:  6, text: '直感やひらめきを大切にする',               axis: 'SN', positive: 'N' },
  { id:  7, text: '事実やデータに基づいて判断することが多い', axis: 'SN', positive: 'S' },
  { id:  8, text: '将来の可能性やアイデアを考えるのが好きだ', axis: 'SN', positive: 'N' },
  { id:  9, text: '論理的に物事を判断することが多い',         axis: 'TF', positive: 'T' },
  { id: 10, text: '人の気持ちを優先して判断することが多い',   axis: 'TF', positive: 'F' },
  { id: 11, text: '正しさや合理性を重視する',                 axis: 'TF', positive: 'T' },
  { id: 12, text: '周囲との調和や共感を大切にする',           axis: 'TF', positive: 'F' },
  { id: 13, text: '計画を立てて行動するのが好きだ',           axis: 'JP', positive: 'J' },
  { id: 14, text: 'その場の流れで柔軟に行動する方だ',         axis: 'JP', positive: 'P' },
  { id: 15, text: '締切やルールは守るべきだと思う',           axis: 'JP', positive: 'J' },
  { id: 16, text: '状況に応じて予定を変えるのが苦ではない',   axis: 'JP', positive: 'P' },
  { id: 17, text: '人と話すことで考えが整理される',           axis: 'EI', positive: 'E' },
  { id: 18, text: '新しいアイデアを考えるのが好きだ',         axis: 'SN', positive: 'N' },
  { id: 19, text: '感情よりも事実を重視することが多い',       axis: 'TF', positive: 'T' },
  { id: 20, text: 'あらかじめ決めるよりも流れに任せたい',     axis: 'JP', positive: 'P' },
];

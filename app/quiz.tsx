// Quiz画面: 1問ずつ表示し回答を収集する
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ProgressBar } from '../src/components/ProgressBar';
import { questions } from '../src/data/questions';
import { Answers, calcScores, determineType } from '../src/utils/diagnosis';
import { C, F, R, S } from '../src/utils/theme';

export default function QuizScreen() {
  const router = useRouter();
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const total = questions.length;
  const q = questions[idx];

  function handleAnswer(ans: 'yes' | 'no') {
    const next = { ...answers, [q.id]: ans };
    setAnswers(next);
    if (idx === total - 1) {
      const type = determineType(calcScores(questions, next));
      router.replace({ pathname: '/result', params: { type } });
    } else {
      setIdx(idx + 1);
    }
  }

  function handleBack() {
    if (idx === 0) {
      router.replace('/');
    } else {
      const prevId = questions[idx - 1].id;
      const { [prevId]: _removed, ...rest } = answers;
      setAnswers(rest);
      setIdx(idx - 1);
    }
  }

  return (
    <SafeAreaView style={s.safe}>
      <View style={s.header}>
        <TouchableOpacity onPress={handleBack} hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}>
          <Text style={s.back}>← 戻る</Text>
        </TouchableOpacity>
        <Text style={s.counter}>{idx + 1} / {total}</Text>
        <View style={{ width: 48 }} />
      </View>
      <View style={s.progressWrap}>
        <ProgressBar current={idx + 1} total={total} />
      </View>
      <View style={s.questionArea}>
        <View style={s.qBadge}><Text style={s.qBadgeText}>Q{idx + 1}</Text></View>
        <Text style={s.qText}>{q.text}</Text>
        {answers[q.id] && (
          <Text style={s.prevHint}>前回の回答: {answers[q.id] === 'yes' ? 'はい' : 'いいえ'}</Text>
        )}
      </View>
      <View style={s.answerArea}>
        <TouchableOpacity style={s.yesBtn} onPress={() => handleAnswer('yes')} activeOpacity={0.8}>
          <Text style={s.yesBtnText}>はい</Text>
          <Text style={s.sub}>そう思う</Text>
        </TouchableOpacity>
        <TouchableOpacity style={s.noBtn} onPress={() => handleAnswer('no')} activeOpacity={0.8}>
          <Text style={s.noBtnText}>いいえ</Text>
          <Text style={[s.sub, { color: C.textSub }]}>そう思わない</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe:         { flex: 1, backgroundColor: C.bg },
  header:       { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: S.lg, paddingTop: S.md, paddingBottom: S.sm },
  back:         { color: C.primary, fontSize: F.md, fontWeight: '500' },
  counter:      { fontSize: F.md, fontWeight: '600', color: C.textSub },
  progressWrap: { paddingHorizontal: S.lg, paddingBottom: S.lg },
  questionArea: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: S.xl, gap: S.lg },
  qBadge:       { backgroundColor: C.primaryBg, paddingHorizontal: S.md, paddingVertical: S.xs, borderRadius: R.full },
  qBadgeText:   { color: C.primary, fontSize: F.sm, fontWeight: '700' },
  qText:        { fontSize: F.xl, fontWeight: '600', color: C.text, textAlign: 'center', lineHeight: 34 },
  prevHint:     { fontSize: F.xs, color: C.textMuted },
  answerArea:   { paddingHorizontal: S.lg, paddingBottom: S.xl, gap: S.md },
  yesBtn:       { borderRadius: R.lg, paddingVertical: S.md + 4, alignItems: 'center', backgroundColor: C.primary, shadowColor: C.primary, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.25, shadowRadius: 8, elevation: 3 },
  noBtn:        { borderRadius: R.lg, paddingVertical: S.md + 4, alignItems: 'center', backgroundColor: C.surface, borderWidth: 1, borderColor: C.border },
  yesBtnText:   { color: C.white, fontSize: F.lg, fontWeight: '700' },
  noBtnText:    { color: C.text, fontSize: F.lg, fontWeight: '700' },
  sub:          { color: 'rgba(255,255,255,0.7)', fontSize: F.xs, marginTop: 2 },
});
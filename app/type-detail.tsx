// TypeDetail画面: タイプの詳細情報を表示する
import React from 'react';
import { ScrollView, View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { resultData } from '../src/data/resultData';
import { C, F, S, R } from '../src/utils/theme';

export default function TypeDetailScreen() {
  const router = useRouter();
  const { type } = useLocalSearchParams<{ type: string }>();
  const result = resultData[type ?? ''];
  if (!result) return null;

  return (
    <SafeAreaView style={s.safe}>
      <View style={s.hdr}>
        <TouchableOpacity onPress={() => router.back()} hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}>
          <Text style={s.back}>← 結果に戻る</Text>
        </TouchableOpacity>
        <Text style={s.hdrType}>{result.type}</Text>
        <Text style={s.hdrTitle}>{result.title}</Text>
      </View>
      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
        <View style={s.summaryCard}>
          <Text style={s.summaryText}>{result.summary}</Text>
        </View>
        <Section title="💪 強み">
          {result.strengths.map((t, i) => <NumBullet key={i} text={t} index={i + 1} />)}
        </Section>
        <Section title="🌱 成長ポイント">
          {result.weaknesses.map((t, i) => <NumBullet key={i} text={t} index={i + 1} warm />)}
        </Section>
        <Section title="💼 仕事スタイル">
          <Text style={s.body}>{result.workStyle}</Text>
        </Section>
        <Section title="❤️ 人間関係">
          <Text style={s.body}>{result.relationships}</Text>
        </Section>
      </ScrollView>
    </SafeAreaView>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={s.section}>
      <Text style={s.sectionTitle}>{title}</Text>
      <View style={s.sectionCard}>{children}</View>
    </View>
  );
}

function NumBullet({ text, index, warm }: { text: string; index: number; warm?: boolean }) {
  return (
    <View style={s.bulletRow}>
      <View style={[s.num, warm && s.numWarm]}>
        <Text style={[s.numText, warm && s.numTextWarm]}>{index}</Text>
      </View>
      <Text style={s.bulletText}>{text}</Text>
    </View>
  );
}

const s = StyleSheet.create({
  safe:         { flex: 1, backgroundColor: C.bg },
  hdr:          { backgroundColor: C.primary, paddingHorizontal: S.lg, paddingTop: S.md, paddingBottom: S.xl, gap: S.xs },
  back:         { color: 'rgba(255,255,255,0.8)', fontSize: F.md, fontWeight: '500', marginBottom: S.md },
  hdrType:      { fontSize: 44, fontWeight: '900', color: C.white, letterSpacing: 3 },
  hdrTitle:     { fontSize: F.lg, color: 'rgba(255,255,255,0.85)', fontWeight: '500' },
  scroll:       { paddingHorizontal: S.lg, paddingTop: S.lg, paddingBottom: S.xxl, gap: S.lg },
  summaryCard:  { backgroundColor: C.primaryBg, borderRadius: R.lg, padding: S.lg, borderLeftWidth: 3, borderLeftColor: C.primary },
  summaryText:  { fontSize: F.md, color: C.text, lineHeight: 26, fontWeight: '500' },
  section:      { gap: S.sm },
  sectionTitle: { fontSize: F.md, fontWeight: '700', color: C.text },
  sectionCard:  { backgroundColor: C.surface, borderRadius: R.lg, padding: S.lg, gap: S.md, borderWidth: 1, borderColor: C.border },
  bulletRow:    { flexDirection: 'row', gap: S.md, alignItems: 'flex-start' },
  num:          { width: 24, height: 24, borderRadius: R.full, backgroundColor: C.primaryBg, alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1 },
  numWarm:      { backgroundColor: C.warmBg },
  numText:      { color: C.primary, fontSize: F.xs, fontWeight: '700' },
  numTextWarm:  { color: '#BA7517' },
  bulletText:   { flex: 1, fontSize: F.md, color: C.textSub, lineHeight: 24 },
  body:         { fontSize: F.md, color: C.textSub, lineHeight: 26 },
});

// Home画面
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { C, F, S, R } from '../src/utils/theme';

export default function HomeScreen() {
  const router = useRouter();
  return (
    <SafeAreaView style={s.safe}>
      <View style={s.container}>
        <View style={s.header}>
          <View style={s.badge}><Text style={s.badgeText}>性格診断</Text></View>
          <Text style={s.title}>16タイプ診断</Text>
          <Text style={s.subtitle}>
            あなたの思考・行動パターンから{String.fromCharCode(10)}パーソナリティタイプを発見しよう
          </Text>
        </View>
        <View style={s.card}>
          {[
            { icon: '📝', label: '質問数',    value: '20問' },
            { icon: '⏱',  label: '所要時間',  value: '約3分' },
            { icon: '🎯', label: '判定タイプ', value: '16タイプ' },
          ].map((row, i, arr) => (
            <View key={row.label}>
              <View style={s.row}>
                <Text style={s.rowIcon}>{row.icon}</Text>
                <Text style={s.rowLabel}>{row.label}</Text>
                <Text style={s.rowValue}>{row.value}</Text>
              </View>
              {i < arr.length - 1 && <View style={s.divider} />}
            </View>
          ))}
        </View>
        <View style={s.actions}>
          <TouchableOpacity style={s.btn} onPress={() => router.push('/quiz')} activeOpacity={0.85}>
            <Text style={s.btnText}>診断を始める</Text>
          </TouchableOpacity>
          <Text style={s.note}>診断結果はデバイスに保存されません</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe:      { flex: 1, backgroundColor: C.bg },
  container: { flex: 1, paddingHorizontal: S.lg, justifyContent: 'center', gap: S.lg },
  header:    { alignItems: 'center', gap: S.md },
  badge:     { backgroundColor: C.primaryBg, paddingHorizontal: S.md, paddingVertical: S.xs, borderRadius: R.full },
  badgeText: { color: C.primary, fontSize: F.sm, fontWeight: '600', letterSpacing: 1 },
  title:     { fontSize: 36, fontWeight: '800', color: C.text, letterSpacing: -1 },
  subtitle:  { fontSize: F.md, color: C.textSub, textAlign: 'center', lineHeight: 24 },
  card:      { backgroundColor: C.surface, borderRadius: R.lg, paddingHorizontal: S.lg, paddingVertical: S.sm, borderWidth: 1, borderColor: C.border },
  row:       { flexDirection: 'row', alignItems: 'center', paddingVertical: S.sm + 2, gap: S.sm },
  rowIcon:   { fontSize: F.lg, width: 28, textAlign: 'center' },
  rowLabel:  { flex: 1, fontSize: F.md, color: C.textSub },
  rowValue:  { fontSize: F.md, fontWeight: '600', color: C.text },
  divider:   { height: 1, backgroundColor: C.border },
  actions:   { gap: S.md },
  btn:       { backgroundColor: C.primary, borderRadius: R.lg, paddingVertical: S.md + 4, alignItems: 'center', shadowColor: C.primary, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.28, shadowRadius: 8, elevation: 4 },
  btnText:   { color: C.white, fontSize: F.lg, fontWeight: '700' },
  note:      { textAlign: 'center', fontSize: F.xs, color: C.textMuted },
});

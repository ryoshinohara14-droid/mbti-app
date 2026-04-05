// Result画面: 診断結果を表示する
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { resultData } from '../src/data/resultData';
import { shareResult } from '../src/utils/share';
import { C, F, R, S } from '../src/utils/theme';

export default function ResultScreen() {
  const router = useRouter();
  const { type } = useLocalSearchParams<{ type: string }>();
  const result = resultData[type ?? ''];

  if (!result) {
    return (
      <SafeAreaView style={s.safe}>
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            gap: S.md,
          }}
        >
          <Text style={{ color: C.textSub }}>結果データが見つかりません</Text>
          <TouchableOpacity onPress={() => router.replace('/')}>
            <Text style={{ color: C.primary, fontSize: F.md }}>ホームへ戻る</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={s.safe}>
      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
        <View style={s.typeHeader}>
          <Text style={s.typeCode}>{result.type}</Text>
          <Text style={s.typeTitle}>{result.title}</Text>
          <Text style={s.typeSummary}>{result.summary}</Text>
        </View>

        <Card title="💪 強み" bg={C.primaryBg}>
          {result.strengths.map((t, i) => (
            <Bullet key={i} text={t} />
          ))}
        </Card>

        <Card title="🌱 成長ポイント" bg={C.warmBg}>
          {result.weaknesses.map((t, i) => (
            <Bullet key={i} text={t} />
          ))}
        </Card>

        <Card title="💼 仕事スタイル">
          <Text style={s.body}>{result.workStyle}</Text>
        </Card>

        <Card title="❤️ 人間関係">
          <Text style={s.body}>{result.relationships}</Text>
        </Card>

        <View style={s.actions}>
          <TouchableOpacity
            style={s.primaryBtn}
            activeOpacity={0.85}
            onPress={() =>
              router.push({
                pathname: '/type-detail',
                params: { type: result.type },
              })
            }
          >
            <Text style={s.primaryBtnText}>タイプ詳細を見る</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => shareResult(result.type, result.title)}
            style={s.shareButton}
            activeOpacity={0.85}
          >
            <Text style={s.shareText}>結果をシェアする</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={s.secondaryBtn}
            activeOpacity={0.85}
            onPress={() => router.replace('/quiz')}
          >
            <Text style={s.secondaryBtnText}>もう一度診断する</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function Card({
  title,
  bg = '#fff',
  children,
}: {
  title: string;
  bg?: string;
  children: React.ReactNode;
}) {
  return (
    <View style={[s.card, { backgroundColor: bg }]}>
      <Text style={s.cardTitle}>{title}</Text>
      {children}
    </View>
  );
}

function Bullet({ text }: { text: string }) {
  return (
    <View style={s.bulletRow}>
      <Text style={s.dot}>•</Text>
      <Text style={s.bulletText}>{text}</Text>
    </View>
  );
}

const s = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: C.bg,
  },
  scroll: {
    paddingHorizontal: S.lg,
    paddingTop: S.xl,
    paddingBottom: S.xxl,
    gap: S.md,
  },
  typeHeader: {
    alignItems: 'center',
    gap: S.sm,
    marginBottom: S.md,
  },
  typeCode: {
    fontSize: F.huge,
    fontWeight: '900',
    color: C.primary,
    letterSpacing: 4,
  },
  typeTitle: {
    fontSize: F.xl,
    fontWeight: '700',
    color: C.text,
  },
  typeSummary: {
    fontSize: F.md,
    color: C.textSub,
    textAlign: 'center',
    lineHeight: 24,
  },
  card: {
    borderRadius: R.lg,
    padding: S.lg,
    gap: S.sm,
    borderWidth: 1,
    borderColor: C.border,
  },
  cardTitle: {
    fontSize: F.md,
    fontWeight: '700',
    color: C.text,
    marginBottom: S.xs,
  },
  bulletRow: {
    flexDirection: 'row',
    gap: S.sm,
  },
  dot: {
    color: C.primary,
    fontSize: F.md,
    fontWeight: '700',
    lineHeight: 24,
  },
  bulletText: {
    flex: 1,
    fontSize: F.md,
    color: C.textSub,
    lineHeight: 24,
  },
  body: {
    fontSize: F.md,
    color: C.textSub,
    lineHeight: 24,
  },
  actions: {
    gap: S.md,
    marginTop: S.md,
  },
  primaryBtn: {
    backgroundColor: C.primary,
    borderRadius: R.lg,
    paddingVertical: S.md + 4,
    alignItems: 'center',
    shadowColor: C.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 3,
  },
  primaryBtnText: {
    color: C.white,
    fontSize: F.md,
    fontWeight: '700',
  },
  shareButton: {
    backgroundColor: C.surface,
    borderRadius: R.lg,
    paddingVertical: S.md + 4,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: C.primary,
  },
  shareText: {
    color: C.primary,
    fontSize: F.md,
    fontWeight: '700',
  },
  secondaryBtn: {
    backgroundColor: C.surface,
    borderRadius: R.lg,
    paddingVertical: S.md + 4,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: C.border,
  },
  secondaryBtnText: {
    color: C.text,
    fontSize: F.md,
    fontWeight: '600',
  },
});
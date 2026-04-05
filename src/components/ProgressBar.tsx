import React from 'react';
import { View, StyleSheet } from 'react-native';
import { C, R } from '../utils/theme';

interface Props { current: number; total: number; }

export function ProgressBar({ current, total }: Props) {
  const pct = Math.round((current / total) * 100) + '%';
  return (
    <View style={s.track}>
      <View style={[s.fill, { width: pct }]} />
    </View>
  );
}

const s = StyleSheet.create({
  track: { height: 6, backgroundColor: C.border, borderRadius: R.full, overflow: 'hidden' },
  fill:  { height: '100%', backgroundColor: C.primary, borderRadius: R.full },
});

import { useMemo, useState } from 'react';
import { View, Text, StyleSheet, Modal, Pressable, ScrollView } from 'react-native';
import PressableScale from './PressableScale';
import { ChevronDownIcon, CheckIcon } from './Icons';
import { useTheme } from '../contexts/ThemeContext';
import { spacing, typography, borderRadius, buildButtons, ThemeColors, layout } from '../utils/theme';
import { hapticSelect } from '../utils/feedback';
import { t } from '../utils/i18n';

export interface DropdownOption<K extends string> {
  key: K;
  label: string;
  /** Optional count or note on the right, e.g. "54 flags". */
  meta?: string;
  /** Options with a group start a new titled block (e.g. Regions, Themes). */
  group?: string;
}

interface Props<K extends string> {
  /** What the filter is, read out by screen readers and shown as the menu title. */
  label: string;
  value: K;
  options: DropdownOption<K>[];
  onChange: (key: K) => void;
  /** Small box for settings rows, sized like `compact` segments. */
  compact?: boolean;
}

/**
 * The one filter control: a box showing the current choice and a chevron.
 * Tapping opens a short list with a tick by the selected option.
 */
export default function Dropdown<K extends string>({ label, value, options, onChange, compact = false }: Props<K>) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const [open, setOpen] = useState(false);
  const current = options.find((o) => o.key === value) ?? options[0];

  const choose = (key: K) => {
    hapticSelect();
    setOpen(false);
    if (key !== value) onChange(key);
  };

  return (
    <>
      <PressableScale
        style={[styles.box, compact && styles.boxCompact]}
        onPress={() => setOpen(true)}
        hitSlop={compact ? { top: spacing.xs, bottom: spacing.xs } : undefined}
        accessibilityRole="button"
        accessibilityLabel={`${label}: ${current?.label ?? ''}`}
      >
        <Text style={[styles.boxText, compact && styles.boxTextCompact]} numberOfLines={1}>{current?.label}</Text>
        <ChevronDownIcon size={compact ? 14 : 16} color={colors.textSecondary} />
      </PressableScale>

      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <View style={styles.overlay}>
          {/* The close target sits behind the menu, not around it: on web a button can't hold the option buttons. */}
          <Pressable style={StyleSheet.absoluteFill} onPress={() => setOpen(false)} accessibilityRole="button" accessibilityLabel={t('common.closeDialog')} />
          <View style={styles.menu}>
            <Text style={styles.menuTitle}>{label}</Text>
            <ScrollView style={styles.list} bounces={false}>
              {options.map((o, i) => {
                const selected = o.key === value;
                const newGroup = o.group && o.group !== options[i - 1]?.group;
                return (
                  <View key={o.key}>
                    {newGroup ? <Text style={styles.group}>{o.group}</Text> : null}
                    <PressableScale
                      style={styles.item}
                      onPress={() => choose(o.key)}
                      accessibilityRole="button"
                      accessibilityLabel={o.meta ? `${o.label}, ${o.meta}` : o.label}
                      accessibilityState={{ selected }}
                    >
                      <Text style={[styles.itemText, selected && styles.itemTextOn]} numberOfLines={1}>{o.label}</Text>
                      {o.meta ? <Text style={styles.meta}>{o.meta}</Text> : null}
                      <View style={styles.tick}>{selected ? <CheckIcon size={16} color={colors.accentText} /> : null}</View>
                    </PressableScale>
                  </View>
                );
              })}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </>
  );
}

const createStyles = (colors: ThemeColors) => {
  const btn = buildButtons(colors);
  return StyleSheet.create({
    box: {
      ...btn.secondary,
      flexDirection: 'row',
      justifyContent: 'space-between',
      gap: spacing.sm,
      minHeight: 44,
      paddingVertical: spacing.sm,
      paddingHorizontal: spacing.md,
    },
    boxText: { ...btn.secondaryText, flexShrink: 1 },
    boxCompact: { minHeight: 32, paddingVertical: spacing.xxs, paddingHorizontal: spacing.sm, gap: spacing.xs, borderRadius: borderRadius.md },
    boxTextCompact: { ...typography.captionBold },
    overlay: {
      flex: 1,
      backgroundColor: colors.overlay,
      justifyContent: 'center',
      padding: spacing.lg,
    },
    menu: {
      alignSelf: 'center',
      width: '100%',
      maxWidth: 420,
      maxHeight: '80%',
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.line,
      borderRadius: borderRadius.lg,
      paddingVertical: spacing.sm,
    },
    menuTitle: { ...typography.bodyBold, color: colors.text, paddingHorizontal: spacing.md, paddingVertical: spacing.sm },
    list: { flexGrow: 0 },
    group: { ...typography.caption, color: colors.textTertiary, paddingHorizontal: spacing.md, paddingTop: spacing.md, paddingBottom: spacing.xs },
    item: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
      minHeight: layout.touchTarget,
      paddingHorizontal: spacing.md,
    },
    itemText: { ...typography.body, color: colors.text, flex: 1 },
    itemTextOn: { ...typography.bodyBold, color: colors.accentText },
    meta: { ...typography.caption, color: colors.textTertiary },
    tick: { width: spacing.md, alignItems: 'flex-end' },
  });
};

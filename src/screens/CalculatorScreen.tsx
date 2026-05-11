import { useEffect, useMemo, useState } from 'react';
import { LayoutAnimation, Platform, Pressable, StyleSheet, Text, TextInput, UIManager, View } from 'react-native';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}
import Ionicons from '@expo/vector-icons/Ionicons';
import {
  RouteProp,
  useNavigation,
  useRoute
} from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { EmptyState } from '../components/EmptyState';
import { ScreenContainer } from '../components/ScreenContainer';
import { getGrupoForCalculator } from '../data/calculadorasGrupos';
import { getCalculatorById } from '../calculators/registry';
import type {
  CalculatorInput,
  CalculatorResult,
  CalculatorResultTone,
  CalculatorValues
} from '../calculators/types';
import { colors, radius, spacing } from '../theme';
import { RootStackParamList } from '../navigation/types';

type CalculatorRoute = RouteProp<RootStackParamList, 'Calculator'>;
type CalculatorNavigation = NativeStackNavigationProp<RootStackParamList, 'Calculator'>;

export function CalculatorScreen() {
  const route = useRoute<CalculatorRoute>();
  const navigation = useNavigation<CalculatorNavigation>();
  const calculator = useMemo(
    () => getCalculatorById(route.params.calculatorId),
    [route.params.calculatorId]
  );
  const grupo = useMemo(
    () => (calculator ? getGrupoForCalculator(calculator.id) : undefined),
    [calculator]
  );

  const [rawValues, setRawValues] = useState<Record<string, string>>({});
  const [infoOpen, setInfoOpen] = useState(false);

  useEffect(() => {
    if (calculator) {
      navigation.setOptions({ title: calculator.title });
    }
  }, [calculator, navigation]);

  const result = useMemo<CalculatorResult | null>(() => {
    if (!calculator) return null;
    const values: CalculatorValues = {};
    let allFilled = true;
    for (const input of calculator.inputs) {
      const raw = rawValues[input.id];
      if (raw == null || raw === '') {
        allFilled = false;
        break;
      }
      if (input.type === 'date') {
        if (raw.length !== 10) {
          allFilled = false;
          break;
        }
        values[input.id] = raw;
      } else {
        const num = Number(raw.replace(',', '.'));
        if (Number.isNaN(num)) {
          allFilled = false;
          break;
        }
        values[input.id] = num;
      }
    }
    if (!allFilled) return null;
    return calculator.compute(values);
  }, [calculator, rawValues]);

  if (!calculator) {
    return (
      <ScreenContainer scroll>
        <EmptyState
          message="Calculadora não encontrada no app."
          title="Calculadora indisponível"
        />
      </ScreenContainer>
    );
  }

  const accent = grupo?.color ?? colors.primary;
  const hasInfo = Boolean(
    calculator.formula || calculator.howItWorks || calculator.whenToUse || calculator.notes
  );

  function updateValue(id: string, value: string) {
    setRawValues((prev) => ({ ...prev, [id]: value }));
  }

  function clearAll() {
    setRawValues({});
  }

  return (
    <ScreenContainer scroll>
      {/* ── Hero compacto ── */}
      <View style={[styles.hero, { backgroundColor: accent + '12', borderColor: accent + '55' }]}>
        <View style={styles.heroTop}>
          <View style={[styles.heroIcon, { backgroundColor: accent + '22', borderColor: accent + '88' }]}>
            <Ionicons color={accent} name={grupo?.icon ?? 'calculator-outline'} size={22} />
          </View>
          <View style={styles.heroCopy}>
            {grupo ? (
              <Text style={[styles.heroEyebrow, { color: accent }]}>
                {grupo.name.toUpperCase()}
              </Text>
            ) : null}
            <Text style={styles.heroTitle}>{calculator.title}</Text>
          </View>
        </View>
        <Text style={styles.heroSubtitle}>{calculator.subtitle}</Text>
      </View>

      {/* ── Inputs ── */}
      <View style={styles.inputsBlock}>
        {calculator.inputs.map((input) => (
          <InputField
            accent={accent}
            input={input}
            key={input.id}
            onChange={(value) => updateValue(input.id, value)}
            value={rawValues[input.id] ?? ''}
          />
        ))}
      </View>

      {/* ── Resultado ── */}
      <ResultCard accent={accent} result={result} />

      <View style={styles.actionsRow}>
        <Pressable onPress={clearAll} style={styles.clearButton}>
          <Ionicons color={colors.muted} name="refresh-outline" size={16} />
          <Text style={styles.clearText}>Limpar</Text>
        </Pressable>
      </View>

      {/* ── Info card oculto ── */}
      {hasInfo ? (
        <View style={styles.infoBlock}>
          <Pressable
            onPress={() => {
              LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
              setInfoOpen((prev) => !prev);
            }}
            style={({ pressed }) => [
              styles.infoToggle,
              pressed && styles.infoTogglePressed,
              infoOpen && { borderColor: accent + '55' }
            ]}
          >
            <Ionicons
              color={accent}
              name={infoOpen ? 'information-circle' : 'information-circle-outline'}
              size={18}
            />
            <Text style={styles.infoToggleText}>
              {infoOpen ? 'Ocultar informações técnicas' : 'Saiba mais sobre esta calculadora'}
            </Text>
            <Ionicons
              color={colors.muted}
              name={infoOpen ? 'chevron-up' : 'chevron-down'}
              size={16}
            />
          </Pressable>

          {infoOpen ? (
            <View style={[styles.infoCard, { borderColor: accent + '44' }]}>
              {calculator.whenToUse ? (
                <InfoRow accent={accent} icon="help-circle-outline" title="Quando usar">
                  {calculator.whenToUse}
                </InfoRow>
              ) : null}
              {calculator.formula ? (
                <InfoRow accent={accent} icon="calculator-outline" title="Fórmula">
                  {calculator.formula}
                </InfoRow>
              ) : null}
              {calculator.howItWorks ? (
                <InfoRow accent={accent} icon="cog-outline" title="Como funciona">
                  {calculator.howItWorks}
                </InfoRow>
              ) : null}
              {calculator.notes ? (
                <InfoRow accent={accent} icon="alert-circle-outline" title="Observações">
                  {calculator.notes}
                </InfoRow>
              ) : null}
            </View>
          ) : null}
        </View>
      ) : null}
    </ScreenContainer>
  );
}

// ─── Subcomponents ────────────────────────────────────────────

export function InputField({
  accent,
  input,
  onChange,
  value
}: {
  accent: string;
  input: CalculatorInput;
  onChange: (value: string) => void;
  value: string;
}) {
  let errorMsg = '';
  if (value && input.type === 'number') {
    const num = Number(value.replace(',', '.'));
    if (!Number.isNaN(num)) {
      if (input.min !== undefined && num < input.min) errorMsg = `Mínimo: ${input.min}`;
      else if (input.max !== undefined && num > input.max) errorMsg = `Máximo: ${input.max}`;
    }
  }

  function handleDateChange(text: string) {
    let clean = text.replace(/\D/g, '');
    if (clean.length > 8) clean = clean.slice(0, 8);
    let formatted = clean;
    if (clean.length > 2) {
      formatted = clean.slice(0, 2) + '/' + clean.slice(2);
    }
    if (clean.length > 4) {
      formatted = formatted.slice(0, 5) + '/' + clean.slice(4);
    }
    onChange(formatted);
  }

  if (input.type === 'select' && input.options) {
    return (
      <View style={styles.field}>
        <View style={styles.labelRow}>
          <Text style={styles.label}>{input.label}</Text>
        </View>
        <View style={styles.optionsRow}>
          {input.options.map((option) => {
            const active = value === String(option.value);
            return (
              <Pressable
                key={option.value}
                onPress={() => onChange(String(option.value))}
                style={[
                  styles.option,
                  active && { backgroundColor: accent + '22', borderColor: accent }
                ]}
              >
                <Text style={[styles.optionText, active && { color: accent }]}>
                  {option.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
        {input.hint ? <Text style={styles.hint}>{input.hint}</Text> : null}
      </View>
    );
  }

  return (
    <View style={styles.field}>
      <View style={styles.labelRow}>
        <Text style={styles.label}>{input.label}</Text>
        {input.unit ? <Text style={styles.labelUnit}>{input.unit}</Text> : null}
      </View>
      <TextInput
        keyboardType={input.type === 'date' ? 'number-pad' : 'decimal-pad'}
        maxLength={input.type === 'date' ? 10 : undefined}
        onChangeText={input.type === 'date' ? handleDateChange : onChange}
        placeholder={input.placeholder ?? '0'}
        placeholderTextColor={colors.mutedStrong}
        style={[
          styles.input,
          value ? { borderColor: accent + '88' } : null,
          errorMsg ? { borderColor: colors.danger, backgroundColor: colors.danger + '11' } : null
        ]}
        value={value}
      />
      {errorMsg ? <Text style={styles.errorText}>{errorMsg}</Text> : null}
      {input.hint && !errorMsg ? <Text style={styles.hint}>{input.hint}</Text> : null}
    </View>
  );
}

export function ResultCard({ accent, result }: { accent: string; result: CalculatorResult | null }) {
  if (!result) {
    return (
      <View style={[styles.resultEmpty, { borderColor: colors.border }]}>
        <Ionicons color={colors.mutedStrong} name="calculator-outline" size={22} />
        <Text style={styles.resultEmptyText}>Preencha os campos para calcular</Text>
      </View>
    );
  }

  const toneColor = getToneColor(result.tone);
  const cardColor = result.tone === 'default' || !result.tone ? accent : toneColor;

  return (
    <View style={[styles.resultCard, { backgroundColor: cardColor + '15', borderColor: cardColor + '44', shadowColor: cardColor, shadowOffset: {width: 0, height: 4}, shadowOpacity: 0.2, shadowRadius: 12, elevation: 4 }]}>
      <Text style={[styles.resultLabel, { color: cardColor }]}>RESULTADO</Text>
      <View style={styles.resultMainRow}>
        <Text style={styles.resultPrimary}>{result.primary}</Text>
        {result.unit ? <Text style={styles.resultUnit}>{result.unit}</Text> : null}
      </View>

      {result.interpretation ? (
        <Text style={styles.resultInterpretation}>{result.interpretation}</Text>
      ) : null}

      {result.details && result.details.length > 0 ? (
        <View style={styles.detailsBlock}>
          {result.details.map((detail) => (
            <View key={detail.label} style={styles.detailRow}>
              <Text style={styles.detailLabel}>{detail.label}</Text>
              <Text style={styles.detailValue}>{detail.value}</Text>
            </View>
          ))}
        </View>
      ) : null}
    </View>
  );
}

function InfoRow({
  accent,
  children,
  icon,
  title
}: {
  accent: string;
  children: string;
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
}) {
  return (
    <View style={styles.infoRow}>
      <View style={styles.infoRowHeader}>
        <Ionicons color={accent} name={icon} size={16} />
        <Text style={[styles.infoRowTitle, { color: accent }]}>{title}</Text>
      </View>
      <Text style={styles.infoRowBody}>{children}</Text>
    </View>
  );
}

export function getToneColor(tone: CalculatorResultTone | undefined): string {
  switch (tone) {
    case 'success':
      return colors.success;
    case 'warning':
      return colors.accent;
    case 'danger':
      return colors.danger;
    default:
      return colors.primary;
  }
}

const styles = StyleSheet.create({
  actionsRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: spacing.sm
  },
  clearButton: {
    alignItems: 'center',
    backgroundColor: 'transparent',
    flexDirection: 'row',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8
  },
  clearText: {
    color: colors.muted,
    fontSize: 13,
    fontWeight: '700'
  },
  detailLabel: {
    color: colors.muted,
    flex: 1,
    fontSize: 13
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 4
  },
  detailValue: {
    color: colors.text,
    fontSize: 13,
    fontWeight: '700'
  },
  detailsBlock: {
    borderColor: colors.border + '88',
    borderTopWidth: 1,
    marginTop: spacing.md,
    paddingTop: spacing.sm
  },
  errorText: {
    color: colors.danger,
    fontSize: 11,
    marginTop: 4,
    fontWeight: '600'
  },
  field: {
    marginBottom: spacing.md
  },
  hero: {
    borderRadius: 14,
    borderWidth: 1.5,
    marginTop: spacing.sm,
    padding: spacing.md
  },
  heroCopy: {
    flex: 1
  },
  heroEyebrow: {
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1,
    marginBottom: 2
  },
  heroIcon: {
    alignItems: 'center',
    borderRadius: 11,
    borderWidth: 1.5,
    height: 44,
    justifyContent: 'center',
    width: 44
  },
  heroSubtitle: {
    color: colors.textSoft,
    fontSize: 13,
    lineHeight: 19,
    marginTop: 10
  },
  heroTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '900'
  },
  heroTop: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.md
  },
  hint: {
    color: colors.muted,
    fontSize: 11,
    marginTop: 4
  },
  infoBlock: {
    marginTop: spacing.lg
  },
  infoCard: {
    backgroundColor: colors.elevated,
    borderRadius: 12,
    borderWidth: 1,
    gap: spacing.md,
    marginTop: spacing.sm,
    padding: spacing.md
  },
  infoRow: {
    gap: 6
  },
  infoRowBody: {
    color: colors.textSoft,
    fontSize: 13,
    lineHeight: 19
  },
  infoRowHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 6
  },
  infoRowTitle: {
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 0.5,
    textTransform: 'uppercase'
  },
  infoToggle: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: 12,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 10,
    paddingHorizontal: spacing.md,
    paddingVertical: 12
  },
  infoTogglePressed: {
    opacity: 0.8
  },
  infoToggleText: {
    color: colors.text,
    flex: 1,
    fontSize: 13,
    fontWeight: '700'
  },
  input: {
    backgroundColor: colors.elevated,
    borderColor: colors.border,
    borderRadius: 10,
    borderWidth: 1.5,
    color: colors.text,
    fontSize: 18,
    fontWeight: '700',
    paddingHorizontal: 14,
    paddingVertical: 12
  },
  inputsBlock: {
    marginTop: spacing.lg
  },
  label: {
    color: colors.text,
    flex: 1,
    fontSize: 13,
    fontWeight: '700'
  },
  labelRow: {
    alignItems: 'baseline',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6
  },
  labelUnit: {
    color: colors.muted,
    fontSize: 11,
    fontWeight: '700'
  },
  option: {
    backgroundColor: colors.elevated,
    borderColor: colors.border,
    borderRadius: 10,
    borderWidth: 1.5,
    flexGrow: 1,
    minWidth: '47%',
    paddingHorizontal: 12,
    paddingVertical: 12
  },
  optionText: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center'
  },
  optionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8
  },
  resultCard: {
    borderRadius: 14,
    borderWidth: 1.5,
    marginTop: spacing.md,
    padding: spacing.md
  },
  resultEmpty: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 12,
    borderStyle: 'dashed',
    borderWidth: 1.5,
    flexDirection: 'row',
    gap: 10,
    marginTop: spacing.md,
    paddingHorizontal: spacing.md,
    paddingVertical: 20
  },
  resultEmptyText: {
    color: colors.muted,
    flex: 1,
    fontSize: 13
  },
  resultInterpretation: {
    color: colors.textSoft,
    fontSize: 13,
    lineHeight: 19,
    marginTop: spacing.sm
  },
  resultLabel: {
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1
  },
  resultMainRow: {
    alignItems: 'baseline',
    flexDirection: 'row',
    gap: 6,
    marginTop: 4
  },
  resultPrimary: {
    color: colors.text,
    fontSize: 38,
    fontWeight: '900',
    lineHeight: 42
  },
  resultUnit: {
    color: colors.muted,
    fontSize: 14,
    fontWeight: '700'
  }
});

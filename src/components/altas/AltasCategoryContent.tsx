import { useMemo, useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  Image
} from 'react-native';
import { getPatientProfileImageIcon } from '../../services/iconService';
import * as Clipboard from 'expo-clipboard';
import Ionicons from '@expo/vector-icons/Ionicons';

import { EmptyState } from '../EmptyState';
import { IconThumbnail } from '../IconThumbnail';
import { ItemCard } from '../ItemCard';
import { areaIcons } from '../../assets/icons/areas/areaIcons';
import { ScreenContainer } from '../ScreenContainer';
import { SearchBar } from '../SearchBar';
import { Category, ClinicalItem } from '../../types/content';
import {
  lightShadow,
  darkShadow,
  type IoniconName
} from '../../theme/lightTheme';
import {
  sharedStyles,
  spacing,
  typography,
  useAppTheme,
  type AppThemeColors
} from '../../theme';

type AltasCategoryContentProps = {
  allItems: ClinicalItem[];
  category: Category;
  favoriteIds: string[];
  items: ClinicalItem[];
  loading: boolean;
  onOpenItem: (itemId: string) => void;
  onQueryChange: (query: string) => void;
  onToggleFavorite: (itemId: string) => void;
  query: string;
};

type AltaCardMeta = {
  itemId: string;
  title: string;
  subtitle: string;
  icon: IoniconName;
  iconBg: string;
  iconColor: string;
};

const accent = '#D97706';
const accentSoft = '#FFF1D6';

const getAccentColors = (isDark: boolean) => {
  if (isDark) {
    return {
      accent: '#F59E0B', // Amber 500
      accentStrong: '#FBBF24', // Amber 400
      accentSoft: 'rgba(245, 158, 11, 0.16)',
      accentSofter: 'rgba(245, 158, 11, 0.08)',
      accentBorder: 'rgba(245, 158, 11, 0.3)',
    };
  }
  return {
    accent: '#D97706', // Amber 600
    accentStrong: '#B45309', // Amber 700
    accentSoft: '#FFF1D6',
    accentSofter: '#FFFBEB',
    accentBorder: '#FDE68A',
  };
};

const primaryCards: AltaCardMeta[] = [
  {
    icon: 'checkmark-done-outline',
    iconBg: accentSoft,
    iconColor: accent,
    itemId: 'alta-checklist-segura',
    subtitle: 'Conferência antes da saída do paciente.',
    title: 'Checklist de alta segura'
  },
  {
    icon: 'people-outline',
    iconBg: '#DDF8EF',
    iconColor: '#14B8A6',
    itemId: 'alta-orientacoes-paciente-cuidador',
    subtitle: 'Cuidados, sinais de alerta e rotina em casa.',
    title: 'Orientações ao paciente'
  },
  {
    icon: 'medkit-outline',
    iconBg: '#E3F2FF',
    iconColor: '#2563EB',
    itemId: 'alta-revisao-medicamentosa',
    subtitle: 'Medicamentos, horários, alterações e riscos.',
    title: 'Revisão medicamentosa'
  },
  {
    icon: 'calendar-outline',
    iconBg: '#EFE4FF',
    iconColor: '#8B5CF6',
    itemId: 'alta-retornos-encaminhamentos',
    subtitle: 'Consultas, UBS, ambulatório e exames.',
    title: 'Retornos e encaminhamentos'
  },
  {
    icon: 'bandage-outline',
    iconBg: '#FFEDD5',
    iconColor: '#F97316',
    itemId: 'alta-feridas-dispositivos',
    subtitle: 'Curativos, sondas, drenos e cateteres.',
    title: 'Feridas e dispositivos'
  },
  {
    icon: 'warning-outline',
    iconBg: '#FFE2E2',
    iconColor: '#DC2626',
    itemId: 'alta-sinais-alerta-pos-alta',
    subtitle: 'Quando orientar retorno imediato.',
    title: 'Sinais de alerta pós-alta'
  },
  {
    icon: 'document-text-outline',
    iconBg: accentSoft,
    iconColor: accent,
    itemId: 'alta-modelo-registro',
    subtitle: 'Registro técnico em enfermagem.',
    title: 'Modelo de evolução de alta'
  },
  {
    icon: 'git-network-outline',
    iconBg: '#DDF8EF',
    iconColor: '#14B8A6',
    itemId: 'alta-responsavel',
    subtitle: 'Continuidade do cuidado e rede de atenção.',
    title: 'Alta responsável'
  }
];

const profileCards: AltaCardMeta[] = [
  {
    icon: 'person-outline',
    iconBg: '#E3F2FF',
    iconColor: '#2563EB',
    itemId: 'alta-adulto',
    subtitle: 'Orientações gerais e registro.',
    title: 'Alta do adulto'
  },
  {
    icon: 'walk-outline',
    iconBg: '#DDF8EF',
    iconColor: '#14B8A6',
    itemId: 'alta-idoso',
    subtitle: 'Quedas, polifarmácia e suporte.',
    title: 'Alta do idoso'
  },
  {
    icon: 'happy-outline',
    iconBg: '#F0E5FF',
    iconColor: '#7C3AED',
    itemId: 'alta-crianca',
    subtitle: 'Responsável, hidratação e alerta.',
    title: 'Alta pediátrica'
  },
  {
    icon: 'female-outline',
    iconBg: '#FFF1D6',
    iconColor: '#D97706',
    itemId: 'alta-gestante',
    subtitle: 'Sinais obstétricos e seguimento.',
    title: 'Alta da gestante'
  },
  {
    icon: 'heart-outline',
    iconBg: '#FFE2E2',
    iconColor: '#E11D48',
    itemId: 'alta-puerpera',
    subtitle: 'Puerpério, amamentação e retorno.',
    title: 'Alta da puérpera'
  },
  {
    icon: 'medical-outline',
    iconBg: '#DDF8EF',
    iconColor: '#14B8A6',
    itemId: 'alta-rn',
    subtitle: 'Amamentação, icterícia e coto.',
    title: 'Alta do RN'
  }
];

const checklistItems = [
  'Identificação do paciente conferida',
  'Condição clínica no momento da alta descrita',
  'Sinais vitais recentes conferidos quando aplicável',
  'Dor e controle álgico avaliados',
  'Alimentação/dieta orientada conforme prescrição',
  'Eliminações verificadas',
  'Mobilidade e risco de queda avaliados',
  'Feridas, curativos e dispositivos conferidos',
  'Medicamentos prescritos e mudanças revisadas',
  'Alergias e reações adversas conferidas',
  'Exames pendentes e resultados relevantes orientados',
  'Retorno, UBS, ambulatório ou encaminhamento confirmado',
  'Cuidador/familiar orientado quando necessário',
  'Compreensão validada por teach-back',
  'Dúvidas sanadas e orientações registradas'
];

const generatorFields = [
  { key: 'generalState', label: 'Estado geral', placeholder: 'Ex.: consciente, orientado, estável' },
  { key: 'vitals', label: 'Sinais vitais', placeholder: 'Ex.: afebril, PA/FC/SpO2 se disponíveis' },
  { key: 'diet', label: 'Alimentação', placeholder: 'Ex.: aceitando dieta VO conforme prescrição' },
  { key: 'elimination', label: 'Eliminações', placeholder: 'Ex.: diurese presente, evacuação referida' },
  { key: 'mobility', label: 'Mobilidade', placeholder: 'Ex.: deambula sem auxílio / com auxílio' },
  { key: 'devices', label: 'Feridas, curativos ou dispositivos', placeholder: 'Ex.: curativo limpo e seco / sem dispositivos' },
  { key: 'medications', label: 'Medicamentos orientados', placeholder: 'Ex.: medicações prescritas e horários orientados' },
  { key: 'followUp', label: 'Retorno/encaminhamento', placeholder: 'Ex.: retorno ambulatorial agendado / UBS' },
  { key: 'caregiver', label: 'Acompanhante/cuidador', placeholder: 'Ex.: acompanhado por familiar/cuidador' },
  { key: 'notes', label: 'Observações', placeholder: 'Ex.: dúvidas esclarecidas, teach-back realizado' }
];

const profileOptions = ['Adulto', 'Idoso', 'Criança', 'Gestante', 'Puérpera', 'RN'];

export function AltasCategoryContent({
  allItems,
  category,
  favoriteIds,
  items,
  loading,
  onOpenItem,
  onQueryChange,
  onToggleFavorite,
  query
}: AltasCategoryContentProps) {
  const { colors, isDark } = useAppTheme();
  const accentColors = useMemo(() => getAccentColors(isDark), [isDark]);
  const styles = useMemo(() => getStyles(colors, isDark, accentColors), [colors, isDark, accentColors]);

  const [checkedItems, setCheckedItems] = useState<string[]>([]);
  const [profile, setProfile] = useState('Adulto');
  const [form, setForm] = useState<Record<string, string>>({});
  const [generatedRecord, setGeneratedRecord] = useState('');

  const resolvedPrimaryCards = useMemo(() => {
    const themeMap = {
      rose: { bg: isDark ? 'rgba(244, 63, 94, 0.16)' : '#FFE2E2', fg: isDark ? '#FB7185' : '#E11D48' },
      red: { bg: isDark ? 'rgba(239, 68, 68, 0.16)' : '#FFE2E2', fg: isDark ? '#FCA5A5' : '#DC2626' },
      blue: { bg: isDark ? 'rgba(59, 130, 246, 0.16)' : '#E3F2FF', fg: isDark ? '#60A5FA' : '#2563EB' },
      teal: { bg: isDark ? 'rgba(20, 184, 166, 0.16)' : '#DDF8EF', fg: isDark ? '#5EEAD4' : '#14B8A6' },
      amber: { bg: isDark ? 'rgba(245, 158, 11, 0.16)' : '#FFF1D6', fg: isDark ? '#FBBF24' : '#D97706' },
      orange: { bg: isDark ? 'rgba(249, 115, 22, 0.16)' : '#FFEDD5', fg: isDark ? '#FDBA74' : '#F97316' },
      purple: { bg: isDark ? 'rgba(139, 92, 246, 0.16)' : '#F0E5FF', fg: isDark ? '#A78BFA' : '#7C3AED' }
    };
    
    return primaryCards.map(card => {
      let key: keyof typeof themeMap = 'blue';
      if (card.iconBg === accentSoft) key = 'amber';
      else if (card.iconBg === '#E3F2FF') key = 'blue';
      else if (card.iconBg === '#DDF8EF') key = 'teal';
      else if (card.iconBg === '#FFE2E2' && card.iconColor === '#DC2626') key = 'red';
      else if (card.iconBg === '#FFE2E2') key = 'rose';
      else if (card.iconBg === '#EFE4FF' || card.iconBg === '#F0E5FF') key = 'purple';
      else if (card.iconBg === '#FFEDD5') key = 'orange';
      else if (card.iconBg === '#FFF1D6') key = 'amber';
      
      return {
        ...card,
        iconBg: themeMap[key].bg,
        iconColor: themeMap[key].fg
      };
    });
  }, [isDark]);

  const resolvedProfileCards = useMemo(() => {
    const themeMap = {
      rose: { bg: isDark ? 'rgba(244, 63, 94, 0.16)' : '#FFE2E2', fg: isDark ? '#FB7185' : '#E11D48' },
      red: { bg: isDark ? 'rgba(239, 68, 68, 0.16)' : '#FFE2E2', fg: isDark ? '#FCA5A5' : '#DC2626' },
      blue: { bg: isDark ? 'rgba(59, 130, 246, 0.16)' : '#E3F2FF', fg: isDark ? '#60A5FA' : '#2563EB' },
      teal: { bg: isDark ? 'rgba(20, 184, 166, 0.16)' : '#DDF8EF', fg: isDark ? '#5EEAD4' : '#14B8A6' },
      amber: { bg: isDark ? 'rgba(245, 158, 11, 0.16)' : '#FFF1D6', fg: isDark ? '#FBBF24' : '#D97706' },
      orange: { bg: isDark ? 'rgba(249, 115, 22, 0.16)' : '#FFEDD5', fg: isDark ? '#FDBA74' : '#F97316' },
      purple: { bg: isDark ? 'rgba(139, 92, 246, 0.16)' : '#F0E5FF', fg: isDark ? '#A78BFA' : '#7C3AED' }
    };
    
    return profileCards.map(card => {
      let key: keyof typeof themeMap = 'blue';
      if (card.iconBg === accentSoft) key = 'amber';
      else if (card.iconBg === '#E3F2FF') key = 'blue';
      else if (card.iconBg === '#DDF8EF') key = 'teal';
      else if (card.iconBg === '#FFE2E2' && card.iconColor === '#DC2626') key = 'red';
      else if (card.iconBg === '#FFE2E2') key = 'rose';
      else if (card.iconBg === '#EFE4FF' || card.iconBg === '#F0E5FF') key = 'purple';
      else if (card.iconBg === '#FFEDD5') key = 'orange';
      else if (card.iconBg === '#FFF1D6') key = 'amber';
      
      return {
        ...card,
        iconBg: themeMap[key].bg,
        iconColor: themeMap[key].fg
      };
    });
  }, [isDark]);

  const contentById = useMemo(
    () => new Map(allItems.map((item) => [item.id, item])),
    [allItems]
  );

  const hasSearch = query.trim().length > 0;
  const checklistCount = checkedItems.length;

  function toggleChecklistItem(item: string) {
    setCheckedItems((current) =>
      current.includes(item)
        ? current.filter((currentItem) => currentItem !== item)
        : [...current, item]
    );
  }

  async function copyChecklist() {
    const text = checklistItems
      .map((item) => `${checkedItems.includes(item) ? '[x]' : '[ ]'} ${item}`)
      .join('\n');

    await Clipboard.setStringAsync(`Checklist de alta segura\n\n${text}`);
    alert('Checklist copiado.');
  }

  function updateFormField(key: string, value: string) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function buildRecord() {
    const value = (key: string, fallback: string) => form[key]?.trim() || fallback;
    const record = [
      `Paciente perfil ${profile.toLowerCase()} em alta hospitalar conforme avaliação/prescrição da equipe responsável.`,
      `Encontra-se ${value('generalState', '[estado geral não informado]')}.`,
      `Sinais vitais: ${value('vitals', '[não informado]')}.`,
      `Alimentação: ${value('diet', '[não informado]')}.`,
      `Eliminações: ${value('elimination', '[não informado]')}.`,
      `Mobilidade: ${value('mobility', '[não informado]')}.`,
      `Feridas/curativos/dispositivos: ${value('devices', '[não informado]')}.`,
      `Orientado(a) quanto a medicamentos: ${value('medications', '[não informado]')}.`,
      `Retorno/encaminhamento: ${value('followUp', '[não informado]')}.`,
      `Alta ${value('caregiver', 'com acompanhante/cuidador conforme rotina')}.`,
      `Observações: ${value('notes', 'dúvidas esclarecidas e compreensão avaliada')}.`,
      'Conteúdo educacional. Revisar e adaptar antes de registrar conforme protocolo institucional.'
    ].join(' ');

    setGeneratedRecord(record);
  }

  async function copyGeneratedRecord() {
    if (!generatedRecord) {
      return;
    }

    await Clipboard.setStringAsync(generatedRecord);
    alert('Registro de alta copiado.');
  }

  function resetGenerator() {
    setForm({});
    setGeneratedRecord('');
    setProfile('Adulto');
  }

  return (
    <ScreenContainer scroll>
      <View style={[sharedStyles.cardElevated, styles.hero]}>
        <View style={styles.heroTop}>
          <IconThumbnail
            accentColor={accentColors.accent}
            iconName={!areaIcons[category.id] ? 'bed-outline' : undefined}
            iconSource={areaIcons[category.id] || areaIcons.altas}
            applyTintColor={false}
            label={category.icon}
            size="lg"
          />
          <View style={styles.heroCopy}>
            <Text style={styles.eyebrow}>Área</Text>
            <Text style={styles.heroTitle}>{category.name}</Text>
            <Text style={styles.heroSubtitle}>
              Planejamento, orientação e registro de alta de enfermagem.
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.notice}>
        <Ionicons color="#92400E" name="information-circle-outline" size={20} />
        <Text style={styles.noticeText}>
          Conteúdo educacional. A alta deve seguir prescrição, avaliação multiprofissional e protocolo institucional.
        </Text>
      </View>

      <SearchBar
        compact
        onChangeText={onQueryChange}
        placeholder="Buscar alta, orientação, checklist ou modelo..."
        value={query}
      />

      {hasSearch ? (
        <View style={styles.searchResults}>
          <SectionHeader
            subtitle="Resultados filtrados dentro da área Altas."
            title={loading ? 'Buscando...' : `${items.length} resultado${items.length === 1 ? '' : 's'}`}
          />
          {items.length > 0 ? (
            items.map((item) => (
              <ItemCard
                favorite={favoriteIds.includes(item.id)}
                item={item}
                key={item.id}
                onPress={onOpenItem}
                onToggleFavorite={onToggleFavorite}
              />
            ))
          ) : (
            <EmptyState
              message="Tente buscar por checklist, medicamentos, RN, idoso, puérpera ou sinais de alerta."
              title="Nada encontrado em Altas"
            />
          )}
        </View>
      ) : (
        <>
          <SectionHeader
            subtitle="Baseado em transição segura, continuidade do cuidado e segurança medicamentosa."
            title="Temas principais"
          />
          <View style={styles.cardList}>
            {resolvedPrimaryCards.map((card) => (
              <AltaActionCard
                key={card.itemId}
                meta={card}
                onPress={() => onOpenItem(card.itemId)}
                available={contentById.has(card.itemId)}
              />
            ))}
          </View>

          <View style={styles.checklistCard}>
            <View style={styles.inlineHeader}>
              <View>
                <Text style={styles.sectionEyebrow}>Checklist interativo</Text>
                <Text style={styles.sectionTitle}>Alta segura</Text>
              </View>
              <View style={styles.countPill}>
                <Text style={styles.countPillText}>{checklistCount}/{checklistItems.length}</Text>
              </View>
            </View>

            <Text style={styles.sectionSubtitle}>
              Use antes da saída para conferir orientações, pendências e continuidade do cuidado.
            </Text>

            <View style={styles.checklistItems}>
              {checklistItems.map((item) => {
                const checked = checkedItems.includes(item);

                return (
                  <Pressable
                    key={item}
                    onPress={() => toggleChecklistItem(item)}
                    style={styles.checkRow}
                  >
                    <View style={[styles.checkbox, checked && styles.checkboxChecked]}>
                      {checked ? <Ionicons color="#FFFFFF" name="checkmark" size={16} /> : null}
                    </View>
                    <Text style={styles.checkText}>{item}</Text>
                  </Pressable>
                );
              })}
            </View>

            <Pressable onPress={copyChecklist} style={styles.secondaryButton}>
              <Ionicons color={accent} name="copy-outline" size={18} />
              <Text style={styles.secondaryButtonText}>Copiar checklist</Text>
            </Pressable>
          </View>

          <SectionHeader
            subtitle="Monte um texto técnico inicial e revise antes de registrar."
            title="Gerador de alta de enfermagem"
          />
          <View style={styles.generatorCard}>
            <Text style={styles.inputLabel}>Perfil do paciente</Text>
            <View style={styles.profileRow}>
              {profileOptions.map((option) => {
                const selected = option === profile;

                return (
                  <Pressable
                    key={option}
                    onPress={() => setProfile(option)}
                    style={[styles.profileChip, selected && styles.profileChipActive]}
                  >
                    <Text style={[styles.profileChipText, selected && styles.profileChipTextActive]}>
                      {option}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            {generatorFields.map((field) => (
              <View key={field.key} style={styles.inputBlock}>
                <Text style={styles.inputLabel}>{field.label}</Text>
                <TextInput
                  multiline
                  onChangeText={(value) => updateFormField(field.key, value)}
                  placeholder={field.placeholder}
                  placeholderTextColor={colors.muted}
                  style={styles.textInput}
                  value={form[field.key] ?? ''}
                />
              </View>
            ))}

            <View style={styles.generatorActions}>
              <Pressable onPress={buildRecord} style={styles.primaryButton}>
                <Ionicons color="#FFFFFF" name="document-text-outline" size={18} />
                <Text style={styles.primaryButtonText}>Gerar registro de alta</Text>
              </Pressable>
              <Pressable onPress={resetGenerator} style={styles.clearButton}>
                <Text style={styles.clearButtonText}>Limpar</Text>
              </Pressable>
            </View>

            {generatedRecord ? (
              <View style={styles.generatedBox}>
                <Text style={styles.generatedTitle}>Texto gerado</Text>
                <Text style={styles.generatedText}>{generatedRecord}</Text>
                <Text style={styles.reviewNotice}>
                  Revise antes de registrar e ajuste conforme avaliação profissional.
                </Text>
                <Pressable onPress={copyGeneratedRecord} style={styles.secondaryButton}>
                  <Ionicons color={accent} name="copy-outline" size={18} />
                  <Text style={styles.secondaryButtonText}>Copiar modelo</Text>
                </Pressable>
              </View>
            ) : null}
          </View>

          <SectionHeader
            subtitle="Orientações específicas para contextos frequentes de alta."
            title="Altas por perfil"
          />
          <View style={styles.cardList}>
            {resolvedProfileCards.map((card) => (
              <AltaActionCard
                key={card.itemId}
                meta={card}
                onPress={() => onOpenItem(card.itemId)}
                available={contentById.has(card.itemId)}
              />
            ))}
          </View>

          <View style={styles.referencesCard}>
            <Text style={styles.sectionEyebrow}>Baseado em referências</Text>
            <Text style={styles.referenceText}>OMS/WHO - Medication safety in transitions of care, 2019.</Text>
            <Text style={styles.referenceText}>AHRQ - IDEAL Discharge Planning / Care Transitions From Hospital to Home.</Text>
            <Text style={styles.referenceText}>NICE NG27 - Transition between inpatient hospital settings and community/care home settings.</Text>
            <Text style={styles.referenceText}>Literatura sobre alta responsável, transição e continuidade do cuidado.</Text>
          </View>
        </>
      )}
    </ScreenContainer>
  );
}

function SectionHeader({ title, subtitle }: { title: string; subtitle: string }) {
  const { colors, isDark } = useAppTheme();
  const accentColors = useMemo(() => getAccentColors(isDark), [isDark]);
  const styles = useMemo(() => getStyles(colors, isDark, accentColors), [colors, isDark, accentColors]);

  return (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <Text style={styles.sectionSubtitle}>{subtitle}</Text>
    </View>
  );
}

function AltaActionCard({
  available,
  meta,
  onPress
}: {
  available: boolean;
  meta: AltaCardMeta;
  onPress: () => void;
}) {
  const { colors, isDark } = useAppTheme();
  const accentColors = useMemo(() => getAccentColors(isDark), [isDark]);
  const styles = useMemo(() => getStyles(colors, isDark, accentColors), [colors, isDark, accentColors]);

  return (
    <Pressable
      disabled={!available}
      onPress={onPress}
      style={({ pressed }) => [
        styles.actionCard,
        pressed && styles.actionCardPressed,
        !available && styles.actionCardDisabled
      ]}
    >
      <View style={[styles.actionIcon, { backgroundColor: meta.iconBg }]}>
        {getPatientProfileImageIcon(meta.itemId.replace('alta-', '')) ? (
          <Image
            source={getPatientProfileImageIcon(meta.itemId.replace('alta-', ''))}
            style={{ width: 28, height: 28 }}
            resizeMode="contain"
          />
        ) : (
          <Ionicons color={meta.iconColor} name={meta.icon} size={23} />
        )}
      </View>
      <View style={styles.actionTextBlock}>
        <Text style={styles.actionTitle}>{meta.title}</Text>
        <Text style={styles.actionSubtitle}>{meta.subtitle}</Text>
      </View>
      <Ionicons color={colors.muted} name="chevron-forward" size={18} />
    </Pressable>
  );
}

const getStyles = (colors: AppThemeColors, isDark: boolean, accentColors: ReturnType<typeof getAccentColors>) => {
  const shadow = isDark ? darkShadow : lightShadow;
  return StyleSheet.create({
    actionCard: {
      ...shadow,
      alignItems: 'center',
      backgroundColor: colors.card,
      borderColor: colors.border,
      borderRadius: 18,
      borderWidth: 1,
      flexDirection: 'row',
      gap: 12,
      padding: 14
    },
    actionCardDisabled: {
      opacity: 0.48
    },
    actionCardPressed: {
      opacity: 0.82,
      transform: [{ scale: 0.99 }]
    },
    actionIcon: {
      alignItems: 'center',
      borderRadius: 14,
      height: 46,
      justifyContent: 'center',
      width: 46
    },
    actionSubtitle: {
      color: colors.textSoft,
      fontSize: 13,
      fontWeight: '500',
      lineHeight: 18,
      marginTop: 3
    },
    actionTextBlock: {
      flex: 1
    },
    actionTitle: {
      color: colors.text,
      fontSize: 15,
      fontWeight: '900',
      lineHeight: 20
    },
    cardList: {
      gap: 10,
      marginBottom: 8
    },
    checkRow: {
      alignItems: 'flex-start',
      flexDirection: 'row',
      gap: 10,
      paddingVertical: 7
    },
    checkText: {
      color: colors.text,
      flex: 1,
      fontSize: 14,
      fontWeight: '600',
      lineHeight: 20
    },
    checkbox: {
      alignItems: 'center',
      backgroundColor: isDark ? colors.background : '#F8FAFC',
      borderColor: colors.border,
      borderRadius: 8,
      borderWidth: 1,
      height: 24,
      justifyContent: 'center',
      marginTop: 1,
      width: 24
    },
    checkboxChecked: {
      backgroundColor: accentColors.accent,
      borderColor: accentColors.accent
    },
    checklistCard: {
      ...shadow,
      backgroundColor: colors.card,
      borderColor: colors.border,
      borderRadius: 22,
      borderWidth: 1,
      marginTop: 20,
      padding: 16
    },
    checklistItems: {
      marginTop: 10
    },
    clearButton: {
      alignItems: 'center',
      backgroundColor: isDark ? 'rgba(249, 115, 22, 0.16)' : '#FFF7ED',
      borderColor: isDark ? 'rgba(249, 115, 22, 0.3)' : '#FED7AA',
      borderRadius: 18,
      borderWidth: 1,
      justifyContent: 'center',
      paddingHorizontal: 16,
      paddingVertical: 12
    },
    clearButtonText: {
      color: isDark ? '#F97316' : '#C2410C',
      fontSize: 14,
      fontWeight: '900'
    },
    countPill: {
      backgroundColor: isDark ? 'rgba(245, 158, 11, 0.16)' : '#FFF7ED',
      borderColor: isDark ? 'rgba(245, 158, 11, 0.3)' : '#FED7AA',
      borderRadius: 999,
      borderWidth: 1,
      paddingHorizontal: 10,
      paddingVertical: 6
    },
    countPillText: {
      color: accentColors.accent,
      fontSize: 13,
      fontWeight: '900'
    },
    eyebrow: {
      ...sharedStyles.eyebrow,
      color: accentColors.accent
    },
    generatedBox: {
      backgroundColor: isDark ? colors.background : '#F8FAFC',
      borderColor: colors.border,
      borderRadius: 18,
      borderWidth: 1,
      marginTop: 14,
      padding: 14
    },
    generatedText: {
      color: colors.text,
      fontSize: 14,
      fontWeight: '500',
      lineHeight: 22,
      marginTop: 8
    },
    generatedTitle: {
      color: colors.text,
      fontSize: 16,
      fontWeight: '900'
    },
    generatorActions: {
      flexDirection: 'row',
      gap: 10,
      marginTop: 14
    },
    generatorCard: {
      ...shadow,
      backgroundColor: colors.card,
      borderColor: colors.border,
      borderRadius: 22,
      borderWidth: 1,
      padding: 16
    },
    hero: {
      backgroundColor: colors.card,
      borderColor: colors.border,
      borderRadius: 22,
      borderWidth: 1,
      marginBottom: spacing.md,
      padding: 16
    },
    heroCopy: {
      flex: 1
    },
    heroSubtitle: {
      color: colors.textSoft,
      fontSize: 14,
      fontWeight: '600',
      lineHeight: 20,
      marginTop: 4
    },
    heroTitle: {
      ...typography.screenTitle,
      color: colors.text,
      fontSize: 28
    },
    heroTop: {
      alignItems: 'center',
      flexDirection: 'row',
      gap: 14
    },
    inlineHeader: {
      alignItems: 'flex-start',
      flexDirection: 'row',
      justifyContent: 'space-between',
      gap: 12
    },
    inputBlock: {
      marginTop: 12
    },
    inputLabel: {
      color: colors.text,
      fontSize: 13,
      fontWeight: '800',
      marginBottom: 7
    },
    notice: {
      alignItems: 'flex-start',
      backgroundColor: isDark ? 'rgba(245, 158, 11, 0.16)' : '#FFF7ED',
      borderColor: isDark ? 'rgba(245, 158, 11, 0.3)' : '#FED7AA',
      borderRadius: 16,
      borderWidth: 1,
      flexDirection: 'row',
      gap: 10,
      marginBottom: spacing.md,
      padding: 14
    },
    noticeText: {
      color: isDark ? '#FBBF24' : '#92400E',
      flex: 1,
      fontSize: 13,
      fontWeight: '700',
      lineHeight: 19
    },
    primaryButton: {
      alignItems: 'center',
      backgroundColor: accentColors.accent,
      borderRadius: 18,
      flex: 1,
      flexDirection: 'row',
      gap: 8,
      justifyContent: 'center',
      paddingHorizontal: 14,
      paddingVertical: 13
    },
    primaryButtonText: {
      color: '#FFFFFF',
      fontSize: 14,
      fontWeight: '900'
    },
    profileChip: {
      backgroundColor: isDark ? colors.background : '#F8FAFC',
      borderColor: colors.border,
      borderRadius: 999,
      borderWidth: 1,
      paddingHorizontal: 12,
      paddingVertical: 8
    },
    profileChipActive: {
      backgroundColor: isDark ? 'rgba(245, 158, 11, 0.16)' : '#FFF7ED',
      borderColor: accentColors.accent
    },
    profileChipText: {
      color: colors.textSoft,
      fontSize: 13,
      fontWeight: '800'
    },
    profileChipTextActive: {
      color: accentColors.accent
    },
    profileRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 8,
      marginBottom: 4
    },
    referenceText: {
      color: colors.textSoft,
      fontSize: 13,
      fontWeight: '600',
      lineHeight: 19,
      marginTop: 7
    },
    referencesCard: {
      backgroundColor: colors.card,
      borderColor: colors.border,
      borderRadius: 18,
      borderWidth: 1,
      marginTop: 18,
      padding: 16
    },
    reviewNotice: {
      color: isDark ? '#FBBF24' : '#92400E',
      fontSize: 12,
      fontWeight: '700',
      lineHeight: 18,
      marginTop: 10
    },
    searchResults: {
      marginTop: 16
    },
    secondaryButton: {
      alignItems: 'center',
      alignSelf: 'flex-start',
      backgroundColor: isDark ? 'rgba(245, 158, 11, 0.16)' : '#FFF7ED',
      borderColor: isDark ? 'rgba(245, 158, 11, 0.3)' : '#FED7AA',
      borderRadius: 16,
      borderWidth: 1,
      flexDirection: 'row',
      gap: 8,
      marginTop: 14,
      paddingHorizontal: 14,
      paddingVertical: 10
    },
    secondaryButtonText: {
      color: accentColors.accent,
      fontSize: 14,
      fontWeight: '900'
    },
    sectionEyebrow: {
      color: accentColors.accent,
      fontSize: 12,
      fontWeight: '900',
      letterSpacing: 0.7,
      textTransform: 'uppercase'
    },
    sectionHeader: {
      marginBottom: 12,
      marginTop: 22
    },
    sectionSubtitle: {
      color: colors.textSoft,
      fontSize: 14,
      fontWeight: '500',
      lineHeight: 20,
      marginTop: 4
    },
    sectionTitle: {
      color: colors.text,
      fontSize: 22,
      fontWeight: '900',
      lineHeight: 27
    },
    textInput: {
      backgroundColor: isDark ? colors.background : '#F8FAFC',
      borderColor: colors.border,
      borderRadius: 16,
      borderWidth: 1,
      color: colors.text,
      fontSize: 14,
      fontWeight: '500',
      minHeight: 48,
      paddingHorizontal: 12,
      paddingVertical: 10,
      textAlignVertical: 'top'
    }
  });
};

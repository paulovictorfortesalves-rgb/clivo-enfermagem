import { useMemo, useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View
} from 'react-native';
import * as Clipboard from 'expo-clipboard';
import Ionicons from '@expo/vector-icons/Ionicons';

import { EmptyState } from '../EmptyState';
import { IconThumbnail } from '../IconThumbnail';
import { ItemCard } from '../ItemCard';
import { areaIcons } from '../../assets/icons/areas/areaIcons';
import { ScreenContainer } from '../ScreenContainer';
import {
  anotacaoChecklistItems,
  anotacaoGeneratorFields,
  anotacaoGeneratorTypes,
  commonAnnotationErrors
} from '../../data/anotacoes';
import { getPatientProfileImageIcon } from '../../services/iconService';
import { Category, ClinicalItem } from '../../types/content';
import {
  lightShadow,
  darkShadow,
  type IoniconName
} from '../../theme/lightTheme';
import { sharedStyles, spacing, typography, useAppTheme, type AppThemeColors } from '../../theme';

type AnotacoesCategoryContentProps = {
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

type AnnotationCardMeta = {
  icon: IoniconName;
  iconBg: string;
  iconColor: string;
  itemId: string;
  subtitle: string;
  title: string;
};

type ProfileCardMeta = AnnotationCardMeta & {
  profileKey?: string;
};

const getAccentColors = (isDark: boolean) => {
  if (isDark) {
    return {
      accent: '#FB7185',
      accentStrong: '#FDA4AF',
      accentSoft: 'rgba(251, 113, 133, 0.16)',
      accentSofter: 'rgba(251, 113, 133, 0.08)',
      accentBorder: 'rgba(251, 113, 133, 0.3)',
    };
  }
  return {
    accent: '#E11D48',
    accentStrong: '#9F1239',
    accentSoft: '#FFE2E2',
    accentSofter: '#FFF1F2',
    accentBorder: '#FECDD3',
  };
};

const primaryCards: AnnotationCardMeta[] = [
  {
    icon: 'checkmark-done-outline',
    iconBg: '#FFE2E2',
    iconColor: '#E11D48',
    itemId: 'anotacao-checklist-segura',
    subtitle: 'Conferência antes de registrar.',
    title: 'Checklist de anotação segura'
  },
  {
    icon: 'git-compare-outline',
    iconBg: '#E3F2FF',
    iconColor: '#2563EB',
    itemId: 'anotacao-vs-evolucao',
    subtitle: 'Entenda a diferença na prática.',
    title: 'Anotação x Evolução'
  },
  {
    icon: 'pulse-outline',
    iconBg: '#FFE2E2',
    iconColor: '#E11D48',
    itemId: 'anotacao-sinais-vitais',
    subtitle: 'Registro de parâmetros e alterações.',
    title: 'Sinais vitais'
  },
  {
    icon: 'medkit-outline',
    iconBg: '#E3F2FF',
    iconColor: '#2563EB',
    itemId: 'anotacao-medicacao-administrada',
    subtitle: 'Horário, via, dose e resposta.',
    title: 'Medicação administrada'
  },
  {
    icon: 'medical-outline',
    iconBg: '#DDF8EF',
    iconColor: '#14B8A6',
    itemId: 'anotacao-procedimentos',
    subtitle: 'Registre técnica, local e resposta.',
    title: 'Procedimentos realizados'
  },
  {
    icon: 'warning-outline',
    iconBg: '#FFF1D6',
    iconColor: '#D97706',
    itemId: 'anotacao-intercorrencias',
    subtitle: 'Eventos, condutas e comunicação.',
    title: 'Intercorrências'
  },
  {
    icon: 'water-outline',
    iconBg: '#E3F2FF',
    iconColor: '#2563EB',
    itemId: 'anotacao-eliminacoes',
    subtitle: 'Diurese, evacuação, aspect e volume.',
    title: 'Eliminações'
  },
  {
    icon: 'bandage-outline',
    iconBg: '#FFF1D6',
    iconColor: '#D97706',
    itemId: 'anotacao-curativos-feridas',
    subtitle: 'Aspecto, troca e orientações.',
    title: 'Curativos e feridas'
  },
  {
    icon: 'git-network-outline',
    iconBg: '#F0E5FF',
    iconColor: '#7C3AED',
    itemId: 'anotacao-dispositivos-acessos',
    subtitle: 'Sondas, cateteres, drenos e AVP.',
    title: 'Dispositivos e acessos'
  },
  {
    icon: 'people-outline',
    iconBg: '#DDF8EF',
    iconColor: '#14B8A6',
    itemId: 'anotacao-orientacoes',
    subtitle: 'Educação, dúvidas e compreensão.',
    title: 'Orientações ao paciente'
  },
  {
    icon: 'swap-horizontal-outline',
    iconBg: '#F0E5FF',
    iconColor: '#7C3AED',
    itemId: 'anotacao-passagem-plantao',
    subtitle: 'Comunicação segura entre equipes.',
    title: 'Passagem de plantão'
  },
  {
    icon: 'document-text-outline',
    iconBg: '#FFE2E2',
    iconColor: '#E11D48',
    itemId: 'anotacao-modelo',
    subtitle: 'Texto técnico pronto para revisar.',
    title: 'Modelo de anotação'
  }
];

const profileCards: ProfileCardMeta[] = [
  {
    icon: 'medical-outline',
    iconBg: '#FFE2E2',
    iconColor: '#E11D48',
    itemId: 'anotacao-rn',
    profileKey: 'rn',
    subtitle: 'Alimentação, eliminações e coto.',
    title: 'RN'
  },
  {
    icon: 'female-outline',
    iconBg: '#FFF1D6',
    iconColor: '#D97706',
    itemId: 'anotacao-gestante',
    profileKey: 'gestante',
    subtitle: 'Queixas, PA e sinais obstétricos.',
    title: 'Gestante'
  },
  {
    icon: 'heart-outline',
    iconBg: '#FFE2E2',
    iconColor: '#E11D48',
    itemId: 'anotacao-puerpera',
    profileKey: 'puerpera',
    subtitle: 'Lóquios, dor e amamentação.',
    title: 'Puérpera'
  },
  {
    icon: 'happy-outline',
    iconBg: '#F0E5FF',
    iconColor: '#7C3AED',
    itemId: 'anotacao-crianca',
    profileKey: 'crianca',
    subtitle: 'Responsável e comportamento.',
    title: 'Criança'
  },
  {
    icon: 'person-outline',
    iconBg: '#E3F2FF',
    iconColor: '#2563EB',
    itemId: 'anotacao-adulto',
    profileKey: 'adulto',
    subtitle: 'Rotina, dor e dispositivos.',
    title: 'Adulto'
  },
  {
    icon: 'walk-outline',
    iconBg: '#DDF8EF',
    iconColor: '#14B8A6',
    itemId: 'anotacao-idoso',
    profileKey: 'idoso',
    subtitle: 'Queda, pele e cuidador.',
    title: 'Idoso'
  },
  {
    icon: 'fitness-outline',
    iconBg: '#E3F2FF',
    iconColor: '#2563EB',
    itemId: 'anotacao-uti',
    subtitle: 'Suporte, dispositivos e comunicação.',
    title: 'Paciente crítico/UTI'
  }
];

const modelSnippets = [
  {
    label: 'Sinais vitais',
    text: 'Às [horário], verificados sinais vitais: PA [valor] mmHg, FC [valor] bpm, FR [valor] irpm, Tax [valor] C, SpO2 [valor]%, dor [valor/10 ou nega dor]. Paciente encontra-se [estado geral], [conduta/comunicação se alteração].'
  },
  {
    label: 'Medicação administrada',
    text: 'Às [horário], administrado [medicamento] conforme prescrição, dose [dose], via [via], em [local, se aplicável]. Paciente orientado(a), sem queixas no momento/relatou [queixa]. Mantido(a) em observação.'
  },
  {
    label: 'Intercorrência',
    text: 'Às [horário], paciente apresentou [intercorrência/sinais observados]. Verificados sinais vitais: [valores]. Realizada comunicação à equipe responsável às [horário]. Conduta conforme orientação/protocolo: [descrever]. Paciente permanece em observação.'
  },
  {
    label: 'Orientação',
    text: 'Paciente/familiar orientado(a) quanto a [tema], incluindo [cuidados/sinais de alerta/uso de dispositivo/rotina]. Dúvidas esclarecidas. Compreensão verbalizada.'
  }
];

export function AnotacoesCategoryContent({
  allItems,
  category,
  favoriteIds,
  items,
  loading,
  onOpenItem,
  onQueryChange,
  onToggleFavorite,
  query
}: AnotacoesCategoryContentProps) {
  const { colors, isDark } = useAppTheme();
  const accentColors = useMemo(() => getAccentColors(isDark), [isDark]);
  const styles = useMemo(() => getStyles(colors, isDark, accentColors), [colors, isDark, accentColors]);

  const [checkedItems, setCheckedItems] = useState<string[]>([]);
  const [annotationType, setAnnotationType] = useState('Sinais vitais');
  const [form, setForm] = useState<Record<string, string>>({});
  const [generatedRecord, setGeneratedRecord] = useState('');

  const { accent, accentStrong, accentSoft, accentBorder } = accentColors;

  const contentById = useMemo(
    () => new Map(allItems.map((item) => [item.id, item])),
    [allItems]
  );
  const hasSearch = query.trim().length > 0;
  const checklistCount = checkedItems.length;

  const resolvedPrimaryCards = useMemo(() => {
    const themeMap = {
      rose: { bg: isDark ? 'rgba(251, 113, 133, 0.16)' : '#FFE2E2', fg: isDark ? '#FB7185' : '#E11D48' },
      blue: { bg: isDark ? 'rgba(59, 130, 246, 0.16)' : '#E3F2FF', fg: isDark ? '#60A5FA' : '#2563EB' },
      teal: { bg: isDark ? 'rgba(20, 184, 166, 0.16)' : '#DDF8EF', fg: isDark ? '#5EEAD4' : '#14B8A6' },
      amber: { bg: isDark ? 'rgba(245, 158, 11, 0.16)' : '#FFF1D6', fg: isDark ? '#FBBF24' : '#D97706' },
      purple: { bg: isDark ? 'rgba(139, 92, 246, 0.16)' : '#F0E5FF', fg: isDark ? '#A78BFA' : '#7C3AED' }
    };
    
    return primaryCards.map(card => {
      let key: 'rose' | 'blue' | 'teal' | 'amber' | 'purple' = 'blue';
      if (card.iconBg === '#FFE2E2') key = 'rose';
      else if (card.iconBg === '#E3F2FF') key = 'blue';
      else if (card.iconBg === '#DDF8EF') key = 'teal';
      else if (card.iconBg === '#FFF1D6') key = 'amber';
      else if (card.iconBg === '#F0E5FF') key = 'purple';
      
      return {
        ...card,
        iconBg: themeMap[key].bg,
        iconColor: themeMap[key].fg
      };
    });
  }, [isDark]);

  const resolvedProfileCards = useMemo(() => {
    const themeMap = {
      rose: { bg: isDark ? 'rgba(251, 113, 133, 0.16)' : '#FFE2E2', fg: isDark ? '#FB7185' : '#E11D48' },
      blue: { bg: isDark ? 'rgba(59, 130, 246, 0.16)' : '#E3F2FF', fg: isDark ? '#60A5FA' : '#2563EB' },
      teal: { bg: isDark ? 'rgba(20, 184, 166, 0.16)' : '#DDF8EF', fg: isDark ? '#5EEAD4' : '#14B8A6' },
      amber: { bg: isDark ? 'rgba(245, 158, 11, 0.16)' : '#FFF1D6', fg: isDark ? '#FBBF24' : '#D97706' },
      purple: { bg: isDark ? 'rgba(139, 92, 246, 0.16)' : '#F0E5FF', fg: isDark ? '#A78BFA' : '#7C3AED' }
    };
    
    return profileCards.map(card => {
      let key: 'rose' | 'blue' | 'teal' | 'amber' | 'purple' = 'blue';
      if (card.iconBg === '#FFE2E2') key = 'rose';
      else if (card.iconBg === '#E3F2FF') key = 'blue';
      else if (card.iconBg === '#DDF8EF') key = 'teal';
      else if (card.iconBg === '#FFF1D6') key = 'amber';
      else if (card.iconBg === '#F0E5FF') key = 'purple';
      
      return {
        ...card,
        iconBg: themeMap[key].bg,
        iconColor: themeMap[key].fg
      };
    });
  }, [isDark]);

  function toggleChecklistItem(item: string) {
    setCheckedItems((current) =>
      current.includes(item)
        ? current.filter((currentItem) => currentItem !== item)
        : [...current, item]
    );
  }

  async function copyChecklist() {
    const text = anotacaoChecklistItems
      .map((item) => `${checkedItems.includes(item) ? '[x]' : '[ ]'} ${item}`)
      .join('\n');

    await Clipboard.setStringAsync(
      `Checklist de anotação segura\n\n${text}\n\nChecklist concluído: ${checklistCount}/${anotacaoChecklistItems.length} itens`
    );
    alert('Checklist de anotação copiado.');
  }

  async function copyText(text: string, successMessage: string) {
    await Clipboard.setStringAsync(text);
    alert(successMessage);
  }

  function updateFormField(key: string, value: string) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function buildRecord() {
    const value = (key: string, fallback: string) => form[key]?.trim() || fallback;
    const record = [
      `Às ${value('time', '[horário não informado]')}, anotação de ${annotationType.toLowerCase()}: ${value('situation', '[situação/cuidado não informado]')}.`,
      `Dados observados: ${value('observedData', '[não informado]')}.`,
      `Procedimento/conduta realizada: ${value('procedure', '[não informado]')}.`,
      `Resposta do paciente: ${value('response', '[não informado]')}.`,
      `Comunicação à equipe: ${value('communication', '[não informado]')}.`,
      `Observações: ${value('notes', '[sem observações adicionais]')}.`,
      'Revise antes de registrar no prontuário.'
    ].join(' ');

    setGeneratedRecord(record);
  }

  async function copyGeneratedRecord() {
    if (!generatedRecord) {
      return;
    }

    await Clipboard.setStringAsync(generatedRecord);
    alert('Anotação gerada copiada.');
  }

  function resetGenerator() {
    setForm({});
    setGeneratedRecord('');
    setAnnotationType('Sinais vitais');
  }

  return (
    <ScreenContainer scroll>
      <View style={styles.hero}>
        <View style={styles.heroTop}>
          <IconThumbnail
            accentColor={accent}
            iconSource={areaIcons[category.id] || areaIcons.anotacoes}
            applyTintColor={false}
            label={category.icon}
            size="lg"
          />
          <View style={styles.heroCopy}>
            <Text style={styles.eyebrow}>Área</Text>
            <Text style={styles.heroTitle}>{category.name}</Text>
            <Text style={styles.heroSubtitle}>
              Registros objetivos, cronológicos e seguros da assistência.
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.notice}>
        <Ionicons color={accentStrong} name="information-circle-outline" size={20} />
        <Text style={styles.noticeText}>
          Conteúdo educacional. Registros devem seguir legislação profissional, protocolo institucional e orientação do enfermeiro responsável.
        </Text>
      </View>

      <View style={styles.searchBox}>
        <Ionicons color={colors.muted} name="search-outline" size={20} />
        <TextInput
          onChangeText={onQueryChange}
          placeholder="Buscar anotação, procedimento, intercorrência ou modelo..."
          placeholderTextColor={colors.muted}
          returnKeyType="search"
          style={styles.searchInput}
          value={query}
        />
      </View>

      {hasSearch ? (
        <View style={styles.searchResults}>
          <SectionHeader
            subtitle="Resultados filtrados dentro da área Anotações."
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
              message="Tente buscar por sinais vitais, medicação, intercorrência, curativo, dispositivo ou perfil."
              title="Nada encontrado em Anotações"
            />
          )}
        </View>
      ) : (
        <>
          <SectionHeader
            subtitle="Modelos e critérios para registros pontuais de enfermagem."
            title="Temas principais"
          />
          <View style={styles.cardList}>
            {resolvedPrimaryCards.map((card) => (
              <AnnotationActionCard
                available={contentById.has(card.itemId)}
                key={card.itemId}
                meta={card}
                onPress={() => onOpenItem(card.itemId)}
              />
            ))}
          </View>

          <View style={styles.checklistCard}>
            <View style={styles.inlineHeader}>
              <View style={styles.inlineTitleBlock}>
                <Text style={styles.sectionEyebrow}>Checklist interativo</Text>
                <Text style={styles.sectionTitle}>Anotação segura</Text>
              </View>
              <View style={styles.countPill}>
                <Text style={styles.countPillText}>
                  {checklistCount}/{anotacaoChecklistItems.length}
                </Text>
              </View>
            </View>
            <Text style={styles.sectionSubtitle}>
              Checklist concluído: {checklistCount}/{anotacaoChecklistItems.length} itens.
            </Text>

            <View style={styles.checklistItems}>
              {anotacaoChecklistItems.map((item) => {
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
            subtitle="Textos base para revisar e adaptar ao cuidado realizado."
            title="Modelos por situação"
          />
          <View style={styles.modelCard}>
            {modelSnippets.map((model) => (
              <ModelBlock
                key={model.label}
                label={model.label}
                onCopy={() => copyText(model.text, `${model.label} copiado.`)}
                text={model.text}
              />
            ))}
          </View>

          <SectionHeader
            subtitle="Mantendo os ícones próprios de perfil do app quando disponíveis."
            title="Anotações por perfil"
          />
          <View style={styles.profileGrid}>
            {resolvedProfileCards.map((card) => (
              <ProfileActionCard
                available={contentById.has(card.itemId)}
                key={card.itemId}
                meta={card}
                onPress={() => onOpenItem(card.itemId)}
              />
            ))}
          </View>

          <SectionHeader
            subtitle="Não inventa dados, deixa lacunas e usa linguagem técnica para revisão."
            title="Gerador de anotação de enfermagem"
          />
          <View style={styles.generatorCard}>
            <Text style={styles.inputLabel}>Tipo de anotação</Text>
            <View style={styles.typeRow}>
              {anotacaoGeneratorTypes.map((option) => {
                const selected = option === annotationType;

                return (
                  <Pressable
                    key={option}
                    onPress={() => setAnnotationType(option)}
                    style={[styles.typeChip, selected && styles.typeChipActive]}
                  >
                    <Text style={[styles.typeChipText, selected && styles.typeChipTextActive]}>
                      {option}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            {anotacaoGeneratorFields.map((field) => (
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
                <Text style={styles.primaryButtonText}>Gerar texto técnico</Text>
              </Pressable>
              <Pressable onPress={resetGenerator} style={styles.clearButton}>
                <Ionicons color={colors.textSoft} name="refresh-outline" size={16} />
                <Text style={styles.clearButtonText}>Limpar</Text>
              </Pressable>
            </View>

            {generatedRecord ? (
              <View style={styles.generatedBox}>
                <Text style={styles.generatedTitle}>Texto gerado</Text>
                <Text style={styles.generatedText}>{generatedRecord}</Text>
                <Text style={styles.reviewNotice}>
                  Revise antes de registrar no prontuário.
                </Text>
                <Pressable onPress={copyGeneratedRecord} style={styles.secondaryButton}>
                  <Ionicons color={accent} name="copy-outline" size={18} />
                  <Text style={styles.secondaryButtonText}>Copiar texto gerado</Text>
                </Pressable>
              </View>
            ) : null}
          </View>

          <SectionHeader
            subtitle="Cada erro precisa virar dado objetivo, horário, cuidado, resposta ou comunicação."
            title="Erros comuns em anotações"
          />
          <View style={styles.errorsCard}>
            {commonAnnotationErrors.map((item) => (
              <View key={item.error} style={styles.errorItem}>
                <Text style={styles.errorTitle}>{item.error}</Text>
                <Text style={styles.errorWhy}>{item.why}</Text>
                <Text style={styles.errorBetter}>{item.better}</Text>
              </View>
            ))}
          </View>

          <View style={styles.referencesCard}>
            <Text style={styles.sectionEyebrow}>Baseado em referências</Text>
            <Text style={styles.referenceText}>
              COFEN - Resolução nº 736/2024 sobre Processo de Enfermagem.
            </Text>
            <Text style={styles.referenceText}>
              COFEN - Recomendações para Registros de Enfermagem no Exercício da Profissão.
            </Text>
            <Text style={styles.referenceText}>
              COFEN - Código de Ética dos Profissionais de Enfermagem, Resolução nº 564/2017.
            </Text>
            <Text style={styles.referenceText}>
              OMS/WHO - segurança do paciente e comunicação segura em passagem de cuidado.
            </Text>
            <Text style={styles.referenceText}>
              Protocolos institucionais e literatura de segurança do paciente.
            </Text>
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

function AnnotationActionCard({
  available,
  meta,
  onPress
}: {
  available: boolean;
  meta: AnnotationCardMeta;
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
        <Ionicons color={meta.iconColor} name={meta.icon} size={23} />
      </View>
      <View style={styles.actionTextBlock}>
        <Text style={styles.actionTitle}>{meta.title}</Text>
        <Text style={styles.actionSubtitle}>{meta.subtitle}</Text>
      </View>
      <Ionicons color={colors.muted} name="chevron-forward" size={18} />
    </Pressable>
  );
}

function ProfileActionCard({
  available,
  meta,
  onPress
}: {
  available: boolean;
  meta: ProfileCardMeta;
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
        styles.profileCard,
        pressed && styles.actionCardPressed,
        !available && styles.actionCardDisabled
      ]}
    >
      <IconThumbnail
        accentColor={meta.iconColor}
        iconName={meta.profileKey ? undefined : meta.icon}
        iconSource={getPatientProfileImageIcon(meta.profileKey)}
        applyTintColor={false}
        label={meta.title}
        size="sm"
      />
      <View style={styles.profileTextBlock}>
        <Text style={styles.profileTitle}>{meta.title}</Text>
        <Text style={styles.profileSubtitle}>{meta.subtitle}</Text>
      </View>
      <Ionicons color={colors.muted} name="chevron-forward" size={17} />
    </Pressable>
  );
}

function ModelBlock({
  label,
  onCopy,
  text
}: {
  label: string;
  onCopy: () => void;
  text: string;
}) {
  const { colors, isDark } = useAppTheme();
  const accentColors = useMemo(() => getAccentColors(isDark), [isDark]);
  const styles = useMemo(() => getStyles(colors, isDark, accentColors), [colors, isDark, accentColors]);

  return (
    <View style={styles.modelBlock}>
      <Text style={styles.modelLabel}>{label}</Text>
      <Text style={styles.modelText}>{text}</Text>
      <Pressable onPress={onCopy} style={styles.modelCopyButton}>
        <Ionicons color={accentColors.accent} name="copy-outline" size={16} />
        <Text style={styles.modelCopyText}>Copiar</Text>
      </Pressable>
    </View>
  );
}

const getStyles = (
  colors: AppThemeColors,
  isDark: boolean,
  accentColors: ReturnType<typeof getAccentColors>
) => {
  const { accent, accentStrong, accentSoft, accentSofter, accentBorder } = accentColors;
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
      color: colors.textSecondary,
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
      backgroundColor: colors.subtle,
      borderColor: colors.border,
      borderRadius: 8,
      borderWidth: 1,
      height: 24,
      justifyContent: 'center',
      marginTop: 1,
      width: 24
    },
    checkboxChecked: {
      backgroundColor: accent,
      borderColor: accent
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
      backgroundColor: colors.subtle,
      borderColor: colors.border,
      borderRadius: 18,
      borderWidth: 1,
      flexDirection: 'row',
      gap: 7,
      justifyContent: 'center',
      paddingHorizontal: 16,
      paddingVertical: 12
    },
    clearButtonText: {
      color: colors.textSecondary,
      fontSize: 14,
      fontWeight: '900'
    },
    countPill: {
      backgroundColor: accentSofter,
      borderColor: accentBorder,
      borderRadius: 999,
      borderWidth: 1,
      paddingHorizontal: 10,
      paddingVertical: 6
    },
    countPillText: {
      color: accent,
      fontSize: 13,
      fontWeight: '900'
    },
    errorBetter: {
      backgroundColor: colors.subtle,
      borderColor: colors.border,
      borderRadius: 12,
      borderWidth: 1,
      color: colors.text,
      fontSize: 13,
      fontWeight: '600',
      lineHeight: 19,
      marginTop: 8,
      padding: 10
    },
    errorItem: {
      borderColor: colors.border,
      borderBottomWidth: 1,
      paddingBottom: 12
    },
    errorTitle: {
      color: colors.text,
      fontSize: 14,
      fontWeight: '900',
      lineHeight: 20
    },
    errorWhy: {
      color: colors.textSecondary,
      fontSize: 13,
      fontWeight: '600',
      lineHeight: 19,
      marginTop: 4
    },
    errorsCard: {
      ...shadow,
      backgroundColor: colors.card,
      borderColor: colors.border,
      borderRadius: 22,
      borderWidth: 1,
      gap: 12,
      padding: 16
    },
    eyebrow: {
      ...sharedStyles.eyebrow,
      color: accent
    },
    generatedBox: {
      backgroundColor: colors.subtle,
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
      ...shadow,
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
    heroIcon: {
      alignItems: 'center',
      backgroundColor: accentSoft,
      borderRadius: 16,
      height: 58,
      justifyContent: 'center',
      width: 58
    },
    heroSubtitle: {
      color: colors.textSecondary,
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
      gap: 12,
      justifyContent: 'space-between'
    },
    inlineTitleBlock: {
      flex: 1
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
    modelBlock: {
      borderColor: colors.border,
      borderBottomWidth: 1,
      paddingBottom: 12
    },
    modelCard: {
      ...shadow,
      backgroundColor: colors.card,
      borderColor: colors.border,
      borderRadius: 22,
      borderWidth: 1,
      gap: 12,
      padding: 16
    },
    modelCopyButton: {
      alignItems: 'center',
      alignSelf: 'flex-start',
      backgroundColor: accentSofter,
      borderColor: accentBorder,
      borderRadius: 999,
      borderWidth: 1,
      flexDirection: 'row',
      gap: 6,
      marginTop: 10,
      paddingHorizontal: 12,
      paddingVertical: 8
    },
    modelCopyText: {
      color: accent,
      fontSize: 12,
      fontWeight: '900'
    },
    modelLabel: {
      color: accent,
      fontSize: 12,
      fontWeight: '900',
      letterSpacing: 0.7,
      marginBottom: 6,
      textTransform: 'uppercase'
    },
    modelText: {
      color: colors.textSecondary,
      fontSize: 13,
      fontWeight: '600',
      lineHeight: 20
    },
    notice: {
      alignItems: 'flex-start',
      backgroundColor: accentSofter,
      borderColor: accentBorder,
      borderRadius: 16,
      borderWidth: 1,
      flexDirection: 'row',
      gap: 10,
      marginBottom: spacing.md,
      padding: 14
    },
    noticeText: {
      color: accentStrong,
      flex: 1,
      fontSize: 13,
      fontWeight: '700',
      lineHeight: 19
    },
    primaryButton: {
      alignItems: 'center',
      backgroundColor: accent,
      borderRadius: 18,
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
    profileCard: {
      ...shadow,
      alignItems: 'center',
      backgroundColor: colors.card,
      borderColor: colors.border,
      borderRadius: 18,
      borderWidth: 1,
      flexDirection: 'row',
      gap: 10,
      padding: 12,
      width: '100%'
    },
    profileGrid: {
      gap: 10
    },
    profileSubtitle: {
      color: colors.textSecondary,
      fontSize: 12,
      fontWeight: '600',
      lineHeight: 17,
      marginTop: 2
    },
    profileTextBlock: {
      flex: 1
    },
    profileTitle: {
      color: colors.text,
      fontSize: 14,
      fontWeight: '900'
    },
    referenceText: {
      color: colors.textSecondary,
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
      marginTop: 22,
      padding: 16
    },
    reviewNotice: {
      color: accentStrong,
      fontSize: 12,
      fontWeight: '700',
      lineHeight: 18,
      marginTop: 10
    },
    searchBox: {
      ...shadow,
      alignItems: 'center',
      backgroundColor: colors.card,
      borderColor: colors.border,
      borderRadius: 18,
      borderWidth: 1,
      flexDirection: 'row',
      gap: 10,
      minHeight: 54,
      paddingHorizontal: 14
    },
    searchInput: {
      color: colors.text,
      flex: 1,
      fontSize: 15,
      fontWeight: '600',
      paddingVertical: 0
    },
    searchResults: {
      marginTop: 16
    },
    secondaryButton: {
      alignItems: 'center',
      alignSelf: 'flex-start',
      backgroundColor: accentSofter,
      borderColor: accentBorder,
      borderRadius: 16,
      borderWidth: 1,
      flexDirection: 'row',
      gap: 8,
      paddingHorizontal: 14,
      paddingVertical: 10
    },
    secondaryButtonText: {
      color: accent,
      fontSize: 14,
      fontWeight: '900'
    },
    sectionEyebrow: {
      color: accent,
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
      color: colors.textSecondary,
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
      backgroundColor: colors.subtle,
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
    },
    typeChip: {
      backgroundColor: colors.subtle,
      borderColor: colors.border,
      borderRadius: 999,
      borderWidth: 1,
      paddingHorizontal: 12,
      paddingVertical: 8
    },
    typeChipActive: {
      backgroundColor: accentSofter,
      borderColor: accent
    },
    typeChipText: {
      color: colors.textSecondary,
      fontSize: 13,
      fontWeight: '800'
    },
    typeChipTextActive: {
      color: accent
    },
    typeRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 8,
      marginBottom: 4
    }
  });
};

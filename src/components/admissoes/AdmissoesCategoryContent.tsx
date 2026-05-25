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
import { ItemCard } from '../ItemCard';
import { ScreenContainer } from '../ScreenContainer';
import { IconThumbnail } from '../IconThumbnail';
import { areaIcons } from '../../assets/icons/areas/areaIcons';
import {
  admissaoChecklistItems,
  admissaoGeneratorFields,
  admissaoGeneratorProfiles
} from '../../data/admissoes';
import { Category, ClinicalItem } from '../../types/content';
import {
  lightShadow,
  darkShadow,
  type IoniconName
} from '../../theme/lightTheme';
import { sharedStyles, spacing, typography, useAppTheme, type AppThemeColors } from '../../theme';

type AdmissoesCategoryContentProps = {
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

type AdmissionCardMeta = {
  icon: IoniconName;
  iconBg: string;
  iconColor: string;
  itemId: string;
  subtitle: string;
  title: string;
};

const getAccentColors = (isDark: boolean) => {
  if (isDark) {
    return {
      accent: '#2DD4BF', // Teal 400
      accentStrong: '#5EEAD4', // Teal 300
      accentSoft: 'rgba(45, 212, 191, 0.16)',
      accentSofter: 'rgba(45, 212, 191, 0.08)',
      accentBorder: 'rgba(45, 212, 191, 0.3)',
    };
  }
  return {
    accent: '#14B8A6', // Teal 500
    accentStrong: '#0F766E', // Teal 700
    accentSoft: '#DDF8EF',
    accentSofter: '#F0FDFA',
    accentBorder: '#CCFBF1',
  };
};

const primaryCards: AdmissionCardMeta[] = [
  {
    icon: 'checkmark-done-outline',
    iconBg: '#DDF8EF',
    iconColor: '#14B8A6',
    itemId: 'admissao-checklist',
    subtitle: 'Conferência inicial do paciente.',
    title: 'Checklist de admissão'
  },
  {
    icon: 'clipboard-outline',
    iconBg: '#E3F2FF',
    iconColor: '#2563EB',
    itemId: 'admissao-anamnese',
    subtitle: 'Histórico, queixas e antecedentes.',
    title: 'Anamnese de enfermagem'
  },
  {
    icon: 'body-outline',
    iconBg: '#F0E5FF',
    iconColor: '#7C3AED',
    itemId: 'admissao-exame-fisico',
    subtitle: 'Avaliação cefalocaudal e achados.',
    title: 'Exame físico inicial'
  },
  {
    icon: 'pulse-outline',
    iconBg: '#FFE2E2',
    iconColor: '#E11D48',
    itemId: 'admissao-sinais-vitais-dor',
    subtitle: 'Parâmetros iniciais e escala de dor.',
    title: 'Sinais vitais e dor'
  },
  {
    icon: 'medkit-outline',
    iconBg: '#E3F2FF',
    iconColor: '#2563EB',
    itemId: 'admissao-alergias-medicamentos',
    subtitle: 'Uso contínuo e conciliação medicamentosa.',
    title: 'Alergias e medicamentos'
  },
  {
    icon: 'walk-outline',
    iconBg: '#DDF8EF',
    iconColor: '#14B8A6',
    itemId: 'admissao-risco-queda',
    subtitle: 'Triagem e prevenção de eventos.',
    title: 'Risco de queda'
  },
  {
    icon: 'bed-outline',
    iconBg: '#FFF1D6',
    iconColor: '#D97706',
    itemId: 'admissao-risco-lpp',
    subtitle: 'Pele, mobilidade e prevenção.',
    title: 'Risco de lesão por pressão'
  },
  {
    icon: 'git-network-outline',
    iconBg: '#F0E5FF',
    iconColor: '#7C3AED',
    itemId: 'admissao-dispositivos-acessos',
    subtitle: 'Sondas, drenos, cateteres e AVP.',
    title: 'Dispositivos e acessos'
  },
  {
    icon: 'document-text-outline',
    iconBg: '#DDF8EF',
    iconColor: '#14B8A6',
    itemId: 'admissao-modelo-registro',
    subtitle: 'Registro técnico de enfermagem.',
    title: 'Modelo de admissão'
  }
];

const profileCards: AdmissionCardMeta[] = [
  {
    icon: 'person-outline',
    iconBg: '#E3F2FF',
    iconColor: '#2563EB',
    itemId: 'admissao-adulto',
    subtitle: 'Avaliação inicial geral.',
    title: 'Admissão do adulto'
  },
  {
    icon: 'walk-outline',
    iconBg: '#DDF8EF',
    iconColor: '#14B8A6',
    itemId: 'admissao-idoso',
    subtitle: 'Queda, pele, cognição e polifarmácia.',
    title: 'Admissão do idoso'
  },
  {
    icon: 'happy-outline',
    iconBg: '#F0E5FF',
    iconColor: '#7C3AED',
    itemId: 'admissao-crianca',
    subtitle: 'Responsável, peso e segurança.',
    title: 'Admissão pediátrica/criança'
  },
  {
    icon: 'female-outline',
    iconBg: '#FFF1D6',
    iconColor: '#D97706',
    itemId: 'admissao-gestante',
    subtitle: 'IG, queixas obstétricas e PA.',
    title: 'Admissão da gestante'
  },
  {
    icon: 'heart-outline',
    iconBg: '#FFE2E2',
    iconColor: '#E11D48',
    itemId: 'admissao-puerpera',
    subtitle: 'Lóquios, feridas e amamentação.',
    title: 'Admissão da puérpera'
  },
  {
    icon: 'medical-outline',
    iconBg: '#DDF8EF',
    iconColor: '#14B8A6',
    itemId: 'admissao-rn',
    subtitle: 'Respiração, sucção e coto.',
    title: 'Admissão do RN'
  },
  {
    icon: 'fitness-outline',
    iconBg: '#E3F2FF',
    iconColor: '#2563EB',
    itemId: 'admissao-uti',
    subtitle: 'Neurológico, ventilação e dispositivos.',
    title: 'Admissão de paciente crítico/UTI'
  }
];

const assessmentSteps = [
  {
    icon: 'chatbubble-ellipses-outline' as IoniconName,
    text: 'Coletar dados subjetivos com paciente, familiar, cuidador, documentos e equipe de origem.'
  },
  {
    icon: 'body-outline' as IoniconName,
    text: 'Registrar dados objetivos do exame físico inicial, sinais vitais, dor, pele, mobilidade e dispositivos.'
  },
  {
    icon: 'shield-checkmark-outline' as IoniconName,
    text: 'Identificar riscos de queda, lesão por pressão, alergias, medicações e pendências de segurança.'
  },
  {
    icon: 'document-text-outline' as IoniconName,
    text: 'Organizar o registro como suporte ao Processo de Enfermagem e ao plano de cuidado institucional.'
  }
];

const baseModel =
  'Paciente admitido(a) na unidade, proveniente de [procedência], acompanhado(a) por [acompanhante/cuidador, se houver], com queixa/motivo de admissão [descrever]. Encontra-se [nível de consciência/orientação], [estado geral], sinais vitais [descrever], referindo dor [sim/não, intensidade/local se informado]. Apresenta alergias [informadas/negadas/não informadas] e faz uso de medicações contínuas [descrever se informado]. Pele e mucosas [descrever], mobilidade [descrever], eliminações [descrever], alimentação [descrever]. Dispositivos/acessos [descrever]. Orientado(a) quanto às rotinas da unidade e medidas de segurança. Mantido(a) em observação e cuidados de enfermagem conforme prescrição/protocolo institucional.';

const shortModel =
  'Paciente admitido(a) em [unidade], procedente de [procedência], por [motivo]. [Consciente/orientado(a)], estado geral [descrever], sinais vitais [descrever], dor [descrever]. Alergias [descrever], medicações contínuas [descrever]. Pele/mucosas, mobilidade, eliminações, alimentação e dispositivos avaliados conforme registro. Orientações iniciais realizadas conforme protocolo institucional.';

const completeModel =
  'Paciente admitido(a) em [data/hora], proveniente de [procedência], acompanhado(a) por [acompanhante/cuidador], com motivo de admissão [descrever]. Histórico inicial: [queixa principal, antecedentes, comorbidades, alergias e medicamentos]. Avaliação: [consciência/orientação], [estado geral], sinais vitais [valores], dor [escala/local], pele/mucosas [descrever], respiração/perfusão [descrever], abdome/eliminações [descrever], alimentação [descrever], mobilidade [descrever], riscos [queda/LPP/outros], dispositivos/acessos [descrever]. Orientações realizadas: [rotina, segurança, campainha, acompanhante]. Pendências/comunicações: [descrever]. Mantido(a) em observação e cuidados de enfermagem conforme prescrição/protocolo institucional.';

const fillableModel = [
  'Procedência: [preencher]',
  'Motivo da admissão: [preencher]',
  'Acompanhante/cuidador: [preencher]',
  'Consciência/orientação: [preencher]',
  'Estado geral: [preencher]',
  'Sinais vitais: [preencher]',
  'Dor: [preencher]',
  'Alergias: [preencher]',
  'Medicamentos em uso: [preencher]',
  'Alimentação: [preencher]',
  'Eliminações: [preencher]',
  'Mobilidade: [preencher]',
  'Pele/mucosas: [preencher]',
  'Dispositivos/acessos: [preencher]',
  'Riscos: [preencher]',
  'Observações: [preencher]'
].join('\n');

export function AdmissoesCategoryContent({
  allItems,
  category,
  favoriteIds,
  items,
  loading,
  onOpenItem,
  onQueryChange,
  onToggleFavorite,
  query
}: AdmissoesCategoryContentProps) {
  const { colors, isDark } = useAppTheme();
  const accentColors = useMemo(() => getAccentColors(isDark), [isDark]);
  const styles = useMemo(() => getStyles(colors, isDark, accentColors), [colors, isDark, accentColors]);

  const [checkedItems, setCheckedItems] = useState<string[]>([]);
  const [profile, setProfile] = useState('Adulto');
  const [form, setForm] = useState<Record<string, string>>({});
  const [generatedRecord, setGeneratedRecord] = useState('');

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
    const text = admissaoChecklistItems
      .map((item) => `${checkedItems.includes(item) ? '[x]' : '[ ]'} ${item}`)
      .join('\n');

    await Clipboard.setStringAsync(
      `Checklist de admissão de enfermagem\n\n${text}\n\nChecklist concluído: ${checklistCount}/${admissaoChecklistItems.length} itens`
    );
    alert('Checklist de admissão copiado.');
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
      `Paciente perfil ${profile.toLowerCase()} admitido(a) na unidade, proveniente de ${value('origin', '[procedência não informada]')}, com motivo de admissão ${value('reason', '[não informado]')}.`,
      `Encontra-se ${value('consciousness', '[consciência/orientação não informada]')}, ${value('generalState', '[estado geral não informado]')}.`,
      `Sinais vitais: ${value('vitals', '[não informado]')}.`,
      `Dor: ${value('pain', '[não informado]')}.`,
      `Alergias: ${value('allergies', '[não informado]')}.`,
      `Medicamentos em uso: ${value('medications', '[não informado]')}.`,
      `Alimentação: ${value('diet', '[não informado]')}.`,
      `Eliminações: ${value('eliminations', '[não informado]')}.`,
      `Mobilidade: ${value('mobility', '[não informado]')}.`,
      `Pele/mucosas: ${value('skin', '[não informado]')}.`,
      `Dispositivos/acessos: ${value('devices', 'sem dados informados sobre condições do dispositivo')}.`,
      `Riscos: ${value('risks', '[não informado]')}.`,
      `Acompanhante/cuidador: ${value('caregiver', '[não informado]')}.`,
      `Observações: ${value('notes', '[sem observações adicionais]')}.`,
      'Orientado(a) quanto às rotinas da unidade e medidas de segurança. Mantido(a) em observação e cuidados de enfermagem conforme prescrição/protocolo institucional.',
      'Revisar e adaptar antes de registrar.'
    ].join(' ');

    setGeneratedRecord(record);
  }

  async function copyGeneratedRecord() {
    if (!generatedRecord) {
      return;
    }

    await Clipboard.setStringAsync(generatedRecord);
    alert('Admissão gerada copiada.');
  }

  function resetGenerator() {
    setForm({});
    setGeneratedRecord('');
    setProfile('Adulto');
  }

  return (
    <ScreenContainer scroll>
      <View style={styles.hero}>
        <View style={styles.heroTop}>
          <IconThumbnail
            accentColor={accentColors.accent}
            iconSource={areaIcons[category.id] || areaIcons.admissoes}
            applyTintColor={false}
            label={category.icon}
            size="lg"
          />
          <View style={styles.heroCopy}>
            <Text style={styles.eyebrow}>Área</Text>
            <Text style={styles.heroTitle}>{category.name}</Text>
            <Text style={styles.heroSubtitle}>
              Avaliação inicial, coleta de dados e registro de enfermagem.
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.notice}>
        <Ionicons color={isDark ? accentColors.accentStrong : '#0F766E'} name="information-circle-outline" size={20} />
        <Text style={styles.noticeText}>
          Conteúdo educacional. A admissão deve seguir o Processo de Enfermagem, protocolo institucional e avaliação profissional.
        </Text>
      </View>

      <View style={styles.searchBox}>
        <Ionicons color={colors.muted} name="search-outline" size={20} />
        <TextInput
          onChangeText={onQueryChange}
          placeholder="Buscar admissão, checklist, avaliação ou modelo..."
          placeholderTextColor={colors.muted}
          returnKeyType="search"
          style={styles.searchInput}
          value={query}
        />
      </View>

      {hasSearch ? (
        <View style={styles.searchResults}>
          <SectionHeader
            subtitle="Resultados filtrados dentro da área Admissões."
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
              message="Tente buscar por checklist, anamnese, medicamentos, idoso, RN, queda ou modelo."
              title="Nada encontrado em Admissões"
            />
          )}
        </View>
      ) : (
        <>
          <SectionHeader
            subtitle="Consulta rápida para organizar coleta de dados, segurança e registro."
            title="Temas principais"
          />
          <View style={styles.cardList}>
            {resolvedPrimaryCards.map((card) => (
              <AdmissionActionCard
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
                <Text style={styles.sectionTitle}>Checklist de admissão</Text>
              </View>
              <View style={styles.countPill}>
                <Text style={styles.countPillText}>
                  {checklistCount}/{admissaoChecklistItems.length}
                </Text>
              </View>
            </View>
            <Text style={styles.sectionSubtitle}>
              Checklist concluído: {checklistCount}/{admissaoChecklistItems.length} itens.
            </Text>

            <View style={styles.checklistItems}>
              {admissaoChecklistItems.map((item) => {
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
              <Ionicons color={accentColors.accent} name="copy-outline" size={18} />
              <Text style={styles.secondaryButtonText}>Copiar checklist</Text>
            </Pressable>
          </View>

          <SectionHeader
            subtitle="Roteiro compatível com avaliação inicial, entrevista, exame físico e segurança."
            title="Roteiro de avaliação inicial"
          />
          <View style={styles.routeCard}>
            {assessmentSteps.map((step) => (
              <View key={step.text} style={styles.routeRow}>
                <View style={styles.routeIcon}>
                  <Ionicons color={accentColors.accent} name={step.icon} size={18} />
                </View>
                <Text style={styles.routeText}>{step.text}</Text>
              </View>
            ))}

            <View style={styles.shortcutBox}>
              <Text style={styles.shortcutTitle}>Atalhos de risco</Text>
              <View style={styles.shortcutRow}>
                <Pressable
                  onPress={() => onOpenItem('escala-morse')}
                  style={styles.shortcutButton}
                >
                  <Ionicons color={accentColors.accent} name="walk-outline" size={16} />
                  <Text style={shortcutTextStyles(accentColors, isDark)}>Escala de Morse</Text>
                </Pressable>
                <Pressable
                  onPress={() => onOpenItem('escala-braden')}
                  style={styles.shortcutButton}
                >
                  <Ionicons color={accentColors.accent} name="bed-outline" size={16} />
                  <Text style={shortcutTextStyles(accentColors, isDark)}>Escala de Braden</Text>
                </Pressable>
              </View>
            </View>
          </View>

          <SectionHeader
            subtitle="Use como base educacional e adapte ao paciente real."
            title="Modelos de registro de admissão"
          />
          <View style={styles.modelCard}>
            <ModelBlock
              label="Modelo base"
              text={baseModel}
            />
            <ModelBlock
              label="Versão curta"
              text={shortModel}
            />
            <ModelBlock
              label="Versão completa"
              text={completeModel}
            />
            <ModelBlock
              label="Campos preenchíveis"
              text={fillableModel}
            />
            <View style={styles.modelActions}>
              <Pressable
                onPress={() => copyText(baseModel, 'Modelo de admissão copiado.')}
                style={styles.secondaryButton}
              >
                <Ionicons color={accentColors.accent} name="copy-outline" size={18} />
                <Text style={styles.secondaryButtonText}>Copiar modelo</Text>
              </Pressable>
              <Pressable onPress={buildRecord} style={styles.primaryButton}>
                <Ionicons color="#FFFFFF" name="document-text-outline" size={18} />
                <Text style={styles.primaryButtonText}>Gerar admissão</Text>
              </Pressable>
            </View>
          </View>

          <SectionHeader
            subtitle="Detalhes com foco, checklist específico, sinais de alerta e modelo."
            title="Admissões por perfil"
          />
          <View style={styles.cardList}>
            {resolvedProfileCards.map((card) => (
              <AdmissionActionCard
                available={contentById.has(card.itemId)}
                key={card.itemId}
                meta={card}
                onPress={() => onOpenItem(card.itemId)}
              />
            ))}
          </View>

          <SectionHeader
            subtitle="Monte um texto técnico inicial e revise antes de registrar."
            title="Gerador de admissão de enfermagem"
          />
          <View style={styles.generatorCard}>
            <Text style={styles.inputLabel}>Perfil do paciente</Text>
            <View style={styles.profileRow}>
              {admissaoGeneratorProfiles.map((option) => {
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

            {admissaoGeneratorFields.map((field) => (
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
                  Revise antes de registrar. Não substitui avaliação profissional, prescrição ou protocolo institucional.
                </Text>
                <Pressable onPress={copyGeneratedRecord} style={styles.secondaryButton}>
                  <Ionicons color={accentColors.accent} name="copy-outline" size={18} />
                  <Text style={styles.secondaryButtonText}>Copiar texto gerado</Text>
                </Pressable>
              </View>
            ) : null}
          </View>

          <View style={styles.referencesCard}>
            <Text style={styles.sectionEyebrow}>Baseado em referências</Text>
            <Text style={styles.referenceText}>
              COFEN - Resolução nº 736/2024 sobre Processo de Enfermagem.
            </Text>
            <Text style={styles.referenceText}>
              Organização Mundial da Saúde - Medication safety in transitions of care.
            </Text>
            <Text style={styles.referenceText}>
              AHRQ - Medication reconciliation at admission, transfer and discharge.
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

const shortcutTextStyles = (accentColors: any, isDark: boolean) => ({
  color: isDark ? accentColors.accentStrong : accentColors.accent,
  fontSize: 12,
  fontWeight: '900' as const
});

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

function AdmissionActionCard({
  available,
  meta,
  onPress
}: {
  available: boolean;
  meta: AdmissionCardMeta;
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
        {getPatientProfileImageIcon(meta.itemId.replace('admissao-', '')) ? (
          <Image
            source={getPatientProfileImageIcon(meta.itemId.replace('admissao-', ''))}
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

function ModelBlock({ label, text }: { label: string; text: string }) {
  const { colors, isDark } = useAppTheme();
  const accentColors = useMemo(() => getAccentColors(isDark), [isDark]);
  const styles = useMemo(() => getStyles(colors, isDark, accentColors), [colors, isDark, accentColors]);

  return (
    <View style={styles.modelBlock}>
      <Text style={styles.modelLabel}>{label}</Text>
      <Text style={styles.modelText}>{text}</Text>
    </View>
  );
}

const getStyles = (
  colors: AppThemeColors,
  isDark: boolean,
  accentColors: ReturnType<typeof getAccentColors>
) => {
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
      backgroundColor: isDark ? colors.background : '#F8FAFC',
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
      color: colors.textSoft,
      fontSize: 14,
      fontWeight: '900'
    },
    countPill: {
      backgroundColor: accentColors.accentSoft,
      borderColor: accentColors.accentBorder,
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
      backgroundColor: accentColors.accentSoft,
      borderRadius: 16,
      height: 58,
      justifyContent: 'center',
      width: 58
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
    modelActions: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 10,
      marginTop: 14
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
    modelLabel: {
      color: accentColors.accent,
      fontSize: 12,
      fontWeight: '900',
      letterSpacing: 0.7,
      marginBottom: 6,
      textTransform: 'uppercase'
    },
    modelText: {
      color: colors.textSoft,
      fontSize: 13,
      fontWeight: '600',
      lineHeight: 20
    },
    notice: {
      alignItems: 'flex-start',
      backgroundColor: isDark ? 'rgba(20, 184, 166, 0.12)' : '#ECFEFF',
      borderColor: accentColors.accentBorder,
      borderRadius: 16,
      borderWidth: 1,
      flexDirection: 'row',
      gap: 10,
      marginBottom: spacing.md,
      padding: 14
    },
    noticeText: {
      color: isDark ? colors.text : '#0F766E',
      flex: 1,
      fontSize: 13,
      fontWeight: '700',
      lineHeight: 19
    },
    primaryButton: {
      alignItems: 'center',
      backgroundColor: accentColors.accent,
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
    profileChip: {
      backgroundColor: isDark ? colors.background : '#F8FAFC',
      borderColor: colors.border,
      borderRadius: 999,
      borderWidth: 1,
      paddingHorizontal: 12,
      paddingVertical: 8
    },
    profileChipActive: {
      backgroundColor: accentColors.accentSoft,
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
      marginTop: 22,
      padding: 16
    },
    reviewNotice: {
      color: isDark ? accentColors.accentStrong : '#0F766E',
      fontSize: 12,
      fontWeight: '700',
      lineHeight: 18,
      marginTop: 10
    },
    routeCard: {
      ...shadow,
      backgroundColor: colors.card,
      borderColor: colors.border,
      borderRadius: 22,
      borderWidth: 1,
      gap: 12,
      padding: 16
    },
    routeIcon: {
      alignItems: 'center',
      backgroundColor: accentColors.accentSoft,
      borderRadius: 12,
      height: 38,
      justifyContent: 'center',
      width: 38
    },
    routeRow: {
      alignItems: 'flex-start',
      flexDirection: 'row',
      gap: 12
    },
    routeText: {
      color: colors.text,
      flex: 1,
      fontSize: 14,
      fontWeight: '600',
      lineHeight: 20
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
      backgroundColor: accentColors.accentSoft,
      borderColor: accentColors.accentBorder,
      borderRadius: 16,
      borderWidth: 1,
      flexDirection: 'row',
      gap: 8,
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
    shortcutBox: {
      backgroundColor: isDark ? colors.background : '#F8FAFC',
      borderColor: colors.border,
      borderRadius: 16,
      borderWidth: 1,
      marginTop: 2,
      padding: 12
    },
    shortcutButton: {
      alignItems: 'center',
      backgroundColor: colors.card,
      borderColor: accentColors.accentBorder,
      borderRadius: 999,
      borderWidth: 1,
      flexDirection: 'row',
      gap: 6,
      paddingHorizontal: 12,
      paddingVertical: 8
    },
    shortcutRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 8,
      marginTop: 9
    },
    shortcutTitle: {
      color: colors.text,
      fontSize: 13,
      fontWeight: '900'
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

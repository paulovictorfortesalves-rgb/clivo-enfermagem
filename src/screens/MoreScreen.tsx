import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { ScreenContainer } from '../components/ScreenContainer';
import { IconThumbnail } from '../components/IconThumbnail';
import { categorySummaries, patientProfiles } from '../data/catalog';
import { getCategories } from '../services/contentService';
import {
  getAppImageIcon,
  getCategoryImageIcon,
  getPatientProfileImageIcon,
  type AppIconName
} from '../services/iconService';
import {
  colors,
  radius,
  sharedStyles,
  spacing,
  typography
} from '../theme';
import { RootStackParamList } from '../navigation/types';
import { Category } from '../types/content';

type MoreNavigation = NativeStackNavigationProp<RootStackParamList>;
type InfoCardProps = {
  icon: AppIconName;
  title: string;
  description: string;
  accent?: string;
};
type FutureItem = {
  icon: AppIconName;
  title: string;
  description: string;
};

const APP_VERSION = '1.0.0';

const infoCards: InfoCardProps[] = [
  {
    accent: colors.primaryMuted,
    description:
      'Consulta prática para estágio e plantão, com evoluções, admissões, calculadoras, escalas, protocolos e procedimentos.',
    icon: 'information-circle-outline',
    title: 'Sobre o app'
  },
  {
    accent: colors.success,
    description:
      'Os conteúdos iniciais ficam salvos no SQLite local. Favoritos, recentes e buscas também funcionam no aparelho.',
    icon: 'cloud-offline-outline',
    title: 'Modo offline'
  },
  {
    accent: colors.accentSoft,
    description:
      'As informações são apoio de consulta. Siga prescrição, protocolos institucionais e orientação da equipe responsável.',
    icon: 'document-lock-outline',
    title: 'Política de conteúdo'
  },
  {
    accent: colors.danger,
    description:
      'O Clivo Enfermagem não substitui avaliação clínica, supervisão, protocolos do serviço ou responsabilidade profissional.',
    icon: 'shield-checkmark-outline',
    title: 'Termos de uso'
  }
];

const futureItems: FutureItem[] = [
  {
    description: 'Receber novos conteúdos e revisões quando houver uma rotina de atualização.',
    icon: 'refresh-outline',
    title: 'Atualizações'
  },
  {
    description: 'Salvar favoritos e histórico para restaurar em outro aparelho futuramente.',
    icon: 'archive-outline',
    title: 'Backup'
  },
  {
    description: 'Adicionar conteúdos próprios ou pacotes validados para consulta offline.',
    icon: 'download-outline',
    title: 'Importação de conteúdo'
  },
  {
    description: 'Ajustar experiência, ordem das seções e opções de exibição.',
    icon: 'options-outline',
    title: 'Preferências'
  }
];

export function MoreScreen() {
  const navigation = useNavigation<MoreNavigation>();
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    getCategories().then(setCategories);
  }, []);

  function openCategory(categoryId: string) {
    navigation.navigate('Category', { categoryId });
  }

  function openAssistant() {
    navigation.navigate('Assistant');
  }

  function openAiSettings() {
    navigation.navigate('AiSettings');
  }

  function openPatientProfile(profileTitle: string) {
    navigation.navigate('MainTabs', {
      params: {
        initialQuery: profileTitle,
        title: profileTitle
      },
      screen: 'Buscar'
    });
  }

  return (
    <ScreenContainer scroll>
      <Text style={sharedStyles.screenTitle}>Mais</Text>
      <Text style={[sharedStyles.screenSubtitle, styles.subtitle]}>
        Informações do app, consulta offline e espaço para recursos futuros.
      </Text>

      <View style={[sharedStyles.cardElevated, styles.heroCard]}>
        <IconThumbnail
          accentColor={colors.primaryMuted}
          iconSource={getAppImageIcon('dama')}
          label="CL"
          size="lg"
        />
        <View style={styles.heroCopy}>
          <Text style={styles.heroTitle}>Clivo Enfermagem</Text>
          <Text style={styles.heroText}>
            Central de consulta rápida para estudantes, estagiários e
            profissionais de enfermagem.
          </Text>
        </View>
      </View>

      <Text style={styles.sectionLabel}>Informações</Text>
      <Pressable onPress={openAssistant} style={[sharedStyles.cardElevated, styles.assistantCard]}>
        <IconThumbnail
          accentColor={colors.accentSoft}
          iconSource={getAppImageIcon('chat')}
          label="AI"
          size="sm"
        />
        <View style={styles.assistantCopy}>
          <Text style={styles.assistantTitle}>Assistente</Text>
          <Text style={styles.assistantDescription}>
            Apoio rapido para duvidas, calculos, escalas e consulta de conteudos.
          </Text>
        </View>
        <Ionicons color={colors.muted} name="chevron-forward" size={18} />
      </Pressable>

      <Pressable onPress={openAiSettings} style={[sharedStyles.card, styles.aiSettingsCard]}>
        <View style={styles.aiSettingsIcon}>
          <Ionicons color={colors.accentSoft} name="sparkles-outline" size={19} />
        </View>
        <View style={styles.assistantCopy}>
          <Text style={styles.assistantTitle}>Configurações de IA</Text>
          <Text style={styles.assistantDescription}>
            Ative e teste o Gemini para uso experimental interno.
          </Text>
        </View>
        <Ionicons color={colors.muted} name="chevron-forward" size={18} />
      </Pressable>

      <View style={styles.infoGrid}>
        {infoCards.map((card) => (
          <InfoCard key={card.title} {...card} />
        ))}
      </View>

      <View style={styles.sectionHeaderRow}>
        <Text style={styles.sectionLabel}>Áreas disponíveis</Text>
        <Text style={styles.sectionCount}>{categories.length}</Text>
      </View>
      {categories.map((category) => (
        <Pressable
          key={category.id}
          onPress={() => openCategory(category.id)}
          style={[sharedStyles.card, styles.categoryRow]}
        >
          <IconThumbnail
            accentColor={category.color}
            iconSource={getCategoryImageIcon(category.id)}
            label={category.icon}
            size="sm"
          />
          <View style={styles.categoryCopy}>
            <Text style={styles.categoryTitle}>{category.name}</Text>
            <Text style={styles.categoryDescription}>
              {categorySummaries[category.id] ?? 'Consulta prática offline.'}
            </Text>
          </View>
          <Ionicons color={colors.muted} name="chevron-forward" size={18} />
        </Pressable>
      ))}

      <Text style={styles.sectionLabel}>Perfis de paciente</Text>
      <View style={styles.profileGrid}>
        {patientProfiles.map((profile) => (
          <Pressable
            key={profile.id}
            onPress={() => openPatientProfile(profile.title)}
            style={[sharedStyles.card, styles.profileCard]}
          >
            <View style={styles.profileTopRow}>
              <IconThumbnail
                accentColor={colors.primaryMuted}
                iconSource={getPatientProfileImageIcon(profile.id)}
                label={profile.title.slice(0, 2).toUpperCase()}
                size="sm"
              />
              <Text style={styles.profileTitle}>{profile.title}</Text>
            </View>
            <Text style={styles.profileSummary}>{profile.summary}</Text>
          </Pressable>
        ))}
      </View>

      <Text style={styles.sectionLabel}>Preparado para próximas etapas</Text>
      {futureItems.map((item) => (
        <View key={item.title} style={[sharedStyles.card, styles.futureRow]}>
          <View style={styles.futureIcon}>
            <Ionicons color={colors.primaryMuted} name={item.icon} size={20} />
          </View>
          <View style={styles.futureCopy}>
            <Text style={styles.futureTitle}>{item.title}</Text>
            <Text style={styles.futureDescription}>{item.description}</Text>
          </View>
          <View style={styles.futureBadge}>
            <Text style={styles.futureBadgeText}>Em breve</Text>
          </View>
        </View>
      ))}

      <View style={[sharedStyles.card, styles.versionCard]}>
        <Text style={styles.versionLabel}>Versão do app</Text>
        <Text style={styles.versionValue}>{APP_VERSION}</Text>
      </View>
    </ScreenContainer>
  );
}

function InfoCard({ icon, title, description, accent = colors.primaryMuted }: InfoCardProps) {
  return (
    <View style={[sharedStyles.card, styles.infoCard]}>
      <View style={[styles.infoIcon, { borderColor: accent }]}>
        <Ionicons color={accent} name={icon} size={22} />
      </View>
      <Text style={styles.infoTitle}>{title}</Text>
      <Text style={styles.infoDescription}>{description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  aiSettingsCard: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.lg
  },
  aiSettingsIcon: {
    alignItems: 'center',
    backgroundColor: colors.subtle,
    borderColor: colors.accent + '66',
    borderRadius: radius.sm,
    borderWidth: 1,
    height: 40,
    justifyContent: 'center',
    width: 40
  },
  assistantCard: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.sm
  },
  assistantCopy: {
    flex: 1
  },
  assistantDescription: {
    ...typography.body,
    color: colors.muted,
    fontSize: 13,
    marginTop: 3
  },
  assistantTitle: {
    ...typography.cardTitle,
    color: colors.text,
    fontSize: 16
  },
  categoryCopy: {
    flex: 1,
    marginLeft: spacing.md
  },
  categoryDescription: {
    ...typography.body,
    color: colors.muted,
    fontSize: 13,
    marginTop: 2
  },
  categoryRow: {
    alignItems: 'center',
    flexDirection: 'row',
    marginBottom: spacing.sm
  },
  categoryTitle: {
    ...typography.cardTitle,
    color: colors.text,
    fontSize: 15
  },
  futureBadge: {
    backgroundColor: colors.subtle,
    borderColor: colors.border,
    borderRadius: radius.sm,
    borderWidth: 1,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs
  },
  futureBadgeText: {
    ...typography.caption,
    color: colors.accentSoft
  },
  futureCopy: {
    flex: 1
  },
  futureDescription: {
    ...typography.body,
    color: colors.muted,
    fontSize: 13,
    marginTop: 3
  },
  futureIcon: {
    alignItems: 'center',
    backgroundColor: colors.subtle,
    borderColor: colors.border,
    borderRadius: radius.sm,
    borderWidth: 1,
    height: 38,
    justifyContent: 'center',
    width: 38
  },
  futureRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.sm
  },
  futureTitle: {
    ...typography.cardTitle,
    color: colors.text,
    fontSize: 15
  },
  heroCard: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.lg
  },
  heroCopy: {
    flex: 1
  },
  heroText: {
    ...typography.body,
    color: colors.muted,
    marginTop: spacing.xs
  },
  heroTitle: {
    ...typography.sectionTitle,
    color: colors.text,
    fontSize: 21
  },
  infoCard: {
    marginBottom: spacing.sm,
    width: '48%'
  },
  infoDescription: {
    ...typography.body,
    color: colors.muted,
    fontSize: 12,
    marginTop: spacing.xs
  },
  infoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm
  },
  infoIcon: {
    alignItems: 'center',
    backgroundColor: colors.subtle,
    borderRadius: radius.sm,
    borderWidth: 1,
    height: 40,
    justifyContent: 'center',
    marginBottom: spacing.sm,
    width: 40
  },
  infoTitle: {
    ...typography.cardTitle,
    color: colors.text,
    fontSize: 15
  },
  profileCard: {
    minHeight: 100,
    width: '48%'
  },
  profileGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.sm
  },
  profileSummary: {
    ...typography.body,
    color: colors.muted,
    fontSize: 12,
    marginTop: spacing.xs
  },
  profileTitle: {
    ...typography.cardTitle,
    color: colors.text,
    fontSize: 15
  },
  profileTopRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.sm
  },
  sectionCount: {
    ...typography.caption,
    color: colors.primaryMuted
  },
  sectionHeaderRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  sectionLabel: {
    ...typography.sectionTitle,
    color: colors.text,
    fontSize: 18,
    marginBottom: spacing.md,
    marginTop: spacing.lg
  },
  subtitle: {
    color: colors.muted,
    marginBottom: spacing.lg,
    marginTop: 6
  },
  versionCard: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.md
  },
  versionLabel: {
    ...typography.cardTitle,
    color: colors.text,
    fontSize: 15
  },
  versionValue: {
    ...typography.caption,
    color: colors.accentSoft
  }
});

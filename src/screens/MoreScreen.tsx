import { useEffect, useState, useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { IconThumbnail } from '../components/IconThumbnail';
import { ScreenContainer } from '../components/ScreenContainer';
import { categorySummaries, patientProfiles } from '../data/catalog';
import { getCategories } from '../services/contentService';
import {
  getCategoryIcon,
  getPatientProfileImageIcon
} from '../services/iconService';
import { sharedStyles, spacing, typography, useAppTheme, type AppThemeColors } from '../theme';
import { lightShadow, darkShadow } from '../theme/lightTheme';
import { RootStackParamList } from '../navigation/types';
import { areaIcons } from '../assets/icons/areas/areaIcons';
import { Category } from '../types/content';

type MoreNavigation = NativeStackNavigationProp<RootStackParamList>;

export function MoreScreen() {
  const navigation = useNavigation<MoreNavigation>();
  const { colors, isDark } = useAppTheme();
  const styles = useMemo(() => getStyles(colors, isDark), [colors, isDark]);
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    getCategories().then(setCategories);
  }, []);

  function openCategory(categoryId: string) {
    navigation.navigate('Category', { categoryId });
  }

  function openSettings() {
    navigation.navigate('Settings');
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
      <View style={styles.headerRow}>
        <View style={styles.headerCopy}>
          <Text style={[sharedStyles.screenTitle, { color: colors.text }]}>Mais</Text>
          <Text style={[sharedStyles.screenSubtitle, styles.subtitle, { color: colors.textSecondary }]}>
            Explore áreas e perfis de paciente.
          </Text>
        </View>
        <Pressable
          accessibilityLabel="Abrir configurações"
          onPress={openSettings}
          style={({ pressed }) => [
            styles.settingsButton,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
              shadowOpacity: isDark ? 0 : 0.05
            },
            pressed && styles.pressed
          ]}
        >
          <Ionicons color={colors.text} name="settings-outline" size={22} />
        </Pressable>
      </View>

      <View style={styles.sectionHeaderRow}>
        <Text style={[styles.sectionLabel, { color: colors.text }]}>Áreas disponíveis</Text>
        <Text style={[styles.sectionCount, { color: colors.primary }]}>{categories.length}</Text>
      </View>

      {categories.map((category) => (
        <Pressable
          key={category.id}
          onPress={() => openCategory(category.id)}
          style={({ pressed }) => [
            sharedStyles.card,
            styles.categoryRow,
            { backgroundColor: colors.card, borderColor: colors.border },
            pressed && styles.pressed
          ]}
        >
          <IconThumbnail
            accentColor={category.color}
            iconName={!areaIcons[category.id] ? getCategoryIcon(category.id) : undefined}
            iconSource={areaIcons[category.id]}
            applyTintColor={false}
            label={category.icon}
            size="sm"
          />
          <View style={styles.categoryCopy}>
            <Text style={[styles.categoryTitle, { color: colors.text }]}>{category.name}</Text>
            <Text style={[styles.categoryDescription, { color: colors.textSecondary }]}>
              {categorySummaries[category.id] ?? 'Consulta prática offline.'}
            </Text>
          </View>
          <Ionicons color={colors.muted} name="chevron-forward" size={18} />
        </Pressable>
      ))}

      <Text style={[styles.sectionLabel, { color: colors.text }]}>Perfis de paciente</Text>
      <View style={styles.profileGrid}>
        {patientProfiles.map((profile) => (
          <Pressable
            key={profile.id}
            onPress={() => openPatientProfile(profile.title)}
            style={({ pressed }) => [
              sharedStyles.card,
              styles.profileCard,
              { backgroundColor: colors.card, borderColor: colors.border },
              pressed && styles.pressed
            ]}
          >
            <View style={styles.profileTopRow}>
              <IconThumbnail
                accentColor={colors.patientProfileIcon}
                iconSource={getPatientProfileImageIcon(profile.id)}
                applyTintColor={false}
                label={profile.title.slice(0, 2).toUpperCase()}
                size="sm"
              />
              <Text style={[styles.profileTitle, { color: colors.text }]}>{profile.title}</Text>
            </View>
            <Text style={[styles.profileSummary, { color: colors.textSecondary }]}>{profile.summary}</Text>
          </Pressable>
        ))}
      </View>
    </ScreenContainer>
  );
}

function getStyles(colors: AppThemeColors, isDark: boolean) {
  return StyleSheet.create({
    categoryCopy: {
      flex: 1,
      marginLeft: spacing.md
    },
    categoryDescription: {
      ...typography.body,
      color: colors.textSecondary,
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
    headerCopy: {
      flex: 1,
      paddingRight: spacing.md
    },
    headerRow: {
      alignItems: 'flex-start',
      flexDirection: 'row',
      justifyContent: 'space-between'
    },
    pressed: {
      opacity: 0.84,
      transform: [{ scale: 0.99 }]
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
      color: colors.textSecondary,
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
      color: colors.primary
    },
    sectionHeaderRow: {
      alignItems: 'center',
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: spacing.lg
    },
    sectionLabel: {
      ...typography.sectionTitle,
      color: colors.text,
      fontSize: 18,
      marginBottom: spacing.md,
      marginTop: spacing.lg
    },
    settingsButton: {
      alignItems: 'center',
      backgroundColor: colors.card,
      borderColor: colors.border,
      borderRadius: 16,
      borderWidth: 1,
      height: 46,
      justifyContent: 'center',
      width: 46,
      ...(isDark ? darkShadow : lightShadow)
    },
    subtitle: {
      color: colors.textSecondary,
      marginTop: 6
    }
  });
}

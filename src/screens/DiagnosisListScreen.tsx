import React, { useMemo } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Pressable
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { ScreenContainer } from '../components/ScreenContainer';
import {
  nursingClinicalProblems,
  clinicalSystemsList,
  NursingClinicalProblem
} from '../data/diagnosisData';
import { RootStackParamList } from '../navigation/types';
import {
  radius,
  spacing,
  useAppTheme,
  type AppThemeColors
} from '../theme';

type DiagnosisListRouteProp = RouteProp<RootStackParamList, 'DiagnosisList'>;
type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export function DiagnosisListScreen() {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<DiagnosisListRouteProp>();
  const { systemName } = route.params;
  const { colors, isDark } = useAppTheme();
  const styles = getStyles(colors, isDark);

  // Find system metadata
  const systemInfo = useMemo(() => {
    return clinicalSystemsList.find((s) => s.name === systemName);
  }, [systemName]);

  // Filter problems under this system
  const systemProblems = useMemo(() => {
    return nursingClinicalProblems.filter((p) => p.system === systemName);
  }, [systemName]);

  // Map custom icons to Ionicons names
  const sysIcons: Record<string, string> = {
    lungs: 'body-outline',
    heart: 'heart-outline',
    brain: 'skull-outline',
    restaurant: 'restaurant-outline',
    water: 'water-outline',
    shield: 'shield-outline',
    flash: 'flash-outline',
    flame: 'flame-outline',
    'alert-circle': 'alert-circle-outline',
    people: 'people-outline'
  };
  const iconName = systemInfo ? (sysIcons[systemInfo.icon] || 'folder-open-outline') : 'folder-open-outline';

  // System color accent (adapt for dark theme)
  const systemAccentColor = useMemo(() => {
    if (isDark) return colors.success; // Use green theme-matching color in dark mode
    return systemInfo?.color || colors.primary;
  }, [isDark, systemInfo, colors]);

  function handleOpenProblem(problemId: string) {
    navigation.navigate('DiagnosisDetail', { problemId });
  }

  return (
    <View style={styles.root}>
      {/* ── Header ── */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Pressable
            accessibilityLabel="Voltar"
            hitSlop={12}
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <Ionicons color={colors.text} name="arrow-back-outline" size={24} />
          </Pressable>
          <View style={styles.titleWrapper}>
            <Text style={[styles.headerTitle, { color: colors.text }]}>
              {systemName}
            </Text>
            <Text style={[styles.headerSubtitle, { color: colors.textSecondary }]}>
              {systemProblems.length} {systemProblems.length === 1 ? 'problema disponível' : 'problemas disponíveis'}
            </Text>
          </View>
        </View>

        <View
          style={[
            styles.headerIcon,
            {
              backgroundColor: isDark
                ? 'rgba(16, 185, 129, 0.12)'
                : systemInfo?.bgColor || '#E6F4EA'
            }
          ]}
        >
          <Ionicons color={systemAccentColor} name={iconName as any} size={24} />
        </View>
      </View>

      <ScreenContainer scroll>
        <View style={styles.listWrapper}>
          {systemProblems.length > 0 ? (
            systemProblems.map((problem) => {
              const diagnosesList = problem.possibleNursingDiagnoses
                .slice(0, 2)
                .map((d) => d.name)
                .join(', ');

              return (
                <Pressable
                  key={problem.id}
                  onPress={() => handleOpenProblem(problem.id)}
                  style={({ pressed }) => [
                    styles.problemCard,
                    {
                      backgroundColor: colors.card,
                      borderColor: colors.border
                    },
                    pressed && styles.cardPressed
                  ]}
                >
                  <View style={styles.cardHeader}>
                    <Text style={[styles.problemTitle, { color: colors.text }]}>
                      {problem.title}
                    </Text>
                    <Ionicons
                      color={colors.muted}
                      name="chevron-forward"
                      size={18}
                    />
                  </View>

                  <Text
                    numberOfLines={2}
                    style={[styles.problemDesc, { color: colors.textSecondary }]}
                  >
                    {problem.shortDescription}
                  </Text>

                  {diagnosesList.length > 0 && (
                    <View style={styles.diagnosesPreview}>
                      <Ionicons
                        color={colors.success}
                        name="git-branch-outline"
                        size={12}
                        style={styles.diagIcon}
                      />
                      <Text
                        numberOfLines={1}
                        style={[
                          styles.diagnosesText,
                          { color: colors.textSecondary }
                        ]}
                      >
                        Diag.: {diagnosesList}
                      </Text>
                    </View>
                  )}

                  {/* Tags */}
                  <View style={styles.tagsRow}>
                    {problem.tags.slice(0, 4).map((tag, idx) => (
                      <View
                        key={idx}
                        style={[
                          styles.tagChip,
                          {
                            backgroundColor: isDark
                              ? 'rgba(255, 255, 255, 0.05)'
                              : '#F1F5F9'
                          }
                        ]}
                      >
                        <Text
                          style={[
                            styles.tagChipText,
                            { color: colors.textSecondary }
                          ]}
                        >
                          {tag}
                        </Text>
                      </View>
                    ))}
                  </View>
                </Pressable>
              );
            })
          ) : (
            <View
              style={[
                styles.emptyState,
                { backgroundColor: colors.card, borderColor: colors.border }
              ]}
            >
              <Ionicons
                color={colors.muted}
                name="alert-circle-outline"
                size={40}
              />
              <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
                Nenhum problema cadastrado para este sistema.
              </Text>
            </View>
          )}
        </View>
      </ScreenContainer>
    </View>
  );
}

const getStyles = (colors: AppThemeColors, isDark: boolean) =>
  StyleSheet.create({
    root: {
      flex: 1,
      backgroundColor: colors.background
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: spacing.md,
      paddingTop: 16,
      paddingBottom: 12,
      borderBottomWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.background
    },
    headerLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      flex: 1
    },
    backButton: {
      padding: 4,
      borderRadius: 8
    },
    titleWrapper: {
      flex: 1
    },
    headerTitle: {
      fontSize: 18,
      fontWeight: '900',
      letterSpacing: -0.2
    },
    headerSubtitle: {
      fontSize: 12,
      marginTop: 2
    },
    headerIcon: {
      padding: 8,
      borderRadius: 12,
      alignItems: 'center',
      justifyContent: 'center'
    },
    container: {
      flex: 1
    },
    listWrapper: {
      paddingHorizontal: spacing.md,
      paddingTop: spacing.md,
      paddingBottom: 32
    },
    problemCard: {
      borderRadius: radius.md,
      borderWidth: 1,
      padding: 16,
      marginBottom: 10,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 2,
      elevation: 1
    },
    cardHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 6
    },
    problemTitle: {
      fontSize: 16,
      fontWeight: '800',
      letterSpacing: -0.1,
      flex: 1,
      marginRight: 8
    },
    problemDesc: {
      fontSize: 13,
      lineHeight: 18,
      marginBottom: 10
    },
    diagnosesPreview: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 12,
      backgroundColor: isDark ? 'rgba(255, 255, 255, 0.03)' : '#F8FAFC',
      paddingHorizontal: 8,
      paddingVertical: 5,
      borderRadius: 6
    },
    diagIcon: {
      marginRight: 6
    },
    diagnosesText: {
      fontSize: 11,
      flex: 1
    },
    tagsRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 6
    },
    tagChip: {
      paddingHorizontal: 8,
      paddingVertical: 3,
      borderRadius: 6
    },
    tagChipText: {
      fontSize: 10,
      fontWeight: '700'
    },
    cardPressed: {
      opacity: 0.8,
      transform: [{ scale: 0.99 }]
    },
    emptyState: {
      alignItems: 'center',
      justifyContent: 'center',
      padding: 32,
      borderRadius: radius.md,
      borderWidth: 1,
      marginTop: 20
    },
    emptyText: {
      fontSize: 14,
      textAlign: 'center',
      marginTop: 10
    }
  });

import React, { useMemo, useState } from 'react';
import {
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { ScreenContainer } from '../components/ScreenContainer';
import { SearchBar } from '../components/SearchBar';
import {
  clinicalSystemsList,
  nursingClinicalProblems,
  NursingClinicalProblem
} from '../data/diagnosisData';
import { RootStackParamList } from '../navigation/types';
import {
  radius,
  spacing,
  typography,
  useAppTheme,
  type AppThemeColors
} from '../theme';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Category'>;

// 12 popular problems list requested by user
const POPULAR_PROBLEMS_IDS = [
  'dispneia',
  'dor-aguda',
  'hipertermia-febre', // febre
  'hiperglicemia',
  'hipoglicemia',
  'risco-queda',
  'risco-infeccao',
  'lesao-por-pressao',
  'nauseas-vomitos',
  'confusao-mental',
  'edema',
  'integridade-pele-prejudicada' // let's use this as proxy for déficit de autocuidado or similar
];

export function DiagnosisHomeScreen({ category }: { category: any }) {
  const navigation = useNavigation<NavigationProp>();
  const { colors, isDark } = useAppTheme();
  const styles = getStyles(colors, isDark);
  
  const { width: screenWidth } = useWindowDimensions();
  const systemCardWidth = useMemo(() => {
    // 40 for ScreenContainer horizontal padding (20 on each side)
    // spacing.md * 2 (16 on each side) for marginHorizontal on systemsSection
    // 10 for the gap between columns
    return (screenWidth - 40 - (spacing.md * 2) - 10) / 2;
  }, [screenWidth]);

  const [query, setQuery] = useState('');

  // Normalize search query
  const normalizedQuery = useMemo(() => {
    return query
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim();
  }, [query]);

  // Handle search filtration across problems
  const filteredProblems = useMemo(() => {
    if (!normalizedQuery) return [];

    return nursingClinicalProblems.filter((p) => {
      const matchTitle = p.title
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .includes(normalizedQuery);

      const matchSystem = p.system
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .includes(normalizedQuery);

      const matchTags = p.tags.some((tag) =>
        tag
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .toLowerCase()
          .includes(normalizedQuery)
      );

      const matchDiagnoses = p.possibleNursingDiagnoses.some((d) =>
        d.name
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .toLowerCase()
          .includes(normalizedQuery)
      );

      return matchTitle || matchSystem || matchTags || matchDiagnoses;
    });
  }, [normalizedQuery]);

  // Fetch popular problems
  const popularProblems = useMemo(() => {
    return nursingClinicalProblems.filter((p) =>
      POPULAR_PROBLEMS_IDS.includes(p.id)
    );
  }, []);

  function handleOpenProblem(problemId: string) {
    navigation.navigate('DiagnosisDetail', { problemId });
  }

  function handleOpenSystem(systemName: string) {
    navigation.navigate('DiagnosisList', { systemName });
  }

  function handleGoBack() {
    navigation.goBack();
  }

  return (
    <View style={styles.root}>
      {/* ── Header ── */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Pressable
            accessibilityLabel="Voltar"
            hitSlop={8}
            onPress={handleGoBack}
            style={styles.backButton}
          >
            <Ionicons color={colors.text} name="arrow-back-outline" size={24} />
          </Pressable>
          <View style={styles.titleWrapper}>
            <Text style={[styles.headerTitle, { color: colors.text }]}>
              Diagnósticos e Condutas
            </Text>
            <Text style={[styles.headerSubtitle, { color: colors.textSecondary }]}>
              Raciocínio clínico rápido para enfermagem
            </Text>
          </View>
        </View>

        <View style={styles.headerIcon}>
          <Ionicons color={colors.success} name="pulse" size={28} />
        </View>
      </View>

      <ScreenContainer scroll>
        {/* ── Search Bar ── */}
        <View style={styles.searchSection}>
          <SearchBar
            compact
            onChangeText={setQuery}
            placeholder="Buscar problema, sintoma ou diagnóstico..."
            value={query}
          />
        </View>

        {query.length > 0 ? (
          /* ── Search Results List ── */
          <View style={styles.resultsBlock}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Resultados da busca ({filteredProblems.length})
            </Text>

            {filteredProblems.length > 0 ? (
              filteredProblems.map((problem) => (
                <Pressable
                  key={problem.id}
                  onPress={() => handleOpenProblem(problem.id)}
                  style={({ pressed }) => [
                    styles.problemRow,
                    { backgroundColor: colors.card, borderColor: colors.border },
                    pressed && styles.rowPressed
                  ]}
                >
                  <View style={styles.rowLeft}>
                    <View
                      style={[
                        styles.bulletDot,
                        { backgroundColor: colors.success }
                      ]}
                    />
                    <View style={styles.rowMainCopy}>
                      <Text style={[styles.rowTitle, { color: colors.text }]}>
                        {problem.title}
                      </Text>
                      <Text
                        style={[
                          styles.rowSubtitle,
                          { color: colors.textSecondary }
                        ]}
                      >
                        {problem.system}
                      </Text>
                    </View>
                  </View>
                  <Ionicons
                    color={colors.muted}
                    name="chevron-forward"
                    size={20}
                  />
                </Pressable>
              ))
            ) : (
              <View
                style={[
                  styles.emptyCard,
                  { backgroundColor: colors.card, borderColor: colors.border }
                ]}
              >
                <Ionicons
                  color={colors.muted}
                  name="search-outline"
                  size={36}
                />
                <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
                  Nenhum problema ou diagnóstico encontrado para "{query}".
                </Text>
              </View>
            )}
          </View>
        ) : (
          /* ── Default Dashboard ── */
          <>
            {/* ── Hero Card ── */}
            <View style={styles.heroCard}>
              <View style={styles.heroContent}>
                <View style={styles.heroCopy}>
                  <Text style={styles.heroTitle}>Observe. Interprete. Aja.</Text>
                  <Text style={styles.heroBody}>
                    Encontre rapidamente possíveis diagnósticos de enfermagem, condutas rápidas e sinais de alerta.
                  </Text>
                </View>
                <View style={styles.heroIconBox}>
                  <Ionicons color="#FFFFFF" name="checkbox-outline" size={44} />
                </View>
              </View>
              <View style={styles.heroFooter}>
                <Ionicons
                  color="rgba(255, 255, 255, 0.7)"
                  name="information-circle-outline"
                  size={14}
                />
                <Text style={styles.heroFooterText}>
                  Conteúdo educativo baseado em raciocínio clínico e boas práticas.
                </Text>
              </View>
            </View>

            {/* ── Acesso Rápido (Clinical Systems Grid) ── */}
            <View style={styles.systemsSection}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>
                Sistemas Clínicos
              </Text>
              <View style={styles.systemsGrid}>
                {clinicalSystemsList.map((sys) => {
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
                  const iconName = sysIcons[sys.icon] || 'folder-open-outline';

                  // Calculate actual problems under this system
                  const sysProblemCount = nursingClinicalProblems.filter(
                    (p) => p.system === sys.name
                  ).length;

                  return (
                    <Pressable
                      key={sys.name}
                      onPress={() => handleOpenSystem(sys.name)}
                      style={({ pressed }) => [
                        styles.systemCard,
                        {
                          width: systemCardWidth,
                          backgroundColor: isDark ? colors.card : '#FFFFFF',
                          borderColor: colors.border
                        },
                        pressed && styles.cardPressed
                      ]}
                    >
                      <View style={styles.sysCardHeader}>
                        <View
                          style={[
                            styles.sysIconCircle,
                            {
                              backgroundColor: isDark
                                ? 'rgba(16, 185, 129, 0.1)'
                                : sys.bgColor
                            }
                          ]}
                        >
                          <Ionicons
                            color={isDark ? colors.success : sys.color}
                            name={iconName as any}
                            size={20}
                          />
                        </View>
                        <Ionicons
                          color={colors.muted}
                          name="chevron-forward"
                          size={15}
                        />
                      </View>

                      <View style={styles.sysCardBody}>
                        <Text
                          numberOfLines={1}
                          style={[styles.sysName, { color: colors.text }]}
                        >
                          {sys.name}
                        </Text>
                        <Text
                          style={[
                            styles.sysCount,
                            { color: colors.textSecondary }
                          ]}
                        >
                          {sysProblemCount}{' '}
                          {sysProblemCount === 1 ? 'problema' : 'problemas'}
                        </Text>
                      </View>
                    </Pressable>
                  );
                })}
              </View>
            </View>

            {/* ── Problemas Mais Consultados ── */}
            <View style={styles.popularSection}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>
                Problemas Mais Consultados
              </Text>

              {popularProblems.map((problem) => {
                const diagnosesList = problem.possibleNursingDiagnoses
                  .slice(0, 2)
                  .map((d) => d.name)
                  .join(', ');

                return (
                  <Pressable
                    key={problem.id}
                    onPress={() => handleOpenProblem(problem.id)}
                    style={({ pressed }) => [
                      styles.popularRow,
                      {
                        backgroundColor: colors.card,
                        borderColor: colors.border
                      },
                      pressed && styles.rowPressed
                    ]}
                  >
                    <View style={styles.popularRowLeft}>
                      <View style={styles.popularRowMeta}>
                        <Text
                          style={[
                            styles.popularRowTitle,
                            { color: colors.text }
                          ]}
                        >
                          {problem.title}
                        </Text>
                        <View
                          style={[
                            styles.systemChip,
                            {
                              backgroundColor: isDark
                                ? 'rgba(16, 185, 129, 0.15)'
                                : '#E6F4EA'
                            }
                          ]}
                        >
                          <Text
                            style={[
                              styles.systemChipText,
                              { color: colors.success }
                            ]}
                          >
                            {problem.system}
                          </Text>
                        </View>
                      </View>

                      {diagnosesList.length > 0 && (
                        <Text
                          numberOfLines={1}
                          style={[
                            styles.popularRowDiagnoses,
                            { color: colors.textSecondary }
                          ]}
                        >
                          Possíveis diag.: {diagnosesList}
                        </Text>
                      )}

                      <View style={styles.popularTagsRow}>
                        {problem.tags.slice(0, 3).map((tag, idx) => (
                          <View
                            key={idx}
                            style={[
                              styles.popularTag,
                              {
                                backgroundColor: isDark
                                  ? 'rgba(255, 255, 255, 0.05)'
                                  : '#F1F5F9'
                              }
                            ]}
                          >
                            <Text
                              style={[
                                styles.popularTagText,
                                { color: colors.textSecondary }
                              ]}
                            >
                              {tag}
                            </Text>
                          </View>
                        ))}
                      </View>
                    </View>

                    <Ionicons
                      color={colors.muted}
                      name="chevron-forward"
                      size={20}
                    />
                  </Pressable>
                );
              })}
            </View>
          </>
        )}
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
      padding: 6,
      backgroundColor: isDark ? 'rgba(16, 185, 129, 0.12)' : '#E6F4EA',
      borderRadius: 12,
      alignItems: 'center',
      justifyContent: 'center'
    },
    container: {
      flex: 1
    },
    searchSection: {
      marginHorizontal: spacing.md,
      marginTop: spacing.md,
      marginBottom: spacing.xs
    },
    resultsBlock: {
      marginHorizontal: spacing.md,
      marginTop: spacing.md
    },
    sectionTitle: {
      fontSize: 16,
      fontWeight: '800',
      marginBottom: spacing.md,
      marginTop: spacing.sm,
      letterSpacing: -0.1
    },
    problemRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: 14,
      borderRadius: radius.md,
      borderWidth: 1,
      marginBottom: 8
    },
    rowLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      flex: 1
    },
    bulletDot: {
      width: 8,
      height: 8,
      borderRadius: 4
    },
    rowMainCopy: {
      flex: 1
    },
    rowTitle: {
      fontSize: 14,
      fontWeight: '700'
    },
    rowSubtitle: {
      fontSize: 11,
      marginTop: 2
    },
    rowPressed: {
      opacity: 0.78,
      transform: [{ scale: 0.99 }]
    },
    emptyCard: {
      alignItems: 'center',
      justifyContent: 'center',
      padding: 24,
      borderRadius: radius.md,
      borderWidth: 1,
      marginTop: spacing.md
    },
    emptyText: {
      fontSize: 14,
      textAlign: 'center',
      marginTop: spacing.sm,
      lineHeight: 20
    },
    heroCard: {
      marginHorizontal: spacing.md,
      marginTop: spacing.md,
      borderRadius: radius.lg,
      padding: 16,
      backgroundColor: isDark ? '#064E3B' : '#0F766E', // rich dark green-teal
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 10,
      elevation: 4
    },
    heroContent: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 16
    },
    heroCopy: {
      flex: 1
    },
    heroTitle: {
      color: '#FFFFFF',
      fontSize: 20,
      fontWeight: '900',
      letterSpacing: -0.3
    },
    heroBody: {
      color: 'rgba(255, 255, 255, 0.88)',
      fontSize: 13,
      marginTop: 6,
      lineHeight: 18
    },
    heroIconBox: {
      width: 58,
      height: 58,
      borderRadius: 16,
      backgroundColor: 'rgba(255, 255, 255, 0.12)',
      alignItems: 'center',
      justifyContent: 'center'
    },
    heroFooter: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      borderTopWidth: 1,
      borderTopColor: 'rgba(255, 255, 255, 0.15)',
      marginTop: 14,
      paddingTop: 10
    },
    heroFooterText: {
      color: 'rgba(255, 255, 255, 0.7)',
      fontSize: 11,
      flex: 1
    },
    systemsSection: {
      marginHorizontal: spacing.md,
      marginTop: spacing.lg
    },
    systemsGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 10
    },
    systemCard: {
      borderRadius: radius.md,
      borderWidth: 1,
      padding: 12,
      justifyContent: 'space-between',
      height: 94
    },
    sysCardHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between'
    },
    sysIconCircle: {
      width: 32,
      height: 32,
      borderRadius: 10,
      alignItems: 'center',
      justifyContent: 'center'
    },
    sysCardBody: {
      marginTop: 8
    },
    sysName: {
      fontSize: 13,
      fontWeight: '800',
      letterSpacing: -0.1
    },
    sysCount: {
      fontSize: 11,
      marginTop: 2
    },
    cardPressed: {
      opacity: 0.75,
      transform: [{ scale: 0.98 }]
    },
    popularSection: {
      marginHorizontal: spacing.md,
      marginTop: spacing.lg,
      marginBottom: 32
    },
    popularRow: {
      borderRadius: radius.md,
      borderWidth: 1,
      padding: 14,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 8
    },
    popularRowLeft: {
      flex: 1,
      marginRight: 12
    },
    popularRowMeta: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      flexWrap: 'wrap'
    },
    popularRowTitle: {
      fontSize: 15,
      fontWeight: '800'
    },
    systemChip: {
      paddingHorizontal: 8,
      paddingVertical: 3,
      borderRadius: 8
    },
    systemChipText: {
      fontSize: 10,
      fontWeight: '800'
    },
    popularRowDiagnoses: {
      fontSize: 12,
      marginTop: 5,
      lineHeight: 16
    },
    popularTagsRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      marginTop: 8
    },
    popularTag: {
      paddingHorizontal: 8,
      paddingVertical: 3,
      borderRadius: 6
    },
    popularTagText: {
      fontSize: 10,
      fontWeight: '700'
    }
  });

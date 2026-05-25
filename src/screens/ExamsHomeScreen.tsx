import React, { useState, useMemo } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Pressable,
  TextInput,
  Dimensions,
  Platform
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { LinearGradient } from 'expo-linear-gradient';

import { useAppTheme } from '../theme';
import { RootStackParamList } from '../navigation/types';
import { Category } from '../types/content';
import { examsData, examCategories, ExamItem } from '../data/examsData';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// Hook to get exam-specific colors according to guidelines
export function useExamsTheme() {
  const { isDark } = useAppTheme();
  
  return useMemo(() => {
    if (isDark) {
      return {
        bg: '#050B12',
        card: '#0B1620',
        cardSec: '#101923',
        border: 'rgba(148, 163, 184, 0.14)',
        borderActive: 'rgba(20, 184, 166, 0.35)',
        text: '#F8FAFC',
        textSec: '#94A3B8',
        teal: '#14B8A6',
        red: '#F87171',
        blue: '#60A5FA',
        yellow: '#FBBF24',
        purple: '#A78BFA',
        green: '#34D399',
        heroGradient: ['#0B1620', '#082B2B'] as [string, string],
        inputBg: '#101923',
      };
    } else {
      return {
        bg: '#F8FAFC',
        card: '#FFFFFF',
        cardSec: '#F1F5F9',
        border: '#E2E8F0',
        borderActive: '#CCFBF1',
        text: '#0F172A',
        textSec: '#64748B',
        teal: '#0F766E',
        red: '#DC2626',
        blue: '#2563EB',
        yellow: '#D97706',
        purple: '#7C3AED',
        green: '#059669',
        heroGradient: ['#FFFFFF', '#ECFDF5'] as [string, string],
        inputBg: '#FFFFFF',
      };
    }
  }, [isDark]);
}

interface ExamsHomeScreenProps {
  category: Category;
}

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Category'>;

export function ExamsHomeScreen({ category }: ExamsHomeScreenProps) {
  const navigation = useNavigation<NavigationProp>();
  const examsTheme = useExamsTheme();
  const { isDark } = useAppTheme();

  const [searchQuery, setSearchQuery] = useState('');
  const [activeShortcutTab, setActiveShortcutTab] = useState<'laboratoriais' | 'gasometria' | 'criticos' | 'imagem'>('laboratoriais');

  // Filter exams based on query
  const filteredExams = useMemo(() => {
    if (!searchQuery) return [];
    const normQuery = searchQuery.toLowerCase().trim();
    return examsData.filter(exam => 
      exam.name.toLowerCase().includes(normQuery) ||
      exam.abbreviation.toLowerCase().includes(normQuery) ||
      exam.category.toLowerCase().includes(normQuery) ||
      exam.shortDescription.toLowerCase().includes(normQuery) ||
      (exam.whatIs && exam.whatIs.toLowerCase().includes(normQuery))
    );
  }, [searchQuery]);

  // Navigate to list or detail
  const handleExamPress = (examId: string) => {
    navigation.navigate('ExamDetail', { examId });
  };

  const handleCategoryPress = (catId: string) => {
    if (catId === 'imagem') {
      // Inactive / Coming soon
      alert('Guia de Exames de Imagem (Fase 2) estará disponível em breve!');
      return;
    }
    navigation.navigate('ExamsList', { categoryId: catId });
  };

  return (
    <View style={[styles.container, { backgroundColor: examsTheme.bg }]}>
      {/* Search Header Overlay */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* 1. Header */}
        <View style={styles.headerRow}>
          <View style={styles.headerTexts}>
            <Text style={[styles.headerTitle, { color: examsTheme.text }]}>Exames</Text>
            <Text style={[styles.headerSubtitle, { color: examsTheme.textSec }]}>
              Guias rápidos para entender resultados, valores de referência e cuidados.
            </Text>
          </View>
          <View style={[styles.headerIconCircle, { backgroundColor: isDark ? '#0B1620' : '#E2E8F0' }]}>
            <Ionicons name="flask" size={24} color={examsTheme.teal} />
          </View>
        </View>

        {/* 2. Barra de busca */}
        <View style={styles.searchContainer}>
          <View style={[
            styles.searchBar, 
            { 
              backgroundColor: examsTheme.inputBg,
              borderColor: searchQuery ? examsTheme.teal : examsTheme.border
            }
          ]}>
            <Ionicons name="search-outline" size={20} color={examsTheme.textSec} style={styles.searchIcon} />
            <TextInput
              placeholder="Buscar exame, marcador, sigla..."
              placeholderTextColor={examsTheme.textSec}
              value={searchQuery}
              onChangeText={setSearchQuery}
              style={[styles.searchInput, { color: examsTheme.text }]}
              autoCorrect={false}
            />
            {searchQuery.length > 0 && (
              <Pressable onPress={() => setSearchQuery('')} hitSlop={10}>
                <Ionicons name="close-circle" size={18} color={examsTheme.textSec} />
              </Pressable>
            )}
            <Ionicons name="options-outline" size={20} color={examsTheme.textSec} style={styles.filterIcon} />
          </View>
        </View>

        {/* Search Results Display */}
        {searchQuery.length > 0 ? (
          <View style={[styles.searchResultsContainer, { backgroundColor: examsTheme.card, borderColor: examsTheme.border }]}>
            <Text style={[styles.resultsHeader, { color: examsTheme.textSec }]}>
              Resultados da busca ({filteredExams.length})
            </Text>
            {filteredExams.length > 0 ? (
              filteredExams.map((exam) => (
                <Pressable
                  key={exam.id}
                  onPress={() => handleExamPress(exam.id)}
                  style={({ pressed }) => [
                    styles.resultRow,
                    { borderColor: examsTheme.border },
                    pressed && { backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.02)' }
                  ]}
                >
                  <View style={[styles.resultSiglaCircle, { backgroundColor: examsTheme.teal + '22' }]}>
                    <Text style={[styles.resultSiglaText, { color: examsTheme.teal }]}>
                      {exam.abbreviation.substring(0, 3)}
                    </Text>
                  </View>
                  <View style={styles.resultInfo}>
                    <Text style={[styles.resultName, { color: examsTheme.text }]}>{exam.name}</Text>
                    <Text numberOfLines={1} style={[styles.resultDesc, { color: examsTheme.textSec }]}>
                      {exam.shortDescription}
                    </Text>
                  </View>
                  <Ionicons name="chevron-forward" size={18} color={examsTheme.textSec} />
                </Pressable>
              ))
            ) : (
              <View style={styles.noResults}>
                <Ionicons name="search-outline" size={32} color={examsTheme.textSec} />
                <Text style={[styles.noResultsText, { color: examsTheme.textSec }]}>
                  Nenhum exame encontrado.
                </Text>
              </View>
            )}
            <Pressable 
              onPress={() => setSearchQuery('')}
              style={[styles.clearSearchBtn, { backgroundColor: examsTheme.cardSec }]}
            >
              <Text style={{ color: examsTheme.teal, fontWeight: '700', fontSize: 13 }}>Limpar busca</Text>
            </Pressable>
          </View>
        ) : (
          <>
            {/* 3. Card do topo (Hero Card) */}
            <Pressable>
              <LinearGradient
                colors={examsTheme.heroGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={[
                  styles.heroCard,
                  { borderColor: isDark ? 'rgba(20, 184, 166, 0.25)' : '#CCFBF1' }
                ]}
              >
                {/* SVG/Vector Illustration of Tubes in Rack */}
                <View style={styles.heroLeft}>
                  <View style={styles.tubeRack}>
                    {/* Rack Structure */}
                    <View style={[styles.rackTop, { backgroundColor: examsTheme.teal + '66' }]} />
                    <View style={styles.tubesRow}>
                      {/* Tube 1 (Purple - Hormones) */}
                      <View style={styles.tubeWrapper}>
                        <View style={[styles.tubeCap, { backgroundColor: '#A78BFA' }]} />
                        <View style={[styles.tubeGlass, { borderColor: examsTheme.textSec + '33' }]}>
                          <View style={[styles.tubeLiquid, { height: 25, backgroundColor: '#A78BFA99', bottom: 2 }]} />
                        </View>
                      </View>
                      {/* Tube 2 (Teal - Bioquímica) */}
                      <View style={styles.tubeWrapper}>
                        <View style={[styles.tubeCap, { backgroundColor: '#14B8A6' }]} />
                        <View style={[styles.tubeGlass, { borderColor: examsTheme.textSec + '33' }]}>
                          <View style={[styles.tubeLiquid, { height: 35, backgroundColor: '#14B8A699', bottom: 2 }]} />
                        </View>
                      </View>
                      {/* Tube 3 (Red - Hematologia) */}
                      <View style={styles.tubeWrapper}>
                        <View style={[styles.tubeCap, { backgroundColor: '#F87171' }]} />
                        <View style={[styles.tubeGlass, { borderColor: examsTheme.textSec + '33' }]}>
                          <View style={[styles.tubeLiquid, { height: 18, backgroundColor: '#F8717199', bottom: 2 }]} />
                        </View>
                      </View>
                    </View>
                    <View style={[styles.rackBottom, { backgroundColor: examsTheme.teal + '66' }]} />
                  </View>
                </View>

                {/* Hero Right Content */}
                <View style={styles.heroRight}>
                  <Text style={[styles.heroHeading, { color: examsTheme.text }]}>Consulte. Entenda. Aja.</Text>
                  <Text style={[styles.heroBody, { color: examsTheme.textSec }]}>
                    Informação rápida e confiável para apoiar sua prática de enfermagem.
                  </Text>
                  
                  {/* Hero Footer */}
                  <View style={styles.heroFooter}>
                    <Text style={[styles.heroFooterText, { color: examsTheme.textSec }]}>
                      Conteúdo baseado em protocolos atualizados e fontes oficiais.
                    </Text>
                    <Ionicons name="shield-checkmark" size={14} color={examsTheme.teal} style={styles.shieldIcon} />
                  </View>
                </View>
              </LinearGradient>
            </Pressable>

            {/* 4. Abas/atalhos principais */}
            <View style={styles.shortcutsContainer}>
              <Text style={[styles.sectionTitle, { color: examsTheme.text }]}>Acesso rápido</Text>
              <View style={styles.shortcutsRow}>
                {[
                  { id: 'laboratoriais', label: 'Laboratoriais', icon: 'list-circle-outline' },
                  { id: 'gasometria', label: 'Gasometria', icon: 'pulse-outline' },
                  { id: 'criticos', label: 'Críticos', icon: 'alert-circle-outline' },
                  { id: 'imagem', label: 'Imagem', icon: 'image-outline', isSoon: true }
                ].map((item) => {
                  const isActive = activeShortcutTab === item.id;
                  
                  return (
                    <Pressable
                      key={item.id}
                      onPress={() => {
                        if (item.isSoon) {
                          handleCategoryPress('imagem');
                          return;
                        }
                        setActiveShortcutTab(item.id as any);
                        if (item.id === 'laboratoriais') {
                          navigation.navigate('ExamsList', {});
                        } else if (item.id === 'gasometria') {
                          navigation.navigate('ExamDetail', { examId: 'gasometria-arterial' });
                        } else if (item.id === 'criticos') {
                          navigation.navigate('CriticalValues');
                        }
                      }}
                      style={[
                        styles.shortcutBtn,
                        { borderColor: examsTheme.border },
                        isActive && { borderBottomColor: examsTheme.teal, borderBottomWidth: 2 }
                      ]}
                    >
                      <Ionicons 
                        name={item.icon as any} 
                        size={18} 
                        color={isActive ? examsTheme.teal : examsTheme.textSec} 
                      />
                      <Text style={[
                        styles.shortcutBtnLabel, 
                        { color: isActive ? examsTheme.teal : examsTheme.textSec },
                        item.isSoon && { opacity: 0.5 }
                      ]}>
                        {item.label}
                      </Text>
                      {item.isSoon && (
                        <View style={[styles.soonBadge, { backgroundColor: examsTheme.cardSec }]}>
                          <Text style={styles.soonBadgeText}>breve</Text>
                        </View>
                      )}
                    </Pressable>
                  );
                })}
              </View>
            </View>

            {/* 5. Categorias */}
            <View style={styles.sectionHeader}>
              <Text style={[styles.sectionTitle, { color: examsTheme.text }]}>Categorias</Text>
            </View>
            
            <View style={styles.categoriesGrid}>
              {examCategories.map((cat) => (
                <Pressable
                  key={cat.id}
                  onPress={() => handleCategoryPress(cat.id)}
                  style={({ pressed }) => [
                    styles.categoryCard,
                    { 
                      backgroundColor: examsTheme.card,
                      borderColor: examsTheme.border
                    },
                    pressed && { transform: [{ scale: 0.98 }] }
                  ]}
                >
                  <View style={styles.categoryCardTop}>
                    <View style={[styles.categoryIconCircle, { backgroundColor: cat.color + '15' }]}>
                      <Ionicons name={cat.icon as any} size={18} color={cat.color} />
                    </View>
                    <Ionicons name="chevron-forward" size={14} color={examsTheme.textSec} />
                  </View>
                  <Text style={[styles.categoryName, { color: examsTheme.text }]}>{cat.name}</Text>
                  <Text style={[styles.categoryCount, { color: cat.color }]}>
                    {cat.id === 'hematologia' ? '5 exames' :
                     cat.id === 'bioquimica' ? '6 exames' :
                     cat.id === 'imunologia' ? '3 exames' :
                     cat.id === 'gasometria' ? '1 exame' :
                     cat.id === 'urinalise' ? '1 exame' :
                     cat.id === 'hormonios' ? '2 exames' : `${cat.examCount} exames`}
                  </Text>
                  <Text numberOfLines={2} style={[styles.categoryDesc, { color: examsTheme.textSec }]}>
                    {cat.description}
                  </Text>
                </Pressable>
              ))}
            </View>

            {/* 6. Card "Valores críticos" */}
            <Pressable
              onPress={() => navigation.navigate('CriticalValues')}
              style={({ pressed }) => [
                styles.criticalShortcutCard,
                { backgroundColor: examsTheme.card, borderColor: examsTheme.teal + '44' },
                pressed && { transform: [{ scale: 0.99 }] }
              ]}
            >
              <View style={styles.criticalShortcutLeft}>
                <View style={[styles.criticalIconBox, { backgroundColor: examsTheme.red + '15' }]}>
                  <Ionicons name="alert-circle" size={24} color={examsTheme.red} />
                </View>
                <View style={styles.criticalTexts}>
                  <Text style={[styles.criticalTitle, { color: examsTheme.text }]}>Valores Críticos</Text>
                  <Text style={[styles.criticalSub, { color: examsTheme.textSec }]}>
                    Consulte rapidamente valores que exigem atenção imediata.
                  </Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color={examsTheme.teal} />
            </Pressable>

            {/* 7. Exames mais acessados */}
            <View style={styles.sectionHeaderRow}>
              <Text style={[styles.sectionTitle, { color: examsTheme.text }]}>Exames mais consultados</Text>
              <Pressable onPress={() => navigation.navigate('ExamsList', {})}>
                <Text style={[styles.verTodosText, { color: examsTheme.teal }]}>Ver todos</Text>
              </Pressable>
            </View>

            <View style={[styles.popularList, { backgroundColor: examsTheme.card, borderColor: examsTheme.border }]}>
              {[
                { id: 'hemograma-completo', name: 'Hemograma completo', desc: 'Avaliação geral das células do sangue', color: examsTheme.red, icon: 'water-outline' },
                { id: 'creatinina', name: 'Creatinina', desc: 'Função renal e filtração glomerular', color: examsTheme.green, icon: 'analytics-outline' },
                { id: 'potassio', name: 'Potássio', desc: 'Eletrólito essencial neuromuscular e cardíaco', color: examsTheme.blue, icon: 'pulse-outline' },
                { id: 'pcr', name: 'PCR (Proteína C Reativa)', desc: 'Marcador inflamatório de fase aguda', color: examsTheme.purple, icon: 'shield-outline' }
              ].map((item, idx, arr) => (
                <Pressable
                  key={item.id}
                  onPress={() => handleExamPress(item.id)}
                  style={({ pressed }) => [
                    styles.popularItem,
                    idx < arr.length - 1 && { borderBottomWidth: 1, borderBottomColor: examsTheme.border },
                    pressed && { backgroundColor: isDark ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.01)' }
                  ]}
                >
                  <View style={styles.popularItemLeft}>
                    <View style={[styles.popularIconBox, { backgroundColor: item.color + '15' }]}>
                      <Ionicons name={item.icon as any} size={18} color={item.color} />
                    </View>
                    <View style={styles.popularTexts}>
                      <Text style={[styles.popularName, { color: examsTheme.text }]}>{item.name}</Text>
                      <Text style={[styles.popularDesc, { color: examsTheme.textSec }]}>{item.desc}</Text>
                    </View>
                  </View>
                  <Ionicons name="chevron-forward" size={16} color={examsTheme.textSec} />
                </Pressable>
              ))}
            </View>
          </>
        )}

        {/* 8. Bottom spacing */}
        <View style={styles.bottomSpacing} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingTop: Platform.OS === 'ios' ? 48 : 24,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  headerTexts: {
    flex: 1,
    paddingRight: 16,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 13,
    lineHeight: 18,
  },
  headerIconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchContainer: {
    marginBottom: 16,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 46,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    paddingVertical: 8,
  },
  filterIcon: {
    marginLeft: 8,
  },
  heroCard: {
    flexDirection: 'row',
    borderRadius: 20,
    borderWidth: 1,
    padding: 16,
    marginBottom: 24,
    overflow: 'hidden',
  },
  heroLeft: {
    width: 80,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  tubeRack: {
    width: 70,
    height: 75,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rackTop: {
    width: '100%',
    height: 5,
    borderRadius: 2,
  },
  rackBottom: {
    width: '100%',
    height: 6,
    borderRadius: 3,
  },
  tubesRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '90%',
    height: 60,
    alignItems: 'flex-end',
  },
  tubeWrapper: {
    alignItems: 'center',
    height: '100%',
    justifyContent: 'flex-end',
  },
  tubeCap: {
    width: 10,
    height: 6,
    borderTopLeftRadius: 2,
    borderTopRightRadius: 2,
  },
  tubeGlass: {
    width: 8,
    height: 48,
    borderWidth: 1.5,
    borderBottomLeftRadius: 4,
    borderBottomRightRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.05)',
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  tubeLiquid: {
    position: 'absolute',
    width: '100%',
    borderBottomLeftRadius: 3,
    borderBottomRightRadius: 3,
  },
  heroRight: {
    flex: 1,
    justifyContent: 'center',
  },
  heroHeading: {
    fontSize: 17,
    fontWeight: '800',
    marginBottom: 4,
  },
  heroBody: {
    fontSize: 12,
    lineHeight: 16,
    marginBottom: 10,
  },
  heroFooter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  heroFooterText: {
    fontSize: 9,
    flex: 1,
  },
  shieldIcon: {
    marginLeft: 4,
  },
  shortcutsContainer: {
    marginBottom: 20,
  },
  shortcutsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    gap: 8,
  },
  shortcutBtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: 'transparent',
    borderRadius: 8,
    gap: 4,
  },
  shortcutBtnLabel: {
    fontSize: 11,
    fontWeight: '700',
  },
  soonBadge: {
    position: 'absolute',
    top: -4,
    right: -2,
    borderRadius: 4,
    paddingHorizontal: 3,
    paddingVertical: 1,
  },
  soonBadgeText: {
    fontSize: 7,
    fontWeight: '800',
    color: '#94A3B8',
  },
  sectionHeader: {
    marginBottom: 12,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 24,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
  },
  verTodosText: {
    fontSize: 13,
    fontWeight: '700',
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 10,
  },
  categoryCard: {
    width: (SCREEN_WIDTH - 42) / 2,
    borderRadius: 14,
    borderWidth: 1,
    padding: 12,
  },
  categoryCardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  categoryIconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoryName: {
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 2,
  },
  categoryCount: {
    fontSize: 11,
    fontWeight: '700',
    marginBottom: 6,
  },
  categoryDesc: {
    fontSize: 10.5,
    lineHeight: 14,
  },
  criticalShortcutCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 16,
    borderWidth: 1,
    padding: 14,
    marginTop: 20,
  },
  criticalShortcutLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  criticalIconBox: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  criticalTexts: {
    flex: 1,
    paddingRight: 8,
  },
  criticalTitle: {
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 2,
  },
  criticalSub: {
    fontSize: 11,
    lineHeight: 14,
  },
  popularList: {
    borderRadius: 16,
    borderWidth: 1,
    overflow: 'hidden',
  },
  popularItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 14,
  },
  popularItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  popularIconBox: {
    width: 34,
    height: 34,
    borderRadius: 17,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  popularTexts: {
    flex: 1,
  },
  popularName: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 2,
  },
  popularDesc: {
    fontSize: 11,
  },
  searchResultsContainer: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 12,
    marginBottom: 20,
  },
  resultsHeader: {
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 10,
    paddingLeft: 4,
  },
  resultRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  resultSiglaCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  resultSiglaText: {
    fontSize: 10,
    fontWeight: '800',
  },
  resultInfo: {
    flex: 1,
    paddingRight: 8,
  },
  resultName: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 2,
  },
  resultDesc: {
    fontSize: 11,
  },
  noResults: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 32,
    gap: 8,
  },
  noResultsText: {
    fontSize: 13,
  },
  clearSearchBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 8,
    marginTop: 12,
  },
  bottomSpacing: {
    height: 120,
  }
});

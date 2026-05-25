import React, { useState, useMemo } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Pressable,
  Platform
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { useAppTheme } from '../theme';
import { RootStackParamList } from '../navigation/types';
import { useExamsTheme } from './ExamsHomeScreen';
import { examsData, ExamItem } from '../data/examsData';

type ExamsListRouteProp = RouteProp<RootStackParamList, 'ExamsList'>;
type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export function ExamsListScreen() {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<ExamsListRouteProp>();
  const examsTheme = useExamsTheme();
  const { isDark } = useAppTheme();

  // If a categoryId is passed as parameter, use it to initialize, otherwise start on 'todos'
  const initialTab = useMemo(() => {
    const passedCat = route.params?.categoryId;
    if (passedCat) {
      if (['hematologia', 'bioquimica', 'imunologia'].includes(passedCat)) {
        return passedCat;
      }
      return 'outros';
    }
    return 'todos';
  }, [route.params?.categoryId]);

  const [activeTab, setActiveTab] = useState<string>(initialTab);

  // Tabs structure
  const tabs = [
    { id: 'todos', label: 'Todos' },
    { id: 'hematologia', label: 'Hematologia' },
    { id: 'bioquimica', label: 'Bioquímica' },
    { id: 'imunologia', label: 'Imunologia' },
    { id: 'outros', label: 'Outros' }
  ];

  // Filtered exams list
  const filteredExams = useMemo(() => {
    if (activeTab === 'todos') return examsData;
    if (activeTab === 'outros') {
      return examsData.filter(exam => ['gasometria', 'urinalise', 'hormonios'].includes(exam.category));
    }
    return examsData.filter(exam => exam.category === activeTab);
  }, [activeTab]);

  const handleExamPress = (examId: string) => {
    navigation.navigate('ExamDetail', { examId });
  };

  // Get color for abbreviations/icons based on category
  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'hematologia': return examsTheme.red;
      case 'bioquimica': return examsTheme.green;
      case 'imunologia': return examsTheme.purple;
      case 'gasometria': return examsTheme.blue;
      case 'urinalise': return examsTheme.yellow;
      case 'hormonios': return '#EC4899';
      default: return examsTheme.teal;
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: examsTheme.bg }]}>
      {/* Custom Header */}
      <View style={[styles.header, { borderBottomColor: examsTheme.border }]}>
        <Pressable 
          onPress={() => navigation.goBack()} 
          style={styles.backButton}
          hitSlop={15}
        >
          <Ionicons name="arrow-back" size={24} color={examsTheme.text} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: examsTheme.text }]}>Exames Laboratoriais</Text>
        <View style={styles.headerRightPlaceholder} />
      </View>

      {/* Tabs */}
      <View style={[styles.tabsWrapper, { borderBottomColor: examsTheme.border }]}>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabsScroll}
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <Pressable
                key={tab.id}
                onPress={() => setActiveTab(tab.id)}
                style={[
                  styles.tabItem,
                  isActive && { borderBottomColor: examsTheme.teal }
                ]}
              >
                <Text style={[
                  styles.tabLabel,
                  { color: isActive ? examsTheme.teal : examsTheme.textSec },
                  isActive && styles.tabLabelActive
                ]}>
                  {tab.label}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      {/* Slim List of Exams */}
      <ScrollView 
        contentContainerStyle={styles.scrollList}
        showsVerticalScrollIndicator={false}
      >
        {filteredExams.map((exam, idx, arr) => {
          const itemColor = getCategoryColor(exam.category);
          
          return (
            <Pressable
              key={exam.id}
              onPress={() => handleExamPress(exam.id)}
              style={({ pressed }) => [
                styles.examItem,
                { borderBottomColor: examsTheme.border },
                pressed && { backgroundColor: isDark ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.01)' }
              ]}
            >
              <View style={styles.itemLeft}>
                {/* Abbreviation Round Icon */}
                <View style={[styles.siglaCircle, { backgroundColor: itemColor + '12' }]}>
                  <Text style={[styles.siglaText, { color: itemColor }]}>
                    {exam.abbreviation.slice(0, 3)}
                  </Text>
                </View>
                
                {/* Info Text */}
                <View style={styles.itemInfo}>
                  <Text style={[styles.itemName, { color: examsTheme.text }]}>{exam.name}</Text>
                  <Text numberOfLines={1} style={[styles.itemDesc, { color: examsTheme.textSec }]}>
                    {exam.shortDescription}
                  </Text>
                </View>
              </View>

              <View style={styles.itemRight}>
                {exam.referenceRange && exam.referenceRange !== 'Ver componentes individuais' ? (
                  <View style={styles.refContainer}>
                    <Text style={[styles.refLabel, { color: examsTheme.textSec }]}>Ref.</Text>
                    <Text numberOfLines={1} style={[styles.refValue, { color: examsTheme.teal }]}>
                      {exam.listReferenceRange || exam.referenceRange} {exam.unit && exam.unit !== '-' && exam.unit !== 'Várias' ? exam.unit : ''}
                    </Text>
                  </View>
                ) : (
                  <Text style={[styles.refComponentesText, { color: examsTheme.textSec }]}>
                    vários
                  </Text>
                )}
                <Ionicons name="chevron-forward" size={16} color={examsTheme.textSec} style={styles.chevron} />
              </View>
            </Pressable>
          );
        })}

        {/* Bottom space to avoid overlapping navigation elements */}
        <View style={styles.bottomSpace} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: Platform.OS === 'ios' ? 48 : 24,
    height: Platform.OS === 'ios' ? 90 : 66,
    borderBottomWidth: 1,
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '800',
    textAlign: 'center',
  },
  headerRightPlaceholder: {
    width: 24,
  },
  tabsWrapper: {
    borderBottomWidth: 1,
  },
  tabsScroll: {
    paddingHorizontal: 12,
  },
  tabItem: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabLabel: {
    fontSize: 13,
    fontWeight: '700',
  },
  tabLabelActive: {
    fontWeight: '800',
  },
  scrollList: {
    paddingVertical: 8,
  },
  examItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  itemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    paddingRight: 12,
  },
  siglaCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  siglaText: {
    fontSize: 11,
    fontWeight: '800',
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 2,
  },
  itemDesc: {
    fontSize: 11.5,
  },
  itemRight: {
    flexDirection: 'row',
    alignItems: 'center',
    maxWidth: '45%',
    justifyContent: 'flex-end',
  },
  refContainer: {
    alignItems: 'flex-end',
    marginRight: 6,
    flexShrink: 1,
  },
  refLabel: {
    fontSize: 9,
    fontWeight: '700',
    marginBottom: 1,
  },
  refValue: {
    fontSize: 11,
    fontWeight: '800',
    textAlign: 'right',
  },
  refComponentesText: {
    fontSize: 11,
    marginRight: 8,
  },
  chevron: {
    marginLeft: 2,
  },
  bottomSpace: {
    height: 120,
  }
});

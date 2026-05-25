import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Pressable,
  Platform
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { useAppTheme } from '../theme';
import { RootStackParamList } from '../navigation/types';
import { useExamsTheme } from './ExamsHomeScreen';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

interface CriticalValueItemData {
  id: string;
  name: string;
  abbreviation: string;
  threshold: string;
  risk: string;
  action: string;
}

export function CriticalValuesScreen() {
  const navigation = useNavigation<NavigationProp>();
  const examsTheme = useExamsTheme();
  const { isDark } = useAppTheme();

  const criticalItems: CriticalValueItemData[] = [
    {
      id: 'potassio',
      name: 'Potássio (K+)',
      abbreviation: 'K+',
      threshold: '< 2,5 ou > 6,5 mEq/L',
      risk: 'Risco iminente de parada cardiorrespiratória em assistolia ou FV.',
      action: 'Comunicar a equipe médica imediatamente, providenciar monitorização por ECG contínuo, avaliar função renal e diurese, e certificar-se de que a coleta não foi hemolisada.'
    },
    {
      id: 'glicemia',
      name: 'Glicemia',
      abbreviation: 'Glicose',
      threshold: '< 50 ou > 400 mg/dL',
      risk: 'Coma hipoglicêmico (se <50) ou Cetoacidose Diabética / Estado Hiperosmolar (se >400).',
      action: 'Se hipoglicemia: se consciente, ofertar carboidrato oral rápido; se inconsciente, administrar Glicose Hipertonica 50% EV. Se hiperglicemia: monitorar hidratação e curva de insulina.'
    },
    {
      id: 'lactato',
      name: 'Lactato Sérico',
      abbreviation: 'Lactato',
      threshold: '> 4,0 mmol/L',
      risk: 'Hipoperfusão tecidual sistêmica grave, sofrimento celular e choque em andamento.',
      action: 'Comunicar imediatamente à equipe médica, coletar hemoculturas e iniciar reposição volêmica imediata com cristaloides conforme prescrição (30 ml/kg).'
    },
    {
      id: 'hemoglobina',
      name: 'Hemoglobina (Hb)',
      abbreviation: 'Hb',
      threshold: '< 7,0 ou > 20,0 g/dL',
      risk: 'Anemia extrema com hipóxia tecidual (se <7) ou hiperviscosidade sanguínea tromboembólica (se >20).',
      action: 'Em valores < 7,0 g/dL, preparar o paciente para possível transfusão de concentrado de hemácias conforme prescrição. Evitar esforços físicos e deambulação sem apoio.'
    },
    {
      id: 'plaquetas',
      name: 'Plaquetas',
      abbreviation: 'PLT',
      threshold: '< 50.000 ou > 1.000.000 /mm³',
      risk: 'Hemorragias espontâneas graves (se <50k) ou episódios trombóticos agudos (se >1M).',
      action: 'Se plaquetopenia grave: suspender procedimentos invasivos (como injeções IM), repousar no leito, usar escova dental macia e inspecionar petéquias e equimoses diariamente.'
    },
    {
      id: 'sodio',
      name: 'Sódio (Na+)',
      abbreviation: 'Na+',
      threshold: '< 120 ou > 160 mEq/L',
      risk: 'Edema cerebral com convulsões (se <120) ou desidratação celular nervosa severa (se >160).',
      action: 'Realizar controle neurológico rigoroso (Escala de Glasgow), balanço hídrico milimétrico e infundir soluções salinas hipertônicas ou água livre com velocidade rigidamente monitorada.'
    },
    {
      id: 'pH',
      name: 'pH (Gasometria)',
      abbreviation: 'pH',
      threshold: '< 7,20 ou > 7,60',
      risk: 'Acidemia extrema (com depressão miocárdica) ou alcalemia extrema (com arritmias ventriculares).',
      action: 'Identificar a etiologia (respiratória vs. metabólica), garantir via aérea pérvia e oxigenação adequada, e administrar bicarbonato de sódio ou ajustar ventilação mecânica.'
    }
  ];

  return (
    <View style={[styles.container, { backgroundColor: examsTheme.bg }]}>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: examsTheme.border }]}>
        <Pressable 
          onPress={() => navigation.goBack()} 
          style={styles.backButton}
          hitSlop={15}
        >
          <Ionicons name="arrow-back" size={24} color={examsTheme.text} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: examsTheme.text }]}>Valores Críticos</Text>
        <View style={styles.headerRightPlaceholder} />
      </View>

      {/* Intro info box */}
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.infoBox, { backgroundColor: examsTheme.cardSec, borderColor: examsTheme.border }]}>
          <Ionicons name="information-circle-outline" size={20} color={examsTheme.teal} style={styles.infoIcon} />
          <Text style={[styles.infoText, { color: examsTheme.textSec }]}>
            Valores de alerta máximo que indicam risco de vida imediato. As ações descritas representam condutas gerais de enfermagem e devem seguir os protocolos específicos da sua instituição.
          </Text>
        </View>

        {/* Critical items list */}
        <View style={styles.listContainer}>
          {criticalItems.map((item) => (
            <Pressable
              key={item.id}
              onPress={() => {
                // If it is in our dataset, navigate to detail
                navigation.navigate('ExamDetail', { examId: item.id === 'pH' ? 'gasometria-arterial' : item.id });
              }}
              style={({ pressed }) => [
                styles.itemCard,
                { 
                  backgroundColor: examsTheme.card,
                  borderColor: examsTheme.red + '35'
                },
                pressed && { opacity: 0.95 }
              ]}
            >
              <View style={styles.cardHeader}>
                <View style={styles.cardHeaderLeft}>
                  <View style={[styles.badge, { backgroundColor: examsTheme.red + '15' }]}>
                    <Ionicons name="warning-outline" size={14} color={examsTheme.red} />
                    <Text style={[styles.badgeText, { color: examsTheme.red }]}>Crítico</Text>
                  </View>
                  <Text style={[styles.itemName, { color: examsTheme.text }]}>{item.name}</Text>
                </View>
                <Ionicons name="chevron-forward" size={16} color={examsTheme.textSec} />
              </View>

              {/* Threshold values */}
              <View style={[styles.thresholdContainer, { backgroundColor: examsTheme.cardSec }]}>
                <Text style={[styles.thresholdLabel, { color: examsTheme.textSec }]}>Limiares Críticos:</Text>
                <Text style={[styles.thresholdValue, { color: examsTheme.red }]}>{item.threshold}</Text>
              </View>

              {/* Risk section */}
              <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: examsTheme.text }]}>Principal risco:</Text>
                <Text style={[styles.sectionText, { color: examsTheme.textSec }]}>{item.risk}</Text>
              </View>

              {/* Action section */}
              <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: examsTheme.text }]}>Conduta imediata de enfermagem:</Text>
                <Text style={[styles.sectionText, { color: examsTheme.text }]}>{item.action}</Text>
              </View>
            </Pressable>
          ))}
        </View>

        {/* Disclaimer footer */}
        <View style={styles.footer}>
          <Text style={[styles.footerText, { color: examsTheme.textSec }]}>
            Este guia é meramente educativo e deve ser adaptado ao regulamento e protocolos de segurança e qualidade do hospital local.
          </Text>
        </View>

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
  scrollContent: {
    padding: 16,
  },
  infoBox: {
    flexDirection: 'row',
    borderRadius: 12,
    borderWidth: 1,
    padding: 12,
    marginBottom: 20,
    alignItems: 'flex-start',
  },
  infoIcon: {
    marginRight: 8,
    marginTop: 2,
  },
  infoText: {
    fontSize: 11.5,
    lineHeight: 16,
    flex: 1,
  },
  listContainer: {
    gap: 16,
  },
  itemCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 3,
    marginRight: 10,
  },
  badgeText: {
    fontSize: 9,
    fontWeight: '800',
    marginLeft: 3,
    textTransform: 'uppercase',
  },
  itemName: {
    fontSize: 15,
    fontWeight: '800',
    flex: 1,
  },
  thresholdContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    marginBottom: 12,
  },
  thresholdLabel: {
    fontSize: 12,
    fontWeight: '700',
    marginRight: 6,
  },
  thresholdValue: {
    fontSize: 13,
    fontWeight: '900',
  },
  section: {
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  sectionText: {
    fontSize: 12.5,
    lineHeight: 16.5,
  },
  footer: {
    marginTop: 24,
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  footerText: {
    fontSize: 10.5,
    textAlign: 'center',
    lineHeight: 14,
  },
  bottomSpace: {
    height: 120,
  }
});

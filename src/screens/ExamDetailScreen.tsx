import React, { useState, useEffect, useMemo } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Pressable,
  Platform,
  Share
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { useAppTheme } from '../theme';
import { RootStackParamList } from '../navigation/types';
import { useExamsTheme } from './ExamsHomeScreen';
import { examsData, ExamItem } from '../data/examsData';
import { getFavoriteIds, toggleFavorite } from '../services/contentService';

type ExamDetailRouteProp = RouteProp<RootStackParamList, 'ExamDetail'>;
type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export function ExamDetailScreen() {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<ExamDetailRouteProp>();
  const examsTheme = useExamsTheme();
  const { isDark } = useAppTheme();

  const { examId } = route.params;
  const exam = examsData.find(e => e.id === examId) || examsData[0]; // fallback to first exam

  const [activeTab, setActiveTab] = useState<'geral' | 'interpretacao' | 'cuidados' | 'referencias'>('geral');
  const [isFavorited, setIsFavorited] = useState(false);

  // Check if item is favorited
  useEffect(() => {
    async function checkFavorite() {
      try {
        const favs = await getFavoriteIds();
        setIsFavorited(favs.includes(exam.id));
      } catch (err) {
        console.log('Error loading favorites:', err);
      }
    }
    checkFavorite();
  }, [exam.id]);

  const handleFavoriteToggle = async () => {
    try {
      await toggleFavorite(exam.id);
      const favs = await getFavoriteIds();
      setIsFavorited(favs.includes(exam.id));
    } catch (err) {
      console.log('Error toggling favorite:', err);
    }
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Exame: ${exam.name} (${exam.abbreviation})\nReferência: ${exam.referenceRange} ${exam.unit}\n\nO que é: ${exam.whatIs}\n\nCuidados de Enfermagem:\n${exam.nursingCare.map(c => `- ${c}`).join('\n')}\n\nCompartilhado do App Enfermagem.`,
        title: `${exam.name} - Referências de Enfermagem`
      });
    } catch (err) {
      console.log('Error sharing:', err);
    }
  };

  // Details for when high/low (interpreting)
  // We can parse or display bullet points.
  const highPoints = useMemo(() => {
    if (exam.id === 'potassio') {
      return ['Risco de arritmias cardíacas', 'Fraqueza muscular severa', 'Parestesias / Formigamento', 'Alterações típicas no ECG (T apiculada)'];
    }
    if (exam.id === 'sodio') {
      return ['Edema cerebral e agitação', 'Fraqueza e letargia', 'Hipertensão arterial', 'Risco de convulsões'];
    }
    if (exam.id === 'glicemia') {
      return ['Hálito cetônico e poliúria', 'Risco de cetoacidose diabética', 'Respiração de Kussmaul', 'Desidratação e confusão'];
    }
    if (exam.id === 'leucocitos') {
      return ['Resposta inflamatória sistêmica', 'Infecção bacteriana ou viral ativa', 'Estresse físico extremo', 'Risco de reação leucemoide'];
    }
    if (exam.id === 'hemoglobina') {
      return ['Poliglobulia / Desidratação', 'Risco de hiperviscosidade', 'Cefaleia ou tontura', 'Risco de eventos tromboembólicos'];
    }
    // Generic breakdown
    return exam.highMeaning ? exam.highMeaning.split('.').map(p => p.trim()).filter(Boolean) : [];
  }, [exam]);

  const lowPoints = useMemo(() => {
    if (exam.id === 'potassio') {
      return ['Fraqueza muscular severa', 'Cãibras frequentes', 'Constipação intestinal', 'Arritmias (Onda U / T achatada)'];
    }
    if (exam.id === 'sodio') {
      return ['Alteração do estado mental', 'Cefaleia e náuseas', 'Espasmos musculares', 'Coma ou convulsões'];
    }
    if (exam.id === 'glicemia') {
      return ['Sudorese fria e tremores', 'Taquicardia e palpitação', 'Visão turva e cefaleia', 'Perda de consciência / Coma'];
    }
    if (exam.id === 'leucocitos') {
      return ['Imunossupressão severa', 'Risco elevado de infecções oportunistas', 'Fadiga extrema', 'Neutropenia febril'];
    }
    if (exam.id === 'hemoglobina') {
      return ['Anemia clínica severa', 'Fadiga e palidez cutânea', 'Dispneia aos mínimos esforços', 'Taquicardia compensatória'];
    }
    return exam.lowMeaning ? exam.lowMeaning.split('.').map(p => p.trim()).filter(Boolean) : [];
  }, [exam]);

  return (
    <View style={[styles.container, { backgroundColor: examsTheme.bg }]}>
      {/* 1. Header */}
      <View style={[styles.header, { borderBottomColor: examsTheme.border }]}>
        <Pressable 
          onPress={() => navigation.goBack()} 
          style={styles.headerBtn}
          hitSlop={15}
        >
          <Ionicons name="arrow-back" size={24} color={examsTheme.text} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: examsTheme.text }]}>
          {exam.name} {exam.abbreviation ? `(${exam.abbreviation})` : ''}
        </Text>
        <View style={styles.headerRight}>
          <Pressable onPress={handleFavoriteToggle} style={styles.headerBtn} hitSlop={12}>
            <Ionicons 
              name={isFavorited ? "star" : "star-outline"} 
              size={22} 
              color={isFavorited ? examsTheme.yellow : examsTheme.text} 
            />
          </Pressable>
          <Pressable onPress={handleShare} style={[styles.headerBtn, { marginLeft: 12 }]} hitSlop={12}>
            <Ionicons name="share-social-outline" size={22} color={examsTheme.text} />
          </Pressable>
        </View>
      </View>

      {/* 2. Tabs */}
      <View style={[styles.tabsWrapper, { borderBottomColor: examsTheme.border }]}>
        {[
          { id: 'geral', label: 'Visão geral' },
          { id: 'interpretacao', label: 'Interpretação' },
          { id: 'cuidados', label: 'Cuidados' },
          { id: 'referencias', label: 'Referências' }
        ].map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <Pressable
              key={tab.id}
              onPress={() => setActiveTab(tab.id as any)}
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
      </View>

      {/* Content */}
      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {activeTab === 'geral' && (
          <View style={styles.tabContent}>
            {/* O que é */}
            <View style={[styles.card, { backgroundColor: examsTheme.card, borderColor: examsTheme.border }]}>
              <Text style={[styles.cardTitle, { color: examsTheme.text }]}>O que é?</Text>
              <Text style={[styles.cardText, { color: examsTheme.textSec }]}>
                {exam.whatIs}
              </Text>
            </View>

            {/* Valor de referência */}
            <View style={[styles.card, { backgroundColor: examsTheme.card, borderColor: examsTheme.teal + '30' }]}>
              <View style={styles.cardHeaderRow}>
                <Ionicons name="flask-outline" size={18} color={examsTheme.teal} />
                <Text style={[styles.cardTitle, { color: examsTheme.text, marginLeft: 8 }]}>
                  Valor de referência
                </Text>
              </View>
              {exam.referenceRange.includes('|') ? (
                <View style={styles.refGrid}>
                  {exam.referenceRange.split('|').map((part: string, index: number) => {
                    const cleanPart = part.trim();
                    const colonIdx = cleanPart.indexOf(':');
                    let label = '';
                    let val = '';
                    if (colonIdx !== -1) {
                      label = cleanPart.substring(0, colonIdx).trim();
                      val = cleanPart.substring(colonIdx + 1).trim();
                    } else {
                      label = cleanPart;
                    }
                    return (
                      <View key={index} style={[styles.refGridItem, { backgroundColor: examsTheme.cardSec, borderColor: examsTheme.border }]}>
                        <Text style={[styles.refGridItemLabel, { color: examsTheme.textSec }]}>{label}</Text>
                        <Text style={[styles.refGridItemValue, { color: examsTheme.teal }]}>{val}</Text>
                      </View>
                    );
                  })}
                </View>
              ) : (
                <Text style={[styles.referenceHighlightedValue, { color: examsTheme.teal }]}>
                  {exam.referenceRange} {exam.unit && exam.unit !== '-' && exam.unit !== 'Várias' ? exam.unit : ''}
                </Text>
              )}
            </View>

            {/* Side by side high/low */}
            <View style={styles.sideBySideRow}>
              {/* Quando está alto */}
              <View style={[
                styles.halfCard, 
                { 
                  backgroundColor: examsTheme.card, 
                  borderColor: examsTheme.red + '25'
                }
              ]}>
                <View style={[styles.halfCardBadge, { backgroundColor: examsTheme.red + '12' }]}>
                  <Text style={[styles.halfCardBadgeTitle, { color: examsTheme.red }]}>Quando está alto</Text>
                </View>
                
                {exam.lowThreshold && (
                  <Text style={[styles.halfCardSubtitle, { color: examsTheme.text }]}>
                    {exam.id === 'potassio' ? 'Hipercalemia' :
                     exam.id === 'sodio' ? 'Hipernatremia' :
                     exam.id === 'glicemia' ? 'Hiperglicemia' : 'Alterado'}
                  </Text>
                )}
                
                <Text style={[styles.halfCardValue, { color: examsTheme.red }]}>
                  {exam.highThreshold ? `> ${exam.highThreshold} ${exam.unit}` : 'Elevado'}
                </Text>

                {highPoints.map((pt: string, i: number) => (
                  <View key={i} style={styles.pointRow}>
                    <Text style={[styles.bullet, { color: examsTheme.red }]}>•</Text>
                    <Text style={[styles.pointText, { color: examsTheme.textSec }]}>{pt}</Text>
                  </View>
                ))}
              </View>

              {/* Quando está baixo */}
              <View style={[
                styles.halfCard, 
                { 
                  backgroundColor: examsTheme.card, 
                  borderColor: examsTheme.blue + '25'
                }
              ]}>
                <View style={[styles.halfCardBadge, { backgroundColor: examsTheme.blue + '12' }]}>
                  <Text style={[styles.halfCardBadgeTitle, { color: examsTheme.blue }]}>Quando está baixo</Text>
                </View>

                {exam.lowThreshold && (
                  <Text style={[styles.halfCardSubtitle, { color: examsTheme.text }]}>
                    {exam.id === 'potassio' ? 'Hipocalemia' :
                     exam.id === 'sodio' ? 'Hiponatremia' :
                     exam.id === 'glicemia' ? 'Hipoglicemia' : 'Baixo'}
                  </Text>
                )}

                <Text style={[styles.halfCardValue, { color: examsTheme.blue }]}>
                  {exam.lowThreshold ? `< ${exam.lowThreshold} ${exam.unit}` : 'Reduzido'}
                </Text>

                {lowPoints.map((pt: string, i: number) => (
                  <View key={i} style={styles.pointRow}>
                    <Text style={[styles.bullet, { color: examsTheme.blue }]}>•</Text>
                    <Text style={[styles.pointText, { color: examsTheme.textSec }]}>{pt}</Text>
                  </View>
                ))}
              </View>
            </View>

            {/* Sinais de alerta (se potássio ou crítico) */}
            {exam.criticalValues && (
              <View style={[styles.card, { backgroundColor: examsTheme.card, borderColor: examsTheme.red + '44' }]}>
                <View style={styles.cardHeaderRow}>
                  <Ionicons name="alert-circle-outline" size={20} color={examsTheme.red} />
                  <Text style={[styles.cardTitle, { color: examsTheme.text, marginLeft: 8 }]}>
                    Sinais de alerta
                  </Text>
                </View>
                <Text style={[styles.cardText, { color: examsTheme.text, fontWeight: '700', marginTop: 4 }]}>
                  {exam.id === 'potassio' 
                    ? 'Arritmias, fraqueza muscular profunda, parestesias, alterações no traçado eletrocardiográfico (ECG).'
                    : exam.criticalValuesExplanation || 'Sinais de choque, alteração de nível de consciência ou letargia extrema.'}
                </Text>
              </View>
            )}

            {/* Cuidados de enfermagem checklist */}
            <View style={[styles.card, { backgroundColor: examsTheme.card, borderColor: examsTheme.border }]}>
              <Text style={[styles.cardTitle, { color: examsTheme.text, marginBottom: 12 }]}>
                Cuidados de enfermagem
              </Text>
              {exam.nursingCare.map((care, i) => (
                <View key={i} style={styles.checklistRow}>
                  <Ionicons name="checkmark-circle-outline" size={16} color={examsTheme.teal} style={styles.checkIcon} />
                  <Text style={[styles.checklistText, { color: examsTheme.text }]}>{care}</Text>
                </View>
              ))}
            </View>

            {/* Bottom button for critical values */}
            {exam.criticalValues && (
              <Pressable
                onPress={() => navigation.navigate('CriticalValues')}
                style={({ pressed }) => [
                  styles.bottomLinkButton,
                  { backgroundColor: examsTheme.cardSec, borderColor: examsTheme.teal },
                  pressed && { opacity: 0.8 }
                ]}
              >
                <Text style={[styles.bottomLinkText, { color: examsTheme.teal }]}>
                  Ver valores críticos relacionados
                </Text>
                <Ionicons name="chevron-forward" size={18} color={examsTheme.teal} />
              </Pressable>
            )}
          </View>
        )}

        {activeTab === 'interpretacao' && (
          <View style={styles.tabContent}>
            {/* High Interpretation */}
            <View style={[styles.card, { backgroundColor: examsTheme.card, borderColor: examsTheme.border }]}>
              <Text style={[styles.interpretTitle, { color: examsTheme.red }]}>
                Fisiopatologia da Elevação (Valores Altos)
              </Text>
              <Text style={[styles.cardText, { color: examsTheme.text, marginTop: 8 }]}>
                {exam.highMeaning}
              </Text>
            </View>

            {/* Low Interpretation */}
            <View style={[styles.card, { backgroundColor: examsTheme.card, borderColor: examsTheme.border }]}>
              <Text style={[styles.interpretTitle, { color: examsTheme.blue }]}>
                Fisiopatologia da Redução (Valores Baixos)
              </Text>
              <Text style={[styles.cardText, { color: examsTheme.text, marginTop: 8 }]}>
                {exam.lowMeaning}
              </Text>
            </View>

            {/* Critical Values Details */}
            {exam.criticalValues && (
              <View style={[styles.card, { backgroundColor: examsTheme.card, borderColor: examsTheme.red + '35' }]}>
                <Text style={[styles.interpretTitle, { color: examsTheme.red }]}>
                  Limiares Críticos de Risco
                </Text>
                <Text style={[styles.cardText, { color: examsTheme.text, marginTop: 8, fontWeight: '700' }]}>
                  Valor Crítico: {exam.criticalValues}
                </Text>
                <Text style={[styles.cardText, { color: examsTheme.textSec, marginTop: 6 }]}>
                  {exam.criticalValuesExplanation}
                </Text>
              </View>
            )}
          </View>
        )}

        {activeTab === 'cuidados' && (
          <View style={styles.tabContent}>
            {/* Collection Care */}
            <View style={[styles.card, { backgroundColor: examsTheme.card, borderColor: examsTheme.border }]}>
              <View style={styles.cardHeaderRow}>
                <Ionicons name="eyedrop-outline" size={20} color={examsTheme.teal} />
                <Text style={[styles.cardTitle, { color: examsTheme.text, marginLeft: 8 }]}>
                  Coleta e Preparo da Amostra
                </Text>
              </View>
              <Text style={[styles.cardText, { color: examsTheme.text, marginTop: 10 }]}>
                {exam.collectionCare}
              </Text>
            </View>

            {/* In-depth Nursing Actions */}
            <View style={[styles.card, { backgroundColor: examsTheme.card, borderColor: examsTheme.border }]}>
              <View style={styles.cardHeaderRow}>
                <Ionicons name="heart-half-outline" size={20} color={examsTheme.teal} />
                <Text style={[styles.cardTitle, { color: examsTheme.text, marginLeft: 8 }]}>
                  Ações de Monitoramento de Enfermagem
                </Text>
              </View>
              {exam.nursingCare.map((care, i) => (
                <View key={i} style={[styles.checklistRow, { marginVertical: 6 }]}>
                  <Text style={[styles.numberBullet, { color: examsTheme.teal }]}>{i + 1}.</Text>
                  <Text style={[styles.checklistText, { color: examsTheme.text }]}>{care}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {activeTab === 'referencias' && (
          <View style={styles.tabContent}>
            <View style={[styles.card, { backgroundColor: examsTheme.card, borderColor: examsTheme.border }]}>
              <View style={styles.cardHeaderRow}>
                <Ionicons name="book-outline" size={20} color={examsTheme.teal} />
                <Text style={[styles.cardTitle, { color: examsTheme.text, marginLeft: 8 }]}>
                  Fontes de Referência
                </Text>
              </View>
              <Text style={[styles.cardText, { color: examsTheme.text, marginTop: 10, fontStyle: 'italic' }]}>
                {exam.sources}
              </Text>
              <Text style={[styles.referenceNotice, { color: examsTheme.textSec }]}>
                Os valores de referência listados são guias gerais baseados em diretrizes médicas brasileiras e no Ministério da Saúde. Podem ocorrer variações metodológicas dependendo do laboratório local responsável pela análise clínica.
              </Text>
            </View>
          </View>
        )}

        {/* Footer Clinical Disclaimer */}
        <View style={styles.footerDisclaimer}>
          <Text style={[styles.disclaimerText, { color: examsTheme.textSec }]}>
            Este guia tem caráter puramente educativo e não substitui em nenhuma circunstância o julgamento clínico profissional do enfermeiro ou equipe médica.
          </Text>
          <Text style={[styles.disclaimerText, { color: examsTheme.textSec, marginTop: 4, fontWeight: '700' }]}>
            Fonte oficial: Protocolos PNI / Ministério da Saúde / Diretrizes SBC-SBPC.
          </Text>
        </View>

        {/* Space underneath */}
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
  headerBtn: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 15,
    fontWeight: '800',
    textAlign: 'center',
    flex: 1,
    marginHorizontal: 8,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  tabsWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderBottomWidth: 1,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabLabel: {
    fontSize: 12,
    fontWeight: '700',
  },
  tabLabelActive: {
    fontWeight: '800',
  },
  scrollContent: {
    padding: 16,
  },
  tabContent: {
    gap: 16,
  },
  card: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '800',
  },
  cardText: {
    fontSize: 13,
    lineHeight: 18,
  },
  referenceHighlightedValue: {
    fontSize: 26,
    fontWeight: '900',
    marginTop: 4,
  },
  refGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 8,
  },
  refGridItem: {
    width: '48%',
    borderWidth: 1,
    borderRadius: 8,
    padding: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  refGridItemLabel: {
    fontSize: 10,
    fontWeight: '800',
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  refGridItemValue: {
    fontSize: 13,
    fontWeight: '800',
  },
  sideBySideRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  halfCard: {
    flex: 1,
    borderRadius: 16,
    borderWidth: 1,
    padding: 12,
  },
  halfCardBadge: {
    alignSelf: 'flex-start',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginBottom: 8,
  },
  halfCardBadgeTitle: {
    fontSize: 9,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  halfCardSubtitle: {
    fontSize: 11,
    fontWeight: '700',
    marginBottom: 2,
  },
  halfCardValue: {
    fontSize: 15,
    fontWeight: '900',
    marginBottom: 10,
  },
  pointRow: {
    flexDirection: 'row',
    marginBottom: 6,
    paddingRight: 4,
  },
  bullet: {
    marginRight: 4,
    fontSize: 12,
  },
  pointText: {
    fontSize: 10.5,
    lineHeight: 14,
    flex: 1,
  },
  checklistRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginVertical: 4,
  },
  checkIcon: {
    marginRight: 8,
    marginTop: 1,
  },
  numberBullet: {
    fontWeight: '800',
    fontSize: 13,
    marginRight: 8,
  },
  checklistText: {
    fontSize: 13,
    lineHeight: 17,
    flex: 1,
  },
  bottomLinkButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 12,
    borderWidth: 1,
    padding: 14,
    marginTop: 4,
  },
  bottomLinkText: {
    fontSize: 13,
    fontWeight: '700',
  },
  interpretTitle: {
    fontSize: 14,
    fontWeight: '800',
  },
  referenceNotice: {
    fontSize: 11,
    lineHeight: 15,
    marginTop: 12,
  },
  footerDisclaimer: {
    marginTop: 32,
    paddingHorizontal: 8,
    alignItems: 'center',
  },
  disclaimerText: {
    fontSize: 10.5,
    lineHeight: 14,
    textAlign: 'center',
  },
  bottomSpace: {
    height: 120,
  }
});

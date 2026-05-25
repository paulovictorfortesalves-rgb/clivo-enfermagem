import { useEffect, useMemo, useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  ScrollView,
  Dimensions
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import {
  Pill,
  ShieldAlert,
  Flame,
  Droplets,
  Activity,
  Heart,
  Sparkles,
  Layers,
  Wind,
  Brain,
  Smile,
  MoreHorizontal,
  Lock,
  AlertTriangle,
  Syringe,
  Grid,
  Search,
  Sliders,
  ChevronDown,
  ChevronUp,
  Star,
  GitBranch,
  Stethoscope,
  Info,
  CheckCircle,
  HelpCircle,
  AlertCircle,
  BookOpen,
  ArrowLeft,
  ChevronRight,
  Headphones,
  Check,
  FileText
} from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { EmptyState } from '../EmptyState';
import { ScreenContainer } from '../ScreenContainer';
import { getMedicationById } from '../../services/medicationsService';
import { RootStackParamList } from '../../navigation/types';
import { useAirmedys } from '../../contexts/AirmedysContext';
import { ClinicalItem } from '../../types/content';
import {
  Medication,
  MedicationDoseCalculatorType
} from '../../types/medication';
import {
  sharedStyles,
  spacing,
  typography,
  useAppTheme,
  type AppThemeColors
} from '../../theme';
import { AnimatedFavoriteButton } from '../AnimatedFavoriteButton';

type MedicationDetailContentProps = {
  favorite: boolean;
  item: ClinicalItem;
  onToggleFavorite: () => void;
};

type MedicationNavigation = NativeStackNavigationProp<RootStackParamList, 'ItemDetail'>;

export function MedicationDetailContent({
  favorite,
  item,
  onToggleFavorite
}: MedicationDetailContentProps) {
  const { colors, isDark } = useAppTheme();
  const styles = useMemo(() => getStyles(colors, isDark), [colors, isDark]);

  const navigation = useNavigation<MedicationNavigation>();
  const { openAirmedys } = useAirmedys();
  const [medication, setMedication] = useState<Medication | null>(null);
  const [loading, setLoading] = useState(true);

  // Sources visibility toggler
  const [showSources, setShowSources] = useState(false);

  function handleOpenAssistant() {
    openAirmedys(`Dúvida sobre o medicamento: ${medication?.nomeFarmaco}`);
  }

  useEffect(() => {
    let active = true;

    async function loadMedication() {
      setLoading(true);
      const row = await getMedicationById(item.id);

      if (active) {
        setMedication(row);
        setLoading(false);
      }
    }

    loadMedication();

    return () => {
      active = false;
    };
  }, [item.id]);

  // Dynamically parsed properties for display
  const viasArray = useMemo(() => {
    if (!medication?.viasAdministracao) return [];
    const viasStr = Array.isArray(medication.viasAdministracao)
      ? medication.viasAdministracao.join(', ')
      : medication.viasAdministracao;
    return viasStr
      .split(/[\s,/;—-]+/)
      .map(v => v.trim().toUpperCase())
      .filter(v => v.length > 0 && v !== '-' && v !== 'E' && v !== 'OU');
  }, [medication]);

  const adverseEffectsList = useMemo(() => {
    if (!medication?.efeitosAdversosPrincipais) return [];
    const effectsStr = Array.isArray(medication.efeitosAdversosPrincipais)
      ? medication.efeitosAdversosPrincipais.join(', ')
      : medication.efeitosAdversosPrincipais;
    
    if (effectsStr.includes('Consultar bula')) return [];

    return effectsStr
      .split(/[,;\n•-]+/)
      .map(e => e.trim())
      .filter(e => e.length > 0 && !e.toLowerCase().includes('consultar bula'));
  }, [medication]);

  const nursingCareList = useMemo(() => {
    if (!medication?.cuidadosRapidosEnfermagem) return [];
    const careStr = Array.isArray(medication.cuidadosRapidosEnfermagem)
      ? medication.cuidadosRapidosEnfermagem.join('\n')
      : medication.cuidadosRapidosEnfermagem;
    
    return careStr
      .split(/[\n•-]+/)
      .map(c => c.trim())
      .filter(c => c.length > 0);
  }, [medication]);

  // Group to display on the Hero badge
  const heroGroupText = useMemo(() => {
    if (!medication?.grupo) return 'MEDICAMENTO';
    return medication.grupo.toUpperCase();
  }, [medication]);

  const isInjectable = useMemo(() => {
    if (!medication) return false;
    return medication.tags?.includes('injetavel') || 
           viasArray.includes('EV') || 
           viasArray.includes('IV') || 
           viasArray.includes('IM') || 
           viasArray.includes('SC');
  }, [medication, viasArray]);

  if (loading) {
    return (
      <ScreenContainer>
        <View style={[styles.container, styles.center]}>
          <EmptyState
            message="Carregando ficha rápida..."
            title="Medicamento"
          />
        </View>
      </ScreenContainer>
    );
  }

  if (!medication) {
    return (
      <ScreenContainer>
        <View style={[styles.container, styles.center]}>
          <EmptyState
            message="A ficha estruturada deste medicamento ainda não está disponível."
            title="Ficha indisponível"
          />
        </View>
      </ScreenContainer>
    );
  }

  // Parse dilution state
  const dilutionText = medication.preparoDiluicao ?? medication.preparoDiluição;
  const showDilutionCard = dilutionText && !dilutionText.toLowerCase().includes('consultar bula');

  return (
    <ScreenContainer>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header containing back button, title, and favorite star */}
        <View style={styles.header}>
          <Pressable onPress={() => navigation.goBack()} style={styles.backButton} hitSlop={12}>
            <ArrowLeft color={colors.text} size={24} />
          </Pressable>
          <Text style={styles.headerTitle} numberOfLines={1}>
            {medication.nomeFarmaco}
          </Text>
          <AnimatedFavoriteButton
            favorite={favorite}
            hitSlop={12}
            onPress={onToggleFavorite}
            style={[styles.favoriteBtn, favorite && styles.favoriteBtnActive]}
          >
            <Ionicons
              color={favorite ? '#FFFFFF' : '#14B8A6'}
              name={favorite ? 'star' : 'star-outline'}
              size={20}
            />
          </AnimatedFavoriteButton>
        </View>

        {/* Premium Hero Card */}
        <LinearGradient
          colors={isDark ? ['#0B1620', '#070E14'] : ['#FFFFFF', '#F8FAFC']}
          style={[styles.heroCard, { borderColor: isDark ? 'rgba(20, 184, 166, 0.25)' : 'rgba(20, 184, 166, 0.1)' }]}
        >
          <MedicationClassIllustration group={medication.grupo} isDark={isDark} />
          
          <View style={styles.heroRight}>
            <View style={[styles.classBadge, { backgroundColor: isDark ? 'rgba(20, 184, 166, 0.15)' : '#E6FFFA' }]}>
              <Text style={styles.classBadgeText}>{heroGroupText}</Text>
            </View>
            <Text style={[styles.medNameTitle, { color: colors.text }]}>{medication.nomeFarmaco}</Text>
            {medication.indicacaoResumo && !medication.indicacaoResumo.toLowerCase().includes('consultar bula') && (
              <Text style={styles.medShortDesc} numberOfLines={3}>
                {medication.indicacaoResumo}
              </Text>
            )}
            
            {/* Real dynamic tags */}
            <View style={styles.heroTagsRow}>
              {medication.controlado && (
                <View style={[styles.flagBadge, { borderColor: '#10B981', backgroundColor: 'rgba(16, 185, 129, 0.08)' }]}>
                  <Lock size={10} color="#10B981" />
                  <Text style={[styles.flagBadgeText, { color: '#10B981' }]}>Controlado</Text>
                </View>
              )}
              {medication.altoRisco && (
                <View style={[styles.flagBadge, { borderColor: '#EF4444', backgroundColor: 'rgba(239, 68, 68, 0.08)' }]}>
                  <AlertTriangle size={10} color="#EF4444" />
                  <Text style={[styles.flagBadgeText, { color: '#EF4444' }]}>Alto risco</Text>
                </View>
              )}
              {isInjectable && (
                <View style={[styles.flagBadge, { borderColor: '#8B5CF6', backgroundColor: 'rgba(139, 92, 246, 0.08)' }]}>
                  <Syringe size={10} color="#8B5CF6" />
                  <Text style={[styles.flagBadgeText, { color: '#8B5CF6' }]}>Injetável</Text>
                </View>
              )}
            </View>

            {/* Vias quick indicators */}
            {viasArray.length > 0 && (
              <View style={styles.heroViasRow}>
                {viasArray.map((via, idx) => (
                  <View key={`${via}-${idx}`} style={styles.viaPill}>
                    <Text style={styles.viaPillText}>{via}</Text>
                  </View>
                ))}
              </View>
            )}
          </View>
        </LinearGradient>

        {/* Educational Notice Card */}
        <View style={styles.noticeCard}>
          <View style={styles.noticeOrangeBar} />
          <Info color="#F59E0B" size={18} style={styles.noticeIcon} />
          <Text style={styles.noticeText}>
            Consulta educacional. Não substitui prescrição, bula, apresentação disponível ou protocolo institucional.
          </Text>
        </View>

        {/* Quick Facts Card (4 Columns Grid) */}
        <View style={styles.factsCard}>
          <View style={styles.factColumn}>
            <BookOpen color="#14B8A6" size={18} />
            <Text style={styles.factLabel}>Classe</Text>
            <Text style={[styles.factVal, { color: colors.text }]} numberOfLines={2}>
              {medication.grupo.split(' e ')[0]}
            </Text>
          </View>
          <View style={styles.factDivider} />
          <View style={styles.factColumn}>
            <Activity color="#14B8A6" size={18} />
            <Text style={styles.factLabel}>Ação</Text>
            <Text style={[styles.factVal, { color: colors.text }]} numberOfLines={2}>
              {medication.altoRisco ? 'Alto Risco' : (medication.controlado ? 'Psicotrópico' : 'Terapêutica')}
            </Text>
          </View>
          <View style={styles.factDivider} />
          <View style={styles.factColumn}>
            <GitBranch color="#14B8A6" size={18} />
            <Text style={styles.factLabel}>Vias</Text>
            <Text style={[styles.factVal, { color: colors.text }]} numberOfLines={2}>
              {viasArray.slice(0, 3).join(', ')}
            </Text>
          </View>
          <View style={styles.factDivider} />
          <View style={styles.factColumn}>
            <Lock color="#14B8A6" size={18} />
            <Text style={styles.factLabel}>Receita</Text>
            <Text style={[styles.factVal, { color: colors.text }]} numberOfLines={2}>
              {medication.controlado ? 'Controlada' : 'Livre'}
            </Text>
          </View>
        </View>

        {/* Indicado Para Section (If present) */}
        {medication.indicacaoResumo && !medication.indicacaoResumo.toLowerCase().includes('consultar bula') && (
          <View style={styles.cardBlock}>
            <View style={styles.cardHeaderRow}>
              <Smile color="#14B8A6" size={18} />
              <Text style={[styles.cardBlockTitle, { color: colors.text }]}>Indicado para</Text>
            </View>
            <Text style={[styles.cardBodyText, { color: colors.textSecondary }]}>
              {medication.indicacaoResumo}
            </Text>
          </View>
        )}

        {/* Vias de Administração Grid */}
        {viasArray.length > 0 && (
          <View style={styles.cardBlock}>
            <View style={styles.cardHeaderRow}>
              <Syringe color="#14B8A6" size={18} />
              <Text style={[styles.cardBlockTitle, { color: colors.text }]}>Vias de administração</Text>
            </View>
            <View style={styles.viasGrid}>
              {viasArray.map((via, idx) => {
                let viaIcon = Pill;
                let viaBg = '#22C55E'; // default green
                if (via === 'EV' || via === 'IV' || via === 'IM' || via === 'SC') {
                  viaIcon = Syringe;
                  viaBg = '#A78BFA'; // roxo para injetáveis
                } else if (via === 'TOP' || via.includes('TÓP')) {
                  viaIcon = Layers;
                  viaBg = '#F59E0B'; // yellow/orange
                } else if (via.includes('INH') || via === 'NAS') {
                  viaIcon = Wind;
                  viaBg = '#06B6D4'; // cyan
                }
                const ViaIcon = viaIcon;

                return (
                  <View key={`${via}-${idx}`} style={[styles.viaGridItem, { backgroundColor: isDark ? '#0B1620' : '#F1F5F9', borderColor: viaBg + '30' }]}>
                    <View style={[styles.viaIconCircle, { backgroundColor: viaBg + '15' }]}>
                      <ViaIcon color={viaBg} size={16} />
                    </View>
                    <Text style={[styles.viaGridName, { color: colors.text }]}>{via}</Text>
                  </View>
                );
              })}
            </View>
          </View>
        )}

        {/* Dose Usual de Referência */}
        {medication.doseUsualReferencia && !medication.doseUsualReferencia.toLowerCase().includes('consultar bula') && (
          <View style={styles.cardBlock}>
            <View style={styles.cardHeaderRow}>
              <FileText color="#14B8A6" size={18} />
              <Text style={[styles.cardBlockTitle, { color: colors.text }]}>Dose usual de referência</Text>
            </View>
            
            <View style={styles.tableContainer}>
              {medication.doseUsualReferencia.split('\n').map((line, idx) => {
                const parts = line.split(/[-—:]/);
                const routePart = parts[0]?.trim();
                const dosePart = parts.slice(1).join('-').trim();

                if (routePart && dosePart) {
                  return (
                    <View key={idx} style={[styles.tableRow, { borderBottomWidth: idx < medication.doseUsualReferencia.split('\n').length - 1 ? 1 : 0, borderBottomColor: isDark ? 'rgba(20, 184, 166, 0.25)' : 'rgba(20, 184, 166, 0.1)' }]}>
                      <View style={styles.tableColRoute}>
                        <Text style={[styles.tableRouteText, { color: colors.textSecondary }]}>{routePart}</Text>
                      </View>
                      <View style={styles.tableColDose}>
                        <Text style={styles.tableDoseText}>{dosePart}</Text>
                      </View>
                    </View>
                  );
                }

                return (
                  <View key={idx} style={[styles.tableRowSingle, { borderBottomWidth: idx < medication.doseUsualReferencia.split('\n').length - 1 ? 1 : 0, borderBottomColor: isDark ? 'rgba(20, 184, 166, 0.25)' : 'rgba(20, 184, 166, 0.1)' }]}>
                    <Text style={[styles.tableRowSingleText, { color: colors.textSecondary }]}>{line}</Text>
                  </View>
                );
              })}
            </View>
            <Text style={styles.tableFooter}>Conforme prescrição e protocolo.</Text>
          </View>
        )}

        {/* Como Preparar / Diluir */}
        {showDilutionCard && (
          <View style={styles.cardBlock}>
            <View style={styles.cardHeaderRow}>
              <Sliders color="#14B8A6" size={18} />
              <Text style={[styles.cardBlockTitle, { color: colors.text }]}>Como preparar/diluir</Text>
            </View>
            
            <View style={styles.stepsContainer}>
              {dilutionText.split(/[\n•-]+/).map(line => line.trim()).filter(Boolean).map((step, idx) => (
                <View key={idx} style={styles.stepRow}>
                  <View style={[styles.stepNumberCircle, { backgroundColor: isDark ? '#0B1620' : '#F1F5F9' }]}>
                    <Text style={styles.stepNumber}>{idx + 1}</Text>
                  </View>
                  <Text style={[styles.stepText, { color: colors.textSecondary }]}>{step}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Pode Diluir em SF 0,9%? */}
        <View style={styles.cardBlock}>
          <View style={styles.cardHeaderRow}>
            <Droplets color="#14B8A6" size={18} />
            <Text style={[styles.cardBlockTitle, { color: colors.text }]}>Pode diluir em SF 0,9%?</Text>
          </View>

          <View style={styles.dilutionMainRow}>
            {medication.podeDiluirEmSF09 === true ? (
              <View style={[styles.dilutionBadge, { backgroundColor: 'rgba(16, 185, 129, 0.12)', borderColor: '#10B981' }]}>
                <CheckCircle color="#10B981" size={16} style={{ marginRight: 6 }} />
                <Text style={[styles.dilutionBadgeText, { color: '#10B981' }]}>Sim</Text>
              </View>
            ) : medication.podeDiluirEmSF09 === false ? (
              <View style={[styles.dilutionBadge, { backgroundColor: 'rgba(239, 68, 68, 0.12)', borderColor: '#EF4444' }]}>
                <AlertCircle color="#EF4444" size={16} style={{ marginRight: 6 }} />
                <Text style={[styles.dilutionBadgeText, { color: '#EF4444' }]}>Não</Text>
              </View>
            ) : (
              <View style={[styles.dilutionBadge, { backgroundColor: 'rgba(245, 158, 11, 0.12)', borderColor: '#F59E0B' }]}>
                <HelpCircle color="#F59E0B" size={16} style={{ marginRight: 6 }} />
                <Text style={[styles.dilutionBadgeText, { color: '#F59E0B' }]}>Depende</Text>
              </View>
            )}
          </View>

          {medication.observacaoSobreSoro && !medication.observacaoSobreSoro.toLowerCase().includes('compatibilidade com soluções') && (
            <Text style={[styles.dilutionNoteText, { color: colors.textSecondary }]}>
              {medication.observacaoSobreSoro}
            </Text>
          )}

          {/* Faint Bag Outline Blended in Card */}
          <View style={styles.faintBagOverlay}>
            <Ionicons name="water-outline" size={82} color={isDark ? 'rgba(20, 184, 166, 0.04)' : 'rgba(20, 184, 166, 0.03)'} />
          </View>
        </View>

        {/* Cuidados Rápidos de Enfermagem (Checklist) */}
        {nursingCareList.length > 0 && (
          <View style={styles.cardBlock}>
            <View style={styles.cardHeaderRow}>
              <CheckCircle color="#14B8A6" size={18} />
              <Text style={[styles.cardBlockTitle, { color: colors.text }]}>Cuidados de enfermagem</Text>
            </View>

            <View style={styles.careChecklist}>
              {nursingCareList.map((care, idx) => (
                <View key={idx} style={[styles.careCheckRow, { borderBottomWidth: idx < nursingCareList.length - 1 ? 1 : 0, borderBottomColor: isDark ? 'rgba(31, 46, 61, 0.3)' : '#F1F5F9' }]}>
                  <View style={[styles.checklistIconCircle, { backgroundColor: isDark ? 'rgba(20, 184, 166, 0.1)' : '#E6FFFA' }]}>
                    <Check color="#14B8A6" size={12} strokeWidth={3} />
                  </View>
                  <Text style={[styles.careCheckText, { color: colors.textSecondary }]}>{care}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Efeitos Adversos Principais */}
        {adverseEffectsList.length > 0 && (
          <View style={styles.cardBlock}>
            <View style={styles.cardHeaderRow}>
              <AlertTriangle color="#14B8A6" size={18} />
              <Text style={[styles.cardBlockTitle, { color: colors.text }]}>Efeitos adversos principais</Text>
            </View>

            <View style={styles.adverseChipsWrap}>
              {adverseEffectsList.map((effect, idx) => (
                <View key={idx} style={[styles.adverseChip, { borderColor: isDark ? 'rgba(239, 68, 68, 0.25)' : '#FCA5A5', backgroundColor: isDark ? '#0C0E12' : '#FEF2F2' }]}>
                  <AlertCircle color="#EF4444" size={11} style={{ marginRight: 4 }} />
                  <Text style={[styles.adverseChipText, { color: isDark ? '#FCA5A5' : '#C2410C' }]}>{effect}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Dose Calculator Block (Integrated as the mockup button) */}
        {medication.possuiCalculadoraDose && medication.tipoCalculadoraDose ? (
          <DoseCalculatorBlock medication={medication} type={medication.tipoCalculadoraDose} />
        ) : null}

        {/* Airmedys Action Button */}
        <Pressable onPress={handleOpenAssistant} style={styles.airmedysButton}>
          <View style={styles.airmedysIconCircle}>
            <Headphones color="#14B8A6" size={18} />
          </View>
          <View style={styles.airmedysBody}>
            <Text style={[styles.airmedysTitle, { color: colors.text }]}>Dúvida sobre este medicamento?</Text>
            <Text style={styles.airmedysSubtitle}>Abrir Airmedys</Text>
          </View>
          <ChevronRight color={colors.muted} size={18} />
        </Pressable>

        {/* Collapsible Sources Section */}
        <View style={styles.sourcesWrapper}>
          <Pressable onPress={() => setShowSources(prev => !prev)} style={styles.sourcesHeaderToggle}>
            <Text style={styles.sourcesToggleText}>Fontes consultadas</Text>
            <Ionicons name={showSources ? "chevron-up" : "chevron-down"} size={16} color={colors.muted} />
          </Pressable>
          
          {showSources && (
            <View style={styles.sourcesCard}>
              {medication.fonte ? (
                <Text style={styles.sourceText}>- {medication.fonte}</Text>
              ) : (
                <Text style={styles.sourceText}>- Bulário Eletrônico da Anvisa, Rename e bula profissional.</Text>
              )}
              <Text style={styles.sourceMeta}>
                Última revisão: {medication.dataRevisao ?? medication.ultimaRevisao ?? '2026-05-20'} • Status: {medication.statusRevisao}
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

// ─────────────────────────────────────────────────────────────
// Dynamic Medication Class Illustration
// ─────────────────────────────────────────────────────────────
function MedicationClassIllustration({ group, isDark }: { group: string; isDark: boolean }) {
  const normalizedGroup = group.toLowerCase();
  
  let IconComponent = Stethoscope;
  let themeColor = '#14B8A6'; // Teal
  
  if (normalizedGroup.includes('corticoide')) {
    IconComponent = Syringe;
    themeColor = '#A78BFA'; // Purple/violet
  } else if (normalizedGroup.includes('analgesico') || normalizedGroup.includes('antitérmico')) {
    IconComponent = Pill;
    themeColor = '#10B981'; // Green
  } else if (normalizedGroup.includes('antibiotico') || normalizedGroup.includes('antifungico') || normalizedGroup.includes('antiviral')) {
    IconComponent = ShieldAlert;
    themeColor = '#3B82F6'; // Blue
  } else if (normalizedGroup.includes('anti-inflamatorio')) {
    IconComponent = Flame;
    themeColor = '#EF4444'; // Red
  } else if (normalizedGroup.includes('antiemetico')) {
    IconComponent = Droplets;
    themeColor = '#06B6D4'; // Cyan
  } else if (normalizedGroup.includes('anticoagulante') || normalizedGroup.includes('antiagregante')) {
    IconComponent = Activity;
    themeColor = '#EC4899'; // Pink
  } else if (normalizedGroup.includes('cardio') || normalizedGroup.includes('hipertensivo') || normalizedGroup.includes('diuretico')) {
    IconComponent = Heart;
    themeColor = '#F43F5E'; // Rose
  } else if (normalizedGroup.includes('diabet') || normalizedGroup.includes('insulin') || normalizedGroup.includes('endocrino')) {
    IconComponent = Sparkles;
    themeColor = '#F59E0B'; // Amber
  } else if (normalizedGroup.includes('gastro') || normalizedGroup.includes('laxante')) {
    IconComponent = Layers;
    themeColor = '#D97706'; // Orange
  } else if (normalizedGroup.includes('broncodilatador') || normalizedGroup.includes('respiratorio') || normalizedGroup.includes('alerg')) {
    IconComponent = Wind;
    themeColor = '#8B5CF6'; // Violet
  } else if (normalizedGroup.includes('neuro') || normalizedGroup.includes('psiquiatr') || normalizedGroup.includes('seda') || normalizedGroup.includes('anestes')) {
    IconComponent = Brain;
    themeColor = '#A855F7'; // Purple
  } else if (normalizedGroup.includes('dermatolog') || normalizedGroup.includes('topico')) {
    IconComponent = Smile;
    themeColor = '#14B8A6'; // Teal
  }

  const RenderIcon = IconComponent;

  return (
    <View style={illustrationStyles.container}>
      <View style={[illustrationStyles.glow, { backgroundColor: themeColor + '18' }]} />
      <View style={[illustrationStyles.iconBg, { backgroundColor: isDark ? '#080E14' : '#F1F5F9', borderColor: themeColor + '40' }]}>
        <RenderIcon color={themeColor} size={28} />
      </View>
    </View>
  );
}

const illustrationStyles = StyleSheet.create({
  container: {
    width: 64,
    height: 64,
    marginRight: 16,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  glow: {
    position: 'absolute',
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  iconBg: {
    width: 54,
    height: 54,
    borderRadius: 18,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    zIndex: 1,
  },
});

// ─────────────────────────────────────────────────────────────
// Calculator components (retained from original logic, styled)
// ─────────────────────────────────────────────────────────────
interface DoseValidationResult {
  type: 'validacaoDoseSegura';
  actualMgKg: number;
  status: 'safe' | 'underdose' | 'overdose' | 'pending';
  minMgKg?: number | null;
  maxMgKg?: number | null;
  maxDiariaMg?: number | null;
  isDailyOverdose: boolean;
  prescribedDose: number;
  observacao?: string | null;
}

function DoseValidationResultCard({ result }: { result: DoseValidationResult }) {
  const { colors: appColors, isDark } = useAppTheme();
  const styles = useMemo(() => getStyles(appColors, isDark), [appColors, isDark]);

  const theme = useMemo(() => {
    return {
      safe: {
        bg: isDark ? 'rgba(16, 185, 129, 0.12)' : '#ECFDF5',
        border: '#10B981',
        text: isDark ? '#A7F3D0' : '#065F46',
        titleColor: isDark ? '#34D399' : '#047857',
        icon: 'checkmark-circle',
        title: 'Dosagem Segura (Adequada)'
      },
      underdose: {
        bg: isDark ? 'rgba(245, 158, 11, 0.12)' : '#FFFBEB',
        border: '#F59E0B',
        text: isDark ? '#FDE68A' : '#78350F',
        titleColor: isDark ? '#FBBF24' : '#B45309',
        icon: 'warning',
        title: 'Atenção: Subdose Recomendada'
      },
      overdose: {
        bg: isDark ? 'rgba(239, 68, 68, 0.12)' : '#FEF2F2',
        border: '#EF4444',
        text: isDark ? '#FCA5A5' : '#7F1D1D',
        titleColor: isDark ? '#F87171' : '#B91C1C',
        icon: 'alert-circle',
        title: 'Alerta Crítico: Sobredose / Toxicidade'
      },
      pending: {
        bg: isDark ? 'rgba(148, 163, 184, 0.1)' : '#F8FAFC',
        border: '#CBD5E1',
        text: isDark ? '#E2E8F0' : '#334155',
        titleColor: isDark ? '#94A3B8' : '#475569',
        icon: 'help-circle',
        title: 'Validação de Segurança Pendente'
      }
    }[result.status];
  }, [isDark, result.status]);

  return (
    <View style={[styles.calcResult, { backgroundColor: theme.bg, borderColor: theme.border, borderWidth: 1.5 }]}>
      <View style={styles.calcResultHeader}>
        <Ionicons color={theme.border} name={theme.icon as any} size={24} />
        <Text style={[styles.calcResultTitle, { color: theme.titleColor }]}>{theme.title}</Text>
      </View>

      <View style={{ marginVertical: 10, gap: 4 }}>
        <Text style={{ fontSize: 15, color: appColors.textSoft }}>
          Dose Relativa Calculada:{' '}
          <Text style={{ fontWeight: 'bold', fontSize: 18, color: theme.text }}>
            {formatNumber(result.actualMgKg)} mg/kg
          </Text>
        </Text>

        {result.status !== 'pending' && (
          <Text style={{ fontSize: 13, color: appColors.muted }}>
            Faixa recomendada: {result.minMgKg ? `${formatNumber(result.minMgKg)}` : '0'} a{' '}
            {result.maxMgKg ? `${formatNumber(result.maxMgKg)} mg/kg` : 'N/A'}
          </Text>
        )}
      </View>

      {result.isDailyOverdose && (
        <View style={{
          backgroundColor: isDark ? 'rgba(239, 68, 68, 0.16)' : '#FFE2E2',
          padding: 10,
          borderRadius: 8,
          marginTop: 8,
          borderColor: isDark ? 'rgba(239, 68, 68, 0.4)' : '#FCA5A5',
          borderWidth: 1
        }}>
          <Text style={{ color: isDark ? '#FCA5A5' : '#DC2626', fontSize: 13, fontWeight: '700' }}>
            A dose única/total informada ({formatNumber(result.prescribedDose)} mg) excede o limite máximo diário absoluto recomendado de {formatNumber(result.maxDiariaMg || 0)} mg.
          </Text>
        </View>
      )}

      {result.status === 'underdose' && (
        <Text style={{ color: theme.text, fontSize: 13, marginTop: 4, fontWeight: '600' }}>
          A dose informada está abaixo do limite terapêutico recomendado de {formatNumber(result.minMgKg || 0)} mg/kg.
        </Text>
      )}

      {result.status === 'overdose' && !result.isDailyOverdose && (
        <Text style={{ color: theme.text, fontSize: 13, marginTop: 4, fontWeight: '600' }}>
          A dose informada excede o limite seguro recomendado de {formatNumber(result.maxMgKg || 0)} mg/kg. Risco elevado de efeitos adversos e toxicidade!
        </Text>
      )}

      {result.status === 'pending' && (
        <Text style={{ color: theme.text, fontSize: 13, marginTop: 4, fontStyle: 'italic' }}>
          Faltam parâmetros específicos na base de dados para validação automatizada. Verifique os limites de segurança na bula ou protocolo institucional.
        </Text>
      )}

      {result.observacao ? (
        <View style={{ marginTop: 12, borderTopWidth: 1, borderTopColor: theme.border + '40', paddingTop: 8 }}>
          <Text style={{ color: theme.text, fontSize: 12, fontStyle: 'italic', fontWeight: '500' }}>
            💡 Observação Clínica: {result.observacao}
          </Text>
        </View>
      ) : null}
    </View>
  );
}

function DoseCalculatorBlock({ type, medication }: { type: MedicationDoseCalculatorType; medication?: Medication }) {
  const { colors, isDark } = useAppTheme();
  const styles = useMemo(() => getStyles(colors, isDark), [colors, isDark]);

  const [open, setOpen] = useState(false);
  const [values, setValues] = useState<Record<string, string>>({});

  const result = useMemo(() => calculateDose(type, values, medication), [type, values, medication]);
  const inputs = useMemo(() => getCalculatorInputs(type), [type]);

  const isValidation = result && typeof result === 'object' && result.type === 'validacaoDoseSegura';

  function setField(key: string, value: string) {
    const cleaned = value.replace(/[^0-9.,]/g, '');
    setValues((current) => ({ ...current, [key]: cleaned }));
  }

  function clearFields() {
    setValues({});
  }

  if (!open) {
    return (
      <Pressable onPress={() => setOpen(true)} style={styles.calculatorToggle}>
        <View style={styles.airmedysIconCircleTeal}>
          <Ionicons color="#FFFFFF" name="calculator" size={18} />
        </View>
        <View style={styles.airmedysBody}>
          <Text style={styles.calculatorToggleText}>Calcular dose</Text>
          <Text style={styles.calculatorToggleSubtext}>Abrir calculadoras relacionadas</Text>
        </View>
        <ChevronRight color="#FFFFFF" size={18} />
      </Pressable>
    );
  }

  return (
    <View style={styles.calculatorCard}>
      <View style={styles.calculatorHeader}>
        <View style={styles.calculatorHeaderCopy}>
          <Text style={[styles.calculatorTitle, { color: colors.text }]}>Calculadora</Text>
          <Text style={styles.calculatorSubtitle}>{getCalculatorDescription(type)}</Text>
        </View>
        <View style={styles.calculatorHeaderActions}>
          {Object.keys(values).length > 0 && (
            <Pressable onPress={clearFields} style={[styles.closeButton, { backgroundColor: isDark ? '#0B1620' : '#F1F5F9' }]}>
              <Ionicons color={colors.textSoft} name="refresh" size={18} />
            </Pressable>
          )}
          <Pressable onPress={() => setOpen(false)} style={[styles.closeButton, { backgroundColor: isDark ? '#0B1620' : '#F1F5F9' }]}>
            <Ionicons color={colors.textSoft} name="close" size={18} />
          </Pressable>
        </View>
      </View>
 
      <View style={styles.calcInputsContainer}>
        {inputs.map((input) => (
          <View key={input.id} style={styles.calcInputBlock}>
            <Text style={[styles.calcLabel, { color: colors.text }]}>{input.label}</Text>
            <View style={styles.calcInputWrapper}>
              <View style={styles.calcInputIconBox}>
                <Ionicons color={colors.textSoft} name={input.icon as any} size={20} />
              </View>
              <TextInput
                keyboardType="numeric"
                onChangeText={(value) => setField(input.id, value)}
                placeholder={input.placeholder}
                placeholderTextColor={colors.muted}
                style={[styles.calcInput, { color: colors.text }]}
                value={values[input.id] ?? ''}
              />
              <View style={styles.calcInputUnitBox}>
                <Text style={styles.calcInputUnit}>{input.unit}</Text>
              </View>
            </View>
          </View>
        ))}
      </View>

      {result ? (
        isValidation ? (
          <DoseValidationResultCard result={result as DoseValidationResult} />
        ) : (
          <View style={styles.calcResult}>
            <View style={styles.calcResultHeader}>
              <Ionicons color="#14B8A6" name="checkmark-circle" size={24} />
              <Text style={styles.calcResultTitle}>Resultado</Text>
            </View>
            <Text style={styles.calcResultText}>{result as string}</Text>
          </View>
        )
      ) : null}
    </View>
  );
}

function getCalculatorDescription(type: MedicationDoseCalculatorType) {
  switch (type) {
    case 'dosePorPeso': return 'Cálculo de mg por kg de peso';
    case 'gotejamento': return 'Gotas e ml/h';
    case 'diluicao': return 'Regra de três para aspiração';
    case 'doseMaximaDia': return 'Avaliação de limite diário';
    case 'insulina': return 'Conversão de UI para volume';
    case 'emergencia': return 'Volume a partir de dose alvo';
    case 'infusaoContinua': return 'Bomba de Infusão Contínua (mL/h)';
    case 'nebulizacao': return 'Volume final de inalação';
    case 'validacaoDoseSegura': return 'Validação de dose segura (legal)';
  }
}

function getCalculatorInputs(type: MedicationDoseCalculatorType) {
  switch (type) {
    case 'dosePorPeso':
      return [
        { id: 'weight', label: 'Peso Corporal', placeholder: 'Ex: 70', unit: 'kg', icon: 'body' },
        { id: 'mgkg', label: 'Dose informada', placeholder: 'Ex: 10', unit: 'mg/kg', icon: 'medkit' }
      ];
    case 'gotejamento':
      return [
        { id: 'volume', label: 'Volume Total', placeholder: 'Ex: 500', unit: 'mL', icon: 'water' },
        { id: 'hours', label: 'Tempo de Infusão', placeholder: 'Ex: 4', unit: 'h', icon: 'time' }
      ];
    case 'diluicao':
      return [
        { id: 'availableMg', label: 'Apresentação (Massa)', placeholder: 'Ex: 500', unit: 'mg', icon: 'cube' },
        { id: 'availableMl', label: 'Apresentação (Volume)', placeholder: 'Ex: 10', unit: 'mL', icon: 'flask' },
        { id: 'targetMg', label: 'Dose desejada', placeholder: 'Ex: 125', unit: 'mg', icon: 'create' }
      ];
    case 'doseMaximaDia':
      return [
        { id: 'dose', label: 'Dose por Administração', placeholder: 'Ex: 500', unit: 'mg', icon: 'medical' },
        { id: 'times', label: 'Frequência Diária', placeholder: 'Ex: 4', unit: 'x', icon: 'sync' },
        { id: 'limit', label: 'Dose Máxima', placeholder: 'Ex: 4000', unit: 'mg/dia', icon: 'warning' }
      ];
    case 'insulina':
      return [
        { id: 'units', label: 'Dose informada', placeholder: 'Ex: 10', unit: 'UI', icon: 'water' },
        { id: 'concentration', label: 'Concentração', placeholder: 'Ex: 100', unit: 'UI/mL', icon: 'color-fill' }
      ];
    case 'emergencia':
      return [
        { id: 'targetDose', label: 'Dose Alvo', placeholder: 'Ex: 0,3', unit: 'mg', icon: 'flash' },
        { id: 'concentration', label: 'Concentração Ampola', placeholder: 'Ex: 1', unit: 'mg/mL', icon: 'flask' }
      ];
    case 'infusaoContinua':
      return [
        { id: 'doseHour', label: 'Velocidade Alvo', placeholder: 'Ex: 4', unit: 'mg/h', icon: 'speedometer' },
        { id: 'concentration', label: 'Concentração Solução', placeholder: 'Ex: 16', unit: 'mg/mL', icon: 'water' }
      ];
    case 'nebulizacao':
      return [
        { id: 'medicationVolume', label: 'Fármaco', placeholder: 'Ex: 0,5', unit: 'mL', icon: 'water' },
        { id: 'diluentVolume', label: 'Diluente (SF 0,9%)', placeholder: 'Ex: 3', unit: 'mL', icon: 'color-fill' }
      ];
    case 'validacaoDoseSegura':
      return [
        { id: 'weight', label: 'Peso do Paciente', placeholder: 'Ex: 70', unit: 'kg', icon: 'body' },
        { id: 'prescribedDose', label: 'Dose informada (total)', placeholder: 'Ex: 500', unit: 'mg', icon: 'medical' }
      ];
  }
}

function calculateDose(type: MedicationDoseCalculatorType, values: Record<string, string>, medication?: Medication): string | DoseValidationResult | null {
  const getNumber = (key: string) => {
    const raw = values[key]?.replace(',', '.');
    const parsed = Number(raw);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
  };

  if (type === 'dosePorPeso') {
    const weight = getNumber('weight');
    const mgkg = getNumber('mgkg');
    return weight && mgkg ? `${formatNumber(weight * mgkg)} mg` : null;
  }

  if (type === 'gotejamento') {
    const volume = getNumber('volume');
    const hours = getNumber('hours');
    if (!volume || !hours) return null;
    const mlh = volume / hours;
    const drops = (volume * 20) / (hours * 60);
    return `${formatNumber(mlh)} mL/h\n${formatNumber(drops)} gotas/min`;
  }

  if (type === 'diluicao') {
    const availableMg = getNumber('availableMg');
    const availableMl = getNumber('availableMl');
    const targetMg = getNumber('targetMg');
    return availableMg && availableMl && targetMg
      ? `Aspirar ${formatNumber((targetMg * availableMl) / availableMg)} mL.`
      : null;
  }

  if (type === 'insulina') {
    const units = getNumber('units');
    const concentration = getNumber('concentration');
    return units && concentration ? `Aspirar ${formatNumber(units / concentration)} mL.` : null;
  }

  if (type === 'emergencia') {
    const targetDose = getNumber('targetDose');
    const concentration = getNumber('concentration');
    return targetDose && concentration ? `Administrar ${formatNumber(targetDose / concentration)} mL.` : null;
  }

  if (type === 'infusaoContinua') {
    const doseHour = getNumber('doseHour');
    const concentration = getNumber('concentration');
    return doseHour && concentration ? `Configurar BIC para ${formatNumber(doseHour / concentration)} mL/h.` : null;
  }

  if (type === 'nebulizacao') {
    const medicationVolume = getNumber('medicationVolume');
    const diluentVolume = getNumber('diluentVolume');
    return medicationVolume && diluentVolume ? `Volume final na máscara: ${formatNumber(medicationVolume + diluentVolume)} mL.` : null;
  }

  if (type === 'validacaoDoseSegura') {
    const weight = getNumber('weight');
    const prescribedDose = getNumber('prescribedDose');
    
    if (weight && prescribedDose) {
      const actualMgKg = prescribedDose / weight;
      const safeRange = medication?.faixaDoseSegura;
      
      if (!safeRange || (safeRange.minMgKg == null && safeRange.maxMgKg == null && safeRange.maxDiariaMg == null)) {
        return {
          type: 'validacaoDoseSegura',
          actualMgKg,
          status: 'pending',
          isDailyOverdose: false,
          prescribedDose
        };
      }

      let status: 'safe' | 'underdose' | 'overdose' = 'safe';
      if (safeRange.minMgKg && actualMgKg < safeRange.minMgKg) {
        status = 'underdose';
      } else if (safeRange.maxMgKg && actualMgKg > safeRange.maxMgKg) {
        status = 'overdose';
      }

      const isDailyOverdose = Boolean(safeRange.maxDiariaMg && prescribedDose > safeRange.maxDiariaMg);

      return {
        type: 'validacaoDoseSegura',
        actualMgKg,
        status: isDailyOverdose ? 'overdose' : status,
        minMgKg: safeRange.minMgKg,
        maxMgKg: safeRange.maxMgKg,
        maxDiariaMg: safeRange.maxDiariaMg,
        isDailyOverdose,
        prescribedDose,
        observacao: safeRange.observacao
      };
    }
    return null;
  }

  if (type === 'doseMaximaDia') {
    const dose = getNumber('dose');
    const times = getNumber('times');
    const limit = getNumber('limit');

    if (dose && times && limit) {
      const total = dose * times;
      if (total > limit) {
        return `⚠️ ALERTA: A dose total diária de ${formatNumber(total)} mg ULTRAPASSA o limite de ${formatNumber(limit)} mg/dia.`;
      }
      return `Dose diária: ${formatNumber(total)} mg\nDentro do limite seguro (${formatNumber(limit)} mg/dia).`;
    }
  }

  return null;
}

function formatNumber(value: number) {
  return value.toLocaleString('pt-BR', {
    maximumFractionDigits: 2,
    minimumFractionDigits: 0
  });
}

// ─────────────────────────────────────────────────────────────
// Dynamic Theme-based Styles
// ─────────────────────────────────────────────────────────────
const getStyles = (colors: AppThemeColors, isDark: boolean) =>
  StyleSheet.create({
    container: {
      flex: 1,
      marginHorizontal: -20,
      marginTop: -18,
      backgroundColor: isDark ? '#050B12' : '#F1F5F9',
    },
    center: {
      justifyContent: 'center',
      alignItems: 'center',
      padding: 24,
    },
    scrollContent: {
      paddingHorizontal: 16,
      paddingTop: 18,
      paddingBottom: 140
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 16,
      paddingTop: 8,
    },
    backButton: {
      width: 38,
      height: 38,
      borderRadius: 19,
      alignItems: 'flex-start',
      justifyContent: 'center'
    },
    headerTitle: {
      fontSize: 18,
      fontWeight: '900',
      color: colors.text,
      flex: 1,
      textAlign: 'center',
      marginHorizontal: 12,
    },
    favoriteBtn: {
      width: 38,
      height: 38,
      borderRadius: 19,
      backgroundColor: isDark ? '#0B1620' : '#FFFFFF',
      borderWidth: 1,
      borderColor: isDark ? '#1F2E3D' : '#E2E8F0',
      alignItems: 'center',
      justifyContent: 'center',
    },
    favoriteBtnActive: {
      backgroundColor: '#14B8A6',
      borderColor: '#14B8A6',
    },
    heroCard: {
      flexDirection: 'row',
      borderRadius: 22,
      borderWidth: 1,
      padding: 16,
      marginBottom: 16,
      alignItems: 'center',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: isDark ? 0.25 : 0.05,
      shadowRadius: 10,
      elevation: 4,
    },
    heroRight: {
      flex: 1,
    },
    classBadge: {
      alignSelf: 'flex-start',
      paddingHorizontal: 8,
      paddingVertical: 3,
      borderRadius: 6,
      marginBottom: 4,
    },
    classBadgeText: {
      color: '#14B8A6',
      fontSize: 8.5,
      fontWeight: '900',
      letterSpacing: 0.5,
    },
    medNameTitle: {
      fontSize: 22,
      fontWeight: '900',
      marginBottom: 6,
    },
    medShortDesc: {
      fontSize: 12,
      color: colors.textSecondary,
      lineHeight: 16,
      marginBottom: 10,
      fontWeight: '500',
    },
    heroTagsRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 5,
      marginBottom: 10,
    },
    flagBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 3,
      borderWidth: 1,
      borderRadius: 6,
      paddingHorizontal: 6,
      paddingVertical: 2.5,
    },
    flagBadgeText: {
      fontSize: 8.5,
      fontWeight: '800',
      textTransform: 'uppercase',
    },
    heroViasRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 4,
    },
    viaPill: {
      paddingHorizontal: 8,
      paddingVertical: 2,
      borderRadius: 999,
      borderWidth: 1,
      backgroundColor: isDark ? 'rgba(255,255,255,0.03)' : '#FFFFFF',
      borderColor: isDark ? 'rgba(20, 184, 166, 0.25)' : 'rgba(20, 184, 166, 0.1)',
    },
    viaPillText: {
      fontSize: 9,
      fontWeight: '800',
      color: colors.textSecondary,
    },
    noticeCard: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: isDark ? '#0F1318' : '#FFFBEB',
      borderWidth: 1,
      borderColor: '#F59E0B',
      borderRadius: 12,
      padding: 10,
      marginBottom: 16,
      position: 'relative',
      overflow: 'hidden',
    },
    noticeOrangeBar: {
      position: 'absolute',
      left: 0,
      top: 0,
      bottom: 0,
      width: 4,
      backgroundColor: '#F59E0B',
    },
    noticeIcon: {
      marginLeft: 6,
      marginRight: 10,
    },
    noticeText: {
      flex: 1,
      fontSize: 11,
      fontWeight: '600',
      color: isDark ? '#F59E0B' : '#B45309',
      lineHeight: 15,
    },
    factsCard: {
      flexDirection: 'row',
      borderRadius: 16,
      borderWidth: 1,
      paddingVertical: 12,
      marginBottom: 16,
      alignItems: 'center',
      justifyContent: 'space-around',
      backgroundColor: isDark ? '#101923' : '#FFFFFF',
      borderColor: isDark ? 'rgba(20, 184, 166, 0.25)' : 'rgba(20, 184, 166, 0.1)',
    },
    factColumn: {
      flex: 1,
      alignItems: 'center',
      paddingHorizontal: 4,
    },
    factLabel: {
      fontSize: 9,
      fontWeight: '700',
      color: colors.muted,
      textTransform: 'uppercase',
      marginTop: 6,
      marginBottom: 2,
    },
    factVal: {
      fontSize: 11,
      fontWeight: '800',
      textAlign: 'center',
      lineHeight: 14,
    },
    factDivider: {
      width: 1,
      height: 36,
      backgroundColor: isDark ? 'rgba(20, 184, 166, 0.25)' : '#E2E8F0',
    },
    cardBlock: {
      borderRadius: 18,
      borderWidth: 1,
      padding: 16,
      marginBottom: 12,
      position: 'relative',
      overflow: 'hidden',
      backgroundColor: isDark ? '#101923' : '#FFFFFF',
      borderColor: isDark ? 'rgba(20, 184, 166, 0.25)' : 'rgba(20, 184, 166, 0.1)',
    },
    cardHeaderRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      marginBottom: 12,
    },
    cardBlockTitle: {
      fontSize: 14,
      fontWeight: '800',
      textTransform: 'uppercase',
      letterSpacing: 0.5,
    },
    cardBodyText: {
      fontSize: 13,
      lineHeight: 20,
      fontWeight: '500',
    },
    viasGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 10,
    },
    viaGridItem: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 12,
      paddingVertical: 8,
      borderRadius: 12,
      borderWidth: 1,
      minWidth: 76,
      justifyContent: 'center',
      gap: 6,
    },
    viaIconCircle: {
      width: 24,
      height: 24,
      borderRadius: 12,
      alignItems: 'center',
      justifyContent: 'center',
    },
    viaGridName: {
      fontSize: 12,
      fontWeight: '800',
    },
    tableContainer: {
      borderWidth: 1,
      borderRadius: 12,
      overflow: 'hidden',
      borderColor: isDark ? 'rgba(20, 184, 166, 0.25)' : 'rgba(20, 184, 166, 0.1)',
    },
    tableRow: {
      flexDirection: 'row',
      minHeight: 38,
      alignItems: 'center',
    },
    tableColRoute: {
      flex: 3,
      paddingHorizontal: 12,
      paddingVertical: 8,
    },
    tableRouteText: {
      fontSize: 12,
      fontWeight: '800',
    },
    tableColDose: {
      flex: 5,
      paddingHorizontal: 12,
      paddingVertical: 8,
    },
    tableDoseText: {
      fontSize: 13,
      color: '#14B8A6',
      fontWeight: '800',
    },
    tableRowSingle: {
      paddingHorizontal: 12,
      paddingVertical: 8,
    },
    tableRowSingleText: {
      fontSize: 12.5,
      fontWeight: '600',
      lineHeight: 18,
    },
    tableFooter: {
      fontSize: 10,
      color: colors.muted,
      marginTop: 8,
      textAlign: 'right',
      fontWeight: '600',
    },
    stepsContainer: {
      gap: 10,
    },
    stepRow: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: 10,
    },
    stepNumberCircle: {
      width: 24,
      height: 24,
      borderRadius: 12,
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: 2,
    },
    stepNumber: {
      fontSize: 11,
      fontWeight: '900',
      color: '#14B8A6',
    },
    stepText: {
      flex: 1,
      fontSize: 13,
      lineHeight: 19,
      fontWeight: '600',
    },
    dilutionMainRow: {
      flexDirection: 'row',
      marginBottom: 8,
    },
    dilutionBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 10,
      borderWidth: 1,
    },
    dilutionBadgeText: {
      fontSize: 13,
      fontWeight: '800',
    },
    dilutionNoteText: {
      fontSize: 12,
      lineHeight: 18,
      fontWeight: '600',
      marginTop: 4,
    },
    faintBagOverlay: {
      position: 'absolute',
      right: 0,
      bottom: -15,
      opacity: 0.8,
    },
    careChecklist: {
      gap: 0,
    },
    careCheckRow: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 10,
      gap: 10,
    },
    checklistIconCircle: {
      width: 22,
      height: 22,
      borderRadius: 11,
      alignItems: 'center',
      justifyContent: 'center',
    },
    careCheckText: {
      flex: 1,
      fontSize: 12.5,
      fontWeight: '600',
      lineHeight: 18,
    },
    adverseChipsWrap: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 8,
    },
    adverseChip: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 10,
      paddingVertical: 6,
      borderRadius: 8,
      borderWidth: 1,
    },
    adverseChipText: {
      fontSize: 11,
      fontWeight: '800',
    },
    calculatorToggle: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#14B8A6',
      borderRadius: 18,
      padding: 14,
      marginBottom: 12,
      gap: 12,
      shadowColor: '#14B8A6',
      shadowOffset: { width: 0, height: 3 },
      shadowOpacity: 0.15,
      shadowRadius: 6,
      elevation: 2,
    },
    airmedysIconCircleTeal: {
      width: 36,
      height: 36,
      borderRadius: 18,
      backgroundColor: 'rgba(255,255,255,0.2)',
      alignItems: 'center',
      justifyContent: 'center',
    },
    calculatorToggleText: {
      fontSize: 14,
      fontWeight: '800',
      color: '#FFFFFF',
    },
    calculatorToggleSubtext: {
      fontSize: 11,
      fontWeight: '600',
      color: 'rgba(255, 255, 255, 0.8)',
      marginTop: 2,
    },
    airmedysButton: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: isDark ? '#0B1620' : '#FFFFFF',
      borderWidth: 1,
      borderColor: '#14B8A6',
      borderRadius: 18,
      padding: 14,
      marginBottom: 16,
      gap: 12,
    },
    airmedysIconCircle: {
      width: 36,
      height: 36,
      borderRadius: 18,
      backgroundColor: isDark ? 'rgba(20, 184, 166, 0.12)' : '#E6FFFA',
      alignItems: 'center',
      justifyContent: 'center',
    },
    airmedysBody: {
      flex: 1,
    },
    airmedysTitle: {
      fontSize: 14,
      fontWeight: '800',
    },
    airmedysSubtitle: {
      fontSize: 12,
      fontWeight: '700',
      color: '#14B8A6',
      marginTop: 2,
    },
    sourcesWrapper: {
      marginTop: 10,
    },
    sourcesHeaderToggle: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: 10,
    },
    sourcesToggleText: {
      fontSize: 12,
      fontWeight: '800',
      color: colors.muted,
      textTransform: 'uppercase',
      letterSpacing: 0.5,
    },
    sourcesCard: {
      borderWidth: 1,
      borderRadius: 14,
      padding: 12,
      marginTop: 4,
      backgroundColor: isDark ? '#101923' : '#FFFFFF',
      borderColor: isDark ? 'rgba(20, 184, 166, 0.25)' : 'rgba(20, 184, 166, 0.1)',
    },
    sourceText: {
      color: colors.textSoft,
      fontSize: 12,
      lineHeight: 18,
      fontWeight: '600',
    },
    sourceMeta: {
      color: colors.muted,
      fontSize: 10,
      fontWeight: '700',
      marginTop: 6,
    },
    calculatorCard: {
      borderWidth: 1,
      borderRadius: 20,
      padding: 16,
      marginBottom: 12,
      backgroundColor: isDark ? '#101923' : '#FFFFFF',
      borderColor: isDark ? 'rgba(20, 184, 166, 0.25)' : 'rgba(20, 184, 166, 0.1)',
    },
    calculatorHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 12,
    },
    calculatorHeaderCopy: {
      flex: 1,
    },
    calculatorTitle: {
      fontSize: 16,
      fontWeight: '900',
    },
    calculatorSubtitle: {
      fontSize: 12,
      color: colors.textSoft,
      fontWeight: '600',
      marginTop: 2,
    },
    calculatorHeaderActions: {
      flexDirection: 'row',
      gap: 6,
    },
    closeButton: {
      width: 32,
      height: 32,
      borderRadius: 16,
      alignItems: 'center',
      justifyContent: 'center',
    },
    calcInputsContainer: {
      marginBottom: 12,
    },
    calcInputBlock: {
      marginTop: 8,
    },
    calcLabel: {
      fontSize: 12,
      fontWeight: '800',
      marginBottom: 4,
    },
    calcInputWrapper: {
      flexDirection: 'row',
      height: 44,
      borderWidth: 1,
      borderRadius: 10,
      alignItems: 'center',
      overflow: 'hidden',
      borderColor: isDark ? 'rgba(20, 184, 166, 0.25)' : 'rgba(20, 184, 166, 0.1)',
    },
    calcInputIconBox: {
      width: 38,
      height: '100%',
      alignItems: 'center',
      justifyContent: 'center',
      borderRightWidth: 1,
      borderRightColor: isDark ? 'rgba(20, 184, 166, 0.25)' : 'rgba(20, 184, 166, 0.1)',
    },
    calcInput: {
      flex: 1,
      height: '100%',
      fontSize: 14,
      fontWeight: '600',
      paddingHorizontal: 8,
    },
    calcInputUnitBox: {
      height: '100%',
      justifyContent: 'center',
      paddingHorizontal: 12,
      borderLeftWidth: 1,
      borderLeftColor: isDark ? 'rgba(20, 184, 166, 0.25)' : 'rgba(20, 184, 166, 0.1)',
      backgroundColor: isDark ? '#0B1620' : '#F1F5F9',
    },
    calcInputUnit: {
      fontSize: 11,
      fontWeight: '700',
    },
    calcResult: {
      borderRadius: 12,
      borderWidth: 1,
      padding: 12,
      marginTop: 10,
    },
    calcResultHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      marginBottom: 6,
    },
    calcResultTitle: {
      fontSize: 12,
      fontWeight: '800',
    },
    calcResultText: {
      fontSize: 15,
      fontWeight: '900',
      color: '#14B8A6',
      lineHeight: 22,
    }
  });

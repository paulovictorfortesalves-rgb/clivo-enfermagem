import { type ComponentProps, useEffect, useRef, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';
import * as Clipboard from 'expo-clipboard';

import { RootStackParamList } from '../navigation/types';
import { useAppTheme } from '../theme';

type CprNavigation = NativeStackNavigationProp<RootStackParamList, 'CprTimer'>;
type IoniconName = ComponentProps<typeof Ionicons>['name'];

type CprEvent = {
  id: string;
  name: string;
  timeLabel: string;
  timestamp: number;
  type: 'shock' | 'medication' | 'airway' | 'rhythm_check' | 'start';
};

type QuickChip = {
  label: string;
  icon: IoniconName;
  onPress: () => void;
};

const CYCLE_DURATION_SEC = 120;
const SCREEN_HORIZONTAL_PADDING = 18;
const RECORD_CARD_GAP = 10;
const TOTAL_SEGMENTS = 12;

export function CprTimerScreen() {
  const navigation = useNavigation<CprNavigation>();
  const { width: screenWidth } = useWindowDimensions();
  const { colors, isDark } = useAppTheme();
  
  // Timer States
  const [isRunning, setIsRunning] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [events, setEvents] = useState<CprEvent[]>([]);
  const [showLog, setShowLog] = useState(true);
  const [showCopiedToast, setShowCopiedToast] = useState(false);

  // Metronome visual state
  const [metronomeTick, setMetronomeTick] = useState(false);

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const metronomeRef = useRef<NodeJS.Timeout | null>(null);

  const recordCardWidth =
    (screenWidth - SCREEN_HORIZONTAL_PADDING * 2 - RECORD_CARD_GAP) / 2;

  // Main CPR clock timer
  useEffect(() => {
    if (isRunning) {
      timerRef.current = setInterval(() => {
        setElapsedSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRunning]);

  // Visual Metronome (110 BPM -> approx 545ms per beat)
  useEffect(() => {
    if (isRunning) {
      metronomeRef.current = setInterval(() => {
        setMetronomeTick((prev) => !prev);
      }, 545);
    } else {
      setMetronomeTick(false);
      if (metronomeRef.current) clearInterval(metronomeRef.current);
    }

    return () => {
      if (metronomeRef.current) clearInterval(metronomeRef.current);
    };
  }, [isRunning]);

  function formatTime(totalSeconds: number) {
    const m = Math.floor(totalSeconds / 60)
      .toString()
      .padStart(2, '0');
    const s = (totalSeconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  }

  function navigateToCategory(categoryId: string) {
    navigation.navigate('Category', { categoryId });
  }

  function openSearch(initialQuery: string) {
    navigation.navigate('MainTabs', {
      screen: 'Buscar',
      params: { initialQuery }
    } as any);
  }

  function toggleTimer() {
    if (!isRunning && elapsedSeconds === 0) {
      addEvent('Início da RCP', 'start');
    }
    setIsRunning(!isRunning);
  }

  // Automatic rhythm check at each 2min boundary
  useEffect(() => {
    if (isRunning && elapsedSeconds > 0 && elapsedSeconds % CYCLE_DURATION_SEC === 0) {
      addEvent('Checagem de ritmo', 'rhythm_check');
    }
  }, [elapsedSeconds, isRunning]);

  function resetTimer() {
    setIsRunning(false);
    setElapsedSeconds(0);
    setEvents([]);
  }

  function addEvent(name: string, type: CprEvent['type']) {
    const newEvent: CprEvent = {
      id: Date.now().toString() + Math.random().toString(36).slice(2, 6),
      name,
      timeLabel: formatTime(elapsedSeconds),
      timestamp: Date.now(),
      type
    };
    setEvents((prev) => [newEvent, ...prev]);
  }

  // Copy structured report to clipboard
  function handleCopyReport() {
    if (events.length === 0) return;
    const eventList = events
      .slice()
      .reverse()
      .map(
        (e) =>
          `[${e.timeLabel}] ${e.name} (${new Date(e.timestamp).toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
          })})`
      )
      .join('\n');

    const reportText =
      `--- RELATÓRIO DE RCP (CLIVO) ---\n` +
      `Duração Total: ${formatTime(elapsedSeconds)}\n` +
      `Ciclos Concluídos: ${Math.floor(elapsedSeconds / 120)}\n` +
      `Eventos Registrados:\n${eventList || 'Nenhum evento registrado.'}\n` +
      `--------------------------------`;

    Clipboard.setStringAsync(reportText);
    setShowCopiedToast(true);
    setTimeout(() => setShowCopiedToast(false), 2000);
  }

  // Calculate times since last drug/shock
  function getTimeSinceLastEvent(type: 'shock' | 'airway' | string) {
    const filtered = events.filter((e) => {
      if (type === 'shock') return e.type === 'shock';
      if (type === 'airway') return e.type === 'airway';
      return e.name.toLowerCase().includes(type.toLowerCase());
    });
    if (filtered.length === 0) return 'Nunca';
    const last = filtered[0];
    const secondsAgo = Math.floor((Date.now() - last.timestamp) / 1000);
    if (secondsAgo < 60) return `Há ${secondsAgo}s`;
    return `Há ${Math.floor(secondsAgo / 60)}m`;
  }

  const quickChips: QuickChip[] = [
    {
      label: 'Glasgow',
      icon: 'bar-chart-outline',
      onPress: () => openSearch('Glasgow')
    },
    {
      label: 'PAM',
      icon: 'pulse-outline',
      onPress: () => openSearch('PAM')
    },
    {
      label: 'Gotejamento',
      icon: 'water-outline',
      onPress: () => openSearch('Gotejamento')
    },
    {
      label: 'Medicamentos',
      icon: 'medkit-outline',
      onPress: () => navigateToCategory('medicamentos')
    },
    {
      label: 'Protocolos',
      icon: 'shield-checkmark-outline',
      onPress: () => navigateToCategory('protocolos')
    }
  ];

  // Logic values
  const secondsInCurrentCycle = elapsedSeconds % CYCLE_DURATION_SEC;
  const isTimeToCheckRhythm =
    isRunning && elapsedSeconds > 0 && secondsInCurrentCycle === 0;
  const isApproachingCycleEnd =
    isRunning &&
    CYCLE_DURATION_SEC - secondsInCurrentCycle <= 10 &&
    secondsInCurrentCycle !== 0;

  const currentCycleNumber = Math.floor(elapsedSeconds / CYCLE_DURATION_SEC) + 1;
  const estimatedCompressions = Math.floor(elapsedSeconds * (110 / 60));

  // Determine segments in progress bar
  const activeSegmentsCount = Math.min(
    TOTAL_SEGMENTS,
    Math.floor((secondsInCurrentCycle / CYCLE_DURATION_SEC) * TOTAL_SEGMENTS)
  );

  // Monitor screen main values
  const totalCprFormatted = formatTime(elapsedSeconds);
  const cycleRemainingFormatted = isTimeToCheckRhythm
    ? '00:00'
    : formatTime(CYCLE_DURATION_SEC - secondsInCurrentCycle);

  const eventCounts = {
    shock: events.filter((e) => e.type === 'shock').length,
    adrenaline: events.filter((e) => e.name.includes('Adrenalina')).length,
    amiodarone: events.filter((e) => e.name.includes('Amiodarona')).length,
    airway: events.filter((e) => e.type === 'airway').length
  };

  // Determine colors based on isDark theme
  const timerColor = isTimeToCheckRhythm
    ? (isDark ? '#F59E0B' : '#D97706')
    : isApproachingCycleEnd
      ? (isDark ? '#EF4444' : '#DC2626')
      : (isDark ? '#10B981' : '#059669');

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Modern Curved Header */}
        <View style={styles.emergencyHeader}>
          <View>
            <Text style={[styles.emergencyTitle, { color: isDark ? '#F43F5E' : '#DC2626' }]}>
              EMERGÊNCIA
            </Text>
            <View style={styles.liveIndicator}>
              <View style={[styles.pulseDot, isRunning && styles.pulseDotActive]} />
              <Text style={[styles.liveIndicatorText, { color: isDark ? '#94A3B8' : '#64748B' }]}>
                {isRunning ? 'MONITORAMENTO EM CURSO' : 'CRONÔMETRO DE PRONTIDÃO'}
              </Text>
            </View>
          </View>
          <Pressable
            accessibilityLabel="Fechar modo emergência"
            onPress={() => navigation.goBack()}
            style={[
              styles.closeButton,
              {
                backgroundColor: isDark ? '#1A0B12' : '#FFF5F5',
                borderColor: isDark ? '#4C0519' : '#FEE2E2'
              }
            ]}
          >
            <Ionicons color="#EF4444" name="close" size={24} />
          </Pressable>
        </View>

        {/* ── CENTRAL TELEMETRY CLINICAL MONITOR ── */}
        <LinearGradient
          colors={isDark ? ['#0F1E36', '#090F1C'] : ['#FFFFFF', '#F8FAFC']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.telemetryCard, { borderColor: isDark ? '#263C5F' : '#CBD5E1' }]}
        >
          {/* Faint Medical Grid Background */}
          <View style={styles.gridOverlay}>
            {[...Array(6)].map((_, i) => (
              <View
                key={`h-${i}`}
                style={[
                  styles.gridLineH,
                  {
                    top: `${(i + 1) * 16.6}%`,
                    backgroundColor: isDark ? 'rgba(56, 189, 248, 0.04)' : 'rgba(14, 165, 233, 0.05)'
                  }
                ]}
              />
            ))}
            {[...Array(8)].map((_, i) => (
              <View
                key={`v-${i}`}
                style={[
                  styles.gridLineV,
                  {
                    left: `${(i + 1) * 12.5}%`,
                    backgroundColor: isDark ? 'rgba(56, 189, 248, 0.04)' : 'rgba(14, 165, 233, 0.05)'
                  }
                ]}
              />
            ))}
          </View>

          {/* Monitor Header Status row */}
          <View style={styles.monitorHeaderRow}>
            <View style={styles.monitorTitleBox}>
              <Ionicons color={isDark ? '#38BDF8' : '#0284C7'} name="pulse" size={16} />
              <Text style={[styles.monitorHeaderText, { color: isDark ? '#38BDF8' : '#0284C7' }]}>
                ECG TELEMETRY CONSOLE
              </Text>
            </View>

            {/* Heartbeat Flashing Metronome */}
            <View
              style={[
                styles.metronomeBox,
                {
                  backgroundColor: isDark ? '#070C15' : '#F1F5F9',
                  borderColor: isDark ? '#1E2E4A' : '#E2E8F0'
                }
              ]}
            >
              <Ionicons
                name="heart"
                size={16}
                color={metronomeTick ? '#EF4444' : isDark ? '#475569' : '#94A3B8'}
                style={[
                  styles.heartPulseIcon,
                  metronomeTick && { transform: [{ scale: 1.25 }] }
                ]}
              />
              <Text
                style={[
                  styles.metronomeBpmText,
                  { color: isDark ? '#64748B' : '#64748B' },
                  metronomeTick && styles.metronomeBpmActive
                ]}
              >
                110 BPM
              </Text>
            </View>
          </View>

          {/* Large Full-Width Timer Panel to completely prevent wrapping */}
          <View
            style={[
              styles.metricBigBoxFull,
              {
                backgroundColor: isDark ? '#070C15D0' : '#FFFFFF',
                borderColor: isDark ? '#1E3A8A' : '#93C5FD'
              }
            ]}
          >
            <Text style={[styles.metricBoxLabel, { color: isDark ? '#38BDF8' : '#0284C7' }]}>
              CONTAGEM REGRESSIVA DO CICLO
            </Text>
            <Text
              style={[
                styles.metricBigTimer,
                { color: timerColor },
                isDark && {
                  textShadowColor: timerColor + '44',
                  textShadowRadius: 10
                }
              ]}
            >
              {cycleRemainingFormatted}
            </Text>
            <Text style={[styles.metricBoxSubText, { color: isDark ? '#64748B' : '#475569' }]}>
              PRÓXIMA CHECAGEM DE RITMO (2 MIN)
            </Text>
          </View>

          {/* General Stats - Horizontal Row Layout */}
          <View
            style={[
              styles.metricsHorizontalRow,
              {
                backgroundColor: isDark ? '#070C15BF' : '#F8FAFC',
                borderColor: isDark ? '#1E2E4A' : '#E2E8F0'
              }
            ]}
          >
            <View style={styles.sidebarItem}>
              <Text style={[styles.sidebarLabel, { color: isDark ? '#64748B' : '#475569' }]}>
                TEMPO TOTAL
              </Text>
              <Text style={[styles.sidebarValue, { color: isDark ? '#F1F5F9' : '#0F172A' }]}>
                {totalCprFormatted}
              </Text>
            </View>

            <View style={[styles.sidebarVerticalDivider, { backgroundColor: isDark ? '#1E2E4A' : '#CBD5E1' }]} />

            <View style={styles.sidebarItem}>
              <Text style={[styles.sidebarLabel, { color: isDark ? '#64748B' : '#475569' }]}>
                CICLO ATUAL
              </Text>
              <Text style={[styles.sidebarValue, { color: isDark ? '#F1F5F9' : '#0F172A' }]}>
                #{currentCycleNumber}
              </Text>
            </View>

            <View style={[styles.sidebarVerticalDivider, { backgroundColor: isDark ? '#1E2E4A' : '#CBD5E1' }]} />

            <View style={styles.sidebarItem}>
              <Text style={[styles.sidebarLabel, { color: isDark ? '#64748B' : '#475569' }]}>
                COMPRESSÕES
              </Text>
              <Text style={[styles.sidebarValue, { color: isDark ? '#0EA5E9' : '#0284C7' }]}>
                {estimatedCompressions}
              </Text>
            </View>
          </View>

          {/* Segmented Level-style Progress Bar */}
          <View style={styles.progressSection}>
            <View style={styles.progressLabelRow}>
              <Text style={[styles.progressLabel, { color: isDark ? '#94A3B8' : '#475569' }]}>
                PROGRESSO DO CICLO
              </Text>
              <Text style={[styles.progressLabel, { color: isDark ? '#94A3B8' : '#475569' }]}>
                {Math.floor((secondsInCurrentCycle / CYCLE_DURATION_SEC) * 100)}%
              </Text>
            </View>
            <View
              style={[
                styles.segmentedProgressBar,
                {
                  backgroundColor: isDark ? '#070C15' : '#F1F5F9',
                  borderColor: isDark ? '#1E2E4A' : '#E2E8F0'
                }
              ]}
            >
              {[...Array(TOTAL_SEGMENTS)].map((_, i) => {
                const isLit = i < activeSegmentsCount;
                let activeSegmentColor = isDark ? '#10B981' : '#059669';
                if (isApproachingCycleEnd) activeSegmentColor = isDark ? '#EF4444' : '#DC2626';

                return (
                  <View
                    key={i}
                    style={[
                      styles.progressSegment,
                      { backgroundColor: isDark ? '#161F30' : '#CBD5E1' },
                      isLit && { backgroundColor: activeSegmentColor }
                    ]}
                  />
                );
              })}
            </View>
          </View>

          {/* Warning Banner at the bottom of Monitor */}
          {isTimeToCheckRhythm || isApproachingCycleEnd ? (
            <View
              style={[
                styles.monitorAlertBanner,
                isTimeToCheckRhythm
                  ? (isDark ? styles.bannerDanger : styles.bannerDangerLight)
                  : (isDark ? styles.bannerAlert : styles.bannerAlertLight)
              ]}
            >
              <Ionicons
                color={isDark ? '#FFFFFF' : (isTimeToCheckRhythm ? '#991B1B' : '#C2410C')}
                name="alert-circle-outline"
                size={16}
              />
              <Text
                style={[
                  styles.monitorAlertText,
                  { color: isDark ? '#FFFFFF' : (isTimeToCheckRhythm ? '#991B1B' : '#C2410C') }
                ]}
              >
                {isTimeToCheckRhythm
                  ? 'CHECAR RITMO IMEDIATAMENTE'
                  : 'FALTA MENOS DE 10S PARA PRÓXIMO CICLO'}
              </Text>
            </View>
          ) : (
            <View
              style={[
                styles.monitorTipBanner,
                {
                  backgroundColor: isDark ? '#0B1324' : '#F0F9FF',
                  borderColor: isDark ? '#18253E' : '#E0F2FE'
                }
              ]}
            >
              <Text style={[styles.monitorTipText, { color: isDark ? '#0EA5E9' : '#0284C7' }]}>
                RITMO DE COMPRESSÕES: Frequência recomendada de 100 a 120 por minuto.
              </Text>
            </View>
          )}

          {/* Primary Action Button Controls */}
          <View style={styles.consoleControls}>
            <Pressable
              onPress={toggleTimer}
              style={[
                styles.playPausePill,
                isRunning ? styles.buttonPause : styles.buttonPlay
              ]}
            >
              <Ionicons
                color="#FFFFFF"
                name={isRunning ? 'pause' : 'play'}
                size={22}
              />
              <Text style={styles.playPauseText}>
                {isRunning ? 'PAUSAR MONITOR' : elapsedSeconds === 0 ? 'INICIAR RCP' : 'RETOMAR'}
              </Text>
            </Pressable>

            {elapsedSeconds > 0 && !isRunning ? (
              <Pressable
                onPress={resetTimer}
                style={[
                  styles.resetPill,
                  {
                    backgroundColor: isDark ? '#1E1E2C' : '#F1F5F9',
                    borderColor: isDark ? '#3F3F56' : '#CBD5E1'
                  }
                ]}
              >
                <Ionicons color="#EF4444" name="stop-outline" size={18} />
                <Text style={styles.resetText}>PARAR</Text>
              </Pressable>
            ) : null}
          </View>
        </LinearGradient>

        {/* ── HIGH-CONTRAST INTERVENTION CONSOLE ── */}
        <Text style={[styles.consoleSectionTitle, { color: isDark ? '#94A3B8' : '#475569' }]}>
          CONSOLE DE INTERVENÇÃO (REGISTRO RÁPIDO)
        </Text>
        <View style={styles.quickRecordsGrid}>
          {/* Shock Pad */}
          <EmergencyEventButton
            disabled={!isRunning}
            icon="flash"
            label="Choque"
            subLabel="Aplicar carga"
            onPress={() => addEvent('Choque aplicado', 'shock')}
            tone="#EF4444"
            width={recordCardWidth}
            count={eventCounts.shock}
            lastTime={getTimeSinceLastEvent('shock')}
            isDark={isDark}
          />
          {/* Adrenaline Pad */}
          <EmergencyEventButton
            disabled={!isRunning}
            icon="medical"
            label="Adrenalina"
            subLabel="1mg EV/IO"
            onPress={() => addEvent('Adrenalina administrada', 'medication')}
            tone="#A78BFA"
            width={recordCardWidth}
            count={eventCounts.adrenaline}
            lastTime={getTimeSinceLastEvent('Adrenalina')}
            isDark={isDark}
          />
          {/* Amiodarone Pad */}
          <EmergencyEventButton
            disabled={!isRunning}
            icon="beaker"
            label="Amiodarona"
            subLabel="300mg / 150mg"
            onPress={() => addEvent('Amiodarona administrada', 'medication')}
            tone="#3B82F6"
            width={recordCardWidth}
            count={eventCounts.amiodarone}
            lastTime={getTimeSinceLastEvent('Amiodarona')}
            isDark={isDark}
          />
          {/* Airway Pad */}
          <EmergencyEventButton
            disabled={!isRunning}
            icon="git-network"
            label="Via Aérea"
            subLabel="Tubo / IOT"
            onPress={() => addEvent('Via aérea avançada', 'airway')}
            tone="#14B8A6"
            width={recordCardWidth}
            count={eventCounts.airway}
            lastTime={getTimeSinceLastEvent('airway')}
            isDark={isDark}
          />
        </View>

        {/* Floating Quick Tools */}
        <Text style={[styles.consoleSectionTitle, { color: isDark ? '#94A3B8' : '#475569' }]}>
          ASSISTENTES E CALCULADORAS RÁPIDAS
        </Text>
        <View style={styles.dockBar}>
          {quickChips.map((chip) => (
            <Pressable
              key={chip.label}
              onPress={chip.onPress}
              style={({ pressed }) => [
                styles.dockItem,
                { borderColor: isDark ? '#263753' : '#CBD5E1' },
                pressed && styles.dockItemPressed
              ]}
            >
              <LinearGradient
                colors={isDark ? ['#1E2E4A', '#131D33'] : ['#FFFFFF', '#F1F5F9']}
                style={styles.dockBg}
              >
                <Ionicons color={isDark ? '#38BDF8' : '#0284C7'} name={chip.icon} size={20} />
                <Text style={[styles.dockText, { color: isDark ? '#FFFFFF' : '#1E293B' }]}>
                  {chip.label}
                </Text>
              </LinearGradient>
            </Pressable>
          ))}
        </View>

        {/* ── REAL-TIME CPR LOG TIMELINE ── */}
        <View
          style={[
            styles.timelineContainer,
            {
              backgroundColor: isDark ? '#0F172ACC' : '#FFFFFF',
              borderColor: isDark ? '#1E293B' : '#E2E8F0'
            }
          ]}
        >
          <View style={styles.timelineHeader}>
            <View>
              <Text style={[styles.timelinePreTitle, { color: isDark ? '#38BDF8' : '#0284C7' }]}>
                LOG CRONOLÓGICO
              </Text>
              <Text style={[styles.timelineTitle, { color: isDark ? '#FFFFFF' : '#0F172A' }]}>
                Histórico de Eventos ({events.length})
              </Text>
            </View>
            <View style={styles.timelineActions}>
              {events.length > 0 ? (
                <Pressable
                  onPress={handleCopyReport}
                  style={[
                    styles.copyReportButton,
                    {
                      backgroundColor: isDark ? '#1E2E4A' : '#F0F9FF',
                      borderColor: isDark ? '#273C5F' : '#E0F2FE'
                    }
                  ]}
                >
                  <Ionicons color={isDark ? '#38BDF8' : '#0284C7'} name="copy-outline" size={14} />
                  <Text style={[styles.copyReportText, { color: isDark ? '#38BDF8' : '#0284C7' }]}>
                    Relatório
                  </Text>
                </Pressable>
              ) : null}
              <Pressable
                onPress={() => setShowLog(!showLog)}
                style={styles.toggleLogButton}
              >
                <Ionicons
                  color="#94A3B8"
                  name={showLog ? 'chevron-up' : 'chevron-down'}
                  size={20}
                />
              </Pressable>
            </View>
          </View>

          {/* Copy Report Success Toast */}
          {showCopiedToast ? (
            <View
              style={[
                styles.toast,
                {
                  backgroundColor: isDark ? '#064E3B' : '#ECFDF5',
                  borderColor: isDark ? '#059669' : '#A7F3D0'
                }
              ]}
            >
              <Ionicons color={isDark ? '#10B981' : '#059669'} name="checkmark-circle" size={18} />
              <Text style={[styles.toastText, { color: isDark ? '#F0FDF4' : '#065F46' }]}>
                Relatório copiado para o clipboard!
              </Text>
            </View>
          ) : null}

          {showLog ? (
            <View style={styles.timelineList}>
              {events.length > 0 && (
                <View
                  style={[
                    styles.timelineTrackLine,
                    { backgroundColor: isDark ? '#334155' : '#E2E8F0' }
                  ]}
                />
              )}
              {events.length === 0 ? (
                <Text style={styles.emptyTimeline}>Nenhum evento registrado nesta sessão.</Text>
              ) : (
                events.map((item) => {
                  let dotColor = '#64748B';
                  if (item.type === 'shock') dotColor = '#EF4444';
                  else if (item.type === 'medication') dotColor = '#A78BFA';
                  else if (item.type === 'airway') dotColor = '#14B8A6';
                  else if (item.type === 'start') dotColor = '#10B981';
                  else if (item.type === 'rhythm_check') dotColor = '#F59E0B';

                  return (
                    <View key={item.id} style={styles.timelineItem}>
                      <View style={styles.timelineMarkerBox}>
                        <View
                          style={[
                            styles.timelineNodeDot,
                            {
                              backgroundColor: dotColor,
                              borderColor: isDark ? '#0F172A' : '#FFFFFF'
                            }
                          ]}
                        />
                      </View>
                      <Text style={[styles.timelineItemTime, { color: isDark ? '#10B981' : '#059669' }]}>
                        {item.timeLabel}
                      </Text>
                      <View style={styles.timelineItemContent}>
                        <Text style={[styles.timelineItemTitle, { color: isDark ? '#E2E8F0' : '#1E293B' }]}>
                          {item.name}
                        </Text>
                        <Text style={[styles.timelineItemClock, { color: isDark ? '#64748B' : '#64748B' }]}>
                          {new Date(item.timestamp).toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit',
                            second: '2-digit'
                          })}
                        </Text>
                      </View>
                    </View>
                  );
                })
              )}
            </View>
          ) : null}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// ── CUSTOM HIGH-CONTRAST CONSOLE BUTTONS ──
type EmergencyEventButtonProps = {
  disabled: boolean;
  icon: IoniconName;
  label: string;
  subLabel: string;
  onPress: () => void;
  tone: string;
  width: number;
  count: number;
  lastTime: string;
  isDark: boolean;
};

function EmergencyEventButton({
  disabled,
  icon,
  label,
  subLabel,
  onPress,
  tone,
  width,
  count,
  lastTime,
  isDark
}: EmergencyEventButtonProps) {
  const activeColors: [string, string] = isDark ? ['#1E2C48', '#0E1626'] : ['#FFFFFF', '#F8FAFC'];
  const disabledColors: [string, string] = isDark ? ['#151F32', '#101726'] : ['#F1F5F9', '#E2E8F0'];

  return (
    <Pressable
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.recordCard,
        {
          borderColor: disabled ? (isDark ? '#27354A' : '#CBD5E1') : tone,
          width
        },
        pressed && !disabled && styles.pressedCard
      ]}
    >
      <LinearGradient
        colors={disabled ? disabledColors : activeColors}
        style={styles.cardGradient}
      >
        {/* Count Badge in corner */}
        {count > 0 ? (
          <View style={[styles.countBadge, { backgroundColor: tone }]}>
            <Text style={styles.countBadgeText}>{count}x</Text>
          </View>
        ) : null}

        {/* Outer Ring surrounding Icon */}
        <View
          style={[
            styles.recordIconRing,
            {
              backgroundColor: disabled
                ? 'transparent'
                : (isDark ? `${tone}20` : `${tone}10`),
              borderColor: disabled
                ? (isDark ? '#2C3E5A' : '#E2E8F0')
                : `${tone}50`
            }
          ]}
        >
          <Ionicons color={disabled ? (isDark ? '#475569' : '#94A3B8') : tone} name={icon} size={22} />
        </View>

        {/* Text Labels */}
        <Text style={[styles.recordText, { color: disabled ? '#64748B' : (isDark ? '#FFFFFF' : '#0F172A') }]}>
          {label}
        </Text>
        <Text style={[styles.recordSubText, { color: disabled ? (isDark ? '#475569' : '#94A3B8') : (isDark ? '#94A3B8' : '#64748B') }]}>
          {subLabel}
        </Text>

        {/* Time Badge at bottom */}
        {!disabled && count > 0 ? (
          <View style={[styles.timeBadge, { backgroundColor: isDark ? '#070C1550' : '#E2E8F080' }]}>
            <Ionicons color={isDark ? '#94A3B8' : '#64748B'} name="time-outline" size={10} />
            <Text style={[styles.timeBadgeText, { color: isDark ? '#94A3B8' : '#64748B' }]}>
              {lastTime}
            </Text>
          </View>
        ) : null}
      </LinearGradient>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  scrollContent: {
    paddingBottom: 40,
    paddingHorizontal: SCREEN_HORIZONTAL_PADDING,
    paddingTop: 12
  },
  emergencyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14
  },
  emergencyTitle: {
    fontSize: 26,
    fontWeight: '900',
    letterSpacing: 1.5
  },
  liveIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    gap: 6
  },
  pulseDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#64748B'
  },
  pulseDotActive: {
    backgroundColor: '#10B981',
    shadowColor: '#10B981',
    shadowRadius: 5,
    shadowOpacity: 0.8
  },
  liveIndicatorText: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.5
  },
  closeButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center'
  },

  // ── TELEMETRY CLINICAL CARD Styles ──
  telemetryCard: {
    borderRadius: 22,
    borderWidth: 1.5,
    padding: 16,
    marginTop: 10,
    position: 'relative',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 15,
    elevation: 8
  },
  gridOverlay: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.2
  },
  gridLineH: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 1
  },
  gridLineV: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 1
  },
  monitorHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    zIndex: 5
  },
  monitorTitleBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6
  },
  monitorHeaderText: {
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1
  },
  metronomeBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 99,
    paddingHorizontal: 8,
    paddingVertical: 4,
    gap: 4
  },
  heartPulseIcon: {
    marginRight: 2
  },
  metronomeBpmText: {
    fontSize: 10,
    fontWeight: '900',
    fontFamily: 'monospace'
  },
  metronomeBpmActive: {
    color: '#EF4444'
  },

  // Centered Full-Width Timer (Completely Prevents Wrapping)
  metricBigBoxFull: {
    borderRadius: 16,
    borderWidth: 1.5,
    paddingVertical: 18,
    paddingHorizontal: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 14,
    zIndex: 5
  },
  metricBoxLabel: {
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1
  },
  metricBigTimer: {
    fontFamily: 'monospace',
    fontSize: 58,
    fontWeight: '900',
    marginVertical: 6,
    textAlign: 'center',
    letterSpacing: 2
  },
  timerAlertColor: {},
  timerDangerColor: {},
  metricBoxSubText: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.5
  },

  // Horizontal stats layout row
  metricsHorizontalRow: {
    flexDirection: 'row',
    borderRadius: 14,
    borderWidth: 1.5,
    paddingVertical: 12,
    paddingHorizontal: 6,
    marginTop: 10,
    justifyContent: 'space-between',
    alignItems: 'center',
    zIndex: 5
  },
  sidebarItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  sidebarLabel: {
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 0.5
  },
  sidebarValue: {
    fontFamily: 'monospace',
    fontSize: 16,
    fontWeight: '900',
    marginTop: 2
  },
  sidebarVerticalDivider: {
    width: 1.5,
    height: '70%'
  },

  // Segmented Progress Bar
  progressSection: {
    marginTop: 16,
    zIndex: 5
  },
  progressLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6
  },
  progressLabel: {
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.5
  },
  segmentedProgressBar: {
    flexDirection: 'row',
    gap: 4,
    height: 14,
    width: '100%',
    borderRadius: 6,
    padding: 2
  },
  progressSegment: {
    flex: 1,
    borderRadius: 2
  },

  // Banner Alerts inside telemetry card
  monitorAlertBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    paddingVertical: 8,
    marginTop: 14,
    gap: 6,
    zIndex: 5
  },
  bannerAlert: {
    backgroundColor: '#7C2D12',
    borderWidth: 1,
    borderColor: '#EA580C'
  },
  bannerAlertLight: {
    backgroundColor: '#FFF7ED',
    borderWidth: 1,
    borderColor: '#FFEDD5'
  },
  bannerDanger: {
    backgroundColor: '#991B1B',
    borderWidth: 1,
    borderColor: '#DC2626'
  },
  bannerDangerLight: {
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FEE2E2'
  },
  monitorAlertText: {
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.5
  },
  monitorTipBanner: {
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 8,
    marginTop: 14,
    zIndex: 5
  },
  monitorTipText: {
    fontSize: 10,
    fontWeight: '800',
    textAlign: 'center'
  },

  // Primary Console buttons
  consoleControls: {
    flexDirection: 'row',
    marginTop: 16,
    gap: 10,
    zIndex: 5
  },
  playPausePill: {
    flex: 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    height: 48,
    gap: 6
  },
  buttonPlay: {
    backgroundColor: '#10B981'
  },
  buttonPause: {
    backgroundColor: '#D97706'
  },
  playPauseText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '900',
    letterSpacing: 0.5
  },
  resetPill: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderRadius: 14,
    height: 48,
    gap: 4
  },
  resetText: {
    color: '#EF4444',
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 0.5
  },

  // Section titles
  consoleSectionTitle: {
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 0.8,
    marginTop: 24,
    marginBottom: 10
  },

  // ── QUICK RECORDS TACTILE CONSOLE Styles ──
  quickRecordsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: RECORD_CARD_GAP
  },
  recordCard: {
    borderRadius: 16,
    borderWidth: 2,
    overflow: 'hidden',
    minHeight: 110,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 4,
    elevation: 2
  },
  cardGradient: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10
  },
  pressedCard: {
    transform: [{ scale: 0.96 }],
    opacity: 0.9
  },
  countBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    borderRadius: 99,
    paddingHorizontal: 7,
    paddingVertical: 2,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 2
  },
  countBadgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '900'
  },
  recordIconRing: {
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6
  },
  recordText: {
    fontSize: 14,
    fontWeight: '900'
  },
  recordSubText: {
    fontSize: 10,
    fontWeight: '700',
    marginTop: 2
  },
  timeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    marginTop: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4
  },
  timeBadgeText: {
    fontSize: 8,
    fontWeight: '800'
  },

  // Dock Tools
  dockBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 6
  },
  dockItem: {
    flex: 1,
    height: 60,
    borderRadius: 12,
    borderWidth: 1.5,
    overflow: 'hidden'
  },
  dockItemPressed: {
    transform: [{ scale: 0.95 }]
  },
  dockBg: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4
  },
  dockText: {
    fontSize: 9,
    fontWeight: '900',
    marginTop: 4,
    textAlign: 'center'
  },

  // ── TIMELINE LOG Styles ──
  timelineContainer: {
    borderWidth: 1.5,
    borderRadius: 18,
    padding: 16,
    marginTop: 22,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2
  },
  timelineHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  timelinePreTitle: {
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.8
  },
  timelineTitle: {
    fontSize: 16,
    fontWeight: '900',
    marginTop: 2
  },
  timelineActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12
  },
  copyReportButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4
  },
  copyReportText: {
    fontSize: 11,
    fontWeight: '800'
  },
  toggleLogButton: {
    padding: 2
  },
  timelineList: {
    marginTop: 18,
    position: 'relative'
  },
  timelineTrackLine: {
    position: 'absolute',
    left: 8,
    top: 14,
    bottom: 14,
    width: 2
  },
  emptyTimeline: {
    color: '#64748B',
    fontSize: 12,
    fontStyle: 'italic',
    textAlign: 'center',
    marginTop: 10
  },
  timelineItem: {
    flexDirection: 'row',
    paddingVertical: 10,
    alignItems: 'flex-start'
  },
  timelineMarkerBox: {
    width: 18,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 5
  },
  timelineNodeDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    borderWidth: 1.5
  },
  timelineItemTime: {
    fontFamily: 'monospace',
    fontSize: 13,
    fontWeight: '900',
    width: 48,
    marginLeft: 10,
    marginTop: -2
  },
  timelineItemContent: {
    flex: 1,
    marginLeft: 8,
    marginTop: -2
  },
  timelineItemTitle: {
    fontSize: 13,
    fontWeight: '800'
  },
  timelineItemClock: {
    fontSize: 10,
    fontWeight: '600',
    marginTop: 2
  },

  // Toast
  toast: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    borderRadius: 8,
    padding: 8,
    marginVertical: 10
  },
  toastText: {
    fontSize: 12,
    fontWeight: '800'
  }
});

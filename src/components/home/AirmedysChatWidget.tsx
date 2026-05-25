import { useEffect, useRef, useState } from 'react';
import type { Dispatch, SetStateAction } from 'react';
import {
  ActivityIndicator,
  Alert,
  Animated,
  FlatList,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

import type { AssistantMessage } from '../../services/assistantService';
import {
  createAssistantMessage,
  getInitialAssistantMessage,
  sendAssistantMessage
} from '../../services/assistantService';
import { AssistantAvatar } from '../assistant/AssistantAvatar';
import { radius, spacing, typography, useAppTheme } from '../../theme';

type AirmedysChatWidgetProps = {
  initialPrompt?: string | null;
  messages: AssistantMessage[];
  onClose: () => void;
  onMinimize: () => void;
  onPromptHandled?: () => void;
  setMessages: Dispatch<SetStateAction<AssistantMessage[]>>;
  visible: boolean;
};

type PlusMenuAction =
  | 'generate_evolution'
  | 'search_content'
  | 'open_calculators'
  | 'open_scales'
  | 'clear_text';

const plusMenuOptions: Array<{
  icon: keyof typeof Ionicons.glyphMap;
  iconBg: string;
  iconColor: string;
  subtitle: string;
  title: string;
  type: PlusMenuAction;
}> = [
  {
    icon: 'document-text-outline',
    iconBg: '#DDF8EF',
    iconColor: '#14B8A6',
    subtitle: 'Criar registro com modelo',
    title: 'Gerar evolução',
    type: 'generate_evolution'
  },
  {
    icon: 'search-outline',
    iconBg: '#E3F2FF',
    iconColor: '#2563EB',
    subtitle: 'Encontrar assunto no app',
    title: 'Buscar conteúdo',
    type: 'search_content'
  },
  {
    icon: 'calculator-outline',
    iconBg: '#E3F2FF',
    iconColor: '#2563EB',
    subtitle: 'Cálculos essenciais',
    title: 'Abrir calculadoras',
    type: 'open_calculators'
  },
  {
    icon: 'bar-chart-outline',
    iconBg: '#F0E5FF',
    iconColor: '#7C3AED',
    subtitle: 'Avaliações clínicas',
    title: 'Ver escalas',
    type: 'open_scales'
  },
  {
    icon: 'close-circle-outline',
    iconBg: '#FFE2E2',
    iconColor: '#DC2626',
    subtitle: 'Apagar campo atual',
    title: 'Limpar texto',
    type: 'clear_text'
  }
];

export function AirmedysChatWidget({
  initialPrompt,
  messages,
  onClose,
  onMinimize,
  onPromptHandled,
  setMessages,
  visible
}: AirmedysChatWidgetProps) {
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const { colors, isDark } = useAppTheme();
  const listRef = useRef<FlatList<AssistantMessage>>(null);
  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [shortcutMenuVisible, setShortcutMenuVisible] = useState(false);
  const initialPromptSent = useRef(false);

  useEffect(() => {
    if (visible) {
      scheduleScrollToEnd(false);
      
      if (initialPrompt && !initialPromptSent.current) {
        initialPromptSent.current = true;
        setTimeout(() => {
          submitQuestion(initialPrompt);
          onPromptHandled?.();
        }, 500);
      }
    } else {
      setShortcutMenuVisible(false);
      initialPromptSent.current = false; // Reset for next open
    }
  }, [visible, initialPrompt]);

  async function submitQuestion(prompt = question) {
    const trimmedQuestion = prompt.trim();

    if (!trimmedQuestion || loading) {
      return;
    }

    const userMessage = createAssistantMessage('user', trimmedQuestion);
    const nextMessages = [...messages, userMessage];

    setMessages(nextMessages);
    setQuestion('');
    setError(null);
    setLoading(true);
    scheduleScrollToEnd();

    try {
      const assistantMessage = await sendAssistantMessage({
        history: nextMessages,
        question: trimmedQuestion
      });

      setMessages((currentMessages) => [...currentMessages, assistantMessage]);
      scheduleScrollToEnd();
    } catch (assistantError) {
      setError(
        assistantError instanceof Error
          ? assistantError.message
          : 'Nao foi possivel responder agora.'
      );
    } finally {
      setLoading(false);
    }
  }

  function scrollToEnd(animated = true) {
    requestAnimationFrame(() => {
      listRef.current?.scrollToEnd({ animated });
    });
  }

  function scheduleScrollToEnd(animated = true) {
    setTimeout(() => {
      scrollToEnd(animated);
    }, 100);
  }

  function resetConversation() {
    setMessages([getInitialAssistantMessage()]);
    setQuestion('');
    setError(null);
  }

  function confirmClearChat() {
    Alert.alert('Limpar conversa', 'Deseja limpar esta conversa?', [
      {
        style: 'cancel',
        text: 'Cancelar'
      },
      {
        onPress: resetConversation,
        style: 'destructive',
        text: 'Limpar'
      }
    ]);
  }

  async function handleShortcutSelect(type: PlusMenuAction) {
    setShortcutMenuVisible(false);

    if (type === 'generate_evolution') {
      await submitQuestion('Quero gerar uma evolucao de enfermagem');
      return;
    }

    if (type === 'search_content') {
      await submitQuestion('Quero buscar um conteudo no app');
      return;
    }

    if (type === 'open_calculators') {
      await submitQuestion('Quais calculadoras de enfermagem posso usar?');
      return;
    }

    if (type === 'open_scales') {
      await submitQuestion('Quais escalas clinicas posso consultar?');
      return;
    }

    if (type === 'clear_text') {
      setQuestion('');
      return;
    }
  }

  return (
    <Modal animationType="fade" onRequestClose={onClose} transparent visible={visible}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={0}
        style={styles.keyboardView}
      >
        <View
          style={[
            styles.overlay,
            {
              backgroundColor: isDark ? 'rgba(0,0,0,0.5)' : 'rgba(15, 23, 42, 0.25)',
              paddingBottom: insets.bottom + 88
            }
          ]}
        >
          <Pressable onPress={onClose} style={StyleSheet.absoluteFill} />

          <View
            style={[
              styles.panel,
              {
                backgroundColor: isDark ? colors.background : '#FFFFFF',
                borderColor: isDark ? colors.border + '22' : 'rgba(0,0,0,0.06)',
                height: Math.min(height * 0.84, 680),
                maxHeight: height * 0.84,
                minHeight: height * 0.72
              }
            ]}
          >
            <View style={styles.header}>
              <View style={styles.headerIdentity}>
                <AssistantAvatar
                  borderColor={colors.primary}
                  size={36}
                  variant="light"
                />
                <View style={styles.headerCopy}>
                  <View style={styles.titleRow}>
                    <Text style={[styles.title, { color: colors.text }]}>Airmedys</Text>
                    <View style={[styles.onlineDot, { backgroundColor: '#14B8A6' }]} />
                  </View>
                  <Text numberOfLines={1} style={[styles.subtitle, { color: colors.muted }]}>
                    assistente de enfermagem
                  </Text>
                </View>
              </View>

              <View style={styles.headerActions}>
                <HeaderButton
                  accessibilityLabel="Limpar conversa"
                  color={colors.muted}
                  icon="trash-outline"
                  onPress={confirmClearChat}
                />
                <HeaderButton
                  accessibilityLabel="Minimizar chat"
                  color={colors.text}
                  icon="chevron-down-outline"
                  onPress={onMinimize}
                />
                <HeaderButton
                  accessibilityLabel="Fechar chat"
                  color={colors.text}
                  icon="close-outline"
                  onPress={onClose}
                />
              </View>
            </View>

            <FlatList
              contentContainerStyle={styles.messagesContent}
              data={messages}
              keyExtractor={(item) => item.id}
              keyboardShouldPersistTaps="handled"
              onContentSizeChange={() => scrollToEnd()}
              ref={listRef}
              style={[styles.messagesList, { backgroundColor: isDark ? colors.background : '#FFFFFF' }]}
              ListHeaderComponent={<DatePill />}
              renderItem={({ item }) => <WidgetMessageBubble message={item} />}
              showsVerticalScrollIndicator={false}
              ListFooterComponent={
                loading ? <WidgetTypingIndicator /> : <View style={styles.footerSpace} />
              }
            />

            {error ? (
              <View
                style={[
                  styles.errorBox,
                  { backgroundColor: `${colors.danger}18`, borderColor: `${colors.danger}55` }
                ]}
              >
                <Text style={[styles.errorText, { color: colors.danger }]}>{error}</Text>
              </View>
            ) : null}

            <View style={styles.inputContainer}>
              <View
                style={[
                  styles.unifiedInputPill,
                  {
                    backgroundColor: colors.surface,
                    borderColor: isDark ? colors.border + '22' : 'rgba(0,0,0,0.06)'
                  }
                ]}
              >
                <Pressable
                  accessibilityLabel="Atalhos da Airmedys"
                  disabled={loading}
                  hitSlop={8}
                  onPress={() => setShortcutMenuVisible(true)}
                  style={({ pressed }) => [
                    styles.inlinePlusButton,
                    { opacity: pressed ? 0.6 : 1 },
                    loading && styles.disabledControl
                  ]}
                >
                  <Ionicons color={colors.muted} name="add-outline" size={24} />
                </Pressable>

                <TextInput
                  editable={!loading}
                  maxLength={1000}
                  multiline
                  onChangeText={setQuestion}
                  placeholder="Mensagem..."
                  placeholderTextColor={colors.muted}
                  style={[styles.input, { color: colors.text }]}
                  textAlignVertical="center"
                  value={question}
                />

                <Pressable
                  accessibilityLabel="Enviar pergunta"
                  disabled={!question.trim() || loading}
                  onPress={() => submitQuestion()}
                  style={({ pressed }) => [
                    styles.inlineSendButton,
                    { opacity: pressed ? 0.6 : 1 },
                    (!question.trim() || loading) && styles.disabledControl
                  ]}
                >
                  <Ionicons
                    color={!question.trim() || loading ? colors.muted : colors.primary}
                    name="arrow-up-circle"
                    size={28}
                  />
                </Pressable>
              </View>
            </View>
          </View>
        </View>

        {shortcutMenuVisible ? (
          <AirmedysPlusMenu
            bottomOffset={insets.bottom + 160}
            onClose={() => setShortcutMenuVisible(false)}
            onSelect={handleShortcutSelect}
          />
        ) : null}
      </KeyboardAvoidingView>
    </Modal>
  );
}

type HeaderButtonProps = {
  accessibilityLabel: string;
  color: string;
  icon: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
};

function HeaderButton({ accessibilityLabel, color, icon, onPress }: HeaderButtonProps) {
  const { colors } = useAppTheme();

  return (
    <Pressable
      accessibilityLabel={accessibilityLabel}
      hitSlop={8}
      onPress={onPress}
      style={({ pressed }) => [
        styles.headerButton,
        {
          backgroundColor: colors.subtle,
          borderColor: colors.border,
          transform: [{ scale: pressed ? 0.93 : 1 }]
        },
        pressed && styles.pressed
      ]}
    >
      <Ionicons color={color} name={icon} size={20} />
    </Pressable>
  );
}

type AirmedysPlusMenuProps = {
  bottomOffset: number;
  onClose: () => void;
  onSelect: (type: PlusMenuAction) => void;
};

function AirmedysPlusMenu({
  bottomOffset,
  onClose,
  onSelect
}: AirmedysPlusMenuProps) {
  const { colors, isDark } = useAppTheme();
  
  const slideAnim = useRef(new Animated.Value(280)).current; // Off-screen at start
  const fadeAnim = useRef(new Animated.Value(0)).current; // Transparent at start

  useEffect(() => {
    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 240,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start();
  }, [slideAnim, fadeAnim]);

  const handleClose = (callback: () => void) => {
    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: 280,
        duration: 180,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 180,
        useNativeDriver: true,
      }),
    ]).start(() => {
      callback();
    });
  };

  return (
    <Animated.View
      style={[
        styles.plusMenuOverlay,
        {
          backgroundColor: isDark ? 'rgba(2, 6, 17, 0.45)' : 'rgba(15, 23, 42, 0.2)',
          paddingBottom: bottomOffset,
          opacity: fadeAnim
        }
      ]}
    >
      <Pressable onPress={() => handleClose(onClose)} style={StyleSheet.absoluteFill} />
      <Animated.View
        style={[
          styles.plusMenuPanel,
          {
            backgroundColor: colors.card,
            borderColor: colors.border,
            transform: [{ translateY: slideAnim }]
          }
        ]}
      >
        <Text style={[styles.plusMenuTitle, { color: colors.text }]}>Atalhos da Airmedys</Text>
        {plusMenuOptions.map((option) => (
          <Pressable
            key={option.type}
            onPress={() => handleClose(() => onSelect(option.type))}
            style={({ pressed }) => [
              styles.plusMenuItem,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
                transform: [{ scale: pressed ? 0.98 : 1 }]
              },
              pressed && styles.pressed
            ]}
          >
            <View
              style={[
                styles.plusMenuIconBox,
                { backgroundColor: isDark ? `${option.iconColor}20` : option.iconBg }
              ]}
            >
              <Ionicons color={option.iconColor} name={option.icon} size={20} />
            </View>
            <View style={styles.plusMenuCopy}>
              <Text style={[styles.plusMenuItemTitle, { color: colors.text }]}>{option.title}</Text>
              <Text style={[styles.plusMenuItemSubtitle, { color: colors.textSecondary }]}>{option.subtitle}</Text>
            </View>
          </Pressable>
        ))}
      </Animated.View>
    </Animated.View>
  );
}

function DatePill() {
  const { colors } = useAppTheme();

  return (
    <View style={[styles.datePill, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <Text style={[styles.datePillText, { color: colors.textSecondary }]}>Hoje</Text>
    </View>
  );
}

type RichTextRendererProps = {
  text: string;
  colors: any;
};

function RichTextRenderer({ text, colors }: RichTextRendererProps) {
  if (!text) {
    return null;
  }

  // Split text by lines
  const lines = text.split('\n');

  return (
    <View style={styles.richTextContainer}>
      {lines.map((line, lineIndex) => {
        let isHeading = false;
        let headingLevel = 0;
        let isBullet = false;
        let cleanLine = line;

        // Check for headers (e.g. ### Header)
        const headerMatch = line.match(/^(#{1,6})\s+(.*)$/);
        if (headerMatch) {
          isHeading = true;
          headingLevel = headerMatch[1].length;
          cleanLine = headerMatch[2];
        }

        // Check for bullet list item (lines starting with "- " or "* " or "• ")
        const bulletMatch = line.match(/^(\s*)[-*+•]\s+(.*)$/);
        if (bulletMatch) {
          isBullet = true;
          cleanLine = bulletMatch[2];
        }

        // Split text by "**" to parse bold elements
        const parts = cleanLine.split('**');
        const renderedParts = parts.map((part, partIndex) => {
          const isBold = partIndex % 2 === 1;
          if (isBold) {
            return (
              <Text key={partIndex} style={[styles.boldText, { color: colors.text }]}>
                {part}
              </Text>
            );
          }
          return part;
        });

        if (isHeading) {
          const fontSize = headingLevel === 1 ? 19 : headingLevel === 2 ? 17 : 15;
          return (
            <Text
              key={lineIndex}
              style={[
                styles.headingText,
                {
                  color: colors.text,
                  fontSize,
                  marginTop: lineIndex > 0 ? 12 : 4,
                  marginBottom: 6,
                },
              ]}
            >
              {renderedParts}
            </Text>
          );
        }

        if (isBullet) {
          return (
            <View key={lineIndex} style={styles.bulletRow}>
              <Text style={[styles.bulletDot, { color: colors.primary }]}>•</Text>
              <Text style={[styles.bulletText, { color: colors.text }]}>
                {renderedParts}
              </Text>
            </View>
          );
        }

        if (cleanLine.trim() === '') {
          return <View key={lineIndex} style={{ height: 6 }} />;
        }

        return (
          <Text
            key={lineIndex}
            style={[styles.paragraphText, { color: colors.text }]}
          >
            {renderedParts}
          </Text>
        );
      })}
    </View>
  );
}

function PulsingDots() {
  const dot1 = useRef(new Animated.Value(0.35)).current;
  const dot2 = useRef(new Animated.Value(0.35)).current;
  const dot3 = useRef(new Animated.Value(0.35)).current;
  const { colors } = useAppTheme();

  useEffect(() => {
    const animateDot = (value: Animated.Value, delay: number) => {
      return Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.timing(value, {
            toValue: 1,
            duration: 400,
            useNativeDriver: true,
          }),
          Animated.timing(value, {
            toValue: 0.35,
            duration: 400,
            useNativeDriver: true,
          }),
        ])
      );
    };

    const a1 = animateDot(dot1, 0);
    const a2 = animateDot(dot2, 160);
    const a3 = animateDot(dot3, 320);

    a1.start();
    a2.start();
    a3.start();

    return () => {
      a1.stop();
      a2.stop();
      a3.stop();
    };
  }, [dot1, dot2, dot3]);

  return (
    <View style={styles.dotsContainer}>
      <Animated.View style={[styles.dot, { backgroundColor: colors.primary, opacity: dot1 }]} />
      <Animated.View style={[styles.dot, { backgroundColor: colors.primary, opacity: dot2 }]} />
      <Animated.View style={[styles.dot, { backgroundColor: colors.primary, opacity: dot3 }]} />
    </View>
  );
}

function WidgetTypingIndicator() {
  const { colors } = useAppTheme();

  return (
    <View style={styles.assistantMessageRow}>
      <View style={styles.assistantBubbleMinimal}>
        <View style={styles.typingIndicatorRow}>
          <Ionicons name="sparkles" size={14} color="#14B8A6" />
          <PulsingDots />
          <Text style={[styles.typingText, { color: colors.muted }]}>Airmedys pensando...</Text>
        </View>
      </View>
    </View>
  );
}

function WidgetMessageBubble({ message }: { message: AssistantMessage }) {
  const { colors, isDark } = useAppTheme();
  const isUser = message.role === 'user';
  const time = formatMessageTime(message.createdAt);

  if (isUser) {
    const userBubbleBg = isDark ? '#1E293B' : '#F1F5F9';
    const userBubbleTextColor = isDark ? '#F8FAFC' : '#1E293B';
    return (
      <View style={styles.userMessageRow}>
        <View style={[styles.userBubble, { backgroundColor: userBubbleBg }]}>
          <Text style={[styles.userText, { color: userBubbleTextColor }]}>{message.text}</Text>
          <Text style={[styles.userTimeText, { color: isDark ? '#64748B' : '#94A3B8' }]}>{time}</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.assistantMessageRow}>
      <View style={styles.assistantBubbleMinimal}>
        <View style={styles.assistantHeaderRow}>
          <Ionicons name="sparkles" size={14} color="#14B8A6" />
          <Text style={[styles.assistantName, { color: colors.primary }]}>Airmedys</Text>
        </View>
        <RichTextRenderer text={message.text} colors={colors} />
        <Text style={[styles.timeText, { color: colors.muted }]}>{time}</Text>
      </View>
    </View>
  );
}

function formatMessageTime(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return '';
  }

  return date.toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit'
  });
}

const styles = StyleSheet.create({
  assistantBubbleMinimal: {
    flexShrink: 1,
    maxWidth: '90%',
    paddingVertical: 8,
  },
  assistantMessageRow: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    width: '100%',
    paddingHorizontal: 4,
  },
  assistantName: {
    fontSize: 13,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  datePill: {
    alignSelf: 'center',
    borderRadius: 999,
    marginBottom: 16,
    paddingHorizontal: 12,
    paddingVertical: 4,
    opacity: 0.8,
  },
  datePillText: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  errorBox: {
    borderRadius: 12,
    borderWidth: 1,
    marginHorizontal: spacing.md,
    marginBottom: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  errorText: {
    ...typography.body,
    fontSize: 12,
    lineHeight: 18,
  },
  footerSpace: {
    height: spacing.sm,
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  headerActions: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  headerButton: {
    alignItems: 'center',
    height: 32,
    justifyContent: 'center',
    width: 32,
  },
  headerCopy: {
    flex: 1,
    minWidth: 0,
  },
  headerIdentity: {
    alignItems: 'center',
    flex: 1,
    flexDirection: 'row',
    gap: 10,
    minWidth: 0,
    marginRight: 8,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  onlineDot: {
    borderRadius: 4,
    height: 6,
    width: 6,
  },
  disabledControl: {
    opacity: 0.35,
  },
  input: {
    flex: 1,
    fontSize: 14,
    fontWeight: '500',
    lineHeight: 18,
    margin: 0,
    maxHeight: 80,
    minHeight: 24,
    paddingHorizontal: 4,
    paddingVertical: 6,
    textAlignVertical: 'center',
  },
  inputContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  unifiedInputPill: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 24,
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 4,
    minHeight: 44,
  },
  inlinePlusButton: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 30,
    height: 30,
    marginRight: 6,
  },
  inlineSendButton: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 32,
    height: 32,
    marginLeft: 6,
  },
  keyboardView: {
    flex: 1,
  },
  messagesContent: {
    gap: 16,
    paddingBottom: 24,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  messagesList: {
    flex: 1,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingHorizontal: 10,
    zIndex: 100,
  },
  panel: {
    borderRadius: 24,
    borderWidth: 1,
    elevation: 8,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    width: '96%',
  },
  pressed: {
    opacity: 0.82,
  },
  plusMenuCopy: {
    flex: 1,
  },
  plusMenuIconBox: {
    alignItems: 'center',
    borderRadius: 10,
    height: 32,
    justifyContent: 'center',
    marginRight: 12,
    width: 32,
  },
  plusMenuItem: {
    alignItems: 'center',
    borderRadius: 12,
    flexDirection: 'row',
    marginVertical: 4,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  plusMenuItemSubtitle: {
    fontSize: 11,
    fontWeight: '500',
    marginTop: 1,
  },
  plusMenuItemTitle: {
    fontSize: 13,
    fontWeight: '700',
  },
  plusMenuOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'flex-end',
    paddingHorizontal: 16,
    zIndex: 130,
  },
  plusMenuPanel: {
    borderRadius: 20,
    borderWidth: 1,
    elevation: 6,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
  },
  plusMenuTitle: {
    fontSize: 15,
    fontWeight: '800',
    marginBottom: 8,
    paddingLeft: 4,
  },
  timeText: {
    fontSize: 10,
    fontWeight: '500',
    marginTop: 4,
    opacity: 0.6,
  },
  typingIndicatorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 4,
  },
  typingText: {
    fontSize: 12,
    fontWeight: '600',
  },
  userBubble: {
    alignSelf: 'flex-end',
    borderRadius: 18,
    maxWidth: '85%',
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  userMessageRow: {
    alignItems: 'flex-end',
    width: '100%',
    paddingHorizontal: 4,
  },
  userText: {
    fontSize: 14,
    fontWeight: '500',
    lineHeight: 20,
  },
  userTimeText: {
    alignSelf: 'flex-end',
    fontSize: 9,
    marginTop: 4,
    fontWeight: '600',
  },
  subtitle: {
    fontSize: 11,
    fontWeight: '600',
    marginTop: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
  },
  richTextContainer: {
    width: '100%',
    gap: 4,
  },
  headingText: {
    fontWeight: '700',
    lineHeight: 22,
  },
  boldText: {
    fontWeight: '700',
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingLeft: 4,
    gap: 6,
    marginVertical: 1,
    width: '100%',
  },
  bulletDot: {
    fontSize: 14,
    lineHeight: 18,
  },
  bulletText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 18,
    fontWeight: '500',
  },
  paragraphText: {
    fontSize: 14,
    lineHeight: 18,
    fontWeight: '500',
    marginVertical: 1,
  },
  dotsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    height: 12,
  },
  dot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
  },
  assistantHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
});

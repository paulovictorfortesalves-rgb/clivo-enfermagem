import { useMemo, useRef, useState } from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  View
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AssistantHeader } from '../components/AssistantHeader';
import { ChatBubble } from '../components/ChatBubble';
import { ChatInputBar } from '../components/ChatInputBar';
import { EducationalNotice } from '../components/EducationalNotice';
import { QuickSuggestionChips } from '../components/QuickSuggestionChips';
import { TypingIndicator } from '../components/TypingIndicator';
import {
  AssistantMessage,
  createAssistantMessage,
  getInitialAssistantMessage,
  sendAssistantMessage
} from '../services/assistantService';
import { RootStackParamList } from '../navigation/types';
import { colors, radius, spacing, typography } from '../theme';

type AssistantNavigation = NativeStackNavigationProp<RootStackParamList, 'Assistant'>;

const quickPrompts = [
  'Evolução RN',
  'RN sem evacuar',
  'Puérpera',
  'Gotejamento',
  'Glasgow',
  'Sinais de alerta'
];

export function AssistantScreen() {
  const navigation = useNavigation<AssistantNavigation>();
  const listRef = useRef<FlatList<AssistantMessage>>(null);
  const initialMessage = useMemo(() => getInitialAssistantMessage(), []);
  const [messages, setMessages] = useState<AssistantMessage[]>([initialMessage]);
  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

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

    try {
      const assistantMessage = await sendAssistantMessage({
        history: nextMessages,
        question: trimmedQuestion
      });

      setMessages((currentMessages) => [...currentMessages, assistantMessage]);
    } catch (assistantError) {
      setError(
        assistantError instanceof Error
          ? assistantError.message
          : 'Não foi possível responder agora.'
      );
    } finally {
      setLoading(false);
    }
  }

  function scrollToEnd() {
    requestAnimationFrame(() => {
      listRef.current?.scrollToEnd({ animated: true });
    });
  }

  return (
    <SafeAreaView edges={['top', 'bottom']} style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.keyboardView}
      >
        <View style={styles.container}>
          <AssistantHeader
            onBack={() => navigation.goBack()}
            showBack={navigation.canGoBack()}
          />

          <EducationalNotice />

          <QuickSuggestionChips
            onPress={submitQuestion}
            suggestions={quickPrompts}
          />

          <View style={styles.chatShell}>
            <FlatList
              contentContainerStyle={styles.chatContent}
              data={messages}
              keyExtractor={(item) => item.id}
              keyboardShouldPersistTaps="handled"
              onContentSizeChange={scrollToEnd}
              onLayout={scrollToEnd}
              ref={listRef}
              renderItem={({ item, index }) => (
                <ChatBubble
                  compact={index === 0}
                  message={item}
                  showActions={item.role === 'assistant' && index > 0}
                />
              )}
              showsVerticalScrollIndicator={false}
              ListFooterComponent={
                loading ? <TypingIndicator /> : <View style={styles.footerSpace} />
              }
            />
          </View>

          {error ? (
            <View style={styles.errorBox}>
              <Text style={styles.errorText}>{error}</Text>
            </View>
          ) : null}

          <ChatInputBar
            disabled={loading}
            onChangeText={setQuestion}
            onSubmit={() => submitQuestion()}
            value={question}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  chatContent: {
    paddingBottom: spacing.xs,
    paddingTop: 7
  },
  chatShell: {
    flex: 1,
    marginTop: 2
  },
  container: {
    backgroundColor: colors.background,
    flex: 1,
    paddingBottom: spacing.md,
    paddingHorizontal: spacing.md
  },
  errorBox: {
    backgroundColor: colors.danger + '16',
    borderColor: colors.danger + '77',
    borderRadius: radius.md,
    borderWidth: 1,
    marginBottom: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm
  },
  errorText: {
    ...typography.body,
    color: colors.textSoft,
    fontSize: 12,
    lineHeight: 18
  },
  footerSpace: {
    height: spacing.sm
  },
  keyboardView: {
    backgroundColor: colors.background,
    flex: 1
  },
  safeArea: {
    backgroundColor: colors.background,
    flex: 1
  }
});

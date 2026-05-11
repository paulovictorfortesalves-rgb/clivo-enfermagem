import Ionicons from '@expo/vector-icons/Ionicons';
import { StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing, typography } from '../theme';
import { AssistantMessage } from '../services/assistantService';
import { AssistantActionCard } from './AssistantActionCard';

type ChatBubbleProps = {
  message: AssistantMessage;
  compact?: boolean;
  showActions?: boolean;
};

export function ChatBubble({
  compact = false,
  message,
  showActions = false
}: ChatBubbleProps) {
  const isUser = message.role === 'user';
  const time = formatMessageTime(message.createdAt);

  return (
    <View style={[styles.row, isUser ? styles.userRow : styles.assistantRow]}>
      {!isUser ? (
        <View style={styles.avatar}>
          <Ionicons color={colors.accentSoft} name="sparkles-outline" size={15} />
        </View>
      ) : null}

      <View
        style={[
          styles.messageStack,
          compact && styles.compactStack,
          isUser && styles.userStack
        ]}
      >
        <Text style={[styles.author, isUser ? styles.userAuthor : styles.assistantAuthor]}>
          {isUser ? 'Você' : showActions ? 'Orientação' : 'Assistente Clivo'}
        </Text>

        <View
          style={[
            styles.bubble,
            compact && styles.compactBubble,
            isUser ? styles.userBubble : styles.assistantBubble
          ]}
        >
          <Text style={[styles.text, isUser ? styles.userText : styles.assistantText]}>
            {message.text}
          </Text>

          <Text style={[styles.time, isUser ? styles.userTime : styles.assistantTime]}>
            {time}
          </Text>
        </View>

        {!isUser && showActions ? <AssistantActionCard /> : null}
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
  assistantAuthor: {
    color: colors.accentSoft
  },
  assistantBubble: {
    backgroundColor: colors.surface,
    borderColor: colors.border
  },
  assistantRow: {
    justifyContent: 'flex-start'
  },
  assistantText: {
    color: colors.text
  },
  author: {
    ...typography.caption,
    marginBottom: 4,
    paddingHorizontal: 2
  },
  avatar: {
    alignItems: 'center',
    backgroundColor: colors.subtle,
    borderColor: colors.border,
    borderRadius: 13,
    borderWidth: 1,
    height: 26,
    justifyContent: 'center',
    marginTop: 18,
    width: 26
  },
  bubble: {
    borderRadius: radius.lg,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 9
  },
  compactBubble: {
    paddingHorizontal: 10,
    paddingVertical: 8
  },
  compactStack: {
    maxWidth: '80%'
  },
  messageStack: {
    maxWidth: '82%'
  },
  row: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: spacing.sm
  },
  text: {
    ...typography.body,
    fontSize: 15,
    lineHeight: 21
  },
  time: {
    alignSelf: 'flex-end',
    fontSize: 10,
    fontWeight: '700',
    marginTop: 4
  },
  userAuthor: {
    color: colors.primaryMuted,
    textAlign: 'right'
  },
  userBubble: {
    backgroundColor: colors.primary,
    borderColor: colors.primary
  },
  userRow: {
    justifyContent: 'flex-end'
  },
  userStack: {
    alignItems: 'flex-end'
  },
  userText: {
    color: colors.text
  },
  assistantTime: {
    color: colors.mutedStrong
  },
  userTime: {
    color: colors.textSoft
  }
});

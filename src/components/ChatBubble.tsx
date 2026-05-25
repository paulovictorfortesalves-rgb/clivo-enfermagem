import { StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing, typography } from '../theme';
import { AssistantMessage } from '../services/assistantService';
import { AssistantActionCard } from './AssistantActionCard';
import type { AssistantProfessionalSections } from './AssistantActionCard';
import { AssistantAvatar } from './assistant/AssistantAvatar';

type ChatBubbleProps = {
  actionSections?: AssistantProfessionalSections;
  canGenerateEvolution?: boolean;
  message: AssistantMessage;
  compact?: boolean;
  onGenerateEvolution?: () => void;
  showActions?: boolean;
};

export function ChatBubble({
  actionSections,
  canGenerateEvolution = false,
  compact = false,
  message,
  onGenerateEvolution,
  showActions = false
}: ChatBubbleProps) {
  const isUser = message.role === 'user';
  const time = formatMessageTime(message.createdAt);

  return (
    <View style={[styles.row, isUser ? styles.userRow : styles.assistantRow]}>
      {!isUser ? (
        <AssistantAvatar size={36} style={styles.avatar} />
      ) : null}

      <View
        style={[
          styles.messageStack,
          !isUser && styles.assistantStack,
          compact && styles.compactStack,
          isUser && styles.userStack
        ]}
      >
        <Text style={[styles.author, isUser ? styles.userAuthor : styles.assistantAuthor]}>
          {isUser ? 'Você' : showActions ? 'Orientação' : 'Airmedys'}
        </Text>

        <View
          style={[
            styles.bubble,
            isUser ? styles.userBubble : styles.assistantBubble,
            compact && styles.compactBubble
          ]}
        >
          <Text style={[styles.text, isUser ? styles.userText : styles.assistantText]}>
            {message.text}
          </Text>

          <Text style={[styles.time, isUser ? styles.userTime : styles.assistantTime]}>
            {time}
          </Text>
        </View>

        {!isUser && showActions && actionSections ? (
          <AssistantActionCard
            canGenerateEvolution={canGenerateEvolution}
            onGenerateEvolution={onGenerateEvolution}
            sections={actionSections}
          />
        ) : null}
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
    borderColor: colors.border,
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 14
  },
  assistantRow: {
    justifyContent: 'flex-start'
  },
  assistantText: {
    color: colors.text,
    fontSize: 15.5,
    fontWeight: '500',
    lineHeight: 23
  },
  assistantStack: {
    maxWidth: '86%'
  },
  author: {
    ...typography.caption,
    marginBottom: 4,
    paddingHorizontal: 2
  },
  avatar: {
    marginTop: 17
  },
  bubble: {
    borderRadius: radius.lg,
    borderWidth: 1
  },
  compactBubble: {
    paddingHorizontal: 14,
    paddingVertical: 12
  },
  compactStack: {
    maxWidth: '86%'
  },
  messageStack: {
    maxWidth: '86%'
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
    fontSize: 12,
    fontWeight: '700',
    marginTop: 8
  },
  userAuthor: {
    color: colors.primaryMuted,
    textAlign: 'right'
  },
  userBubble: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
    paddingHorizontal: 12,
    paddingVertical: 9
  },
  userRow: {
    justifyContent: 'flex-end'
  },
  userStack: {
    alignItems: 'flex-end',
    maxWidth: '82%'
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

import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import { Alert, Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useAppTheme } from '../../theme';

type NotificationId = 'welcome' | 'airmedys' | 'offline' | 'development';

type HomeNotificationsPanelProps = {
  hasUnread: boolean;
  onClose: () => void;
  onMarkAsRead: () => void;
  onOpenAirmedys: () => void;
  visible: boolean;
};

const initialNotifications: Array<{
  id: NotificationId;
  icon: keyof typeof Ionicons.glyphMap;
  text: string;
  time: string;
  title: string;
}> = [
  {
    id: 'welcome',
    icon: 'home-outline',
    text: 'Use a Home para acessar rapidamente evoluções, escalas, calculadoras e conteúdos salvos.',
    time: 'Agora',
    title: 'Bem-vindo ao Clivo'
  },
  {
    id: 'airmedys',
    icon: 'chatbubble-ellipses-outline',
    text: 'Toque na Airmedys para tirar dúvidas e gerar orientações dentro do app.',
    time: 'Hoje',
    title: 'Airmedys disponível'
  },
  {
    id: 'offline',
    icon: 'cloud-offline-outline',
    text: 'Os principais conteúdos do app ficam disponíveis localmente para consulta.',
    time: 'Hoje',
    title: 'Modo offline'
  },
  {
    id: 'development',
    icon: 'construct-outline',
    text: 'Novas áreas e conteúdos serão adicionados nas próximas atualizações.',
    time: 'Em breve',
    title: 'Em desenvolvimento'
  }
];

function getNotificationColors(id: NotificationId, isDark: boolean) {
  switch (id) {
    case 'welcome':
      return {
        bg: isDark ? 'rgba(20, 184, 166, 0.15)' : '#DDF8EF',
        icon: '#14B8A6'
      };
    case 'airmedys':
      return {
        bg: isDark ? 'rgba(139, 92, 246, 0.15)' : '#EFE4FF',
        icon: isDark ? '#A78BFA' : '#8B5CF6'
      };
    case 'offline':
      return {
        bg: isDark ? 'rgba(37, 99, 235, 0.15)' : '#E3F2FF',
        icon: isDark ? '#60A5FA' : '#2563EB'
      };
    case 'development':
      return {
        bg: isDark ? 'rgba(245, 158, 11, 0.15)' : '#FFF1D6',
        icon: isDark ? '#F59E0B' : '#D97706'
      };
    default:
      return {
        bg: isDark ? 'rgba(148, 163, 184, 0.15)' : '#F1F5F9',
        icon: '#64748B'
      };
  }
}

export function HomeNotificationsPanel({
  hasUnread,
  onClose,
  onMarkAsRead,
  onOpenAirmedys,
  visible
}: HomeNotificationsPanelProps) {
  const insets = useSafeAreaInsets();
  const { colors, isDark } = useAppTheme();
  const [cleared, setCleared] = useState(false);

  function handleNotificationPress(id: NotificationId) {
    if (id === 'airmedys') {
      onClose();
      onOpenAirmedys();
      return;
    }

    if (id === 'offline') {
      onClose();
    }
  }

  function confirmClearNotifications() {
    Alert.alert('Limpar notificações', 'Deseja limpar as notificações locais?', [
      {
        style: 'cancel',
        text: 'Cancelar'
      },
      {
        onPress: () => {
          setCleared(true);
          onMarkAsRead();
        },
        style: 'destructive',
        text: 'Limpar'
      }
    ]);
  }

  return (
    <Modal
      animationType="slide"
      onRequestClose={onClose}
      transparent
      visible={visible}
    >
      <View style={styles.overlay}>
        {/* Backdrop (Tapping here closes the sheet) */}
        <Pressable
          onPress={onClose}
          style={[
            StyleSheet.absoluteFillObject,
            {
              backgroundColor: isDark ? 'rgba(2, 6, 17, 0.55)' : 'rgba(15, 23, 42, 0.3)'
            }
          ]}
        />

        {/* Bottom Sheet Panel */}
        <Pressable
          onPress={() => {
            // Prevent clicks inside the panel from bubbling up to close the modal
          }}
          style={[
            styles.panel,
            {
              backgroundColor: colors.background,
              borderColor: colors.border,
              paddingBottom: insets.bottom + 24
            }
          ]}
        >
          {/* Bottom Sheet Handle */}
          <View style={[styles.sheetHandle, { backgroundColor: colors.border }]} />

          <View style={styles.headerRow}>
            <View style={styles.headerCopy}>
              <Text style={[styles.title, { color: colors.text }]}>Notificações</Text>
              <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
                Novidades, avisos e lembretes do app.
              </Text>
            </View>
            <Pressable
              accessibilityLabel="Fechar notificações"
              hitSlop={8}
              onPress={onClose}
              style={({ pressed }) => [
                styles.closeButton,
                {
                  backgroundColor: colors.card,
                  borderColor: colors.border
                },
                pressed && styles.pressed
              ]}
            >
              <Ionicons color={colors.textSecondary} name="close-outline" size={22} />
            </Pressable>
          </View>

          <View style={styles.actionsRow}>
            <Pressable
              onPress={onMarkAsRead}
              style={({ pressed }) => [
                styles.readButton,
                {
                  backgroundColor: colors.card,
                  borderColor: colors.border
                },
                pressed && styles.pressed
              ]}
            >
              <Ionicons color={colors.primary} name="checkmark-done-outline" size={17} />
              <Text style={[styles.readButtonText, { color: colors.primary }]}>Marcar como lidas</Text>
            </Pressable>
            <Pressable
              onPress={confirmClearNotifications}
              style={({ pressed }) => [
                styles.clearButton,
                {
                  backgroundColor: colors.card,
                  borderColor: colors.border
                },
                pressed && styles.pressed
              ]}
            >
              <Ionicons color={colors.textSecondary} name="trash-outline" size={17} />
            </Pressable>
          </View>

          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            style={styles.scrollContainer}
          >
            {cleared ? (
              <View style={[styles.emptyCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
                <View
                  style={[
                    styles.iconBox,
                    {
                      backgroundColor: isDark ? 'rgba(20, 184, 166, 0.15)' : '#DDF8EF'
                    }
                  ]}
                >
                  <Ionicons color="#14B8A6" name="checkmark-done-outline" size={22} />
                </View>
                <View style={styles.cardCopy}>
                  <Text style={[styles.cardTitle, { color: colors.text }]}>Tudo limpo</Text>
                  <Text style={[styles.cardText, { color: colors.textSecondary }]}>
                    As notificações locais foram limpas nesta sessão.
                  </Text>
                </View>
              </View>
            ) : (
              initialNotifications.map((notification) => {
                const notifColors = getNotificationColors(notification.id, isDark);

                return (
                  <Pressable
                    accessibilityLabel={notification.title}
                    key={notification.id}
                    onPress={() => handleNotificationPress(notification.id)}
                    style={({ pressed }) => [
                      styles.card,
                      {
                        backgroundColor: colors.card,
                        borderColor: colors.border,
                        transform: [{ scale: pressed ? 0.98 : 1 }]
                      },
                      pressed && styles.pressed
                    ]}
                  >
                    <View style={[styles.iconBox, { backgroundColor: notifColors.bg }]}>
                      <Ionicons
                        color={notifColors.icon}
                        name={notification.icon}
                        size={22}
                      />
                    </View>
                    <View style={styles.cardCopy}>
                      <View style={styles.cardTitleRow}>
                        <Text style={[styles.cardTitle, { color: colors.text }]}>{notification.title}</Text>
                        {hasUnread ? (
                          <View style={[styles.unreadDot, { backgroundColor: colors.success, borderColor: colors.card }]} />
                        ) : null}
                      </View>
                      <Text style={[styles.cardText, { color: colors.textSecondary }]}>{notification.text}</Text>
                      <Text style={[styles.timeText, { color: colors.muted }]}>{notification.time}</Text>
                    </View>
                  </Pressable>
                );
              })
            )}
          </ScrollView>
        </Pressable>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  actionsRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 10,
    marginTop: 16
  },
  sheetHandle: {
    alignSelf: 'center',
    width: 38,
    height: 4.5,
    borderRadius: 3,
    marginBottom: 14
  },
  card: {
    borderRadius: 18,
    borderWidth: 1.5,
    flexDirection: 'row',
    gap: 12,
    marginTop: 10,
    padding: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 1
  },
  cardCopy: {
    flex: 1
  },
  cardText: {
    fontSize: 13,
    lineHeight: 18,
    marginTop: 3
  },
  cardTitle: {
    flex: 1,
    fontSize: 15,
    fontWeight: '800'
  },
  cardTitleRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8
  },
  clearButton: {
    alignItems: 'center',
    borderRadius: 14,
    borderWidth: 1.5,
    height: 38,
    justifyContent: 'center',
    width: 38
  },
  emptyCard: {
    borderRadius: 18,
    borderWidth: 1.5,
    flexDirection: 'row',
    gap: 12,
    marginTop: 10,
    padding: 14
  },
  closeButton: {
    alignItems: 'center',
    borderRadius: 18,
    borderWidth: 1.5,
    height: 38,
    justifyContent: 'center',
    width: 38
  },
  headerCopy: {
    flex: 1,
    paddingRight: 14
  },
  headerRow: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  iconBox: {
    alignItems: 'center',
    borderRadius: 14,
    height: 44,
    justifyContent: 'center',
    width: 44
  },
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'transparent'
  },
  panel: {
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    borderTopWidth: 1.5,
    borderLeftWidth: 1.5,
    borderRightWidth: 1.5,
    paddingHorizontal: 20,
    paddingTop: 14
  },
  scrollContainer: {
    marginTop: 10,
    maxHeight: 460
  },
  scrollContent: {
    paddingBottom: 10
  },
  pressed: {
    opacity: 0.82
  },
  readButton: {
    alignItems: 'center',
    borderRadius: 14,
    borderWidth: 1.5,
    flex: 1,
    flexDirection: 'row',
    gap: 7,
    justifyContent: 'center',
    minHeight: 38,
    paddingHorizontal: 12
  },
  readButtonText: {
    fontSize: 13,
    fontWeight: '800'
  },
  subtitle: {
    fontSize: 14,
    fontWeight: '500',
    lineHeight: 20,
    marginTop: 4
  },
  timeText: {
    fontSize: 12,
    fontWeight: '700',
    marginTop: 7
  },
  title: {
    fontSize: 22,
    fontWeight: '900'
  },
  unreadDot: {
    borderRadius: 5,
    height: 10,
    width: 10,
    borderWidth: 1.5
  }
});

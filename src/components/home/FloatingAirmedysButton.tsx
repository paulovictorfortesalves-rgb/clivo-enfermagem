import { useEffect, useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const airmedysAvatar = require('../../../assets/assistente/airmedys_avatar_redondo_claro_v2.png');

type FloatingAirmedysButtonProps = {
  hasActiveConversation?: boolean;
  onPress: () => void;
};

export function FloatingAirmedysButton({
  hasActiveConversation = false,
  onPress
}: FloatingAirmedysButtonProps) {
  const insets = useSafeAreaInsets();
  const [showBubble, setShowBubble] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowBubble(false), 6000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View
      pointerEvents="box-none"
      style={[styles.floatingContainer, { bottom: insets.bottom + 96 }]}
    >
      {showBubble ? (
        <Pressable
          accessibilityLabel="Abrir Airmedys"
          onPress={onPress}
          style={({ pressed }) => [
            styles.helpBubble,
            pressed && styles.pressed
          ]}
        >
          <Text style={styles.helpTitle}>Precisa de ajuda?</Text>
          <Text style={styles.helpSubtitle}>
            {hasActiveConversation ? 'Conversa aberta' : 'Toque na Airmedys'}
          </Text>
          <View style={styles.bubbleTip} />
        </Pressable>
      ) : null}

      <Pressable
        accessibilityLabel="Abrir assistente Airmedys"
        onPress={onPress}
        style={({ pressed }) => [
          styles.avatarButton,
          pressed && styles.pressed
        ]}
      >
        <Image
          accessibilityIgnoresInvertColors
          resizeMode="cover"
          source={airmedysAvatar}
          style={styles.avatarImage}
        />
        <View style={styles.statusDot} />
        {hasActiveConversation ? <View style={styles.chatBadge} /> : null}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  avatarButton: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderColor: '#14B8A6',
    borderRadius: 36,
    borderWidth: 3,
    elevation: 6,
    height: 72,
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.18,
    shadowRadius: 10,
    width: 72
  },
  avatarImage: {
    borderRadius: 36,
    height: '100%',
    width: '100%'
  },
  bubbleTip: {
    backgroundColor: '#10141A',
    height: 14,
    position: 'absolute',
    right: -5,
    top: 25,
    transform: [{ rotate: '45deg' }],
    width: 14
  },
  chatBadge: {
    backgroundColor: '#3B82F6',
    borderColor: '#FFFFFF',
    borderRadius: 6,
    borderWidth: 2,
    height: 12,
    left: 4,
    position: 'absolute',
    top: 4,
    width: 12
  },
  floatingContainer: {
    alignItems: 'center',
    flexDirection: 'row',
    position: 'absolute',
    right: 18,
    zIndex: 30
  },
  helpBubble: {
    backgroundColor: '#10141A',
    borderRadius: 18,
    elevation: 5,
    marginRight: 10,
    maxWidth: 190,
    paddingHorizontal: 16,
    paddingVertical: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.16,
    shadowRadius: 10
  },
  helpSubtitle: {
    color: '#49D3A0',
    fontSize: 13,
    fontWeight: '700',
    marginTop: 2
  },
  helpTitle: {
    color: '#F6F8FB',
    fontSize: 15,
    fontWeight: '800'
  },
  pressed: {
    opacity: 0.86,
    transform: [{ scale: 0.98 }]
  },
  statusDot: {
    backgroundColor: '#49D3A0',
    borderColor: '#FFFFFF',
    borderRadius: 9,
    borderWidth: 3,
    bottom: 2,
    height: 18,
    position: 'absolute',
    right: 2,
    width: 18
  }
});

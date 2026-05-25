import { Image, StyleSheet } from 'react-native';
import type { ImageStyle, StyleProp } from 'react-native';

import { colors } from '../../theme';

const airmedysAvatarDark = require('../../../assets/assistente/airmedys_avatar_redondo_escuro_v2.png');
const airmedysAvatarLight = require('../../../assets/assistente/airmedys_avatar_redondo_claro_v2.png');

type AssistantAvatarProps = {
  borderColor?: string;
  size?: number;
  style?: StyleProp<ImageStyle>;
  variant?: 'dark' | 'light';
};

export function AssistantAvatar({
  borderColor = colors.border,
  size = 52,
  style,
  variant = 'dark'
}: AssistantAvatarProps) {
  const source = variant === 'light' ? airmedysAvatarLight : airmedysAvatarDark;

  return (
    <Image
      accessibilityIgnoresInvertColors
      resizeMode="cover"
      source={source}
      style={[
        styles.image,
        {
          borderColor,
          borderRadius: size / 2,
          height: size,
          width: size
        },
        style
      ]}
    />
  );
}

const styles = StyleSheet.create({
  image: {
    backgroundColor: colors.surface,
    borderWidth: 1
  }
});

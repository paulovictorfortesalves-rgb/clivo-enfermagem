import { Image, StyleSheet, View } from 'react-native';

const airmedysCardDark = require('../../../assets/assistente/airmedys_card_escuro.png');
const airmedysCardLight = require('../../../assets/assistente/airmedys_card_claro.png');

type AssistantHeroCardProps = {
  variant?: 'dark' | 'light';
};

export function AssistantHeroCard({ variant = 'dark' }: AssistantHeroCardProps) {
  const source = variant === 'light' ? airmedysCardLight : airmedysCardDark;

  return (
    <View style={styles.wrapper}>
      <View style={styles.card}>
        <Image
          accessibilityIgnoresInvertColors
          resizeMode="contain"
          source={source}
          style={styles.image}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    alignSelf: 'stretch',
    aspectRatio: 2.25,
    backgroundColor: 'transparent',
    borderColor: 'transparent',
    borderRadius: 22,
    borderWidth: 0,
    overflow: 'hidden',
    width: '100%'
  },
  image: {
    height: '100%',
    width: '100%'
  },
  wrapper: {
    alignSelf: 'stretch',
    backgroundColor: 'transparent',
    marginBottom: 10,
    marginTop: 10
  }
});

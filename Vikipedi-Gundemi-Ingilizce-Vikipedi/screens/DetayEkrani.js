import { View, Text, StyleSheet } from 'react-native';

export default function DetayEkrani({ route }) {
  const { kayit } = route.params; // Liste'den gönderilen kayıt

  return (
    <View style={styles.kutu}>
      <Text>Detay: {kayit.titles.normalized}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  kutu: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
import { View, Text, Button, StyleSheet } from 'react-native';

export default function ListeEkrani({ navigation }) {
  // gecici veri api gelene kdar
  const ornekKayit = { pageid: 1, baslik: 'Deneme makalesi' };

  return (
    <View style={styles.kutu}>
      <Text>Liste ekranı</Text>
      <Button
        title="Detaya git"
        onPress={() => navigation.navigate('Detay', { kayit: ornekKayit })}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  kutu: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
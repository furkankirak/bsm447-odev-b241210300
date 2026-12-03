import { View, Text, StyleSheet } from 'react-native';

export default function KaydedilenlerEkrani() {
  return (
    <View style={styles.kutu}>
      <Text>Kaydedilenler ekranı</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  kutu: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
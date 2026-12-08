import { useState, useCallback } from 'react';
import { View, Text, FlatList, Pressable, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { kaydedilenleriGetir } from '../depo';

export default function KaydedilenlerEkrani({ navigation }) {
  const [kayitlar, setKayitlar] = useState([]);

  // Sekmeye her dönüldüğünde listeyi telefondan yeniden oku
  useFocusEffect(
    useCallback(() => {
      async function yukle() {
        setKayitlar(await kaydedilenleriGetir());
      }
      yukle();
    }, [])
  );

  if (kayitlar.length === 0) {
    return (
      <View style={styles.orta}>
        <Text style={styles.bos}>Henüz kaydedilen makale yok.</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={kayitlar}
      keyExtractor={(item) => String(item.pageid)}
      renderItem={({ item }) => (
        <Pressable
          style={styles.satir}
          onPress={() => navigation.navigate('Detay', { kayit: item })}
        >
          <Text style={styles.baslik}>{item.titles.normalized}</Text>
          {item.description && <Text style={styles.aciklama}>{item.description}</Text>}
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({
  orta: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  bos: { color: '#777' },
  satir: { padding: 14, borderBottomWidth: 1, borderColor: '#ddd' },
  baslik: { fontSize: 16, fontWeight: 'bold' },
  aciklama: { fontSize: 13, color: '#666', marginTop: 2 },
});

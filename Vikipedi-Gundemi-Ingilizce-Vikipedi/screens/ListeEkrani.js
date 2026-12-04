import { useState, useEffect } from 'react';
import { View, Text, FlatList, Pressable, ActivityIndicator, StyleSheet } from 'react-native';

function tarihYolu(tarih) {
  const yil = tarih.getFullYear();
  const ay = String(tarih.getMonth() + 1).padStart(2, '0');
  const gun = String(tarih.getDate()).padStart(2, '0');
  return `${yil}/${ay}/${gun}`;
}

export default function ListeEkrani({ navigation }) {
  const [makaleler, setMakaleler] = useState([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState(null);

  async function veriCek() {
    try {
      const tarih = new Date();
      // Dünden başla, liste boşsa en fazla 3 gün geriye git
      for (let i = 1; i <= 3; i++) {
        tarih.setDate(tarih.getDate() - 1);
        const adres = `https://en.wikipedia.org/api/rest_v1/feed/featured/${tarihYolu(tarih)}`;
        const cevap = await fetch(adres);
        const veri = await cevap.json();
        const liste = veri.mostread?.articles;
        if (liste && liste.length > 0) {
          setMakaleler(liste);
          return;
        }
      }
      setHata('Son günlere ait liste bulunamadı.');
    } catch (e) {
      setHata('Veri alınamadı. İnternet bağlantını kontrol et.');
    } finally {
      setYukleniyor(false);
    }
  }

  useEffect(() => {
    veriCek();
  }, []);

  if (yukleniyor) {
    return (
      <View style={styles.orta}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (hata) {
    return (
      <View style={styles.orta}>
        <Text>{hata}</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={makaleler}
      keyExtractor={(item) => String(item.pageid)}
      renderItem={({ item }) => (
        <Pressable
          style={styles.satir}
          onPress={() => navigation.navigate('Detay', { kayit: item })}
        >
          <Text style={styles.sira}>{item.rank}</Text>
          <Text style={styles.baslik}>{item.titles.normalized}</Text>
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({
  orta: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  satir: { flexDirection: 'row', padding: 12, borderBottomWidth: 1, borderColor: '#ddd' },
  sira: { width: 32, fontWeight: 'bold' },
  baslik: { flex: 1 },
});
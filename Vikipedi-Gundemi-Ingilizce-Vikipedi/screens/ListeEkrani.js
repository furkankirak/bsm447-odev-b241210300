import { useState, useEffect } from 'react';
import { View, Text, FlatList, Pressable, ActivityIndicator, TextInput, Platform, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
function tarihYolu(tarih) {
  const yil = tarih.getFullYear();
  const ay = String(tarih.getMonth() + 1).padStart(2, '0');
  const gun = String(tarih.getDate()).padStart(2, '0');
  return `${yil}/${ay}/${gun}`;
}

// 12400 → "12,4 B", 1250000 → "1,3 Mn"
function sayiKisalt(sayi) {
  if (sayi >= 1000000) return (sayi / 1000000).toFixed(1).replace('.', ',') + ' Mn';
  if (sayi >= 1000) return (sayi / 1000).toFixed(1).replace('.', ',') + ' B';
  return String(sayi);
}

//  makaleyi ve listedeki en yüksek görüntülenmeyi prop olarak alır
function MakaleSatiri({ makale, enYuksek, onPress }) {
  const oran = makale.views / enYuksek; // 0 ile 1 arası
  const resim = makale.thumbnail?.source;
  const resimKaynak = Platform.OS === 'web'
  ? { uri: resim }
  : { uri: resim, headers: { 'User-Agent': 'VikipediGundemi/1.0 (https://github.com/furkankirak/bsm447-odev-b241210300)' } };

  return (
    <Pressable style={styles.satir} onPress={onPress}>
      {resim ? (
        <Image source={resimKaynak} style={styles.resim} onError={(e) => console.log('Resim hatası:', resim, e.nativeEvent.error)}/>
      ) : (
        <View style={[styles.resim, styles.resimYok]} />
      )}
      <View style={styles.bilgi}>
        <Text style={styles.baslik}>
          <Text style={styles.sira}>{makale.rank}. </Text>
          {makale.titles.normalized}
        </Text>
        <View style={styles.cubukSatiri}>
          <View style={styles.cubukZemin}>
            <View style={[styles.cubukDolu, { width: `${oran * 100}%` }]} />
          </View>
          <Text style={styles.sayi}>{sayiKisalt(makale.views)}</Text>
        </View>
      </View>
    </Pressable>
  );
}

export default function ListeEkrani({ navigation }) {
  const [makaleler, setMakaleler] = useState([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState(null);
  const [arama, setArama] = useState('');

  async function veriCek() {
    let sonDurum = '';
    try {
      const tarih = new Date();
      // Dünden başla, liste boşsa ya da gün hazır değilse en fazla 3 gün geriye git
      for (let i = 1; i <= 3; i++) {
        tarih.setDate(tarih.getDate() - 1);
        const adres = `https://en.wikipedia.org/api/rest_v1/feed/featured/${tarihYolu(tarih)}`;
        // Telefonda User-Agent gönderilir; tarayıcıda (web) bu başlık CORS hatasına yol açtığı için
        // sadece Vikipedi'nin tarayıcılar için izin verdiği Api-User-Agent gönderilir.
        const basliklar = { 'Api-User-Agent': 'VikipediGundemi/1.0 (https://github.com/furkankirak/bsm447-odev-b241210300)' };
        if (Platform.OS !== 'web') {
          basliklar['User-Agent'] = 'VikipediGundemi/1.0 (https://github.com/furkankirak/bsm447-odev-b241210300)';
        }
        const cevap = await fetch(adres, { headers: basliklar });
        if (!cevap.ok) {
          sonDurum = 'Sunucu cevabı: ' + cevap.status;
          continue; // bu gün olmadı, bir önceki günü dene
        }
        const veri = await cevap.json();
        const liste = veri.mostread?.articles;
        if (liste && liste.length > 0) {
          setMakaleler(liste);
          return;
        }
      }
      setHata('Son günlere ait liste bulunamadı. ' + sonDurum);
    } catch (e) {
      setHata('Veri alınamadı. İnternet bağlantını kontrol et. (' + e.message + ')');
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

  const enYuksek = Math.max(...makaleler.map((m) => m.views));

  // büyük/küçük harfe duyarsız süzme
  const aranan = arama.trim().toLowerCase();
  const filtrelenmis = makaleler.filter((m) =>
    m.titles.normalized.toLowerCase().includes(aranan)
  );

  return (
    <View style={styles.ekran}>
      <TextInput
        style={styles.arama}
        placeholder="Makale ara..."
        value={arama}
        onChangeText={setArama}
        autoCorrect={false}
      />

      {/*  kayıt sayısı / sonuç yok */}
      <Text style={styles.sayac}>
        {filtrelenmis.length > 0 ? `${filtrelenmis.length} kayıt` : 'Sonuç bulunamadı'}
      </Text>

      <FlatList
        data={filtrelenmis}
        keyExtractor={(item) => String(item.pageid)}
        renderItem={({ item }) => (
          <MakaleSatiri
            makale={item}
            enYuksek={enYuksek}
            onPress={() => navigation.navigate('Detay', { kayit: item })}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  orta: { 
  flex: 1, 
  alignItems: 'center', 
  justifyContent: 'center' 
  },
  ekran: { flex: 1 },
  arama: { margin: 10, marginBottom: 4, padding: 10, borderWidth: 1, borderColor: '#ccc', borderRadius: 8, backgroundColor: '#fff' },
  sayac: { marginHorizontal: 12, marginBottom: 6, color: '#555' },
  satir: { flexDirection: 'row', padding: 10, borderBottomWidth: 1, borderColor: '#ddd', alignItems: 'center' },
  resim: { width: 56, height: 56, borderRadius: 6, marginRight: 10 },
  resimYok: { backgroundColor: '#e5e5e5' },
  bilgi: { flex: 1 },
  sira: { fontWeight: 'bold', color: '#555' },
  baslik: { fontSize: 15, marginBottom: 6 },
  cubukSatiri: { flexDirection: 'row', alignItems: 'center' },
  cubukZemin: { flex: 1, height: 8, backgroundColor: '#eee', borderRadius: 4, overflow: 'hidden' },
  cubukDolu: { height: '100%', backgroundColor: '#3366cc' },
  sayi: { width: 60, textAlign: 'right', fontSize: 12, color: '#555' },
});

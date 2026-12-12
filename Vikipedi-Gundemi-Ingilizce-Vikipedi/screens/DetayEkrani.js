import { useState, useEffect } from 'react';
import { ScrollView, View, Text, Pressable, Linking,Platform, StyleSheet } from 'react-native';
import { kaydedilenleriGetir, kaydedilenleriYaz } from '../depo';
import { Image } from 'expo-image';

export default function DetayEkrani({ route }) {
  const { kayit } = route.params; // Liste'den gönderilen kayıt (global değişken yok)
  const [kayitliMi, setKayitliMi] = useState(false);

  const resim = kayit.thumbnail?.source;
  const resimKaynak = Platform.OS === 'web'
  ? { uri: resim }
  : { uri: resim, headers: { 'User-Agent': 'VikipediGundemi/1.0 (https://github.com/furkankirak/bsm447-odev-b241210300)' } };
  const adres = kayit.content_urls?.mobile?.page;

  // Ekran açılınca: bu makale daha önce kaydedilmiş mi?
  useEffect(() => {
    async function kontrolEt() {
      const liste = await kaydedilenleriGetir();
      setKayitliMi(liste.some((m) => m.pageid === kayit.pageid));
    }
    kontrolEt();
  }, [kayit.pageid]);

  async function kaydetVeyaCikar() {
    const liste = await kaydedilenleriGetir();
    let yeniListe;
    if (kayitliMi) {
      yeniListe = liste.filter((m) => m.pageid !== kayit.pageid); // çıkar
    } else {
      yeniListe = [...liste, kayit]; // sona ekle
    }
    await kaydedilenleriYaz(yeniListe);
    setKayitliMi(!kayitliMi);
  }

  function vikipediyeGit() {
    if (adres) {
      Linking.openURL(adres); // telefonun tarayıcısında açar
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.icerik}>
      {resim && <Image source={resimKaynak} style={styles.resim} contentFit="contain" />}

      <Text style={styles.baslik}>{kayit.titles.normalized}</Text>

      {kayit.description && <Text style={styles.aciklama}>{kayit.description}</Text>}

      <Text style={styles.ozet}>{kayit.extract}</Text>

      <Pressable
        style={[styles.dugme, kayitliMi && styles.dugmeKayitli]}
        onPress={kaydetVeyaCikar}
      >
        <Text style={styles.dugmeYazi}>
          {kayitliMi ? 'Kaydedilenlerden çıkar' : 'Kaydet'}
        </Text>
      </Pressable>

      <Pressable style={styles.dugme} onPress={vikipediyeGit}>
        <Text style={styles.dugmeYazi}>Vikipedi'de aç</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  icerik: { padding: 16 },
  resim: { width: '100%', height: 220, marginBottom: 12, borderRadius: 8 },
  baslik: { fontSize: 22, fontWeight: 'bold', marginBottom: 4 },
  aciklama: { fontSize: 14, color: '#666', fontStyle: 'italic', marginBottom: 12 },
  ozet: { fontSize: 16, lineHeight: 24, marginBottom: 20 },
  dugme: { backgroundColor: '#3366cc', padding: 14, borderRadius: 8, alignItems: 'center', marginBottom: 10 },
  dugmeKayitli: { backgroundColor: '#cc3333' },
  dugmeYazi: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});

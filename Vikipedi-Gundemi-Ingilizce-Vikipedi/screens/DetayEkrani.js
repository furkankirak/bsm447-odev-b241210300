import { ScrollView, View, Text, Image, Pressable, Linking, StyleSheet } from 'react-native';

export default function DetayEkrani({ route }) {
  const { kayit } = route.params; // Liste'den gönderilen kayıt (global değişken yok)

  const resim = kayit.thumbnail?.source;
  const adres = kayit.content_urls?.mobile?.page;

  function vikipediyeGit() {
    if (adres) {
      Linking.openURL(adres); // telefonun tarayıcısında açar
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.icerik}>
      {resim && <Image source={{ uri: resim }} style={styles.resim} resizeMode="contain" />}

      <Text style={styles.baslik}>{kayit.titles.normalized}</Text>

      {kayit.description && <Text style={styles.aciklama}>{kayit.description}</Text>}

      <Text style={styles.ozet}>{kayit.extract}</Text>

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
  dugme: { backgroundColor: '#3366cc', padding: 14, borderRadius: 8, alignItems: 'center' },
  dugmeYazi: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});

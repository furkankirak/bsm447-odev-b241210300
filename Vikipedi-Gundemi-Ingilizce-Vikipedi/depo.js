import AsyncStorage from '@react-native-async-storage/async-storage';

// Telefonda veri sakla
const ANAHTAR = 'kaydedilenler';

// Kaydedilen makaleleri dizi olarak getirir (hiç yoksa boş dizi)
export async function kaydedilenleriGetir() {
  const metin = await AsyncStorage.getItem(ANAHTAR);
  return metin ? JSON.parse(metin) : [];
}

// Verilen diziyi telefona yazar
export async function kaydedilenleriYaz(liste) {
  await AsyncStorage.setItem(ANAHTAR, JSON.stringify(liste));
}

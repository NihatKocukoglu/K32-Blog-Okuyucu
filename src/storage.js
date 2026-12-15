// Kalıcı veri: Kaydedilen yazılar AsyncStorage'da JSON dizisi olarak tutulur.
// Uygulama kapatılıp açılsa da bu veri telefonda kalır.
import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'kaydedilenler';

// Kaydedilen tüm yazıları getirir (hiç yoksa boş dizi).
export async function getSaved() {
  const text = await AsyncStorage.getItem(KEY);
  return text ? JSON.parse(text) : [];
}

// Listeyi telefona yazar.
async function setSaved(list) {
  await AsyncStorage.setItem(KEY, JSON.stringify(list));
}

// Bu yazı kaydedilmiş mi?
export async function isSaved(id) {
  const list = await getSaved();
  return list.some((p) => p.id === id);
}

// Yazıyı kaydeder (aynı yazı iki kez eklenmez).
export async function savePost(post) {
  const list = await getSaved();
  if (!list.some((p) => p.id === post.id)) {
    list.push(post);
    await setSaved(list);
  }
}

// Yazıyı kaydedilenlerden çıkarır.
export async function removePost(id) {
  const list = await getSaved();
  await setSaved(list.filter((p) => p.id !== id));
}

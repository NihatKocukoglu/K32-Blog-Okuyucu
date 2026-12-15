// LİSTE EKRANI
// API'den "fiction" etiketli yazıları çeker, arama kutusuyla süzer ve FlatList ile gösterir.
// Aynı ekran, Detay'daki bir etiket çipine dokunulunca o etiketin yazılarını göstermek için de kullanılır
// (etiket route.params.tag ile gelir).
// Ek kural 5: veri gelirken yükleniyor göstergesi, hata olursa mesaj + "Tekrar dene" düğmesi.
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import PostRow from '../components/PostRow';

const VARSAYILAN_ETIKET = 'fiction';

export default function ListScreen({ navigation, route }) {
  // Etiket parametreyle gelmediyse varyantımın etiketi kullanılır.
  const tag = route.params?.tag ?? VARSAYILAN_ETIKET;

  // 1. DURUM (STATE)
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');

  // 2. VERİYİ ÇEK
  // limit=0 → API varsayılan olarak 30 kayıt döndürüyor, limit=0 ile hepsi gelir.
  const loadPosts = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`https://dummyjson.com/posts/tag/${tag}?limit=0`);
      if (!response.ok) {
        throw new Error(`Sunucu hatası: ${response.status}`);
      }
      const json = await response.json();
      setPosts(json.posts);
    } catch (e) {
      console.log(e);
      setError('Yazılar yüklenemedi. İnternet bağlantınızı kontrol edin.');
    } finally {
      setLoading(false);
    }
  };

  // Ekran açılınca (ve etiket değişirse) veriyi çek.
  useEffect(() => {
    loadPosts();
  }, [tag]);

  // 3. ARAMA: büyük/küçük harfe duyarsız süzme
  const filtered = posts.filter((p) =>
    p.title.toLowerCase().includes(search.trim().toLowerCase())
  );

  // 4. EKRAN
  // Yükleniyor
  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#7c3aed" />
        <Text style={styles.loadingText}>Yükleniyor…</Text>
      </View>
    );
  }

  // Hata
  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>{error}</Text>
        <Pressable style={styles.retry} onPress={loadPosts}>
          <Text style={styles.retryText}>Tekrar dene</Text>
        </Pressable>
      </View>
    );
  }

  // Liste
  // Satıra dokununca push ile Detay açılır; push etiket listesinden de her seferinde yeni Detay ekranı açar.
  return (
    <View style={styles.container}>
      <TextInput
        style={styles.search}
        placeholder="Başlıkta ara…"
        value={search}
        onChangeText={setSearch}
      />
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <PostRow
            post={item}
            onPress={() => navigation.push('Detay', { post: item })}
          />
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#f8fafc',
  },
  loadingText: {
    marginTop: 12,
    color: '#475569',
  },
  errorText: {
    color: '#b91c1c',
    textAlign: 'center',
    fontSize: 16,
  },
  retry: {
    marginTop: 16,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    backgroundColor: '#b91c1c',
  },
  retryText: {
    color: '#fff',
    fontWeight: '700',
  },
  search: {
    height: 44,
    margin: 12,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 10,
    backgroundColor: '#fff',
    fontSize: 16,
  },
  separator: {
    height: 1,
    backgroundColor: '#e2e8f0',
  },
});

// DETAY EKRANI
// Seçilen yazı navigasyon parametresiyle gelir (route.params.post) — global değişken yok.
// Gösterilenler: body, tags (çip olarak), reactions.dislikes, okuma süresi.
// "Kaydet / Kaydedilenlerden çıkar" düğmesi burada.
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { isSaved, removePost, savePost } from '../storage';

// Okuma süresi: kelime sayısı / dakikada 200 kelime (en az 1 dakika).
function readingTime(text) {
  const words = text.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}

export default function DetailScreen({ navigation, route }) {
  const { post } = route.params;
  const [saved, setSaved] = useState(false);

  // Ekran açılınca bu yazının kayıtlı olup olmadığına bak.
  useEffect(() => {
    isSaved(post.id).then(setSaved);
  }, [post.id]);

  // Kaydet / çıkar
  const toggleSave = async () => {
    if (saved) {
      await removePost(post.id);
      setSaved(false);
    } else {
      await savePost(post);
      setSaved(true);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>{post.title}</Text>

      <View style={styles.stats}>
        <Ionicons name="heart" size={16} color="#e11d48" />
        <Text style={styles.statText}>{post.reactions.likes}</Text>
        <Ionicons name="heart-dislike" size={16} color="#64748b" style={styles.gap} />
        <Text style={styles.statText}>{post.reactions.dislikes}</Text>
        <Ionicons name="eye" size={16} color="#64748b" style={styles.gap} />
        <Text style={styles.statText}>{post.views}</Text>
        <Ionicons name="time-outline" size={16} color="#64748b" style={styles.gap} />
        <Text style={styles.statText}>{readingTime(post.body)} dk okuma</Text>
      </View>

      <Text style={styles.body}>{post.body}</Text>

      <Text style={styles.label}>Etiketler</Text>
      <View style={styles.chips}>
        {post.tags.map((tag) => (
          <Pressable
            key={tag}
            style={styles.chip}
            onPress={() => navigation.push('EtiketYazilari', { tag })}
          >
            <Text style={styles.chipText}>#{tag}</Text>
          </Pressable>
        ))}
      </View>

      <Pressable
        style={[styles.button, saved && styles.buttonSaved]}
        onPress={toggleSave}
      >
        <Ionicons name={saved ? 'bookmark' : 'bookmark-outline'} size={18} color="#fff" />
        <Text style={styles.buttonText}>
          {saved ? 'Kaydedilenlerden çıkar' : 'Kaydet'}
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  content: {
    padding: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0f172a',
  },
  stats: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginTop: 10,
  },
  statText: {
    marginLeft: 4,
    color: '#475569',
  },
  gap: {
    marginLeft: 14,
  },
  body: {
    marginTop: 16,
    fontSize: 16,
    lineHeight: 24,
    color: '#1e293b',
  },
  label: {
    marginTop: 20,
    fontWeight: '700',
    color: '#0f172a',
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 8,
  },
  chip: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 16,
    backgroundColor: '#ede9fe',
    marginRight: 8,
    marginBottom: 8,
  },
  chipText: {
    color: '#6d28d9',
    fontWeight: '600',
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 24,
    paddingVertical: 12,
    borderRadius: 10,
    backgroundColor: '#7c3aed',
  },
  buttonSaved: {
    backgroundColor: '#b91c1c',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
    marginLeft: 8,
  },
});

// Listede tek bir yazının satırı: başlık, beğeni ve görüntülenme sayısı.
// Hem Liste hem Kaydedilenler ekranında kullanılır.
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function PostRow({ post, onPress }) {
  return (
    <Pressable style={styles.row} onPress={onPress}>
      <Text style={styles.title}>{post.title}</Text>
      <View style={styles.stats}>
        <Ionicons name="heart" size={14} color="#e11d48" />
        <Text style={styles.statText}>{post.reactions.likes}</Text>
        <Ionicons name="eye" size={14} color="#64748b" style={styles.gap} />
        <Text style={styles.statText}>{post.views}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    backgroundColor: '#fff',
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0f172a',
  },
  stats: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  statText: {
    fontSize: 13,
    color: '#475569',
    marginLeft: 4,
  },
  gap: {
    marginLeft: 16,
  },
});

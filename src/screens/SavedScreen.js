// KAYDEDİLENLER EKRANI
// AsyncStorage'daki yazıları gösterir. Uygulama kapatılıp açılsa da kayıtlar durur.
// useFocusEffect: sekmeye her gelindiğinde liste yeniden okunur
// (Detay'da kaydet/çıkar yapıldıysa burası güncel kalır).
import { useCallback, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import PostRow from '../components/PostRow';
import { getSaved } from '../storage';

export default function SavedScreen({ navigation }) {
  const [saved, setSaved] = useState([]);

  useFocusEffect(
    useCallback(() => {
      getSaved().then(setSaved);
    }, [])
  );

  if (saved.length === 0) {
    return (
      <View style={styles.center}>
        <Ionicons name="bookmark-outline" size={48} color="#94a3b8" />
        <Text style={styles.empty}>Henüz kaydedilen yazı yok</Text>
      </View>
    );
  }

  return (
    <FlatList
      style={styles.container}
      data={saved}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <PostRow
          post={item}
          onPress={() => navigation.navigate('Detay', { post: item })}
        />
      )}
      ItemSeparatorComponent={() => <View style={styles.separator} />}
    />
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
    backgroundColor: '#f8fafc',
  },
  empty: {
    marginTop: 12,
    color: '#64748b',
    fontSize: 16,
  },
  separator: {
    height: 1,
    backgroundColor: '#e2e8f0',
  },
});

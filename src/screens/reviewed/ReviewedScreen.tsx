import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NavigationProps } from '../../types/navigation';
import { PhotoData as ModelPhotoData } from '../../types/models'; 
import { usePhotoStore } from '../../store/photoStore';

export const ReviewedScreen = () => {
  const navigation = useNavigation<NavigationProps>();

  const allPhotos = usePhotoStore((state) => state.photos);
  const reviewedPhotos = allPhotos.filter(p => p.status === 'reviewed');

  const renderItem = ({ item }: { item: ModelPhotoData }) => (
    <TouchableOpacity 
      style={styles.card}
      onPress={() => navigation.navigate('Details', { photoId: item.id, status: item.status })}
    >
      {item.uri ? (
        <Image source={{ uri: item.uri }} style={styles.thumbnail} />
      ) : (
        <View style={styles.thumbnailPlaceholder} />
      )}
      
      <View style={styles.cardContent}>
        <Text style={styles.cardText}>Foto ID: {item.id}</Text>
        <Text style={styles.statusText}>✅ Revisado</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={reviewedPhotos}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  list: { padding: 16 },
  card: {
    backgroundColor: '#fff',
    padding: 20,
    marginBottom: 12,
    borderRadius: 8,
    elevation: 2, 
    shadowColor: '#000', 
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardText: { fontSize: 16, fontWeight: 'bold' },
  statusText: { color: '#27ae60', marginTop: 4 },
  thumbnail: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 16,
    backgroundColor: '#eee',
  },
  thumbnailPlaceholder: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 16,
    backgroundColor: '#ddd',
  },
  cardContent: {
    flex: 1,
  },
});
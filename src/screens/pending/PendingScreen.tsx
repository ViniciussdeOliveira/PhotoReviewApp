import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NavigationProps } from '../../types/navigation';
import { PhotoData as ModelPhotoData } from '../../types/models'; 
import { usePhotoStore } from '../../store/photoStore';

export const PendingScreen = () => {
  const navigation = useNavigation<NavigationProps>();

  const allPhotos = usePhotoStore((state) => state.photos);
  const pendingPhotos = allPhotos.filter(p => p.status === 'pending');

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
        <Text style={styles.statusText}>⏳ Aguardando Revisão</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={pendingPhotos}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
      />

      <TouchableOpacity 
        style={styles.fab}
        onPress={() => navigation.navigate('Camera')} 
      >
        <Text style={styles.fabIcon}>+</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  list: { padding: 16 },

  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 16,
    marginBottom: 12,
    borderRadius: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    alignItems: 'center',
  },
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
  cardText: { fontSize: 16, fontWeight: 'bold' },
  statusText: { color: '#e67e22', marginTop: 4 },
  
  fab: { position: 'absolute', width: 60, height: 60, alignItems: 'center', justifyContent: 'center', right: 20, bottom: 20, backgroundColor: '#3498db', borderRadius: 30, elevation: 5, shadowColor: '#000', shadowOpacity: 0.3, shadowRadius: 4, shadowOffset: { width: 0, height: 2 } },
  fabIcon: { fontSize: 30, color: 'white', marginTop: -2 }
});
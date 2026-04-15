import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, Image } from 'react-native';
import { useRoute, useNavigation, NavigationProp } from '@react-navigation/native';
import { DetailsRouteProp } from '../../types/navigation';
import { ReviewForm } from '../../components/reviewForm/ReviewForm';
import { usePhotoStore } from '../../store/photoStore';

export const DetailsScreen = () => {
  const route = useRoute<DetailsRouteProp>();
  const navigation = useNavigation<NavigationProp<any>>();
  const { photoId, status } = route.params;

  const isPending = status === 'pending';

  const photos = usePhotoStore((state) => state.photos);
  const updatePhoto = usePhotoStore((state) => state.updatePhoto);
  const deletePhoto = usePhotoStore((state) => state.deletePhoto);

  const currentPhoto = photos.find(p => p.id === photoId);

  const [objectName, setObjectName] = useState('');
  const [extractedText, setExtractedText] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (currentPhoto) {
      setObjectName(currentPhoto.objectName || '');
      setExtractedText(currentPhoto.extractedText || '');
      setNotes(currentPhoto.notes || '');
    }
  }, [currentPhoto]);

  if (!currentPhoto) return null;

  const handleDelete = () => {
    Alert.alert('Atenção', 'Deseja mesmo excluir esta foto?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Excluir', style: 'destructive', onPress: () => {
          deletePhoto(photoId);
          navigation.navigate('TabNavigator');
      }}
    ]);
  };

  const handleSave = () => {
    updatePhoto(photoId, { objectName, extractedText, notes });
    Alert.alert('Sucesso', 'Alterações salvas!');
    navigation.navigate('TabNavigator');
  };

  const handleReview = () => {
    updatePhoto(photoId, { objectName, extractedText, notes, status: 'reviewed' });
    Alert.alert('Revisado', 'Enviado para a aba de Revisados!');
    navigation.navigate('TabNavigator');
  };

  const handleSend = () => {
    Alert.alert('Enviar', 'Relatório enviado para a nuvem!');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      
      <View style={styles.imageContainer}>
        {currentPhoto.uri ? (
          <Image source={{ uri: currentPhoto.uri }} style={styles.image} />
        ) : (
          <View style={styles.imagePlaceholder}>
            <Text style={styles.imageText}>Sem Imagem</Text>
          </View>
        )}
      </View>

      <ReviewForm 
        isEditable={isPending} 
        objectName={objectName}
        setObjectName={setObjectName}
        extractedText={extractedText}
        setExtractedText={setExtractedText}
        notes={notes}
        setNotes={setNotes}
      />

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={[styles.button, styles.btnDelete]} onPress={handleDelete}>
          <Text style={styles.buttonText}>Excluir</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.button, styles.btnSave]} onPress={handleSave}>
          <Text style={styles.buttonText}>Salvar</Text>
        </TouchableOpacity>

        {isPending ? (
          <TouchableOpacity style={[styles.button, styles.btnReview]} onPress={handleReview}>
            <Text style={styles.buttonText}>Revisar</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={[styles.button, styles.btnSend]} onPress={handleSend}>
            <Text style={styles.buttonText}>Enviar</Text>
          </TouchableOpacity>
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  content: { padding: 16 },
  
  imageContainer: { width: '100%', height: 300, marginBottom: 16, borderRadius: 8, overflow: 'hidden', backgroundColor: '#ddd' },
  image: { width: '100%', height: '100%', resizeMode: 'cover' },
  
  imagePlaceholder: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  imageText: { fontSize: 18, color: '#666' },
  
  buttonContainer: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 20, marginBottom: 40 },
  button: { flex: 1, paddingVertical: 14, borderRadius: 8, marginHorizontal: 4, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 14 },
  btnDelete: { backgroundColor: '#e74c3c' },
  btnSave: { backgroundColor: '#95a5a6' },
  btnReview: { backgroundColor: '#3498db' },
  btnSend: { backgroundColor: '#27ae60' },
});
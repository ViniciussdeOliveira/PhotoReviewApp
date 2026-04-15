import React, { useRef, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, ActivityIndicator, Modal } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { useNavigation } from '@react-navigation/native';
import { NavigationProps } from '../../types/navigation';
import { usePhotoStore } from '../../store/photoStore';
import { PhotoData } from '../../types/models';
import { detectFacesInImage } from '../../services/mlkit/face';
import { censorFacesInImage } from '../../services/mlkit/imageEditor';
import { extractTextFromImage } from '../../services/mlkit/vision';

export const CameraScreen = () => {
  const navigation = useNavigation<NavigationProps>();
  const addPhoto = usePhotoStore((state) => state.addPhoto);
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<CameraView>(null);
  const [isLoading, setIsLoading] = useState(false);

  if (!permission) {
    return <View style={styles.container} />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text style={styles.text}>Precisamos de permissão para usar a câmera.</Text>
        <TouchableOpacity style={styles.permissionButton} onPress={requestPermission}>
          <Text style={styles.buttonText}>Conceder Permissão</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const takePicture = async () => {
    if (cameraRef.current && !isLoading) {
      try {
        const photo = await cameraRef.current.takePictureAsync({
          quality: 0.7,
        });

        if (photo) {
          setIsLoading(true);
          console.log("Iniciando processamento pesado...");

          setTimeout(async () => {
            try {
              const faces = await detectFacesInImage(photo.uri);
              console.log(`${faces.length} rostos detectados.`);

              const censoredPhotoUri = await censorFacesInImage(photo.uri, faces);
              console.log("Imagem censurada gerada.");

              const extractedText = await extractTextFromImage(photo.uri);
              console.log("Texto extraído.");

              const newPhoto: PhotoData = {
                id: Date.now().toString(),
                uri: censoredPhotoUri,
                status: 'pending',
                createdAt: new Date().toISOString(),
                extractedText: extractedText,
              };

              addPhoto(newPhoto);
              setIsLoading(false);
              
              navigation.navigate('Details', { 
                photoId: newPhoto.id, 
                status: newPhoto.status 
              });
            } catch (procError) {
              console.error("Erro no processamento:", procError);
              setIsLoading(false);
              Alert.alert('Erro', 'Falha ao processar a imagem.');
            }
          }, 100);
        }
      } catch (error) {
        setIsLoading(false);
        Alert.alert('Erro', 'Não foi possível capturar a imagem.');
      }
    }
  };

  return (
    <View style={styles.container}>
      <CameraView 
        style={styles.camera} 
        facing="back"
        ref={cameraRef}
      />
      
      <View style={styles.overlay}>
        <TouchableOpacity style={styles.captureButton} onPress={takePicture}>
          <View style={styles.captureInnerCircle} />
        </TouchableOpacity>
      </View>

      <Modal
        transparent={true}
        animationType="fade"
        visible={isLoading}
        onRequestClose={() => {}}
      >
        <View style={styles.loadingContainer}>
          <View style={styles.loadingBox}>
            <ActivityIndicator size="large" color="#3498db" />
            <Text style={styles.loadingText}>Processando Inteligência...</Text>
            <Text style={styles.loadingSubText}>Censurando rostos e lendo textos</Text>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  text: { fontSize: 16, textAlign: 'center', marginBottom: 20 },
  camera: { flex: 1 },
  overlay: {
    position: 'absolute',
    bottom: 40,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  captureButton: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  captureInnerCircle: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: 'white',
  },
  permissionButton: {
    backgroundColor: '#3498db',
    padding: 12,
    borderRadius: 8,
  },
  buttonText: { color: 'white', fontWeight: 'bold' },

  loadingContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingBox: {
    backgroundColor: 'white',
    padding: 30,
    borderRadius: 15,
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 10,
  },
  loadingText: {
    marginTop: 15,
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  loadingSubText: {
    marginTop: 5,
    fontSize: 12,
    color: '#666',
  }
});
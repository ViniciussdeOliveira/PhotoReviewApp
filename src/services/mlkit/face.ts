import FaceDetection, { Face } from '@react-native-ml-kit/face-detection';

export const detectFacesInImage = async (imageUri: string): Promise<Face[]> => {
  try {
    const faces = await FaceDetection.detect(imageUri, {
      performanceMode: 'accurate',
      contourMode: 'none',
      landmarkMode: 'none',
    });
    
    return faces;
  } catch (error) {
    console.error("Erro ao detectar rostos com ML Kit:", error);
    return [];
  }
};
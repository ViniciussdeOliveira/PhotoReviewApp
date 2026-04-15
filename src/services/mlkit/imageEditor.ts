import { Face } from '@react-native-ml-kit/face-detection';

export const censorFacesInImage = async (imageUri: string, faces: Face[]): Promise<string> => {
  if (faces.length === 0) {
    return imageUri;
  }

  return imageUri;
};
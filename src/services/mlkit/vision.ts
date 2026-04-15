import TextRecognition from '@react-native-ml-kit/text-recognition';

export const extractTextFromImage = async (imageUri: string): Promise<string> => {
  try {
    const result = await TextRecognition.recognize(imageUri);
    
    return result.text;
  } catch (error) {
    console.error("Erro ao extrair texto com ML Kit:", error);
    return "";
  }
};
import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';

interface ReviewFormProps {
  isEditable: boolean;
  objectName: string;
  setObjectName: (text: string) => void;
  extractedText: string;
  setExtractedText: (text: string) => void;
  notes: string;
  setNotes: (text: string) => void;
}

export const ReviewForm = ({ 
  isEditable, 
  objectName, setObjectName, 
  extractedText, setExtractedText, 
  notes, setNotes 
}: ReviewFormProps) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Objeto Identificado (ML Kit)</Text>
      <TextInput
        style={[styles.input, !isEditable && styles.inputDisabled]}
        editable={isEditable}
        placeholder="Ex: Placa de trânsito, Documento..."
        placeholderTextColor="#999"
        value={objectName}
        onChangeText={setObjectName}
      />

      <Text style={styles.label}>Texto Extraído (OCR)</Text>
      <TextInput
        style={[styles.input, styles.textArea, !isEditable && styles.inputDisabled]}
        editable={isEditable}
        multiline
        numberOfLines={4}
        placeholder="Texto detectado na imagem aparecerá aqui..."
        placeholderTextColor="#999"
        value={extractedText}
        onChangeText={setExtractedText}
      />

      <Text style={styles.label}>Observações Adicionais</Text>
      <TextInput
        style={[styles.input, styles.textArea, !isEditable && styles.inputDisabled]}
        editable={isEditable}
        multiline
        numberOfLines={3}
        placeholder="Adicione notas extras aqui..."
        placeholderTextColor="#999"
        value={notes}
        onChangeText={setNotes}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { width: '100%', marginVertical: 16 },
  label: { fontSize: 14, fontWeight: '600', color: '#333', marginBottom: 6 },
  input: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 12, marginBottom: 16, fontSize: 16, color: '#000' },
  inputDisabled: { backgroundColor: '#e9ecef', color: '#6c757d' },
  textArea: { textAlignVertical: 'top', minHeight: 100 },
});
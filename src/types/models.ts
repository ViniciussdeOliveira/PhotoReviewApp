export interface PhotoData {
  id: string;
  uri: string;
  status: 'pending' | 'reviewed';
  extractedText?: string;
  createdAt: string;
  objectName?: string;
  notes?: string;
}
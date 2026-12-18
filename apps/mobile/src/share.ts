import { Alert } from 'react-native';
import { captureRef } from 'react-native-view-shot';
import * as Sharing from 'expo-sharing';

export const download = false;
export function confirmDelete(remove: () => void) {
  Alert.alert('Delete all prints?', 'This removes your workout history from this device.', [
    { text: 'Cancel', style: 'cancel' },
    { text: 'Delete', style: 'destructive', onPress: remove },
  ]);
}

export async function sharePrint(canvas: Parameters<typeof captureRef>[0], name: string) {
  if (!await Sharing.isAvailableAsync()) throw new Error('Sharing unavailable');
  const uri = await captureRef(canvas, { format: 'png', result: 'tmpfile' });
  await Sharing.shareAsync(uri, { mimeType: 'image/png', UTI: 'public.png', dialogTitle: name });
}

import { Switch, Text, View } from 'react-native';
import { clay, s } from './ui';

export function DeviceSettings({ haptics, change }: { haptics: boolean; change: (enabled: boolean) => void }) {
  return <View style={[s.row, s.rule, { paddingVertical: 16 }]}>
    <Text style={s.name}>Haptic cues</Text>
    <Switch accessibilityLabel="Haptic cues" value={haptics} trackColor={{ true: clay }} onValueChange={change} />
  </View>;
}

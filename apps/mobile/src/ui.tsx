import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { ArrowLeft, type LucideIcon } from 'lucide-react-native';
import type { ReactNode } from 'react';

export const paper = '#fbf7ee', pine = '#243e34', clay = '#8c472e', line = '#d3c7b5';
export const wash = '#f0e3ce', apricot = '#efb58c', navy = '#242f3b';
export const serif = Platform.OS === 'ios' ? 'Georgia' : 'serif';
export const s = StyleSheet.create({
  page: { flex: 1, backgroundColor: paper },
  content: { width: '100%', maxWidth: 560, alignSelf: 'center', paddingHorizontal: 20, paddingBottom: 16, flexGrow: 1 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  rule: { borderBottomWidth: StyleSheet.hairlineWidth, borderColor: line },
  title: { fontFamily: serif, fontSize: 34, color: pine, letterSpacing: -1 },
  name: { fontFamily: serif, fontSize: 22, color: pine, letterSpacing: -.5 },
  note: { fontSize: 15, lineHeight: 21, color: '#65594b' },
  center: { textAlign: 'center' },
  icon: { minWidth: 46, minHeight: 46, alignItems: 'center', justifyContent: 'center' },
  button: { paddingHorizontal: 15, paddingVertical: 15, minHeight: 54, borderRadius: 16,
    alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 10 },
  link: { color: clay, fontSize: 16, fontWeight: '600' },
});
export const feedback = ({ pressed }: { pressed: boolean }) => ({ opacity: pressed ? .62 : 1 });

export function IconButton({ icon: Icon, label, onPress, color = pine, disabled }: {
  icon: LucideIcon; label: string; onPress: () => void; color?: string; disabled?: boolean;
}) {
  return <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress}
    disabled={disabled} style={state => [s.icon, feedback(state), disabled && { opacity: .35 }]}>
    <Icon color={color} size={23} strokeWidth={1.8} />
  </Pressable>;
}

export function Button({ label, onPress, icon: Icon, dark }: {
  label: string; onPress: () => void; icon?: LucideIcon; dark?: boolean;
}) {
  const color = dark ? pine : paper;
  return <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress}
    style={state => [s.button, { backgroundColor: dark ? paper : pine }, feedback(state)]}>
    {Icon && <Icon color={color} size={20} />}
    <Text style={{ color, fontSize: 18, fontWeight: '600' }}>{label}</Text>
  </Pressable>;
}

export function Wordmark({ accent = clay, tagline = false }: { accent?: string; tagline?: boolean }) {
  return <Text style={{ fontFamily: serif }}>
    Layover<Text style={{ color: accent }}>.</Text>
    {tagline && <Text style={{ fontSize: 15, fontStyle: 'italic', color: clay, letterSpacing: 0 }}>{'\u2002'}Workouts on the go</Text>}
  </Text>;
}

export function Header({ title, back, children }: { title: ReactNode; back?: () => void; children?: ReactNode }) {
  return <View style={[s.row, { minHeight: 62 }]}>
    {back && <View style={{ marginLeft: -12 }}><IconButton label="Back" onPress={back} icon={ArrowLeft} /></View>}
    <Text accessibilityRole="header" style={[s.title, { flex: 1, fontSize: 29 }]}>{title}</Text>
    {children}
  </View>;
}

import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';

export default function Layout() {
  const [loaded, error] = useFonts({ Countdown: require('../../../../packages/content/fonts/countdown.ttf') });
  if (!loaded && !error) return null;
  return <>
    <StatusBar style="dark" />
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: '#fbf7ee' } }} />
  </>;
}

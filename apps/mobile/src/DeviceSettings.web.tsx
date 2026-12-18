import { useEffect, useState } from 'react';
import { Switch, Text, View } from 'react-native';
import { clay, s } from './ui';

const key = 'layover:touchZoom';
function allowZoom() {
  try { return localStorage.getItem(key) === 'on'; } catch { return false; }
}
function applyZoom(enabled: boolean) {
  const viewport = document.querySelector<HTMLMetaElement>('meta[name="viewport"]');
  if (viewport) viewport.content = 'width=device-width,initial-scale=1,viewport-fit=cover' +
    (enabled ? '' : ',maximum-scale=1,user-scalable=no');
  document.body.style.touchAction = enabled ? 'auto' : 'pan-x pan-y';
}
if (typeof document !== 'undefined') applyZoom(allowZoom());

export function DeviceSettings() {
  const [zoom, setZoom] = useState(allowZoom);
  const [ready, setReady] = useState(Boolean(navigator.serviceWorker?.controller));
  useEffect(() => {
    const workers = navigator.serviceWorker;
    const changed = () => setReady(Boolean(workers.controller));
    workers?.addEventListener('controllerchange', changed);
    if (workers) changed();
    return () => workers?.removeEventListener('controllerchange', changed);
  }, []);
  return <>
    <View style={[s.row, s.rule, { paddingVertical: 16 }]}>
      <Text style={s.name}>Allow touch zoom</Text>
      <Switch accessibilityLabel="Allow touch zoom" trackColor={{ true: clay }} value={zoom}
        onValueChange={enabled => {
          applyZoom(enabled);
          setZoom(enabled);
          try { localStorage.setItem(key, enabled ? 'on' : 'off'); } catch { /* Session only. */ }
        }} />
    </View>
    <Text style={[s.note, { marginTop: 16 }]} accessibilityLiveRegion="polite">
      {ready ? 'Ready for offline workouts.' : 'Offline workouts are not ready yet.'}
    </Text>
    <Text style={s.note}>Use Install or Add to Home Screen in your browser to open Layover as an app.</Text>
  </>;
}

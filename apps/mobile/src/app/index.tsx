import { useCallback, useEffect, useState } from 'react';
import { BackHandler, Platform, ScrollView, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { DeviceSettings } from '../DeviceSettings';
import { launchSelection, clearLaunch } from '../launch';
import { Guide } from '../Guide';
import { unlockAudio } from '../useCues';
import { begin, printEntries, type Selection, type Session } from '../engine';
import { checkpoint, collection, finish, preferences, restore, save, selection, type Preferences, type Print } from '../library';
import { Home, Preview } from '../Planner';
import { Collection, Poster } from '../Prints';
import { Workout } from '../Workout';
import { Header, clay, s } from '../ui';

type Screen = { name: 'home' | 'preview' | 'collection' | 'settings' } |
  { name: 'run'; session: Session; restored: boolean } | { name: 'print'; print: Print; fresh: boolean };

function initial(): Screen {
  const session = restore();
  return session ? { name: 'run', session, restored: true } : { name: 'home' };
}

export default function App() {
  const [screen, navigate] = useState<Screen>(initial);
  const [prefs, setPrefs] = useState(preferences);
  const [draft, setDraft] = useState(() => selection(prefs));
  useEffect(() => {
    const launch = launchSelection(draft);
    if (!launch) return;
    clearLaunch();
    if (screen.name === 'run') return;
    const { routine, duration, view, choices } = launch;
    const next = update({ routine, duration });
    const input = { ...selection(next), choices, floor: launch.floor ?? next.floor[routine] };
    setDraft(input);
    if (view === 'preview') navigate({ name: 'preview' });
    if (view === 'guide') navigate({ name: 'settings' });
    if (view === 'start') start(input);
  }, []);
  function update(patch: Partial<Preferences>) {
    const next = { ...prefs, ...patch };
    setPrefs(next);
    save('settings.v1', next);
    return next;
  }
  function home() {
    setDraft(selection(prefs));
    navigate({ name: 'home' });
  }
  function back() {
    if (screen.name === 'print' && !screen.fresh) navigate({ name: 'collection' });
    else if (screen.name === 'preview') navigate({ name: 'home' });
    else home();
  }
  useEffect(() => {
    if (Platform.OS !== 'android' || screen.name === 'home' || screen.name === 'run') return;
    const event = BackHandler.addEventListener('hardwareBackPress', () => { back(); return true; });
    return () => event.remove();
  });
  function start(input: Selection) {
    if (prefs.sound) unlockAudio();
    const session = begin(input);
    const floor = prefs.floor.slice();
    floor[input.routine] = !input.floor;
    checkpoint(session);
    update({ floor, routine: input.routine, duration: input.duration });
    navigate({ name: 'run', session, restored: false });
  }
  const complete = useCallback((session: Session) => {
    if (!printEntries(session).length) {
      checkpoint(null);
      navigate({ name: 'home' });
      return;
    }
    navigate({ name: 'print', print: finish(session), fresh: true });
  }, []);
  function renderScreen() {
    switch (screen.name) {
      case 'run': return <Workout initial={screen.session} restored={screen.restored} prefs={prefs}
        setPrefs={update} complete={complete} exit={() => { checkpoint(null); home(); }} />;
      case 'print': return <Poster print={screen.print} fresh={screen.fresh} back={back}
        repeat={() => start(screen.print.selection)} />;
      case 'collection': return <Collection back={back} open={print => navigate({ name: 'print', print, fresh: false })} />;
      case 'settings': return <ScrollView contentContainerStyle={s.content}>
        <Header title="Settings" back={back} />
        {(['sound', 'text'] as const).map(key => {
          const label = { sound: 'Singing bowls', text: 'Show instructions first' }[key];
          return <View key={key} style={[s.row, s.rule, { paddingVertical: 16 }]}>
            <Text style={[s.name, { flex: 1 }]}>{label}</Text>
            <Switch accessibilityLabel={label} value={prefs[key]} trackColor={{ true: clay }}
              onValueChange={value => { update({ [key]: value }); }} />
          </View>;
        })}
        <DeviceSettings haptics={prefs.haptics} change={haptics => { update({ haptics }); }} />
        <Text style={[s.note, { marginTop: 24 }]}>Your workout pauses when you leave Layover. Your history and settings stay on this device.</Text>
        <Guide />
      </ScrollView>;
      case 'preview': return <Preview selection={draft} back={back} start={() => start(draft)}
        change={(key, index) => {
          setDraft({ ...draft, choices: { ...draft.choices, [key]: index } });
          if (key === 'push' && draft.routine === 0) update({ press: index });
        }} />;
      case 'home': {
        const latest = collection()[0];
        return <Home selection={draft} choose={(routine, duration) => {
          const next = update({ routine, duration });
          setDraft(routine === draft.routine ? { ...draft, duration } : selection(next));
        }} start={() => start(draft)} preview={() => navigate({ name: 'preview' })}
          settings={() => navigate({ name: 'settings' })} history={() => navigate({ name: 'collection' })}
          repeat={latest && (() => start(latest.selection))} />;
      }
    }
  }
  if (screen.name === 'run') return renderScreen();
  return <SafeAreaView style={s.page}>{renderScreen()}</SafeAreaView>;
}

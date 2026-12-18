import { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Animated, BackHandler, Platform, ScrollView, Text, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useKeepAwake } from 'expo-keep-awake';
import { StatusBar } from 'expo-status-bar';
import { ArrowLeft, ArrowRight, Image as Picture, Info, Pause, Play, SkipForward, TimerReset, SlidersHorizontal, Volume2, VolumeX, X } from 'lucide-react-native';
import { actionLabel, fmt, sideAt, type Session } from './engine';
import type { Preferences } from './library';
import { unlockAudio } from './useCues';
import { useWorkout } from './useWorkout';
import { Sketch } from './Sketch';
import { Variations } from './Planner';
import { Button, IconButton, apricot, clay, paper, pine, s, serif, wash } from './ui';

function Awake() {
  useKeepAwake(undefined, { suppressDeactivateWarnings: true });
  return null;
}

export function Workout({ initial, restored, prefs, setPrefs, complete, exit }: {
  initial: Session; restored: boolean; prefs: Preferences; setPrefs: (patch: Partial<Preferences>) => void;
  complete: (session: Session) => void; exit: () => void;
}) {
  const { session, paused, pause, resume, choose, setup, skip } = useWorkout(initial, restored, prefs, complete);
  const [editing, setEditing] = useState('');
  const [ending, setEnding] = useState(false);
  const [failed, setFailed] = useState('');
  const { width, height } = useWindowDimensions();
  const step = session.steps[session.index];
  const next = session.steps[session.index + 1];
  const rest = !step.id;
  const move = rest ? next : step;
  const phase = step.phase.replace('Stretch pass', 'Pass');
  const upcoming = next?.namedSide && step.key === next.key
    ? actionLabel(next, next.namedSide) : next?.title;
  const bg = rest ? pine : paper;
  const ink = rest ? paper : pine;
  const accent = rest ? apricot : clay;
  const seconds = Math.ceil(session.left / 1000);
  const side = sideAt(step, seconds);
  const remaining = seconds + session.steps.slice(session.index + 1).reduce((sum, part) => sum + part.sec, 0);
  const wide = width >= 760 && width > height;
  const size = wide ? Math.min(width * .48 - 40, 450) : Math.min(width - 44, 470);
  const artHeight = Math.max(96, Math.min(height * (height < 650 ? .22 : .27), size * .7));
  const showText = prefs.text || failed === move.id;
  const shift = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    let active = true;
    const animation = Animated.timing(shift, { toValue: 0, duration: 280, useNativeDriver: Platform.OS !== 'web' });
    AccessibilityInfo.isReduceMotionEnabled().then(reduced => {
      if (!active || reduced) return;
      shift.setValue(14);
      animation.start();
    });
    return () => { active = false; animation.stop(); shift.setValue(0); };
  }, [session.index, shift]);
  useEffect(() => {
    if (Platform.OS !== 'android') return;
    const listener = BackHandler.addEventListener('hardwareBackPress', () => {
      pause();
      setEnding(value => !value);
      return true;
    });
    return () => listener.remove();
  }, [pause]);
  const target = step.target?.replace(/^(\d+[–-]\d+)$/, '$1 reps');
  return <SafeAreaView style={{ flex: 1, backgroundColor: bg }}>
    {!paused && <Awake />}
    <StatusBar style={rest ? 'light' : 'dark'} />
    <ScrollView contentContainerStyle={[s.content, { alignItems: 'center', justifyContent: 'space-between', gap: 6, paddingBottom: 4 },
      wide && { maxWidth: 1060 }]}>
      <View style={{ width: '100%' }}>
        <View style={s.row}>
          <IconButton icon={X} label="End workout" color={ink} onPress={() => { pause(); setEnding(true); }} />
          <Text style={[s.center, { flex: 1, color: ink, fontSize: width < 360 ? 14 : 16 }]}>
            {paused ? 'Paused' : phase} · {fmt(remaining)} left
          </Text>
          <IconButton icon={prefs.sound ? Volume2 : VolumeX} label={prefs.sound ? 'Mute sound' : 'Enable sound'}
            color={ink} onPress={() => {
              if (!prefs.sound) unlockAudio();
              setPrefs({ sound: !prefs.sound });
            }} />
        </View>
        <View style={{ height: 3, backgroundColor: rest ? '#476354' : wash }}>
          <View style={{ height: 3, backgroundColor: accent, width: (100 * session.elapsed / (session.elapsed + remaining * 1000)) + '%' }} />
        </View>
      </View>
      <View style={{ flexGrow: 1, width: '100%', alignItems: 'center', justifyContent: 'space-evenly',
        flexDirection: wide ? 'row' : 'column' }}>
        <Text style={{ color: ink, fontFamily: 'Countdown', fontSize: wide ? Math.min(size * .42, height * .25) : Math.min(size * .34, height * .14), letterSpacing: -3 }}
          maxFontSizeMultiplier={1.15}>{fmt(seconds)}</Text>
        <Animated.View style={{ alignItems: 'center', transform: [{ translateY: shift }], gap: 6, width: wide ? '54%' : '100%' }}>
          {rest && <Text style={{ color: accent, fontWeight: '600', fontSize: 19 }}>{step.title} · Up next</Text>}
          <Text accessibilityRole="header" accessibilityLiveRegion="polite"
            style={[s.center, { color: ink, fontFamily: serif, fontSize: Math.min(40, size * .108), letterSpacing: -1 }]}>{move.title}</Text>
          {side && <View style={[s.row, { gap: 8 }]}>
            {side.startsWith('Left') && <ArrowLeft color={accent} size={29} />}
            <Text accessibilityLiveRegion="polite" style={{ fontSize: 25, fontWeight: '600', color: accent }}>{actionLabel(step, side)}</Text>
            {side.startsWith('Right') && <ArrowRight color={accent} size={29} />}
          </View>}
          {!rest && (!side || step.splitSide) && <Text style={[s.center, { color: accent, fontWeight: '600', fontSize: 23 }]}>{target}</Text>}
          {showText ? <View style={{ minHeight: artHeight, justifyContent: 'center' }}>
            <Text style={[s.center, { color: ink, fontSize: 19, lineHeight: 27 }]}>{move.cue}</Text>
          </View> : <View accessible accessibilityLabel={move.cue}>
            <Sketch key={move.id} id={move.id!} width={size} height={artHeight} onError={() => setFailed(move.id!)} />
          </View>}
          <View style={[s.row, { gap: 16 }]}>
            <IconButton label={prefs.text ? 'Show sketch' : 'Show instructions'} icon={prefs.text ? Picture : Info}
              color={ink} onPress={() => setPrefs({ text: !prefs.text })} />
            {session.selection.routine === 3 && !paused &&
              <IconButton label="Set up for the full stretch" icon={TimerReset} color={ink} onPress={setup} />}
            <IconButton label="Modify exercise" icon={SlidersHorizontal} color={ink}
              onPress={() => { pause(); setEditing(move.key!); }} />
          </View>
        </Animated.View>
      </View>
    </ScrollView>
    <View style={[s.content, { flexGrow: 0, gap: 10, paddingTop: 4 }]}>
      {ending ? <>
        <Text style={[s.name, s.center, { color: ink }]}>End this workout?</Text>
        <Button label="Cancel" dark={rest} onPress={() => setEnding(false)} />
        <Button label="Discard workout" dark={rest} onPress={exit} />
      </> : <>
        <Text style={[s.center, { color: ink, fontSize: 16 }]}>{rest ? step.cue : next ? 'Next · ' + upcoming : 'Last move'}</Text>
        <View style={[s.row, { gap: 12 }]}>
          <View style={{ flex: 1 }}><Button dark={rest} label={paused ? 'Resume' : 'Pause'}
            icon={paused ? Play : Pause} onPress={paused ? resume : pause} /></View>
          <IconButton icon={SkipForward} label={next ? 'Next interval' : 'Finish'} color={ink} onPress={skip} />
        </View>
      </>}
    </View>
    {!!editing && <Variations selection={session.selection} move={editing} close={() => setEditing('')}
      onChoose={index => {
        choose(editing, index);
        if (editing === 'push' && session.selection.routine === 0) setPrefs({ press: index });
        setEditing('');
      }} />}
  </SafeAreaView>;
}

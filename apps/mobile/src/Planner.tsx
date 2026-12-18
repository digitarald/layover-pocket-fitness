import { useState } from 'react';
import { Modal, Pressable, ScrollView, Text, View, useWindowDimensions } from 'react-native';
import { Image } from 'expo-image';
import { BookOpen, Check, ChevronRight, Play, Settings, SlidersHorizontal, X } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { durations, fmt, options, plan, variations, type Selection } from './engine';
import { covers, Sketch } from './Sketch';
import { Button, Header, IconButton, Wordmark, clay, feedback, paper, pine, s, wash } from './ui';
import exercises from '../../../packages/content/exercises.js';

export function Home({ selection, choose, start, preview, history, settings, repeat }: {
  selection: Selection; choose: (routine: number, duration: number) => void;
  start: () => void; preview: () => void; history: () => void; settings: () => void; repeat?: () => void;
}) {
  const { routine, duration } = selection;
  const { width, height, fontScale } = useWindowDimensions();
  const wide = width >= 850;
  const compact = !wide && height < 660;
  const art = wide ? 108 : Math.min(104, width * .235, height * .115);
  return <ScrollView contentContainerStyle={[s.content, compact && { paddingBottom: 10 },
    wide && { maxWidth: 1060, justifyContent: 'center', gap: 16 }]}>
    <Header title={<Wordmark tagline={width / fontScale >= 375} />}>
      <IconButton label="Workout history" icon={BookOpen} onPress={history} />
      <IconButton label="Settings" icon={Settings} onPress={settings} />
    </Header>
    <View style={wide ? { flexDirection: 'row', gap: 36 } : { flexGrow: 1 }}>
      <View style={[{ backgroundColor: wash, paddingHorizontal: 16, paddingVertical: compact ? 10 : 16, borderRadius: 16 },
        wide && { width: '45%', justifyContent: 'space-between', padding: 28 }]}>
        <Text style={wide ? s.title : s.name}>How many minutes?</Text>
        {wide && <Image source={covers[options[routine].art]} contentFit="contain"
          style={{ width: '100%', height: 220 }} />}
        <View style={[s.row, { marginTop: compact ? 6 : 12 }]}>
          {durations.map((value, i) => <Pressable key={value} accessibilityRole="button"
            accessibilityLabel={value + ' minutes'} accessibilityState={{ selected: duration === i }}
            onPress={() => choose(routine, i)}
            style={state => [s.icon, { width: '24%', borderRadius: 12, backgroundColor: duration === i ? pine : wash }, feedback(state)]}>
            <Text style={{ fontFamily: 'Countdown', fontSize: 32, color: duration === i ? paper : pine }}>{value}</Text>
          </Pressable>)}
        </View>
      </View>
      <View style={wide ? { flex: 1 } : { flexGrow: 1, paddingVertical: compact ? 3 : 8 }}>
        {options.map((item, i) => <Pressable key={item.art} accessibilityRole="button"
          accessibilityState={{ selected: routine === i }} onPress={() => choose(i, duration)}
          style={state => [s.row, s.rule, { flexGrow: 1, paddingVertical: compact ? 5 : 10, gap: 10 }, feedback(state)]}>
          <Image source={covers[item.art]} contentFit="contain" style={{ width: art, height: art * .74 }} />
          <View style={{ flex: 1 }}>
            <Text style={[s.name, { marginBottom: 1 }, !compact && { fontSize: 24, marginBottom: 3 },
              routine === i && { color: clay }]}>{item.name}</Text>
            <Text style={[s.note, { fontSize: 14, lineHeight: 19 }]}>{item.desc}</Text>
          </View>
          <View style={{ width: 23, height: 23, borderRadius: 12, borderWidth: 1, borderColor: routine === i ? clay : '#ae9e89',
            backgroundColor: routine === i ? clay : paper, alignItems: 'center', justifyContent: 'center' }}>
            {routine === i && <Check size={16} color={paper} />}
          </View>
        </Pressable>)}
      </View>
    </View>
    <View style={wide && [s.row, { gap: 36 }]}>
      <View style={[s.row, wide && { flex: 1 }, !repeat && { justifyContent: 'center' }]}>
        <Pressable accessibilityRole="button" style={s.icon} onPress={preview}><Text style={s.link}>View routine</Text></Pressable>
        {repeat && <Pressable accessibilityRole="button" style={s.icon} onPress={repeat}><Text style={s.link}>Repeat last</Text></Pressable>}
      </View>
      <View style={wide && { width: '45%' }}>
        <Button label={'Start ' + durations[duration] + ' min'} icon={Play} onPress={start} />
      </View>
    </View>
  </ScrollView>;
}

export function Variations({ selection, move, onChoose, close }: {
  selection: Selection; move: string; onChoose: (index: number) => void; close: () => void;
}) {
  const active = plan(selection).find(step => step.key === move)?.id;
  const catalog: Record<string, {title: string; cue: string}> = exercises;
  return <Modal onRequestClose={close} animationType="slide" presentationStyle="pageSheet">
    <SafeAreaView style={s.page}>
      <ScrollView contentContainerStyle={s.content}>
        <Header title="Choose a variation"><IconButton icon={X} label="Close" onPress={close} /></Header>
        {variations(move, options[selection.routine]).map((id, i) =>
          <Pressable accessibilityRole="button" accessibilityState={{ selected: active === id }} key={id}
            style={state => [s.rule, { paddingVertical: 16, gap: 6 }, feedback(state)]} onPress={() => onChoose(i)}>
            <Sketch id={id} width={180} height={96} />
            <View style={s.row}>
              <Text style={[s.name, { flex: 1 }]}>{catalog[id].title}</Text>
              {active === id && <Check color={clay} />}
            </View>
            <Text style={s.note}>{catalog[id].cue}</Text>
          </Pressable>)}
      </ScrollView>
    </SafeAreaView>
  </Modal>;
}

export function Preview({ selection, change, back, start }: {
  selection: Selection; change: (key: string, index: number) => void; back: () => void; start: () => void;
}) {
  const [move, setMove] = useState('');
  const steps = plan(selection);
  const groups = selection.routine === 3 ? ['Stretch pass 1 of 2'] : ['Dynamic warm-up', 'Round 1 of 2', 'Cooldown'];
  return <ScrollView contentContainerStyle={s.content}>
    <Header title={options[selection.routine].name} back={back} />
    <Text style={s.note}>{selection.routine === 3 ? 'Two rounds of standing stretches, then two on the floor.' :
      'Two rounds. Take 10 seconds to switch moves and 30 seconds to rest between pairs.'}</Text>
    {groups.map(group => <View key={group} style={{ marginVertical: 12 }}>
      <Text style={s.name}>{group}</Text>
      {steps.map((step, i) => {
        if (step.phase !== group || !step.key || !step.id || step.namedSide?.startsWith('Right')) return null;
        return <Pressable key={i} accessibilityRole="button" onPress={() => setMove(step.key!)}
          style={state => [s.row, s.rule, { gap: 10, paddingVertical: 10 }, feedback(state)]}>
          <Sketch id={step.id} width={70} height={54} />
          <View style={{ flex: 1 }}>
            <Text style={{ color: pine, fontSize: 17 }}>{step.title}</Text>
            <Text style={s.note}>{fmt(step.sec)}{step.namedSide ? ' each side' : ' · ' + step.target}</Text>
          </View>
          <SlidersHorizontal size={19} color={clay} />
        </Pressable>;
      })}
    </View>)}
    <Button label={'Start ' + durations[selection.duration] + ' min'} icon={ChevronRight} onPress={start} />
    {!!move && <Variations selection={selection} move={move} close={() => setMove('')}
      onChoose={index => { change(move, index); setMove(''); }} />}
  </ScrollView>;
}

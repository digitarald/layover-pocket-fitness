import { useRef, useState, type ComponentRef } from 'react';
import { FlatList, Pressable, ScrollView, Text, View, useWindowDimensions } from 'react-native';
import { Check, Download, ChevronRight, RotateCcw, Share, Trash2 } from 'lucide-react-native';
import { confirmDelete, download, sharePrint } from './share';
import { fmt, options } from './engine';
import { collection, save, type Print } from './library';
import { Sketch } from './Sketch';
import { Button, Header, IconButton, Wordmark, apricot, clay, feedback, navy, paper, pine, s, serif } from './ui';

const time = (ms: number) => fmt(Math.floor(ms / 1000));

export function Collection({ back, open }: { back: () => void; open: (print: Print) => void }) {
  const [prints, setPrints] = useState(collection);
  function clear() {
    confirmDelete(() => { if (save('prints.v1', [])) setPrints([]); });
  }
  return <FlatList contentContainerStyle={s.content} data={prints} keyExtractor={item => String(item.started)}
    ListHeaderComponent={<Header title="Workout history" back={back}>
      {prints.length > 0 && <IconButton label="Delete all prints" icon={Trash2} onPress={clear} />}
    </Header>}
    ListEmptyComponent={<View style={{ alignItems: 'center', paddingTop: 60 }}>
      <Sketch id="hinge" width={220} height={150} />
      <Text style={[s.name, s.center]}>Finish a workout to see your first print.</Text>
    </View>}
    renderItem={({ item }) => <Pressable accessibilityRole="button" onPress={() => open(item)}
      style={state => [s.row, s.rule, { gap: 14, paddingVertical: 14 }, feedback(state)]}>
      <View style={{ backgroundColor: item.selection.routine === 3 ? navy : pine, padding: 8, alignItems: 'center' }}>
        <Sketch id={item.entries[0].id} width={74} height={56} />
        <Text style={{ color: apricot, fontSize: 22, fontFamily: serif, fontStyle: 'italic' }}>{time(item.elapsed)}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text style={s.name}>{options[item.selection.routine].name}</Text>
        <Text style={s.note}>{new Date(item.started).toLocaleDateString()}</Text>
      </View>
      <ChevronRight color={clay} />
    </Pressable>} />;
}

export function Poster({ print, back, repeat, fresh }: {
  print: Print; back: () => void; repeat: () => void; fresh: boolean;
}) {
  const [ink, setInk] = useState(print.selection.routine === 3 ? navy : pine);
  const [loaded, setLoaded] = useState(new Set<string>());
  const [shareError, setShareError] = useState(false);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const canvas = useRef<ComponentRef<typeof View>>(null);
  const width = Math.min(520, useWindowDimensions().width - 40);
  const tile = (width - 32) / 2;
  const accent = ink === pine ? apricot : '#e2c19f';
  async function share() {
    if (busy) return;
    setBusy(true);
    setShareError(false);
    try {
      await sharePrint(canvas, options[print.selection.routine].name);
    } catch {
      setShareError(true);
    } finally {
      setBusy(false);
    }
  }
  return <ScrollView contentContainerStyle={s.content}>
    <Header title={fresh ? 'Nicely done.' : 'Workout print'} back={back} />
    <View ref={canvas} collapsable={false} style={{ backgroundColor: ink, padding: 16 }}>
      <View style={s.row}>
        <Text style={{ color: paper, fontSize: 20, letterSpacing: -.5 }}><Wordmark accent={accent} /></Text>
        <Text style={{ color: paper, fontSize: 13 }}>{new Date(print.started).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</Text>
      </View>
      <Text style={[s.center, { fontFamily: serif, color: accent, fontStyle: 'italic', fontSize: width * .18 }]}>{time(print.elapsed)}</Text>
      <Text style={[s.name, s.center, { color: paper, fontSize: width * .065, paddingBottom: 14 }]}>{options[print.selection.routine].name}</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', borderTopWidth: 1, borderColor: accent }}>
        {print.entries.map(entry => <View key={entry.id} style={{ width: tile, alignItems: 'center', marginTop: 15 }}>
          <Sketch id={entry.id} width={tile * .88} height={tile * .5}
            onLoad={() => setLoaded(ids => new Set(ids).add(entry.id))} onError={() => setFailed(true)} />
          <Text style={{ fontFamily: serif, fontStyle: 'italic', color: accent, fontSize: 22 }}>{time(entry.ms)}</Text>
          <Text style={[s.center, { color: paper, fontSize: 14, fontFamily: serif }]}>{entry.title}</Text>
        </View>)}
      </View>
    </View>
    <View style={{ backgroundColor: ink, paddingHorizontal: 16, paddingBottom: 4 }}>
      <View style={[s.row, { borderTopColor: accent, borderTopWidth: 1 }]}>
        <View style={s.row}>{[pine, navy].map(color => <Pressable key={color}
          accessibilityLabel={color === pine ? 'Pine ink' : 'Midnight ink'} accessibilityRole="button"
          accessibilityState={{ selected: ink === color }} onPress={() => setInk(color)} style={s.icon}>
          <View style={{ backgroundColor: color, borderColor: paper, borderRadius: 12, borderWidth: 1,
            width: 24, height: 24, alignItems: 'center', justifyContent: 'center' }}>
            {color === ink && <Check size={16} color={paper} />}
          </View>
        </Pressable>)}</View>
        <IconButton color={paper} icon={download ? Download : Share} label={download ? 'Save PNG' : 'Share workout print'} onPress={share}
          disabled={busy || loaded.size !== print.entries.length} />
      </View>
    </View>
    {shareError && <Text accessibilityRole="alert" style={s.note}>Couldn’t export the print. Try again.</Text>}
    {failed && <Text style={s.note}>Reopen this print to retry loading the illustrations.</Text>}
    <View style={{ marginTop: 18 }}>
      <Button label={fresh ? 'Back to workouts' : 'Repeat workout'} icon={fresh ? undefined : RotateCcw}
        onPress={fresh ? back : repeat} />
    </View>
  </ScrollView>;
}

import { Linking, Pressable, Text, View } from 'react-native';
import { options } from './engine';
import { s } from './ui';

const references = [
  ['Paired sets', 'https://pubmed.ncbi.nlm.nih.gov/39903375/'],
  ['Rest between sets', 'https://pubmed.ncbi.nlm.nih.gov/39205815/'],
  ['ACSM resistance training guidelines', 'https://doi.org/10.1249/MSS.0000000000003897'],
];

export function Guide() {
  return <View style={{ gap: 10, marginTop: 24 }}>
    <Text accessibilityRole="header" style={s.name}>Choose a workout</Text>
    <Text style={s.note}>{options[0].name} combines leg, push and pull exercises. On consecutive days, alternate {options[1].name} and {options[2].name}. Use {options[3].name} to cool down or unwind before bed.</Text>
    <Text accessibilityRole="header" style={s.name}>Warm up and adjust</Text>
    <Text style={s.note}>Strength workouts alternate standing and floor warm-ups. Check View routine to see today’s sequence. Start gently and increase your range as you warm up.</Text>
    <Text style={s.note}>Reps are targets. Aim to finish with two good reps left. Use the sliders to change a move. During stretches, the reset button pauses the timer so you can get into position and resume with the full interval.</Text>
    <Text accessibilityRole="header" style={s.name}>Recovery and sound</Text>
    <Text style={s.note}>Use the short break to set up and the longer break to catch your breath. Pause for extra rest if the next move uses the same muscles or your form starts to slip.</Text>
    <Text style={s.note}>Five soft taps count down to a change. Two notes signal a side switch. One lower note marks a new interval.</Text>
    <Text accessibilityRole="header" style={s.name}>Further reading</Text>
    {references.map(([title, url]) => <Pressable key={url} accessibilityRole="link"
      style={{ minHeight: 44, justifyContent: 'center' }} onPress={() => Linking.openURL(url)}>
      <Text style={s.link}>{title}</Text>
    </Pressable>)}
  </View>;
}

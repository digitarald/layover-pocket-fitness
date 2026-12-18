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
    <Text accessibilityRole="header" style={s.name}>Which workout fits today?</Text>
    <Text style={s.note}>{options[0].name} works your legs, upper body and core in one circuit. Training two days in a row? Alternate {options[1].name} and {options[2].name}. Try {options[3].name} after a workout or before bed.</Text>
    <Text accessibilityRole="header" style={s.name}>Warm-up and variations</Text>
    <Text style={s.note}>Tap “View routine” to see today’s moves. Strength workouts include a warm-up and cooldown. Some warm-ups stay standing. Others include floor moves.</Text>
    <Text style={s.note}>Start gently and increase your range as you warm up. Tap the sliders to choose a variation. Use the rep count as a guide and aim to finish with two good reps left.</Text>
    <Text accessibilityRole="header" style={s.name}>Rest and timing</Text>
    <Text style={s.note}>Use short breaks to get into position and longer ones to catch your breath. Pause for extra rest if the next move uses the same muscles or your form starts to slip.</Text>
    <Text style={s.note}>Need time to settle into a stretch? Tap the timer reset to pause, then resume for the full stretch.</Text>
    <Text style={s.note}>Soft taps count down the last five seconds. Two notes mean switch sides. One low note starts the next interval.</Text>
    <Text accessibilityRole="header" style={s.name}>Further reading</Text>
    {references.map(([title, url]) => <Pressable key={url} accessibilityRole="link"
      style={{ minHeight: 44, justifyContent: 'center' }} onPress={() => Linking.openURL(url)}>
      <Text style={s.link}>{title}</Text>
    </Pressable>)}
  </View>;
}

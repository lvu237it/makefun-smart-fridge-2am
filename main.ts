import fs from 'node:fs';

const text = `2:00 AM Smart Fridge Judgment Log:
- "You again? The water filter is RIGHT THERE."
- "That's not a snack, that's a cheese slice folded into existential dread."
- "I counted 14 door opens. This is a relationship, not a pantry."
- "The milk you fear is innocent. The leftovers from Tuesday are the real villain."
- "You came for grapes and left with cake. I saw the whole crime."
- "My light is not your life coach. Go to sleep."
Verdict: 3/10. Hydrate, close the door, and touch grass tomorrow.`;

fs.mkdirSync('/output', { recursive: true });
fs.writeFileSync('/output/entry.txt', text, 'utf8');

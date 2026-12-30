// A small hand-drawn face showing how a seated passenger feels.
const MOUTHS = {
  happy: 'M7 14 Q12 20 17 14',
  sad: 'M7 17 Q12 11 17 17',
  unsure: 'M8 16 L16 15',
};

export default function Mood({ mood }) {
  if (!mood) return null;
  return (
    <svg className={`mood ${mood}`} viewBox="0 0 24 24" role="img" aria-label={mood}>
      <circle cx="12" cy="12" r="10.5" />
      <path d={`M8.5 8.5 v1.5 M15.5 8.5 v1.5 ${MOUTHS[mood]}`} />
    </svg>
  );
}

// Source: 2027 Nakath Seettuwa (Ministry of Buddhasasana, Religious and Cultural Affairs),
// as reproduced at english.gossiplankanews.com/2026/11/2027-sinhala-new-year-auspicious-times.html
const rows = [
  ['නව සඳ බැලීම', 'Sighting the new moon', 'April 9 (Fri), lunar year · May 7 (Fri), solar year'],
  ['පරණ අවුරුද්දට ස්නානය', 'Bathing for the old year', 'April 12 (Mon)', 'Wood apple leaf herbal paste'],
  ['අලුත් අවුරුදු උදාව', 'Dawn of the New Year', 'April 14 (Wed), 3:29 PM'],
  ['පුණ්‍ය කාලය', 'Punya Kalaya', 'April 14, 9:05 AM to 9:53 PM', 'Eat before 9:05 AM. Stop work for religious observances; begin the rituals from 3:29 PM.'],
  ['ආහාර පිසීම', 'Lighting the hearth', 'April 14, 6:18 PM', 'Green clothes, face North'],
  ['වැඩ ඇල්ලීම, ගනුදෙනු හා ආහාර අනුභවය', 'Work, transactions and meal', 'April 14, 8:18 PM', 'Green clothes, face North'],
  ['හිසතෙල් ගෑම', 'Anointing oil', 'April 17 (Sat), 7:04 AM', 'Blue clothes, face North; banyan leaves on head, karanda at feet'],
  ['රැකියා සඳහා පිටත්වීම', 'Leaving for work', 'April 21 (Wed), 6:15 AM', 'Green clothes, face South'],
  ['පැළ සිටුවීම', 'Planting saplings', 'April 22 (Thu), 11:38 AM', 'Yellow or gold clothes, face North'],
]

export default function Litha() {
  return (
    <section className="glass litha">
      <h2 lang="si">සිංහල අලුත් අවුරුදු නැකැත් 2027</h2>
      <p>Sinhala and Tamil New Year auspicious times, Sri Lanka time</p>
      {rows.map(([si, en, when, how]) => (
        <article key={en}>
          <h3><span lang="si">{si}</span> <small>{en}</small></h3>
          <strong>{when}</strong>
          {how && <p>{how}</p>}
        </article>
      ))}
    </section>
  )
}

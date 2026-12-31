import { useState } from 'react'

const months = 'January February March April May June July August September October November December'.split(' ')
const marked = {
  '1-1': "New Year's Day", '2-4': 'Independence Day', '4-9': 'New moon (lunar year)', '4-12': 'Bathing for the old year',
  '4-13': "Day before Sinhala & Tamil New Year", '4-14': 'Sinhala & Tamil New Year', '4-17': 'Anointing oil',
  '4-21': 'Leaving for work', '4-22': 'Planting saplings', '5-1': 'May Day', '5-7': 'New moon (solar year)', '12-25': 'Christmas Day',
}

export default function Calendar() {
  const [m, setM] = useState(0)
  const blank = new Date(2027, m, 1).getDay()
  const days = new Date(2027, m + 1, 0).getDate()
  const events = Object.entries(marked).filter(([k]) => +k.split('-')[0] === m + 1)
  return (
    <section className="glass">
      <h2>{months[m]} 2027</h2>
      <div className="months">
        {months.map((x, i) => <button key={x} aria-pressed={i === m} onClick={() => setM(i)}>{x.slice(0, 3)}</button>)}
      </div>
      <div className="grid">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => <b key={d}>{d}</b>)}
        {Array.from({ length: blank }, (_, i) => <span key={'b' + i} />)}
        {Array.from({ length: days }, (_, i) => {
          const note = marked[`${m + 1}-${i + 1}`]
          return <span key={i} className={note ? 'mark' : ''} title={note}>{i + 1}</span>
        })}
      </div>
      {events.map(([k, v]) => <p key={k}>{k.split('-')[1]} {months[m]}: {v}</p>)}
    </section>
  )
}

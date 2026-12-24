import styles from './scenes.module.css';

/* Small pictures of the product, after the scenes on the Swalook login page.
   Names and figures are sample data. */
export function Receipt() {
  return (
    <div className={styles.rec} aria-hidden="true">
      <div className={styles.pap}>
        <b>Your Salon</b>
        <i>Invoice 1042</i>
        <hr />
        <p><span>Haircut</span><span>₹450</span></p>
        <p><span>Hair spa</span><span>₹1,200</span></p>
        <p><span>Shampoo 250 ml</span><span>₹650</span></p>
        <hr />
        <p className={styles.tot}><span>Total</span><span>₹2,300</span></p>
        <div className={styles.bar} />
      </div>
      <div className={styles.torn} />
      <div className={styles.paid}>PAID</div>
    </div>
  );
}

const MEERA = [
  ['me', 'Hi Meera, see you today at 2:00 for your facial.'],
  ['', 'Can I come at 2:30?'],
  ['me', 'Done. 2:30 is yours.'],
  ['', 'Thank you!'],
];

/* `me` is the salon, everything else is the customer. */
export function Chat({ name = 'Meera', lines = MEERA, wide = false }) {
  return (
    <div className={`${styles.chat} ${wide ? styles.wide : ''}`} aria-hidden="true">
      <div className={styles.top}><span>{name[0]}</span>{name}</div>
      <div className={styles.msgs}>
        {lines.map(([who, text]) => <p key={text} className={who === 'me' ? styles.me : undefined}>{text}</p>)}
      </div>
    </div>
  );
}

const DAY = [
  ['Riya', [['c1', 3, 32, 'Ananya', 'Colour'], ['c2', 62, 27, 'Kabir', 'Hair spa']]],
  ['Sana', [['c3', 20, 40, 'Meera', 'Facial'], ['c1', 74, 23, 'Arjun', 'Haircut']]],
  ['Bijit', [['c4', 3, 23, 'Rohan', 'Beard'], ['c5', 45, 35, 'Priya', 'Manicure']]],
];

export function DayPlan() {
  return (
    <div className={styles.cal} aria-hidden="true">
      {DAY.map(([who, slots]) => (
        <div key={who}>
          <b>{who}</b>
          <div className={styles.col}>
            {slots.map(([tone, top, height, name, service]) => (
              <p key={name} className={styles[tone]} style={{ top: `${top}%`, height: `${height}%` }}>{name}<br />{service}</p>
            ))}
          </div>
        </div>
      ))}
      <span className={styles.ok}>Booked for 4:15</span>
    </div>
  );
}

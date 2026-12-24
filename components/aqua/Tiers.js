import { FaCrown } from 'react-icons/fa6';
import styles from './Tiers.module.css';

/* Membership levels as cards in a holder. The highest level stands in front. */
export default function Tiers({ names }) {
  return (
    <ul className={styles.tiers} data-tilt="">
      {names.map((name) => (
        <li key={name} className={styles[name.toLowerCase()]}>
          <FaCrown aria-hidden="true" />
          {name}
        </li>
      ))}
    </ul>
  );
}

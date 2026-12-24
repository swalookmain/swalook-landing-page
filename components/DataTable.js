'use client';

import { useMemo, useState } from 'react';
import { FiArrowDown, FiArrowUp } from 'react-icons/fi';
import styles from './DataTable.module.css';

const compare = (a, b) =>
  typeof a === 'number' && typeof b === 'number' ? a - b : String(a ?? '').localeCompare(String(b ?? ''), 'en', { numeric: true });

/**
 * One table for the whole site.
 *
 * columns: [{ key, label, sort, value, cell }]
 *   sort   true to let visitors sort by it; value(row) is what to sort on when it is not row[key]
 *   cell   (row) => what to show, when it is not simply row[key]
 * bulk: [{ label, run }] adds a tick box to every row and these buttons for the ticked ones.
 * On a phone every row becomes a small block with its labels.
 */
export default function DataTable({ label, columns, rows, bulk, nameOf = (row) => row[columns[0].key] }) {
  const [sort, setSort] = useState({ key: null, down: false });
  const [ticked, setTicked] = useState([]);

  const shown = useMemo(() => {
    const column = columns.find(({ key }) => key === sort.key);
    if (!column) return rows;
    const value = column.value || ((row) => row[column.key]);
    return [...rows].sort((a, b) => compare(value(a), value(b)) * (sort.down ? -1 : 1));
  }, [columns, rows, sort]);

  // Rows that a filter has taken away do not stay ticked in secret.
  const chosen = shown.filter((row) => ticked.includes(row.id));
  const all = chosen.length > 0 && chosen.length === shown.length;

  // Up, then down, then back to the order it came in.
  const turn = (key) =>
    setSort((was) => (was.key !== key ? { key, down: false } : was.down ? { key: null, down: false } : { key, down: true }));

  return (
    <div className={styles.wrap}>
      {bulk && (
        <div className={styles.bulk} role="toolbar" aria-label="Actions for the ticked rows">
          <label className={styles.tick}>
            <input
              type="checkbox"
              checked={all}
              ref={(el) => { if (el) el.indeterminate = chosen.length > 0 && !all; }}
              onChange={() => setTicked(all ? [] : shown.map((row) => row.id))}
            />
            <span aria-live="polite">{chosen.length ? `${chosen.length} selected` : 'Select all'}</span>
          </label>
          {chosen.length > 0 && bulk.map(({ label: name, run }) => (
            <button key={name} type="button" onClick={() => { run(chosen); setTicked([]); }}>{name}</button>
          ))}
        </div>
      )}
      <table className={styles.table}>
        <caption className="sr-only">{label}</caption>
        <thead>
          <tr>
            {bulk && <th scope="col" className={styles.narrow}><span className="sr-only">Select</span></th>}
            {columns.map(({ key, label: name, sort: canSort }) => (
              <th
                key={key}
                scope="col"
                aria-sort={canSort ? (sort.key !== key ? 'none' : sort.down ? 'descending' : 'ascending') : undefined}
              >
                {canSort ? (
                  <button type="button" onClick={() => turn(key)} className={sort.key === key ? styles.sorted : undefined}>
                    {name}
                    {sort.key === key && sort.down ? <FiArrowDown aria-hidden="true" /> : <FiArrowUp aria-hidden="true" />}
                  </button>
                ) : name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {shown.map((row) => (
            <tr key={row.id} data-ticked={bulk && ticked.includes(row.id) ? '' : undefined}>
              {bulk && (
                <td className={styles.narrow}>
                  <label className={styles.tick}>
                    <input
                      type="checkbox"
                      checked={ticked.includes(row.id)}
                      onChange={() => setTicked((was) => (was.includes(row.id) ? was.filter((id) => id !== row.id) : [...was, row.id]))}
                    />
                    <span className="sr-only">Select {nameOf(row)}</span>
                  </label>
                </td>
              )}
              {columns.map(({ key, label: name, cell }) => (
                <td key={key} data-label={name}>{cell ? cell(row) : row[key]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

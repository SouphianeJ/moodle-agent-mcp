import type { Table } from '@/content/types';
import { Rich } from './Rich';

/** A table of results. On a narrow screen each row becomes a small card, every cell labelled by its column. */
export function Results({ table, label }: { table: Table; label: string }) {
  return (
    <div className="results-wrap">
      <table className="results" aria-label={label}>
        <thead>
          <tr>
            {table.head.map((h) => (
              <th key={h} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell, i) =>
                i === 0 ? (
                  <th key={i} scope="row">
                    <Rich text={cell} />
                  </th>
                ) : (
                  <td key={i} data-label={table.head[i]}>
                    <span>
                      <Rich text={cell} />
                    </span>
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

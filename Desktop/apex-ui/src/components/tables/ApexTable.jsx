import React, { useState, useMemo } from 'react';

/**
 * ApexTable — apex-ui
 *
 * A sortable, filterable data table with progress bars and badges.
 *
 * @prop {Array}  columns  - Column definitions (see below)
 * @prop {Array}  rows     - Data rows (array of objects)
 * @prop {string} [title]
 * @prop {string} [subtitle]
 * @prop {boolean}[searchable] - Show search input (default: true)
 *
 * Column definition:
 * {
 *   key: string,           // data key
 *   label: string,         // header label
 *   type?: 'text' | 'mono' | 'badge' | 'progress' | 'icon-text',
 *   width?: string,        // CSS flex value or px
 *   badgeKey?: string,     // for badge type: key that holds 'up'|'down'
 *   maxValue?: number,     // for progress type: 100% reference
 * }
 *
 * @example
 * <ApexTable
 *   title="Top Products"
 *   columns={[
 *     { key: 'name',    label: 'Product',  type: 'icon-text', width: '2fr' },
 *     { key: 'units',   label: 'Units',    type: 'progress', maxValue: 1500 },
 *     { key: 'revenue', label: 'Revenue',  type: 'mono' },
 *     { key: 'growth',  label: 'Growth',   type: 'badge', badgeKey: 'up' },
 *   ]}
 *   rows={products}
 * />
 */
export function ApexTable({ columns, rows, title, subtitle, searchable = true }) {
  const [query, setQuery] = useState('');
  const [sortKey, setSortKey] = useState(null);
  const [sortDir, setSortDir] = useState('asc');

  const handleSort = (key) => {
    if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortKey(key); setSortDir('asc'); }
  };

  const filtered = useMemo(() => {
    let result = [...rows];
    if (query) {
      result = result.filter(row =>
        Object.values(row).some(v => String(v).toLowerCase().includes(query.toLowerCase()))
      );
    }
    if (sortKey) {
      result.sort((a, b) => {
        const av = String(a[sortKey]).replace(/[^0-9.-]/g, '');
        const bv = String(b[sortKey]).replace(/[^0-9.-]/g, '');
        const an = parseFloat(av), bn = parseFloat(bv);
        const cmp = !isNaN(an) && !isNaN(bn) ? an - bn : String(a[sortKey]).localeCompare(String(b[sortKey]));
        return sortDir === 'asc' ? cmp : -cmp;
      });
    }
    return result;
  }, [rows, query, sortKey, sortDir]);

  const gridTemplate = columns.map(c => c.width || '1fr').join(' ');

  return (
    <div className="apex-card">
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <div>
          {title && <div style={{ fontWeight: 700, fontSize: '0.9rem', letterSpacing: '0.04em', marginBottom: 2 }}>{title}</div>}
          {subtitle && <div style={{ color: 'var(--apex-muted)', fontSize: '0.75rem', fontFamily: "'DM Mono', monospace" }}>{subtitle}</div>}
        </div>
        {searchable && (
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search..."
            style={{
              background: 'var(--apex-surface2)',
              border: '1px solid var(--apex-border)',
              borderRadius: 8,
              padding: '6px 12px',
              color: 'var(--apex-text)',
              fontFamily: "'DM Mono', monospace",
              fontSize: '0.78rem',
              outline: 'none',
              width: 180,
            }}
          />
        )}
      </div>

      {/* Column headers */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: gridTemplate,
        gap: 16,
        padding: '0 0 10px',
        borderBottom: '1px solid var(--apex-border)',
        marginBottom: 4,
      }}>
        {columns.map(col => (
          <div
            key={col.key}
            onClick={() => handleSort(col.key)}
            style={{
              fontSize: '0.72rem',
              fontWeight: 600,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: sortKey === col.key ? 'var(--apex-gold)' : 'var(--apex-muted)',
              cursor: 'pointer',
              userSelect: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: 4,
            }}
          >
            {col.label}
            {sortKey === col.key && <span>{sortDir === 'asc' ? '↑' : '↓'}</span>}
          </div>
        ))}
      </div>

      {/* Rows */}
      {filtered.map((row, ri) => (
        <div
          key={ri}
          style={{
            display: 'grid',
            gridTemplateColumns: gridTemplate,
            gap: 16,
            padding: '12px 0',
            borderBottom: ri < filtered.length - 1 ? '1px solid var(--apex-border)' : 'none',
            alignItems: 'center',
            fontSize: '0.85rem',
          }}
        >
          {columns.map(col => (
            <Cell key={col.key} col={col} row={row} rows={rows} />
          ))}
        </div>
      ))}

      {filtered.length === 0 && (
        <div style={{ padding: '24px 0', textAlign: 'center', color: 'var(--apex-muted)', fontSize: '0.82rem' }}>
          No results found.
        </div>
      )}
    </div>
  );
}

function Cell({ col, row, rows }) {
  const value = row[col.key];

  if (col.type === 'badge') {
    const isUp = col.badgeKey ? row[col.badgeKey] : String(value).startsWith('+');
    return <span className={isUp ? 'apex-badge-up' : 'apex-badge-down'}>{value}</span>;
  }

  if (col.type === 'progress') {
    const max = col.maxValue || Math.max(...rows.map(r => Number(r[col.key]) || 0));
    const pct = Math.max(0, Math.min(100, (Number(value) / max) * 100));
    return (
      <div>
        <div style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.82rem', marginBottom: 4 }}>
          {typeof value === 'number' ? value.toLocaleString() : value}
        </div>
        <div style={{ height: 4, borderRadius: 2, background: 'var(--apex-surface2)', overflow: 'hidden', width: 80 }}>
          <div style={{
            height: '100%',
            borderRadius: 2,
            width: `${pct}%`,
            background: 'linear-gradient(90deg, var(--apex-gold2), var(--apex-gold))',
            transition: 'width 1s cubic-bezier(0.22,1,0.36,1)',
          }} />
        </div>
      </div>
    );
  }

  if (col.type === 'icon-text') {
    const icons = ['📦', '📱', '👟', '💡', '🏃', '🎧', '🖥️', '👜'];
    const idx = rows.indexOf(row);
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{
          width: 32, height: 32, borderRadius: 8,
          background: `hsl(${30 + idx * 25}, 60%, 20%)`,
          border: '1px solid var(--apex-border)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13,
          flexShrink: 0,
        }}>
          {icons[idx % icons.length]}
        </div>
        <span style={{ fontWeight: 600, fontSize: '0.82rem' }}>{value}</span>
      </div>
    );
  }

  if (col.type === 'mono') {
    return <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.82rem' }}>{value}</span>;
  }

  return <span>{value}</span>;
}

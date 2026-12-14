import { useMemo, useRef, useState, useEffect } from 'react';

/**
 * Props:
 *  - label: string (optional)
 *  - options: [{ value, label }]
 *  - value: current value (string/number)
 *  - onChange: (value) => void
 *  - placeholder: string
 *  - error: string (optional)
 */
export default function SearchableSelect({
  label,
  options = [],
  value,
  onChange,
  placeholder = 'Select…',
  error,
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const wrapRef = useRef(null);

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    const handler = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
        setQuery('');
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open]);

  const selected = options.find((o) => String(o.value) === String(value));

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter((o) => o.label.toLowerCase().includes(q));
  }, [options, query]);

  const handlePick = (opt) => {
    onChange(opt.value);
    setOpen(false);
    setQuery('');
  };

  return (
    <div className="field" ref={wrapRef} style={{ position: 'relative' }}>
      {label && <label className="field-label">{label}</label>}

      <button
        type="button"
        className="field-input"
        onClick={() => setOpen((o) => !o)}
        style={{
          textAlign: 'left',
          cursor: 'pointer',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: 'var(--surface)',
        }}
      >
        <span className={selected ? '' : 'muted'}>
          {selected ? selected.label : placeholder}
        </span>
        <span className="muted" style={{ marginLeft: 8 }}>▾</span>
      </button>

      {open && (
        <div
          style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            marginTop: 4,
            background: 'var(--surface)',
            border: '1px solid var(--border-strong)',
            borderRadius: 'var(--radius-sm)',
            boxShadow: 'var(--shadow-md)',
            zIndex: 30,
            maxHeight: 260,
            overflowY: 'auto',
          }}
        >
          <div style={{ padding: 8, borderBottom: '1px solid var(--border)' }}>
            <input
              autoFocus
              className="field-input"
              placeholder="Type to search…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              style={{ padding: '6px 8px', fontSize: 13 }}
            />
          </div>

          {filtered.length === 0 && (
            <div className="muted text-sm" style={{ padding: 12 }}>
              No matches
            </div>
          )}

          {filtered.map((opt) => {
            const active = String(opt.value) === String(value);
            return (
              <div
                key={opt.value}
                onClick={() => handlePick(opt)}
                style={{
                  padding: '9px 12px',
                  cursor: 'pointer',
                  fontSize: 14,
                  background: active ? 'var(--primary-light)' : 'transparent',
                  color: active ? 'var(--primary)' : 'var(--text)',
                }}
                onMouseDown={(e) => e.preventDefault()}
              >
                {opt.label}
              </div>
            );
          })}
        </div>
      )}

      {error && <div className="field-error">{error}</div>}
    </div>
  );
}
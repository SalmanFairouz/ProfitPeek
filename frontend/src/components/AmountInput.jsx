import { useEffect, useState } from 'react';
import { formatNumber, parseMoney } from '../api/normalize';

/**
 * Right-aligned numeric input for money line items. While the field is focused it
 * shows exactly what you type — a bare "-", a trailing ".", "(500)" — instead of
 * round-tripping every keystroke through parseMoney → formatNumber and snapping
 * back to "0". Commits the parsed number via onCommit on every change, and
 * reformats to the canonical display once you blur.
 */
export default function AmountInput({ value, onCommit, ...rest }) {
  const [draft, setDraft] = useState(() => formatNumber(value));
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    if (!editing) setDraft(formatNumber(value));
  }, [value, editing]);

  return (
    <input
      {...rest}
      value={draft}
      onFocus={() => setEditing(true)}
      onChange={(e) => {
        setDraft(e.target.value);
        onCommit(parseMoney(e.target.value));
      }}
      onBlur={() => {
        setEditing(false);
        setDraft(formatNumber(value));
      }}
    />
  );
}

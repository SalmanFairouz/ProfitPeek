import { useId } from 'react';

export default function Input({
  label,
  error,
  hint,
  id: idProp,
  className = '',
  containerClassName = '',
  rightSlot = null,
  ...rest
}) {
  const autoId = useId();
  const id = idProp || autoId;
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;

  return (
    <div className={`flex flex-col gap-1.5 ${containerClassName}`}>
      {label ? (
        <label htmlFor={id} className="text-[13px] font-medium text-ink-soft">
          {label}
        </label>
      ) : null}

      <div className="relative">
        <input
          id={id}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? errorId : hint ? hintId : undefined}
          className={[
            'h-11 w-full rounded-xl border bg-field px-3 text-[15px] text-ink placeholder:text-ink-faint',
            'transition-colors duration-150 focus:outline-none focus:ring-4',
            error
              ? 'border-danger-field focus:border-danger-focus focus:ring-danger-focus/15'
              : 'border-line-field focus:border-focus focus:ring-focus-ring',
            rightSlot ? 'pr-24' : '',
            className,
          ].join(' ')}
          {...rest}
        />
        {rightSlot ? <div className="absolute right-1.5 top-1/2 -translate-y-1/2">{rightSlot}</div> : null}
      </div>

      {error ? (
        <p id={errorId} role="alert" className="text-[13px] text-danger">
          {error}
        </p>
      ) : hint ? (
        <p id={hintId} className="text-[13px] text-ink-subtle">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

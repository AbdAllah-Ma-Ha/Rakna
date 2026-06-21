export default function InputField({
  label, type = 'text', placeholder,
  value, onChange, error, icon,
  rightAction, disabled = false,
}) {
  return (
    <div className="mb-5">
      {label && (
        <label className="block text-sm font-medium mb-2"
          style={{ color: 'var(--text-2)' }}>
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <i className={`fa-solid fa-${icon} absolute right-4 top-1/2 -translate-y-1/2 text-sm pointer-events-none`}
            style={{ color: 'var(--text-3)' }} />
        )}
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          disabled={disabled}
          onChange={e => onChange(e.target.value)}
          style={{
            background:  'var(--input-bg)',
            color:       'var(--text)',
            borderColor: error ? 'var(--error)' : 'var(--border)',
            borderWidth: 1,
            borderStyle: 'solid',
          }}
          className={[
            'w-full rounded-xl py-3 text-sm transition-colors outline-none',
            icon    ? 'pr-11' : 'pr-4',
            rightAction ? 'pl-11' : 'pl-4',
            disabled ? 'opacity-50 cursor-not-allowed' : '',
          ].join(' ')}
          onFocus={e  => { if (!error) e.target.style.borderColor = 'var(--primary)' }}
          onBlur={e   => { if (!error) e.target.style.borderColor = 'var(--border)'  }}
        />
        {rightAction && (
          <button type="button" onClick={rightAction.onClick}
            className="absolute left-4 top-1/2 -translate-y-1/2 transition-colors"
            style={{ color: 'var(--text-3)' }}>
            <i className={`fa-solid fa-${rightAction.icon} text-sm`} />
          </button>
        )}
      </div>
      {error && (
        <p className="text-xs mt-1.5 flex items-center gap-1.5"
          style={{ color: 'var(--error)' }}>
          <i className="fa-solid fa-circle-exclamation text-[11px]" />
          {error}
        </p>
      )}
    </div>
  )
}
export default function Button({
  children, onClick, type = 'button',
  variant = 'primary', loading = false,
  disabled = false, fullWidth = true,
  className = '', icon,
}) {
  const styles = {
    primary: {
      background: disabled || loading ? 'var(--border)' : 'var(--primary)',
      color:      disabled || loading ? 'var(--text-3)' : '#ffffff',
    },
    secondary: {
      background: 'transparent',
      color:      'var(--text-2)',
      border:     '1px solid var(--border)',
    },
    danger: {
      background: 'var(--error)',
      color:      '#ffffff',
    },
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      style={styles[variant]}
      className={[
        'rounded-xl py-3.5 text-base font-bold transition-all',
        'flex items-center justify-center gap-2',
        'disabled:cursor-not-allowed',
        fullWidth ? 'w-full' : 'px-6',
        className,
      ].join(' ')}
    >
      {loading ? (
        <><i className="fa-solid fa-spinner fa-spin text-sm" />جاري التحميل...</>
      ) : (
        <>{icon && <i className={`fa-solid fa-${icon} text-sm`} />}{children}</>
      )}
    </button>
  )
}
export default function Button({
  children,
  variant = 'primary',   // 'primary' | 'secondary' | 'danger' | 'ghost'
  size = 'md',           // 'sm' | 'md'
  type = 'button',
  ...rest
}) {
  const cls = ['btn', `btn-${variant}`, size === 'sm' ? 'btn-sm' : '']
    .filter(Boolean).join(' ');
  return (
    <button type={type} className={cls} {...rest}>
      {children}
    </button>
  );
}
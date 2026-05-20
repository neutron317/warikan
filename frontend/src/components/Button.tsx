type Variant = 'primary' | 'secondary' | 'danger'
type Props = {
  variant: Variant
  onClick?: () => void
  children: React.ReactNode
}

const styles: Record<Variant, string> = {
  primary:   'bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded border border-blue-300 text-sm font-medium min-w-20 whitespace-nowrap',
  secondary: 'bg-gray-100 hover:bg-gray-200 text-gray-800 px-4 py-2 rounded border border-gray-300 text-sm font-medium min-w-20 whitespace-nowrap',
  danger:    'bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded border border-red-300 text-sm font-medium min-w-20 whitespace-nowrap',
}

export default function Button({ variant, onClick, children }: Props) {
  return (
    <button
      type={variant === 'primary' ? 'submit' : 'button'}
      onClick={onClick}
      className={styles[variant]}
    >
      {children}
    </button>
  )
}

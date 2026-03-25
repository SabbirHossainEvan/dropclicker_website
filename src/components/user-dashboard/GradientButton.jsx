export default function GradientButton({
  children,
  onClick,
  className = '',
  type = 'button',
  disabled = false,
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`flex items-center justify-center w-full h-[52px] px-6 rounded-xl cursor-pointer text-white font-medium text-sm tracking-wide disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
      style={{
        background: 'linear-gradient(to bottom, #0F73F7 0%, #3A8FFF 50%, #0F73F7 100%)',
        boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.12), inset 0 -1px 0 rgba(15,115,247,1)',
      }}
    >
      {children}
    </button>
  );
}


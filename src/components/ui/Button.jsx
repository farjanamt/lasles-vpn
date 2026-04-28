export function PrimaryButton({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      className="px-8 py-3 rounded-full bg-red-500 text-white"
    >
      {children}
    </button>
  );
}

export function OutlineButton({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      className="px-8 py-3 rounded-full border-2 border-red-500 text-red-500"
    >
      {children}
    </button>
  );
}


export default function Button({ children, onClick, variant }) {
  if (variant === "outline") {
    return <OutlineButton onClick={onClick}>{children}</OutlineButton>;
  }

  return <PrimaryButton onClick={onClick}>{children}</PrimaryButton>;
}
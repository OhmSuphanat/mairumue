
interface props {
      children: React.ReactNode;
      className?: string;      
}

export function BrownButton({ children, className }: props) {
  return (
    <div className={`${className} bg-brownish text-off-white rounded-3xl p-3 hover:scale-105 transition-transform cursor-pointer hover:text-brownish hover:bg-off-white border-2 border-brownish`}>
      {children}
    </div>
  )
}


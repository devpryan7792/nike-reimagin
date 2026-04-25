import { useStore } from '../../store/useStore';

export function Navbar() {
  const { color } = useStore();

  return (
    <nav className="fixed top-0 left-0 w-full z-40 px-8 py-6 flex justify-between items-center mix-blend-difference bg-transparent bg-opacity-10 backdrop-blur-sm">
      <div className="font-display text-2xl tracking-widest text-[#F5F5F0]">
        NK.
      </div>
      <div className="flex gap-8 items-center text-xs font-mono tracking-widest uppercase text-[#F5F5F0]">
        <a href="#about" className="hover:opacity-70 transition-opacity">Sneakers</a>
        <a href="#shop" className="hover:opacity-70 transition-opacity">About</a>
        <div 
          className="w-3 h-3 rounded-full shadow-[0_0_10px_rgba(255,255,255,0.2)]" 
          style={{ backgroundColor: color, transition: 'background-color 0.5s ease' }}
        />
        <a href="#shop" className="hover:opacity-70 transition-opacity">Shop</a>
      </div>
    </nav>
  );
}

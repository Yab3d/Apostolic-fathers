import { useState } from 'react';
import { BookOpen, Clock, Users, Search, Globe } from 'lucide-react';

const FATHERS_DATA = {
  didache: { id: 'didache', symbol: 'Σ', name: 'Didache', date: 'CA. 50-120 AD', desc: 'The worth in the bate of trivilation.' },
  barnabas: { id: 'barnabas', symbol: 'Ε', name: 'Epistle of Barnabas', date: '1999 - 2008', desc: 'Epistle the writing of Apostlic.' },
  clement: { id: 'clement', symbol: 'Σ', name: 'Clement of Rome', date: 'CA. 35-107 AD', desc: 'Clement of writings of the Apostolic.' },
  ignatius: { id: 'ignatius', symbol: 'Ι', name: 'Ignatius of Antioch', date: '1925 - 2020', desc: '"I am the wheat of God, to be ground by the teeth of beasts."' },
  polycarp: { id: 'polycarp', symbol: 'Π', name: 'Polycarp', date: 'CA. 35-107 AD', desc: 'Polycarp the Apostolic Fathers.' },
  hermas: { id: 'hermas', symbol: 'Η', name: 'Hermas', date: '1998 - 2008', desc: 'Hermas is an writting, baritittle.' },
  papias: { id: 'papias', symbol: 'Ρ', name: 'Papias', date: '1982 - 2013', desc: 'The complesition of amashology of.' },
};

const GOLD_BRIGHT = '#F6D977';
const GOLD_EDGE = '#FFE7A3';

function Card({
  father,
  isTall = false,
  isActive = false,
}: {
  father: any;
  isTall?: boolean;
  isActive?: boolean;
}) {
  return (
    <div
      className={`relative w-full h-full flex flex-col p-2.5 md:p-3 lg:p-[2.2vh]
        rounded-xl overflow-hidden
        bg-[#070707]/55 backdrop-blur-2xl
        border border-[#FFE7A3]/22
        ${isActive ? 'border-[#FFE7A3] shadow-[0_0_0_1px_rgba(255,231,163,0.92),0_0_28px_rgba(246,217,119,0.65),0_0_95px_rgba(246,217,119,0.22)] z-10' : 'shadow-none'}
        min-h-[6.6rem] lg:min-h-0`}
    >
      {/* Base glass highlights so cards always look like they float */}
      <div
        className="absolute inset-0 pointer-events-none rounded-xl"
        style={{
          background:
            'linear-gradient(135deg, rgba(255,231,163,0.11) 0%, rgba(255,231,163,0.04) 35%, rgba(255,231,163,0.00) 70%)',
        }}
      />

      {isActive && (
        <div className="absolute inset-0 pointer-events-none rounded-xl"
             style={{ background: 'radial-gradient(circle at center, rgba(255,231,163,0.32) 0%, rgba(246,217,119,0.11) 38%, transparent 72%)' }} />
      )}
      
      <div className="flex flex-col flex-1 w-full justify-between h-full relative z-[2]">
        
        <div 
          className="flex-1 flex items-center justify-center transform hover:scale-105 transition-transform duration-700 w-full min-h-0 pt-1 sm:pt-0"
          style={{ filter: 'drop-shadow(0 0 14px rgba(255, 236, 170, 0.55)) drop-shadow(0 0 28px rgba(246, 217, 119, 0.35))' }}
        >
          <span
            className={`font-serif text-[#FFE9A7] leading-none ${isTall ? 'text-2xl md:text-3xl lg:text-[min(7.6vh,4.9rem)]' : 'text-xl md:text-2xl lg:text-[min(6.2vh,3.9rem)]'}`}
            style={{
              textShadow:
                '0 0 14px rgba(255,231,163,0.46), 0 0 34px rgba(246,217,119,0.28), 0 0 64px rgba(246,217,119,0.18)',
            }}
          >
            {father.symbol}
          </span>
        </div>
        
        <div className="flex flex-col items-center justify-end w-full mt-1.5 md:mt-2 lg:mt-[2vh] space-y-0.5 md:space-y-1 text-center shrink-0 pb-0.5 md:pb-0">
          <h3
            className={`font-serif italic text-[9px] md:text-sm lg:text-[min(1.45vh,0.92rem)] leading-tight transition-none ${
              isActive ? 'text-[#FFF1BF] lg:text-[#FFE9A7] opacity-100' : 'text-[#FFE9A7] lg:text-[#D4AF37] opacity-85'
            }`}
          >
            {father.name}
          </h3>
          
          <p
            className={`font-sans uppercase tracking-[0.09em] md:tracking-[0.14em] lg:tracking-[0.19em] text-[6px] md:text-[8px] lg:text-[min(0.95vh,0.54rem)] leading-none my-0.5 transition-none ${
              isActive ? 'text-[#F6D977] opacity-95' : 'text-[#F6D977] lg:text-[#B08A2E] opacity-75'
            }`}
          >
            {father.date}
          </p>
          
          <p
            className={`font-sans tracking-wide lg:tracking-wide leading-tight md:leading-snug lg:leading-snug w-full md:w-[94%] lg:w-[90%] mx-auto text-[6.5px] md:text-[8px] lg:text-[min(1.02vh,0.58rem)] transition-none ${
              isActive ? 'text-[#FFF1BF] opacity-95 lg:text-[#FFE9A7] lg:opacity-90' : 'text-[#F6D977] opacity-78 lg:text-[#B08A2E] lg:opacity-62'
            }`}
          >
            {father.desc}
          </p>
        </div>
      </div>
    </div>
  );
}

function App() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [focusedId, setFocusedId] = useState<string | null>(null); // touch/click selection

  const activeCardId = hoveredId ?? focusedId ?? FATHERS_DATA.ignatius.id;

  const cardShellClass = (id: string, opts?: { centerpiece?: boolean }) => {
    const isActive = activeCardId === id;
    const base = 'transition-[transform,box-shadow,border-color] duration-200 ease-out will-change-transform';
    if (!isActive) return base;
    if (opts?.centerpiece) return `${base} scale-y-[1.12] scale-x-[1.01]`;
    return `${base} scale-[1.035]`;
  };

  return (
    <div className="bg-[#030303] relative h-screen w-screen overflow-hidden text-[#FDF4C8] font-sans flex flex-col">
      
      {/* Soft Golden Sunset Glow behind Title (z-0) - Shrunk on mobile so it doesn't wash out */}
      <div 
        className="absolute left-1/2 -translate-x-1/2 top-[6vh] sm:top-[12vh] lg:top-[8vh] w-[70vw] sm:w-[60vw] lg:w-[52vw] h-[25vh] sm:h-[40vh] lg:h-[22vh] rounded-[100%] pointer-events-none z-20"
        style={{ 
          background:
            'radial-gradient(ellipse at center, rgba(255,231,163,0.85) 0%, rgba(246,217,119,0.26) 34%, rgba(246,217,119,0.10) 52%, transparent 74%)',
          filter: 'blur(32px)', // Bloom behind title through dark fog
        }}
      />
      
      <div className="absolute inset-0 z-[1] pointer-events-none">
        {[...Array(55)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 1.2 + 0.35}px`,
              height: `${Math.random() * 1.2 + 0.35}px`,
              opacity: Math.random() * 0.10 + 0.03,
              background: GOLD_BRIGHT,
              filter: 'blur(0.25px)',
              boxShadow: '0 0 6px rgba(246,217,119,0.18)',
              animation: `float-dust ${Math.random() * 15 + 15}s infinite linear alternate`,
            }}
          />
        ))}
      </div>

      {/* Sticky glass hero window for mobile/tablet; desktop keeps tall hero pane */}
      <div className="fixed lg:absolute top-0 left-0 w-full h-[10rem] sm:h-[11.2rem] lg:h-[20vh] bg-[#0A0A0A]/62 backdrop-blur-[14px] z-[30] pointer-events-none border-b border-white/5" />

      {/* Mobile-Adjusted Navbar fixed at top */}
      <nav className="fixed top-3 sm:top-4 lg:top-[2.5vh] left-1/2 -translate-x-1/2 z-50 bg-[#0A0A0A]/48 backdrop-blur-xl border border-[#FFE7A3]/45 px-4 sm:px-6 py-[5px] sm:py-[6px] lg:py-2 rounded-full flex items-center justify-center gap-3 sm:gap-6 shadow-[0_0_20px_rgba(246,217,119,0.25),0_4px_30px_rgba(0,0,0,0.55)] whitespace-nowrap">
        <div className="flex items-center text-[#F6D977] hover:text-[#FFE9A7] cursor-pointer transition-colors duration-300">
          <Globe className="w-3 h-3 sm:w-4 sm:h-4 lg:w-[1.8vh] lg:h-[1.8vh]" />
        </div>
        <div className="h-3 sm:h-4 lg:h-[2vh] w-px bg-[#FFE7A3]/25 mx-0.5" />
        <div className="flex items-center gap-1 sm:gap-2 text-[#F6D977] hover:text-[#FFE9A7] cursor-pointer transition-colors duration-300">
          <BookOpen className="w-3 h-3 sm:w-4 sm:h-4 lg:w-[1.8vh] lg:h-[1.8vh]" />
          <span className="font-sans uppercase tracking-[0.1em] sm:tracking-[0.2em] text-[8px] sm:text-[10px] lg:text-[min(1.2vh,0.65rem)] hidden sm:inline">Library</span>
        </div>
        <div className="flex items-center gap-1 sm:gap-2 text-[#F6D977] hover:text-[#FFE9A7] cursor-pointer transition-colors duration-300">
          <Clock className="w-3 h-3 sm:w-4 sm:h-4 lg:w-[1.8vh] lg:h-[1.8vh]" />
          <span className="font-sans uppercase tracking-[0.1em] sm:tracking-[0.2em] text-[8px] sm:text-[10px] lg:text-[min(1.2vh,0.65rem)] hidden sm:inline">Timeline</span>
        </div>
        <div className="flex items-center gap-1 text-[#F6D977] hover:text-[#FFE9A7] cursor-pointer transition-colors duration-300 sm:hidden">
          <Search className="w-3 h-3" />
        </div>
        <div className="flex items-center gap-1.5 sm:gap-2 text-[#F6D977] hover:text-[#FFE9A7] cursor-pointer transition-colors duration-300 hidden sm:flex">
          <Users className="w-4 h-4 lg:w-[1.8vh] lg:h-[1.8vh]" />
          <span className="font-sans uppercase tracking-[0.2em] text-[10px] lg:text-[min(1.2vh,0.65rem)]">Authors</span>
        </div>
        <div className="flex items-center gap-1.5 sm:gap-2 text-[#F6D977] hover:text-[#FFE9A7] cursor-pointer transition-colors duration-300 hidden sm:flex">
          <Search className="w-4 h-4 lg:w-[1.8vh] lg:h-[1.8vh]" />
          <span className="font-sans uppercase tracking-[0.2em] text-[10px] lg:text-[min(1.2vh,0.65rem)]">Search</span>
        </div>
        <div className="h-3 sm:h-4 lg:h-[2vh] w-px bg-[#FFE7A3]/25 mx-0.5 sm:mx-1" />
        <div className="flex items-center text-[#F6D977] hover:text-[#FFE9A7] cursor-pointer transition-colors duration-300">
          <svg className="w-3 h-3 sm:w-4 sm:h-4 lg:w-[1.8vh] lg:h-[1.8vh]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
        </div>
      </nav>

      {/* Fixed title block for mobile/tablet; cards scroll beneath it */}
      <div className="fixed lg:relative top-[2.8rem] sm:top-[3.1rem] lg:top-auto left-0 right-0 w-full h-[6.8rem] sm:h-[7.8rem] lg:h-[20vh] flex flex-col items-center justify-end pb-1.5 sm:pb-2 lg:pb-[2.3vh] shrink-0 z-40 lg:z-40 pointer-events-none">
        <h1 
          className="font-serif text-center tracking-[0.07em] sm:tracking-[0.1em] lg:tracking-[0.22em] mb-0.5 lg:mb-[0.8vh] leading-none text-[1.05rem] sm:text-[1.85rem] lg:text-[min(4.2vh,2.8rem)]"
          style={{
            color: GOLD_EDGE,
            textShadow:
              '0 0 16px rgba(255, 240, 189, 0.40), 0 0 42px rgba(246, 217, 119, 0.40), 0 0 88px rgba(246, 217, 119, 0.28)',
          }}
        >
          VOICES OF THE FATHERS
        </h1>
        <p
          className="font-sans uppercase tracking-[0.08em] sm:tracking-[0.12em] lg:tracking-[0.18em] text-center px-3 sm:px-4 mt-0"
          style={{ color: GOLD_BRIGHT, fontSize: 'clamp(0.38rem, 0.8vw, 1.05vh)' }}
        >
          Exploring the writings of the Apostolic Fathers (1st-2nd Century AD)
        </p>
      </div>

      {/* Full-height scroll area so every card is reachable */}
      <div className="relative z-10 flex-1 h-full w-full overflow-y-auto lg:overflow-hidden overflow-x-hidden pt-[10.2rem] sm:pt-[11.5rem] lg:pt-2 pb-8 lg:pb-[2vh] px-2 sm:px-3 lg:px-8">
        <div className="max-w-7xl mx-auto h-auto sm:h-full w-full">
          
          {/* Desktop Layout (5 Columns Staggered) */}
          <div
            className="hidden lg:grid grid-cols-5 grid-rows-2 gap-4 h-full w-full auto-rows-fr items-center"
            onMouseLeave={() => {
              setHoveredId(null);
              setFocusedId(null);
            }}
          >
            <div
              className="col-start-1 row-start-1"
              onMouseEnter={() => setHoveredId(FATHERS_DATA.didache.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => setFocusedId(FATHERS_DATA.didache.id)}
            >
              <div className={cardShellClass(FATHERS_DATA.didache.id)}>
                <Card father={FATHERS_DATA.didache} isActive={activeCardId === FATHERS_DATA.didache.id} />
              </div>
            </div>
            <div
              className="col-start-1 row-start-2"
              onMouseEnter={() => setHoveredId(FATHERS_DATA.barnabas.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => setFocusedId(FATHERS_DATA.barnabas.id)}
            >
              <div className={cardShellClass(FATHERS_DATA.barnabas.id)}>
                <Card father={FATHERS_DATA.barnabas} isActive={activeCardId === FATHERS_DATA.barnabas.id} />
              </div>
            </div>

            <div
              className="col-start-2 row-start-1 row-span-2"
              onMouseEnter={() => setHoveredId(FATHERS_DATA.clement.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => setFocusedId(FATHERS_DATA.clement.id)}
            >
              <div className={cardShellClass(FATHERS_DATA.clement.id)}>
                <Card father={FATHERS_DATA.clement} isTall isActive={activeCardId === FATHERS_DATA.clement.id} />
              </div>
            </div>

            <div
              className="col-start-3 row-start-1 row-span-2"
              onMouseEnter={() => setHoveredId(FATHERS_DATA.ignatius.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => setFocusedId(FATHERS_DATA.ignatius.id)}
            >
              <div className={cardShellClass(FATHERS_DATA.ignatius.id, { centerpiece: true })}>
                <Card
                  father={FATHERS_DATA.ignatius}
                  isTall
                  isActive={activeCardId === FATHERS_DATA.ignatius.id}
                />
              </div>
            </div>

            <div
              className="col-start-4 row-start-1 row-span-2"
              onMouseEnter={() => setHoveredId(FATHERS_DATA.polycarp.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => setFocusedId(FATHERS_DATA.polycarp.id)}
            >
              <div className={cardShellClass(FATHERS_DATA.polycarp.id)}>
                <Card father={FATHERS_DATA.polycarp} isTall isActive={activeCardId === FATHERS_DATA.polycarp.id} />
              </div>
            </div>

            <div
              className="col-start-5 row-start-1"
              onMouseEnter={() => setHoveredId(FATHERS_DATA.hermas.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => setFocusedId(FATHERS_DATA.hermas.id)}
            >
              <div className={cardShellClass(FATHERS_DATA.hermas.id)}>
                <Card father={FATHERS_DATA.hermas} isActive={activeCardId === FATHERS_DATA.hermas.id} />
              </div>
            </div>
            <div
              className="col-start-5 row-start-2"
              onMouseEnter={() => setHoveredId(FATHERS_DATA.papias.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => setFocusedId(FATHERS_DATA.papias.id)}
            >
              <div className={cardShellClass(FATHERS_DATA.papias.id)}>
                <Card father={FATHERS_DATA.papias} isActive={activeCardId === FATHERS_DATA.papias.id} />
              </div>
            </div>
          </div>

          {/* Mobile + Tablet: compact 2-column grid with all 7 cards */}
          <div className="grid lg:hidden grid-cols-2 gap-2 sm:gap-3 w-full auto-rows-max pb-6">
            <button type="button" className="col-span-2 min-h-[8.8rem] sm:min-h-[9.8rem] text-left" onClick={() => setFocusedId(FATHERS_DATA.ignatius.id)}>
              <div className={cardShellClass(FATHERS_DATA.ignatius.id, { centerpiece: true })}>
                <Card father={FATHERS_DATA.ignatius} isActive={activeCardId === FATHERS_DATA.ignatius.id} />
              </div>
            </button>
            <button type="button" className="col-span-1 min-h-[6.9rem] sm:min-h-[7.6rem] text-left" onClick={() => setFocusedId(FATHERS_DATA.didache.id)}>
              <div className={cardShellClass(FATHERS_DATA.didache.id)}>
                <Card father={FATHERS_DATA.didache} isActive={activeCardId === FATHERS_DATA.didache.id} />
              </div>
            </button>
            <button type="button" className="col-span-1 min-h-[6.9rem] sm:min-h-[7.6rem] text-left" onClick={() => setFocusedId(FATHERS_DATA.clement.id)}>
              <div className={cardShellClass(FATHERS_DATA.clement.id)}>
                <Card father={FATHERS_DATA.clement} isActive={activeCardId === FATHERS_DATA.clement.id} />
              </div>
            </button>
            <button type="button" className="col-span-1 min-h-[6.9rem] sm:min-h-[7.6rem] text-left" onClick={() => setFocusedId(FATHERS_DATA.polycarp.id)}>
              <div className={cardShellClass(FATHERS_DATA.polycarp.id)}>
                <Card father={FATHERS_DATA.polycarp} isActive={activeCardId === FATHERS_DATA.polycarp.id} />
              </div>
            </button>
            <button type="button" className="col-span-1 min-h-[6.9rem] sm:min-h-[7.6rem] text-left" onClick={() => setFocusedId(FATHERS_DATA.barnabas.id)}>
              <div className={cardShellClass(FATHERS_DATA.barnabas.id)}>
                <Card father={FATHERS_DATA.barnabas} isActive={activeCardId === FATHERS_DATA.barnabas.id} />
              </div>
            </button>
            <button type="button" className="col-span-1 min-h-[6.9rem] sm:min-h-[7.6rem] text-left" onClick={() => setFocusedId(FATHERS_DATA.hermas.id)}>
              <div className={cardShellClass(FATHERS_DATA.hermas.id)}>
                <Card father={FATHERS_DATA.hermas} isActive={activeCardId === FATHERS_DATA.hermas.id} />
              </div>
            </button>
            <button type="button" className="col-span-1 min-h-[6.9rem] sm:min-h-[7.6rem] text-left" onClick={() => setFocusedId(FATHERS_DATA.papias.id)}>
              <div className={cardShellClass(FATHERS_DATA.papias.id)}>
                <Card father={FATHERS_DATA.papias} isActive={activeCardId === FATHERS_DATA.papias.id} />
              </div>
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default App;

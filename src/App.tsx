import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'motion/react';
import { Sun, Cloud, CloudRain, Sparkles, Hand } from 'lucide-react';

const DAQIAN_IMG = "/photos/山大千.png";
const XIAOTUAN_IMG = "/photos/小团团.png";
const LEVEL1_MOUNTAIN_IMG = "/photos/第一关山体.png";
const LEVEL2_CENTER_ROCK_IMG = "/photos/第二关中心大岩石.png";
const LEVEL2_BG_IMG = "/photos/ 第二关：斜着的山体/地形背景.png";
const LEVEL2_BROKEN_ROCK_IMG = "/photos/第二关风化碎石块.png";
const LEVEL3_FALLING_ROCK_IMG = "/photos/第三关坠落岩石.png";
const LEVEL3_SEDIMENTARY_IMG = "/photos/第三关沉积地层.png";
const ENDING_BG_IMG = "/photos/结算背景.png";

const FloatingClouds = React.memo(function FloatingClouds() {
  const clouds = useMemo(() => [...Array(8)].map(() => ({
    width: 300 + Math.random() * 400,
    height: 100 + Math.random() * 150,
    top: `${5 + Math.random() * 50}%`,
    duration: 35 + Math.random() * 40,
    delay: -Math.random() * 40,
    opacity: 0.6 + Math.random() * 0.3
  })), []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {clouds.map((c, i) => (
        <motion.div
           key={i}
           className="absolute bg-white rounded-full"
           style={{
             width: c.width,
             height: c.height,
             top: c.top,
             left: '-50%',
             opacity: c.opacity,
             filter: 'blur(30px)'
           }}
           animate={{ x: ['0vw', '150vw'] }}
           transition={{
             duration: c.duration,
             repeat: Infinity,
             delay: c.delay,
             ease: 'linear'
           }}
        />
      ))}
    </div>
  );
});

const RisingSparks = React.memo(function RisingSparks({ color }: { color: string }) {
  const sparks = useMemo(() => [...Array(20)].map(() => ({
    left: `${Math.random() * 100}%`,
    duration: 5 + Math.random() * 5,
    delay: Math.random() * 5,
    xAmp: (Math.random() - 0.5) * 50
  })), []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {sparks.map((s, i) => (
        <motion.div
          key={i}
          className={`absolute w-1 h-1 md:w-2 md:h-2 rounded-full blur-[1px] ${color}`}
          style={{ left: s.left, bottom: '-5%' }}
          animate={{ y: ['0vh', '-100vh'], opacity: [0, 1, 0], x: [0, s.xAmp] }}
          transition={{
            duration: s.duration,
            repeat: Infinity,
            delay: s.delay,
            ease: 'linear'
          }}
        />
      ))}
    </div>
  );
});

const RisingBubbles = React.memo(function RisingBubbles() {
  const bubbles = useMemo(() => [...Array(25)].map(() => ({
    left: `${Math.random() * 100}%`,
    width: `${4 + Math.random() * 10}px`, 
    height: `${4 + Math.random() * 10}px`,
    duration: 8 + Math.random() * 6,
    delay: -Math.random() * 5,
    xAmp: (Math.random() - 0.5) * 100
  })), []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {bubbles.map((b, i) => (
        <motion.div
          key={i}
          className="absolute border border-white/30 rounded-full"
          style={{ 
            left: b.left, 
            bottom: '-10%', 
            width: b.width, 
            height: b.height 
          }}
          animate={{ y: ['0vh', '-120vh'], x: [0, b.xAmp] }}
          transition={{
            duration: b.duration,
            repeat: Infinity,
            delay: b.delay,
            ease: 'linear'
          }}
        />
      ))}
    </div>
  );
});

const SvgFilters = React.memo(() => (
  <svg width="0" height="0" className="absolute pointer-events-none">
    <defs>
      <filter id="rock-texture" x="-20%" y="-20%" width="140%" height="140%">
        <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="3" result="noise" />
        <feColorMatrix type="matrix" values="1 0 0 0 0  0 0.9 0 0 0  0 0.8 0 0 0  0 0 0 0.25 0" in="noise" result="coloredNoise" />
        <feComposite operator="in" in="coloredNoise" in2="SourceGraphic" result="texture" />
        <feBlend mode="multiply" in="texture" in2="SourceGraphic" />
      </filter>
      <filter id="sand-texture" x="-20%" y="-20%" width="140%" height="140%">
        <feTurbulence type="fractalNoise" baseFrequency="0.1" numOctaves="2" result="noise" />
        <feColorMatrix type="matrix" values="1 0 0 0 0  0 0.9 0 0 0  0 0.8 0 0 0  0 0 0 0.2 0" in="noise" result="coloredNoise" />
        <feComposite operator="in" in="coloredNoise" in2="SourceGraphic" result="texture" />
        <feBlend mode="multiply" in="texture" in2="SourceGraphic" />
      </filter>
      <filter id="clay-texture" x="-20%" y="-20%" width="140%" height="140%">
        <feTurbulence type="fractalNoise" baseFrequency="0.015" numOctaves="4" result="noise" />
        <feColorMatrix type="matrix" values="1 0 0 0 0  0 0.9 0 0 0  0 0.8 0 0 0  0 0 0 0.15 0" in="noise" result="coloredNoise" />
        <feComposite operator="in" in="coloredNoise" in2="SourceGraphic" result="texture" />
        <feBlend mode="multiply" in="texture" in2="SourceGraphic" />
      </filter>
    </defs>
  </svg>
));

export default function App() {
  const [level, setLevel] = useState(0);

  return (
    <div className="w-full h-screen bg-earth flex items-center justify-center overflow-hidden font-sans select-none text-text-dark">
      <SvgFilters />
      <div className="relative w-full h-full bg-gradient-to-b from-[#A8DADC] via-[#F1FAEE] to-earth overflow-hidden shadow-2xl">
        <AnimatePresence mode="wait">
          {level === 0 && <Intro key="intro" onStart={() => setLevel(1)} />}
          {level === 1 && <Level1 key="l1" onComplete={() => setLevel(2)} />}
          {level === 2 && <Level2 key="l2" onComplete={() => setLevel(3)} />}
          {level === 3 && <Level3 key="l3" onComplete={() => setLevel(4)} />}
          {level === 4 && <Outro key="outro" onRestart={() => setLevel(1)} />}
        </AnimatePresence>
      </div>
    </div>
  );
}

function Intro({ onStart }: { onStart: () => void, key?: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} 
      className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-[#8ECAE6] via-[#B9D0DF] to-[#E9FCF9] overflow-hidden"
    >
      {/* Distant background layer */}
      <div className="absolute bottom-0 w-full h-[50vh] opacity-40 pointer-events-none scale-110">
         <img src={LEVEL1_MOUNTAIN_IMG} className="w-full h-full object-cover origin-bottom blur-sm" style={{ maskImage: 'linear-gradient(to top, black, transparent)', WebkitMaskImage: 'linear-gradient(to top, black, transparent)' }} draggable={false} />
      </div>

      <FloatingClouds />
      <RisingSparks color="bg-white/60" />
      
      {/* Decorative light burst behind title */}
      <div className="absolute top-[20%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/40 rounded-full blur-[100px] pointer-events-none" />

      <motion.div initial={{ y: -50, opacity: 0, scale: 0.9 }} animate={{ y: 0, opacity: 1, scale: 1 }} transition={{ delay: 0.2, type: 'spring' }} className="z-20 text-center mt-8 mb-12 relative">
        <h1 className="text-6xl md:text-8xl font-black tracking-wider mb-6 relative">
          <span className="absolute -inset-1 blur-sm text-white/80">大地重塑大挑战</span>
          <span className="relative text-transparent bg-clip-text bg-gradient-to-b from-[#C47D5E] to-[#634232] drop-shadow-[0_6px_6px_rgba(0,0,0,0.15)]">大地重塑大挑战</span>
        </h1>
        <div className="inline-block px-8 py-3 bg-white/80 backdrop-blur-md rounded-full shadow-lg border-2 border-white">
          <p className="text-xl md:text-2xl text-stone font-bold tracking-wider text-[#634232]">体验内力与外力的神奇地质循环</p>
        </div>
      </motion.div>

      <div className="relative flex justify-center items-end h-[35vh] md:h-[40vh] w-full max-w-2xl mb-12 z-20">
        {/* Glow floor under characters */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[120%] h-32 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.7)_0%,transparent_70%)] blur-md pointer-events-none" />
        
        <div className="flex gap-4 md:gap-8 pb-8 relative z-10 w-full justify-center">
          <motion.img 
            animate={{ y: [0, -20, 0], rotate: [0, -2, 2, 0] }} transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut' }}
            src={DAQIAN_IMG} className="w-56 md:w-72 h-auto object-contain drop-shadow-2xl z-20" alt="山大千" draggable={false}
          />
          <motion.img 
            animate={{ y: [0, -15, 0], rotate: [0, 4, -2, 0] }} transition={{ repeat: Infinity, duration: 3.8, ease: 'easeInOut', delay: 0.5 }}
            src={XIAOTUAN_IMG} className="w-40 md:w-56 h-auto object-contain drop-shadow-2xl z-10 -ml-12 md:-ml-16 mt-12" alt="小团团" draggable={false}
          />
        </div>
      </div>

      <motion.button 
        initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.6, type: 'spring' }}
        whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
        onClick={onStart}
        className="z-20 px-16 py-5 bg-gradient-to-b from-[#E2A66D] to-[#B98B5C] text-white font-black text-3xl rounded-full shadow-[0_8px_0_#7C5B39,0_15px_30px_rgba(0,0,0,0.3)] active:shadow-[0_0px_0_#7C5B39,0_5px_10px_rgba(0,0,0,0.3)] active:translate-y-2 transition-all relative overflow-hidden ring-4 ring-white/50 group"
      >
        <span className="relative z-10 flex items-center gap-3 drop-shadow-md">
          开始挑战
        </span>
        <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/40 to-transparent rounded-full" />
      </motion.button>
    </motion.div>
  );
}

function Level1({ onComplete }: { onComplete: () => void, key?: string }) {
  const [leftX, setLeftX] = useState(0);
  const [rightX, setRightX] = useState(0);
  const [pinchCount, setPinchCount] = useState(0);
  const [canPinch, setCanPinch] = useState(true);
  const [pinched, setPinched] = useState(false);

  const activeDrag = Math.max(leftX, -rightX);
  const currentSqueezeProgress = Math.min(1, Math.max(0, activeDrag / 150));
  const totalProgress = pinched ? 1 : (pinchCount + (canPinch ? currentSqueezeProgress : 0)) / 3;

  useEffect(() => {
    if (activeDrag > 100 && canPinch) {
      setCanPinch(false);
      setPinchCount(prev => {
        const next = Math.min(prev + 1, 3);
        if (next >= 3) {
          setPinched(true);
        }
        return next;
      });
    } else if (activeDrag < 20 && !canPinch && !pinched) {
      setCanPinch(true); // reset allows next squeeze
    }
  }, [activeDrag, canPinch, pinched]);

  const stoneQY = 200 - totalProgress * 250;
  const clayQY = 250 - totalProgress * 200;
  const sandQY = 300 - totalProgress * 150;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 flex flex-col">
      <FloatingClouds />
      <RisingSparks color="bg-[#E9C46A]/50" />
      <svg className="absolute bottom-0 w-full h-[60%] pointer-events-none" viewBox="0 0 1000 400" preserveAspectRatio="none">
        <motion.path
          d={`M 0 400 L 0 200 Q 500 ${pinched ? -50 : stoneQY} 1000 200 L 1000 400 Z`}
          fill="var(--color-layer-stone)"
          filter="url(#rock-texture)"
          transition={pinched ? { duration: 1.5, type: "spring", bounce: 0.4 } : { duration: 0 }}
        />
        <motion.path
          d={`M 0 400 L 0 250 Q 500 ${pinched ? 50 : clayQY} 1000 250 L 1000 400 Z`}
          fill="var(--color-layer-clay)"
          filter="url(#clay-texture)"
          transition={pinched ? { duration: 1.5, type: "spring", bounce: 0.4 } : { duration: 0 }}
        />
        <motion.path
          d={`M 0 400 L 0 300 Q 500 ${pinched ? 150 : sandQY} 1000 300 L 1000 400 Z`}
          fill="var(--color-layer-sand)"
          filter="url(#sand-texture)"
          transition={pinched ? { duration: 1.5, type: "spring", bounce: 0.4 } : { duration: 0 }}
        />
      </svg>

      <motion.img 
        src={DAQIAN_IMG} 
        className="absolute left-4 bottom-4 md:left-10 md:bottom-10 w-40 h-40 md:w-48 md:h-48 object-contain z-10 drop-shadow-2xl"
        animate={{ y: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        draggable={false}
      />

      {pinched && (
        <motion.div 
          initial={{ opacity: 0, y: 20, scale: 0.8 }} animate={{ opacity: 1, y: 0, scale: 1 }}
          className="absolute top-1/4 left-1/2 -translate-x-1/2 bg-ui-white p-6 rounded-2xl shadow-xl border-4 border-layer-stone max-w-md text-center z-20"
        >
          <p className="text-xl font-bold text-layer-stone mb-6">嘿嘿，看我的‘褶皱成山’魔法！这就是大山最初的样子！</p>
          <button onClick={onComplete} className="px-8 py-3 bg-accent-green text-white rounded-full font-black text-lg hover:opacity-90 shadow-lg active:scale-95 transition-transform">下一关</button>
        </motion.div>
      )}

      {!pinched && (
        <>
          <div className="absolute top-10 left-1/2 -translate-x-1/2 bg-ui-white/90 backdrop-blur-sm px-8 py-3 rounded-full font-black text-xl text-layer-stone shadow-xl border-2 border-layer-sand z-30 text-center whitespace-nowrap">
            向中间拖动双手，挤压地层！(需挤压3次)
            <div className="mt-2 text-mountain">进度：{pinchCount} / 3</div>
          </div>
          <div className="absolute inset-0 flex items-center justify-between px-10 md:px-24 z-20 pointer-events-none">
            <motion.div 
              drag="x" dragConstraints={{ left: 0, right: 150 }} dragElastic={0.1} dragMomentum={false}
              onDrag={(e, info) => setLeftX(info.offset.x)}
              onDragEnd={() => setLeftX(0)}
              animate={{ x: activeDrag }}
              className="w-20 h-20 md:w-24 md:h-24 bg-ui-white rounded-full flex items-center justify-center pointer-events-auto cursor-grab active:cursor-grabbing shadow-xl backdrop-blur-sm border-4 border-layer-stone"
            >
              <Hand className="w-10 h-10 text-layer-stone" />
            </motion.div>

            <motion.div 
              drag="x" dragConstraints={{ left: -150, right: 0 }} dragElastic={0.1} dragMomentum={false}
              onDrag={(e, info) => setRightX(info.offset.x)}
              onDragEnd={() => setRightX(0)}
              animate={{ x: -activeDrag }}
              className="w-20 h-20 md:w-24 md:h-24 bg-ui-white rounded-full flex items-center justify-center pointer-events-auto cursor-grab active:cursor-grabbing shadow-xl backdrop-blur-sm border-4 border-layer-stone"
            >
              <Hand className="w-10 h-10 text-layer-stone scale-x-[-1]" />
            </motion.div>
          </div>
        </>
      )}
    </motion.div>
  );
}

function Level2({ onComplete }: { onComplete: () => void, key?: string }) {
  const [step, setStep] = useState(0);
  const [activeEffect, setActiveEffect] = useState<'sun' | 'wind' | 'rain' | null>(null);
  const rockRef = useRef<HTMLDivElement>(null);

  const windStreaks = useMemo(() => [...Array(20)].map(() => ({
    top: `${15 + Math.random() * 70}%`,
    width: `${20 + Math.random() * 40}%`,
    duration: 0.8 + Math.random() * 0.5,
    delay: Math.random() * 0.8
  })), []);

  const rainDrops = useMemo(() => [...Array(60)].map(() => ({
    left: `${Math.random() * 100}%`,
    duration: 0.5 + Math.random() * 0.3,
    delay: Math.random() * 0.5,
    h: `${20 + Math.random() * 60}px`
  })), []);

  const checkDrop = (e: any, info: any, targetStep: number) => {
    if (step !== targetStep || activeEffect || !rockRef.current) return;
    const rock = rockRef.current.getBoundingClientRect();
    const { point } = info;
    // Expanded hit area
    if (point.x > rock.left - 80 && point.x < rock.right + 80 && point.y > rock.top - 80 && point.y < rock.bottom + 80) {
      if (targetStep === 0) setActiveEffect('sun');
      if (targetStep === 1) setActiveEffect('wind');
      if (targetStep === 2) setActiveEffect('rain');
    }
  };

  useEffect(() => {
    if (activeEffect) {
      const timer = setTimeout(() => {
        setActiveEffect(null);
        setStep(s => s + 1);
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [activeEffect]);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 overflow-hidden bg-gradient-to-b from-[#8ECAE6] to-[#E9FCF9]">
      <FloatingClouds />
      
      <motion.div className="absolute inset-0 z-0 pointer-events-none scale-105 transform origin-center">
         <img src={LEVEL2_BG_IMG} className="w-full h-full object-cover object-center" draggable={false} />
      </motion.div>

      {activeEffect === 'sun' && (
        <motion.div 
          className="absolute z-20 flex flex-col items-center pointer-events-none"
          style={{ left: '30%', top: '25%', x: '-50%', y: '-50%' }}
          initial={{ opacity: 0, scale: 0.8, y: '-70%' }}
          animate={{ opacity: 1, scale: 1, y: '-50%' }}
          exit={{ opacity: 0, scale: 0.8 }}
        >
          <Sun className="w-24 h-24 md:w-32 md:h-32 text-[#FDE047] animate-[spin_10s_linear_infinite]" />
          <motion.div 
            className="w-48 h-64 md:w-64 md:h-80 -mt-4 origin-top"
            style={{
              background: 'linear-gradient(to bottom, rgba(253,224,71,0.6), rgba(253,224,71,0))',
              clipPath: 'polygon(50% 0, 100% 100%, 0 100%)'
            }}
            animate={{ opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
      )}

      {activeEffect === 'wind' && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-20">
          {windStreaks.map((w, i) => (
            <motion.div
              key={i} className="absolute h-1 md:h-2 bg-white/70 rounded-full"
              style={{ top: w.top, left: '-30%', width: w.width }}
              animate={{ x: ['0vw', '150vw'] }}
              transition={{ duration: w.duration, repeat: Infinity, ease: 'linear', delay: w.delay }}
            />
          ))}
        </div>
      )}

      {activeEffect === 'rain' && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-20">
          {rainDrops.map((r, i) => (
            <motion.div
              key={i} className="absolute w-[2px] md:w-1 bg-[#457B9D]/80 rounded-full"
              style={{ top: '-10%', left: r.left }}
              animate={{ y: ['0vh', '120vh'] }}
              transition={{ duration: r.duration, repeat: Infinity, ease: 'linear', delay: r.delay }}
            >
              <div style={{ height: r.h }} />
            </motion.div>
          ))}
        </div>
      )}

      <motion.div 
        ref={rockRef}
        className="absolute z-10 w-32 h-32 md:w-48 md:h-48 origin-center"
        style={{ left: '30%', top: '45%', x: '-50%', y: '-50%' }}
        animate={
          step < 3 
            ? { 
                rotate: activeEffect === 'wind' ? [-5, 5, -5, 5, 0] : 0, 
                y: activeEffect === 'rain' ? ['-50%', '-48%', '-50%'] : '-50%',
                transition: { duration: 0.5, repeat: activeEffect ? Infinity : 0 } 
              }
            : { x: '100vw', y: '50vh', rotate: 720, scale: 0.5, transition: { duration: 1.5, ease: "easeIn" } }
        }
        onAnimationComplete={() => {
          if (step === 3) setTimeout(() => setStep(4), 100);
        }}
      >
        {step < 4 && (
          <div className="relative w-full h-full flex items-center justify-center">
            <img src={LEVEL2_CENTER_ROCK_IMG} className="absolute inset-0 w-[120%] h-[120%] -left-[10%] -top-[10%] max-w-none object-contain drop-shadow-2xl" draggable={false} />
            {step >= 1 && (
              <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full overflow-visible z-10 pointer-events-none">
                <motion.path 
                  initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1 }}
                  d="M 30 15 L 45 40 L 40 60 L 55 80" stroke="#E2E8F0" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" 
                />
              </svg>
            )}
            {step >= 2 && (
              <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full overflow-visible z-10 pointer-events-none">
                <motion.path 
                  initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1 }}
                  d="M 60 10 L 55 35 L 75 55 L 65 75" stroke="#E2E8F0" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" 
                />
              </svg>
            )}
          </div>
        )}
      </motion.div>

      {step >= 4 && (
        <motion.div 
          initial={{ scale: 0, y: -100, x: '-50%' }} animate={{ scale: 1, y: 0, x: '-50%' }} transition={{ type: 'spring', bounce: 0.5 }}
          className="absolute top-1/4 left-1/2 z-20 flex flex-col items-center"
        >
          <div className="flex justify-center mt-4 mb-2">
            <motion.img 
              src={LEVEL2_BROKEN_ROCK_IMG}
              animate={{ y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="w-48 h-48 md:w-64 md:h-64 shadow-transparent drop-shadow-xl object-contain object-center"
              draggable={false}
            />
          </div>
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
            className="bg-ui-white p-6 md:p-8 rounded-3xl shadow-2xl border-4 border-[#457B9D] mt-8 text-center max-w-sm w-[90vw]"
          >
            <p className="text-xl md:text-2xl font-black text-[#457B9D] mb-6">叮！在小团团的风雨魔法下，原本坚固的岩石变成了碎屑！</p>
            <button onClick={onComplete} className="w-full py-4 bg-[#457B9D] text-white rounded-full font-black text-xl hover:opacity-90 shadow-lg active:scale-95 transition-transform">下一关</button>
          </motion.div>
        </motion.div>
      )}

      {step < 3 && (
        <>
          <motion.img 
            animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
            src={XIAOTUAN_IMG} 
            className="absolute left-[5%] md:left-[10%] top-[10%] md:top-[12%] w-40 h-40 md:w-56 md:h-56 object-contain drop-shadow-2xl z-10" 
            draggable={false} 
          />
          <div className="absolute right-4 md:right-10 top-1/2 -translate-y-1/2 flex flex-col gap-4 md:gap-6 bg-ui-white/80 p-3 md:p-4 rounded-3xl backdrop-blur-md border-2 border-layer-sand shadow-xl z-30">
            <ToolIcon icon={Sun} color="text-[#E9C46A]" active={step === 0 && !activeEffect} isAnimating={activeEffect === 'sun'} onDragEnd={(e: any, i: any) => checkDrop(e, i, 0)} />
            <ToolIcon icon={Cloud} color="text-mountain" active={step === 1 && !activeEffect} isAnimating={activeEffect === 'wind'} onDragEnd={(e: any, i: any) => checkDrop(e, i, 1)} />
            <ToolIcon icon={CloudRain} color="text-[#457B9D]" active={step === 2 && !activeEffect} isAnimating={activeEffect === 'rain'} onDragEnd={(e: any, i: any) => checkDrop(e, i, 2)} />
          </div>
        </>
      )}

      {step < 3 && !activeEffect && (
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="absolute top-10 left-1/2 -translate-x-1/2 bg-ui-white/90 backdrop-blur-sm px-6 md:px-10 py-3 md:py-4 rounded-full font-black text-lg md:text-xl text-layer-stone shadow-xl border-2 border-layer-sand whitespace-nowrap z-20">
          {step === 0 ? "1. 拖动太阳到石头上（物理风化）" :
           step === 1 ? "2. 拖动云朵到石头上（机械破碎）" :
           "3. 拖动雨滴到石头上（侵蚀与搬运）"}
        </motion.div>
      )}
      {activeEffect && (
        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="absolute top-1/4 left-1/2 -translate-x-1/2 bg-layer-stone text-white px-8 py-4 rounded-3xl font-black text-2xl shadow-2xl border-4 border-layer-fossil whitespace-nowrap z-30">
          {activeEffect === 'sun' ? "烈日暴晒！受热膨胀产生裂缝..." :
           activeEffect === 'wind' ? "狂风呼啸！风沙让裂缝变大..." :
           "暴雨冲刷！雨水带走碎屑，开始滚落..."}
        </motion.div>
      )}
    </motion.div>
  );
}

function ToolIcon({ icon: Icon, color, active, isAnimating, onDragEnd }: any) {
  return (
    <motion.div
      drag={active}
      dragSnapToOrigin
      onDragEnd={onDragEnd}
      className={`w-16 h-16 md:w-20 md:h-20 rounded-full bg-white flex items-center justify-center shadow-lg border-4 ${isAnimating ? 'border-layer-fossil scale-110 shadow-accent-green/50 opacity-50' : active ? 'border-accent-green cursor-grab active:cursor-grabbing z-50' : 'border-gray-200 opacity-40 grayscale'} transition-colors duration-300`}
      whileDrag={{ scale: 1.2, rotate: 10 }}
      whileHover={active ? { scale: 1.1 } : {}}
    >
      <Icon className={`w-8 h-8 md:w-10 md:h-10 pointer-events-none ${color} ${isAnimating ? 'animate-pulse' : ''}`} />
    </motion.div>
  );
}

const LAYER_COLORS = [
  { color: 'var(--color-layer-sand)', label: '碎屑岩层' },
  { color: 'var(--color-layer-clay)', label: '砂质沉积' },
  { color: 'var(--color-layer-stone)', label: '粘土沉积' },
  { color: 'var(--color-layer-fossil)', label: '含化石岩层' },
  { color: 'var(--color-mountain)', label: '基岩' }
];

function Level3({ onComplete }: { onComplete: () => void, key?: string }) {
  const [score, setScore] = useState(0);
  const [blocks, setBlocks] = useState<any[]>([]);
  const [layers, setLayers] = useState<any[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const playerX = useMotionValue(50);
  const playerXLeft = useTransform(playerX, v => `${v}%`);
  const requestRef = useRef<number>();
  const lastSpawnRef = useRef(0);
  const catcherRef = useRef<HTMLDivElement>(null);
  const isGameOver = score >= 5;

  useEffect(() => {
    if (isGameOver) return;

    const update = (time: number) => {
      if (time - lastSpawnRef.current > 1200) {
        setBlocks(prev => [...prev, {
          id: Math.random().toString(),
          x: 10 + Math.random() * 80,
          y: -10,
          type: Math.random() > 0.8 ? 'fossil' : 'rock'
        }]);
        lastSpawnRef.current = time;
      }

      setBlocks(prev => {
        let newBlocks: any[] = [];
        let caught = 0;
        const currentPx = playerX.get();

        let catchY = 85; 
        if (catcherRef.current) {
          const rect = catcherRef.current.getBoundingClientRect();
          catchY = ((rect.top + rect.height/2) / window.innerHeight) * 100;
        }

        prev.forEach(b => {
          const newY = b.y + 0.8;
          if (newY > catchY - 8 && newY < catchY + 8 && Math.abs(b.x - currentPx) < 15) {
            caught++;
          } else if (newY < 110) {
            newBlocks.push({ ...b, y: newY });
          }
        });

        if (caught > 0) {
          setScore(s => {
            const newScore = s + caught;
            if (newScore <= 5) {
              setLayers(l => [...l, { id: Math.random(), color: LAYER_COLORS[(newScore - 1) % 5].color, label: LAYER_COLORS[(newScore - 1) % 5].label }]);
            }
            return newScore;
          });
        }

        return newBlocks;
      });

      requestRef.current = requestAnimationFrame(update);
    };

    requestRef.current = requestAnimationFrame(update);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [isGameOver, playerX]);

  const handlePointerMove = (e: any) => {
    if (!containerRef.current || isGameOver) return;
    const rect = containerRef.current.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const x = clientX - rect.left;
    const percentage = (x / rect.width) * 100;
    playerX.set(Math.max(10, Math.min(90, percentage)));
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} 
      className="absolute inset-0 overflow-hidden touch-none bg-gradient-to-b from-[#A8DADC]/40 to-[#457B9D]/30" 
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onTouchMove={handlePointerMove}
    >
      <FloatingClouds />
      <RisingBubbles />
      
      <div className="absolute top-10 left-1/2 -translate-x-1/2 bg-ui-white px-8 py-3 rounded-full font-black text-xl text-layer-stone shadow-md border-2 border-layer-sand z-30 text-center">
        左右滑动控制云朵小团团，接住掉落的碎石！（沉积作用）
        <div className="mt-2 text-layer-fossil">进度：{Math.min(score, 5)} / 5</div>
      </div>

      {blocks.map(b => (
        <div 
          key={b.id} 
          className="absolute w-16 h-16 flex items-center justify-center"
          style={{ 
            left: `calc(${b.x}%)`, 
            top: `${b.y}%`,
            transform: 'translate(-50%, -50%)'
          }}
        >
          <img src={LEVEL3_FALLING_ROCK_IMG} className="absolute inset-0 w-full h-full object-contain drop-shadow-md" alt="rock" draggable={false} />
          {b.type === 'fossil' && <Sparkles className="w-8 h-8 text-white z-10" />}
        </div>
      ))}

      <div className="absolute inset-x-0 bottom-0 pointer-events-none flex flex-col-reverse justify-start z-10 overflow-hidden">
        {[
          { color: '#E8C39E', path: 'M0,30 Q200,10 400,25 T800,20 T1200,25 L1200,100 L0,100 Z' },
          { color: '#BA8D68', path: 'M0,20 Q150,40 350,15 T750,30 T1200,20 L1200,100 L0,100 Z' },
          { color: '#889880', path: 'M0,25 Q250,5 500,30 T900,15 T1200,35 L1200,100 L0,100 Z' },
          { color: '#9B7E71', path: 'M0,15 Q200,35 450,10 T850,25 T1200,10 L1200,100 L0,100 Z' },
          { color: '#6A6863', path: 'M0,35 Q150,15 300,40 T700,20 T1200,30 L1200,100 L0,100 Z' }
        ].map((layer, i) => (
          <motion.div
            key={i}
            className="w-full relative origin-bottom"
            style={{ height: '14vh', marginBottom: i === 0 ? '-2vh' : '-6vh' }}
            initial={{ opacity: 0, y: 50, scaleY: 0 }}
            animate={{ opacity: score > i ? 1 : 0, y: score > i ? 0 : 50, scaleY: score > i ? 1 : 0 }}
            transition={{ type: 'spring', bounce: 0.3, duration: 0.8 }}
          >
            <svg viewBox="0 0 1200 100" preserveAspectRatio="none" className="w-[110%] -ml-[5%] h-[120%] drop-shadow-[0_-6px_8px_rgba(0,0,0,0.3)]">
              <defs>
                <pattern id={`tex-${i}`} width="60" height="60" patternUnits="userSpaceOnUse">
                  <circle cx="10" cy="10" r="3" fill="rgba(0,0,0,0.08)" />
                  <circle cx="40" cy="20" r="2" fill="rgba(0,0,0,0.06)" />
                  <circle cx="20" cy="45" r="4" fill="rgba(255,255,255,0.12)" />
                  <circle cx="50" cy="50" r="2.5" fill="rgba(0,0,0,0.07)" />
                  <path d="M5,35 Q15,25 25,35" stroke="rgba(0,0,0,0.05)" strokeWidth="2" fill="none" />
                </pattern>
              </defs>
              <path d={layer.path} fill={layer.color} />
              <path d={layer.path} fill={`url(#tex-${i})`} />
              <path d={layer.path} fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="5" />
              <path d={layer.path} fill="none" stroke="rgba(0,0,0,0.2)" strokeWidth="3" transform="translate(0, 3)" />
            </svg>
          </motion.div>
        ))}
      </div>

      <motion.div 
        className="absolute w-full pointer-events-none z-20"
        animate={{ 
           bottom: score === 0 ? '5vh' : `${8 * score + 6}vh`
        }}
        transition={{ type: 'spring', bounce: 0.4, duration: 0.8 }}
        style={{ height: '0', overflow: 'visible' }}
      >
        <motion.div
          ref={catcherRef}
          className="absolute bottom-0 flex flex-col items-center justify-end origin-bottom"
          style={{ left: playerXLeft, transform: 'translateX(-50%)' }}
        >
          <motion.img 
            animate={{ y: [0, -6, 0], scaleY: [1, 0.96, 1] }} 
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
            src={XIAOTUAN_IMG} className="w-32 h-32 md:w-44 md:h-44 object-contain drop-shadow-[0_15px_15px_rgba(0,0,0,0.3)] z-10" draggable={false} 
          />
          <motion.div 
            animate={{ scale: [1, 0.85, 1], opacity: [0.6, 0.3, 0.6] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
            className="w-20 md:w-28 h-4 bg-black/30 blur-md rounded-[100%] absolute bottom-[4px] z-0" 
          />
        </motion.div>
      </motion.div>

      {isGameOver && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-ui-white p-8 rounded-3xl shadow-xl border-4 border-accent-green text-center z-50"
        >
          <h2 className="text-3xl font-black text-layer-stone mb-4">地层堆叠完成！</h2>
          <p className="text-lg text-text-dark mb-8 font-medium">碎石经过沉积作用，形成了厚实的沉积岩层。</p>
          <button onClick={onComplete} className="px-10 py-4 bg-accent-green text-white rounded-full font-black text-xl hover:opacity-90 shadow-lg active:scale-95 transition-transform">查看结局</button>
        </motion.div>
      )}
    </motion.div>
  );
}

function Outro({ onRestart }: { onRestart: () => void, key?: string }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0 bg-earth/80 backdrop-blur-sm flex items-center justify-center p-8 overflow-hidden">
      <FloatingClouds />
      <RisingSparks color="bg-white/30" />
      <div className="relative w-full max-w-4xl h-full rounded-3xl overflow-hidden shadow-2xl border-4 border-layer-stone flex flex-col items-center justify-center">
        
        <div className="absolute inset-0 z-0">
          <img src={ENDING_BG_IMG} className="w-full h-full object-cover" draggable={false} />
        </div>

        <div className="absolute bottom-24 flex items-end justify-center gap-8 md:gap-12 w-full z-10">
          <motion.img 
            animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
            src={DAQIAN_IMG} className="w-56 h-56 md:w-72 md:h-72 object-contain drop-shadow-2xl" draggable={false} 
          />
          <motion.img 
            animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 3, ease: "easeInOut", delay: 0.5 }}
            src={XIAOTUAN_IMG} className="w-48 h-48 md:w-56 md:h-56 object-contain drop-shadow-2xl" draggable={false} 
          />
        </div>

        <div className="absolute top-12 flex flex-col items-center z-20 w-full px-8">
          <div className="bg-layer-fossil text-white px-8 py-3 rounded-full font-black text-3xl shadow-md border-2 border-ui-white mb-6 flex items-center gap-3">
            <Sparkles className="w-8 h-8 text-[#FFD166]" /> 大地重塑成功勋章 <Sparkles className="w-8 h-8 text-[#FFD166]" />
          </div>
          <div className="bg-ui-white p-8 rounded-2xl shadow-lg border-4 border-layer-stone max-w-2xl text-center">
            <p className="text-2xl font-bold text-layer-stone leading-relaxed">
              “看！碎掉的石块重新铺成了地层。只要我的‘挤压魔法’再次降临，这里又会长出更高的大山！”
            </p>
          </div>
        </div>

        <button 
          onClick={onRestart}
          className="absolute bottom-8 right-8 px-8 py-4 bg-ui-white text-layer-stone rounded-full font-black text-xl shadow-lg hover:bg-white border-2 border-layer-stone z-30 active:scale-95 transition-transform"
        >
          再玩一次
        </button>
      </div>
    </motion.div>
  );
}


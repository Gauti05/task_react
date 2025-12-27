import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowRight, CheckCircle, Zap, Shield, Globe, Terminal, Sparkles, Code, Cpu } from 'lucide-react';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');

  const navigate = (page) => {
    setCurrentPage(page);
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const BackgroundDecor = () => (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:40px_40px] md:bg-[size:60px_60px]" />
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.05, 0.15, 0.05] }}
        transition={{ duration: 15, repeat: Infinity }}
        className="absolute -top-[10%] -right-[10%] w-[300px] md:w-[800px] h-[300px] md:h-[800px] bg-purple-600 rounded-full blur-[80px] md:blur-[140px]" 
      />
    </div>
  );

  const HomePage = () => (
    <motion.header 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="relative pt-24 md:pt-48 pb-10 md:pb-20 px-6 max-w-7xl mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-center">
      
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}>
          <div className="flex items-center gap-2 px-3 py-1 mb-6 border border-purple-500/20 rounded-full bg-purple-500/5 w-fit">
            <Sparkles size={14} className="text-purple-400" />
            <span className="text-[10px] font-bold text-purple-400 uppercase tracking-widest">v2.0 Beta</span>
          </div>
          <h1 className="text-5xl md:text-9xl font-black tracking-tighter mb-6 md:mb-8 leading-none italic uppercase">
            Code <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-orange-500">Fast.</span>
          </h1>
          <p className="text-slate-400 text-base md:text-xl max-w-md mb-8 md:mb-10 leading-relaxed font-light">
            Stop building from scratch. Use high-performance React components designed for Figma experts.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="bg-white text-black px-8 md:px-10 py-4 rounded-2xl font-black uppercase italic flex items-center justify-center gap-2 group text-sm md:text-base">
              Get Started <ArrowRight size={18} />
            </motion.button>
          </div>
        </motion.div>

       
        <div className="relative mt-10 lg:mt-0">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.4 }}
            className="relative z-10 rounded-3xl md:rounded-[2.5rem] border border-white/10 bg-slate-950/50 backdrop-blur-3xl p-2 md:p-3 shadow-2xl"
          >
            <img src="https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&w=1000&q=80" className="rounded-2xl md:rounded-[2rem] opacity-90 w-full" alt="Main UI" />
          <motion.div 
              animate={{ y: [0, -10, 0] }} transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-6 -right-4 md:-top-10 md:-right-10 p-4 md:p-6 bg-slate-900/90 backdrop-blur-md rounded-2xl border border-white/10 shadow-xl hidden sm:block"
            >
              <Terminal className="text-purple-400 mb-2" size={20} />
              <div className="w-12 md:w-20 h-1.5 bg-purple-500/20 rounded-full" />
            </motion.div>
          </motion.div> 
          <div className="absolute inset-0 bg-purple-600/20 blur-[60px] md:blur-[100px] -z-10 rounded-full" />
        </div>
      </div>

      
      <div className="mt-20 md:mt-32 pt-10 border-t border-white/5 flex flex-wrap justify-center md:justify-between items-center gap-8 md:gap-10 opacity-30">
        {['Google', 'Netflix', 'Meta', 'Vercel'].map(brand => (
          <span key={brand} className="text-lg md:text-2xl font-bold tracking-widest uppercase italic">{brand}</span>
        ))}
      </div>
    </motion.header>
  );


  const PricingPage = () => (
    <motion.section initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="pt-24 md:pt-40 pb-20 px-6 max-w-7xl mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-12 md:mb-20">
        <h2 className="text-4xl md:text-6xl font-black italic uppercase tracking-tighter mb-4">Pricing</h2>
        <p className="text-slate-400 text-sm md:text-base">Scale from zero to hero effortlessly.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {[
          { name: 'Starter', price: '$0', list: ['1 Project', 'Core Library'] },
          { name: 'Pro', price: '$49', list: ['Unlimited', 'Priority Support'], popular: true },
          { name: 'Enterprise', price: 'Custom', list: ['SLA', 'Dedicated Eng'] }
        ].map((tier) => (
          <div key={tier.name} className={`p-8 md:p-10 rounded-3xl border ${tier.popular ? 'border-purple-500 bg-purple-500/5' : 'border-white/5 bg-white/[0.02]'}`}>
            <h3 className="text-lg font-bold mb-2 uppercase italic">{tier.name}</h3>
            <div className="text-4xl md:text-5xl font-black mb-8 italic">{tier.price}</div>
            <ul className="space-y-4 mb-10 text-slate-400 text-sm">
              {tier.list.map(f => <li key={f} className="flex gap-2"><CheckCircle size={16} className="text-purple-500" /> {f}</li>)}
            </ul>
            <button className={`w-full py-4 rounded-xl font-black uppercase italic text-xs ${tier.popular ? 'bg-purple-600' : 'bg-white text-black'}`}>Select Plan</button>
          </div>
        ))}
      </div>
    </motion.section>
  );

  return (
    <div className="min-h-screen bg-[#020202] text-white selection:bg-purple-500/30 font-sans overflow-x-hidden">
      <BackgroundDecor />
      
     
      <nav className="fixed w-full top-0 z-50 bg-black/60 backdrop-blur-2xl border-b border-white/5 h-16 md:h-20 px-6 md:px-8 flex justify-between items-center">
        <div className="text-xl md:text-2xl font-black italic tracking-tighter flex items-center gap-2 cursor-pointer" onClick={() => navigate('home')}>
          <div className="w-8 h-8 md:w-10 md:h-10 bg-purple-600 rounded-lg flex items-center justify-center">
             <Cpu size={20} className="text-white" />
          </div>
          <span className="hidden sm:inline">DESIGN.CO</span>
        </div>

      
        <div className="hidden md:flex items-center gap-6 p-1 bg-white/5 rounded-xl border border-white/10 text-[10px] font-black uppercase italic">
          {['home', 'about', 'pricing'].map((p) => (
            <button key={p} onClick={() => navigate(p)} className={`px-4 py-1.5 rounded-lg ${currentPage === p ? 'bg-white text-black' : 'text-slate-500'}`}>{p}</button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button className="hidden sm:block bg-purple-600 px-5 py-2 rounded-xl font-black uppercase italic text-[10px]">Join Beta</button>
          <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Slide-out Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-black/95 backdrop-blur-xl pt-24 px-8 flex flex-col gap-6"
          >
            {['home', 'about', 'pricing'].map(p => (
              <button key={p} className="text-4xl font-black italic uppercase text-left border-b border-white/10 pb-4" onClick={() => navigate(p)}>{p}</button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        <AnimatePresence mode="wait">
          {currentPage === 'home' && <HomePage key="home" />}
          {currentPage === 'pricing' && <PricingPage key="pricing" />}
          {currentPage === 'about' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pt-32 pb-20 px-6 max-w-7xl mx-auto text-center">
               <h2 className="text-5xl md:text-8xl font-black italic uppercase mb-8">About</h2>
               <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {['12k+ Users', '24/7 Support', '99.9% Uptime'].map(stat => (
                    <div key={stat} className="p-10 bg-white/5 rounded-3xl border border-white/10 font-black italic text-2xl uppercase tracking-tighter">{stat}</div>
                  ))}
               </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

    
      <footer className="py-20 border-t border-white/5 bg-[#020202] px-8 relative text-center md:text-left">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center md:items-end gap-10">
          <div>
            <div className="text-3xl font-black italic uppercase mb-4">Design.co</div>
            <p className="text-slate-600 text-[10px] font-bold uppercase tracking-widest max-w-xs">High-end assets for production code.</p>
          </div>
          <div className="flex gap-10 text-[10px] font-black uppercase text-slate-500">
            <a href="#" className="hover:text-white">Twitter</a>
            <a href="#" className="hover:text-white">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  );
}




















// import React, { useState } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { Menu, X, ArrowRight, CheckCircle, Zap, Shield, Globe, Terminal, Sparkles, Code, Cpu } from 'lucide-react';

// export default function App() {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [currentPage, setCurrentPage] = useState('home');

//   const navigate = (page) => {
//     setCurrentPage(page);
//     setIsMenuOpen(false);
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   };

  
//   const BackgroundDecor = () => (
//     <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
//       <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:60px_60px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
//       <motion.div 
//         animate={{ scale: [1, 1.2, 1], opacity: [0.05, 0.15, 0.05] }}
//         transition={{ duration: 15, repeat: Infinity }}
//         className="absolute -top-[10%] -right-[10%] w-[800px] h-[800px] bg-purple-600 rounded-full blur-[140px]" 
//       />
//       <motion.div 
//         animate={{ scale: [1, 1.1, 1], opacity: [0.03, 0.1, 0.03] }}
//         transition={{ duration: 20, repeat: Infinity, delay: 2 }}
//         className="absolute -bottom-[20%] -left-[10%] w-[600px] h-[600px] bg-blue-600 rounded-full blur-[120px]" 
//       />
//     </div>
//   );

  
//   const HomePage = () => (
//     <motion.header 
//       initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
//       className="relative pt-32 lg:pt-48 pb-20 px-6 max-w-7xl mx-auto"
//     >
//       <div className="grid lg:grid-cols-2 gap-20 items-center">
//         {/* Left Section */}
//         <motion.div initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.2 }}>
//           <div className="flex items-center gap-2 px-3 py-1 mb-6 border border-purple-500/20 rounded-full bg-purple-500/5 w-fit">
//             <Sparkles size={14} className="text-purple-400" />
//             <span className="text-[10px] font-bold text-purple-400 uppercase tracking-widest">Next-Gen Design System</span>
//           </div>
//           <h1 className="text-7xl md:text-9xl font-black tracking-tighter mb-8 leading-[0.9] italic uppercase">
//             Code <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-orange-500">Fast.</span>
//           </h1>
//           <p className="text-slate-400 text-xl max-w-md mb-10 leading-relaxed font-light">
//             Stop building from scratch. Use the world's most advanced React component library designed for Figma experts.
//           </p>
//           <div className="flex flex-wrap gap-4">
//             <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="bg-white text-black px-10 py-4 rounded-2xl font-black uppercase italic flex items-center gap-2 group">
//               Start Building <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
//             </motion.button>
//           </div>
//         </motion.div>
//         <div className="relative">
//           <motion.div 
//             initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.4 }}
//             className="relative z-10 rounded-[2.5rem] border border-white/10 bg-slate-950/50 backdrop-blur-3xl p-3 shadow-2xl"
//           >
//             <img src="https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&w=1000&q=80" className="rounded-[2rem] opacity-90" alt="Main UI" />
            
//             {/* Floating Top Card */}
//             <motion.div 
//               animate={{ y: [0, -20, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
//               className="absolute -top-10 -right-10 p-6 bg-slate-900/80 backdrop-blur-md rounded-3xl border border-white/10 shadow-xl hidden md:block"
//             >
//               <Terminal className="text-purple-400 mb-2" size={24} />
//               <div className="space-y-2">
//                 <div className="w-20 h-1.5 bg-purple-500/20 rounded-full overflow-hidden">
//                   <motion.div initial={{ x: '-100%' }} animate={{ x: '100%' }} transition={{ duration: 2, repeat: Infinity }} className="w-full h-full bg-purple-500" />
//                 </div>
//                 <div className="w-12 h-1.5 bg-white/10 rounded-full" />
//               </div>
//             </motion.div>

         
//             <motion.div 
//               animate={{ y: [0, 20, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
//               className="absolute -bottom-10 -left-10 p-6 bg-slate-900/80 backdrop-blur-md rounded-3xl border border-white/10 shadow-xl hidden md:block"
//             >
//               <div className="flex gap-2 items-center text-xs font-bold text-green-400 mb-2">
//                 <div className="w-2 h-2 bg-green-400 rounded-full animate-ping" /> System Active
//               </div>
//               <div className="flex gap-1 text-slate-500 font-mono text-[10px]">
//                 <Code size={12} /> <span>v.4.0.2</span>
//               </div>
//             </motion.div>
//           </motion.div> 

        
//           <div className="absolute inset-0 bg-purple-600/20 blur-[100px] -z-10 rounded-full" />
//         </div>
//       </div>

   
//       <div className="mt-32 pt-10 border-t border-white/5 flex flex-wrap justify-between items-center gap-10 opacity-40 grayscale hover:grayscale-0 transition-all duration-700">
//         <span className="text-2xl font-bold tracking-widest uppercase italic">Google</span>
//         <span className="text-2xl font-bold tracking-widest uppercase italic">Netflix</span>
//         <span className="text-2xl font-bold tracking-widest uppercase italic">Meta</span>
//         <span className="text-2xl font-bold tracking-widest uppercase italic">Vercel</span>
//       </div>
//     </motion.header>
//   );

//   const PricingPage = () => (
//     <motion.section initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} className="pt-40 pb-24 px-6 max-w-7xl mx-auto">
//       <div className="text-center max-w-3xl mx-auto mb-20">
//         <h2 className="text-6xl font-black italic uppercase tracking-tighter mb-6 leading-none">Simple Pricing. <br /> <span className="text-slate-500">Unlimited Power.</span></h2>
//         <p className="text-slate-400">Scale from a side project to an enterprise unicorn.</p>
//       </div>

//       <div className="grid md:grid-cols-3 gap-8 mb-20">
//         {[
//           { name: 'Developer', price: '$0', icon: <Terminal size={20}/>, features: ['1 Project', 'Core Library', 'Community Support'] },
//           { name: 'Team Pro', price: '$49', icon: <Zap size={20}/>, features: ['Unlimited Projects', 'Advanced Hooks', 'Priority Support'], popular: true },
//           { name: 'Enterprise', price: 'Custom', icon: <Globe size={20}/>, features: ['SSO/SAML', 'White-labeling', 'Dedicated Engineer'] }
//         ].map((tier) => (
//           <motion.div 
//             key={tier.name} whileHover={{ y: -15, scale: 1.02 }}
//             className={`relative p-10 rounded-[2.5rem] border transition-all duration-500 ${
//               tier.popular ? 'border-purple-500 bg-purple-600/5 shadow-[0_30px_60px_-15px_rgba(147,51,234,0.3)]' : 'border-white/5 bg-white/[0.02]'
//             }`}
//           >
//             <div className="mb-6 p-3 bg-white/5 w-fit rounded-xl text-purple-400">{tier.icon}</div>
//             <h3 className="text-xl font-bold mb-2 uppercase italic">{tier.name}</h3>
//             <div className="text-5xl font-black mb-8 italic tracking-tighter">{tier.price} <span className="text-sm font-normal text-slate-500">/mo</span></div>
//             <ul className="space-y-5 mb-12">
//               {tier.features.map(f => (
//                 <li key={f} className="flex gap-3 text-sm text-slate-400 items-center">
//                   <CheckCircle size={16} className="text-purple-500" /> {f}
//                 </li>
//               ))}
//             </ul>
//             <button className={`w-full py-5 rounded-2xl font-black uppercase italic transition-all ${tier.popular ? 'bg-purple-600' : 'bg-white text-black'}`}>Choose {tier.name}</button>
//           </motion.div>
//         ))}
//       </div>
//     </motion.section>
//   );

//   return (
//     <div className="min-h-screen bg-[#020202] text-white selection:bg-purple-500/30 font-sans tracking-tight">
//       <BackgroundDecor />
      
   
//       <nav className="fixed w-full top-0 z-50 bg-black/60 backdrop-blur-2xl border-b border-white/5 h-20 px-8 flex justify-between items-center">
//         <div className="text-2xl font-black italic tracking-tighter flex items-center gap-3 cursor-pointer group" onClick={() => navigate('home')}>
//           <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center shadow-lg group-hover:rotate-12 transition-transform">
//              <Cpu size={24} className="text-white" />
//           </div>
//           <span>DESIGN.CO</span>
//         </div>

//         <div className="hidden md:flex items-center gap-10 p-1.5 bg-white/5 rounded-2xl border border-white/10">
//           {['home', 'about', 'pricing'].map((page) => (
//             <button key={page} onClick={() => navigate(page)} className={`px-8 py-2 rounded-xl text-xs font-black uppercase italic tracking-widest transition-all ${currentPage === page ? 'bg-white text-black' : 'text-slate-500 hover:text-white'}`}>
//               {page}
//             </button>
//           ))}
//         </div>

//         <button className="hidden md:block bg-purple-600 px-6 py-2.5 rounded-xl font-black uppercase italic text-xs hover:bg-purple-500 transition-colors">Join Beta</button>
//         <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
//           {isMenuOpen ? <X /> : <Menu />}
//         </button>
//       </nav>

//       <AnimatePresence>
//         {isMenuOpen && (
//           <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} className="fixed inset-0 z-40 bg-black pt-32 px-10 flex flex-col gap-8 text-4xl font-black italic uppercase">
//             {['home', 'about', 'pricing'].map(p => (
//               <button key={p} className="text-left" onClick={() => navigate(p)}>{p}</button>
//             ))}
//           </motion.div>
//         )}
//       </AnimatePresence>

//       <main>
//         <AnimatePresence mode="wait">
//           {currentPage === 'home' && <HomePage key="home" />}
//           {currentPage === 'pricing' && <PricingPage key="pricing" />}
//           {currentPage === 'about' && (
//             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pt-48 pb-20 px-6 max-w-7xl mx-auto text-center">
//                <h2 className="text-8xl font-black italic uppercase mb-10">Our Mission</h2>
//                <p className="text-slate-400 text-xl max-w-2xl mx-auto mb-20 font-light leading-relaxed">Closing the gap between high-end UI design and production-level code. Every pixel counts.</p>
//                <div className="grid md:grid-cols-3 gap-10">
//                   <div className="p-10 bg-white/5 rounded-[2rem] border border-white/10 backdrop-blur-md">
//                     <h4 className="text-4xl font-black italic mb-2">12k+</h4>
//                     <span className="text-slate-500 uppercase font-bold text-xs tracking-widest">Active Users</span>
//                   </div>
//                   <div className="p-10 bg-white/5 rounded-[2rem] border border-white/10 backdrop-blur-md">
//                     <h4 className="text-4xl font-black italic mb-2">24/7</h4>
//                     <span className="text-slate-500 uppercase font-bold text-xs tracking-widest">Global Support</span>
//                   </div>
//                   <div className="p-10 bg-white/5 rounded-[2rem] border border-white/10 backdrop-blur-md">
//                     <h4 className="text-4xl font-black italic mb-2">99.9%</h4>
//                     <span className="text-slate-500 uppercase font-bold text-xs tracking-widest">Uptime SLA</span>
//                   </div>
//                </div>
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </main>

    
//       <footer className="py-32 border-t border-white/5 bg-[#020202] px-8 relative overflow-hidden">
//         <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-end gap-20">
//           <div>
//             <div className="text-5xl font-black italic tracking-tighter mb-6 uppercase">Design.co</div>
//             <p className="text-slate-600 max-w-xs uppercase text-[10px] font-bold tracking-[0.3em]">© 2024 The digital gold standard for design assets.</p>
//           </div>
//           <div className="flex gap-20">
//              <div className="flex flex-col gap-4 text-xs font-black uppercase tracking-widest text-slate-500">
//                 <a href="#" className="hover:text-white transition">Twitter</a>
//                 <a href="#" className="hover:text-white transition">LinkedIn</a>
//              </div>
//           </div>
//         </div>
//         <div className="absolute -bottom-10 left-0 text-[20vw] font-black text-white/[0.02] leading-none pointer-events-none select-none uppercase italic">DESIGN</div>
//       </footer>
//     </div>
//   );
// }



















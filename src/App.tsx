/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, 
  X, 
  ChevronRight, 
  Weight, 
  Smartphone, 
  Activity, 
  ShieldCheck, 
  Zap, 
  MapPin, 
  Utensils, 
  Footprints,
  Info,
  Clock,
  Wifi,
  Lock,
  ArrowRightLeft
} from 'lucide-react';

// Types
interface SectionProps {
  id: string;
  className?: string;
  children: React.ReactNode;
}

const Section: React.FC<SectionProps> = ({ id, className, children }) => (
  <section id={id} className={`py-20 px-6 md:px-12 max-w-7xl mx-auto ${className || ''}`}>
    {children}
  </section>
);

const FeatureCard = ({ icon: Icon, title, description, delay = 0 }: { icon: any, title: string, description: string, delay?: number }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    viewport={{ once: true }}
    className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow group h-full"
  >
    <div className="w-12 h-12 rounded-2xl bg-primary-50 flex items-center justify-center mb-6 text-primary-600 group-hover:scale-110 transition-transform">
      <Icon size={24} />
    </div>
    <h3 className="text-xl font-display font-medium mb-3">{title}</h3>
    <p className="text-slate-500 leading-relaxed text-sm">{description}</p>
  </motion.div>
);

const ScenarioItem = ({ title, trigger, action, outcome, icon: Icon, colorClass }: { title: string, trigger: string, action: string, outcome: string, icon: any, colorClass: string }) => (
  <div className="relative pl-8 border-l-2 border-slate-100 py-6">
    <div className={`absolute -left-[11px] top-7 w-5 h-5 rounded-full ${colorClass} flex items-center justify-center shadow-lg border-4 border-white`}>
      <Icon size={10} className="text-white" />
    </div>
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-50">
      <h4 className="font-display font-medium text-lg mb-4 text-slate-800">{title}</h4>
      <div className="grid md:grid-cols-3 gap-6">
        <div>
          <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold block mb-1">Trigger</span>
          <p className="text-sm text-slate-600">{trigger}</p>
        </div>
        <div>
          <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold block mb-1">Digital Intervention</span>
          <p className="text-sm text-slate-600">{action}</p>
        </div>
        <div>
          <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold block mb-1">Physical Outcome</span>
          <p className="text-sm text-slate-600 font-medium">{outcome}</p>
        </div>
      </div>
    </div>
  </div>
);

export default function App() {
  const [activeTab, setActiveTab] = useState<'physical' | 'digital'>('physical');

  return (
    <div className="min-h-screen font-sans selection:bg-primary-100 selection:text-primary-900">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 h-16 flex items-center px-6 md:px-12 justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center">
            <motion.div
              animate={{ rotate: [0, 90, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <Zap size={18} className="text-white fill-current" />
            </motion.div>
          </div>
          <span className="font-display font-bold text-xl tracking-tight text-slate-900">SKYSHIFT</span>
        </div>
        <nav className="hidden md:flex items-center gap-8 font-medium text-sm text-slate-500">
          <a href="#insight" className="hover:text-primary-600 transition-colors">Insights</a>
          <a href="#architecture" className="hover:text-primary-600 transition-colors">Architecture</a>
          <a href="#interaction" className="hover:text-primary-600 transition-colors">Interaction</a>
          <button className="px-5 py-2 rounded-full bg-slate-900 text-white hover:bg-primary-600 transition-all shadow-sm">Whitepaper</button>
        </nav>
        <button className="md:hidden text-slate-900">
          <Menu size={24} />
        </button>
      </header>

      {/* Hero Section */}
      <div className="pt-32 pb-20 px-6 md:px-12 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-50 text-primary-600 text-[10px] font-bold uppercase tracking-wider mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-primary-600 animate-pulse"></span>
              Narrow-body Long-haul Reimagined
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-bold text-slate-900 leading-[1.1] mb-8">
              Weight Displacement & <span className="text-primary-600">Digital Intervention</span>
            </h1>
            <p className="text-lg text-slate-500 leading-relaxed max-w-xl mb-12">
              Beyond the seatback screen. A unified anti-fatigue interaction system driven by "Weight Replacement" logic and "Context-Aware" BYOD interfaces.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-4 rounded-2xl bg-primary-600 text-white font-semibold flex items-center justify-center gap-2 hover:bg-primary-700 transition-all shadow-lg shadow-primary-200">
                Explore the System <ChevronRight size={20} />
              </button>
              <button className="px-8 py-4 rounded-2xl border-2 border-slate-100 text-slate-600 font-semibold hover:border-primary-200 hover:text-primary-600 hover:bg-primary-50 transition-all">
                The Logic Tree
              </button>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl relative z-10">
              <img 
                src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5964?q=80&w=2031&auto=format&fit=crop" 
                alt="SkyShift Cabin Interior" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
              <div className="absolute bottom-10 left-10 text-white">
                <span className="text-[10px] uppercase font-bold tracking-widest opacity-80 block mb-2">Cabin Prototype V1.0</span>
                <span className="text-2xl font-display font-medium leading-tight">Lightweight Architecture</span>
              </div>
            </div>
            {/* Minimalist UI Overlays */}
            <div className="absolute -top-10 -right-10 w-48 h-48 bg-primary-600/5 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-primary-600/10 rounded-full blur-3xl"></div>
          </motion.div>
        </div>
      </div>

      {/* Demand Insight Section */}
      <Section id="insight" className="bg-white border-y border-slate-100">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6 italic">Demand Insight</h2>
          <p className="text-slate-500 max-w-2xl mx-auto">From spontaneous "compensation behaviors" to systematic experience reconstruction.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          <FeatureCard 
            icon={Footprints}
            title="Lower Limb Fatigue"
            description="High-frequency passenger behavior of bringing inflatable footmats highlights a severe vacancy in medical/ergonomic hardware. Legalizing limb support is priority #1 for VTE prevention."
          />
          <FeatureCard 
            icon={Smartphone}
            title="BYOD Efficiency"
            description="Traditional seatback screens are becoming redundant heavy assets. Passengers prefer their own devices, yet existing tray tables force ergonomic cervical forward-bending compensation."
            delay={0.1}
          />
        </div>
      </Section>

      {/* Weight Displacement logic */}
      <Section id="architecture">
        <div className="bg-slate-950 rounded-[4rem] p-12 md:p-20 text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none">
            <svg viewBox="0 0 400 400" className="w-full h-full text-primary-500 fill-current">
              <circle cx="200" cy="200" r="150" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="10 5" />
              <circle cx="200" cy="200" r="200" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="20 10" />
            </svg>
          </div>
          
          <div className="max-w-3xl relative z-10">
            <div className="flex items-center gap-3 text-primary-400 mb-8">
              <ArrowRightLeft size={24} />
              <span className="font-bold tracking-widest text-xs uppercase">The Weight displacement Logic</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-12">Less Screen.<br/><span className="text-primary-400">Better Support.</span></h2>
            
            <div className="grid md:grid-cols-2 gap-12">
              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="text-red-400 mt-1"><X size={20} /></div>
                  <div>
                    <h4 className="font-display text-xl mb-2">Weight Release</h4>
                    <p className="text-slate-400 text-sm leading-relaxed">Removal of 2kg seatback screens, SEBs, and massive coaxial cabling networks.</p>
                  </div>
                </div>
                <div className="flex gap-4 pl-4 border-l border-white/10 italic">
                  <p className="text-xs text-slate-500">Savings: ~350kg+ deadweight per narrow-body cabin.</p>
                </div>
              </div>
              
              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="text-primary-400 mt-1"><Weight size={20} /></div>
                  <div>
                    <h4 className="font-display text-xl mb-2">Resource Injection</h4>
                    <p className="text-slate-400 text-sm leading-relaxed">Mechanical footrest and dual-layer folding panels focused on physical health.</p>
                  </div>
                </div>
                <div className="flex gap-4 pl-4 border-l border-primary-500/50">
                  <p className="text-xs text-primary-400">Outcome: No net weight gain while expanding legroom and ergonomics.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Layer Tabs Section */}
      <Section id="layers" className="pt-0">
        <div className="flex justify-center mb-16">
          <div className="inline-flex p-1 bg-slate-100 rounded-2xl">
            <button 
              onClick={() => setActiveTab('physical')}
              className={`px-8 py-3 rounded-xl font-medium text-sm transition-all ${activeTab === 'physical' ? 'bg-white shadow-sm text-primary-600' : 'text-slate-500'}`}
            >
              Physical Layer
            </button>
            <button 
              onClick={() => setActiveTab('digital')}
              className={`px-8 py-3 rounded-xl font-medium text-sm transition-all ${activeTab === 'digital' ? 'bg-white shadow-sm text-primary-600' : 'text-slate-500'}`}
            >
              Digital Layer
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'physical' ? (
            <motion.div 
              key="physical"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="grid lg:grid-cols-12 gap-12 items-center"
            >
              <div className="lg:col-span-5 space-y-8">
                <div className="space-y-4">
                  <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center text-orange-600">
                    <Lock size={20} />
                  </div>
                  <h3 className="text-3xl font-display font-bold">Hybrid Mounting Module</h3>
                  <p className="text-slate-500 leading-relaxed">A clean, monolithic polycarbonate panel with high-strength aluminum reinforcements. Designed for "One-Wipe" maintenance by cabin crew.</p>
                </div>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-6 h-6 rounded-full bg-primary-100 flex-shrink-0 mt-1 flex items-center justify-center text-primary-600 font-bold text-[10px]">1</div>
                    <div>
                      <p className="font-bold text-slate-800 text-sm mb-1">MagSafe Array</p>
                      <p className="text-xs text-slate-500 leading-relaxed">Integrated magnetic ring for instant attachment of modern smartphones.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-6 h-6 rounded-full bg-primary-100 flex-shrink-0 mt-1 flex items-center justify-center text-primary-600 font-bold text-[10px]">2</div>
                    <div>
                      <p className="font-bold text-slate-800 text-sm mb-1">Mechanical Claws</p>
                      <p className="text-xs text-slate-500 leading-relaxed">Hidden damping clamps for large iPads or non-magnetic devices during turbulence.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-6 h-6 rounded-full bg-primary-100 flex-shrink-0 mt-1 flex items-center justify-center text-primary-600 font-bold text-[10px]">3</div>
                    <div>
                      <p className="font-bold text-slate-800 text-sm mb-1">Dual-Axis Footrest</p>
                      <p className="text-xs text-slate-500 leading-relaxed">Zero-electronics folding board converting "Dangle Stress" into "Horizontal Support."</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-7">
                <div className="rounded-[3rem] overflow-hidden shadow-2xl relative border-8 border-white">
                  <img 
                    src="https://images.unsplash.com/photo-1551232864-3f0890e580d9?q=80&w=2025&auto=format&fit=crop" 
                    alt="Physical Hardware Detail" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 px-4 py-2 bg-white/90 backdrop-blur rounded-full text-[10px] font-bold shadow-sm">
                    MECHANICAL FIDELITY
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="digital"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="grid lg:grid-cols-12 gap-12 items-center"
            >
              <div className="lg:col-span-7 order-2 lg:order-1">
                <div className="rounded-[3rem] overflow-hidden shadow-2xl relative border-8 border-white aspect-video bg-primary-900 group">
                  <img 
                    src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=2070&auto=format&fit=crop" 
                    alt="Digital Interaction Context" 
                    className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex flex-col items-center gap-4 text-white">
                      <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-xl border border-white/30 flex items-center justify-center">
                        <Wifi size={32} />
                      </div>
                      <span className="font-display font-medium text-lg">Web-DRM Enabled</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-5 space-y-8 order-1 lg:order-2">
                <div className="space-y-4">
                  <div className="w-10 h-10 rounded-xl bg-primary-100 flex items-center justify-center text-primary-600">
                    <Wifi size={20} />
                  </div>
                  <h3 className="text-3xl font-display font-bold">W-IFE & Web Portal</h3>
                  <p className="text-slate-500 leading-relaxed">No App downloads required. A weightless digital infrastructure using modern web standards for secure, high-fidelity content delivery.</p>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-6 bg-white border border-slate-100 rounded-3xl">
                    <Lock size={20} className="text-primary-600 mb-3" />
                    <p className="font-bold text-sm mb-1 uppercase tracking-tight">HTML5 EME</p>
                    <p className="text-[10px] text-slate-400">Hardware-level DRM to prevent screen recording and piracy.</p>
                  </div>
                  <div className="p-6 bg-white border border-slate-100 rounded-3xl">
                    <Activity size={20} className="text-primary-600 mb-3" />
                    <p className="font-bold text-sm mb-1 uppercase tracking-tight">Adaptive UI</p>
                    <p className="text-[10px] text-slate-400">WebSocket-driven real-time updates for cabin safety alerts.</p>
                  </div>
                </div>
                
                <div className="p-6 bg-primary-50 rounded-3xl border border-primary-100">
                  <div className="flex items-center gap-2 mb-2 text-primary-600">
                    <Info size={16} />
                    <span className="font-bold text-xs uppercase">Implementation Path</span>
                  </div>
                  <p className="text-xs text-primary-800 leading-relaxed">By leveraging native system decryption modules (Widevine, FairPlay), aircraft servers only need to store a single encrypted source for all user devices.</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Section>

      {/* Interaction Framework Section */}
      <Section id="interaction" className="bg-slate-50 rounded-[4rem] my-20">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-display font-bold mb-4 italic">Interactive Scenarios</h2>
            <p className="text-slate-500">How digital commands drive physical responses.</p>
          </div>
          
          <div className="space-y-2">
            <ScenarioItem 
              title="Smooth Transition: Meal Pre-order"
              trigger="30 mins prior to meal service."
              action="Silent push notification for menu selection on passenger device."
              outcome="'Order received. Please lift & unfold your tray table.'"
              icon={Utensils}
              colorClass="bg-orange-500"
            />
            <ScenarioItem 
              title="Health Intervention: Anti-VTE Support"
              trigger="Continuous playback > 90 minutes (Static posture)."
              action="Gentle sidebar popup suggesting posture adjustment."
              outcome="'Guidance: Unfold the mechanical footrest to elevate your legs.'"
              icon={Activity}
              colorClass="bg-primary-500"
            />
            <ScenarioItem 
              title="Safety Enforcer: TTL/Turbulence"
              trigger="Signal from flight deck bus (ARINC 429)."
              action="Forced video pause + Full-screen emergency UI blocking."
              outcome="'MANDATORY: Stow all tables & boards for 90s evacuation safety.'"
              icon={ShieldCheck}
              colorClass="bg-red-500"
            />
          </div>
        </div>
      </Section>

      {/* Stats/Conclusion Section */}
      <Section id="summary">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-10 rounded-[3rem] bg-slate-900 text-white text-center flex flex-col items-center justify-center gap-4">
            <span className="text-5xl font-display font-bold text-primary-400">350kg</span>
            <span className="text-xs uppercase tracking-widest text-slate-500 font-bold">Weight Displacement</span>
          </div>
          <div className="md:col-span-2 p-10 rounded-[3rem] bg-primary-600 text-white relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="text-3xl font-display font-bold mb-6">Efficiency Integrated.</h3>
              <p className="text-primary-100 mb-8 max-w-lg leading-relaxed">
                By replacing legacy hardware with a lightweight局域网 (W-IFE) architecture and passengers' own device screens, we create the physical space for recovery and the digital intelligence for safety.
              </p>
              <div className="flex gap-4">
                <div className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full border border-white/20 text-xs font-bold">
                  <Wifi size={14} /> NO APP REQUIRED
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full border border-white/20 text-xs font-bold">
                  <Activity size={14} /> ADAPTIVE COMFORT
                </div>
              </div>
            </div>
            <div className="absolute bottom-[-50px] right-[-50px] w-64 h-64 bg-white/5 rounded-full blur-[80px]"></div>
          </div>
        </div>
      </Section>

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-slate-100 text-center">
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="w-6 h-6 rounded-md bg-slate-900 flex items-center justify-center">
            <Zap size={14} className="text-white fill-current" />
          </div>
          <span className="font-display font-bold text-lg tracking-tight">SKYSHIFT</span>
        </div>
        <p className="text-slate-400 text-sm italic mb-8">Redefining Narrow-body Long-haul Logistics.</p>
        <div className="flex justify-center gap-8 text-xs font-bold uppercase tracking-widest text-slate-400">
          <a href="#" className="hover:text-primary-600">Design Spec</a>
          <a href="#" className="hover:text-primary-600">Ergonomic Repo</a>
          <a href="#" className="hover:text-primary-600">Aero Safety</a>
        </div>
      </footer>
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Network, Smartphone, Battery, MapPin, Eye, Monitor, Cpu, Globe, Zap, Clock, Compass, ChevronDown, ChevronUp, Database, Radio, Server } from 'lucide-react';
import GlobeVisualization from './GlobeVisualization';

export default function UserLiveCard() {
  const [ip, setIp] = useState<string>('Scanning');
  const [location, setLocation] = useState<string>('Tracing');
  const [isScanning, setIsScanning] = useState(true);
  const [isTracing, setIsTracing] = useState(true);
  const [battery, setBattery] = useState<number | null>(null);
  const [device, setDevice] = useState<string>('Detecting');
  const [isDetecting, setIsDetecting] = useState(true);
  const [screen, setScreen] = useState<string>('');
  const [isCharging, setIsCharging] = useState<boolean>(false);
  const [cores, setCores] = useState<number | string>('N/A');
  const [ram, setRam] = useState<string>('N/A');
  const [connectivity, setConnectivity] = useState<string>('Stable');
  const [timezone, setTimezone] = useState<string>('');
  const [browser, setBrowser] = useState<string>('');
  const [isExpanded, setIsExpanded] = useState(false);
  const [extraData, setExtraData] = useState<any>(null);

  useEffect(() => {
    // 1. Fetch IP and Geographic Location (Deep Trace with multiple fallbacks)
    const fetchLocation = async () => {
      try {
        // Attempt 1: get.geojs.io
        const response = await fetch('https://get.geojs.io/v1/ip/geo.json');
        const data = await response.json();
        
        if (data && data.ip) {
          setIp(data.ip);
          setLocation(`${data.city || 'Unknown'}, ${data.country || 'Unknown'}`);
          setConnectivity(`${data.organization_name || data.organization || 'ISP'} | ${data.asn || 'Network'}`);
          
          setExtraData({
            countryCode: data.country_code,
            continent: data.timezone ? data.timezone.split('/')[0] : 'Unknown',
            lat: parseFloat(data.latitude),
            long: parseFloat(data.longitude),
            postal: 'Classified',
            capital: 'Classified',
            borders: 'N/A',
            asn: data.asn,
            org: data.organization_name || data.organization || 'ISP',
            domain: 'N/A',
            type: 'IPv4/IPv6'
          });
          return;
        }
      } catch (e1) {
        // Continue to fallback
      }

      try {
        // Attempt 2: ipwho.is
        const response = await fetch('https://ipwho.is/');
        const data = await response.json();
        if (data && data.success) {
          setIp(data.ip);
          setLocation(`${data.city}, ${data.country}`);
          setConnectivity(`${data.connection?.isp || 'ISP'} | ${data.connection?.asn || 'Network'}`);
          setExtraData({
            countryCode: data.country_code,
            continent: data.continent,
            lat: data.latitude,
            long: data.longitude,
            postal: data.postal,
            capital: data.capital,
            borders: data.borders,
            asn: data.connection?.asn,
            org: data.connection?.org,
            domain: data.connection?.domain,
            type: data.type
          });
          return;
        }
      } catch (e2) {
        // Continue to fallback
      }

      try {
        // Attempt 3: ipapi.co (often rate limits, so put it last)
        const response = await fetch('https://ipapi.co/json/');
        const data = await response.json();
        if (data && data.ip && !data.error) {
          setIp(data.ip);
          setLocation(`${data.city || 'Unknown'}, ${data.country_name || 'Unknown'}`);
          setConnectivity(`${data.org || 'ISP'} | Network`);
          setExtraData({
            countryCode: data.country_code,
            continent: data.continent_code,
            lat: parseFloat(data.latitude),
            long: parseFloat(data.longitude),
            postal: data.postal,
            capital: 'Classified',
            borders: 'N/A',
            asn: data.asn,
            org: data.org,
            domain: 'N/A',
            type: data.version
          });
          return;
        }
      } catch (e3) {
        // All Failed
      }

      // If all APIs fail
      setIp('Trace Blocked');
      setLocation('Signal Lost');
      setExtraData({ lat: 23.8103, long: 90.4125 }); // Fallback coords so globe still renders
    };

    fetchLocation().finally(() => {
      setIsScanning(false);
      setIsTracing(false);
    });

    // 2. Battery Info
    const getBatteryInfo = async () => {
      try {
        // @ts-ignore
        const bat = await navigator.getBattery();
        setBattery(Math.round(bat.level * 100));
        setIsCharging(bat.charging);
        
        bat.addEventListener('levelchange', () => setBattery(Math.round(bat.level * 100)));
        bat.addEventListener('chargingchange', () => setIsCharging(bat.charging));
      } catch (e) {
        setBattery(null);
      }
    };
    getBatteryInfo();

    // 3. Hardware Info
    setCores(navigator.hardwareConcurrency || 'N/A');
    // @ts-ignore
    setRam(navigator.deviceMemory ? `${navigator.deviceMemory}GB` : 'N/A');

    // 4. Browser & Timezone
    setTimezone(Intl.DateTimeFormat().resolvedOptions().timeZone);
    
    const ua = navigator.userAgent;
    let browserName = "Generic Browser";
    if (ua.includes("Firefox")) browserName = "Firefox";
    else if (ua.includes("SamsungBrowser")) browserName = "Samsung Browser";
    else if (ua.includes("Opera") || ua.includes("OPR")) browserName = "Opera";
    else if (ua.includes("Edge")) browserName = "Edge";
    else if (ua.includes("Chrome")) browserName = "Chrome";
    else if (ua.includes("Safari")) browserName = "Safari";
    setBrowser(browserName);

    // 5. Device Detection
    let model = "Unknown Device";
    if (/android/i.test(ua)) {
      const match = ua.match(/Android\s([^\s;]+)/);
      model = match ? `Android ${match[1]}` : "Android Device";
      if (ua.includes(';')) {
        const parts = ua.split(';');
        model = parts[2]?.trim() || model;
      }
    } else if (/iPhone|iPad|iPod/i.test(ua)) {
      model = "iOS Device";
    } else if (/Macintosh/i.test(ua)) {
      model = "Mac system";
    } else if (/Windows/i.test(ua)) {
      model = "Windows PC";
    }
    setDevice(model);
    setIsDetecting(false);

    // 6. Screen Resolution
    setScreen(`${window.screen.width}x${window.screen.height}`);

    // 7. Network Effective Type
    // @ts-ignore
    if (navigator.connection) {
      // @ts-ignore
      const conn = navigator.connection;
      setConnectivity(prev => `${conn.effectiveType?.toUpperCase() || ''} ${prev}`);
    }
  }, []);

  const AnimatedDots = () => (
    <motion.span
      animate={{ opacity: [0, 1, 0] }}
      transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
    >
      ...
    </motion.span>
  );

  const ExtraItem = ({ icon: Icon, label, value }: any) => (
    <div className="space-y-1">
      <div className="flex items-center gap-2 text-[8px] font-mono text-zinc-600 uppercase tracking-widest">
        <Icon className="w-2.5 h-2.5" /> {label}
      </div>
      <div className="text-[10px] font-mono text-cyan-500/80 tracking-wider truncate">{value || 'N/A'}</div>
    </div>
  );

  return (
    <div className="w-full max-w-xl px-4 md:px-0 mb-12">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.6 }}
        className="bg-cyan-900/10 backdrop-blur-2xl border border-cyan-500/20 rounded-2xl overflow-hidden relative shadow-[0_0_40px_rgba(6,182,212,0.1)]"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-purple-500/5 pointer-events-none" />
        
        <div className="p-6 relative z-10">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-cyan-500/20 rounded-lg">
                <Eye className="w-5 h-5 text-cyan-400 animate-pulse" />
              </div>
              <div>
                <h3 className="text-sm font-mono font-bold text-cyan-400 tracking-widest uppercase">Unauthorized Intercept</h3>
                <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-tighter">Your Live System Data // Logged</p>
              </div>
            </div>
            <div className="hidden sm:block text-[9px] font-mono text-zinc-500 border border-white/10 px-2 py-1 rounded">
              NODE_0779_SECURE
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
            {/* IP & Location */}
            <div className="space-y-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-[10px] font-mono text-zinc-500 uppercase">
                  <Globe className="w-3 h-3" /> Network Address
                </div>
                <div className="text-xl font-mono text-white tracking-widest glow-text-cyan flex items-center">
                  {ip}
                  {isScanning && <AnimatedDots />}
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-[10px] font-mono text-zinc-500 uppercase">
                  <MapPin className="w-3 h-3" /> Geographic Origin
                </div>
                <div className="text-sm font-mono text-cyan-400 uppercase tracking-tight flex items-center">
                  {location}
                  {isTracing && <AnimatedDots />}
                </div>
              </div>
            </div>

            {/* Hardware Power */}
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-[10px] font-mono text-zinc-500 uppercase">
                    <Cpu className="w-3 h-3" /> CPU Cores
                  </div>
                  <div className="text-lg font-mono text-white">{cores}</div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-[10px] font-mono text-zinc-500 uppercase">
                    <Zap className="w-3 h-3" /> RAM Access
                  </div>
                  <div className="text-lg font-mono text-white">{ram}</div>
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-[10px] font-mono text-zinc-500 uppercase">
                  <Smartphone className="w-3 h-3" /> Device Model
                </div>
                <div className="text-sm font-mono text-zinc-300 truncate flex items-center">
                  {device}
                  {isDetecting && <AnimatedDots />}
                </div>
              </div>
            </div>

            {/* Battery & System */}
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-[10px] font-mono text-zinc-500 uppercase">
                  <Battery className="w-3 h-3" /> Energy Matrix
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-lg font-mono text-white">
                    {battery !== null ? `${battery}%` : 'N/A'}
                  </div>
                  {battery !== null && (
                    <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden border border-white/10 max-w-[120px]">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${battery}%`, backgroundColor: isCharging ? '#10b981' : '#06b6d4' }}
                        className="h-full shadow-[0_0_10px_rgba(6,182,212,0.5)]"
                      />
                    </div>
                  )}
                  {isCharging && <span className="text-[8px] font-mono text-emerald-400 animate-pulse">RECHARGING</span>}
                </div>
              </div>
              <div className="space-y-1 text-[10px] font-mono uppercase">
                <div className="text-zinc-500 mb-1">Timezone / Link Stability</div>
                <div className="flex items-center gap-2 text-purple-400">
                  <Clock className="w-3 h-3" /> {timezone}
                </div>
              </div>
            </div>

            {/* Connectivity & Metadata */}
            <div className="space-y-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-[10px] font-mono text-zinc-500 uppercase">
                  <Compass className="w-3 h-3" /> Navigation Interface
                </div>
                <div className="text-sm font-mono text-zinc-300">
                  Browser: <span className="text-cyan-400">{browser}</span>
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-[10px] font-mono text-zinc-500 uppercase">
                  <Monitor className="w-3 h-3" /> Signal Output
                </div>
                <div className="text-[10px] font-mono text-zinc-400">
                  Res: <span className="text-white">{screen}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Always Visible Geographic Globe Simulation */}
          <div className="mt-8 pt-6 border-t border-white/5 flex flex-col items-center justify-center">
             <div className="text-[10px] sm:text-xs font-mono text-cyan-500 uppercase tracking-widest text-center mb-2">
               {extraData?.lat ? 'Satellite Uplink Established' : 'Establishing Satellite Link...'}
             </div>
             <GlobeVisualization lat={extraData?.lat || 23.8103} long={extraData?.long || 90.4125} />
          </div>

          {/* Expandable Section */}
          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="mt-2 pt-6 border-t border-white/5">
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                    <ExtraItem icon={Database} label="Country Code" value={extraData?.countryCode} />
                    <ExtraItem icon={MapPin} label="Capital" value={extraData?.capital} />
                    <ExtraItem icon={Radio} label="Postal Code" value={extraData?.postal} />
                    <ExtraItem icon={Monitor} label="IP Type" value={extraData?.type} />
                    <ExtraItem icon={Globe} label="Continent" value={extraData?.continent} />
                    <ExtraItem icon={MapPin} label="Coordinates" value={extraData?.lat ? `${extraData.lat}, ${extraData.long}` : 'N/A'} />
                    <ExtraItem icon={Network} label="ASN" value={extraData?.asn} />
                    <ExtraItem icon={Server} label="Provider" value={extraData?.isp} />
                    <ExtraItem icon={Globe} label="Borders" value={extraData?.borders} />
                    <ExtraItem icon={Compass} label="Domain" value={extraData?.domain} />
                    <div className="col-span-2 space-y-1">
                      <div className="text-[8px] font-mono text-zinc-600 uppercase tracking-widest">Organization</div>
                      <div className="text-[10px] font-mono text-cyan-500/80 truncate">{extraData?.org}</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Reveal Button */}
          <div className="mt-8 flex justify-center">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="flex items-center gap-2 text-[10px] font-mono text-cyan-400/60 hover:text-cyan-400 transition-colors uppercase tracking-widest group"
            >
              {isExpanded ? (
                <>Hide Deep Data <ChevronUp className="w-3 h-3 group-hover:-translate-y-0.5 transition-transform" /></>
              ) : (
                <>Reveal More Data <ChevronDown className="w-3 h-3 group-hover:translate-y-0.5 transition-transform" /></>
              )}
            </button>
          </div>

          <div className="mt-6 pt-4 border-t border-white/5 flex justify-between items-center bg-black/20 -mx-6 px-6 py-2">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
              <span className="text-[9px] font-mono text-emerald-500 uppercase tracking-widest">Neural Link: Encrypted</span>
            </div>
            <div className="text-[8px] font-mono text-zinc-600 uppercase">
              U-HASH: {Math.random().toString(36).substring(2, 10).toUpperCase()}
            </div>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute -bottom-6 -right-6 p-2 opacity-5 scale-150 rotate-12">
          <Network className="w-24 h-24 text-cyan-500" />
        </div>
      </motion.div>
    </div>
  );
}

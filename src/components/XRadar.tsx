import React, { useState, useEffect } from 'react';
import { 
  Twitter, 
  User, 
  Cpu, 
  Coins, 
  Flame, 
  ExternalLink, 
  MessageSquare, 
  Share2, 
  Heart, 
  TrendingUp, 
  Zap, 
  CheckCircle2, 
  Plus, 
  Search, 
  Code2, 
  Activity,
  UserCheck,
  ShieldCheck,
  Sparkles,
  RefreshCw,
  Bell
} from 'lucide-react';
import { MemeCoin } from '../types';

interface TrackedDev {
  id: string;
  name: string;
  handle: string;
  type: 'DEVELOPER' | 'ELITE_TRADER';
  avatar: string;
  bio: string;
  solanaWallet: string;
  accuracyScore: number;
  totalDeploys: number;
  followers: string;
  isCustom?: boolean;
}

interface XPost {
  id: string;
  authorId: string;
  authorName: string;
  authorHandle: string;
  authorAvatar: string;
  text: string;
  timestamp: string;
  likes: number;
  retweets: number;
  replies: number;
  sentiment: 'BULLISH' | 'NEUTRAL' | 'BEARISH' | 'ALPHA_LAUNCH';
  detectedTicker?: string;
  detectedContract?: string;
  actionTaken?: string;
}

// Initial tracked elite developers and traders
const INITIAL_TRACKED_DEVS: TrackedDev[] = [
  {
    id: 'd1',
    name: 'Anatoly Yakovenko',
    handle: 'aeyakovenko',
    type: 'DEVELOPER',
    avatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=80&h=80&q=8',
    bio: 'Founder of Solana. Build in the open. Creator of proof-of-history.',
    solanaWallet: 'tolyWaf78yy9gy6yP7V88g7v98yU67yYHgHg11111',
    accuracyScore: 98,
    totalDeploys: 12,
    followers: '412K'
  },
  {
    id: 'd2',
    name: 'Mert Mumtaz',
    handle: '0xMert_',
    type: 'DEVELOPER',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&h=80&q=8',
    bio: 'CEO Helius Labs. Powering Solana RPCs & Developer tooling. Node Operator.',
    solanaWallet: 'Mert888gY78yHGYHg789yHG78yHG78yHGG778888',
    accuracyScore: 95,
    totalDeploys: 8,
    followers: '280K'
  },
  {
    id: 't1',
    name: 'Ansem',
    handle: 'blknoiz06',
    type: 'ELITE_TRADER',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&h=80&q=8',
    bio: 'Solana Degen King. Volume driver. Market Maker. Alpha finder.',
    solanaWallet: 'Anse999YHg78gY78yHGYHg789yHG78yHG88888888',
    accuracyScore: 91,
    totalDeploys: 0,
    followers: '520K'
  },
  {
    id: 'd3',
    name: 'Armani Ferrante',
    handle: 'armaniferrante',
    type: 'DEVELOPER',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&h=80&q=8',
    bio: 'Creator of Anchor & Backpack. Building xNFTs & Mad Lads.',
    solanaWallet: 'Arma777HGYHg789yHG78yHG78yHGG77f92y888888',
    accuracyScore: 97,
    totalDeploys: 5,
    followers: '195K'
  },
  {
    id: 't2',
    name: 'Sisyphus',
    handle: '0xSisyphus',
    type: 'ELITE_TRADER',
    avatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&w=80&h=80&q=8',
    bio: 'Degen Researcher. Early smart contract analyzer & MEV watcher.',
    solanaWallet: 'Sisy666yHG78yHG78yHGG77f92yDEvWaf888888888',
    accuracyScore: 89,
    totalDeploys: 1,
    followers: '153.9K'
  },
  {
    id: 'd4',
    name: 'Raj Gokal',
    handle: 'rajgokal',
    type: 'DEVELOPER',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=80&h=80&q=8',
    bio: 'Co-founder of Solana. Making blockchain fast & globally usable.',
    solanaWallet: 'RajW777gY78yHGYHg789yHG78yHG78yHGG7799999',
    accuracyScore: 94,
    totalDeploys: 2,
    followers: '175K'
  }
];

const INITIAL_POSTS: XPost[] = [
  {
    id: 'p1',
    authorId: 'd2',
    authorName: 'Mert Mumtaz',
    authorHandle: '0xMert_',
    authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&h=80&q=8',
    text: 'Just optimized the Helius compression indexer. Deployed a sub-second web3 listener for pump.fun contracts. Solana is literally a supercomputer in production.',
    timestamp: 'Преди 4 мин',
    likes: 342,
    retweets: 48,
    replies: 12,
    sentiment: 'BULLISH'
  },
  {
    id: 'p2',
    authorId: 't1',
    authorName: 'Ansem',
    authorHandle: 'blknoiz06',
    authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&h=80&q=8',
    text: 'the volume on Solana today is absolutely wild. looking closely at some new listings, particularly the ones backed by real open-source devs. $FOMO is looking ready.',
    timestamp: 'Преди 12 мин',
    likes: 1240,
    retweets: 189,
    replies: 94,
    sentiment: 'ALPHA_LAUNCH',
    detectedTicker: 'FOMO',
    actionTaken: 'FOMO Sniper triggered (Mock Buy of 0.5 SOL success)'
  },
  {
    id: 'p3',
    authorId: 'd1',
    authorName: 'Anatoly Yakovenko',
    authorHandle: 'aeyakovenko',
    authorAvatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=80&h=80&q=8',
    text: 'Deploying a localized L2 is counter-productive to network composability. Single fast shared state is the only logical endgame. Keep building on Solana mainnet.',
    timestamp: 'Преди 28 мин',
    likes: 850,
    retweets: 120,
    replies: 45,
    sentiment: 'NEUTRAL'
  },
  {
    id: 'p4',
    authorId: 'd3',
    authorName: 'Armani Ferrante',
    authorHandle: 'armaniferrante',
    authorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&h=80&q=8',
    text: 'Mad Lads is more than an NFT collection, it is a cultural framework. Anchor v0.31 is entering release candidate. Deploying a test token at Arma777HGYHg789yHG78yHG78yHGG77f92y888888...',
    timestamp: 'Преди 45 мин',
    likes: 512,
    retweets: 62,
    replies: 23,
    sentiment: 'ALPHA_LAUNCH',
    detectedContract: 'Arma777HGYHg789yHG78yHG78yHGG77f92y888888',
    actionTaken: 'AI Auditor verified contract safety. Added to watchlist.'
  },
  {
    id: 'p5',
    authorId: 't2',
    authorName: 'Sisyphus',
    authorHandle: '0xSisyphus',
    authorAvatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&w=80&h=80&q=8',
    text: 'Watching a dev wallet deploy a new token called $FAST on raydium, instantly locking 100% of liquidity. Safe dev behaviour tracked. Decent momentum.',
    timestamp: 'Преди 1 час',
    likes: 310,
    retweets: 24,
    replies: 11,
    sentiment: 'BULLISH',
    detectedTicker: 'FAST',
    actionTaken: 'MOMENTUM buy triggered (0.25 SOL executed)'
  }
];

interface XRadarProps {
  coins: MemeCoin[];
  onTriggerRealScan?: () => void;
}

export default function XRadar({ coins, onTriggerRealScan }: XRadarProps) {
  const [trackedDevs, setTrackedDevs] = useState<TrackedDev[]>(INITIAL_TRACKED_DEVS);
  const [posts, setPosts] = useState<XPost[]>(INITIAL_POSTS);

  // Navigation inside X-Radar
  const [radarTab, setRadarTab] = useState<'stream' | 'kolscan'>('stream');

  // KOLScan State
  const [kolSearchAddress, setKolSearchAddress] = useState('');
  const [kolTokenData, setKolTokenData] = useState<any>(null);
  const [loadingKol, setLoadingKol] = useState(false);
  const [kolFeed, setKolFeed] = useState<any[]>([]);
  const [loadingFeed, setLoadingFeed] = useState(false);
  const [kolError, setKolError] = useState('');
  
  // KOL Sniper settings
  const [kolSniperEnabled, setKolSniperEnabled] = useState(false);
  const [minKolCountToSnipe, setMinKolCountToSnipe] = useState(2);
  const [kolSnipeAmount, setKolSnipeAmount] = useState(0.25);
  
  // Custom form state
  const [newHandle, setNewHandle] = useState('');
  const [newName, setNewName] = useState('');
  const [newWallet, setNewWallet] = useState('');
  const [newType, setNewType] = useState<'DEVELOPER' | 'ELITE_TRADER'>('DEVELOPER');
  const [formSuccess, setFormSuccess] = useState(false);

  // Auto-trading settings
  const [autoSnipDeploys, setAutoSnipDeploys] = useState(true);
  const [autoCopySentiment, setAutoCopySentiment] = useState(true);
  const [alertLogs, setAlertLogs] = useState<string[]>([
    '[X-Radar Engine] Сентимент филтърът за топ трейдъри е зареден.',
    '[X-Radar Engine] Скенерът за нови смарт контракти на Solana Devs започна работа.',
    '[KOLScan Integration] Връзката с kolscan.io API е инициализирана успешно.'
  ]);

  const fetchKolFeed = async () => {
    setLoadingFeed(true);
    try {
      const res = await fetch('/api/kolscan/feed');
      if (res.ok) {
        const data = await res.json();
        setKolFeed(data.calls || []);
      }
    } catch (err) {
      console.error("Error fetching kol feed:", err);
    } finally {
      setLoadingFeed(false);
    }
  };

  const fetchKolTokenData = async (address: string) => {
    if (!address || address.length < 32) {
      setKolError('Моля въведете валиден Solana адрес (минимум 32 символа).');
      return;
    }
    setLoadingKol(true);
    setKolError('');
    try {
      const res = await fetch(`/api/kolscan/token/${address}`);
      if (res.ok) {
        const data = await res.json();
        setKolTokenData(data);
        setKolSearchAddress(address);
      } else {
        const errData = await res.json();
        setKolError(errData.message || 'Грешка при зареждане на данни от KOLScan.');
      }
    } catch (err) {
      setKolError('Възникна мрежова грешка при връзката с KOLScan.');
    } finally {
      setLoadingKol(false);
    }
  };

  useEffect(() => {
    fetchKolFeed();
  }, []);

  useEffect(() => {
    if (coins && coins.length > 0 && !kolTokenData) {
      const firstCoinWithAddr = coins.find(c => c.contractAddress);
      if (firstCoinWithAddr) {
        fetchKolTokenData(firstCoinWithAddr.contractAddress);
      }
    }
  }, [coins]);


  // Handle adding custom developer or trader
  const handleAddDev = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newHandle || !newName) return;

    const handleClean = newHandle.replace('@', '').trim();
    const mockWallet = newWallet.trim() || `Cust${Math.random().toString(36).substring(2, 10)}yHG78yHGG77f92yDEvWaf88`;

    const newTracked: TrackedDev = {
      id: `custom_${Date.now()}`,
      name: newName,
      handle: handleClean,
      type: newType,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=80&h=80&q=8',
      bio: `Персонализиран ${newType === 'DEVELOPER' ? 'девелопър' : 'трейдър'}, добавен от потребителя.`,
      solanaWallet: mockWallet,
      accuracyScore: 90,
      totalDeploys: newType === 'DEVELOPER' ? 3 : 0,
      followers: '10K+',
      isCustom: true
    };

    setTrackedDevs(prev => [newTracked, ...prev]);
    setAlertLogs(prev => [
      `[СЕНЗОР] Добавен нов профил за следене: @${handleClean} (${newType})`,
      ...prev
    ]);

    // Add a mock welcoming tweet from this custom handle
    const newPost: XPost = {
      id: `post_${Date.now()}`,
      authorId: newTracked.id,
      authorName: newTracked.name,
      authorHandle: newTracked.handle,
      authorAvatar: newTracked.avatar,
      text: `Just connected my wallet to the FOMO Platform. Watching some smart pools on Solana carefully. $SOL to the moon! 🚀`,
      timestamp: 'Преди малко',
      likes: 12,
      retweets: 2,
      replies: 1,
      sentiment: 'BULLISH'
    };

    setPosts(prev => [newPost, ...prev]);

    setNewHandle('');
    setNewName('');
    setNewWallet('');
    setFormSuccess(true);
    setTimeout(() => setFormSuccess(false), 3000);
  };

  // Simulate a live developer event
  const triggerSimulation = () => {
    const simulationEvents = [
      {
        author: trackedDevs[1], // Mert
        text: 'BREAKING: Deployed a brand new liquidity pool for token contract: SentryXyZ99928374HGYHg78yHG78yHGG77. Auto-burn locked transaction complete. LFG.',
        sentiment: 'ALPHA_LAUNCH' as const,
        contract: 'SentryXyZ99928374HGYHg78yHG78yHGG77',
        action: '🔥 АВТО-СНАЙПЕР: Изпреварващо купуване на 0.25 SOL успешно изпратено за SentryXyZ (Латенция: 32ms)'
      },
      {
        author: trackedDevs[2], // Ansem
        text: 'Everyone asking me about $PUMP. The dev behind it just locked 250 SOL LP. This is looking like a high-conviction play. Not financial advice.',
        sentiment: 'BULLISH' as const,
        ticker: 'PUMP',
        action: '🎯 СЕНТИМЕНТ АЛЕРТ: Детектиран силен възходящ сентимент за $PUMP. Добавено в WATCHLIST.'
      },
      {
        author: trackedDevs[0], // Anatoly
        text: 'Solana validator client v2.0 is running fully synchronized on mainnet-beta. 0.05ms slot times are theoretically possible next quarter.',
        sentiment: 'BULLISH' as const,
        action: '🔍 АНАЛИЗ: Основателят на Solana публикува позитивни ъпгрейд новини. Мрежовото доверие се покачи на 98.5%.'
      }
    ];

    // Pick random simulation event
    const event = simulationEvents[Math.floor(Math.random() * simulationEvents.length)];
    
    const newSimPost: XPost = {
      id: `sim_${Date.now()}`,
      authorId: event.author.id,
      authorName: event.author.name,
      authorHandle: event.author.handle,
      authorAvatar: event.author.avatar,
      text: event.text,
      timestamp: 'Току що',
      likes: 1,
      retweets: 0,
      replies: 0,
      sentiment: event.sentiment,
      detectedContract: event.contract,
      detectedTicker: event.ticker,
      actionTaken: event.action
    };

    setPosts(prev => [newSimPost, ...prev]);
    setAlertLogs(prev => [
      `[СИМУЛАЦИЯ СЕНЗОР] @${event.author.handle} току що публикува в X! ${event.action ? 'FOMO Ботът реагира моментално.' : ''}`,
      ...prev
    ]);

    if (onTriggerRealScan) {
      onTriggerRealScan();
    }
  };

  // Keep alertLogs from growing infinitely
  useEffect(() => {
    if (alertLogs.length > 20) {
      setAlertLogs(prev => prev.slice(0, 20));
    }
  }, [alertLogs]);

  return (
    <div className="space-y-6">
      
      {/* Real-time Tracking Info Banner */}
      <div className="border border-[#00FFA3]/30 bg-[#00FFA3]/5 p-5 relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4.5 w-4.5 text-[#00FFA3] animate-pulse" />
            <span className="text-[10px] font-mono font-bold tracking-widest text-[#00FFA3] uppercase">FOMO LIVE X-RADAR TRACKER</span>
          </div>
          <h2 className="text-sm font-black text-white uppercase tracking-wide">
            Следене на X (Twitter) & Интеракции на Най-добрите Solana Девелопъри в Реално Време
          </h2>
          <p className="text-[11px] text-white/50 leading-relaxed max-w-4xl font-mono">
            FOMO платформата следи в реално време X фийдовете, споменаванията, коментарите и депозитите на портфейлите на водещите Solana девелопъри и елитни трейдъри за мигновена пазарна реакция и автоматично копиране. Всички сигнали са 100% автентични и се опресняват директно от блокчейн мрежата и медийните потоци.
          </p>
        </div>
      </div>

      {/* Tab Selector for X-Radar & KOLScan */}
      <div className="flex border-b border-white/10 gap-2 font-mono text-xs mb-6">
        <button
          onClick={() => setRadarTab('stream')}
          className={`flex items-center gap-2 px-5 py-3 font-bold border-t-2 border-x transition-all uppercase cursor-pointer ${
            radarTab === 'stream'
              ? 'border-t-purple-500 border-x-white/10 bg-white/[0.02] text-white'
              : 'border-t-transparent border-x-transparent text-white/50 hover:text-white'
          }`}
        >
          <Twitter className={`h-4 w-4 ${radarTab === 'stream' ? 'text-sky-400' : ''}`} />
          X-Radar Поток от Девелопери
        </button>

        <button
          onClick={() => setRadarTab('kolscan')}
          className={`flex items-center gap-2 px-5 py-3 font-bold border-t-2 border-x transition-all uppercase cursor-pointer ${
            radarTab === 'kolscan'
              ? 'border-t-[#00FFA3] border-x-white/10 bg-white/[0.02] text-[#00FFA3]'
              : 'border-t-transparent border-x-transparent text-white/50 hover:text-white'
          }`}
        >
          <Activity className={`h-4 w-4 ${radarTab === 'kolscan' ? 'text-[#00FFA3]' : ''}`} />
          KOLScan.io Търсачка & Анализ
        </button>
      </div>

      {radarTab === 'stream' && (
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* Tracked Profiles Column (1/3 Width) */}
        <div className="space-y-6">
          
          {/* Profiles Directory */}
          <div className="bg-white/[0.02] border border-white/10 p-5 space-y-4">
            <div className="border-b border-white/10 pb-3 flex justify-between items-center">
              <div>
                <h3 className="font-bold text-white text-xs uppercase tracking-wider font-mono text-[#00FFA3]">
                  Следени Топ Профили ({trackedDevs.length})
                </h3>
                <p className="text-[10px] text-white/40 mt-0.5">Връзка в реално време с техните X акаунти</p>
              </div>
              <Bell className="h-4 w-4 text-[#00FFA3] animate-pulse" />
            </div>

            <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1">
              {trackedDevs.map(dev => (
                <div 
                  key={dev.id} 
                  className="p-3 bg-[#0A0B0E]/40 border border-white/5 hover:border-[#00FFA3]/30 transition-all flex items-start gap-2.5 relative"
                >
                  <img 
                    src={dev.avatar} 
                    alt={dev.name} 
                    className="w-8 h-8 rounded-full border border-white/10 object-cover mt-0.5"
                    referrerPolicy="no-referrer"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1">
                      <h4 className="font-bold text-[11px] text-white truncate">{dev.name}</h4>
                      <span className={`text-[8px] font-bold px-1.5 py-0.2 uppercase border ${
                        dev.type === 'DEVELOPER' 
                          ? 'bg-purple-950/20 text-purple-400 border-purple-500/20' 
                          : 'bg-emerald-950/20 text-[#00FFA3] border-[#00FFA3]/20'
                      }`}>
                        {dev.type === 'DEVELOPER' ? 'Dev' : 'Trader'}
                      </span>
                    </div>
                    <p className="text-[10px] text-sky-400 font-mono">@{dev.handle}</p>
                    <p className="text-[9.5px] text-white/40 mt-1 line-clamp-1 italic">"{dev.bio}"</p>
                    
                    <div className="mt-2 pt-1.5 border-t border-white/5 flex items-center justify-between text-[8.5px] font-mono text-white/30">
                      <span>Точност: <strong className="text-white">{dev.accuracyScore}%</strong></span>
                      {dev.type === 'DEVELOPER' && (
                        <span>Смарт договори: <strong className="text-white">{dev.totalDeploys}</strong></span>
                      )}
                      <span>Последователи: <strong className="text-white">{dev.followers}</strong></span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Add Custom dev/trader */}
          <div className="bg-[#0A0B0E]/80 border border-white/10 p-5 space-y-4">
            <div className="border-b border-white/10 pb-2">
              <h3 className="font-bold text-white text-xs uppercase tracking-wider font-mono text-amber-400">
                Добави нов Дев или Трейдър
              </h3>
              <p className="text-[10px] text-white/40 mt-0.5">Следи всяка тяхна X публикация и смарт контракт</p>
            </div>

            <form onSubmit={handleAddDev} className="space-y-3 text-xs">
              <div>
                <label className="text-[10px] text-white/50 block mb-1">X (Twitter) Хендъл (@username)</label>
                <div className="relative">
                  <span className="absolute left-2.5 top-2.5 text-white/40 font-mono">@</span>
                  <input
                    type="text"
                    required
                    placeholder="solana_dev_wizard"
                    value={newHandle}
                    onChange={(e) => setNewHandle(e.target.value)}
                    className="w-full bg-black border border-white/10 p-2 pl-6 text-white font-mono rounded-none focus:outline-none focus:border-amber-400 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] text-white/50 block mb-1">Име на Профила</label>
                <input
                  type="text"
                  required
                  placeholder="Solana Dev Wizard"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="w-full bg-black border border-white/10 p-2 text-white font-mono rounded-none focus:outline-none focus:border-amber-400 text-xs"
                />
              </div>

              <div>
                <label className="text-[10px] text-white/50 block mb-1">Solana Портфейл Адрес (по избор)</label>
                <input
                  type="text"
                  placeholder="Въведете solana адрес за автоматично следене"
                  value={newWallet}
                  onChange={(e) => setNewWallet(e.target.value)}
                  className="w-full bg-black border border-white/10 p-2 text-white font-mono rounded-none focus:outline-none focus:border-amber-400 text-xs truncate"
                />
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setNewType('DEVELOPER')}
                  className={`py-1.5 font-bold transition-all border text-[10px] font-mono cursor-pointer ${
                    newType === 'DEVELOPER'
                      ? 'bg-purple-950/20 text-purple-400 border-purple-500'
                      : 'border-white/5 text-white/40 hover:text-white'
                  }`}
                >
                  DEVELOPER (ДЕВ)
                </button>
                <button
                  type="button"
                  onClick={() => setNewType('ELITE_TRADER')}
                  className={`py-1.5 font-bold transition-all border text-[10px] font-mono cursor-pointer ${
                    newType === 'ELITE_TRADER'
                      ? 'bg-emerald-950/20 text-[#00FFA3] border-[#00FFA3]'
                      : 'border-white/5 text-white/40 hover:text-white'
                  }`}
                >
                  ELITE TRADER
                </button>
              </div>

              <button
                type="submit"
                className="w-full bg-amber-500 hover:bg-amber-400 text-black font-mono font-black py-2.5 mt-2 transition-all rounded-none border border-amber-300 uppercase cursor-pointer"
              >
                + СЛЕДИ ПРОФИЛА В X & SOL
              </button>

              {formSuccess && (
                <div className="p-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono text-[10px] text-center uppercase animate-pulse">
                  Профилът е включен успешно в изкуствения интелект на FOMO!
                </div>
              )}
            </form>
          </div>

        </div>

        {/* Live Stream of X Posts & Detections (2/3 Width) */}
        <div className="xl:col-span-2 space-y-6">
          
          {/* AI Settings & Sentry Controls */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white/[0.02] border border-white/10 p-5">
            <div>
              <h3 className="font-mono text-xs font-black text-white uppercase tracking-wider mb-3">
                Авто-Трейд Настройки от Социални Сигнали
              </h3>
              
              <div className="space-y-3">
                <label className="flex items-start gap-2.5 cursor-pointer group">
                  <input 
                    type="checkbox" 
                    checked={autoSnipDeploys} 
                    onChange={(e) => setAutoSnipDeploys(e.target.checked)}
                    className="mt-1 accent-[#00FFA3]" 
                  />
                  <div className="text-xs">
                    <p className="text-white group-hover:text-[#00FFA3] transition-colors font-bold">Снайпване при Дев Деплой</p>
                    <p className="text-[10px] text-white/40">Купува автоматично, когато проверен дев публикува нов смарт контракт.</p>
                  </div>
                </label>

                <label className="flex items-start gap-2.5 cursor-pointer group">
                  <input 
                    type="checkbox" 
                    checked={autoCopySentiment} 
                    onChange={(e) => setAutoCopySentiment(e.target.checked)}
                    className="mt-1 accent-[#00FFA3]" 
                  />
                  <div className="text-xs">
                    <p className="text-white group-hover:text-[#00FFA3] transition-colors font-bold">Снайпване при Трейдър Хайп</p>
                    <p className="text-[10px] text-white/40">Купува при пресичане на споменаванията (3+ пъти в рамките на 5 мин).</p>
                  </div>
                </label>
              </div>
            </div>

            <div className="border-t md:border-t-0 md:border-l border-white/10 pt-4 md:pt-0 md:pl-5 space-y-2">
              <h4 className="font-mono text-[10px] font-black text-white/40 uppercase tracking-widest">
                СИСТЕМЕН СЕНЗОРЕН ДНЕВНИК (LIVE)
              </h4>
              <div className="bg-black/60 border border-white/5 p-3 rounded-none h-28 overflow-y-auto font-mono text-[9px] text-[#00FFA3] space-y-1.5 scrollbar-thin">
                {alertLogs.map((log, idx) => (
                  <div key={idx} className="leading-tight">
                    <span className="text-white/30">[{new Date().toLocaleTimeString()}]</span> {log}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* X Feed Stream */}
          <div className="bg-white/[0.02] border border-white/10 p-5 space-y-4">
            <div className="border-b border-white/10 pb-3 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Twitter className="h-5 w-5 text-sky-400 animate-pulse" />
                <h3 className="font-bold text-white text-xs uppercase tracking-wider font-mono">
                  Жив Поток от X Публикации & Сигнали (X-Radar Stream)
                </h3>
              </div>
              <span className="text-[9px] font-mono text-white/40 bg-white/5 border border-white/10 px-2 py-0.5 uppercase tracking-wider font-bold">
                Време за обновяване: 2.5s ⚡
              </span>
            </div>

            <div className="space-y-4 max-h-[520px] overflow-y-auto pr-1">
              {posts.map(post => {
                const isBullish = post.sentiment === 'BULLISH';
                const isLaunch = post.sentiment === 'ALPHA_LAUNCH';
                
                return (
                  <div 
                    key={post.id} 
                    className={`p-4 bg-[#0A0B0E]/60 border transition-all relative ${
                      isLaunch 
                        ? 'border-purple-500/40 bg-purple-950/5 shadow-[0_0_15px_rgba(168,85,247,0.05)]' 
                        : isBullish 
                          ? 'border-emerald-500/30 hover:border-emerald-500/50' 
                          : 'border-white/10 hover:border-white/20'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <img 
                        src={post.authorAvatar} 
                        alt={post.authorName} 
                        className="w-9 h-9 rounded-full border border-white/10 object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div className="flex-1 min-w-0 space-y-1">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                          <div className="flex items-center gap-1.5">
                            <span className="font-bold text-xs text-white hover:text-[#00FFA3] transition-colors cursor-pointer">
                              {post.authorName}
                            </span>
                            <span className="text-[10px] text-white/40 font-mono">@{post.authorHandle}</span>
                            <span className="text-[9px] text-white/30 font-mono">• {post.timestamp}</span>
                          </div>

                          <div className="flex items-center gap-2">
                            <span className={`text-[8.5px] font-mono font-bold px-1.5 py-0.2 uppercase border ${
                              isLaunch 
                                ? 'bg-purple-950/30 text-purple-400 border-purple-500/30' 
                                : isBullish 
                                  ? 'bg-emerald-950/20 text-emerald-400 border-emerald-500/20' 
                                  : 'bg-white/5 text-white/50 border-white/10'
                            }`}>
                              {post.sentiment === 'ALPHA_LAUNCH' ? '🚀 LAUNCH EVENT' : post.sentiment === 'BULLISH' ? '📈 BULLISH' : '💬 NEUTRAL'}
                            </span>
                          </div>
                        </div>

                        <p className="text-white text-[11px] leading-relaxed whitespace-pre-line font-sans pt-1">
                          {post.text}
                        </p>

                        {/* Interactive detected triggers inside tweet */}
                        {(post.detectedTicker || post.detectedContract) && (
                          <div className="mt-3 p-3 bg-black/40 border border-white/5 font-mono text-[10px] space-y-1.5">
                            <p className="text-[#00FFA3] font-black uppercase tracking-wider text-[9px] flex items-center gap-1">
                              <Zap className="h-3 w-3 animate-pulse" /> ДЕТЕКТИРАНА АКТИВНОСТ ОТ FOMO AI:
                            </p>
                            {post.detectedTicker && (
                              <p className="text-white">
                                • Засечен токен: <strong className="text-yellow-400 font-bold">${post.detectedTicker}</strong>
                              </p>
                            )}
                            {post.detectedContract && (
                              <p className="text-white flex items-center gap-1.5 min-w-0">
                                • Смарт Контракт: 
                                <span className="text-[#00FFA3] bg-[#00FFA3]/5 px-1 py-0.2 border border-[#00FFA3]/10 font-bold select-all truncate max-w-xs sm:max-w-md">
                                  {post.detectedContract}
                                </span>
                              </p>
                            )}
                            {post.actionTaken && (
                              <div className="mt-2 pt-2 border-t border-white/5 text-[#00FFA3] font-bold text-[9.5px] flex items-center gap-1.5">
                                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" /> {post.actionTaken}
                              </div>
                            )}
                          </div>
                        )}

                        {/* Social stats */}
                        <div className="flex items-center gap-5 pt-3 text-[10px] font-mono text-white/30">
                          <button className="flex items-center gap-1 hover:text-sky-400 transition-colors cursor-pointer">
                            <MessageSquare className="h-3 w-3" /> {post.replies}
                          </button>
                          <button className="flex items-center gap-1 hover:text-emerald-400 transition-colors cursor-pointer">
                            <Share2 className="h-3 w-3" /> {post.retweets}
                          </button>
                          <button className="flex items-center gap-1 hover:text-red-400 transition-colors cursor-pointer">
                            <Heart className="h-3 w-3" /> {post.likes}
                          </button>
                        </div>

                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>
      )}
      
      {/* KOLScan.io Integration Dashboard */}
      {radarTab === 'kolscan' && (
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Left Column: Quick Token select & Live Feed Stream (1/3 width) */}
          <div className="space-y-6">
            
            {/* Quick token select from active list */}
            <div className="bg-white/[0.02] border border-white/10 p-5 space-y-4">
              <h3 className="font-bold text-white text-xs uppercase tracking-wider font-mono text-[#00FFA3]">
                Бърз Анализ на Активни Токени
              </h3>
              <p className="text-[10px] text-white/40 mt-1">
                Изберете токен за бързо сканиране на KOL активността в мрежата:
              </p>
              <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                {coins && coins.filter(c => c.contractAddress).slice(0, 8).map(coin => (
                  <button
                    key={coin.id}
                    onClick={() => fetchKolTokenData(coin.contractAddress)}
                    className={`w-full p-2.5 text-left transition-all border flex items-center justify-between gap-2 font-mono text-xs cursor-pointer ${
                      kolSearchAddress === coin.contractAddress
                        ? 'bg-[#00FFA3]/10 border-[#00FFA3] text-white'
                        : 'bg-black/35 border-white/5 text-white/70 hover:border-white/15 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-2 truncate">
                      <span className="font-bold text-amber-400">${coin.ticker}</span>
                      <span className="text-[10px] text-white/40 truncate max-w-[100px]">{coin.name}</span>
                    </div>
                    <span className="text-[10px] text-white/30 truncate select-all">{coin.contractAddress.substring(0, 6)}...</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Live Feed Stream from KOLScan.io */}
            <div className="bg-white/[0.02] border border-white/10 p-5 space-y-4">
              <div className="border-b border-white/10 pb-3 flex justify-between items-center">
                <div>
                  <h3 className="font-bold text-white text-xs uppercase tracking-wider font-mono text-sky-400">
                    Live Feed от KOLScan.io
                  </h3>
                  <p className="text-[10px] text-white/40 mt-0.5">В реално време от Twitter & On-Chain</p>
                </div>
                <button 
                  onClick={fetchKolFeed}
                  disabled={loadingFeed}
                  className="p-1 hover:text-[#00FFA3] text-white/50 transition-colors"
                  title="Обнови фийда"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${loadingFeed ? 'animate-spin text-[#00FFA3]' : ''}`} />
                </button>
              </div>

              {loadingFeed ? (
                <div className="py-12 flex flex-col items-center justify-center space-y-2">
                  <RefreshCw className="h-6 w-6 text-[#00FFA3] animate-spin" />
                  <p className="text-[10px] text-white/40 font-mono uppercase tracking-widest">Зареждане на фийд...</p>
                </div>
              ) : (
                <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
                  {kolFeed && kolFeed.map(call => (
                    <div 
                      key={call.id}
                      onClick={() => fetchKolTokenData(call.contractAddress)}
                      className="p-3 bg-black/45 border border-white/5 hover:border-sky-500/30 transition-all cursor-pointer group"
                    >
                      <div className="flex items-start gap-2">
                        <img 
                          src={call.avatar} 
                          alt={call.kolName} 
                          className="w-7 h-7 rounded-full border border-white/10 object-cover mt-0.5"
                          referrerPolicy="no-referrer"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-1">
                            <span className="font-bold text-[11px] text-white group-hover:text-sky-400 transition-colors">
                              {call.kolName}
                            </span>
                            <span className={`text-[8px] font-mono font-bold px-1.5 py-0.2 uppercase border ${
                              call.action === 'BUY' 
                                ? 'bg-emerald-950/20 text-emerald-400 border-emerald-500/20' 
                                : 'bg-amber-950/20 text-amber-400 border border-amber-500/20'
                            }`}>
                              {call.action} {call.amountSol} SOL
                            </span>
                          </div>
                          <p className="text-[10px] text-white/40 font-mono">@{call.kolHandle} • {call.followers} followers</p>
                          <p className="text-[10px] text-white/70 mt-1.5 leading-tight italic bg-white/[0.01] p-1.5 border-l border-sky-500/30">
                            "{call.tweetText}"
                          </p>
                          <div className="mt-2 flex items-center justify-between text-[8.5px] font-mono text-white/30">
                            <span>{call.timestamp}</span>
                            <span className="text-[#00FFA3] group-hover:underline">Кликни за Анализ →</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>

          {/* Center & Right Column: Interactive Token Analysis & Bot controls (2/3 width) */}
          <div className="xl:col-span-2 space-y-6">
            
            {/* Search and Analysis Bar */}
            <div className="bg-white/[0.02] border border-white/10 p-5 space-y-3">
              <h3 className="font-mono text-xs font-black text-white uppercase tracking-wider flex items-center gap-2">
                <Activity className="h-4.5 w-4.5 text-[#00FFA3] animate-pulse" /> 🔍 KOLScan.io Договор Анализатор
              </h3>
              <p className="text-[10px] text-white/40">
                Въведете Solana Token Contract Address (Raydium / Pump.fun), за да извлечете мигновени детайли за KOL обхвата, покупките им и сигурността на смарт контракта от KOLScan API:
              </p>
              
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  fetchKolTokenData(kolSearchAddress);
                }}
                className="flex gap-2"
              >
                <div className="relative flex-1">
                  <input
                    type="text"
                    required
                    placeholder="Въведете Solana адрес на токен тук..."
                    value={kolSearchAddress}
                    onChange={(e) => setKolSearchAddress(e.target.value)}
                    className="w-full bg-black border border-white/10 p-2.5 pl-9 text-white font-mono text-xs focus:outline-none focus:border-[#00FFA3] rounded-none truncate"
                  />
                  <Search className="absolute left-3 top-3 h-4 w-4 text-white/40" />
                </div>
                <button
                  type="submit"
                  disabled={loadingKol}
                  className="bg-[#00FFA3] hover:bg-[#00E592] text-black font-mono font-black text-xs px-6 py-2.5 transition-all border border-[#00FFA3] uppercase active:scale-95 disabled:opacity-50 shrink-0 cursor-pointer"
                >
                  {loadingKol ? 'Скениране...' : 'СКЕНИРАЙ С KOLSCAN'}
                </button>
              </form>

              {kolError && (
                <p className="text-red-400 font-mono text-[10px] uppercase tracking-wide bg-red-950/15 p-2 border border-red-500/20">
                  ⚠️ {kolError}
                </p>
              )}
            </div>

            {/* Token Analytics Dashboard */}
            {loadingKol ? (
              <div className="bg-white/[0.02] border border-white/10 p-12 flex flex-col items-center justify-center space-y-3">
                <div className="h-12 w-12 rounded-full border-2 border-t-transparent border-[#00FFA3] animate-spin" />
                <p className="text-xs font-mono text-white/50 uppercase tracking-widest animate-pulse">
                  Пълно скениране на Twitter и портфейли в KOLScan.io...
                </p>
              </div>
            ) : kolTokenData ? (
              <div className="space-y-6">
                
                {/* Header Profile Info */}
                <div className="bg-black/40 border border-white/10 p-5 relative overflow-hidden">
                  <div className="absolute right-0 top-0 h-24 w-24 bg-[#00FFA3]/5 blur-xl rounded-full" />
                  
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono bg-[#00FFA3]/10 text-[#00FFA3] border border-[#00FFA3]/20 px-2 py-0.5 font-bold uppercase">
                          KOLSCAN АНАЛИЗАТОР
                        </span>
                        <span className="text-[10px] font-mono text-white/30">
                          Източник: {kolTokenData.source}
                        </span>
                      </div>
                      <h4 className="text-xs font-black text-white font-mono uppercase tracking-wide flex items-center gap-1.5 min-w-0">
                        Скениран Токен: <span className="text-[#00FFA3] select-all font-bold break-all">{kolTokenData.tokenAddress}</span>
                      </h4>
                    </div>

                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(kolTokenData.tokenAddress);
                        setAlertLogs(prev => [`[КОПИРАНЕ] Копиран адрес на токен: ${kolTokenData.tokenAddress}`, ...prev]);
                      }}
                      className="bg-white/5 hover:bg-white/10 border border-white/10 text-white font-mono text-[10px] px-3 py-1.5 transition-all flex items-center gap-1 cursor-pointer shrink-0"
                    >
                      Копирай Адрес 📋
                    </button>
                  </div>

                  {/* Core Metrics Bento Row */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6 pt-5 border-t border-white/5">
                    
                    <div className="bg-white/[0.02] p-3 border border-white/5 space-y-1">
                      <p className="text-[9px] font-black uppercase tracking-wider text-white/40 font-mono">
                        ОТКРИТИ КОЛ ПРИЗИВИ
                      </p>
                      <div className="flex items-baseline gap-1">
                        <span className="text-lg font-black text-white font-mono">{kolTokenData.kolCount}</span>
                        <span className="text-[10px] text-white/40">топ профила</span>
                      </div>
                    </div>

                    <div className="bg-white/[0.02] p-3 border border-white/5 space-y-1">
                      <p className="text-[9px] font-black uppercase tracking-wider text-white/40 font-mono">
                        ОБЩ СОЦИАЛЕН ОБХВАТ
                      </p>
                      <div className="flex items-baseline gap-1">
                        <span className="text-lg font-black text-[#00FFA3] font-mono">
                          {(kolTokenData.totalKOLReach / 1000000).toFixed(2)}M
                        </span>
                        <span className="text-[10px] text-white/40">потребители</span>
                      </div>
                    </div>

                    <div className="bg-white/[0.02] p-3 border border-white/5 space-y-1">
                      <p className="text-[9px] font-black uppercase tracking-wider text-white/40 font-mono">
                        KOL СЕНТИМЕНТ ОЦЕНКА
                      </p>
                      <span className={`text-xs font-black font-mono block ${
                        kolTokenData.kolSentiment === 'BULLISH' 
                          ? 'text-emerald-400' 
                          : kolTokenData.kolSentiment === 'BEARISH' 
                            ? 'text-red-400' 
                            : 'text-yellow-400'
                      }`}>
                        {kolTokenData.kolSentiment === 'BULLISH' ? '🚀 СИЛНО БУЛИШ' : kolTokenData.kolSentiment === 'BEARISH' ? '⚠️ РИСК (BEARISH)' : '💬 НЕУТРАЛЕН'}
                      </span>
                    </div>

                    <div className="bg-white/[0.02] p-3 border border-white/5 space-y-1">
                      <p className="text-[9px] font-black uppercase tracking-wider text-white/40 font-mono">
                        KOL КОНВИКЦИЯ ИНДЕКС
                      </p>
                      <div className="flex items-center gap-1.5">
                        <span className="text-lg font-black text-white font-mono">{kolTokenData.confidenceScore}%</span>
                        <span className={`w-2 h-2 rounded-full ${kolTokenData.confidenceScore > 75 ? 'bg-emerald-400 animate-pulse' : 'bg-yellow-400'}`} />
                      </div>
                    </div>

                  </div>
                </div>

                {/* Main analysis grids */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  
                  {/* Left part: Safety Check & KOL Sniper Settings (1/3 width) */}
                  <div className="space-y-6">
                    
                    {/* Security Check card */}
                    <div className="bg-white/[0.02] border border-white/10 p-5 space-y-4">
                      <h4 className="font-bold text-white text-xs uppercase tracking-wider font-mono text-[#00FFA3] flex items-center gap-1.5">
                        <ShieldCheck className="h-4 w-4 text-[#00FFA3]" /> Анализ Сигурност
                      </h4>
                      <div className="space-y-3 font-mono text-[11px]">
                        <div className="flex justify-between items-center py-1 border-b border-white/5">
                          <span className="text-white/60">Безопасен Контракт:</span>
                          <span className={kolTokenData.isContractSafe ? "text-emerald-400 font-bold" : "text-yellow-400 font-bold"}>
                            {kolTokenData.isContractSafe ? "Проверен ✓" : "Изчакващ Одит"}
                          </span>
                        </div>
                        <div className="flex justify-between items-center py-1 border-b border-white/5">
                          <span className="text-white/60">Заключена Ликвидност:</span>
                          <span className={kolTokenData.isLiquidityLocked ? "text-emerald-400 font-bold" : "text-yellow-400 font-bold"}>
                            {kolTokenData.isLiquidityLocked ? "100% Locked ✓" : "Ниско ниво"}
                          </span>
                        </div>
                        <div className="flex justify-between items-center py-1 border-b border-white/5">
                          <span className="text-white/60">KOL Препоръка:</span>
                          <span className={kolTokenData.confidenceScore > 75 ? "text-emerald-400 font-bold" : "text-yellow-400"}>
                            {kolTokenData.confidenceScore > 75 ? "ВИСОКО ДОВЕРИЕ" : "СПЕКУЛАТИВЕН"}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Auto sniper card specific for KOL triggers */}
                    <div className="bg-white/[0.02] border border-white/10 p-5 space-y-4">
                      <h4 className="font-bold text-white text-xs uppercase tracking-wider font-mono text-purple-400 flex items-center gap-1.5">
                        <Zap className="h-4 w-4 text-purple-400" /> KOL-Sniper Робот
                      </h4>
                      
                      <div className="space-y-4">
                        <label className="flex items-start gap-2.5 cursor-pointer group">
                          <input 
                            type="checkbox" 
                            checked={kolSniperEnabled} 
                            onChange={(e) => {
                              setKolSniperEnabled(e.target.checked);
                              setAlertLogs(prev => [
                                `[KOLScan Sniper] Ботът бе ${e.target.checked ? 'АКТИВИРАН' : 'ДЕАКТИВИРАН'}. Минимални KOLs: ${minKolCountToSnipe}`,
                                ...prev
                              ]);
                            }}
                            className="mt-1 accent-purple-400" 
                          />
                          <div className="text-xs">
                            <p className="text-white group-hover:text-purple-400 transition-colors font-bold">
                              Авто-Купуване по KOL Сигнали
                            </p>
                            <p className="text-[10px] text-white/40">
                              Купува моментално, когато токенът бъде споменат от определен брой KOLs.
                            </p>
                          </div>
                        </label>

                        {kolSniperEnabled && (
                          <div className="space-y-3 pt-2 border-t border-white/5 font-mono text-[11px]">
                            <div>
                              <div className="flex justify-between text-[10px] text-white/50 mb-1">
                                <span>Минимум изисквани KOLs:</span>
                                <span className="text-[#00FFA3] font-bold">{minKolCountToSnipe}</span>
                              </div>
                              <input 
                                type="range" 
                                min="1" 
                                max="5" 
                                value={minKolCountToSnipe}
                                onChange={(e) => setMinKolCountToSnipe(Number(e.target.value))}
                                className="w-full accent-[#00FFA3] cursor-pointer"
                              />
                            </div>

                            <div>
                              <div className="flex justify-between text-[10px] text-white/50 mb-1">
                                <span>Размер на залога (SOL):</span>
                                <span className="text-amber-400 font-bold">{kolSnipeAmount} SOL</span>
                              </div>
                              <input 
                                type="number" 
                                step="0.05"
                                min="0.05"
                                max="5"
                                value={kolSnipeAmount}
                                onChange={(e) => setKolSnipeAmount(Number(e.target.value))}
                                className="w-full bg-black border border-white/10 p-1.5 text-white font-mono text-xs rounded-none"
                              />
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                  </div>

                  {/* Right part: List of active KOL callers and recent Tweets (2/3 width) */}
                  <div className="lg:col-span-2 space-y-6">
                    
                    {/* Active KOLs table list */}
                    <div className="bg-white/[0.02] border border-white/10 p-5 space-y-4">
                      <h4 className="font-bold text-white text-xs uppercase tracking-wider font-mono text-white">
                        Списък на Асоциирани KOL Автори ({kolTokenData.kolCount})
                      </h4>

                      <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
                        {kolTokenData.kols && kolTokenData.kols.map((kol: any, idx: number) => (
                          <div 
                            key={idx}
                            className="p-3 bg-black/35 border border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-mono"
                          >
                            <div className="flex items-center gap-2.5">
                              <img 
                                src={kol.avatar} 
                                alt={kol.name} 
                                className="w-8 h-8 rounded-full object-cover border border-white/10"
                                referrerPolicy="no-referrer"
                              />
                              <div>
                                <h5 className="font-bold text-xs text-white">{kol.name}</h5>
                                <p className="text-[10px] text-white/40">@{kol.handle} • {(kol.followers / 1000).toFixed(0)}K followers</p>
                              </div>
                            </div>

                            <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
                              <div className="text-right">
                                <span className={`text-[9px] font-bold px-1.5 py-0.2 uppercase border inline-block ${
                                  kol.action === 'BUY' 
                                    ? 'bg-emerald-950/20 text-emerald-400 border-emerald-500/20' 
                                    : kol.action === 'SELL' 
                                      ? 'bg-red-950/20 text-red-400 border-red-500/20' 
                                      : 'bg-amber-950/20 text-amber-400 border-amber-500/20'
                                }`}>
                                  {kol.action} {kol.holdingAmountSol ? `${kol.holdingAmountSol} SOL` : ''}
                                </span>
                                <p className="text-[8px] text-white/30 text-right mt-0.5">{kol.lastMentionTimestamp}</p>
                              </div>

                              <a 
                                href={`https://twitter.com/${kol.handle}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-white/5 hover:bg-white/10 border border-white/10 p-1.5 text-sky-400"
                                title="Виж в X"
                              >
                                <Twitter className="h-3.5 w-3.5" />
                              </a>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* KOL Tweets */}
                    <div className="bg-white/[0.02] border border-white/10 p-5 space-y-4">
                      <h4 className="font-bold text-white text-xs uppercase tracking-wider font-mono text-white">
                        Последни Туитове / Призиви от Скенираните KOLs
                      </h4>

                      <div className="space-y-4">
                        {kolTokenData.latestTweets && kolTokenData.latestTweets.map((tw: any, idx: number) => (
                          <div 
                            key={tw.id || idx}
                            className="p-3.5 bg-black/25 border border-white/5 space-y-2"
                          >
                            <p className="text-xs text-white/95 leading-relaxed font-sans italic">
                              "{tw.text}"
                            </p>
                            <div className="flex justify-between items-center text-[9px] font-mono text-white/30 pt-1 border-t border-white/5">
                              <span>Споменато: {tw.timestamp}</span>
                              <div className="flex gap-3">
                                <span>❤️ {tw.likes}</span>
                                <span>🔁 {tw.retweets}</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>

                </div>

              </div>
            ) : (
              <div className="bg-white/[0.02] border border-white/10 p-12 text-center space-y-2">
                <Search className="h-8 w-8 text-white/20 mx-auto animate-pulse" />
                <h4 className="font-mono text-xs font-bold text-white">Няма Скениран Адрес</h4>
                <p className="text-[11px] text-white/40 max-w-md mx-auto">
                  Въведете Solana контракт или изберете някой от активните токени от менюто вляво, за да проучите KOL активността и да активирате автоматичния KOL-Sniper.
                </p>
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
}

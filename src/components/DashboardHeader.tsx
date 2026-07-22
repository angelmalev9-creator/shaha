import React from 'react';
import { Bot, Wallet, TrendingUp, AlertCircle, Play, Square, RefreshCw, Radio, ShieldCheck } from 'lucide-react';
import { BotSettings, TradeLog } from '../types';

interface HeaderProps {
  settings: BotSettings;
  setSettings: React.Dispatch<React.SetStateAction<BotSettings>>;
  tradeLogs: TradeLog[];
  backendTrades?: any[];
  syncBalance: () => void;
  onCloseAllActiveTrades: () => void;
  activePositionsCount: number;
}

export default function DashboardHeader({ 
  settings, 
  setSettings, 
  tradeLogs, 
  backendTrades = [], 
  syncBalance,
  onCloseAllActiveTrades,
  activePositionsCount
}: HeaderProps) {
  const [showManualInput, setShowManualInput] = React.useState(false);
  const [manualAddress, setManualAddress] = React.useState("");
  const [headerError, setHeaderError] = React.useState("");
  const [showClaimSuccess, setShowClaimSuccess] = React.useState(false);

  // Compute metrics from combined trade logs
  const closedTrades = [
    ...backendTrades.map(t => ({
      status: 'CLOSED',
      solProfit: typeof t.sol_profit === 'number' ? t.sol_profit : (t.sol_profit || 0),
      type: t.exit_type || t.type || 'SELL_PROFIT'
    })),
    ...tradeLogs.filter(log => {
      const isClosed = log.status === 'CLOSED' || log.type.includes('SELL') || log.type.includes('RUG');
      if (!isClosed) return false;
      // Avoid duplicate logs if they already exist in backendTrades by matching signature or contract address
      const existsInBackend = backendTrades.some(bt => 
        (bt.exit_signature && bt.exit_signature === log.solscanSignature) || 
        (bt.contract_address === log.contractAddress && Math.abs(new Date(bt.created_at).getTime() - new Date(log.timestamp).getTime()) < 10000)
      );
      return !existsInBackend;
    })
  ];

  const profitableTrades = closedTrades.filter(log => (log.solProfit || 0) > 0);
  const winRate = closedTrades.length > 0 
    ? Math.round((profitableTrades.length / closedTrades.length) * 100) 
    : 0;
  
  const totalProfitSol = closedTrades.reduce((acc, log) => acc + (log.solProfit || 0), 0);

  const isLowBalanceSimulation = false;

  const toggleAutoTrade = () => {
    setSettings(prev => ({
      ...prev,
      autoTrade: !prev.autoTrade
    }));
  };



  const togglePhantom = async () => {
    if (settings.phantomConnected) {
      setSettings(prev => ({
        ...prev,
        phantomConnected: false,
        walletBalanceSol: prev.realHotWalletBalanceSol ?? prev.walletBalanceSol,
        realWalletAddress: undefined,
        realPhantomBalanceSol: undefined
      }));
      return;
    }

    try {
      const provider = (window as any).solana;
      if (provider && typeof provider.connect === 'function') {
        const response = await provider.connect();
        const address = response.publicKey.toString();
        
        let realBalance = 0.0;
        try {
          const balanceRes = await fetch(`/api/solana-balance/${address}`);
          if (balanceRes.ok) {
            const balanceData = await balanceRes.json();
            if (balanceData && typeof balanceData.balance === 'number') {
              realBalance = balanceData.balance;
            }
          }
        } catch (e) {
          console.warn("Failed to fetch balance from Solana mainnet proxy:", e);
        }

        setSettings(prev => {
          const selected = prev.activeLiveWallet || 'HOT_WALLET';
          const isPh = selected === 'PHANTOM';
          const bal = isPh ? realBalance : (prev.realHotWalletBalanceSol ?? prev.walletBalanceSol);
          return {
            ...prev,
            phantomConnected: true,
            realPhantomBalanceSol: realBalance,
            walletBalanceSol: prev.tradingMode === 'LIVE' ? bal : prev.walletBalanceSol,
            realWalletAddress: address
          };
        });
      } else {
        // Fallback for simulation if Phantom is not installed or in cross-origin iframe: show manual address prompt
        setShowManualInput(true);
        setHeaderError("");
      }
    } catch (err: any) {
      console.warn("Phantom Wallet Connection Error:", err);
      setShowManualInput(true);
      setHeaderError("");
    }
  };

  const handleSaveManualAddress = async () => {
    setHeaderError("");
    const trimmed = manualAddress.trim();
    if (!trimmed) return;
    
    if (trimmed.length < 32 || trimmed.length > 44) {
      setHeaderError("Невалиден Solana адрес.");
      return;
    }
    
    let realBalance = 0.0;
    try {
      const balanceRes = await fetch(`/api/solana-balance/${trimmed}`);
      if (balanceRes.ok) {
        const balanceData = await balanceRes.json();
        if (balanceData && typeof balanceData.balance === 'number') {
          realBalance = balanceData.balance;
        }
      }
    } catch (e) {
      console.warn("Failed to fetch balance:", e);
    }
    
    setSettings(prev => {
      const selected = prev.activeLiveWallet || 'HOT_WALLET';
      const isPh = selected === 'PHANTOM';
      const bal = isPh ? realBalance : (prev.realHotWalletBalanceSol ?? prev.walletBalanceSol);
      return {
        ...prev,
        phantomConnected: true,
        realPhantomBalanceSol: realBalance,
        walletBalanceSol: prev.tradingMode === 'LIVE' ? bal : prev.walletBalanceSol,
        realWalletAddress: trimmed
      };
    });
    
    setShowManualInput(false);
    setManualAddress("");
  };

  return (
    <div className="bg-[#0E1013] border border-white/5 p-5 text-slate-100 relative">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        
        {/* Title & Brand */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#00FFA3] rounded-sm flex items-center justify-center shrink-0 relative">
            <div className="w-4 h-4 border border-black rotate-45"></div>
            <span className="absolute -top-0.5 -right-0.5 flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded h-2 w-2 bg-[#00FFA3]"></span>
            </span>
          </div>
          <div>
            <h1 className="text-lg font-black tracking-tight text-white flex items-center gap-2">
              SOLANA MEME AI SNIPER <span className="text-[9px] font-mono font-bold bg-white/5 text-[#00FFA3] px-1.5 py-0.5 border border-white/10">EX-1000 PREMIER</span>
            </h1>
            <p className="text-[9px] uppercase tracking-wider text-slate-400 mt-0.5 flex items-center gap-1">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#00FFA3] animate-pulse"></span>
              Автоматизиран високочестотен анализатор и копиращ модул
            </p>
          </div>
        </div>

        {/* Quick Actions & Wallet */}
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          {/* Real-time Mode Status Badge (Static LIVE) */}
          <div className="flex items-center gap-1.5 px-2.5 py-1.5 border border-purple-500/10 font-mono text-[9px] font-bold bg-purple-950/10 text-purple-300">
            <span className="inline-block w-1 h-1 rounded-full bg-purple-400 animate-pulse"></span>
            РЕАЛЕН SOL (LIVE)
          </div>

          {/* Phantom Wallet Status */}
          <button 
            onClick={togglePhantom}
            className={`flex items-center gap-2 text-[10px] font-mono px-3 py-1.5 border transition-all ${
              settings.phantomConnected 
                ? 'bg-purple-950/20 border-purple-800/30 text-purple-300 hover:bg-purple-900/10' 
                : 'bg-white/[0.02] border-white/5 text-slate-400 hover:border-white/10'
            }`}
          >
            <Wallet className={`h-3.5 w-3.5 ${settings.phantomConnected ? 'text-purple-400' : 'text-slate-500'}`} />
            {settings.phantomConnected ? (
              (() => {
                const activeWallet = settings.activeLiveWallet || 'HOT_WALLET';
                const isPhantom = activeWallet === 'PHANTOM';
                const bal = isPhantom 
                  ? (settings.realPhantomBalanceSol !== undefined ? settings.realPhantomBalanceSol : settings.walletBalanceSol)
                  : settings.walletBalanceSol;
                const walletLabel = isPhantom ? "Phantom" : "Hot Wallet";
                return `${walletLabel}: ${bal.toFixed(4)} SOL ($${(bal * (settings.solPriceUsd || 150.0)).toFixed(2)})`;
              })()
            ) : 'Connect Phantom'}
          </button>

          {/* Autopilot Status Control */}
          <button 
            onClick={toggleAutoTrade}
            disabled={settings.tradingMode === 'LIVE' && !settings.phantomConnected}
            className={`flex items-center gap-1.5 text-[10px] font-bold px-3 py-1.5 transition-all ${
              (settings.tradingMode === 'LIVE' && !settings.phantomConnected)
                ? 'bg-slate-900/40 border border-white/5 text-slate-600 cursor-not-allowed'
                : settings.autoTrade 
                  ? 'bg-rose-950/40 border border-rose-500/30 text-rose-300 hover:bg-rose-900/30' 
                  : 'bg-[#00FFA3] hover:bg-[#00FFA3]/90 text-black'
            }`}
          >
            {settings.autoTrade ? (
              <>
                <Square className="h-3.5 w-3.5 fill-current shrink-0" />
                СПРИ АВТОПИЛОТ
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 fill-current animate-pulse shrink-0" />
                ПУСНИ АВТОПИЛОТ
              </>
            )}
          </button>

          {/* Sync Balance Button */}
          <button 
            onClick={syncBalance}
            title="Синхронизирай баланса в реално време"
            className="p-1.5 bg-white/[0.02] border border-white/5 text-slate-400 hover:text-white hover:border-white/10 transition-all"
          >
            <RefreshCw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {showManualInput && (
        <div className="bg-[#0C0D15] border border-purple-500/10 p-3.5 mt-3.5 font-mono text-[10px] space-y-2">
          <div className="flex justify-between items-center">
            <span className="font-bold text-purple-300 uppercase tracking-wider flex items-center gap-1">
              🔌 РЪЧНО СВЪРЗВАНЕ НА PHANTOM АДРЕС
            </span>
            <button 
              onClick={() => setShowManualInput(false)}
              className="text-white/40 hover:text-white cursor-pointer font-bold"
            >
              [Отказ]
            </button>
          </div>
          <p className="text-white/40 leading-relaxed">
            Поради ограничения за сигурност във фрейма на браузъра, разширението на Phantom не може да се отвори автоматично. Моля, поставете вашия Solana публичен адрес ръчно по-долу, за да следите реалния баланс в реално време!
          </p>
          <div className="flex gap-2">
            <input 
              type="text"
              placeholder="Поставете вашия Solana публичен адрес"
              value={manualAddress}
              onChange={(e) => setManualAddress(e.target.value)}
              className="flex-1 bg-black/40 border border-white/5 rounded-none px-2.5 py-1.5 text-white font-mono text-[10px] focus:outline-none focus:border-purple-500/35"
            />
            <button 
              onClick={handleSaveManualAddress}
              className="px-3.5 py-1.5 bg-purple-900/30 border border-purple-500/20 text-purple-300 font-bold transition-all cursor-pointer whitespace-nowrap"
            >
              Свържи Адрес
            </button>
          </div>
          {headerError && (
            <p className="text-red-400 font-bold">{headerError}</p>
          )}
        </div>
      )}

      {showClaimSuccess && (
        <div className="bg-emerald-950/20 border border-emerald-500/20 text-emerald-300 p-3.5 mt-3.5 font-mono text-[10px] flex items-start gap-3">
          <ShieldCheck className="h-4 w-4 text-[#00FFA3] shrink-0 mt-0.5" />
          <div className="flex-1 leading-relaxed">
            <span className="font-bold text-[#00FFA3]">ПЕЧАЛБАТА Е УСПЕШНО ДОБИТА!</span> Натрупаният доход от <strong className="text-white">+{totalProfitSol.toFixed(4)} SOL</strong> е напълно прехвърлен и синхронизиран с наличния Ви баланс до последната стотинка!
          </div>
          <button 
            onClick={() => setShowClaimSuccess(false)}
            className="text-emerald-400 hover:text-white font-bold cursor-pointer text-[10px] self-start"
          >
            [X]
          </button>
        </div>
      )}

      {/* Stats Ribbon */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/5 mt-5 border border-white/5">
        
        {/* Total Sol Profit */}
        <div className="bg-[#0E1013] p-3 flex flex-col justify-between">
          <div>
            <p className="text-[9px] uppercase tracking-wider text-slate-400 font-medium">Обща Печалба</p>
            <div className="flex flex-col mt-0.5">
              <span className={`text-base font-bold font-mono ${totalProfitSol >= 0 ? 'text-[#00FFA3]' : 'text-red-500'}`}>
                {totalProfitSol >= 0 ? '+' : ''}{totalProfitSol.toFixed(3)} SOL
              </span>
              <span className={`text-[10px] font-mono mt-0.5 ${totalProfitSol >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                {totalProfitSol >= 0 ? '+' : ''}${(totalProfitSol * (settings.solPriceUsd || 150.0)).toFixed(2)} USD
              </span>
            </div>
          </div>
          {activePositionsCount > 0 && (
            <button
              onClick={onCloseAllActiveTrades}
              className="mt-2 w-full bg-[#00FFA3]/5 hover:bg-[#00FFA3]/10 text-[#00FFA3] border border-[#00FFA3]/20 py-1 px-2 font-bold text-[9px] tracking-wider uppercase transition-all duration-150 cursor-pointer flex items-center justify-center gap-1 font-mono"
            >
              <TrendingUp className="h-3 w-3 shrink-0 animate-pulse" />
              ВЗЕМИ ПЕЧАЛБАТА ({activePositionsCount})
            </button>
          )}
          {activePositionsCount === 0 && totalProfitSol > 0 && (
            <div className="mt-2 text-center py-1 px-2 bg-emerald-950/10 border border-emerald-500/20 text-[9px] text-[#00FFA3] font-mono font-bold uppercase tracking-wider flex items-center justify-center gap-1">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
              ✓ ПРИБРАНА ПЕЧАЛБА
            </div>
          )}
        </div>

        {/* Current Balance */}
        <div className="bg-[#0E1013] p-3">
          <p className="text-[9px] uppercase tracking-wider text-slate-400 font-medium flex justify-between items-center">
            <span>Наличен Баланс</span>
            <span className="text-[8px] text-[#00FFA3] font-bold bg-white/5 px-1 py-0.5 border border-white/10">
              HOT WALLET
            </span>
          </p>
          <div className="flex flex-col mt-0.5">
            <span className="text-base font-bold font-mono text-white">
              {settings.walletBalanceSol.toFixed(4)} SOL
            </span>
            <span className="text-[10px] font-mono text-slate-400 mt-0.5">
              ${(settings.walletBalanceSol * (settings.solPriceUsd || 150.0)).toFixed(2)} USD
            </span>
          </div>
          <div className="mt-1.5 pt-1.5 border-t border-white/5 flex justify-between items-center text-[8px] font-mono text-slate-400">
            <span className="uppercase">Баланс Hot Wallet:</span>
            <span className="text-[#00FFA3] font-bold">
              {(settings.realHotWalletBalanceSol ?? 0).toFixed(4)} SOL
            </span>
          </div>
        </div>

        {/* Win Rate */}
        <div className="bg-[#0E1013] p-3">
          <p className="text-[9px] uppercase tracking-wider text-slate-400 font-medium">Успешни Сделки (Win Rate)</p>
          <div className="flex items-baseline gap-1.5 mt-1">
            <span className="text-base font-bold font-mono text-[#00FFA3]">
              {winRate}%
            </span>
            <span className="text-[8px] uppercase font-mono text-slate-400">от {closedTrades.length} затворени</span>
          </div>
        </div>

        {/* Trade Counter */}
        <div className="bg-[#0E1013] p-3">
          <p className="text-[9px] uppercase tracking-wider text-slate-400 font-medium">Активни / Общо Сделки</p>
          <div className="flex items-baseline gap-1.5 mt-1">
            <span className="text-base font-bold font-mono text-white">
              {tradeLogs.filter(log => log.status === 'ACTIVE').length} / {tradeLogs.length}
            </span>
            <span className="text-[8px] uppercase font-mono text-[#00FFA3] font-bold">
              РЕАЛНИ
            </span>
          </div>
        </div>

      </div>

      {!settings.phantomConnected && (
        <div className="mt-3.5 bg-amber-500/5 border border-amber-500/10 p-2.5 flex items-center gap-2 text-[10px] text-amber-300">
          <AlertCircle className="h-3.5 w-3.5 shrink-0 text-amber-400" />
          <span>Свържете вашия <strong className="text-white font-semibold">Phantom Wallet</strong>, за да активирате автоматичното купуване и продаване на меме коинове.</span>
        </div>
      )}
    </div>
  );
}

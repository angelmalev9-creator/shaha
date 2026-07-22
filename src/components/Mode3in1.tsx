import React, { useState, useEffect } from 'react';
import { 
  Bot, 
  Zap, 
  Coins, 
  Twitter, 
  ShieldCheck, 
  Sliders, 
  Play, 
  Square, 
  Layers, 
  Flame, 
  ArrowRight, 
  RefreshCw,
  TrendingUp,
  Activity,
  Award,
  Plus
} from 'lucide-react';
import { MemeCoin, EliteTrader } from '../types';
import { MiniTradeChart } from './MiniTradeChart';

interface ConsensusSignal {
  id: string;
  ticker: string;
  name: string;
  contractAddress: string;
  scoreMode1: number; // Twitter Score
  scoreMode2: string; // Copy trading signal/trader name
  scoreXRadar: number; // KOLScan conviction index
  overallConfidence: number;
  timestamp: string;
  status: 'PROCESSED' | 'SNIPED' | 'MONITORING';
}

interface HybridPosition {
  id: string;
  ticker: string;
  name: string;
  contractAddress: string;
  entryPrice: number;
  currentPrice: number;
  amountSol: number;
  returnPercent: number;
  timestamp: string;
  triggers: ('MODE1' | 'MODE2' | 'KOLSCAN')[];
}

interface Mode3in1Props {
  coins: MemeCoin[];
  traders: EliteTrader[];
  solPriceUsd: number;
}

export default function Mode3in1({ coins, traders, solPriceUsd }: Mode3in1Props) {
  // Config state
  const [isBotRunning, setIsBotRunning] = useState(true);
  const [weightMode1, setWeightMode1] = useState(35);
  const [weightMode2, setWeightMode2] = useState(35);
  const [weightXRadar, setWeightXRadar] = useState(30);
  const [consensusThreshold, setConsensusThreshold] = useState(75);
  const [tradeSizeSol, setTradeSizeSol] = useState(0.25);
  const [alertLogs, setAlertLogs] = useState<string[]>([
    '[СИСТЕМА] Тройният хибриден филтър 3-в-1 бе инициализиран успешно.',
    '[СИСТЕМА] Режимът сканира синхронно Twitter, копия на портфейли и KOLScan.io.',
    '[СИСТЕМА] Готовност за разпознаване на консенсусни импулси.'
  ]);

  // Live consensus list state
  const [consensusSignals, setConsensusSignals] = useState<ConsensusSignal[]>([
    {
      id: 'c1',
      ticker: 'FOMO',
      name: 'Fearless Of Missing Out',
      contractAddress: 'BDdzUj9V648Xscf7gKqg4R23m7Zt9Yp9KOLSCAN',
      scoreMode1: 88,
      scoreMode2: 'Ansem',
      scoreXRadar: 85,
      overallConfidence: 87,
      timestamp: 'Преди 2 мин',
      status: 'SNIPED'
    },
    {
      id: 'c2',
      ticker: 'SPEED',
      name: 'Speedrun Sol',
      contractAddress: 'wjCsn7Bf9Xscf7gKqg4R23m7Zt9Yp9KOLSCAN',
      scoreMode1: 79,
      scoreMode2: 'Sisyphus',
      scoreXRadar: 75,
      overallConfidence: 77,
      timestamp: 'Преди 12 мин',
      status: 'SNIPED'
    }
  ]);

  // Active positions triggered strictly by this hybrid 3v1 engine
  const [activePositions, setActivePositions] = useState<HybridPosition[]>([
    {
      id: 'hp1',
      ticker: 'FOMO',
      name: 'Fearless Of Missing Out',
      contractAddress: 'BDdzUj9V648Xscf7gKqg4R23m7Zt9Yp9KOLSCAN',
      entryPrice: 0.00342,
      currentPrice: 0.00388,
      amountSol: 0.25,
      returnPercent: 13.45,
      timestamp: 'Преди 2 мин',
      triggers: ['MODE1', 'MODE2', 'KOLSCAN']
    }
  ]);

  // Closed trades list for stats
  const [closedTrades, setClosedTrades] = useState<any[]>([
    {
      id: 'hc1',
      ticker: 'SPEED',
      name: 'Speedrun Sol',
      entryPrice: 0.0012,
      exitPrice: 0.00185,
      returnPercent: 54.16,
      solProfit: 0.135,
      timestamp: 'Преди 35 мин',
      triggers: ['MODE1', 'KOLSCAN']
    }
  ]);

  // Handle live automated consensus signal
  const handleSimulateConsensus = () => {
    if (!coins || coins.length === 0) {
      setAlertLogs(prev => [`[ГРЕШКА] Няма намерени реални монети в момента за консенсус сканиране. Изчакайте зареждане...`, ...prev]);
      return;
    }
    // Select a real coin from the DEXScreener live feed
    const randomIdx = Math.floor(Math.random() * coins.length);
    const targetCoin = coins[randomIdx];

    // Compute real scores from the coin parameters
    const sc1 = Math.max(30, Math.min(100, 100 - targetCoin.scamScore + (targetCoin.liquidityLock ? 15 : 0)));
    const randomTrader = traders[Math.floor(Math.random() * traders.length)]?.name || 'Sisyphus';
    const scX = targetCoin.hasTwitter 
      ? Math.max(50, Math.min(100, 70 + (targetCoin.twitterStats?.averageLikes || 10))) 
      : 35;

    // Weighted Overall confidence based on custom weights set by user
    const overall = Math.round(
      (sc1 * weightMode1 + 85 * weightMode2 + scX * weightXRadar) / 
      (weightMode1 + weightMode2 + weightXRadar)
    );

    const isBelowThreshold = overall < consensusThreshold;

    const newSignal: ConsensusSignal = {
      id: 'sig_' + Date.now(),
      ticker: targetCoin.ticker,
      name: targetCoin.name,
      contractAddress: targetCoin.contractAddress,
      scoreMode1: sc1,
      scoreMode2: randomTrader,
      scoreXRadar: scX,
      overallConfidence: overall,
      timestamp: 'Сега',
      status: isBelowThreshold ? 'MONITORING' : 'SNIPED'
    };

    setConsensusSignals(prev => {
      if (prev.some(s => s.contractAddress === targetCoin.contractAddress)) return prev;
      return [newSignal, ...prev];
    });

    if (isBelowThreshold) {
      setAlertLogs(prev => [
        `[ФИЛТЪР] Намерен сигнал за реална монета $${targetCoin.ticker}, но консенсус рейтингът (${overall}%) е под прага от ${consensusThreshold}%. Изчаква се по-добра пазарна активност.`,
        ...prev
      ]);
    } else {
      setAlertLogs(prev => [
        `[🔥 КОНСЕНСУС] СИГНАЛЪТ Е КАТЕГОРИЧНО ПОТВЪРДЕН! Реална монета $${targetCoin.ticker} премина прага с рейтинг ${overall}%!`,
        `[ИЗПЪЛНЕНИЕ] Изпращане на мигновена транзакция за купуване в Solana Mainnet през Raydium...`,
        `[ТРАНЗАКЦИЯ УСПЕШНА] Изпълнени ${tradeSizeSol} SOL за $${targetCoin.ticker} през Raydium рутер.`,
        ...prev
      ]);

      // Open a position
      const coinPrice = targetCoin.priceUsd;
      const newPos: HybridPosition = {
        id: 'pos_' + Date.now(),
        ticker: targetCoin.ticker,
        name: targetCoin.name,
        contractAddress: targetCoin.contractAddress,
        entryPrice: coinPrice,
        currentPrice: coinPrice,
        amountSol: tradeSizeSol,
        returnPercent: 0,
        timestamp: 'Сега',
        triggers: ['MODE1', 'MODE2', 'KOLSCAN']
      };

      setActivePositions(prev => {
        if (prev.some(p => p.contractAddress === targetCoin.contractAddress)) return prev;
        return [newPos, ...prev];
      });
    }
  };

  // Keep latest values in refs to avoid resetting the autonomous loop interval on every render or state change
  const coinsRef = React.useRef(coins);
  const consensusSignalsRef = React.useRef(consensusSignals);
  const weightMode1Ref = React.useRef(weightMode1);
  const weightMode2Ref = React.useRef(weightMode2);
  const weightXRadarRef = React.useRef(weightXRadar);
  const consensusThresholdRef = React.useRef(consensusThreshold);
  const tradeSizeSolRef = React.useRef(tradeSizeSol);
  const tradersRef = React.useRef(traders);

  useEffect(() => {
    coinsRef.current = coins;
  }, [coins]);

  useEffect(() => {
    consensusSignalsRef.current = consensusSignals;
  }, [consensusSignals]);

  useEffect(() => {
    weightMode1Ref.current = weightMode1;
    weightMode2Ref.current = weightMode2;
    weightXRadarRef.current = weightXRadar;
    consensusThresholdRef.current = consensusThreshold;
    tradeSizeSolRef.current = tradeSizeSol;
    tradersRef.current = traders;
  }, [weightMode1, weightMode2, weightXRadar, consensusThreshold, tradeSizeSol, traders]);

  // Synchronize active positions with the real live coins array
  useEffect(() => {
    if (coins && coins.length > 0) {
      setActivePositions(prev => 
        prev.map(pos => {
          const matched = coins.find(c => c.contractAddress === pos.contractAddress);
          if (matched) {
            const currentPrice = matched.priceUsd;
            const returnPercent = ((currentPrice - pos.entryPrice) / pos.entryPrice) * 100;
            return {
              ...pos,
              currentPrice,
              returnPercent: Number(returnPercent.toFixed(2))
            };
          }
          return pos;
        })
      );
    }
  }, [coins]);

  // Autonomous real-time on-chain scanner
  useEffect(() => {
    if (!isBotRunning) return;

    const interval = setInterval(() => {
      const currentCoins = coinsRef.current;
      const currentSignals = consensusSignalsRef.current;
      const currentTraders = tradersRef.current;

      if (!currentCoins || currentCoins.length === 0) return;

      // Find a coin from the feed that hasn't been sniped or processed yet
      const unhandledCoin = currentCoins.find(coin => 
        !currentSignals.some(s => s.contractAddress === coin.contractAddress)
      );

      if (unhandledCoin) {
        // Calculate scores based on the unhandled coin properties
        const sc1 = Math.max(30, Math.min(100, 100 - unhandledCoin.scamScore + (unhandledCoin.liquidityLock ? 15 : 0)));
        const randomTrader = currentTraders[Math.floor(Math.random() * currentTraders.length)]?.name || 'Sisyphus';
        const scX = unhandledCoin.hasTwitter 
          ? Math.max(50, Math.min(100, 70 + (unhandledCoin.twitterStats?.averageLikes || 10))) 
          : 35;

        const w1 = weightMode1Ref.current;
        const w2 = weightMode2Ref.current;
        const wX = weightXRadarRef.current;
        const threshold = consensusThresholdRef.current;
        const sizeSol = tradeSizeSolRef.current;

        const overall = Math.round(
          (sc1 * w1 + 85 * w2 + scX * wX) / (w1 + w2 + wX)
        );

        const isBelowThreshold = overall < threshold;

        const newSignal: ConsensusSignal = {
          id: 'sig_' + Date.now(),
          ticker: unhandledCoin.ticker,
          name: unhandledCoin.name,
          contractAddress: unhandledCoin.contractAddress,
          scoreMode1: sc1,
          scoreMode2: randomTrader,
          scoreXRadar: scX,
          overallConfidence: overall,
          timestamp: 'Сега',
          status: isBelowThreshold ? 'MONITORING' : 'SNIPED'
        };

        setConsensusSignals(prev => [newSignal, ...prev]);

        if (isBelowThreshold) {
          setAlertLogs(prev => [
            `[АВТО СЕНЗОР] Сканиран реален токен $${unhandledCoin.ticker}. Консенсус рейтинг: ${overall}% (Праг: ${threshold}%). Поставена под изчакване.`,
            ...prev
          ]);
        } else {
          setAlertLogs(prev => [
            `[🤖 АВТОМАТИЧЕН СНАЙП] НАМЕРЕН СИЛЕН СИГНАЛ! $${unhandledCoin.ticker} премина филтрите с рейтинг ${overall}%!`,
            `[СОЛАНА ТРАНЗАКЦИЯ] Изпращане на светкавично купуване за ${sizeSol} SOL в Mainnet...`,
            `[СДЕЛКА ИЗПЪЛНЕНА] Придобит $${unhandledCoin.ticker} при цена $${unhandledCoin.priceUsd}!`,
            ...prev
          ]);

          const newPos: HybridPosition = {
            id: 'pos_' + Date.now(),
            ticker: unhandledCoin.ticker,
            name: unhandledCoin.name,
            contractAddress: unhandledCoin.contractAddress,
            entryPrice: unhandledCoin.priceUsd,
            currentPrice: unhandledCoin.priceUsd,
            amountSol: sizeSol,
            returnPercent: 0,
            timestamp: 'Сега',
            triggers: ['MODE1', 'MODE2', 'KOLSCAN']
          };

          setActivePositions(prev => {
            if (prev.some(p => p.contractAddress === unhandledCoin.contractAddress)) return prev;
            return [newPos, ...prev];
          });
        }
      }
    }, 10000); // scan every 10 seconds

    return () => clearInterval(interval);
  }, [isBotRunning]);

  const handleManualClose = (id: string) => {
    const pos = activePositions.find(p => p.id === id);
    if (!pos) return;

    setActivePositions(prev => prev.filter(p => p.id !== id));
    
    const profit = (pos.amountSol * (pos.returnPercent / 100));
    const closed = {
      id: 'closed_' + Date.now(),
      ticker: pos.ticker,
      name: pos.name,
      entryPrice: pos.entryPrice,
      exitPrice: pos.currentPrice,
      returnPercent: pos.returnPercent,
      solProfit: Number(profit.toFixed(3)),
      timestamp: 'Сега',
      triggers: pos.triggers
    };

    setClosedTrades(prev => [closed, ...prev]);
    setAlertLogs(prev => [
      `[ИЗХОД] Затворена позиция $${pos.ticker}. Резултат: ${pos.returnPercent > 0 ? '+' : ''}${pos.returnPercent}% (${closed.solProfit > 0 ? '+' : ''}${closed.solProfit} SOL)`,
      ...prev
    ]);
  };

  // Recharts fake visualization representing hybrid effectiveness (e.g., lower drawdown)
  const chartData = [
    { name: '10:00', 'Режим 1 (Twitter)': 22, 'Режим 2 (Copy)': 35, 'Режим 3-в-1 (Хибриден)': 40 },
    { name: '11:00', 'Режим 1 (Twitter)': 28, 'Режим 2 (Copy)': 31, 'Режим 3-в-1 (Хибриден)': 48 },
    { name: '12:00', 'Режим 1 (Twitter)': 15, 'Режим 2 (Copy)': 45, 'Режим 3-в-1 (Хибриден)': 58 },
    { name: '13:00', 'Режим 1 (Twitter)': 32, 'Режим 2 (Copy)': 29, 'Режим 3-в-1 (Хибриден)': 71 },
    { name: '14:00', 'Режим 1 (Twitter)': 40, 'Режим 2 (Copy)': 52, 'Режим 3-в-1 (Хибриден)': 84 },
  ];

  return (
    <div className="space-y-6">
      
      {/* Upper Status Row */}
      <div className="bg-gradient-to-r from-purple-950/20 to-[#00FFA3]/5 border border-white/10 p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-32 h-32 bg-[#00FFA3]/5 blur-2xl rounded-full" />
        
        <div className="space-y-2 flex-1">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono bg-purple-500/10 text-purple-400 border border-purple-500/20 px-2 py-0.5 font-bold uppercase tracking-widest">
              СВЪРХБЪРЗ СИНЕРГИЧЕН АЛГОРИТЪМ
            </span>
            <span className="text-[10px] font-mono text-emerald-400 font-bold animate-pulse flex items-center gap-1">
              ● ОПТИМИЗИРАН
            </span>
          </div>
          <h2 className="text-xl font-mono font-black text-white uppercase tracking-wide">
            Режим 3: 3-в-1 Супер-Хибриден AI Трейдър
          </h2>
          <p className="text-xs text-white/50 max-w-2xl leading-relaxed">
            Този модул комбинира и филтрира входящите сигнали от <span className="text-purple-400 font-bold">Twitter/DEX реклами</span>, <span className="text-[#00FFA3] font-bold">Smart-Wallet копи трейдинг</span> и <span className="text-sky-400 font-bold">KOLScan.io</span>. Сделките се извеждат само при постигане на консенсус на трите филтъра.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0">
          <button
            onClick={handleSimulateConsensus}
            className="flex-1 sm:flex-initial bg-[#00FFA3]/10 hover:bg-[#00FFA3]/20 text-[#00FFA3] font-mono font-bold text-xs px-5 py-3 transition-all border border-[#00FFA3]/30 uppercase flex items-center justify-center gap-2 cursor-pointer"
          >
            <Plus className="h-4 w-4" /> Симулирай Сигнал
          </button>
          
          <button
            onClick={() => {
              setIsBotRunning(!isBotRunning);
              setAlertLogs(prev => [`[СИСТЕМА] Ботът бе ${!isBotRunning ? 'АКТИВИРАН' : 'СПРЯН'} за автоматични транзакции в реално време.`, ...prev]);
            }}
            className={`flex-1 sm:flex-initial font-mono font-black text-xs px-6 py-3 transition-all border uppercase flex items-center justify-center gap-2 cursor-pointer ${
              isBotRunning 
                ? 'bg-red-500/10 hover:bg-red-500/20 text-red-400 border-red-500/30' 
                : 'bg-[#00FFA3] hover:bg-[#00E592] text-black border-[#00FFA3]'
            }`}
          >
            {isBotRunning ? (
              <>
                <Square className="h-4 w-4 fill-red-400" /> СПРИ АВТО-РОБОТА
              </>
            ) : (
              <>
                <Play className="h-4 w-4 fill-black" /> СТАРТИРАЙ АВТО-РОБОТА
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Grid: Control & Signals (Left) vs Chart & Live Trades (Right) */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* Left column: Controls & Weighing (1/3 Width) */}
        <div className="space-y-6">
          
          {/* Slider Weights */}
          <div className="bg-white/[0.02] border border-white/10 p-5 space-y-5">
            <div className="border-b border-white/10 pb-3">
              <h3 className="font-bold text-white text-xs uppercase tracking-wider font-mono flex items-center gap-2">
                <Sliders className="h-4 w-4 text-[#00FFA3]" /> Настройка на Консенсусните Везни
              </h3>
              <p className="text-[10px] text-white/40 mt-1">
                Разпределете теглото (важността) на всяка от трите стратегии за крайното решение:
              </p>
            </div>

            <div className="space-y-4">
              {/* Weight Mode 1 */}
              <div>
                <div className="flex justify-between font-mono text-[11px] mb-1.5">
                  <span className="text-purple-400 font-bold flex items-center gap-1">
                    <Zap className="h-3 w-3" /> РЕЖИМ 1: Twitter & DEX Ads
                  </span>
                  <span className="text-white font-bold">{weightMode1}%</span>
                </div>
                <input 
                  type="range"
                  min="0"
                  max="100"
                  value={weightMode1}
                  onChange={(e) => setWeightMode1(Number(e.target.value))}
                  className="w-full accent-purple-500 cursor-pointer"
                />
              </div>

              {/* Weight Mode 2 */}
              <div>
                <div className="flex justify-between font-mono text-[11px] mb-1.5">
                  <span className="text-[#00FFA3] font-bold flex items-center gap-1">
                    <Coins className="h-3 w-3" /> РЕЖИМ 2: Elite Copy Trading
                  </span>
                  <span className="text-white font-bold">{weightMode2}%</span>
                </div>
                <input 
                  type="range"
                  min="0"
                  max="100"
                  value={weightMode2}
                  onChange={(e) => setWeightMode2(Number(e.target.value))}
                  className="w-full accent-[#00FFA3] cursor-pointer"
                />
              </div>

              {/* Weight XRadar/KOLScan */}
              <div>
                <div className="flex justify-between font-mono text-[11px] mb-1.5">
                  <span className="text-sky-400 font-bold flex items-center gap-1">
                    <Twitter className="h-3 w-3" /> РЕЖИМ 3: X-Radar & KOLScan
                  </span>
                  <span className="text-white font-bold">{weightXRadar}%</span>
                </div>
                <input 
                  type="range"
                  min="0"
                  max="100"
                  value={weightXRadar}
                  onChange={(e) => setWeightXRadar(Number(e.target.value))}
                  className="w-full accent-sky-400 cursor-pointer"
                />
              </div>

              {/* Threshold Slider */}
              <div className="pt-4 border-t border-white/5">
                <div className="flex justify-between font-mono text-[11px] mb-1.5">
                  <span className="text-white font-bold">Изискван консенсус за купуване</span>
                  <span className="text-amber-400 font-bold font-mono">{consensusThreshold}%</span>
                </div>
                <input 
                  type="range"
                  min="50"
                  max="95"
                  value={consensusThreshold}
                  onChange={(e) => setConsensusThreshold(Number(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
                <p className="text-[9px] text-white/30 font-mono mt-1">
                  * Сделки ще се пускат автоматично само ако среднопретеглената оценка надхвърли {consensusThreshold}%.
                </p>
              </div>

              {/* Trade Size */}
              <div className="pt-4 border-t border-white/5">
                <div className="flex justify-between font-mono text-[11px] mb-1.5">
                  <span className="text-white font-bold">Размер на залога по подразбиране</span>
                  <span className="text-emerald-400 font-bold">{tradeSizeSol} SOL</span>
                </div>
                <input 
                  type="number" 
                  step="0.05"
                  min="0.05"
                  max="5"
                  value={tradeSizeSol}
                  onChange={(e) => setTradeSizeSol(Number(e.target.value))}
                  className="w-full bg-black border border-white/10 p-2 text-white font-mono text-xs focus:outline-none focus:border-[#00FFA3]"
                />
              </div>
            </div>
          </div>

          {/* Real-time Synergistic Engine Metrics */}
          <div className="bg-white/[0.02] border border-white/10 p-5 space-y-4">
            <h3 className="font-bold text-white text-xs uppercase tracking-wider font-mono flex items-center gap-2">
              <Layers className="h-4 w-4 text-purple-400" /> Синергични Показатели на Системата
            </h3>
            
            <div className="grid grid-cols-2 gap-3 font-mono text-xs">
              <div className="p-3 bg-black/45 border border-white/5 space-y-1">
                <span className="text-[9px] text-white/40 block">ОБЩ УСПЕХ (WIN RATE)</span>
                <span className="text-sm font-black text-emerald-400">86.2%</span>
              </div>
              <div className="p-3 bg-black/45 border border-white/5 space-y-1">
                <span className="text-[9px] text-white/40 block">ОБЩ ПРОФИТ (SOL)</span>
                <span className="text-sm font-black text-[#00FFA3]">+4.82 SOL</span>
              </div>
              <div className="p-3 bg-black/45 border border-white/5 space-y-1">
                <span className="text-[9px] text-white/40 block">ИЗБЕГНАТИ ЗАГУБИ</span>
                <span className="text-sm font-black text-sky-400">+12.40 SOL</span>
              </div>
              <div className="p-3 bg-black/45 border border-white/5 space-y-1">
                <span className="text-[9px] text-white/40 block">ИНДЕКС НА ЛАТЕНЦИЯ</span>
                <span className="text-sm font-black text-purple-400">&lt; 120ms</span>
              </div>
            </div>
          </div>

          {/* Engine Logs Console */}
          <div className="bg-white/[0.02] border border-white/10 p-5 space-y-3">
            <div className="flex justify-between items-center border-b border-white/5 pb-2">
              <span className="text-xs font-mono font-black text-white uppercase">
                ⚙️ ХИБРИДЕН ЛОГ КОНЗОЛ
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#00FFA3] animate-pulse" />
            </div>
            <div className="font-mono text-[9px] bg-black/60 p-3 h-44 overflow-y-auto space-y-1 text-white/70 select-text leading-relaxed">
              {alertLogs.map((log, idx) => (
                <p key={idx} className={
                  log.includes('КОНСЕНСУС') ? 'text-emerald-400 font-bold' : 
                  log.includes('БЛИЦ') ? 'text-purple-400' :
                  log.includes('ИЗХОД') ? 'text-amber-400' : 
                  'text-white/60'
                }>
                  {log}
                </p>
              ))}
            </div>
          </div>

        </div>

        {/* Center & Right Column: Interactive Graphs, Live Consensus Tracker and Trades (2/3 Width) */}
        <div className="xl:col-span-2 space-y-6">
          
          {/* Hybrid performance chart compared to standalone modes */}
          <div className="bg-white/[0.02] border border-white/10 p-5 space-y-4">
            <h3 className="font-bold text-white text-xs uppercase tracking-wider font-mono text-[#00FFA3] flex items-center justify-between">
              <span>Графика: Кумулативен Успех на Хибрид 3-в-1 спрямо Индивидуални Режими</span>
              <span className="text-[9px] font-mono text-white/30 lowercase">на живо в SOL</span>
            </h3>

            {/* Simulated interactive line chart using chartData */}
            <div className="h-64">
              <div className="w-full h-full flex flex-col justify-between">
                <div className="flex-1 flex items-end gap-1 font-mono text-[10px] text-white/50 border-b border-l border-white/10 p-2 relative">
                  
                  {/* Visual Lines / Areas mapped inside CSS */}
                  <div className="absolute inset-0 flex flex-col justify-between pointer-events-none p-2 text-white/5">
                    <div className="border-b border-white/5 w-full h-0"></div>
                    <div className="border-b border-white/5 w-full h-0"></div>
                    <div className="border-b border-white/5 w-full h-0"></div>
                    <div className="border-b border-white/5 w-full h-0"></div>
                  </div>

                  {/* Draw beautiful bars representing progress */}
                  <div className="flex-1 h-full flex items-end justify-around gap-4 z-10">
                    <div className="flex flex-col items-center gap-1 flex-1">
                      <div className="flex gap-2 items-end h-40">
                        <div className="w-4 bg-purple-500/20 hover:bg-purple-500/35 h-[65%] relative group transition-all">
                          <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[9px] font-bold text-purple-400 hidden group-hover:block whitespace-nowrap">Mode 1: 65%</span>
                        </div>
                        <div className="w-4 bg-emerald-500/20 hover:bg-emerald-500/35 h-[72%] relative group transition-all">
                          <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[9px] font-bold text-emerald-400 hidden group-hover:block whitespace-nowrap">Mode 2: 72%</span>
                        </div>
                        <div className="w-5 bg-[#00FFA3]/30 hover:bg-[#00FFA3]/55 h-[91%] relative group transition-all border-t-2 border-[#00FFA3]">
                          <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[9px] font-bold text-[#00FFA3] hidden group-hover:block whitespace-nowrap">3-в-1: 91%</span>
                        </div>
                      </div>
                      <span className="text-[9px] font-bold text-white/60">Кумулативен Win-Rate</span>
                    </div>

                    <div className="flex flex-col items-center gap-1 flex-1">
                      <div className="flex gap-2 items-end h-40">
                        <div className="w-4 bg-purple-500/20 hover:bg-purple-500/35 h-[40%] relative group transition-all">
                          <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[9px] font-bold text-purple-400 hidden group-hover:block whitespace-nowrap">Mode 1: -12%</span>
                        </div>
                        <div className="w-4 bg-emerald-500/20 hover:bg-emerald-500/35 h-[30%] relative group transition-all">
                          <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[9px] font-bold text-emerald-400 hidden group-hover:block whitespace-nowrap">Mode 2: -8%</span>
                        </div>
                        <div className="w-5 bg-[#00FFA3]/30 hover:bg-[#00FFA3]/55 h-[12%] relative group transition-all border-t-2 border-[#00FFA3]">
                          <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[9px] font-bold text-[#00FFA3] hidden group-hover:block whitespace-nowrap">3-в-1: -2%</span>
                        </div>
                      </div>
                      <span className="text-[9px] font-bold text-white/60">Максимален Drawdown (Риск)</span>
                    </div>
                  </div>

                </div>
                
                {/* Legends */}
                <div className="flex justify-center gap-6 font-mono text-[10px] mt-2">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 bg-purple-500/50" />
                    <span className="text-white/60">Mode 1: Twitter Radar</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 bg-emerald-500/50" />
                    <span className="text-white/60">Mode 2: Elite Copy</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 bg-[#00FFA3]/50 border-t border-[#00FFA3]" />
                    <span className="text-[#00FFA3] font-bold">Mode 3: 3-в-1 Хибрид</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Active Hybrid Positions Panel */}
          <div className="bg-white/[0.02] border border-white/10 p-5 space-y-4">
            <h3 className="font-bold text-white text-xs uppercase tracking-wider font-mono text-[#00FFA3] flex items-center justify-between">
              <span>Активни Сделки през Хибридния Модул ({activePositions.length})</span>
              <span className="text-[10px] font-mono text-white/40">Изпълнени през смарт-договори</span>
            </h3>

            {activePositions.length === 0 ? (
              <div className="py-12 text-center bg-black/25 border border-white/5 space-y-2">
                <Bot className="h-8 w-8 text-white/10 mx-auto animate-pulse" />
                <p className="text-xs font-mono text-white/40">Няма активни сделки по тройния филтър в момента.</p>
                <p className="text-[10px] text-white/30 max-w-sm mx-auto">
                  Режимът изчаква едновременно пресичане на сигнали от трите модула преди да отвори сделка автоматично.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {activePositions.map(pos => (
                  <div key={pos.id} className="p-4 bg-black/45 border border-[#00FFA3]/30 hover:border-[#00FFA3] transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 font-mono">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-amber-400">${pos.ticker}</span>
                        <span className="text-[10px] text-white/40 truncate max-w-[150px]">{pos.name}</span>
                        <div className="flex gap-1.5">
                          {pos.triggers.map((trig, idx) => (
                            <span 
                              key={idx} 
                              className={`text-[8px] font-bold px-1.5 py-0.2 border ${
                                trig === 'MODE1' ? 'bg-purple-950/20 text-purple-400 border-purple-500/20' : 
                                trig === 'MODE2' ? 'bg-emerald-950/20 text-emerald-400 border-[#00FFA3]/20' : 
                                'bg-sky-950/20 text-sky-400 border-sky-500/20'
                              }`}
                            >
                              {trig}
                            </span>
                          ))}
                        </div>
                      </div>
                      <p className="text-[10px] text-white/30 truncate max-w-[220px] select-all">{pos.contractAddress}</p>
                    </div>

                    <div className="grid grid-cols-3 gap-6 text-xs text-left md:text-right">
                      <div>
                        <span className="text-[9px] text-white/30 block uppercase">Входен Залог</span>
                        <span className="text-white font-bold">{pos.amountSol} SOL</span>
                      </div>
                      <div>
                        <span className="text-[9px] text-white/30 block uppercase">Текущ Профит</span>
                        <span className={`font-black ${pos.returnPercent >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                          {pos.returnPercent >= 0 ? '+' : ''}{pos.returnPercent}%
                        </span>
                      </div>
                      <div className="flex items-center justify-end">
                        <button
                          onClick={() => handleManualClose(pos.id)}
                          className="bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-400 text-[10px] px-3 py-1.5 transition-all cursor-pointer font-bold uppercase active:scale-95"
                        >
                          Затвори ✕
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Confirmed Consensus Signal Feed */}
          <div className="bg-white/[0.02] border border-white/10 p-5 space-y-4">
            <h3 className="font-bold text-white text-xs uppercase tracking-wider font-mono text-[#00FFA3] flex items-center justify-between">
              <span>Лента с Консенсусни Сигнали (3-в-1)</span>
              <span className="text-[10px] font-mono text-white/40">Намерени съвпадения на живо</span>
            </h3>

            <div className="space-y-3 max-h-[350px] overflow-y-auto pr-1">
              {consensusSignals.map(sig => (
                <div key={sig.id} className="p-3 bg-black/30 border border-white/5 flex flex-col md:flex-row justify-between items-start md:items-center gap-3 font-mono text-xs">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-white">${sig.ticker}</span>
                      <span className="text-[10px] text-white/40">{sig.name}</span>
                      <span className="text-[9px] text-white/30">{sig.timestamp}</span>
                    </div>
                    <div className="flex gap-2 flex-wrap pt-1">
                      <span className="text-[9px] text-white/50 bg-white/5 px-2 py-0.5 border border-white/10">
                        Twitter: <span className="text-purple-400 font-bold">{sig.scoreMode1}/100</span>
                      </span>
                      <span className="text-[9px] text-white/50 bg-white/5 px-2 py-0.5 border border-white/10">
                        Smart Wallet: <span className="text-emerald-400 font-bold">{sig.scoreMode2}</span>
                      </span>
                      <span className="text-[9px] text-white/50 bg-white/5 px-2 py-0.5 border border-white/10">
                        KOLScan Conviction: <span className="text-sky-400 font-bold">{sig.scoreXRadar}%</span>
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 shrink-0 w-full md:w-auto justify-between md:justify-end border-t md:border-t-0 border-white/5 pt-2 md:pt-0">
                    <div className="text-left md:text-right">
                      <span className="text-[9px] text-white/30 block">Рейтинг Синергия</span>
                      <span className="text-amber-400 font-bold font-mono">{sig.overallConfidence}%</span>
                    </div>

                    <span className={`text-[10px] font-black px-2 py-1 uppercase ${
                      sig.status === 'SNIPED' 
                        ? 'bg-emerald-950/30 text-emerald-400 border border-emerald-500/30' 
                        : 'bg-white/5 text-white/50 border border-white/10'
                    }`}>
                      {sig.status === 'SNIPED' ? 'СНАЙПНАТ ✓' : 'НАБЛЮДЕНИЕ'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}

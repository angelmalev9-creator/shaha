import React from 'react';
import { Sliders, ShieldCheck, Bell, Coins, DollarSign, Wallet, Eye, Percent, TrendingUp } from 'lucide-react';
import { BotSettings } from '../types';

interface SettingsProps {
  settings: BotSettings;
  setSettings: React.Dispatch<React.SetStateAction<BotSettings>>;
}

export default function SettingsPanel({ settings, setSettings }: SettingsProps) {
  
  const handleChange = (key: keyof BotSettings, value: any) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  // Safe read values with fallbacks
  const currentMode = 'LIVE';
  const liveBalance = settings.realHotWalletBalanceSol ?? settings.walletBalanceSol ?? 0.0;

  const maxSolRisk = settings.max_sol_risk_per_trade || 1.0;
  const dailyLossLimit = settings.daily_loss_limit_sol || 2.0;
  const minWalletLimit = settings.min_wallet_balance_limit_sol || 0.01;

  const tp1 = settings.take_profit_tp1_percent || 20.0;
  const tp2 = settings.take_profit_tp2_percent || 50.0;
  const trailingStop = settings.trailing_stop_percent || 5.0;

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      
      {/* Intro visual card */}
      <div className="bg-gradient-to-r from-teal-950/20 via-[#0E101B]/40 to-emerald-950/20 border border-white/10 p-5 rounded-2xl">
        <h2 className="text-sm font-black font-mono text-[#00FFA3] uppercase tracking-wider flex items-center gap-1.5">
          <Sliders className="h-4 w-4" />
          НАСТРОЙКИ НА РИСК МЕНИДЖМЪНТА & РЕЖИМА
        </h2>
        <p className="text-[11px] text-white/50 mt-1.5 leading-relaxed">
          Тези филтри управляват как роботът оперира и разпределяет капитала ви. Роботът търгува изключително с реални капитали през Вашия защитен Hot Wallet по веригата на Solana Mainnet. EX-1000 Premier спира загубите на милисекундата за максимална сигурност.
        </p>
      </div>

      {/* CORE MODE & BALANCE CONFIGURATION */}
      <div className="bg-[#0C0D15]/80 backdrop-blur-md border border-[#00FFA3]/20 rounded-2xl p-6 shadow-xl space-y-6">
        <div className="border-b border-white/5 pb-4">
          <h3 className="font-bold tracking-tight text-[#00FFA3] text-sm font-mono uppercase flex items-center gap-2">
            <Wallet className="h-4 w-4" />
            РЕАЛЕН ОН-ЧЕЙН ХОТ ПОРТФЕЙЛ & БАЛАНС
          </h3>
          <p className="text-[11px] text-white/40 mt-1 leading-relaxed">
            Роботът е конфигуриран изключително за реална търговия. Всички сделки, сигнали и позиции се записват по Solana Mainnet в реално време.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
          {/* Trading Mode Switcher */}
          <div className="space-y-3 bg-white/[0.01] border border-white/5 p-4 rounded-xl">
            <label className="text-white/80 font-bold flex items-center gap-1.5 uppercase tracking-wider font-mono text-[10px]">
              <Eye className="h-4 w-4 text-emerald-400" />
              АКТИВЕН РЕЖИМ НА РАБОТА
            </label>
            <div className="pt-1">
              <div className="py-2 px-3 rounded-xl border border-emerald-500/40 text-[10px] font-mono font-bold text-emerald-400 bg-emerald-950/20 text-center shadow-[0_0_15px_rgba(16,185,129,0.15)] uppercase">
                ⚡ РЕАЛЕН LIVE МЕЙННЕТ (ОН-ЧЕЙН)
              </div>
            </div>
            <p className="text-[10px] text-white/40 leading-relaxed font-mono">
              Всички демо и симулационни среди са напълно деактивирани. Роботът търгува изключително по Solana Mainnet в реално време, използвайки Вашия защитен криптографски Hot Wallet.
            </p>
          </div>

          {/* Mode-specific Balance Display/Input */}
          <div className="space-y-3 bg-white/[0.01] border border-white/5 p-4 rounded-xl">
            <label className="text-white/80 font-bold flex items-center gap-1.5 uppercase tracking-wider font-mono text-[10px]">
              <DollarSign className="h-4 w-4 text-[#00FFA3]" />
              АКТИВЕН ОН-ЧЕЙН БАЛАНС (SOL)
            </label>
            
            <div className="bg-black/50 border border-emerald-500/20 px-3 py-2.5 rounded-xl flex justify-between items-center">
              <span className="font-mono text-white/50 text-[11px]">Реален Hot Wallet:</span>
              <span className="font-mono font-black text-emerald-400 text-xs">
                {liveBalance.toFixed(4)} SOL
              </span>
            </div>
            
            <p className="text-[10px] text-white/40 leading-relaxed font-mono">
              Синхронизира се в реално време от Solana блокчейн мрежата чрез разпределени високоскоростни RPC нодове директно от Вашия Connected Hot Wallet.
            </p>
          </div>
        </div>
      </div>

      {/* RISK LIMITS PANEL */}
      <div className="bg-[#0C0D15]/80 backdrop-blur-md border border-white/10 rounded-2xl p-6 shadow-xl space-y-6">
        <div className="border-b border-white/5 pb-4">
          <h3 className="font-bold tracking-tight text-white text-sm font-mono uppercase flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-red-400" />
            ЛИМИТИ ЗА РИСК & ПРЕДПАЗНИ КЛАПАНИ
          </h3>
          <p className="text-[11px] text-white/40 mt-1 leading-relaxed">
            Допълнителни защитни контроли, предотвратяващи големи загуби или непредвидени ситуации на пазара.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          {/* Max Sol Risk per Trade */}
          <div className="space-y-2 bg-white/[0.01] border border-white/5 p-4 rounded-xl">
            <label className="text-white/80 font-bold flex flex-col uppercase font-mono text-[9px] tracking-wider">
              <span>Макс. Риск на Сделка</span>
              <span className="text-[8px] text-white/40 mt-0.5">max_sol_risk_per_trade</span>
            </label>
            <div className="relative pt-1">
              <input 
                type="number"
                step="0.05"
                min="0.05"
                value={maxSolRisk}
                onChange={(e) => handleChange('max_sol_risk_per_trade', parseFloat(e.target.value) || 1.0)}
                className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-white font-mono text-xs focus:outline-none focus:border-[#00FFA3]/40"
              />
              <span className="absolute right-3 top-2.5 text-white/30 font-mono text-[9px]">SOL</span>
            </div>
            <p className="text-[9px] text-white/40 font-mono leading-relaxed">
              Максимален обем за една сделка (включително такси по веригата).
            </p>
          </div>

          {/* Daily Loss Limit */}
          <div className="space-y-2 bg-white/[0.01] border border-white/5 p-4 rounded-xl">
            <label className="text-white/80 font-bold flex flex-col uppercase font-mono text-[9px] tracking-wider">
              <span>Дневен Лимит Загуба</span>
              <span className="text-[8px] text-white/40 mt-0.5">daily_loss_limit_sol</span>
            </label>
            <div className="relative pt-1">
              <input 
                type="number"
                step="0.1"
                min="0.1"
                value={dailyLossLimit}
                onChange={(e) => handleChange('daily_loss_limit_sol', parseFloat(e.target.value) || 2.0)}
                className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-white font-mono text-xs focus:outline-none focus:border-[#00FFA3]/40"
              />
              <span className="absolute right-3 top-2.5 text-white/30 font-mono text-[9px]">SOL</span>
            </div>
            <p className="text-[9px] text-white/40 font-mono leading-relaxed">
              Ботът спира автоматично търговията за деня, ако загубата премине този лимит.
            </p>
          </div>

          {/* Min Wallet Balance Limit */}
          <div className="space-y-2 bg-white/[0.01] border border-white/5 p-4 rounded-xl">
            <label className="text-white/80 font-bold flex flex-col uppercase font-mono text-[9px] tracking-wider">
              <span>Мин. Резерв Портфейл</span>
              <span className="text-[8px] text-white/40 mt-0.5">min_wallet_balance_limit_sol</span>
            </label>
            <div className="relative pt-1">
              <input 
                type="number"
                step="0.01"
                min="0.005"
                value={minWalletLimit}
                onChange={(e) => handleChange('min_wallet_balance_limit_sol', parseFloat(e.target.value) || 0.01)}
                className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-white font-mono text-xs focus:outline-none focus:border-[#00FFA3]/40"
              />
              <span className="absolute right-3 top-2.5 text-white/30 font-mono text-[9px]">SOL</span>
            </div>
            <p className="text-[9px] text-white/40 font-mono leading-relaxed">
              Критичен резерв, запазван за плащане на транзакционни такси.
            </p>
          </div>
        </div>
      </div>

      {/* CUSTOM EXIT PROFILES (TP1, TP2, TRAILING) */}
      <div className="bg-[#0C0D15]/80 backdrop-blur-md border border-white/10 rounded-2xl p-6 shadow-xl space-y-6">
        <div className="border-b border-white/5 pb-4">
          <h3 className="font-bold tracking-tight text-white text-sm font-mono uppercase flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-[#00FFA3]" />
            ДИПЛОМИРАНИ ЕКЗИТ ПРОФИЛИ (TP1/TP2 & TRAILING)
          </h3>
          <p className="text-[11px] text-white/40 mt-1 leading-relaxed">
            Позволяват автоматично стъпаловидно прибиране на печалбата и плаващ стоп за максимална ефективност.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          {/* TP1 Percent */}
          <div className="space-y-2 bg-white/[0.01] border border-white/5 p-4 rounded-xl">
            <label className="text-white/80 font-bold flex flex-col uppercase font-mono text-[9px] tracking-wider">
              <span>Частичен Изход TP1 (%)</span>
              <span className="text-[8px] text-white/40 mt-0.5">take_profit_tp1_percent</span>
            </label>
            <div className="relative pt-1">
              <input 
                type="number"
                step="1"
                min="5"
                value={tp1}
                onChange={(e) => handleChange('take_profit_tp1_percent', parseFloat(e.target.value) || 20.0)}
                className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-white font-mono text-xs focus:outline-none focus:border-[#00FFA3]/40"
              />
              <span className="absolute right-3 top-2.5 text-[#00FFA3] font-mono text-[9px]">%</span>
            </div>
            <p className="text-[9px] text-white/40 font-mono leading-relaxed">
              Процент на растеж за затваряне на първата половина от позицията.
            </p>
          </div>

          {/* TP2 Percent */}
          <div className="space-y-2 bg-white/[0.01] border border-white/5 p-4 rounded-xl">
            <label className="text-white/80 font-bold flex flex-col uppercase font-mono text-[9px] tracking-wider">
              <span>Пълен Изход TP2 (%)</span>
              <span className="text-[8px] text-white/40 mt-0.5">take_profit_tp2_percent</span>
            </label>
            <div className="relative pt-1">
              <input 
                type="number"
                step="5"
                min="10"
                value={tp2}
                onChange={(e) => handleChange('take_profit_tp2_percent', parseFloat(e.target.value) || 50.0)}
                className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-white font-mono text-xs focus:outline-none focus:border-[#00FFA3]/40"
              />
              <span className="absolute right-3 top-2.5 text-[#00FFA3] font-mono text-[9px]">%</span>
            </div>
            <p className="text-[9px] text-white/40 font-mono leading-relaxed">
              Процент на растеж за окончателно пълно затваряне на позицията.
            </p>
          </div>

          {/* Trailing Stop Percent */}
          <div className="space-y-2 bg-white/[0.01] border border-white/5 p-4 rounded-xl">
            <label className="text-white/80 font-bold flex flex-col uppercase font-mono text-[9px] tracking-wider">
              <span>Trailing Stop-Loss (%)</span>
              <span className="text-[8px] text-white/40 mt-0.5">trailing_stop_percent</span>
            </label>
            <div className="relative pt-1">
              <input 
                type="number"
                step="0.5"
                min="0.5"
                value={trailingStop}
                onChange={(e) => handleChange('trailing_stop_percent', parseFloat(e.target.value) || 5.0)}
                className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-white font-mono text-xs focus:outline-none focus:border-[#00FFA3]/40"
              />
              <span className="absolute right-3 top-2.5 text-red-400 font-mono text-[9px]">%</span>
            </div>
            <p className="text-[9px] text-white/40 font-mono leading-relaxed">
              Динамичен плаващ стоп за следване и прибиране на максимален пик.
            </p>
          </div>
        </div>
      </div>

      {/* CLASSIC SETTINGS PANEL (STRICT STOP-LOSS, ETC) */}
      <div className="bg-[#0C0D15]/80 backdrop-blur-md border border-white/10 rounded-2xl p-6 shadow-xl space-y-6">
        
        {/* Title */}
        <div className="border-b border-white/5 pb-4">
          <h3 className="font-bold tracking-tight text-white text-sm font-mono uppercase">Базова Конфигурация на Снайпериране</h3>
          <p className="text-[11px] text-white/40 mt-1 leading-relaxed">
            Основни филтри за разпределение и автоматични лимити за входове.
          </p>
        </div>

        {/* Settings inputs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
          
          {/* Stop Loss sizing */}
          <div className="space-y-2 bg-white/[0.01] border border-white/5 p-4 rounded-xl">
            <label className="text-white/80 font-bold flex items-center gap-1.5 uppercase tracking-wider font-mono text-[10px]">
              <ShieldCheck className="h-4 w-4 text-red-400" />
              Базов Stop-Loss (%)
            </label>
            <div className="flex items-center gap-3 pt-1">
              <input 
                type="range" 
                min="0.5" 
                max="10.0" 
                step="0.1"
                value={settings.stopLossPercent}
                onChange={(e) => handleChange('stopLossPercent', parseFloat(e.target.value))}
                className="flex-1 accent-red-500 cursor-pointer"
              />
              <span className="font-mono font-bold bg-black/40 px-2.5 py-1.5 border border-white/5 rounded-lg text-red-400 shrink-0">
                -{settings.stopLossPercent}%
              </span>
            </div>
            <p className="text-[10px] text-white/40 leading-relaxed font-mono pt-1">
              Бърз предпазен изход при внезапни пропадания на ликвидността.
            </p>
          </div>

          {/* Take Profit multiplier */}
          <div className="space-y-2 bg-white/[0.01] border border-white/5 p-4 rounded-xl">
            <label className="text-white/80 font-bold flex items-center gap-1.5 uppercase tracking-wider font-mono text-[10px]">
              <Coins className="h-4 w-4 text-[#00FFA3]" />
              Базов Take-Profit (%)
            </label>
            <div className="flex items-center gap-3 pt-1">
              <input 
                type="range" 
                min="5" 
                max="300" 
                step="5"
                value={settings.takeProfitPercent}
                onChange={(e) => handleChange('takeProfitPercent', parseFloat(e.target.value))}
                className="flex-1 accent-[#00FFA3] cursor-pointer"
              />
              <span className="font-mono font-bold bg-black/40 px-2.5 py-1.5 border border-white/5 rounded-lg text-[#00FFA3] shrink-0">
                +{settings.takeProfitPercent}%
              </span>
            </div>
            <p className="text-[10px] text-white/40 leading-relaxed font-mono pt-1">
              Автоматично прибиране на печалбата при класически единичен изход.
            </p>
          </div>

          {/* Trade Size */}
          <div className="space-y-2 bg-white/[0.01] border border-white/5 p-4 rounded-xl">
            <label className="text-white/80 font-bold flex items-center gap-1.5 uppercase tracking-wider font-mono text-[10px]">
              <DollarSign className="h-4 w-4 text-[#00FFA3]" />
              Размер на Единична Сделка (SOL)
            </label>
            <div className="relative pt-1">
              <input 
                type="number" 
                min="0.01" 
                max="5" 
                step="0.01"
                value={settings.tradeSizeSol}
                onChange={(e) => handleChange('tradeSizeSol', parseFloat(e.target.value))}
                className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2.5 text-white font-mono text-xs focus:outline-none focus:border-[#00FFA3]/40"
              />
              <span className="absolute right-3 top-3.5 text-white/30 font-mono text-[10px]">SOL</span>
            </div>
            <p className="text-[10px] text-white/40 leading-relaxed font-mono">
              Количеството SOL, което ботът ще разпредели за всеки меме коин.
            </p>
          </div>

          {/* Max Concurrent Trades */}
          <div className="space-y-2 bg-white/[0.01] border border-white/5 p-4 rounded-xl">
            <label className="text-white/80 font-bold flex items-center gap-1.5 uppercase tracking-wider font-mono text-[10px]">
              <Sliders className="h-4 w-4 text-purple-400" />
              Макс Едновременни Сделки
            </label>
            <div className="relative pt-1">
              <select
                value={settings.maxConcurrentTrades ?? 3}
                onChange={(e) => handleChange('maxConcurrentTrades', parseInt(e.target.value))}
                className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2.5 text-white font-mono text-xs focus:outline-none focus:border-purple-500/40 cursor-pointer"
              >
                <option value={1}>1 Сделка (Консервативен)</option>
                <option value={2}>2 Сделки (Балансиран)</option>
                <option value={3}>3 Сделки (Активен)</option>
                <option value={5}>5 Сделки (Агресивен)</option>
              </select>
            </div>
            <p className="text-[10px] text-white/40 leading-relaxed font-mono">
              Колко сделки най-много ботът може да държи отворени успоредно.
            </p>
          </div>

          {/* Min AI Score Threshold */}
          <div className="space-y-2 bg-white/[0.01] border border-white/5 p-4 rounded-xl">
            <label className="text-white/80 font-bold flex items-center gap-1.5 uppercase tracking-wider font-mono text-[10px]">
              <ShieldCheck className="h-4 w-4 text-[#00FFA3]" />
              Минимална Оценка за Вход (%)
            </label>
            <div className="flex items-center gap-3 pt-1">
              <input 
                type="range" 
                min="40" 
                max="95" 
                step="5"
                value={settings.minPremiumScore ?? 75}
                onChange={(e) => {
                  const val = parseInt(e.target.value);
                  setSettings(prev => ({
                    ...prev,
                    minPremiumScore: val,
                    minScalpScore: Math.max(30, val - 20)
                  }));
                }}
                className="flex-1 accent-purple-500 cursor-pointer"
              />
              <span className="font-mono font-bold bg-black/40 px-2.5 py-1.5 border border-white/5 rounded-lg text-[#00FFA3] shrink-0">
                {settings.minPremiumScore ?? 75}%
              </span>
            </div>
            <p className="text-[10px] text-white/40 leading-relaxed font-mono pt-1">
              По-висока оценка изисква по-висока сигурност на входящите Twitter сигнали.
            </p>
          </div>

          {/* Axiom Min Market Cap */}
          <div className="space-y-2 bg-white/[0.01] border border-white/5 p-4 rounded-xl">
            <label className="text-white/80 font-bold flex items-center gap-1.5 uppercase tracking-wider font-mono text-[10px]">
              <Coins className="h-4 w-4 text-[#00FFA3]" />
              Axiom Минимална Капитализация (USD)
            </label>
            <div className="relative pt-1">
              <input 
                type="number" 
                min="1000" 
                max="1000000" 
                step="1000"
                value={settings.minMarketCap ?? 10000}
                onChange={(e) => handleChange('minMarketCap', parseFloat(e.target.value) || 10000)}
                className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2.5 text-white font-mono text-xs focus:outline-none focus:border-[#00FFA3]/40"
              />
              <span className="absolute right-3 top-3.5 text-white/30 font-mono text-[10px]">$ USD</span>
            </div>
            <p className="text-[10px] text-[#00FFA3] leading-relaxed font-mono">
              Филтрира меме коини с по-ниска пазарна капитализация (FDV) от тази граница. Препоръчително: 10,000 USD.
            </p>
          </div>

          {/* Alert integrations */}
          <div className="space-y-2 bg-white/[0.01] border border-white/5 p-4 rounded-xl">
            <label className="text-white/80 font-bold flex items-center gap-1.5 uppercase tracking-wider font-mono text-[10px]">
              <Bell className="h-4 w-4 text-purple-400" />
              Уведомления за Сигнали
            </label>
            <div className="flex items-center justify-between bg-black/40 p-2.5 rounded-xl border border-white/5 mt-1">
              <span className="text-white/40 font-mono text-[10px]">Telegram / Discord Webhooks</span>
              <button 
                type="button"
                onClick={() => handleChange('telegramEnabled', !settings.telegramEnabled)}
                className={`font-black px-4 py-1.5 rounded-lg border text-[9px] font-mono transition-all cursor-pointer ${
                  settings.telegramEnabled 
                    ? 'bg-[#00FFA3]/10 border-[#00FFA3]/30 text-[#00FFA3] shadow-[0_0_10px_rgba(0,255,163,0.15)]' 
                    : 'bg-white/5 border-white/10 text-white/30'
                }`}
              >
                {settings.telegramEnabled ? 'АКТИВНИ' : 'СПРЕНИ'}
              </button>
            </div>
            <p className="text-[10px] text-white/40 leading-relaxed font-mono">
              Изпраща незабавни съобщения при покупка/продажба и промяна на пазара.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}

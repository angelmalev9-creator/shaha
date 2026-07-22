export type TradeStatus = 'HARD_REJECTED' | 'WATCHING' | 'PROBE_READY' | 'TRADE_READY' | 'ACTIVE' | 'CLOSED';
export type StrategyType = 'LAUNCH_MOMENTUM' | 'MOMENTUM_CONTINUATION' | 'PULLBACK_RECLAIM' | 'BREAKOUT' | 'SMART_WALLET' | 'NONE';
export type RiskTier = 'TIER_A' | 'TIER_B' | 'TIER_C' | 'TIER_D';
export type MarketRegime = 'HOT_MARKET' | 'NORMAL_MARKET' | 'LOW_ACTIVITY' | 'HIGH_RISK';

export interface MemeCoin {
  id: string;
  name: string;
  ticker: string;
  contractAddress: string;
  launchTime: string;
  priceUsd: number;
  priceChangePercent: number;
  fdv?: number;
  liquidityLock: boolean;
  hasTwitter: boolean;
  hasWebsite: boolean;
  dexPaid: boolean;
  scamScore: number | null;
  scamStatus: 'SAFE' | 'WARNING' | 'RUGGED' | 'SCAM' | 'UNVERIFIED';
  ownerWallets: Array<{ address: string; percentage: number; prevTradeWinRate: number }>;
  twitterStats?: {
    followers: number;
    averageLikes: number;
    isBotLiking: boolean;
    sentimentText: string;
  };
  priceDirection?: 'up' | 'down' | 'flat';
  holdersCount?: number;
  pairCreatedAt?: number;
  ageMinutes?: number;
  axiomCategory?: 'CULTURE' | 'TECHNOLOGY' | 'NEWS';
  axiomNarrativeDesc?: string;
  axiomCommunityDesc?: string;
  axiomPriceActionDesc?: string;
  axiomRedFlags?: string[];
  axiomHasVolumeSpike?: boolean;
  isFomoConnection?: boolean;
  links?: Array<{ type: string; url: string }>;
}

export interface EliteTrader {
  id: string;
  name: string;
  alias: string;
  winRate: number;
  weeklyProfitSol: number;
  address: string;
  status: 'IDLE' | 'BUYING' | 'SELLING';
}

export type TradingMode = 'PAPER' | 'LIVE';

export interface TradeLog {
  id: string;
  timestamp: string;
  coinTicker: string;
  coinName: string;
  contractAddress: string;
  type: 'BUY' | 'SELL_PROFIT' | 'SELL_STOP_LOSS' | 'FRONT_RUN_BUY' | 'FRONT_RUN_SELL' | 'RUG_EXIT';
  amountSol: number;
  priceEntry: number;
  priceExit: number | null;
  entryFdv?: number;
  exitFdv?: number | null;
  returnPercent: number | null;
  solProfit: number | null;
  status: TradeStatus;
  mode: 'AUTOPILOT_TWITTER' | 'COPY_TRADE' | 'MANUAL_SIGNAL';
  reason: string;
  priceDirection?: 'up' | 'down' | 'flat';
  secondsHeld?: number;
  holderConcentration?: number;
  devSellPressure?: 'LOW' | 'MEDIUM' | 'HIGH';
  targetHoldingDuration?: number;
  winRateSignal?: number;
  holdersCount?: number;
  highestReturnPercent?: number;
  priceHistory?: number[];
  solscanSignature?: string;
  tradingMode?: TradingMode;
  strategyType?: StrategyType;
  riskTier?: RiskTier;
  strategyVersion?: string;
  isPaperValidated?: boolean;
  scaleInLevel?: number; // 1 = Probe (15%), 2 = Entry 2 (40%), 3 = Full Trade (100%)
  plannedSizeSol?: number;
  avoidedLossSol?: number;
  routeStatus?: string;
  nextReevaluationTime?: string;
}

export interface BotSettings {
  autoTrade: boolean;
  stopLossPercent: number;
  takeProfitPercent: number;
  tradeSizeSol: number;
  telegramEnabled: boolean;
  phantomConnected: boolean;
  walletBalanceSol: number;
  realWalletAddress?: string;
  tradingMode?: TradingMode;
  trading_mode?: TradingMode;
  paper_balance_sol?: number;
  hotWalletAddress?: string;
  realHotWalletBalanceSol?: number;
  solPriceUsd?: number;
  realPhantomBalanceSol?: number;
  activeLiveWallet?: 'PHANTOM' | 'HOT_WALLET';
  maxConcurrentTrades?: number;
  minPremiumScore?: number;
  minScalpScore?: number;
  minMarketCap?: number;
  botConfigStyle?: 'CONSERVATIVE' | 'BALANCED' | 'AGGRESSIVE';
  requirePaperValidation?: boolean;
  max_sol_risk_per_trade?: number;
  daily_loss_limit_sol?: number;
  min_wallet_balance_limit_sol?: number;
  take_profit_tp1_percent?: number;
  take_profit_tp2_percent?: number;
  trailing_stop_percent?: number;
}

export interface DebugProof {
  timestamp: string;
  endpoint: string;
  tokenAddress: string;
  rawResponse: string;
  uiPriceUsd: number;
  apiPriceUsd: number;
  isPerfectSync: boolean;
}



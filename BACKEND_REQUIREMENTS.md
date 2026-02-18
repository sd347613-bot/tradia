# Backend Requirements & Data Models

The frontend application expects the following data entities and schemas to be available via the `base44` SDK.

## 1. UserSettings
Stores user preferences, subscription status, and account configuration.

| Field | Type | Description |
|---|---|---|
| `capital` | `number` | User's trading capital |
| `default_risk_percentage` | `number` | Default risk per trade (%) |
| `theme` | `string` | 'dark' or 'light' |
| `notifications_enabled` | `boolean` | Push/email notifications toggle |
| `subscription_plan` | `string` | 'free_trial', 'weekly', 'monthly', 'six_months' |
| `subscription_expires` | `datetime` | Expiration date of subscription |
| `free_trades_used` | `number` | Count of free AI analyses used |
| `free_trade_dates` | `array<string>`| Dates when free trades were used (for daily limits) |
| `trade_credits` | `number` | Credits for pay-per-trade model |
| `preferred_timeframes` | `array<string>`| List of preferred TFs (e.g. '1h', '4h') |
| `trading_sessions` | `array<string>`| Active trading sessions (e.g. 'london') |
| `market_types` | `array<string>`| Markets user trades (e.g. 'forex', 'crypto') |
| `trading_style` | `string` | 'scalp', 'intraday', 'swing' |
| `experience_level` | `string` | 'beginner', 'intermediate', 'advanced' |
| `onboarding_completed` | `boolean` | Whether user finished onboarding flow |

## 2. JournalEntry
Records individual trade logs and psychological state.

| Field | Type | Description |
|---|---|---|
| `market_pair` | `string` | Asset pair (e.g. 'EUR/USD') |
| `trade_outcome` | `string` | 'win', 'loss', 'breakeven', 'pending', 'skipped' |
| `pnl` | `number` | Profit or Loss amount |
| `notes` | `text` | User's notes on the trade |
| `emotions` | `array<string>`| Tags (e.g. 'Anxious', 'Confident') |
| `discipline_rating` | `number` | 1-5 scale |
| `lessons_learned` | `text` | Key takeaways |
| `followed_plan` | `boolean` | Did the user follow their plan? |

## 3. TradeAnalysis
Stores AI-generated trade analyses.

| Field | Type | Description |
|---|---|---|
| `chart_image_url` | `string` | URL of uploaded chart image |
| `market_pair` | `string` | Analyzed pair |
| `timeframe` | `string` | Chart timeframe |
| `strategy` | `string` | Requested strategy (or 'auto') |
| `detected_strategy` | `string` | Strategy identified by AI |
| `decision` | `string` | 'BUY', 'SELL', 'WAIT', 'AVOID' |
| `entry_price` | `number` | Suggested entry |
| `stop_loss` | `number` | Suggested SL |
| `take_profit` | `number` | Suggested TP |
| `risk_reward` | `string` | R:R ratio (e.g. '1:3') |
| `position_size` | `number` | Recommended lot/contract size |
| `risk_level` | `string` | 'low', 'medium', 'high' |
| `news_impact` | `string` | 'none', 'low', 'high' |
| `explanation` | `text` | Markdown formatted analysis text |
| `validity` | `string` | 'valid', 'risky', 'avoid' |
| `capital_used` | `number` | Capital used for calculation |
| `risk_percentage` | `number` | Risk % used for calculation |
| `scenario` | `string` | 'Bullish', 'Bearish', 'Neutral' |
| `macro_analysis` | `array<string>`| List of macro points |
| `technical_analysis` | `array<string>`| List of technical points |
| `trading_type` | `string` | 'scalp', 'intraday', 'swing' |

## 4. BacktestSession
Tracks a user's active backtesting session statistics.

| Field | Type | Description |
|---|---|---|
| `market_pair` | `string` | Asset being backtested |
| `strategy` | `string` | Strategy being tested |
| `initial_capital` | `number` | Starting balance |
| `current_capital` | `number` | Current balance |
| `trades` | `json` | Array of executed trades within session |
| `status` | `string` | 'active', 'completed' |
| `start_date` | `datetime` | Session start |
| `end_date` | `datetime` | Session end |

## 5. FavoriteMarket
User's watchlist.

| Field | Type | Description |
|---|---|---|
| `symbol` | `string` | Market symbol |
| `display_name` | `string` | Readable name |
| `category` | `string` | 'forex', 'crypto', 'stocks', 'indices' |
| `is_favorite` | `boolean` | Watchlist status |

---

**Note:** Ensure API endpoints support standard CRUD operations (list, create, update, delete) for these entities. Filter capabilities (e.g. `list('-created_date', 20)`) are assumed.

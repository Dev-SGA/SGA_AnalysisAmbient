import raw from "@/data/indicators.json";
import type { Localized } from "@/lib/i18n";

// Generated from the SGA Profile Map workbook by scripts/build_indicators.py.
// Position -> Profile -> Sub-moment -> Indicator -> (Dimension) Aspect -> Sub-indicator.

export type Aspect = { key: string; dimension: Localized; name: Localized; items: Localized[] };
export type Indicator = { key: string; name: Localized; aspects: Aspect[] };
export type Moment = { key: string; name: Localized; indicators: Indicator[] };
export type Profile = { key: string; name: Localized; moments: Moment[] };
export type Position = { key: string; name: Localized; differential: Localized[]; profiles: Profile[]; uniqueCount: number };

export const INDICATOR_SOURCE: string = raw.source;
export const INDICATOR_POSITIONS = raw.positions as Position[];
export const TOTAL_UNIQUE_SUB_INDICATORS = INDICATOR_POSITIONS.reduce((n, p) => n + p.uniqueCount, 0);

export const countItems = (ind: Indicator) => ind.aspects.reduce((n, a) => n + a.items.length, 0);
export const countMoment = (m: Moment) => m.indicators.reduce((n, i) => n + countItems(i), 0);
export const countProfile = (p: Profile) => p.moments.reduce((n, m) => n + countMoment(m), 0);

/**
 * Key that links videos to an indicator. It ignores the profile on purpose,
 * so an indicator that appears under two profiles shares the same videos.
 * Videos can also be attached to one sub-indicator with indicatorMediaKey(...) + "/" + aspect key + "/" + item index.
 */
export const indicatorMediaKey = (position: string, moment: string, indicator: string) =>
  `indicator/${position}/${moment}/${indicator}`;
export const differentialMediaKey = (position: string, index: number) => `differential/${position}/${index + 1}`;

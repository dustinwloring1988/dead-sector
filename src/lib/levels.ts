// ─── Mission levels ───────────────────────────────────────────────────────────
// Difficulty tiers selectable on the start screen. VETERAN preserves the
// original balance (all multipliers at 1).

export type LevelId = "recruit" | "veteran" | "nightmare";

export type Level = {
  id: LevelId;
  name: string;
  blurb: string;
  hpMul: number;
  speedMul: number;
  dmgMul: number;
  countMul: number;
};

export const DEFAULT_LEVEL_ID: LevelId = "veteran";

export const LEVELS: Record<LevelId, Level> = {
  recruit: {
    id: "recruit",
    name: "RECRUIT",
    blurb: "Weaker, slower undead. For new survivors.",
    hpMul: 0.75,
    speedMul: 0.85,
    dmgMul: 0.7,
    countMul: 0.8,
  },
  veteran: {
    id: "veteran",
    name: "VETERAN",
    blurb: "The intended experience. Hold the line.",
    hpMul: 1,
    speedMul: 1,
    dmgMul: 1,
    countMul: 1,
  },
  nightmare: {
    id: "nightmare",
    name: "NIGHTMARE",
    blurb: "Relentless hordes hit harder and move faster.",
    hpMul: 1.5,
    speedMul: 1.15,
    dmgMul: 1.35,
    countMul: 1.25,
  },
};

export function getLevel(id: LevelId): Level {
  return LEVELS[id] ?? LEVELS[DEFAULT_LEVEL_ID];
}

// Wave size for a round, scaled by the selected level.
export function waveCount(round: number, levelId: LevelId): number {
  const base = Math.floor(6 + round * 4 + Math.pow(round, 1.4));
  return Math.floor(base * getLevel(levelId).countMul);
}

import { cubicBezier } from 'motion/react';
import { EASE } from './motion';

export const BEAT = {
  headAppear: 2.1,
  headVisible: 2.5,
  crossStart: 2.5,
  crossEnd: 4.9,
  holdEnd: 6.3,
  returnEnd: 8.3,
  loopEnd: 10.2,
} as const;

const bezier = cubicBezier(...EASE);

export const sweepAt = (t: number): number => {
  if (t < BEAT.crossStart) return 0;
  if (t < BEAT.crossEnd) {
    return bezier((t - BEAT.crossStart) / (BEAT.crossEnd - BEAT.crossStart)) * 100;
  }
  if (t < BEAT.holdEnd) return 100;
  if (t < BEAT.returnEnd) {
    return 100 - bezier((t - BEAT.holdEnd) / (BEAT.returnEnd - BEAT.holdEnd)) * 100;
  }
  return 0;
};

export const sweepOpacityAt = (t: number): number => {
  if (t < BEAT.headAppear) return 0;
  if (t < BEAT.headVisible) return (t - BEAT.headAppear) / (BEAT.headVisible - BEAT.headAppear);
  if (t < BEAT.returnEnd) return 1;
  if (t < BEAT.returnEnd + 0.3) return 1 - (t - BEAT.returnEnd) / 0.3;
  return 0;
};

import { useId, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import { Box, Typography, useTheme } from '@mui/material';

import usePrefersReducedMotion from '../motion/usePrefersReducedMotion';
import { motion } from '../../motion';
import { tokens } from '../../theme';
import type { TrendPoint } from '../../types';
import { parseIso, shortDate } from './helpers';

export type TrendChartProps = {
  /** Oldest first. Values are 0 to 100. */
  points: TrendPoint[];
  /** Plain description of the window, e.g. `Last 7 days`. */
  label: string;
};

const GRID_VALUES = [0, 25, 50, 75, 100];
const Y_AXIS_WIDTH = 26;
const PLOT_HEIGHT = { xs: 160, md: 220 };

// The screen-reader table. It must never widen the page, so its box is
// clamped and its contents cannot affect layout.
const hidden = {
  position: 'absolute',
  top: 0,
  left: 0,
  width: 1,
  height: 1,
  padding: 0,
  margin: '-1px',
  overflow: 'hidden',
  clipPath: 'inset(50%)',
  whiteSpace: 'nowrap',
  border: 0,
  contain: 'strict',
} as const;

function clamp(value: number) {
  return Math.min(100, Math.max(0, value));
}

function round(value: number) {
  return Math.round(value * 100) / 100;
}

/** Catmull-Rom style curves, so the line bends a little. */
function curvePath(coords: Array<{ x: number; y: number }>): string {
  if (coords.length === 0) {
    return '';
  }
  if (coords.length === 1) {
    return `M ${round(coords[0].x)} ${round(coords[0].y)}`;
  }
  let path = `M ${round(coords[0].x)} ${round(coords[0].y)}`;
  for (let i = 0; i < coords.length - 1; i += 1) {
    const p0 = coords[i - 1] ?? coords[i];
    const p1 = coords[i];
    const p2 = coords[i + 1];
    const p3 = coords[i + 2] ?? p2;
    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;
    path += ` C ${round(c1x)} ${round(c1y)}, ${round(c2x)} ${round(c2y)}, ${round(p2.x)} ${round(p2.y)}`;
  }
  return path;
}

/**
 * One line of the score over time. Drawn by hand with SVG.
 * The plot is in 0–100 units on both axes and stretched to fit,
 * so strokes use non-scaling widths and the dots are plain divs.
 */
export default function TrendChart({ points, label }: TrendChartProps) {
  const [active, setActive] = useState<number | null>(null);
  const fadeId = useId().replace(/:/g, '');
  const theme = useTheme();
  const reduced = usePrefersReducedMotion();

  // A new set of values restarts the draw, once.
  const signature = points.map((point) => `${point.date}:${point.value}`).join('|');

  if (points.length < 2) {
    return (
      <Typography variant="body1" color="text.secondary">
        Add one more day to see the line.
      </Typography>
    );
  }

  const gridColour = theme.palette.divider;
  const lineColour = theme.palette.primary.main;
  const areaColour = theme.palette.secondary.main;
  const dotColour = theme.palette.background.paper;
  const axisColour = theme.palette.text.secondary;

  const count = points.length;
  const coords = points.map((point, index) => ({
    x: (index / (count - 1)) * 100,
    y: (1 - clamp(point.value) / 100) * 100,
    value: point.value,
    date: point.date,
  }));

  const line = curvePath(coords);
  const area = `${line} L ${round(coords[count - 1].x)} 100 L ${round(coords[0].x)} 100 Z`;
  const labelIndexes = [0, Math.floor((count - 1) / 2), count - 1].filter(
    (value, index, list) => list.indexOf(value) === index,
  );

  const summary = `Line chart, ${label.toLowerCase()}. ${shortDate.format(
    parseIso(points[0].date),
  )}: ${points[0].value} out of 100. ${shortDate.format(
    parseIso(points[count - 1].date),
  )}: ${points[count - 1].value} out of 100.`;

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width === 0) {
      return;
    }
    const ratio = (event.clientX - rect.left) / rect.width;
    const index = Math.round(ratio * (count - 1));
    setActive(Math.min(count - 1, Math.max(0, index)));
  };

  const activePoint = active === null ? null : coords[active];
  const alignLeft = activePoint !== null && activePoint.x < 22;
  const alignRight = activePoint !== null && activePoint.x > 78;

  return (
    <Box>
      <Box sx={{ display: 'flex', gap: 1 }}>
        {/* Y axis: 0 to 100 */}
        <Box
          aria-hidden
          sx={{
            position: 'relative',
            flexShrink: 0,
            width: Y_AXIS_WIDTH,
            height: PLOT_HEIGHT,
          }}
        >
          {GRID_VALUES.map((value) => (
            <Box
              key={value}
              sx={{
                position: 'absolute',
                right: 0,
                top: `${(1 - value / 100) * 100}%`,
                transform: 'translateY(-50%)',
                fontSize: 11,
                lineHeight: 1,
                color: axisColour,
              }}
            >
              {value}
            </Box>
          ))}
        </Box>

        <Box
          sx={{
            position: 'relative',
            flex: 1,
            minWidth: 0,
            height: PLOT_HEIGHT,
            touchAction: 'pan-y',
          }}
          onPointerMove={onPointerMove}
          onPointerLeave={() => setActive(null)}
        >
          <Box
            component="svg"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            role="img"
            aria-label={summary}
            sx={{ display: 'block', width: '100%', height: '100%' }}
          >
            <defs>
              <linearGradient id={fadeId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={areaColour} stopOpacity={0.26} />
                <stop offset="100%" stopColor={areaColour} stopOpacity={0} />
              </linearGradient>
            </defs>
            {GRID_VALUES.map((value) => (
              <line
                key={value}
                x1={0}
                x2={100}
                y1={100 - value}
                y2={100 - value}
                stroke={gridColour}
                strokeWidth={1}
                vectorEffect="non-scaling-stroke"
              />
            ))}
            {/* The line draws itself in from the left, once per set of values. */}
            <g
              key={signature}
              style={
                reduced
                  ? undefined
                  : { animation: `mp-reveal ${motion.draw}ms ${tokens.motion.enter} 60ms both` }
              }
            >
              <path d={area} fill={`url(#${fadeId})`} stroke="none" />
              <path
                d={line}
                fill="none"
                stroke={lineColour}
                strokeWidth={2.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              />
            </g>
          </Box>

          {coords.map((point, index) => {
            const isActive = active === index;
            return (
              <Box
                key={point.date}
                aria-hidden
                sx={{
                  position: 'absolute',
                  left: `${point.x}%`,
                  top: `${point.y}%`,
                  width: isActive ? 12 : 9,
                  height: isActive ? 12 : 9,
                  transform: 'translate(-50%, -50%)',
                  borderRadius: '50%',
                  // The point you touch takes the terracotta.
                  bgcolor: isActive ? areaColour : dotColour,
                  border: `2px solid ${isActive ? areaColour : lineColour}`,
                  boxSizing: 'border-box',
                  transition: `background-color ${tokens.motion.fast} ease-out`,
                  ...(reduced
                    ? {}
                    : {
                        animation: `mp-fade ${tokens.motion.base} ${tokens.motion.enter} 520ms both`,
                      }),
                }}
              />
            );
          })}

          {coords.map((point, index) => {
            const half = 100 / (count - 1) / 2;
            const left = Math.max(0, point.x - half);
            const right = Math.min(100, point.x + half);
            return (
              <Box
                key={`hit-${point.date}`}
                component="button"
                type="button"
                aria-label={`${shortDate.format(parseIso(point.date))}: ${point.value} out of 100`}
                onFocus={() => setActive(index)}
                onBlur={() => setActive(null)}
                onClick={() => setActive(index)}
                sx={{
                  position: 'absolute',
                  left: `${left}%`,
                  width: `${right - left}%`,
                  top: 0,
                  height: '100%',
                  p: 0,
                  m: 0,
                  border: 'none',
                  bgcolor: 'transparent',
                  color: 'inherit',
                  cursor: 'pointer',
                  borderRadius: '4px',
                  '&:focus-visible': {
                    outline: `2px solid ${tokens.colors.focusRing}`,
                    outlineOffset: -2,
                  },
                }}
              />
            );
          })}

          {activePoint ? (
            <Box
              sx={{
                position: 'absolute',
                left: `${activePoint.x}%`,
                top: `${activePoint.y}%`,
                transform: alignLeft
                  ? 'translate(0, -140%)'
                  : alignRight
                    ? 'translate(-100%, -140%)'
                    : 'translate(-50%, -140%)',
                pointerEvents: 'none',
                bgcolor: tokens.colors.surface,
                border: `1px solid ${tokens.colors.border}`,
                boxShadow: tokens.shadows.card,
                borderRadius: tokens.radii.control,
                px: 1,
                py: 0.5,
                whiteSpace: 'nowrap',
                zIndex: 1,
                animation: `mp-fade ${tokens.motion.fast} ${tokens.motion.enter} both`,
              }}
            >
              <Typography variant="caption" component="span" sx={{ display: 'block' }}>
                {shortDate.format(parseIso(activePoint.date))}
              </Typography>
              <Typography
                variant="caption"
                component="span"
                sx={{ display: 'block', fontWeight: 600 }}
              >
                {activePoint.value} / 100
              </Typography>
            </Box>
          ) : null}
        </Box>
      </Box>

      {/* X axis: first, middle and last day */}
      <Box
        aria-hidden
        sx={{
          position: 'relative',
          height: 18,
          mt: 0.5,
          ml: `${Y_AXIS_WIDTH + 8}px`,
        }}
      >
        {labelIndexes.map((index) => {
          const point = coords[index];
          return (
            <Box
              key={point.date}
              sx={{
                position: 'absolute',
                left: `${point.x}%`,
                transform:
                  index === 0
                    ? 'translateX(0)'
                    : index === count - 1
                      ? 'translateX(-100%)'
                      : 'translateX(-50%)',
                fontSize: 11,
                lineHeight: 1.5,
                color: axisColour,
                whiteSpace: 'nowrap',
              }}
            >
              {shortDate.format(parseIso(point.date))}
            </Box>
          );
        })}
      </Box>

      <Box sx={hidden}>
        <Box component="table">
          <caption>{`${label}: score for each day`}</caption>
          <Box component="thead">
            <Box component="tr">
              <Box component="th" scope="col">
                Day
              </Box>
              <Box component="th" scope="col">
                Score
              </Box>
            </Box>
          </Box>
          <Box component="tbody">
            {points.map((point) => (
              <Box component="tr" key={point.date}>
                <Box component="td">{shortDate.format(parseIso(point.date))}</Box>
                <Box component="td">{point.value}</Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

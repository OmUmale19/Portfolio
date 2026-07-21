"use client";

import { useId, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  PlatformId,
  RatingPoint,
  ratingHistories,
} from "@/data/content";

type RatingGraphProps = {
  activePlatform?: PlatformId;
  onPlatformChange?: (platform: PlatformId) => void;
};

export function RatingGraph({
  activePlatform: externalPlatform,
  onPlatformChange,
}: RatingGraphProps) {
  const [internalPlatform, setInternalPlatform] = useState<PlatformId>("leetcode");
  const activePlatform = externalPlatform ?? internalPlatform;

  const handleSelectPlatform = (id: PlatformId) => {
    setInternalPlatform(id);
    if (onPlatformChange) {
      onPlatformChange(id);
    }
  };

  const platformData = ratingHistories[activePlatform];
  const history = platformData.history;

  // Selected or hovered point state
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const activeIndex = hoveredIndex ?? history.length - 1;
  const activePoint: RatingPoint = history[activeIndex] ?? history[history.length - 1];

  // Unique ID for SVG gradients
  const gradientId = useId();

  // Chart dimensions & scaling
  const chartHeight = 240;
  const chartWidth = 700;
  const paddingLeft = 50;
  const paddingRight = 20;
  const paddingTop = 20;
  const paddingBottom = 30;

  const usableWidth = chartWidth - paddingLeft - paddingRight;
  const usableHeight = chartHeight - paddingTop - paddingBottom;

  // Y Axis calculations
  const ratings = useMemo(() => history.map((h) => h.rating), [history]);
  const minRaw = Math.min(...ratings);
  const maxRaw = Math.max(...ratings);

  const minY = Math.floor((minRaw - 50) / 100) * 100;
  const maxY = Math.ceil((maxRaw + 50) / 100) * 100;
  const rangeY = Math.max(maxY - minY, 100);

  // Generate Y-axis tick values (4 to 6 steps)
  const yTicks = useMemo(() => {
    const step = rangeY <= 400 ? 100 : rangeY <= 800 ? 100 : 200;
    const ticks: number[] = [];
    for (let val = minY; val <= maxY; val += step) {
      ticks.push(val);
    }
    return ticks;
  }, [minY, maxY, rangeY]);

  // Coordinates mapping
  const pointsWithCoords = useMemo(() => {
    return history.map((pt, index) => {
      const x =
        history.length > 1
          ? paddingLeft + (index / (history.length - 1)) * usableWidth
          : paddingLeft + usableWidth / 2;
      const y =
        paddingTop + usableHeight - ((pt.rating - minY) / rangeY) * usableHeight;
      return { ...pt, x, y, index };
    });
  }, [history, minY, rangeY, usableWidth, usableHeight, paddingLeft, paddingTop]);

  // Smooth curve path
  const linePath = useMemo(() => {
    if (pointsWithCoords.length === 0) return "";
    if (pointsWithCoords.length === 1)
      return `M ${pointsWithCoords[0].x},${pointsWithCoords[0].y}`;

    let d = `M ${pointsWithCoords[0].x},${pointsWithCoords[0].y}`;
    for (let i = 0; i < pointsWithCoords.length - 1; i++) {
      const curr = pointsWithCoords[i];
      const next = pointsWithCoords[i + 1];
      const cpX = (curr.x + next.x) / 2;
      d += ` C ${cpX},${curr.y} ${cpX},${next.y} ${next.x},${next.y}`;
    }
    return d;
  }, [pointsWithCoords]);

  // Closed area path for background gradient fill
  const areaPath = useMemo(() => {
    if (!linePath || pointsWithCoords.length === 0) return "";
    const first = pointsWithCoords[0];
    const last = pointsWithCoords[pointsWithCoords.length - 1];
    const bottomY = paddingTop + usableHeight;
    return `${linePath} L ${last.x},${bottomY} L ${first.x},${bottomY} Z`;
  }, [linePath, pointsWithCoords, paddingTop, usableHeight]);

  const activeCoordPoint = pointsWithCoords[activeIndex] || pointsWithCoords[pointsWithCoords.length - 1];

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const svgX = (mouseX / rect.width) * chartWidth;

    // Find closest point by X
    let closestIdx = 0;
    let minDistance = Infinity;
    pointsWithCoords.forEach((pt, i) => {
      const dist = Math.abs(pt.x - svgX);
      if (dist < minDistance) {
        minDistance = dist;
        closestIdx = i;
      }
    });
    setHoveredIndex(closestIdx);
  };

  return (
    <div className="space-y-4 rounded-3xl border border-border bg-[#11161f]/90 p-5 sm:p-6 lg:p-7 shadow-2xl backdrop-blur-md">
      {/* Top Header: Platform Tabs Selector */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <div className="text-xs uppercase tracking-[0.24em] text-muted">
            Interactive Performance Analytics
          </div>
          <h3 className="mt-1 text-xl font-semibold text-white">Rating Overview</h3>
        </div>

        {/* 3 Option Selector */}
        <div className="inline-flex rounded-2xl border border-white/10 bg-[#0d1117] p-1.5 gap-1.5">
          {(["leetcode", "codechef", "codeforces"] as PlatformId[]).map((id) => {
            const isSelected = activePlatform === id;
            const pData = ratingHistories[id];
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleSelectPlatform(id)}
                className={`relative rounded-xl px-4 py-2 text-xs sm:text-sm font-medium transition-all duration-200 ${
                  isSelected
                    ? "text-white shadow-lg"
                    : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
                }`}
              >
                {isSelected && (
                  <motion.div
                    layoutId="activePlatformTab"
                    className="absolute inset-0 rounded-xl"
                    style={{
                      backgroundColor: `${pData.color}22`,
                      border: `1px solid ${pData.color}77`,
                    }}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: pData.color }}
                  />
                  {pData.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Contest Details Header (Matching User Screenshot 2) */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activePlatform}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="flex flex-wrap items-end justify-between gap-4 py-2"
        >
          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-slate-400">Rating</div>
            <div className="mt-1 flex items-baseline gap-3">
              <span className="text-3xl font-bold font-mono text-white">
                {activePoint.rating}
              </span>
              {activePoint.change !== undefined && (
                <span
                  className={`text-xs font-semibold px-2 py-0.5 rounded-md ${
                    activePoint.change >= 0
                      ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                      : "bg-rose-500/15 text-rose-400 border border-rose-500/30"
                  }`}
                >
                  {activePoint.change >= 0 ? `+${activePoint.change}` : activePoint.change}
                </span>
              )}
            </div>
          </div>

          <div className="text-right">
            <div className="text-xs font-medium text-slate-400">{activePoint.date}</div>
            <div className="text-base font-semibold text-slate-100">
              {activePoint.contestName}
            </div>
            <div className="text-xs text-slate-400">
              Rank: <span className="text-slate-200 font-mono">{activePoint.rank}</span>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* SVG Interactive Area Graph */}
      <div className="relative w-full overflow-hidden rounded-2xl border border-white/5 bg-[#090d14]/80 p-2 sm:p-4">
        <svg
          viewBox={`0 0 ${chartWidth} ${chartHeight}`}
          className="w-full h-auto cursor-crosshair touch-none"
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          <defs>
            <linearGradient id={`gradient-${gradientId}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={platformData.color} stopOpacity="0.4" />
              <stop offset="60%" stopColor={platformData.color} stopOpacity="0.08" />
              <stop offset="100%" stopColor={platformData.color} stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Grid lines & Y Axis Ticks */}
          {yTicks.map((tick) => {
            const y =
              paddingTop + usableHeight - ((tick - minY) / rangeY) * usableHeight;
            return (
              <g key={tick}>
                <line
                  x1={paddingLeft}
                  y1={y}
                  x2={chartWidth - paddingRight}
                  y2={y}
                  stroke="#ffffff"
                  strokeOpacity="0.06"
                  strokeDasharray="4 4"
                />
                <text
                  x={paddingLeft - 12}
                  y={y + 4}
                  fill="#8b949e"
                  fontSize="11"
                  fontFamily="monospace"
                  textAnchor="end"
                >
                  {tick}
                </text>
              </g>
            );
          })}

          {/* Area Gradient Fill */}
          <motion.path
            key={`area-${activePlatform}`}
            d={areaPath}
            fill={`url(#gradient-${gradientId})`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
          />

          {/* Smooth Line */}
          <motion.path
            key={`line-${activePlatform}`}
            d={linePath}
            fill="none"
            stroke={platformData.color}
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          />

          {/* Vertical Crosshair Line when hovered */}
          {activeCoordPoint && (
            <g>
              <line
                x1={activeCoordPoint.x}
                y1={paddingTop}
                x2={activeCoordPoint.x}
                y2={paddingTop + usableHeight}
                stroke={platformData.color}
                strokeOpacity="0.4"
                strokeWidth="1.5"
                strokeDasharray="3 3"
              />

              {/* Glowing Active Point Circle */}
              <circle
                cx={activeCoordPoint.x}
                cy={activeCoordPoint.y}
                r="7"
                fill={platformData.color}
                fillOpacity="0.3"
              />
              <circle
                cx={activeCoordPoint.x}
                cy={activeCoordPoint.y}
                r="4"
                fill="#ffffff"
                stroke={platformData.color}
                strokeWidth="2.5"
              />
            </g>
          )}
        </svg>
      </div>

      {/* Footer hint */}
      <div className="flex items-center justify-between text-xs text-muted">
        <span>Hover or tap on the graph to view contest history details</span>
        <span className="font-mono" style={{ color: platformData.color }}>
          {platformData.badge} • Max {platformData.maxRating}
        </span>
      </div>
    </div>
  );
}

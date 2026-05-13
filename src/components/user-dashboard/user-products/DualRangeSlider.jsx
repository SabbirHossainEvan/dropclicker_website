'use client';

import { useEffect, useMemo, useRef, useState } from 'react';

const MIN_GAP = 50;

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

export default function DualRangeSlider({ min, max, initialMin, initialMax, onChange }) {
  const trackRef = useRef(null);
  const [minVal, setMinVal] = useState(initialMin);
  const [maxVal, setMaxVal] = useState(initialMax);

  useEffect(() => {
    setMinVal(initialMin);
  }, [initialMin]);

  useEffect(() => {
    setMaxVal(initialMax);
  }, [initialMax]);

  const getPercent = (val) => ((val - min) / (max - min)) * 100;
  const minPercent = getPercent(minVal);
  const maxPercent = getPercent(maxVal);

  const updateValues = (nextMin, nextMax) => {
    setMinVal(nextMin);
    setMaxVal(nextMax);
    onChange(nextMin, nextMax);
  };

  const valueFromClientX = (clientX) => {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect) return min;
    const ratio = clamp((clientX - rect.left) / rect.width, 0, 1);
    return Math.round(min + ratio * (max - min));
  };

  const startDrag = (handle) => (event) => {
    event.preventDefault();

    const move = (clientX) => {
      const nextValue = valueFromClientX(clientX);

      if (handle === 'min') {
        const nextMin = clamp(nextValue, min, maxVal - MIN_GAP);
        updateValues(nextMin, maxVal);
      } else {
        const nextMax = clamp(nextValue, minVal + MIN_GAP, max);
        updateValues(minVal, nextMax);
      }
    };

    move(event.clientX);

    const handlePointerMove = (moveEvent) => move(moveEvent.clientX);
    const handlePointerUp = () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
  };

  const handleTrackClick = (event) => {
    const nextValue = valueFromClientX(event.clientX);
    const distanceToMin = Math.abs(nextValue - minVal);
    const distanceToMax = Math.abs(nextValue - maxVal);

    if (distanceToMin <= distanceToMax) {
      const nextMin = clamp(nextValue, min, maxVal - MIN_GAP);
      updateValues(nextMin, maxVal);
    } else {
      const nextMax = clamp(nextValue, minVal + MIN_GAP, max);
      updateValues(minVal, nextMax);
    }
  };

  const activeFillStyle = useMemo(
    () => ({
      left: `${minPercent}%`,
      width: `${maxPercent - minPercent}%`,
    }),
    [minPercent, maxPercent]
  );

  return (
    <div className="w-full">
      <div className="mb-3 flex justify-between px-3">
        <span className="rounded-full bg-[#181818] px-2.5 py-1 text-[10px] font-bold text-white shadow-sm">
          {'\u00A3'}
          {minVal}
        </span>
        <span className="rounded-full bg-[#181818] px-2.5 py-1 text-[10px] font-bold text-white shadow-sm">
          {'\u00A3'}
          {maxVal}
        </span>
      </div>

      <div className="relative h-[88px] overflow-hidden rounded-[14px] bg-[linear-gradient(180deg,#f5fbff_0%,#e6f4ff_100%)]">
        <div className="absolute inset-x-3 bottom-5 top-3 opacity-60">
          <svg viewBox="0 0 220 80" className="h-full w-full" preserveAspectRatio="none">
            <path
              d="M0 64 L20 52 L40 58 L60 28 L80 46 L100 12 L120 36 L140 22 L160 50 L180 18 L200 40 L220 10 L220 80 L0 80 Z"
              fill="#b9dbff"
            />
          </svg>
        </div>

        <div
          ref={trackRef}
          onPointerDown={handleTrackClick}
          className="absolute bottom-4 left-4 right-4 h-[6px] cursor-pointer rounded-full bg-[#c3ddff]"
        >
          <div
            className="absolute h-[6px] rounded-full bg-[#5da9ff]"
            style={activeFillStyle}
          />

          <button
            type="button"
            onPointerDown={startDrag('min')}
            className="absolute top-1/2 z-10 h-[18px] w-[18px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-[#4185f4] bg-white shadow-sm"
            style={{ left: `${minPercent}%` }}
            aria-label="Minimum price"
          />
          <button
            type="button"
            onPointerDown={startDrag('max')}
            className="absolute top-1/2 z-10 h-[18px] w-[18px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-[#4185f4] bg-white shadow-sm"
            style={{ left: `${maxPercent}%` }}
            aria-label="Maximum price"
          />
        </div>
      </div>
    </div>
  );
}

interface WallScalePreviewProps {
  widthCm: number;
  heightCm: number;
  featured?: boolean;
}

/**
 * Architectural wall scale comparison anchored to a 220 cm reference sofa.
 * Displays our exclusive unified finish: Borda Infinita (com moldura interna oculta).
 */
export function WallScalePreview({
  widthCm,
  heightCm,
  featured = false,
}: WallScalePreviewProps) {
  const scaleFactor = 128 / 220;
  const frameW = Math.round(widthCm * scaleFactor);
  const frameH = Math.round(heightCm * scaleFactor);

  const wallWidth = 220;
  const sofaWidth = 128;
  const sofaX = (wallWidth - sofaWidth) / 2;
  const sofaTopY = 98;
  const frameX = (wallWidth - frameW) / 2;
  const gapAboveSofa = 12;
  const frameY = Math.max(14, sofaTopY - gapAboveSofa - frameH);

  const bgFill = featured ? '#22211F' : '#F3F1EC';
  const baseboardFill = featured ? '#2D2B28' : '#E7E4DD';
  const sofaMain = featured ? '#3A3834' : '#CFCBC2';
  const sofaBack = featured ? '#44413C' : '#DBD7CE';
  const sofaSeat = featured ? '#32302C' : '#C6C1B7';
  const labelColor = featured ? '#D6D3CB' : '#57534E';
  const dimLine = featured ? '#6C6861' : '#A8A29E';
  const frameMat = featured ? '#F8F7F4' : '#FFFFFF';
  const frameEdgeStroke = featured ? '#141414' : '#1F1F1D';

  return (
    <div className="w-full overflow-hidden">
      <svg
        viewBox="0 0 220 138"
        className="w-full h-auto block"
        role="img"
        aria-label={`Comparação proporcional de quadro ${widthCm} por ${heightCm} centímetros com Borda Infinita acima de um sofá de 2,20 metros`}
      >
        {/* Wall surface */}
        <rect x="0" y="0" width="220" height="138" fill={bgFill} />
        {/* Floor / Baseboard */}
        <rect x="0" y="122" width="220" height="16" fill={baseboardFill} />

        {/* Subtle width indicator above frame */}
        <line
          x1={frameX}
          y1={Math.max(8, frameY - 5)}
          x2={frameX + frameW}
          y2={Math.max(8, frameY - 5)}
          stroke={dimLine}
          strokeWidth="0.75"
        />
        <line
          x1={frameX}
          y1={Math.max(6, frameY - 7)}
          x2={frameX}
          y2={Math.max(10, frameY - 3)}
          stroke={dimLine}
          strokeWidth="0.75"
        />
        <line
          x1={frameX + frameW}
          y1={Math.max(6, frameY - 7)}
          x2={frameX + frameW}
          y2={Math.max(10, frameY - 3)}
          stroke={dimLine}
          strokeWidth="0.75"
        />

        {/* Soft cast shadow showing concealed inner wooden structure */}
        <rect
          x={frameX + 3.2}
          y={frameY + 3.2}
          width={frameW}
          height={frameH}
          fill="rgba(0,0,0,0.2)"
        />

        {/* Frameless Borda Infinita canvas */}
        <rect
          x={frameX}
          y={frameY}
          width={frameW}
          height={frameH}
          fill={frameMat}
          stroke={frameEdgeStroke}
          strokeWidth="0.5"
          strokeOpacity="0.14"
        />
        {/* Continuous printed side edge wrapping hidden inner frame */}
        <rect
          x={frameX + frameW}
          y={frameY + 0.8}
          width="2.4"
          height={Math.max(frameH - 0.8, 1)}
          fill={featured ? '#B9B1A3' : '#BEB8AC'}
        />

        {/* Minimalist abstract photography tones inside canvas */}
        <rect
          x={frameX + 3}
          y={frameY + 3}
          width={Math.max(frameW - 6, 2)}
          height={Math.max(frameH - 6, 2)}
          fill={featured ? '#E6DFD3' : '#DCD7CE'}
        />
        <path
          d={`M ${frameX + 3} ${frameY + frameH - 3} L ${frameX + frameW * 0.38} ${frameY + frameH * 0.52} L ${frameX + frameW * 0.68} ${frameY + frameH * 0.68} L ${frameX + frameW - 3} ${frameY + frameH * 0.45} L ${frameX + frameW - 3} ${frameY + frameH - 3} Z`}
          fill={featured ? '#9A9082' : '#9B9589'}
          opacity="0.55"
        />
        <circle
          cx={frameX + frameW * 0.72}
          cy={frameY + frameH * 0.32}
          r={Math.max(2.2, Math.min(frameW, frameH) * 0.08)}
          fill={featured ? '#C7B69B' : '#B7A993'}
          opacity="0.7"
        />

        {/* Reference Sofa (220cm wide) */}
        <rect x={sofaX} y={sofaTopY} width={sofaWidth} height="16" rx="2" fill={sofaBack} />
        <rect x={sofaX - 6} y={sofaTopY + 9} width="9" height="17" rx="1.5" fill={sofaMain} />
        <rect x={sofaX + sofaWidth - 3} y={sofaTopY + 9} width="9" height="17" rx="1.5" fill={sofaMain} />
        <rect x={sofaX + 2} y={sofaTopY + 13} width={sofaWidth - 4} height="10" rx="1" fill={sofaSeat} />
        <line
          x1={sofaX + sofaWidth / 2}
          y1={sofaTopY + 13}
          x2={sofaX + sofaWidth / 2}
          y2={sofaTopY + 23}
          stroke={bgFill}
          strokeWidth="0.9"
          opacity="0.6"
        />
        <rect x={sofaX + 2} y={sofaTopY + 26} width="3" height="3" fill={dimLine} />
        <rect x={sofaX + sofaWidth - 5} y={sofaTopY + 26} width="3" height="3" fill={dimLine} />

        {/* Scale footnote */}
        <text
          x="110"
          y="133"
          textAnchor="middle"
          fill={labelColor}
          fontSize="7.5"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          Sofá de referência: 220 cm
        </text>
      </svg>
    </div>
  );
}

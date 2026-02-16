import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import Svg, { Rect, Text as SvgText, Line, G } from 'react-native-svg';
import { FloorPlan, Room } from '@/lib/vastu-engine';
import Colors from '@/constants/colors';

interface Props {
  plan: FloorPlan;
  width: number;
  height: number;
  showLabels?: boolean;
}

export default function FloorPlanView({ plan, width, height, showLabels = true }: Props) {
  const plotL = plan.plotLength;
  const plotW = plan.plotWidth;

  const padding = 16;
  const drawW = width - padding * 2;
  const drawH = height - padding * 2;

  const scaleX = drawW / plotL;
  const scaleY = drawH / plotW;
  const scale = Math.min(scaleX, scaleY);

  const actualW = plotL * scale;
  const actualH = plotW * scale;
  const ox = (width - actualW) / 2;
  const oy = (height - actualH) / 2;

  const compassLabels: Record<string, { x: number; y: number }> = {
    North: { x: ox + actualW / 2, y: oy - 6 },
    South: { x: ox + actualW / 2, y: oy + actualH + 14 },
    East: { x: ox + actualW + 10, y: oy + actualH / 2 },
    West: { x: ox - 10, y: oy + actualH / 2 },
  };

  return (
    <View style={[styles.container, { width, height }]}>
      <Svg width={width} height={height}>
        <Rect
          x={ox - 2}
          y={oy - 2}
          width={actualW + 4}
          height={actualH + 4}
          fill="none"
          stroke={Colors.primary}
          strokeWidth={2}
          strokeDasharray="6,3"
        />

        <Rect
          x={ox}
          y={oy}
          width={actualW}
          height={actualH}
          fill="#F8F6F2"
          stroke={Colors.primaryLight}
          strokeWidth={1.5}
        />

        {plan.rooms.map((room, i) => {
          const rx = ox + room.x * scale;
          const ry = oy + room.y * scale;
          const rw = room.width * scale;
          const rh = room.height * scale;

          const fontSize = Math.min(rw / room.name.length * 1.4, rh * 0.22, 11);
          const showText = fontSize >= 5;

          return (
            <G key={`${room.name}-${i}`}>
              <Rect
                x={rx}
                y={ry}
                width={rw}
                height={rh}
                fill={room.color}
                stroke="#666"
                strokeWidth={0.8}
                rx={2}
              />
              {showLabels && showText && (
                <SvgText
                  x={rx + rw / 2}
                  y={ry + rh / 2 + fontSize * 0.35}
                  fontSize={fontSize}
                  fill="#333"
                  textAnchor="middle"
                  fontWeight="600"
                >
                  {room.name}
                </SvgText>
              )}
            </G>
          );
        })}

        <SvgText
          x={compassLabels[plan.facing].x}
          y={compassLabels[plan.facing].y}
          fontSize={11}
          fill={Colors.accent}
          textAnchor="middle"
          fontWeight="700"
        >
          {plan.facing.charAt(0)}
        </SvgText>

        {plan.facing === 'North' && (
          <Line x1={ox + actualW / 2} y1={oy} x2={ox + actualW / 2} y2={oy - 14} stroke={Colors.accent} strokeWidth={2} />
        )}
        {plan.facing === 'South' && (
          <Line x1={ox + actualW / 2} y1={oy + actualH} x2={ox + actualW / 2} y2={oy + actualH + 6} stroke={Colors.accent} strokeWidth={2} />
        )}
        {plan.facing === 'East' && (
          <Line x1={ox + actualW} y1={oy + actualH / 2} x2={ox + actualW + 6} y2={oy + actualH / 2} stroke={Colors.accent} strokeWidth={2} />
        )}
        {plan.facing === 'West' && (
          <Line x1={ox} y1={oy + actualH / 2} x2={ox - 6} y2={oy + actualH / 2} stroke={Colors.accent} strokeWidth={2} />
        )}

        <SvgText x={ox + actualW / 2} y={oy + actualH + 26} fontSize={9} fill={Colors.textSecondary} textAnchor="middle">
          {plan.plotLength} ft x {plan.plotWidth} ft
        </SvgText>
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    overflow: 'hidden',
  },
});

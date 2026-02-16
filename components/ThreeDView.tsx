import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Rect, Polygon, Text as SvgText, G, Line, Defs, LinearGradient, Stop } from 'react-native-svg';
import { FloorPlan } from '@/lib/vastu-engine';
import Colors from '@/constants/colors';

interface Props {
  plan: FloorPlan;
  width: number;
  height: number;
}

export default function ThreeDView({ plan, width, height }: Props) {
  const plotL = plan.plotLength;
  const plotW = plan.plotWidth;

  const padding = 30;
  const isoAngle = 0.5;
  const elevation = 25;
  const wallH = 18;

  const drawW = width - padding * 2;
  const drawH = height - padding * 2 - elevation - wallH;

  const scaleX = drawW / (plotL + plotW * isoAngle);
  const scaleY = drawH / (plotW * (1 - isoAngle) + plotL * 0.1);
  const sc = Math.min(scaleX, scaleY) * 0.75;

  const baseX = padding + 20;
  const baseY = height - padding - 20;

  function toIso(x: number, y: number, z: number = 0) {
    return {
      x: baseX + (x - y * isoAngle) * sc,
      y: baseY - (y * (1 - isoAngle) + x * 0.1) * sc - z,
    };
  }

  const rooms = plan.rooms;
  const floorH = wallH;

  return (
    <View style={[styles.container, { width, height }]}>
      <Svg width={width} height={height}>
        <Defs>
          <LinearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor="#E8F4FD" />
            <Stop offset="1" stopColor="#F5F1EB" />
          </LinearGradient>
        </Defs>
        <Rect x={0} y={0} width={width} height={height} fill="url(#sky)" />

        {rooms.map((room, i) => {
          const bl = toIso(room.x, room.y);
          const br = toIso(room.x + room.width, room.y);
          const tr = toIso(room.x + room.width, room.y + room.height);
          const tl = toIso(room.x, room.y + room.height);

          const blTop = toIso(room.x, room.y, floorH);
          const brTop = toIso(room.x + room.width, room.y, floorH);
          const trTop = toIso(room.x + room.width, room.y + room.height, floorH);
          const tlTop = toIso(room.x, room.y + room.height, floorH);

          const cx = (bl.x + br.x + tr.x + tl.x) / 4;
          const cy = (bl.y + br.y + tr.y + tl.y) / 4;

          const darkerColor = adjustBrightness(room.color, -20);
          const lighterColor = adjustBrightness(room.color, -10);

          return (
            <G key={`3d-${room.name}-${i}`}>
              <Polygon
                points={`${bl.x},${bl.y} ${br.x},${br.y} ${tr.x},${tr.y} ${tl.x},${tl.y}`}
                fill={room.color}
                stroke="#777"
                strokeWidth={0.5}
              />

              <Polygon
                points={`${bl.x},${bl.y} ${br.x},${br.y} ${brTop.x},${brTop.y} ${blTop.x},${blTop.y}`}
                fill={darkerColor}
                stroke="#777"
                strokeWidth={0.5}
              />

              <Polygon
                points={`${br.x},${br.y} ${tr.x},${tr.y} ${trTop.x},${trTop.y} ${brTop.x},${brTop.y}`}
                fill={lighterColor}
                stroke="#777"
                strokeWidth={0.5}
              />

              <Polygon
                points={`${blTop.x},${blTop.y} ${brTop.x},${brTop.y} ${trTop.x},${trTop.y} ${tlTop.x},${tlTop.y}`}
                fill={room.color}
                stroke="#555"
                strokeWidth={0.5}
                opacity={0.7}
              />
            </G>
          );
        })}

        {plan.floors > 1 && (
          <SvgText
            x={width / 2}
            y={20}
            fontSize={10}
            fill={Colors.textSecondary}
            textAnchor="middle"
          >
            Floor 1 of {plan.floors} (repeated layout)
          </SvgText>
        )}
      </Svg>
    </View>
  );
}

function adjustBrightness(hex: string, amount: number): string {
  const num = parseInt(hex.replace('#', ''), 16);
  const r = Math.max(0, Math.min(255, (num >> 16) + amount));
  const g = Math.max(0, Math.min(255, ((num >> 8) & 0x00FF) + amount));
  const b = Math.max(0, Math.min(255, (num & 0x0000FF) + amount));
  return `#${(r << 16 | g << 8 | b).toString(16).padStart(6, '0')}`;
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    overflow: 'hidden',
  },
});

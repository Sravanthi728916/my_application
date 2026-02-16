export type Direction = 'North' | 'East' | 'South' | 'West';
export type BHKType = '1BHK' | '2BHK' | '3BHK';

export interface Room {
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
  color: string;
}

export interface FloorPlan {
  id: string;
  name: string;
  advantage: string;
  advantageIcon: string;
  rooms: Room[];
  builtUpArea: number;
  openSpacePercent: number;
  plotLength: number;
  plotWidth: number;
  facing: Direction;
  bhkType: BHKType;
  floors: number;
  costPerSqFt: number;
  totalCost: number;
}

const ROOM_COLORS: Record<string, string> = {
  'Living Room': '#A8D8EA',
  'Master Bedroom': '#C3B1E1',
  'Bedroom 2': '#B5EAD7',
  'Bedroom 3': '#FFD6A5',
  'Kitchen': '#FFDAC1',
  'Dining': '#E2F0CB',
  'Bathroom 1': '#85C1E9',
  'Bathroom 2': '#85C1E9',
  'Bathroom 3': '#85C1E9',
  'Pooja Room': '#F9E79F',
  'Balcony': '#D5F5E3',
  'Entrance': '#F5CBA7',
  'Parking': '#D5DBDB',
  'Staircase': '#AEB6BF',
  'Store Room': '#D7BDE2',
  'Corridor': '#EDEDED',
};

function getColor(name: string): string {
  return ROOM_COLORS[name] || '#EDEDED';
}

const COST_PER_SQFT_BASE = 1800;

function vastuPlacement(facing: Direction): {
  entrance: string;
  kitchen: string;
  masterBed: string;
  pooja: string;
  living: string;
} {
  switch (facing) {
    case 'North':
      return { entrance: 'north', kitchen: 'southeast', masterBed: 'southwest', pooja: 'northeast', living: 'north' };
    case 'East':
      return { entrance: 'east', kitchen: 'southeast', masterBed: 'southwest', pooja: 'northeast', living: 'east' };
    case 'South':
      return { entrance: 'south', kitchen: 'southeast', masterBed: 'southwest', pooja: 'northeast', living: 'south' };
    case 'West':
      return { entrance: 'west', kitchen: 'northwest', masterBed: 'southwest', pooja: 'northeast', living: 'west' };
  }
}

function generate1BHKLayouts(plotL: number, plotW: number, facing: Direction, floors: number): FloorPlan[] {
  const plans: FloorPlan[] = [];
  const vastu = vastuPlacement(facing);
  const margin = 0.05;
  const usableL = plotL * (1 - margin * 2);
  const usableW = plotW * (1 - margin * 2);
  const offsetX = plotL * margin;
  const offsetY = plotW * margin;

  const plan1Rooms: Room[] = [
    { name: 'Living Room', x: offsetX, y: offsetY, width: usableL * 0.6, height: usableW * 0.5, color: getColor('Living Room') },
    { name: 'Master Bedroom', x: offsetX + usableL * 0.6, y: offsetY, width: usableL * 0.4, height: usableW * 0.5, color: getColor('Master Bedroom') },
    { name: 'Kitchen', x: offsetX, y: offsetY + usableW * 0.5, width: usableL * 0.4, height: usableW * 0.3, color: getColor('Kitchen') },
    { name: 'Dining', x: offsetX + usableL * 0.4, y: offsetY + usableW * 0.5, width: usableL * 0.3, height: usableW * 0.3, color: getColor('Dining') },
    { name: 'Bathroom 1', x: offsetX + usableL * 0.7, y: offsetY + usableW * 0.5, width: usableL * 0.3, height: usableW * 0.3, color: getColor('Bathroom 1') },
    { name: 'Balcony', x: offsetX, y: offsetY + usableW * 0.8, width: usableL, height: usableW * 0.2, color: getColor('Balcony') },
  ];
  const builtUp1 = usableL * usableW * 0.8;
  plans.push({
    id: 'plan-1bhk-1',
    name: 'Spacious Living',
    advantage: 'Maximum open space with large balcony',
    advantageIcon: 'sun',
    rooms: plan1Rooms,
    builtUpArea: Math.round(builtUp1),
    openSpacePercent: 35,
    plotLength: plotL,
    plotWidth: plotW,
    facing,
    bhkType: '1BHK',
    floors,
    costPerSqFt: COST_PER_SQFT_BASE,
    totalCost: Math.round(builtUp1 * COST_PER_SQFT_BASE * floors),
  });

  const plan2Rooms: Room[] = [
    { name: 'Living Room', x: offsetX, y: offsetY, width: usableL * 0.5, height: usableW * 0.45, color: getColor('Living Room') },
    { name: 'Master Bedroom', x: offsetX + usableL * 0.5, y: offsetY, width: usableL * 0.5, height: usableW * 0.55, color: getColor('Master Bedroom') },
    { name: 'Kitchen', x: offsetX, y: offsetY + usableW * 0.45, width: usableL * 0.5, height: usableW * 0.3, color: getColor('Kitchen') },
    { name: 'Bathroom 1', x: offsetX + usableL * 0.5, y: offsetY + usableW * 0.55, width: usableL * 0.25, height: usableW * 0.25, color: getColor('Bathroom 1') },
    { name: 'Pooja Room', x: offsetX + usableL * 0.75, y: offsetY + usableW * 0.55, width: usableL * 0.25, height: usableW * 0.25, color: getColor('Pooja Room') },
    { name: 'Entrance', x: offsetX, y: offsetY + usableW * 0.75, width: usableL * 0.3, height: usableW * 0.25, color: getColor('Entrance') },
    { name: 'Balcony', x: offsetX + usableL * 0.3, y: offsetY + usableW * 0.8, width: usableL * 0.7, height: usableW * 0.2, color: getColor('Balcony') },
  ];
  const builtUp2 = usableL * usableW * 0.85;
  plans.push({
    id: 'plan-1bhk-2',
    name: 'Vastu Optimized',
    advantage: 'Perfect Vastu compliance with pooja room',
    advantageIcon: 'compass',
    rooms: plan2Rooms,
    builtUpArea: Math.round(builtUp2),
    openSpacePercent: 25,
    plotLength: plotL,
    plotWidth: plotW,
    facing,
    bhkType: '1BHK',
    floors,
    costPerSqFt: COST_PER_SQFT_BASE,
    totalCost: Math.round(builtUp2 * COST_PER_SQFT_BASE * floors),
  });

  const plan3Rooms: Room[] = [
    { name: 'Living Room', x: offsetX, y: offsetY, width: usableL * 0.55, height: usableW * 0.4, color: getColor('Living Room') },
    { name: 'Kitchen', x: offsetX + usableL * 0.55, y: offsetY, width: usableL * 0.45, height: usableW * 0.35, color: getColor('Kitchen') },
    { name: 'Dining', x: offsetX + usableL * 0.55, y: offsetY + usableW * 0.35, width: usableL * 0.45, height: usableW * 0.25, color: getColor('Dining') },
    { name: 'Master Bedroom', x: offsetX, y: offsetY + usableW * 0.4, width: usableL * 0.55, height: usableW * 0.4, color: getColor('Master Bedroom') },
    { name: 'Bathroom 1', x: offsetX, y: offsetY + usableW * 0.8, width: usableL * 0.3, height: usableW * 0.2, color: getColor('Bathroom 1') },
    { name: 'Balcony', x: offsetX + usableL * 0.3, y: offsetY + usableW * 0.8, width: usableL * 0.35, height: usableW * 0.2, color: getColor('Balcony') },
    { name: 'Entrance', x: offsetX + usableL * 0.65, y: offsetY + usableW * 0.6, width: usableL * 0.35, height: usableW * 0.4, color: getColor('Entrance') },
  ];
  const builtUp3 = usableL * usableW * 0.82;
  plans.push({
    id: 'plan-1bhk-3',
    name: 'Ventilation Focus',
    advantage: 'Cross-ventilation with optimal window placement',
    advantageIcon: 'wind',
    rooms: plan3Rooms,
    builtUpArea: Math.round(builtUp3),
    openSpacePercent: 30,
    plotLength: plotL,
    plotWidth: plotW,
    facing,
    bhkType: '1BHK',
    floors,
    costPerSqFt: COST_PER_SQFT_BASE + 100,
    totalCost: Math.round(builtUp3 * (COST_PER_SQFT_BASE + 100) * floors),
  });

  return plans;
}

function generate2BHKLayouts(plotL: number, plotW: number, facing: Direction, floors: number): FloorPlan[] {
  const plans: FloorPlan[] = [];
  const margin = 0.05;
  const usableL = plotL * (1 - margin * 2);
  const usableW = plotW * (1 - margin * 2);
  const offsetX = plotL * margin;
  const offsetY = plotW * margin;

  const plan1Rooms: Room[] = [
    { name: 'Living Room', x: offsetX, y: offsetY, width: usableL * 0.55, height: usableW * 0.4, color: getColor('Living Room') },
    { name: 'Dining', x: offsetX + usableL * 0.55, y: offsetY, width: usableL * 0.45, height: usableW * 0.25, color: getColor('Dining') },
    { name: 'Kitchen', x: offsetX + usableL * 0.55, y: offsetY + usableW * 0.25, width: usableL * 0.45, height: usableW * 0.25, color: getColor('Kitchen') },
    { name: 'Master Bedroom', x: offsetX, y: offsetY + usableW * 0.4, width: usableL * 0.5, height: usableW * 0.35, color: getColor('Master Bedroom') },
    { name: 'Bedroom 2', x: offsetX + usableL * 0.5, y: offsetY + usableW * 0.5, width: usableL * 0.5, height: usableW * 0.3, color: getColor('Bedroom 2') },
    { name: 'Bathroom 1', x: offsetX, y: offsetY + usableW * 0.75, width: usableL * 0.25, height: usableW * 0.25, color: getColor('Bathroom 1') },
    { name: 'Bathroom 2', x: offsetX + usableL * 0.25, y: offsetY + usableW * 0.75, width: usableL * 0.25, height: usableW * 0.25, color: getColor('Bathroom 2') },
    { name: 'Balcony', x: offsetX + usableL * 0.5, y: offsetY + usableW * 0.8, width: usableL * 0.5, height: usableW * 0.2, color: getColor('Balcony') },
  ];
  const builtUp1 = usableL * usableW * 0.85;
  plans.push({
    id: 'plan-2bhk-1',
    name: 'Balanced Layout',
    advantage: 'Equal-sized bedrooms with attached baths',
    advantageIcon: 'layout',
    rooms: plan1Rooms,
    builtUpArea: Math.round(builtUp1),
    openSpacePercent: 25,
    plotLength: plotL,
    plotWidth: plotW,
    facing,
    bhkType: '2BHK',
    floors,
    costPerSqFt: COST_PER_SQFT_BASE,
    totalCost: Math.round(builtUp1 * COST_PER_SQFT_BASE * floors),
  });

  const plan2Rooms: Room[] = [
    { name: 'Living Room', x: offsetX, y: offsetY, width: usableL * 0.6, height: usableW * 0.35, color: getColor('Living Room') },
    { name: 'Pooja Room', x: offsetX + usableL * 0.6, y: offsetY, width: usableL * 0.4, height: usableW * 0.2, color: getColor('Pooja Room') },
    { name: 'Kitchen', x: offsetX + usableL * 0.6, y: offsetY + usableW * 0.2, width: usableL * 0.4, height: usableW * 0.3, color: getColor('Kitchen') },
    { name: 'Corridor', x: offsetX, y: offsetY + usableW * 0.35, width: usableL * 0.15, height: usableW * 0.35, color: getColor('Corridor') },
    { name: 'Master Bedroom', x: offsetX + usableL * 0.15, y: offsetY + usableW * 0.35, width: usableL * 0.45, height: usableW * 0.35, color: getColor('Master Bedroom') },
    { name: 'Bedroom 2', x: offsetX + usableL * 0.6, y: offsetY + usableW * 0.5, width: usableL * 0.4, height: usableW * 0.3, color: getColor('Bedroom 2') },
    { name: 'Bathroom 1', x: offsetX, y: offsetY + usableW * 0.7, width: usableL * 0.2, height: usableW * 0.3, color: getColor('Bathroom 1') },
    { name: 'Dining', x: offsetX + usableL * 0.2, y: offsetY + usableW * 0.7, width: usableL * 0.4, height: usableW * 0.3, color: getColor('Dining') },
    { name: 'Bathroom 2', x: offsetX + usableL * 0.6, y: offsetY + usableW * 0.8, width: usableL * 0.2, height: usableW * 0.2, color: getColor('Bathroom 2') },
    { name: 'Balcony', x: offsetX + usableL * 0.8, y: offsetY + usableW * 0.8, width: usableL * 0.2, height: usableW * 0.2, color: getColor('Balcony') },
  ];
  const builtUp2 = usableL * usableW * 0.88;
  plans.push({
    id: 'plan-2bhk-2',
    name: 'Vastu Perfect',
    advantage: 'Full Vastu compliance with pooja & direction',
    advantageIcon: 'compass',
    rooms: plan2Rooms,
    builtUpArea: Math.round(builtUp2),
    openSpacePercent: 20,
    plotLength: plotL,
    plotWidth: plotW,
    facing,
    bhkType: '2BHK',
    floors,
    costPerSqFt: COST_PER_SQFT_BASE + 50,
    totalCost: Math.round(builtUp2 * (COST_PER_SQFT_BASE + 50) * floors),
  });

  const plan3Rooms: Room[] = [
    { name: 'Living Room', x: offsetX, y: offsetY, width: usableL * 0.65, height: usableW * 0.35, color: getColor('Living Room') },
    { name: 'Balcony', x: offsetX + usableL * 0.65, y: offsetY, width: usableL * 0.35, height: usableW * 0.2, color: getColor('Balcony') },
    { name: 'Kitchen', x: offsetX + usableL * 0.65, y: offsetY + usableW * 0.2, width: usableL * 0.35, height: usableW * 0.3, color: getColor('Kitchen') },
    { name: 'Master Bedroom', x: offsetX, y: offsetY + usableW * 0.35, width: usableL * 0.5, height: usableW * 0.35, color: getColor('Master Bedroom') },
    { name: 'Bathroom 1', x: offsetX + usableL * 0.5, y: offsetY + usableW * 0.35, width: usableL * 0.25, height: usableW * 0.2, color: getColor('Bathroom 1') },
    { name: 'Bedroom 2', x: offsetX + usableL * 0.5, y: offsetY + usableW * 0.5, width: usableL * 0.5, height: usableW * 0.3, color: getColor('Bedroom 2') },
    { name: 'Bathroom 2', x: offsetX + usableL * 0.75, y: offsetY + usableW * 0.35, width: usableL * 0.25, height: usableW * 0.15, color: getColor('Bathroom 2') },
    { name: 'Dining', x: offsetX, y: offsetY + usableW * 0.7, width: usableL * 0.4, height: usableW * 0.3, color: getColor('Dining') },
    { name: 'Balcony', x: offsetX + usableL * 0.4, y: offsetY + usableW * 0.8, width: usableL * 0.6, height: usableW * 0.2, color: getColor('Balcony') },
  ];
  const builtUp3 = usableL * usableW * 0.78;
  plans.push({
    id: 'plan-2bhk-3',
    name: 'Garden View',
    advantage: 'Maximum open space & garden area',
    advantageIcon: 'tree',
    rooms: plan3Rooms,
    builtUpArea: Math.round(builtUp3),
    openSpacePercent: 38,
    plotLength: plotL,
    plotWidth: plotW,
    facing,
    bhkType: '2BHK',
    floors,
    costPerSqFt: COST_PER_SQFT_BASE - 50,
    totalCost: Math.round(builtUp3 * (COST_PER_SQFT_BASE - 50) * floors),
  });

  const plan4Rooms: Room[] = [
    { name: 'Living Room', x: offsetX, y: offsetY, width: usableL * 0.5, height: usableW * 0.4, color: getColor('Living Room') },
    { name: 'Dining', x: offsetX + usableL * 0.5, y: offsetY, width: usableL * 0.3, height: usableW * 0.3, color: getColor('Dining') },
    { name: 'Kitchen', x: offsetX + usableL * 0.8, y: offsetY, width: usableL * 0.2, height: usableW * 0.4, color: getColor('Kitchen') },
    { name: 'Corridor', x: offsetX + usableL * 0.5, y: offsetY + usableW * 0.3, width: usableL * 0.3, height: usableW * 0.1, color: getColor('Corridor') },
    { name: 'Master Bedroom', x: offsetX, y: offsetY + usableW * 0.4, width: usableL * 0.5, height: usableW * 0.4, color: getColor('Master Bedroom') },
    { name: 'Bedroom 2', x: offsetX + usableL * 0.5, y: offsetY + usableW * 0.4, width: usableL * 0.5, height: usableW * 0.35, color: getColor('Bedroom 2') },
    { name: 'Bathroom 1', x: offsetX, y: offsetY + usableW * 0.8, width: usableL * 0.25, height: usableW * 0.2, color: getColor('Bathroom 1') },
    { name: 'Bathroom 2', x: offsetX + usableL * 0.5, y: offsetY + usableW * 0.75, width: usableL * 0.25, height: usableW * 0.25, color: getColor('Bathroom 2') },
    { name: 'Balcony', x: offsetX + usableL * 0.25, y: offsetY + usableW * 0.8, width: usableL * 0.25, height: usableW * 0.2, color: getColor('Balcony') },
    { name: 'Store Room', x: offsetX + usableL * 0.75, y: offsetY + usableW * 0.75, width: usableL * 0.25, height: usableW * 0.25, color: getColor('Store Room') },
  ];
  const builtUp4 = usableL * usableW * 0.9;
  plans.push({
    id: 'plan-2bhk-4',
    name: 'Max Utility',
    advantage: 'Extra storage & cross-ventilation',
    advantageIcon: 'wind',
    rooms: plan4Rooms,
    builtUpArea: Math.round(builtUp4),
    openSpacePercent: 18,
    plotLength: plotL,
    plotWidth: plotW,
    facing,
    bhkType: '2BHK',
    floors,
    costPerSqFt: COST_PER_SQFT_BASE + 100,
    totalCost: Math.round(builtUp4 * (COST_PER_SQFT_BASE + 100) * floors),
  });

  return plans;
}

function generate3BHKLayouts(plotL: number, plotW: number, facing: Direction, floors: number): FloorPlan[] {
  const plans: FloorPlan[] = [];
  const margin = 0.05;
  const usableL = plotL * (1 - margin * 2);
  const usableW = plotW * (1 - margin * 2);
  const offsetX = plotL * margin;
  const offsetY = plotW * margin;

  const plan1Rooms: Room[] = [
    { name: 'Living Room', x: offsetX, y: offsetY, width: usableL * 0.55, height: usableW * 0.3, color: getColor('Living Room') },
    { name: 'Dining', x: offsetX + usableL * 0.55, y: offsetY, width: usableL * 0.45, height: usableW * 0.2, color: getColor('Dining') },
    { name: 'Kitchen', x: offsetX + usableL * 0.55, y: offsetY + usableW * 0.2, width: usableL * 0.45, height: usableW * 0.2, color: getColor('Kitchen') },
    { name: 'Master Bedroom', x: offsetX, y: offsetY + usableW * 0.3, width: usableL * 0.45, height: usableW * 0.3, color: getColor('Master Bedroom') },
    { name: 'Bathroom 1', x: offsetX + usableL * 0.45, y: offsetY + usableW * 0.3, width: usableL * 0.15, height: usableW * 0.15, color: getColor('Bathroom 1') },
    { name: 'Corridor', x: offsetX + usableL * 0.45, y: offsetY + usableW * 0.45, width: usableL * 0.15, height: usableW * 0.15, color: getColor('Corridor') },
    { name: 'Bedroom 2', x: offsetX + usableL * 0.6, y: offsetY + usableW * 0.4, width: usableL * 0.4, height: usableW * 0.3, color: getColor('Bedroom 2') },
    { name: 'Bedroom 3', x: offsetX, y: offsetY + usableW * 0.6, width: usableL * 0.45, height: usableW * 0.25, color: getColor('Bedroom 3') },
    { name: 'Bathroom 2', x: offsetX + usableL * 0.6, y: offsetY + usableW * 0.7, width: usableL * 0.2, height: usableW * 0.15, color: getColor('Bathroom 2') },
    { name: 'Bathroom 3', x: offsetX + usableL * 0.8, y: offsetY + usableW * 0.7, width: usableL * 0.2, height: usableW * 0.15, color: getColor('Bathroom 3') },
    { name: 'Balcony', x: offsetX, y: offsetY + usableW * 0.85, width: usableL * 0.6, height: usableW * 0.15, color: getColor('Balcony') },
    { name: 'Pooja Room', x: offsetX + usableL * 0.6, y: offsetY + usableW * 0.85, width: usableL * 0.4, height: usableW * 0.15, color: getColor('Pooja Room') },
  ];
  const builtUp1 = usableL * usableW * 0.88;
  plans.push({
    id: 'plan-3bhk-1',
    name: 'Family Comfort',
    advantage: 'Spacious rooms with Vastu pooja placement',
    advantageIcon: 'users',
    rooms: plan1Rooms,
    builtUpArea: Math.round(builtUp1),
    openSpacePercent: 22,
    plotLength: plotL,
    plotWidth: plotW,
    facing,
    bhkType: '3BHK',
    floors,
    costPerSqFt: COST_PER_SQFT_BASE,
    totalCost: Math.round(builtUp1 * COST_PER_SQFT_BASE * floors),
  });

  const plan2Rooms: Room[] = [
    { name: 'Living Room', x: offsetX, y: offsetY, width: usableL * 0.6, height: usableW * 0.3, color: getColor('Living Room') },
    { name: 'Balcony', x: offsetX + usableL * 0.6, y: offsetY, width: usableL * 0.4, height: usableW * 0.15, color: getColor('Balcony') },
    { name: 'Kitchen', x: offsetX + usableL * 0.6, y: offsetY + usableW * 0.15, width: usableL * 0.4, height: usableW * 0.25, color: getColor('Kitchen') },
    { name: 'Master Bedroom', x: offsetX, y: offsetY + usableW * 0.3, width: usableL * 0.4, height: usableW * 0.35, color: getColor('Master Bedroom') },
    { name: 'Bedroom 2', x: offsetX + usableL * 0.4, y: offsetY + usableW * 0.4, width: usableL * 0.3, height: usableW * 0.3, color: getColor('Bedroom 2') },
    { name: 'Bedroom 3', x: offsetX + usableL * 0.7, y: offsetY + usableW * 0.4, width: usableL * 0.3, height: usableW * 0.3, color: getColor('Bedroom 3') },
    { name: 'Bathroom 1', x: offsetX, y: offsetY + usableW * 0.65, width: usableL * 0.2, height: usableW * 0.2, color: getColor('Bathroom 1') },
    { name: 'Corridor', x: offsetX + usableL * 0.2, y: offsetY + usableW * 0.65, width: usableL * 0.15, height: usableW * 0.15, color: getColor('Corridor') },
    { name: 'Bathroom 2', x: offsetX + usableL * 0.4, y: offsetY + usableW * 0.7, width: usableL * 0.15, height: usableW * 0.15, color: getColor('Bathroom 2') },
    { name: 'Dining', x: offsetX + usableL * 0.55, y: offsetY + usableW * 0.7, width: usableL * 0.45, height: usableW * 0.15, color: getColor('Dining') },
    { name: 'Balcony', x: offsetX, y: offsetY + usableW * 0.85, width: usableL * 0.5, height: usableW * 0.15, color: getColor('Balcony') },
    { name: 'Parking', x: offsetX + usableL * 0.5, y: offsetY + usableW * 0.85, width: usableL * 0.5, height: usableW * 0.15, color: getColor('Parking') },
  ];
  const builtUp2 = usableL * usableW * 0.82;
  plans.push({
    id: 'plan-3bhk-2',
    name: 'Open Living',
    advantage: 'Large open spaces with parking & double balcony',
    advantageIcon: 'tree',
    rooms: plan2Rooms,
    builtUpArea: Math.round(builtUp2),
    openSpacePercent: 32,
    plotLength: plotL,
    plotWidth: plotW,
    facing,
    bhkType: '3BHK',
    floors,
    costPerSqFt: COST_PER_SQFT_BASE - 50,
    totalCost: Math.round(builtUp2 * (COST_PER_SQFT_BASE - 50) * floors),
  });

  const plan3Rooms: Room[] = [
    { name: 'Living Room', x: offsetX, y: offsetY, width: usableL * 0.5, height: usableW * 0.3, color: getColor('Living Room') },
    { name: 'Dining', x: offsetX + usableL * 0.5, y: offsetY, width: usableL * 0.25, height: usableW * 0.25, color: getColor('Dining') },
    { name: 'Kitchen', x: offsetX + usableL * 0.75, y: offsetY, width: usableL * 0.25, height: usableW * 0.3, color: getColor('Kitchen') },
    { name: 'Master Bedroom', x: offsetX, y: offsetY + usableW * 0.3, width: usableL * 0.4, height: usableW * 0.35, color: getColor('Master Bedroom') },
    { name: 'Bathroom 1', x: offsetX + usableL * 0.4, y: offsetY + usableW * 0.3, width: usableL * 0.15, height: usableW * 0.15, color: getColor('Bathroom 1') },
    { name: 'Bedroom 2', x: offsetX + usableL * 0.55, y: offsetY + usableW * 0.25, width: usableL * 0.45, height: usableW * 0.35, color: getColor('Bedroom 2') },
    { name: 'Bathroom 2', x: offsetX + usableL * 0.4, y: offsetY + usableW * 0.45, width: usableL * 0.15, height: usableW * 0.15, color: getColor('Bathroom 2') },
    { name: 'Bedroom 3', x: offsetX, y: offsetY + usableW * 0.65, width: usableL * 0.4, height: usableW * 0.35, color: getColor('Bedroom 3') },
    { name: 'Bathroom 3', x: offsetX + usableL * 0.4, y: offsetY + usableW * 0.6, width: usableL * 0.15, height: usableW * 0.15, color: getColor('Bathroom 3') },
    { name: 'Store Room', x: offsetX + usableL * 0.55, y: offsetY + usableW * 0.6, width: usableL * 0.2, height: usableW * 0.2, color: getColor('Store Room') },
    { name: 'Pooja Room', x: offsetX + usableL * 0.75, y: offsetY + usableW * 0.6, width: usableL * 0.25, height: usableW * 0.2, color: getColor('Pooja Room') },
    { name: 'Balcony', x: offsetX + usableL * 0.4, y: offsetY + usableW * 0.8, width: usableL * 0.6, height: usableW * 0.2, color: getColor('Balcony') },
  ];
  const builtUp3 = usableL * usableW * 0.92;
  plans.push({
    id: 'plan-3bhk-3',
    name: 'Premium Suite',
    advantage: 'All rooms with attached bath & store room',
    advantageIcon: 'star',
    rooms: plan3Rooms,
    builtUpArea: Math.round(builtUp3),
    openSpacePercent: 15,
    plotLength: plotL,
    plotWidth: plotW,
    facing,
    bhkType: '3BHK',
    floors,
    costPerSqFt: COST_PER_SQFT_BASE + 150,
    totalCost: Math.round(builtUp3 * (COST_PER_SQFT_BASE + 150) * floors),
  });

  const plan4Rooms: Room[] = [
    { name: 'Living Room', x: offsetX, y: offsetY, width: usableL * 0.5, height: usableW * 0.35, color: getColor('Living Room') },
    { name: 'Kitchen', x: offsetX + usableL * 0.5, y: offsetY, width: usableL * 0.3, height: usableW * 0.25, color: getColor('Kitchen') },
    { name: 'Balcony', x: offsetX + usableL * 0.8, y: offsetY, width: usableL * 0.2, height: usableW * 0.25, color: getColor('Balcony') },
    { name: 'Dining', x: offsetX + usableL * 0.5, y: offsetY + usableW * 0.25, width: usableL * 0.5, height: usableW * 0.15, color: getColor('Dining') },
    { name: 'Master Bedroom', x: offsetX, y: offsetY + usableW * 0.35, width: usableL * 0.35, height: usableW * 0.3, color: getColor('Master Bedroom') },
    { name: 'Bedroom 2', x: offsetX + usableL * 0.35, y: offsetY + usableW * 0.4, width: usableL * 0.35, height: usableW * 0.3, color: getColor('Bedroom 2') },
    { name: 'Bedroom 3', x: offsetX + usableL * 0.7, y: offsetY + usableW * 0.4, width: usableL * 0.3, height: usableW * 0.3, color: getColor('Bedroom 3') },
    { name: 'Bathroom 1', x: offsetX, y: offsetY + usableW * 0.65, width: usableL * 0.15, height: usableW * 0.15, color: getColor('Bathroom 1') },
    { name: 'Staircase', x: offsetX + usableL * 0.15, y: offsetY + usableW * 0.65, width: usableL * 0.2, height: usableW * 0.15, color: getColor('Staircase') },
    { name: 'Bathroom 2', x: offsetX + usableL * 0.35, y: offsetY + usableW * 0.7, width: usableL * 0.15, height: usableW * 0.15, color: getColor('Bathroom 2') },
    { name: 'Bathroom 3', x: offsetX + usableL * 0.7, y: offsetY + usableW * 0.7, width: usableL * 0.15, height: usableW * 0.15, color: getColor('Bathroom 3') },
    { name: 'Balcony', x: offsetX + usableL * 0.5, y: offsetY + usableW * 0.85, width: usableL * 0.5, height: usableW * 0.15, color: getColor('Balcony') },
    { name: 'Pooja Room', x: offsetX, y: offsetY + usableW * 0.8, width: usableL * 0.25, height: usableW * 0.2, color: getColor('Pooja Room') },
    { name: 'Entrance', x: offsetX + usableL * 0.25, y: offsetY + usableW * 0.85, width: usableL * 0.25, height: usableW * 0.15, color: getColor('Entrance') },
  ];
  const builtUp4 = usableL * usableW * 0.86;
  plans.push({
    id: 'plan-3bhk-4',
    name: 'Cross Breeze',
    advantage: 'Optimal ventilation with staircase placement',
    advantageIcon: 'wind',
    rooms: plan4Rooms,
    builtUpArea: Math.round(builtUp4),
    openSpacePercent: 26,
    plotLength: plotL,
    plotWidth: plotW,
    facing,
    bhkType: '3BHK',
    floors,
    costPerSqFt: COST_PER_SQFT_BASE + 50,
    totalCost: Math.round(builtUp4 * (COST_PER_SQFT_BASE + 50) * floors),
  });

  return plans;
}

export function generatePlans(
  plotLength: number,
  plotWidth: number,
  facing: Direction,
  bhkType: BHKType,
  floors: number
): FloorPlan[] {
  switch (bhkType) {
    case '1BHK':
      return generate1BHKLayouts(plotLength, plotWidth, facing, floors);
    case '2BHK':
      return generate2BHKLayouts(plotLength, plotWidth, facing, floors);
    case '3BHK':
      return generate3BHKLayouts(plotLength, plotWidth, facing, floors);
  }
}

export function formatCurrency(amount: number): string {
  if (amount >= 10000000) {
    return `${(amount / 10000000).toFixed(2)} Cr`;
  } else if (amount >= 100000) {
    return `${(amount / 100000).toFixed(2)} L`;
  } else if (amount >= 1000) {
    return `${(amount / 1000).toFixed(1)} K`;
  }
  return amount.toString();
}

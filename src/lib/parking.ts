export interface ParkingSpotSlot {
  code: string;
  occupied: boolean;
  x: number;
  y: number;
}

const ROWS = ["A", "B", "C", "D"];
const COLS = 6;

function hash(str: string): number {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  return h;
}

export function generateSpotGrid(levelId: string): ParkingSpotSlot[] {
  const slots: ParkingSpotSlot[] = [];
  ROWS.forEach((row, rowIndex) => {
    for (let col = 1; col <= COLS; col++) {
      const code = `${row}${col}`;
      const occupied = hash(`${levelId}-${code}`) % 5 < 2;
      slots.push({
        code,
        occupied,
        x: 12 + col * 13,
        y: 16 + rowIndex * 24,
      });
    }
  });
  return slots;
}

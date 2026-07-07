export interface ParkingBilling {
  elapsedMs: number;
  isFree: boolean;
  freeMinutesLeft: number;
  totalCost: number;
  amountDue: number;
}

export function computeParkingBilling(
  savedAt: string,
  freeMinutes: number,
  ratePerHour: number,
  paidAmount: number = 0,
  now: Date = new Date()
): ParkingBilling {
  const elapsedMs = Math.max(0, now.getTime() - new Date(savedAt).getTime());
  const elapsedMinutes = elapsedMs / 60000;
  const billableMinutes = Math.max(0, elapsedMinutes - freeMinutes);
  const billableHours = Math.ceil(billableMinutes / 60);
  const totalCost = billableHours * ratePerHour;

  return {
    elapsedMs,
    isFree: billableMinutes <= 0,
    freeMinutesLeft: Math.max(0, Math.ceil(freeMinutes - elapsedMinutes)),
    totalCost,
    amountDue: Math.max(0, totalCost - paidAmount),
  };
}

export function formatDuration(ms: number): string {
  const totalSeconds = Math.floor(ms / 1000);
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  const pad = (n: number) => n.toString().padStart(2, "0");
  return `${pad(h)}:${pad(m)}:${pad(s)}`;
}

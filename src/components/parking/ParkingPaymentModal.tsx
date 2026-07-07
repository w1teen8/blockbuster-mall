"use client";

import { useState } from "react";
import { toast } from "sonner";
import { CreditCard, CheckCircle2, Loader2 } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";

interface ParkingPaymentModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  amount: number;
  onConfirm: () => void;
}

export function ParkingPaymentModal({ open, onOpenChange, amount, onConfirm }: ParkingPaymentModalProps) {
  const [status, setStatus] = useState<"idle" | "processing" | "done">("idle");

  const handleConfirm = () => {
    setStatus("processing");
    setTimeout(() => {
      setStatus("done");
      onConfirm();
      toast.success("Оплату паркінгу успішно проведено");
      setTimeout(() => {
        onOpenChange(false);
        setStatus("idle");
      }, 900);
    }, 1100);
  };

  return (
    <Dialog open={open} onOpenChange={(next) => status !== "processing" && onOpenChange(next)}>
      <DialogContent className="max-w-[340px] rounded-[var(--radius-card)]" style={{ background: "var(--card)" }}>
        <DialogTitle style={{ color: "var(--foreground)" }}>Оплата паркінгу</DialogTitle>
        <DialogDescription>Сума розрахована за час перебування понад безкоштовний період</DialogDescription>

        <div
          className="my-2 flex items-center justify-between rounded-[calc(var(--radius-card)-8px)] px-4 py-3.5"
          style={{ background: "var(--muted)" }}
        >
          <span className="flex items-center gap-2 text-sm font-medium" style={{ color: "var(--foreground)" }}>
            <CreditCard size={17} style={{ color: "var(--primary)" }} />
            До сплати
          </span>
          <span className="font-display text-xl" style={{ color: "var(--primary)" }}>
            {amount} ₴
          </span>
        </div>

        <button
          onClick={handleConfirm}
          disabled={status !== "idle"}
          className="flex w-full items-center justify-center gap-2 rounded-[var(--radius-button)] py-3 text-sm font-bold disabled:opacity-80"
          style={{ background: "var(--primary)", color: "var(--primary-foreground)" }}
        >
          {status === "idle" && <>Підтвердити оплату</>}
          {status === "processing" && (
            <>
              <Loader2 size={16} className="animate-spin" />
              Обробка платежу…
            </>
          )}
          {status === "done" && (
            <>
              <CheckCircle2 size={16} />
              Оплачено
            </>
          )}
        </button>
      </DialogContent>
    </Dialog>
  );
}

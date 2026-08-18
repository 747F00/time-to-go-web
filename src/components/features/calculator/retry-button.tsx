"use client";

import { useState } from "react";

import { Button, Dialog, DialogActions, DialogTitle } from "@/components/base";
import { useCalculatorStore } from "@/stores";

export function RetryButton({
  color = "purple",
  disabled,
  className,
  children,
}: {
  color?: Parameters<typeof Button>[0]["color"];
  disabled?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const reset = useCalculatorStore((state) => state.clear);
  return (
    <>
      <Button
        color={color}
        disabled={disabled}
        className={className}
        onClick={() => setIsOpen(true)}
      >
        {children}
      </Button>
      <Dialog open={isOpen} onClose={() => setIsOpen(false)}>
        <DialogTitle>다시 계산해볼까요?</DialogTitle>
        <DialogActions>
          <Button plain onClick={() => setIsOpen(false)}>
            아니요
          </Button>
          <Button color="purple" onClick={() => reset()}>
            네
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

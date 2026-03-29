import { useState, useCallback } from "react";

export type ToastType = "success" | "error";

export interface ToastState {
  visible: boolean;
  type: ToastType;
  message: string;
}

const INITIAL_STATE: ToastState = {
  visible: false,
  type: "success",
  message: "",
};

const AUTO_DISMISS_MS = 3500;

export function useToast() {
  const [toast, setToast] = useState<ToastState>(INITIAL_STATE);

  // Muestra el toast y lo cierra automáticamente tras AUTO_DISMISS_MS
  const showToast = useCallback((type: ToastType, message: string) => {
    setToast({ visible: true, type, message });
    setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, AUTO_DISMISS_MS);
  }, []);

  // Cierre manual (botón ✕)
  const hideToast = useCallback(() => {
    setToast((prev) => ({ ...prev, visible: false }));
  }, []);

  return { toast, showToast, hideToast };
}
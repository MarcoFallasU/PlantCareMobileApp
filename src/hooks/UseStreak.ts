import { useCallback, useEffect, useState } from "react";
import { userService } from "@/api/services/userService";

const CURRENT_USER_ID = "user-1";

interface UseStreakReturn {
  racha: number;
  waterPlant: () => Promise<{ incremented: boolean }>;
}

export function useStreak(): UseStreakReturn {
  const [racha, setRacha] = useState(0);

  useEffect(() => {
    userService
      .checkStreak(CURRENT_USER_ID)
      .then((result) => setRacha(result.racha))
      .catch(() => {});
  }, []);

  const waterPlant = useCallback(async (): Promise<{ incremented: boolean }> => {
    try {
      const result = await userService.registerWatering(CURRENT_USER_ID);
      setRacha(result.racha);
      return { incremented: result.incremented };
    } catch {
      return { incremented: false };
    }
  }, []);

  return { racha, waterPlant };
}
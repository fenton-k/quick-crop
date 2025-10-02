import { useEffect } from "react";

type ShortcutMap = {
  [key: string]: () => void;
};

export const useKeyboardShortcuts = (map: ShortcutMap, active: boolean) => {
  useEffect(() => {
    if (!active) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      const handler = map[event.key];
      if (handler) {
        event.preventDefault();
        handler();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [map, active]);
};

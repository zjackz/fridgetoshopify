import { createContext, useContext, useEffect, useState } from "react";
import { defaultMediaConfig, mergeMediaConfig } from "../config/mediaConfig";
import type { MediaConfig, MediaConfigOverrides } from "../config/mediaConfig";

const MediaConfigContext = createContext<MediaConfig>(defaultMediaConfig);

export const MediaConfigProvider = ({ children }: { children: React.ReactNode }) => {
  const [config, setConfig] = useState<MediaConfig>(defaultMediaConfig);

  useEffect(() => {
    let isMounted = true;

    const loadConfig = async () => {
      try {
        const response = await fetch("/media.json", { cache: "no-cache" });
        if (!response.ok) {
          console.warn("media.json returned", response.status);
          return;
        }

        const data = (await response.json()) as MediaConfigOverrides;
        if (isMounted) {
          setConfig(prev => mergeMediaConfig(prev, data));
        }
      } catch (error) {
        console.error("Failed to load media.json", error);
      }
    };

    loadConfig();

    return () => {
      isMounted = false;
    };
  }, []);

  return <MediaConfigContext.Provider value={config}>{children}</MediaConfigContext.Provider>;
};

export const useMediaConfig = () => useContext(MediaConfigContext);

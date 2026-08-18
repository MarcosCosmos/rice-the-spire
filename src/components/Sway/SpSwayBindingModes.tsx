import { useContext } from "react";
import ZebarContext from "../../contexts/ZebarContext";
import {
  SpSwayBindingMode,
  type SpSwayBindingModeConfig,
} from "./SpSwayBindingMode";

export interface SpSwayBindingModesProps {
  showAlways?: boolean;
  configMap?: Record<string, SpSwayBindingModeConfig>;
  fallbackIcon?: string;
}

// todo: drop-shadow animations for wm controls

export const SpSwayBindingModes = ({
  showAlways,
  configMap,
  fallbackIcon,
}: SpSwayBindingModesProps) => {
  const sway = useContext(ZebarContext)?.sway;
  if (sway) {
    const resolvedEntries = [
      ...Object.keys(configMap ?? {}),
      ...(showAlways ? sway.bindingModes : []),
    ].map((name): SpSwayBindingModeConfig & { name: string } => {
      const config = configMap?.[name];
      return {
        name,
        path: fallbackIcon,
        ...config,
      };
    });

    return (
      <>
        {[
          ...resolvedEntries.map(({ name, ...data }) => (
            <SpSwayBindingMode
              key={name}
              name={name}
              showAlways={showAlways}
              {...data}
            />
          )),
        ]}
      </>
    );
  }
};

import { useContext } from "react";
import ZebarContext from "../../contexts/ZebarContext";
import {
  SpSwayBindingMode,
  type SpSwayBindingModeConfig,
} from "./SpSwayBindingMode";

export interface SpSwayBindingModesProps {
  showAll?: boolean;
  configMap?: Record<string, SpSwayBindingModeConfig>;
  fallbackIcon?: string;
}

// todo: drop-shadow animations for wm controls

export const SpSwayBindingModes = ({
  showAll,
  configMap,
  fallbackIcon,
}: SpSwayBindingModesProps) => {
  const sway = useContext(ZebarContext)?.sway;
  if (sway) {
    const resolvedEntries = [
      ...Object.keys(configMap ?? {}),
      ...(showAll ? sway.bindingModes : []),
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
              showAlways={showAll}
              {...data}
            />
          )),
        ]}
      </>
    );
  }
};

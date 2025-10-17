import { OverlayProvider } from "@gluestack-ui/core/overlay/creator";
import { ToastProvider } from "@gluestack-ui/core/toast/creator";
import React, {
  createContext,
  Dispatch,
  SetStateAction,
  useEffect,
  useState,
} from "react";
import { View, ViewProps } from "react-native";
import { config } from "./config";

export type ModeType = "light" | "dark" | "system";

const GluestackContext = createContext<{
  theme: "dark" | "light" | "custom";
  setTheme: Dispatch<SetStateAction<"dark" | "light" | "custom">>;
}>({
  theme: "dark",
  setTheme: () => {},
});

const GluestackUIProvider = ({
  mode = "light",
  ...props
}: {
  mode?: "dark" | "light" | "custom";
  children?: React.ReactNode;
  style?: ViewProps["style"];
}) => {
  const [theme, setTheme] = useState<"light" | "dark" | "custom">("dark");

  useEffect(() => {
    setTheme(mode);
  }, [mode]);

  return (
    <GluestackContext.Provider value={{ theme, setTheme }}>
      <View
        style={[
          config[theme!],
          { flex: 1, height: "100%", width: "100%" },
          props.style,
        ]}
      >
        <OverlayProvider>
          <ToastProvider>{props.children}</ToastProvider>
        </OverlayProvider>
      </View>
    </GluestackContext.Provider>
  );
};

export { GluestackContext, GluestackUIProvider };

import AuthProvider from "@/components/providers/AuthProvider";
import {Slot} from "expo-router";
import {StatusBar} from "expo-status-bar";
import {ReactNode} from "react";

export default function RootLayout(): ReactNode {
  return (
    <AuthProvider>
      <StatusBar style="light" backgroundColor="#25292e" translucent={false} />
      <Slot />
    </AuthProvider>
  );
};
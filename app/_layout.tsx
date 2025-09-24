import { Redirect, Stack, usePathname } from "expo-router";
import type { PropsWithChildren } from "react";

function RouteGuard({ children }: PropsWithChildren) {
  const pathname = usePathname();
  const isAuth = false; // swap with your real auth state

  // If not authenticated, allow `/auth` but redirect any other route to it
  if (!isAuth && pathname !== "/auth") {
    return <Redirect href="/auth" />;
  }

  // If authenticated and currently on auth, optionally send to tabs/home
  if (isAuth && pathname === "/auth") {
    return <Redirect href="/(tabs)" />;
  }

  return <>{children}</>;
}

export default function RootLayout() {
  return (
    <RouteGuard>
      <Stack>
        <Stack.Screen name="(tabs)" options={{headerShown:false}}/>
      </Stack>
    </RouteGuard>
  );
}
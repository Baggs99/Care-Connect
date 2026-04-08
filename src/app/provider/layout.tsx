import type { Metadata } from "next";
import { ProviderShell } from "./ProviderShell";

export const metadata: Metadata = {
  title: "Provider portal · Care Connect",
  description: "Manage your care facility listing (demo)",
};

export default function ProviderLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ProviderShell>{children}</ProviderShell>;
}

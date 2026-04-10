import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Vistara Admin — Control Panel",
  description: "Vistara Cart Admin Dashboard",
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        display: "flex",
        flexDirection: "column",
        backgroundColor: "#050505",
        overflow: "hidden",
      }}
    >
      {children}
    </div>
  );
}

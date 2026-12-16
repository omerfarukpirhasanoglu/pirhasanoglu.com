import Sidebar from "@/src/components/layout/Sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        display: "flex",
        height: "100svh",
        overflow: "hidden",
        background: "var(--soft-day)",
      }}
    >
      <Sidebar />
      <main
        style={{
          flex: 1,
          minWidth: 0,
          overflowY: "auto",
          position: "relative",
          zIndex: 10,
        }}
      >
        {children}
      </main>
    </div>
  );
}

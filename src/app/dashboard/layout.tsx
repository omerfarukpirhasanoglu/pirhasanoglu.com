import Sidebar from "@/src/components/layout/Sidebar";
import AkisField from "@/src/components/ui/AkisField";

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
      <AkisField scroll="main" />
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

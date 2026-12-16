"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Image as ImageIcon,
  ScanText,
  Loader,
  LucideIcon,
} from "lucide-react";
import Bloom from "@/src/components/ui/Bloom";

interface MenuItem {
  name: string;
  version?: string;
  href: string;
  icon: LucideIcon;
}

const menuItems: MenuItem[] = [
  { name: "Dashboard", href: "/dashboard",        icon: LayoutDashboard },
  { name: "Chroma",    version: "v1.3", href: "/dashboard/tool-1", icon: ImageIcon },
  { name: "Seam",      version: "v1.1", href: "/dashboard/tool-2", icon: ScanText },
  { name: "Yakında",   href: "/dashboard/tool-3", icon: Loader },
];

export default function Sidebar() {
  const [expanded, setExpanded] = useState(false);
  const pathname = usePathname();

  return (
    <aside
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
      onFocus={() => setExpanded(true)}
      onBlur={() => setExpanded(false)}
      style={{
        position: "relative",
        height: "100svh",
        display: "flex",
        flexDirection: "column",
        width: expanded ? "224px" : "64px",
        transition: "width 0.30s cubic-bezier(0.22,1,0.36,1)",
        borderRight: "1px solid rgba(40,25,30,0.09)",
        zIndex: 20,
        flexShrink: 0,
        overflow: "hidden",
        padding: "18px 10px",
      }}
    >
      {/* Logo: ana sayfadaki gradyanın nefes alan minik kopyası */}
      <Link
        href="/"
        aria-label="Ana Sayfa"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "14px",
          height: "48px",
          padding: "0 7px",
          marginBottom: "14px",
          whiteSpace: "nowrap",
          flexShrink: 0,
        }}
      >
        <span style={{ position: "relative", width: "30px", height: "30px", flexShrink: 0 }}>
          <Bloom variant="mini" blur={3} style={{ position: "absolute", inset: 0 }} />
        </span>
        <span
          className="serif"
          style={{ fontSize: "20px", opacity: expanded ? 1 : 0, transition: "opacity 0.2s" }}
        >
          Ana Sayfa
        </span>
      </Link>

      <nav style={{ flex: 1, display: "flex", flexDirection: "column", gap: "6px" }}>
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              title={!expanded ? `${item.name}${item.version ? ` ${item.version}` : ""}` : undefined}
              className="nav-item"
              aria-current={isActive ? "page" : undefined}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "13px",
                minHeight: "44px",
                padding: "0 12px",
                borderRadius: "12px",
                whiteSpace: "nowrap",
                flexShrink: 0,
                background: isActive ? "#ffffff" : "transparent",
                boxShadow: isActive ? "0 6px 20px -12px rgba(60,30,20,0.35)" : "none",
              }}
            >
              <Icon
                strokeWidth={1.7}
                style={{
                  width: "18px",
                  height: "18px",
                  flexShrink: 0,
                  color: isActive ? "var(--accent)" : "#3e3646",
                }}
              />
              <span
                style={{
                  flex: 1,
                  display: "flex",
                  alignItems: "baseline",
                  fontSize: "15px",
                  fontWeight: isActive ? 500 : 400,
                  color: isActive ? "var(--ink)" : "#3e3646",
                  opacity: expanded ? 1 : 0,
                  transition: "opacity 0.18s",
                }}
              >
                {item.name}
                {item.version && (
                  <span style={{ marginLeft: "auto", fontSize: "12px", color: "#5a5262" }}>{item.version}</span>
                )}
              </span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}

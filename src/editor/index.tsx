import { useState } from "react";
import type { ReactNode } from "react";
import { AppstoreOutlined, DesktopOutlined, SlidersOutlined } from "@ant-design/icons";
import { Header } from "./components/Header";
import { Material } from "./components/Material";
import { EditArea } from "./components/EditArea";
import { Setting } from "./components/Setting";
import "./editor.css";

export type WorkspaceView = "insert" | "canvas" | "inspect";

export default function WeaveDreamEditor() {
  const [mobileView, setMobileView] = useState<WorkspaceView>("canvas");

  const handleBrowse = () => {
    setMobileView("insert");
    window.requestAnimationFrame(() => {
      document.getElementById("wd-material-search")?.focus();
    });
  };

  const dockItems: Array<{ id: WorkspaceView; label: string; icon: ReactNode }> = [
    { id: "insert", label: "组件", icon: <AppstoreOutlined aria-hidden="true" /> },
    { id: "canvas", label: "画布", icon: <DesktopOutlined aria-hidden="true" /> },
    { id: "inspect", label: "属性", icon: <SlidersOutlined aria-hidden="true" /> },
  ];

  return (
    <div className="wd-editor" data-mobile-view={mobileView}>
      <Header />
      <div className="wd-workspace">
        <Material
          onInserted={() => setMobileView("canvas")}
          onInspect={() => setMobileView("inspect")}
        />
        <EditArea onBrowse={handleBrowse} />
        <Setting />
      </div>
      <nav className="wd-mobile-dock" aria-label="编辑工作区">
        {dockItems.map((item) => (
          <button
            key={item.id}
            type="button"
            className="wd-dock-button"
            aria-pressed={mobileView === item.id}
            onClick={() => setMobileView(item.id)}
          >
            {item.icon}
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}

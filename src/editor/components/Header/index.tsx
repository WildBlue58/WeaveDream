import { useState } from "react";
import { message } from "antd";
import {
  EyeOutlined,
  FileTextOutlined,
  RedoOutlined,
  SaveOutlined,
  UndoOutlined,
} from "@ant-design/icons";
import { useComponentsStore } from "../../stores/components";
import { Preview } from "../Preview";

export function Header() {
  const { components, undo, redo, history, historyIndex } = useComponentsStore();
  const [previewOpen, setPreviewOpen] = useState(false);

  const canUndo = historyIndex > 0;
  const canRedo = historyIndex < history.length - 1;

  const handleSave = () => {
    try {
      const jsonData = JSON.stringify(components, null, 2);
      const blob = new Blob([jsonData], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      const timestamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, -5);
      link.download = `weavedream-editor-${timestamp}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      message.success("页面结构已导出为 JSON");
    } catch (error) {
      message.error("保存失败，请重试");
      console.error("Save error:", error);
    }
  };

  return (
    <>
      <header className="wd-topbar">
        <div className="wd-brand">
          <div className="wd-brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M5 7.5h9.5a3 3 0 0 1 0 6H9" />
              <path d="M19 5.5v7.5" />
              <path d="M5 12.5h8a3 3 0 0 1 0 6H6" />
              <path d="M5 5.5v5" />
            </svg>
          </div>
          <h1 className="wd-brand-name">织梦</h1>
          <span className="wd-brand-en">WeaveDream</span>
        </div>

        <div className="wd-project">
          <span className="wd-project-icon" aria-hidden="true">
            <FileTextOutlined />
          </span>
          <div>
            <div className="wd-project-name">未命名页面</div>
            <div className="wd-project-meta">
              <span className="wd-status-dot" aria-hidden="true" />
              草稿 · 编辑历史已开启
            </div>
          </div>
        </div>

        <div className="wd-top-actions">
          <div className="wd-history-group">
            <button
              type="button"
              className="wd-button wd-button--quiet"
              onClick={undo}
              disabled={!canUndo}
              title="撤销 (Ctrl+Z)"
            >
              <UndoOutlined aria-hidden="true" />
              <span className="wd-action-label">撤销</span>
            </button>
            <button
              type="button"
              className="wd-button wd-button--quiet"
              onClick={redo}
              disabled={!canRedo}
              title="重做 (Ctrl+Y)"
            >
              <RedoOutlined aria-hidden="true" />
              <span className="wd-action-label">重做</span>
            </button>
          </div>
          <span className="wd-top-divider" aria-hidden="true" />
          <button
            type="button"
            className="wd-button wd-button--primary"
            onClick={handleSave}
            title="保存并导出 JSON"
          >
            <SaveOutlined aria-hidden="true" />
            <span className="wd-action-label">保存 JSON</span>
          </button>
          <button
            type="button"
            className="wd-button wd-button--outline"
            onClick={() => setPreviewOpen(true)}
            title="预览当前页面"
          >
            <EyeOutlined aria-hidden="true" />
            <span className="wd-action-label">预览</span>
          </button>
        </div>
      </header>
      <Preview open={previewOpen} onClose={() => setPreviewOpen(false)} />
    </>
  );
}

import { useState } from "react";
import {
  BulbOutlined,
  DesktopOutlined,
  LayoutOutlined,
  MobileOutlined,
} from "@ant-design/icons";
import { useComponentsStore } from "../../stores/components";
import { useComponentConfigStore } from "../../stores/component-config";
import { countComponents } from "../../stores/utils";
import { createPreset, type PresetId } from "../../presets";
import { ComponentToolbar } from "../ComponentToolbar";
import { useKeyboardShortcuts } from "./hooks/useKeyboardShortcuts";
import { useToolbarPosition } from "./hooks/useToolbarPosition";
import { renderComponents } from "./utils/renderComponents";
import { EmptyCanvas } from "./components/EmptyCanvas";

type CanvasDevice = "desktop" | "mobile";

interface EditAreaProps {
  onBrowse: () => void;
}

export function EditArea({ onBrowse }: EditAreaProps) {
  const {
    components,
    selectedComponentId,
    selectComponent,
    undo,
    redo,
    copyComponent,
    pasteComponent,
    addComponent,
  } = useComponentsStore();
  const { componentConfig } = useComponentConfigStore();
  const [device, setDevice] = useState<CanvasDevice>("desktop");

  useKeyboardShortcuts({
    selectedComponentId,
    undo,
    redo,
    copyComponent,
    pasteComponent,
    selectComponent,
  });

  const { toolbarPosition, componentRefs } = useToolbarPosition({
    selectedComponentId,
    components,
  });

  const page = components.find((component) => component.name === "Page");
  const hasCanvasContent =
    Boolean(page?.children?.length) || components.some((component) => component.name !== "Page");

  const handleUsePreset = (preset: PresetId) => {
    if (!page) return;
    const component = createPreset(preset, page.id);
    addComponent(component, page.id);
    selectComponent(component.id);
  };

  return (
    <main className="wd-canvas-pane" aria-label="页面画布">
      <div className="wd-canvas-bar">
        <div className="wd-canvas-context">
          <LayoutOutlined aria-hidden="true" />
          <span>画布</span>
          <span className="wd-canvas-count">{countComponents(components)} 个节点</span>
        </div>

        <div className="wd-device-switch" role="group" aria-label="画布设备宽度">
          <button
            type="button"
            aria-pressed={device === "desktop"}
            onClick={() => setDevice("desktop")}
            title="切换为桌面画布宽度"
          >
            <DesktopOutlined aria-hidden="true" />
            桌面
          </button>
          <button
            type="button"
            aria-pressed={device === "mobile"}
            onClick={() => setDevice("mobile")}
            title="切换为手机画布宽度"
          >
            <MobileOutlined aria-hidden="true" />
            手机
          </button>
        </div>

        <div className="wd-canvas-hint">
          <BulbOutlined aria-hidden="true" />
          Esc 取消选中
        </div>
      </div>

      <div className="wd-workbench">
        <div className={`wd-artboard-frame${device === "mobile" ? " wd-device-mobile" : ""}`}>
          <div className="wd-artboard">
            <div className="relative min-h-full wd-canvas-stage">
              {hasCanvasContent ? (
                renderComponents({
                  components,
                  componentConfig,
                  selectedComponentId,
                  componentRefs,
                  onSelectComponent: selectComponent,
                })
              ) : page ? (
                <EmptyCanvas
                  pageId={page.id}
                  onUsePreset={handleUsePreset}
                  onBrowse={onBrowse}
                />
              ) : null}
              {toolbarPosition && selectedComponentId && (
                <ComponentToolbar
                  componentId={selectedComponentId}
                  position={toolbarPosition}
                  onClose={() => selectComponent(null)}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

import { DownOutlined, InfoCircleOutlined } from "@ant-design/icons";
import type { Component } from "../../stores/components";
import {
  fallbackMaterialGlyph,
  getMaterialLabel,
  materialGlyphs,
} from "../MaterialItem/materialMeta";

interface LayerTreeProps {
  components: Component[];
  selectedComponentId: number | null;
  onSelect: (id: number) => void;
  depth?: number;
  nested?: boolean;
}

export function LayerTree({
  components,
  selectedComponentId,
  onSelect,
  depth = 0,
  nested = false,
}: LayerTreeProps) {
  return (
    <ul className={nested ? undefined : "wd-layer-tree"}>
      {components.map((component) => {
        const hasChildren = Boolean(component.children?.length);
        const Glyph = materialGlyphs[component.name] ?? fallbackMaterialGlyph;
        return (
          <li key={component.id}>
            <button
              type="button"
              className="wd-layer-item"
              style={{ paddingInlineStart: `${8 + depth * 15}px` }}
              aria-current={selectedComponentId === component.id ? "true" : undefined}
              onClick={() => onSelect(component.id)}
            >
              <span className="wd-layer-branch" aria-hidden="true">
                {hasChildren && <DownOutlined />}
              </span>
              <span className="wd-layer-icon" aria-hidden="true">
                <Glyph />
              </span>
              <span className="wd-layer-name">{getMaterialLabel(component.name)}</span>
              <span className="wd-layer-id" aria-hidden="true">
                {String(component.id).slice(-3)}
              </span>
            </button>
            {hasChildren && (
              <LayerTree
                components={component.children ?? []}
                selectedComponentId={selectedComponentId}
                onSelect={onSelect}
                depth={depth + 1}
                nested
              />
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function LayerFootnote() {
  return (
    <p className="wd-layer-footnote">
      <InfoCircleOutlined aria-hidden="true" />
      <span>从图层选择节点，再到右侧调整属性。按住 Ctrl 可使用撤销与复制快捷键。</span>
    </p>
  );
}

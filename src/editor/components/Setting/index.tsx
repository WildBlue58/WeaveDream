import {
  BulbOutlined,
  CodeOutlined,
  SlidersOutlined,
} from "@ant-design/icons";
import { getComponentById, useComponentsStore } from "../../stores/components";
import { getComponentPath } from "../../stores/utils";
import { PropertyEditor } from "../PropertyEditor";
import {
  fallbackMaterialGlyph,
  getMaterialLabel,
  materialGlyphs,
} from "../MaterialItem/materialMeta";

export function Setting() {
  const { components, selectedComponentId, selectComponent } =
    useComponentsStore();
  const selectedComponent = selectedComponentId
    ? getComponentById(selectedComponentId, components)
    : null;
  const selectionPath = selectedComponent
    ? getComponentPath(selectedComponent.id, components)
    : [];
  const SelectedGlyph = selectedComponent
    ? materialGlyphs[selectedComponent.name] ?? fallbackMaterialGlyph
    : fallbackMaterialGlyph;

  return (
    <aside className="wd-pane wd-inspector" aria-label="属性检查器">
      <div className="wd-pane-head">
        <div>
          <span className="wd-pane-eyebrow">INSPECTOR</span>
          <h2 className="wd-pane-title">属性</h2>
        </div>
        <span className="wd-pane-chip">{selectedComponent?.name ?? "未选中"}</span>
      </div>

      <div className="wd-inspector-body">
        {!selectedComponent ? (
          <div className="wd-inspector-empty">
            <span className="wd-inspector-empty-icon" aria-hidden="true">
              <SlidersOutlined />
            </span>
            <strong>选中一个组件</strong>
            <p>在画布中点击任意节点，或从左侧「图层」选择，即可在这里调整内容与布局。</p>
            <div className="wd-inspector-tip">
              <BulbOutlined aria-hidden="true" />
              <span>新添加的组件会自动选中，属性修改会即时反映到画布。</span>
            </div>
          </div>
        ) : (
          <>
            <div className="wd-selection-card">
              <span className="wd-selection-icon" aria-hidden="true">
                <SelectedGlyph />
              </span>
              <div className="wd-selection-copy">
                <span>当前选中</span>
                <strong>{getMaterialLabel(selectedComponent.name)}</strong>
              </div>
              <span className="wd-selection-id" aria-label={`节点编号 ${selectedComponent.id}`}>
                #{String(selectedComponent.id).slice(-4)}
              </span>
            </div>

            <nav className="wd-selection-path" aria-label="组件层级">
              <ol>
                {selectionPath.map((node, index) => {
                  const isCurrent = index === selectionPath.length - 1;
                  return (
                    <li key={node.id}>
                      {isCurrent ? (
                        <span aria-current="true">
                          {getMaterialLabel(node.name)}
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => selectComponent(node.id)}
                        >
                          {getMaterialLabel(node.name)}
                        </button>
                      )}
                    </li>
                  );
                })}
              </ol>
            </nav>

            <section className="wd-property-section" aria-label="可编辑属性">
              <div className="wd-section-title">
                <SlidersOutlined aria-hidden="true" />
                内容与布局
              </div>
              <PropertyEditor component={selectedComponent} />
            </section>

            <details className="wd-json">
              <summary>
                <CodeOutlined aria-hidden="true" />
                查看 JSON 结构
              </summary>
              <pre tabIndex={0} role="region" aria-label="选中组件的 JSON 结构">
                <code>{JSON.stringify(selectedComponent, null, 2)}</code>
              </pre>
            </details>
          </>
        )}
      </div>

      <div className="wd-inspector-footer" aria-hidden="true">
        <span>
          <kbd>Esc</kbd> 取消选中
        </span>
        <span>
          <kbd>Ctrl</kbd> + <kbd>Z</kbd> 撤销
        </span>
      </div>
    </aside>
  );
}

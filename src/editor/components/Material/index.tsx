import { useMemo, useState } from "react";
import { AppstoreOutlined, SearchOutlined } from "@ant-design/icons";
import { useComponentConfigStore } from "../../stores/component-config";
import { useComponentsStore } from "../../stores/components";
import { countComponents, createComponentId } from "../../stores/utils";
import { MaterialItem } from "../MaterialItem";
import { LayerFootnote, LayerTree } from "../LayerTree";

const componentCategories: Record<string, string[]> = {
  布局组件: ["Page", "Container", "Card"],
  基础组件: ["Button", "Text", "Title", "Input", "Image", "Divider"],
};

type ResourceView = "components" | "layers";

interface MaterialProps {
  onInserted?: () => void;
  onInspect?: () => void;
}

export function Material({ onInserted, onInspect }: MaterialProps) {
  const { componentConfig } = useComponentConfigStore();
  const { addComponent, selectComponent, components, selectedComponentId } =
    useComponentsStore();
  const [activeView, setActiveView] = useState<ResourceView>("components");
  const [query, setQuery] = useState("");

  const allComponents = useMemo(() => Object.values(componentConfig), [componentConfig]);
  const componentCount = useMemo(
    () => countComponents(components),
    [components]
  );
  const normalizedQuery = query.trim().toLowerCase();

  const visibleGroups = useMemo(() => {
    return Object.entries(componentCategories)
      .map(([category, names]) => ({
        category,
        items: allComponents.filter(
          (item) => names.includes(item.name) && item.name.toLowerCase().includes(normalizedQuery)
        ),
      }))
      .filter((group) => group.items.length > 0);
  }, [allComponents, normalizedQuery]);

  const handleAdd = (name: string) => {
    const config = componentConfig[name];
    const page = components.find((component) => component.name === "Page");
    if (!config || !page) return;

    const component = {
      id: createComponentId(),
      name,
      props: { ...config.defaultProps },
      parentId: page.id,
    };
    addComponent(component, page.id);
    selectComponent(component.id);
    onInserted?.();
  };

  const handleLayerSelect = (id: number) => {
    selectComponent(id);
    onInspect?.();
  };

  return (
    <aside className="wd-pane wd-library" aria-label="组件与图层">
      <div className="wd-pane-head">
        <div className="wd-segmented" role="group" aria-label="资源视图">
          <button
            type="button"
            aria-pressed={activeView === "components"}
            onClick={() => setActiveView("components")}
          >
            <AppstoreOutlined aria-hidden="true" />
            组件
            <span className="wd-tab-count">{allComponents.length}</span>
          </button>
          <button
            type="button"
            aria-pressed={activeView === "layers"}
            onClick={() => setActiveView("layers")}
          >
            图层
            <span className="wd-tab-count">{componentCount}</span>
          </button>
        </div>
      </div>

      {activeView === "components" ? (
        <>
          <div className="wd-library-search">
            <label className="wd-search">
              <SearchOutlined aria-hidden="true" />
              <span className="sr-only">搜索组件</span>
              <input
                id="wd-material-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="搜索组件，例如 Button"
                autoComplete="off"
              />
            </label>
          </div>
          <div className="wd-library-body">
            {visibleGroups.length > 0 ? (
              visibleGroups.map((group) => (
                <section className="wd-material-group" key={group.category} aria-label={group.category}>
                  <div className="wd-material-group-title">
                    <span>{group.category}</span>
                    <span>{String(group.items.length).padStart(2, "0")}</span>
                  </div>
                  {group.items.map((item) => (
                    <MaterialItem key={item.name} name={item.name} onAdd={handleAdd} />
                  ))}
                </section>
              ))
            ) : (
              <div className="wd-library-empty">
                <SearchOutlined aria-hidden="true" />
                <p>没有名为 “{query}” 的组件</p>
                <button type="button" className="wd-text-button" onClick={() => setQuery("")}>
                  清空搜索
                </button>
              </div>
            )}
          </div>
        </>
      ) : (
        <div className="wd-library-body">
          <div className="wd-layer-group-title">当前页面结构</div>
          <LayerTree
            components={components}
            selectedComponentId={selectedComponentId}
            onSelect={handleLayerSelect}
          />
          <LayerFootnote />
        </div>
      )}
    </aside>
  );
}

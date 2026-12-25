import { Button, Tooltip } from "antd";
import {
  DeleteOutlined,
  CopyOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
} from "@ant-design/icons";
import { useComponentsStore, getComponentById } from "../../stores/components";
import type { Component } from "../../stores/components";

interface ComponentToolbarProps {
  componentId: number;
  position: { top: number; left: number };
  onClose: () => void;
}

export function ComponentToolbar({
  componentId,
  position,
  onClose,
}: ComponentToolbarProps) {
  const {
    components,
    deleteComponent,
    copyComponent,
    moveComponentUp,
    moveComponentDown,
  } = useComponentsStore();

  const component = getComponentById(componentId, components);
  if (!component) return null;

  // 检查是否可以上移/下移
  const canMove = checkCanMove(component, components);

  const handleDelete = () => {
    deleteComponent(componentId);
    onClose();
  };

  const handleCopy = () => {
    copyComponent(componentId);
  };

  const handleMoveUp = () => {
    moveComponentUp(componentId);
  };

  const handleMoveDown = () => {
    moveComponentDown(componentId);
  };

  return (
    <div
      className="wd-component-toolbar"
      style={{ top: `${position.top}px`, left: `${position.left}px` }}
      role="toolbar"
      aria-label="选中组件操作"
      onClick={(e) => e.stopPropagation()}
    >
      <Tooltip title="删除">
        <Button
          type="text"
          size="small"
          danger
          aria-label="删除组件"
          icon={<DeleteOutlined />}
          onClick={handleDelete}
        />
      </Tooltip>
      <Tooltip title="复制">
        <Button
          type="text"
          size="small"
          aria-label="复制组件"
          icon={<CopyOutlined />}
          onClick={handleCopy}
        />
      </Tooltip>
      <Tooltip title="上移">
        <Button
          type="text"
          size="small"
          aria-label="上移组件"
          icon={<ArrowUpOutlined />}
          onClick={handleMoveUp}
          disabled={!canMove.canMoveUp}
        />
      </Tooltip>
      <Tooltip title="下移">
        <Button
          type="text"
          size="small"
          aria-label="下移组件"
          icon={<ArrowDownOutlined />}
          onClick={handleMoveDown}
          disabled={!canMove.canMoveDown}
        />
      </Tooltip>
    </div>
  );
}

/**
 * 检查组件是否可以移动
 */
function checkCanMove(
  component: Component,
  components: Component[]
): { canMoveUp: boolean; canMoveDown: boolean } {
  if (!component.parentId) {
    // 顶级组件，检查在顶级数组中的位置
    const index = components.findIndex((c) => c.id === component.id);
    return {
      canMoveUp: index > 0,
      canMoveDown: index < components.length - 1,
    };
  }

  // 找到父组件
  const findParent = (comps: Component[]): Component | null => {
    for (const comp of comps) {
      if (comp.id === component.parentId) return comp;
      if (comp.children) {
        const found = findParent(comp.children);
        if (found) return found;
      }
    }
    return null;
  };

  const parent = findParent(components);
  if (!parent || !parent.children) {
    return { canMoveUp: false, canMoveDown: false };
  }

  const siblings = parent.children;
  const index = siblings.findIndex((child) => child.id === component.id);

  return {
    canMoveUp: index > 0,
    canMoveDown: index < siblings.length - 1,
  };
}

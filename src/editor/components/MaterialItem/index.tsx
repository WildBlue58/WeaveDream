import { useRef } from "react";
import { useDrag } from "react-dnd";
import { PlusOutlined } from "@ant-design/icons";
import {
  fallbackMaterialGlyph,
  getMaterialLabel,
  materialGlyphs,
} from "./materialMeta";

export interface MaterialItemProps {
  name: string;
  onAdd: (name: string) => void;
}

export function MaterialItem({ name, onAdd }: MaterialItemProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const [{ isDragging }, drag] = useDrag({
    type: name,
    item: { type: name },
    collect: (monitor) => ({ isDragging: monitor.isDragging() }),
  });

  drag(ref);
  const Glyph = materialGlyphs[name] ?? fallbackMaterialGlyph;

  return (
    <button
      ref={ref}
      type="button"
      className={`wd-material-item${isDragging ? " is-dragging" : ""}`}
      onClick={() => onAdd(name)}
      aria-label={`添加 ${name}`}
      title={`拖拽到画布，或点击添加 ${getMaterialLabel(name)}`}
    >
      <span className="wd-material-icon" aria-hidden="true">
        <Glyph />
      </span>
      <span>{name}</span>
      <span className="wd-material-add" aria-hidden="true">
        <PlusOutlined />
      </span>
    </button>
  );
}

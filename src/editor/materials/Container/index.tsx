import type { CSSProperties, Ref } from "react";
import type { CommonComponentProps } from "../../interface";
import { useMaterialDrop } from "../../hooks/useMaterialDrop";

export interface ContainerProps {
  flexDirection?: "row" | "column";
  justifyContent?:
    | "flex-start"
    | "flex-end"
    | "center"
    | "space-between"
    | "space-around"
    | "space-evenly";
  alignItems?: "flex-start" | "flex-end" | "center" | "stretch" | "baseline";
  gap?: number;
  depth?: number;
  padding?: number;
  margin?: number;
  backgroundColor?: string;
  border?: string;
  borderRadius?: number;
}

const Container = ({
  children,
  id,
  flexDirection = "column",
  justifyContent = "flex-start",
  alignItems = "stretch",
  gap = 0,
  padding = 16,
  margin,
  backgroundColor,
  border,
  borderRadius = 8,
}: ContainerProps & CommonComponentProps) => {
  const { drop, canDrop } = useMaterialDrop(
    ["Button", "Container", "Text", "Input", "Image", "Card", "Divider", "Title"],
    id
  );

  const style: CSSProperties = {
    flexDirection,
    justifyContent,
    alignItems,
    gap: `${gap}px`,
    padding: `${padding}px`,
    margin: margin !== undefined ? `${margin}px` : undefined,
    borderRadius: `${borderRadius}px`,
    backgroundColor: backgroundColor || "transparent",
    border: border || undefined,
  };

  return (
    <div
      ref={drop as unknown as Ref<HTMLDivElement>}
      style={style}
      className={`wd-material-container${canDrop ? " is-drop-target" : ""}`}
    >
      {children || (
        <div className="wd-container-placeholder">
          拖拽组件到这个容器
        </div>
      )}
    </div>
  );
};

export default Container;

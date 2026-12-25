import type { CSSProperties, Ref } from "react";
import { FileTextOutlined } from "@ant-design/icons";
import type { CommonComponentProps } from "../../interface";
import { useMaterialDrop } from "../../hooks/useMaterialDrop";

export interface PageProps {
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
  padding?: number;
  margin?: number;
  backgroundColor?: string;
  minHeight?: number;
}

function Page({
  id,
  children,
  flexDirection = "column",
  justifyContent = "flex-start",
  alignItems = "stretch",
  gap = 0,
  padding = 32,
  margin,
  backgroundColor,
  minHeight = 600,
}: PageProps & CommonComponentProps) {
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
    minHeight: `${minHeight}px`,
    backgroundColor: backgroundColor || "transparent",
  };

  return (
    <div
      ref={drop as unknown as Ref<HTMLDivElement>}
      style={style}
      className={`wd-material-page${canDrop ? " is-drop-target" : ""}`}
    >
      {children || (
        <div className="wd-page-placeholder">
          <span className="wd-page-placeholder-icon" aria-hidden="true">
            <FileTextOutlined />
          </span>
          <strong>把组件放进这张页面</strong>
          <span>从左侧拖入组件，或点击组件直接添加</span>
        </div>
      )}
    </div>
  );
}

export default Page;

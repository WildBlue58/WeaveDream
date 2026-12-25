import {
  AppstoreAddOutlined,
  ArrowRightOutlined,
  CheckCircleOutlined,
  CreditCardOutlined,
  FormOutlined,
  LayoutOutlined,
} from "@ant-design/icons";
import type { Ref } from "react";
import type { ReactNode } from "react";
import { useMaterialDrop } from "../../../hooks/useMaterialDrop";
import type { PresetId } from "../../../presets";

interface EmptyCanvasProps {
  pageId: number;
  onUsePreset: (preset: PresetId) => void;
  onBrowse: () => void;
}

const starters: Array<{
  id: PresetId;
  title: string;
  description: string;
  icon: ReactNode;
}> = [
  {
    id: "landing",
    title: "产品发布页",
    description: "标题、引导文案与行动按钮",
    icon: <LayoutOutlined />,
  },
  {
    id: "card",
    title: "方案卡片",
    description: "在卡片中组合价格与卖点",
    icon: <CreditCardOutlined />,
  },
  {
    id: "form",
    title: "试用申请表单",
    description: "输入框、说明与提交动作",
    icon: <FormOutlined />,
  },
];

export function EmptyCanvas({
  pageId,
  onUsePreset,
  onBrowse,
}: EmptyCanvasProps) {
  const { drop, canDrop } = useMaterialDrop(
    ["Button", "Container", "Text", "Input", "Image", "Card", "Divider", "Title"],
    pageId
  );

  return (
    <section
      ref={drop as unknown as Ref<HTMLElement>}
      className={`wd-empty${canDrop ? " is-drop-target" : ""}`}
      aria-labelledby="wd-empty-heading"
    >
      <div className="wd-empty-intro">
        <p className="wd-empty-eyebrow">WEAVE / 01 · 空白画布</p>
        <h2 className="wd-empty-heading" id="wd-empty-heading">
          把想法，
          <br />
          <em>织成页面。</em>
        </h2>
        <p className="wd-empty-lead">
          从组件或示例起稿，在画布上调整，在右侧打磨细节。添加、移动或删除后，随时可以撤销。
        </p>
        <div className="wd-empty-actions">
          <button type="button" className="wd-browse-button" onClick={onBrowse}>
            <AppstoreAddOutlined aria-hidden="true" />
            浏览组件库
          </button>
          <span className="wd-empty-shortcut">也可以把左侧组件拖到纸上</span>
        </div>
      </div>

      <div className="wd-empty-starters">
        <div className="wd-start-heading-row">
          <h3 className="wd-start-heading">或者，从一种起稿开始</h3>
          <span className="wd-start-caption">3 STARTERS</span>
        </div>
        <div className="wd-start-list">
          {starters.map((starter, index) => (
            <button
              key={starter.id}
              type="button"
              className="wd-start-card"
              onClick={() => onUsePreset(starter.id)}
            >
              <span className="wd-start-index" aria-hidden="true">
                {starter.icon}
              </span>
              <span className="wd-start-copy">
                <strong>
                  {String(index + 1).padStart(2, "0")} · {starter.title}
                </strong>
                <span>{starter.description}</span>
              </span>
              <span className="wd-start-arrow" aria-hidden="true">
                <ArrowRightOutlined />
              </span>
            </button>
          ))}
        </div>
        <p className="wd-empty-footnote">
          <CheckCircleOutlined aria-hidden="true" />
          示例会生成真实、可编辑的组件，可随时撤销或继续拆分。
        </p>
      </div>
    </section>
  );
}

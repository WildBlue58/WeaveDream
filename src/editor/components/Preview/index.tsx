import { Modal } from 'antd';
import { useComponentsStore } from '../../stores/components';
import { useComponentConfigStore } from '../../stores/component-config';
import type { Component } from '../../stores/components';
import React, { useEffect } from 'react';

interface PreviewProps {
  open: boolean;
  onClose: () => void;
}

export function Preview({ open, onClose }: PreviewProps) {
  const { components } = useComponentsStore();
  const { componentConfig } = useComponentConfigStore();

  useEffect(() => {
    if (!open) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown, true);
    return () => window.removeEventListener("keydown", handleKeyDown, true);
  }, [open, onClose]);

  function renderComponents(components: Component[]): React.ReactNode {
    return components.map((component: Component) => {
      const config = componentConfig?.[component.name];
      if (!config?.component) {
        return null;
      }

      return React.createElement(
        "div",
        {
          key: component.id,
          className: `wd-node-shell${
            component.name === "Page" ? " is-page" : ""
          }`,
        },
        React.createElement(
          config.component,
          {
            id: component.id,
            ...config.defaultProps,
            ...component.props,
          },
          renderComponents(component.children || [])
        )
      );
    });
  }

  return (
    <Modal
      open={open}
      onCancel={onClose}
      footer={null}
      title="实时预览"
      width="min(1120px, calc(100vw - 32px))"
      rootClassName="wd-preview-modal"
      style={{ top: 24 }}
    >
      <div className="wd-canvas wd-preview-canvas">
        {renderComponents(components)}
      </div>
    </Modal>
  );
}


"use client";

import { useId, useState } from "react";
import styles from "./AnimatedDisclosure.module.css";

export default function AnimatedDisclosure({
  title,
  children,
  defaultOpen = false,
}) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();

  const triggerId = `${id}-trigger`;
  const panelId = `${id}-panel`;

  return (
    <div className={styles.disclosure} data-open={open}>
      <button
        id={triggerId}
        type="button"
        className={styles.trigger}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((previous) => !previous)}
      >
        <span className={styles.title}>{title}</span>

        <span className={styles.iconFrame} aria-hidden="true">
          <span className={styles.icon} />
        </span>
      </button>

      <div
        id={panelId}
        role="region"
        aria-labelledby={triggerId}
        aria-hidden={!open}
        inert={!open}
        className={styles.panel}
      >
        <div className={styles.panelInner}>
          <div className={styles.content}>{children}</div>
        </div>
      </div>
    </div>
  );
}

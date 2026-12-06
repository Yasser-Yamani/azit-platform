"use client";

import { useEffect, useId, useRef, useState } from "react";
import styles from "./CustomSelect.module.css";

export default function CustomSelect({
  id,
  name,
  label,
  options,
  defaultValue = "",
  disabled = false,
}) {
  const generatedId = useId();
  const triggerId = id || `${generatedId}-trigger`;
  const labelId = `${generatedId}-label`;
  const listId = `${generatedId}-list`;

  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const listRef = useRef(null);
  const searchRef = useRef({ text: "", time: 0 });

  const [value, setValue] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const selectedIndex = options.findIndex((option) => option.value === value);

  const selectedOption = options[selectedIndex];
  const unavailable = disabled || options.length === 0;

  function openMenu(index = selectedIndex) {
    if (unavailable) return;

    setActiveIndex(Math.max(0, Math.min(index, options.length - 1)));
    searchRef.current = { text: "", time: 0 };
    setOpen(true);
  }

  function closeMenu() {
    setOpen(false);
    searchRef.current = { text: "", time: 0 };
  }

  function chooseOption(index) {
    const option = options[index];

    if (!option) return;

    setValue(option.value);
    setActiveIndex(index);
    closeMenu();
    triggerRef.current?.focus();
  }

  useEffect(() => {
    if (!open) return;

    function handleOutsidePointer(event) {
      if (!rootRef.current?.contains(event.target)) {
        setOpen(false);
      }
    }

    document.addEventListener("pointerdown", handleOutsidePointer);

    return () => {
      document.removeEventListener("pointerdown", handleOutsidePointer);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const list = listRef.current;
    const option = list?.children[activeIndex];

    if (!list || !option) return;

    const top = option.offsetTop;
    const bottom = top + option.offsetHeight;

    // Scroll only the option panel, never the surrounding page.
    if (top < list.scrollTop) {
      list.scrollTop = top;
    } else if (bottom > list.scrollTop + list.clientHeight) {
      list.scrollTop = bottom - list.clientHeight;
    }
  }, [open, activeIndex]);

  function handleKeyDown(event) {
    if (unavailable) return;

    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();

        if (!open) {
          openMenu();
        } else {
          setActiveIndex((index) => Math.min(index + 1, options.length - 1));
        }
        return;

      case "ArrowUp":
        event.preventDefault();

        if (!open) {
          openMenu(selectedIndex >= 0 ? selectedIndex : options.length - 1);
        } else {
          setActiveIndex((index) => Math.max(index - 1, 0));
        }
        return;

      case "Home":
        if (open) {
          event.preventDefault();
          setActiveIndex(0);
        }
        return;

      case "End":
        if (open) {
          event.preventDefault();
          setActiveIndex(options.length - 1);
        }
        return;

      case "Enter":
      case " ":
        event.preventDefault();

        if (open) {
          chooseOption(activeIndex);
        } else {
          openMenu();
        }
        return;

      case "Escape":
        if (open) {
          event.preventDefault();
          event.stopPropagation();
          closeMenu();
        }
        return;

      case "Tab":
        closeMenu();
        return;

      default:
        break;
    }

    // Type letters to locate an option.
    if (
      event.key.length === 1 &&
      !event.ctrlKey &&
      !event.metaKey &&
      !event.altKey
    ) {
      event.preventDefault();

      const now = Date.now();
      const previous = searchRef.current;
      const character = normalize(event.key);

      let text =
        now - previous.time > 700 ? character : previous.text + character;

      const repeatedCharacter = [...text].every(
        (letter) => letter === character,
      );

      if (repeatedCharacter) {
        text = character;
      }

      searchRef.current = { text, time: now };

      const start = open ? activeIndex : selectedIndex;

      for (let offset = 1; offset <= options.length; offset += 1) {
        const index = (start + offset + options.length) % options.length;

        if (normalize(options[index].label).startsWith(text)) {
          setActiveIndex(index);
          setOpen(true);
          break;
        }
      }
    }
  }

  return (
    <div
      ref={rootRef}
      className={styles.select}
      data-open={open}
      data-disabled={unavailable}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          closeMenu();
        }
      }}
    >
      <label id={labelId} htmlFor={triggerId} className={styles.label}>
        {label}
      </label>

      {/* Preserve the existing GET form submission. */}
      <input
        type="hidden"
        name={name}
        value={selectedOption?.value ?? ""}
        disabled={unavailable}
      />

      <button
        ref={triggerRef}
        id={triggerId}
        type="button"
        role="combobox"
        className={styles.trigger}
        disabled={unavailable}
        aria-labelledby={labelId}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={
          open ? `${listId}-option-${activeIndex}` : undefined
        }
        onClick={() => {
          if (open) {
            closeMenu();
          } else {
            openMenu();
          }
        }}
        onKeyDown={handleKeyDown}
      >
        <span className={styles.value}>
          {selectedOption?.label || "Choisir une option"}
        </span>

        <span className={styles.chevron} aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        </span>
      </button>

      <div className={styles.panel} aria-hidden={!open} inert={!open}>
        <div className={styles.panelHeading} aria-hidden="true">
          {label}
          <span className={styles.ornament}>✧</span>
        </div>

        <ul
          ref={listRef}
          id={listId}
          role="listbox"
          aria-labelledby={labelId}
          className={styles.options}
        >
          {options.map((option, index) => (
            <li
              key={option.value}
              id={`${listId}-option-${index}`}
              role="option"
              aria-selected={option.value === value}
              className={styles.option}
              data-active={index === activeIndex}
              onPointerMove={() => setActiveIndex(index)}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => chooseOption(index)}
            >
              <span className={styles.optionLabel}>{option.label}</span>

              <span className={styles.check} aria-hidden="true">
                {option.value === value ? "✓" : ""}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function normalize(text) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("fr");
}

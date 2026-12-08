"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { Hold } from "@/components/Hold";
import type { LevelId } from "@/content/levels";
import type { Weekday } from "@/content/types";
import styles from "./Schedule.module.scss";

export type ScheduleEntry = {
  key: string;
  time: string;
  timeLabel: string;
  title: string;
  level: LevelId;
  levelName: string;
};

export type ScheduleDay = { id: Weekday; label: string; short: string; entries: ScheduleEntry[] };

type Labels = {
  title: string;
  filter: string;
  empty: string;
  emptyFiltered: string;
  today: string;
  tablist: string;
};

const jsDayToWeekday: Weekday[] = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];

function EntryList({ entries }: { entries: ScheduleEntry[] }) {
  return (
    <ul className={styles.entries}>
      {entries.map((entry) => (
        <li key={entry.key} className={styles.entry} data-level={entry.level}>
          <time dateTime={entry.time} className={styles.time}>
            {entry.timeLabel}
          </time>
          <span className={styles.course}>
            <span className={styles.courseTitle}>{entry.title}</span>
            <span className={styles.level}>
              <Hold level={entry.level} size="s" />
              {entry.levelName}
            </span>
          </span>
        </li>
      ))}
    </ul>
  );
}

/**
 * Without JavaScript (and during the first render) this shows the whole week as a list.
 * Once the browser runs JavaScript it becomes tabs, one day at a time, starting with today.
 */
export function ScheduleView({ days, labels }: { days: ScheduleDay[]; labels: Labels }) {
  const [enhanced, setEnhanced] = useState(false);
  const [selected, setSelected] = useState(0);
  const [todayIndex, setTodayIndex] = useState(-1);
  const [beginnersOnly, setBeginnersOnly] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();

  useEffect(() => {
    const index = days.findIndex((day) => day.id === jsDayToWeekday[new Date().getDay()]);
    // Runs once after hydration: switch from the plain list to tabs, starting with today.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTodayIndex(index);
    setSelected(Math.max(index, 0));
    setEnhanced(true);
  }, [days]);

  if (!enhanced) {
    return (
      <div className={styles.schedule}>
        <h3>{labels.title}</h3>
        <div className={styles.week}>
          {days
            .filter((day) => day.entries.length > 0)
            .map((day) => (
              <div key={day.id} className={styles.dayBlock}>
                <h4 className={styles.dayHeading}>{day.label}</h4>
                <EntryList entries={day.entries} />
              </div>
            ))}
        </div>
      </div>
    );
  }

  const day = days[selected];
  const entries = beginnersOnly ? day.entries.filter((entry) => entry.level === 1) : day.entries;

  function focusTab(index: number) {
    const next = (index + days.length) % days.length;
    setSelected(next);
    tabRefs.current[next]?.focus();
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const keys: Record<string, () => void> = {
      ArrowRight: () => focusTab(selected + 1),
      ArrowLeft: () => focusTab(selected - 1),
      Home: () => focusTab(0),
      End: () => focusTab(days.length - 1),
    };
    if (keys[event.key]) {
      event.preventDefault();
      keys[event.key]();
    }
  }

  return (
    <div className={styles.schedule}>
      <div className={styles.toolbar}>
        <h3 id={`${baseId}-title`}>{labels.title}</h3>
        <button
          type="button"
          className={styles.filter}
          aria-pressed={beginnersOnly}
          onClick={() => setBeginnersOnly((value) => !value)}
        >
          <Hold level={1} size="s" />
          {labels.filter}
        </button>
      </div>

      <div role="tablist" aria-label={labels.tablist} className={styles.tabs}>
        {days.map((item, index) => (
          <button
            key={item.id}
            ref={(element) => {
              tabRefs.current[index] = element;
            }}
            type="button"
            role="tab"
            id={`${baseId}-tab-${item.id}`}
            aria-selected={index === selected}
            aria-controls={`${baseId}-panel`}
            tabIndex={index === selected ? 0 : -1}
            className={styles.tab}
            onClick={() => setSelected(index)}
            onKeyDown={onKeyDown}
          >
            <span className={styles.tabShort} aria-hidden="true">
              {item.short}
            </span>
            <span className={styles.tabLong}>{item.label}</span>
            {index === todayIndex && <span className={styles.today}>{labels.today}</span>}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id={`${baseId}-panel`}
        aria-labelledby={`${baseId}-tab-${day.id}`}
        className={styles.panel}
        tabIndex={0}
      >
        {entries.length > 0 ? (
          <EntryList entries={entries} />
        ) : (
          <p className={styles.empty}>{beginnersOnly && day.entries.length > 0 ? labels.emptyFiltered : labels.empty}</p>
        )}
      </div>
    </div>
  );
}

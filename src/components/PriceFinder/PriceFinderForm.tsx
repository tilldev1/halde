"use client";

import { useEffect, useId, useState } from "react";
import styles from "./PriceFinder.module.scss";

type Pair = { regular: number; reduced: number };
export type FinderPrices = { trial: number; single: Pair; ten: Pair; monthly: Pair; shoes: number };
type Frequency = "try" | "sometimes" | "weekly";

type Labels = {
  title: string;
  frequency: string;
  frequencyOptions: Record<Frequency, string>;
  shoes: string;
  reduced: string;
  yes: string;
  no: string;
  resultLabel: string;
  templates: Record<string, string>;
};

function fill(template: string, values: Record<string, string>) {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? "");
}

/** Pure function: answers in, recommendation out. Easy to test and to explain. */
export function recommend(frequency: Frequency, hasShoes: boolean, isReduced: boolean, prices: FinderPrices) {
  const tier = isReduced ? "reduced" : "regular";
  if (frequency === "try") return { key: "try", price: prices.trial, shoes: false };
  if (frequency === "sometimes") {
    return { key: "sometimes", price: prices.ten[tier], perVisit: prices.ten[tier] / 10, single: prices.single[tier], shoes: !hasShoes };
  }
  // From this visit on, the monthly pass is cheaper than single entries.
  const breakEven = Math.floor(prices.monthly[tier] / prices.single[tier]) + 1;
  return { key: "weekly", price: prices.monthly[tier], visits: breakEven, shoes: !hasShoes };
}

function Choice({ name, value, checked, onChange, label }: { name: string; value: string; checked: boolean; onChange: () => void; label: string }) {
  return (
    <label className={styles.choice}>
      <input type="radio" name={name} value={value} checked={checked} onChange={onChange} />
      <span>{label}</span>
    </label>
  );
}

// Three questions, one recommendation. Without JavaScript the price table below covers everything.
export function PriceFinderForm({ prices, formatted, labels }: { prices: FinderPrices; formatted: Record<string, string>; labels: Labels }) {
  const [ready, setReady] = useState(false);
  const [frequency, setFrequency] = useState<Frequency | null>(null);
  const [hasShoes, setHasShoes] = useState(false);
  const [isReduced, setIsReduced] = useState(false);
  const id = useId();

  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setReady(true), []);
  if (!ready) return null;

  const money = (value: number) => formatted[String(value)] ?? String(value);
  const result = frequency ? recommend(frequency, hasShoes, isReduced, prices) : null;
  const text = result
    ? [
        fill(labels.templates[result.key], {
          price: money(result.price),
          perVisit: "perVisit" in result && result.perVisit ? money(result.perVisit) : "",
          single: "single" in result && result.single ? money(result.single) : "",
          visits: "visits" in result ? String(result.visits) : "",
        }),
        result.shoes ? fill(labels.templates.shoes, { shoes: money(prices.shoes) }) : "",
      ]
        .filter(Boolean)
        .join(" ")
    : labels.templates.empty;

  return (
    <form className={styles.finder} aria-labelledby={`${id}-title`} onSubmit={(event) => event.preventDefault()}>
      <h3 id={`${id}-title`}>{labels.title}</h3>

      <fieldset className={styles.group}>
        <legend>{labels.frequency}</legend>
        {(Object.keys(labels.frequencyOptions) as Frequency[]).map((option) => (
          <Choice
            key={option}
            name={`${id}-frequency`}
            value={option}
            checked={frequency === option}
            onChange={() => setFrequency(option)}
            label={labels.frequencyOptions[option]}
          />
        ))}
      </fieldset>

      <div className={styles.pair}>
        <fieldset className={styles.group}>
          <legend>{labels.shoes}</legend>
          <Choice name={`${id}-shoes`} value="yes" checked={hasShoes} onChange={() => setHasShoes(true)} label={labels.yes} />
          <Choice name={`${id}-shoes`} value="no" checked={!hasShoes} onChange={() => setHasShoes(false)} label={labels.no} />
        </fieldset>
        <fieldset className={styles.group}>
          <legend>{labels.reduced}</legend>
          <Choice name={`${id}-reduced`} value="yes" checked={isReduced} onChange={() => setIsReduced(true)} label={labels.yes} />
          <Choice name={`${id}-reduced`} value="no" checked={!isReduced} onChange={() => setIsReduced(false)} label={labels.no} />
        </fieldset>
      </div>

      <div className={styles.result} data-filled={Boolean(result)}>
        <p className={styles.resultLabel}>{labels.resultLabel}</p>
        <output aria-live="polite" className={styles.resultText}>
          {text}
        </output>
      </div>
    </form>
  );
}

import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { ButtonLink } from "@/components/ButtonLink";
import { Field, fieldA11y } from "@/components/Field";
import { Hold } from "@/components/Hold";
import { LevelTag } from "@/components/LevelTag";
import { levels } from "@/content/levels";
import { getGroup, readTokens, type Token } from "@/lib/tokens";
import styles from "./system.module.scss";

export const metadata: Metadata = {
  title: "Design system · Halde",
  description: "Tokens and components of the Halde website, rendered from the code the site uses.",
};

const typeSamples: Record<string, string> = {
  "--text-display": "First wall? Perfect.",
  "--text-h1": "Bouldering in Wedding",
  "--text-h2": "Your first visit in three steps",
  "--text-h3": "Bring comfortable clothes",
  "--text-body":
    "No experience needed. A coach shows you the wall, the mats and how to fall. Shoes are included in the trial session.",
  "--text-small": "Photos from Unsplash. Halde is fictional.",
};

function TokenName({ token }: { token: Token }) {
  return (
    <>
      <code className={styles.name}>{token.name}</code>
      <code className={styles.value}>{token.value}</code>
    </>
  );
}

export default function SystemPage() {
  // Components link into the English site.
  setRequestLocale("en");
  const groups = readTokens();
  const colors = getGroup(groups, "color");
  const text = getGroup(groups, "text");
  const space = getGroup(groups, "space");
  const radius = getGroup(groups, "radius");
  const details = [...getGroup(groups, "line"), ...getGroup(groups, "motion"), ...getGroup(groups, "layout")];

  return (
    <main className={styles.page}>
      <header className={styles.intro}>
        <h1>The Halde design system</h1>
        <p>
          Every value on this page is read from <code>src/styles/tokens.css</code>, the same file the
          site uses. Change a token there and both change.
        </p>
      </header>

      <section className={styles.section} aria-labelledby="colors">
        <h2 id="colors">Colors from the wall</h2>
        <p>
          Plywood and chalk are the surfaces. Petrol is for actions. The three route colors mean levels
          and are only used as fills with ink text.
        </p>
        <ul className={styles.swatches}>
          {colors.map((token) => (
            <li key={token.name} className={styles.swatch}>
              <span className={styles.chip} style={{ background: `var(${token.name})` }} />
              <TokenName token={token} />
              {token.description && <small>{token.description}</small>}
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.section} aria-labelledby="levels">
        <h2 id="levels">Levels have a color, a hold and a name</h2>
        <p>Color never stands alone. Each level always shows its hold shape and its name.</p>
        <ul className={styles.levels}>
          {levels.map((level) => (
            <li key={level.id} className={styles.level}>
              <Hold level={level.id} size="l" />
              <h3>{level.name.en}</h3>
              <small>
                {level.colorName.en}, <code>{level.colorToken}</code>
              </small>
            </li>
          ))}
        </ul>
      </section>


      <section className={styles.section} aria-labelledby="components">
        <h2 id="components">Components with their states</h2>
        <p>The same components the site uses, rendered here from the same code.</p>

        <div className={styles.demoGrid}>
          <div className={styles.demo}>
            <h3>ButtonLink</h3>
            <div className={styles.row}>
              <ButtonLink href="/probestunde">Primary</ButtonLink>
              <ButtonLink href="/#courses" variant="secondary">
                Secondary
              </ButtonLink>
            </div>
            <small>Hover turns primary to ink and fills secondary. Focus shows the petrol ring. Min height 44 px.</small>
          </div>

          <div className={styles.demo}>
            <h3>LevelTag</h3>
            <div className={styles.row}>
              {levels.map((level) => (
                <LevelTag key={level.id} level={level.id} locale="en" />
              ))}
            </div>
            <small>Hold, color and name together. Used on cards, course pages and the schedule.</small>
          </div>

          <div className={styles.demo}>
            <h3>Hold sizes</h3>
            <div className={styles.row}>
              <Hold level={1} size="s" label="First wall, small" />
              <Hold level={1} size="m" label="First wall, medium" />
              <Hold level={1} size="l" label="First wall, large" />
            </div>
            <small>s for inline use, m for markers, l for features. Decorative unless it stands alone.</small>
          </div>

          <div className={styles.demo}>
            <h3>Field</h3>
            <Field id="demo-name" label="Your name">
              <input {...fieldA11y("demo-name")} defaultValue="Mira" />
            </Field>
            <Field id="demo-email" label="Your email address" error="Please enter a valid email address.">
              <input {...fieldA11y("demo-email", "error")} defaultValue="mira@" />
            </Field>
            <Field id="demo-message" label="Message" optionalLabel="(optional)">
              <textarea id="demo-message" rows={2} />
            </Field>
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="type">
        <h2 id="type">Type scale</h2>
        <p>
          Bricolage Grotesque for headlines. Atkinson Hyperlegible Next for text, a typeface designed
          for readers with low vision.
        </p>
        <ul className={styles.typeList}>
          {text.map((token) => {
            const level = token.name.replace("--text-", "");
            const isHeadline = !["body", "small"].includes(level);
            return (
              <li key={token.name} className={styles.typeRow}>
                <div className={styles.typeMeta}>
                  <TokenName token={token} />
                </div>
                <p
                  className={isHeadline ? styles.sampleHeadline : styles.sampleText}
                  style={{
                    fontSize: `var(${token.name})`,
                    lineHeight: `var(--leading-${level})`,
                  }}
                >
                  {typeSamples[token.name]}
                </p>
              </li>
            );
          })}
        </ul>
      </section>

      <section className={styles.section} aria-labelledby="space">
        <h2 id="space">Spacing on a 4 px grid</h2>
        <p>The wall has a grid of holes for the screws. The spacing follows the same idea.</p>
        <ul className={styles.spaceList}>
          {space.map((token) => (
            <li key={token.name} className={styles.spaceRow}>
              <span className={styles.bar} style={{ width: `var(${token.name})` }} />
              <span className={styles.spaceLabel}>
                <TokenName token={token} />
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.section} aria-labelledby="radius">
        <h2 id="radius">Corner radius</h2>
        <ul className={styles.radiusList}>
          {radius.map((token) => (
            <li key={token.name} className={styles.radiusItem}>
              <span className={styles.box} style={{ borderRadius: `var(${token.name})` }} />
              <TokenName token={token} />
              {token.description && <small>{token.description}</small>}
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.section} aria-labelledby="details">
        <h2 id="details">Lines, motion and layout</h2>
        <table className={styles.table}>
          <thead>
            <tr>
              <th scope="col">Token</th>
              <th scope="col">Value</th>
              <th scope="col">Use</th>
            </tr>
          </thead>
          <tbody>
            {details.map((token) => (
              <tr key={token.name}>
                <td>
                  <code>{token.name}</code>
                </td>
                <td>
                  <code>{token.value}</code>
                </td>
                <td>{token.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </main>
  );
}

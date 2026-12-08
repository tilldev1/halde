import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Section } from "@/components/Section";
import { sections } from "@/lib/site";
import photo from "@/assets/photos/group-at-wall.jpg";
import styles from "./FirstVisit.module.scss";

type Step = { title: string; text: string };

export async function FirstVisit() {
  const t = await getTranslations("firstVisit");
  const steps = t.raw("steps") as Step[];

  return (
    <Section id={sections.firstVisit} title={t("title")} tone="chalk" arc>
      <div className={styles.layout}>
        <ol className={styles.steps}>
          {steps.map((step) => (
            <li key={step.title} className={styles.step}>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
        <Image
          src={photo}
          alt={t("photoAlt")}
          placeholder="blur"
          sizes="(min-width: 60rem) 45vw, 100vw"
          className={styles.photo}
        />
      </div>
    </Section>
  );
}

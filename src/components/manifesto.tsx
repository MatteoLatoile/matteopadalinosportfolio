import type { Dictionary } from "@/i18n/types";
import styles from "./manifesto.module.css";

export function Manifesto({ t }: { t: Dictionary["manifesto"] }) {
  return (
    <section className={styles.manifesto} data-manifesto aria-labelledby="manifesto-heading">
      <div className={styles.stage}>
        <div className={styles.halo} data-manifesto-halo aria-hidden="true"/>
        <h2 id="manifesto-heading" className={styles.title}>
          <span className={styles.row} data-manifesto-row>
            <span className={styles.word} data-manifesto-word>{t.words[0]}<span className={styles.dot}>.</span></span>
          </span>
          <span className={styles.row} data-manifesto-row>
            <span className={styles.word} data-manifesto-word>
              <span className={styles.outline}>{t.words[1]}.</span>
              <span className={styles.fill} data-manifesto-fill aria-hidden="true">{t.words[1]}.</span>
            </span>
          </span>
          <span className={styles.row} data-manifesto-row>
            <span className={styles.word} data-manifesto-word>{t.words[2]}<span className={styles.dot}>.</span></span>
          </span>
        </h2>
        <p className={styles.copy} data-manifesto-copy>
          {t.copy}
        </p>
      </div>
    </section>
  );
}

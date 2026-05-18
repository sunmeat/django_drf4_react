import styles from './Shared.module.css';

export function DetailHero({ cover, type, title, meta }) {
  return (
    <div className={styles.hero}>
      <div className={styles.cover}>{cover}</div>
      <div className={styles.titleBlock}>
        {type && <div className={styles.type}>{type}</div>}
        <div className={styles.title}>{title}</div>
        {meta && <div className={styles.meta}>{meta}</div>}
      </div>
    </div>
  );
}

export function MetaChip({ children }) {
  return (
    <span className={styles.chip}>
      <span className={styles.dot} />
      {children}
    </span>
  );
}

export function ActionRow({ children }) {
  return <div className={styles.actionRow}>{children}</div>;
}

export function Btn({ active, onClick, children }) {
  return (
    <button
      className={`${styles.btn} ${active ? styles.active : ''}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export function SubContent({ children }) {
  return <div className={styles.subContent}>{children}</div>;
}

export function SectionTitle({ children }) {
  return <div className={styles.sectionTitle}>{children}</div>;
}

export function FieldsGrid({ children }) {
  return <div className={styles.fieldsGrid}>{children}</div>;
}

export function FieldBlock({ label, value, mono }) {
  return (
    <div className={styles.fieldBlock}>
      <div className={styles.fieldLabel}>{label}</div>
      <div className={styles.fieldValue} style={mono ? { fontFamily: "'DM Mono', monospace" } : {}}>
        {value ?? '—'}
      </div>
    </div>
  );
}

export function TrackRow({ num, title, sub, duration, explicit, onClick }) {
  return (
    <div className={styles.trackRow} onClick={onClick}>
      <div className={styles.trackNum}>{num}</div>
      <div className={styles.trackName}>
        {title}
        {explicit && <span className={styles.explicit}>E</span>}
      </div>
      <div className={styles.trackSub}>{sub}</div>
      <div className={styles.trackDur}>{duration || '—'}</div>
    </div>
  );
}

export function Loader() {
  return <div className={styles.loader}>Завантаження</div>;
}

export function ErrorMsg({ message }) {
  return <div className={styles.errorMsg}>{message}</div>;
}
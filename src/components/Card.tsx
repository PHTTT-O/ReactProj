import styles from "./card.module.css";

export default function Card() {
  return (
    <div className={styles.card}>
      <img src="/venue.jpg" alt="venue" />

      <div className={styles.cardBody}>
        <h2>Luxury Event Hall</h2>
        <p>
          Perfect venue for weddings, business meetings, and special events.
        </p>
      </div>
    </div>
  );
}
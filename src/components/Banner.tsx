import styles from "./banner.module.css";

export default function Banner() {
  return (
    <div className={styles.banner}>

      <img 
        src="/banner.jpg"
        alt="event venue banner"
        className={styles.bannerImg}
      />

      <div className={styles.textBox}>
        <h1>where every event finds its venue</h1>
        <p>
          Discover the perfect place for weddings, parties, conferences,
          and unforgettable celebrations.
        </p>
      </div>

    </div>
  );
}
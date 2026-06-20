import styles from "./Header.module.scss";
import Image from "next/image";

const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.logoRow}>
        <Image src="/Logo.svg" alt="Logo" height={60} width={60} />
      </div>
      <div className={styles.brandRow}>
        <Image src="/alkye.png" alt="Brand" width={90} height={90} />
      </div>
      <p className={styles.subtitle}>
        Dolor sit amet consectetur adipiscing elit sed do
      </p>
    </header>
  );
};

export default Header;

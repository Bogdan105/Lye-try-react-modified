import styles from './Footer.module.css';

export default function Footer() {
  return (
    <div className={styles.footer}>
      <div className={styles.socialLinks}>
        <a href="https://github.com/Bogdan105"><i>GitHub</i></a>
        <a href="https://t.me/Pajiloyhgh"><i>Telegram</i></a>
        <a href="https://vk.com/pajiloy228"><i>VK</i></a>
      </div>
      <p>© 2024 Богдан Лабарешных. Все права защищены.</p>
    </div>
  );
}
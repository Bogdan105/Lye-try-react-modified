import React, { useState, useEffect } from 'react';
import styles from './Home.module.css';

export default function Home() {

  const words = ["стабильности", "знаниям", "социализации", "труду"];
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsFading(true);
      
      setTimeout(() => {
        setCurrentWordIndex((prevIndex) => 
          (prevIndex + 1) % words.length
        );
        setIsFading(false);
      }, 300);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <main>
      <div className={styles.helloWallpeper}>
        <img src="src/IMG/hello-icon.png" width="200px" />
      </div>
      <div className={styles.cutInfo}>
        <p>
          Богдан Лабарешных, начинающий web-разработчик, <br />
          Специализируюсь на frontend разработке, люблю компьютерные игры <br /> стремлюсь к <span className={`${styles.changingWord} ${isFading ? styles.fadeOut : ''}`}>{words[currentWordIndex]}</span>. <br />
          Рад познакомиться! Напиши мне в соц. сети!
        </p>
      </div>
      <div className={styles.banner}>
        <img
          src="https://sun9-66.userapi.com/impg/D7zkikNQ6n1Zk_MonyzBUksaNoxbRNjRqnFw2Q/YQxQh0opNKE.jpg?size=2560x1155&quality=95&sign=38a05e387084bf782ad463d836f2d875&type=album"
          width="80%"
        />
      </div>
      <div className={styles.uselessInfo}>
        <p>
          Я душа компании, хорошо вливаюсь в коллектив адекватных людей. <br />
          Достаточно способный к работе, быстро схватываю информацию, не стесняюсь попросить помощи. <br />
          Считаю что главное качество в жизни - найти подход к человеку! <br />
          Даже женщины не брезгуют со мной общаться (считаю это достижением)!
        </p>
      </div>
      <div className={styles.iconsLanguages}>
        <img src="https://37175.ru/wp-content/uploads/2023/04/html.png" width="200px" />
        <img src="https://www.zontecsolutions.com/wp-content/uploads/2019/11/css-3.svg" width="200px" />
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Javascript-shield.svg/1452px-Javascript-shield.svg.png"
          width="200px"
        />
      </div>
      <div className={styles.uselessInfo}>
        <p>
          Владею этими языками, бывают сложности, не без них конечно же <br />
          но используя достаточно времени для решения задачи непременно добьюсь успеха <br />
          JS меня пугает, но думаю это есть у каждого начинающего frontend`ера
        </p>
      </div>
    </main>
  );
}
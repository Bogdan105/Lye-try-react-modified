import React, { useState, useEffect } from 'react';
import styles from './Home.module.css';
import helloImage from '../IMG/hello-icon.png';
import banner from '../IMG/banner.jpg';
import HTMLicon from '../IMG/html-icon.png';
import CSSicon from '../IMG/css-icon.svg';
import JSicon from '../IMG/JS-icon.png';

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
        <img src={helloImage} width="200px" />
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
          src={banner}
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
        <img src={HTMLicon} width="200px" />
        <img src={CSSicon} width="200px" />
        <img src={JSicon} width="200px"/>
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
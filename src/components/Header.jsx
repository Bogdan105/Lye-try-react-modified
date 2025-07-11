import { Link } from "react-router-dom";
import styles from './Header.module.css';

export default function Header() {
  return (
    <header>
      <Link to="/">Главная</Link>
      <Link to="/about">Обо мне</Link>
      <Link to="/hobby">Хобби</Link>
    </header>
  );
}
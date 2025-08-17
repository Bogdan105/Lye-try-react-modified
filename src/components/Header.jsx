import { Link } from "react-router-dom";
import React from 'react';
import WeatherWidget from './WeatherWidget';

export default function Header() {
  return (
    <main>
      <header>
        <Link to="/">Главная</Link>
        <Link to="/about">Обо мне</Link>
        <Link to="/hobby">Хобби</Link>
        <WeatherWidget />
      </header>
      
    </main>
  );
}
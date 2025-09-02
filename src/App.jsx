import React, { useState } from 'react';
import ProductCard from "./components/ProductCard";
import product1 from './images/product1.jpg';
import product2 from './images/product2.jpg';
import product3 from './images/product3.jpg';
import product4 from './images/product4.png';
import product5 from './images/product5.jpg';

const products = [
  { name: 'Тушь для ресниц Lancome', price: 1800, imageName: product1 },
  { name: 'Помада Saint Laurent', price: 15650, imageName: product2 },
  { name: 'Духи от Dior', price: 12000, imageName: product3 },
  { name: 'Карандаш Marvel WHITE', price: 5000, imageName: product4 },
  { name: 'тональный крем Elian', price: 15000, imageName: product5 },
];

function App() {
  return(
    <>
    <header>
      <div className="header-container">
      <div className="logo">
        <h2>Магазин Косметики</h2>
      </div>

      <nav>
        <ul>
          <li>Главная</li>
          <li>О нас </li>
          <li>Продукция</li>
          <li>Контакты</li>
        </ul>
      </nav>

      </div>

    </header>
      <div className="container">
          {products.map((product, index) => (
            <ProductCard 
              key={index}
              name={product.name}
              price={product.price}
              imageName={product.imageName} 
            />
          ))}
      </div>      
    </>
  )
}

export default App;
import React, { useState } from 'react';


function ProductCard({name, price, imageName}) {

    const [count, setCount] = useState(0);
    
    return(
        <>
        
            <div className="product-item">
                <div className="product-image">
                    <img src={imageName} />
                </div>
                <div className="product-name">
                    <h2>{name}</h2>
                </div>
                <div className="price"><br/>
                    <p><b>Цена: </b>{price} рублей</p>
                </div><br/>
                <span><b>Количество:</b> {count}</span><br /><br />
                <button className="btn" onClick={() => setCount(count + 1)}>Добавить в корзину</button>
            </div>
        
        </>
    )
}

export default ProductCard;
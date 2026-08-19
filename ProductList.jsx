import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';

function ProductList() {
  const [showCart, setShowCart] = useState(false);
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);

  const totalQuantity = cartItems.reduce((total, item) => total + item.quantity, 0);

  const plantsArray = [
    {
      category: "Plantas Purificadoras de Aire",
      plants: [
        { name: "Savia de Culebra", image: "https://cdn.pixabay.com/photo/2021/01/22/06/04/snake-plant-5939187_1280.jpg", cost: 15 },
        { name: "Lirio de la Paz", image: "https://cdn.pixabay.com/photo/2019/06/12/14/14/peace-lily-4269365_1280.jpg", cost: 18 },
        { name: "Planta Araña", image: "https://cdn.pixabay.com/photo/2014/12/10/06/18/spider-plant-562722_1280.jpg", cost: 12 },
        { name: "Pothos", image: "https://cdn.pixabay.com/photo/2018/11/15/10/32/pothos-3816916_1280.jpg", cost: 10 },
        { name: "Ficus Benjamina", image: "https://cdn.pixabay.com/photo/2020/05/18/08/40/houseplant-5185328_1280.jpg", cost: 22 },
        { name: "Aloe Vera", image: "https://cdn.pixabay.com/photo/2018/04/05/14/09/aloe-vera-3293026_1280.jpg", cost: 14 }
      ]
    },
    {
      category: "Plantas Aromáticas",
      plants: [
        { name: "Menta", image: "https://cdn.pixabay.com/photo/2017/07/07/12/31/mint-2481358_1280.jpg", cost: 8 },
        { name: "Albahaca", image: "https://cdn.pixabay.com/photo/2016/07/05/16/27/herb-1498929_1280.jpg", cost: 7 },
        { name: "Romero", image: "https://cdn.pixabay.com/photo/2017/05/11/19/44/rosemary-2305109_1280.jpg", cost: 9 },
        { name: "Lavanda", image: "https://cdn.pixabay.com/photo/2016/07/11/15/45/lavender-1509893_1280.jpg", cost: 12 },
        { name: "Tomillo", image: "https://cdn.pixabay.com/photo/2017/06/12/19/02/thyme-2396489_1280.jpg", cost: 8 },
        { name: "Orégano", image: "https://cdn.pixabay.com/photo/2015/05/15/14/38/oregano-768658_1280.jpg", cost: 7 }
      ]
    },
    {
      category: "Plantas Decorativas",
      plants: [
        { name: "Monstera Deliciosa", image: "https://cdn.pixabay.com/photo/2020/02/15/11/24/monstera-4850681_1280.jpg", cost: 25 },
        { name: "Ficus Lyrata", image: "https://cdn.pixabay.com/photo/2021/01/29/14/38/fiddle-leaf-fig-5961183_1280.jpg", cost: 30 },
        { name: "Calathea", image: "https://cdn.pixabay.com/photo/2020/06/18/17/01/calathea-5314339_1280.jpg", cost: 20 },
        { name: "Cactus de Navidad", image: "https://cdn.pixabay.com/photo/2016/12/10/21/28/christmas-cactus-1898188_1280.jpg", cost: 13 },
        { name: "Suculenta Jade", image: "https://cdn.pixabay.com/photo/2016/11/21/16/08/succulent-1846153_1280.jpg", cost: 11 },
        { name: "Anturio", image: "https://cdn.pixabay.com/photo/2018/04/10/17/44/anthurium-3308166_1280.jpg", cost: 22 }
      ]
    }
  ];

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  const isAddedToCart = (plantName) => {
    return cartItems.some(item => item.name === plantName);
  };

  return (
    <div>
      <nav style={{ display: 'flex', justifyContent: 'space-between', padding: '15px 30px', backgroundColor: '#2e7d32', color: 'white' }}>
        <h2>Paradise Nursery</h2>
        <div>
          <button onClick={() => setShowCart(false)} style={{ margin: '0 10px', cursor: 'pointer' }}>Plantas</button>
          <button onClick={() => setShowCart(true)} style={{ margin: '0 10px', cursor: 'pointer' }}>
            🛒 Carrito ({totalQuantity})
          </button>
        </div>
      </nav>

      {!showCart ? (
        <div style={{ padding: '20px' }}>
          {plantsArray.map((categoryObj, index) => (
            <div key={index}>
              <h2>{categoryObj.category}</h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
                {categoryObj.plants.map((plant, pIndex) => (
                  <div key={pIndex} style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px', width: '200px', textAlign: 'center' }}>
                    <img src={plant.image} alt={plant.name} style={{ width: '100%', height: '150px', objectFit: 'cover' }} />
                    <h3>{plant.name}</h3>
                    <p>${plant.cost}</p>
                    <button
                      onClick={() => handleAddToCart(plant)}
                      disabled={isAddedToCart(plant.name)}
                      style={{ padding: '8px 12px', backgroundColor: isAddedToCart(plant.name) ? '#ccc' : '#4CAF50', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                    >
                      {isAddedToCart(plant.name) ? 'Agregado' : 'Agregar al Carrito'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <CartItem onContinueShopping={() => setShowCart(false)} />
      )}
    </div>
  );
}

export default ProductList;
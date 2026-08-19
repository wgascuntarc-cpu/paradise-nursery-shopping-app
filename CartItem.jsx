import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';

function CartItem({ onContinueShopping }) {
  const cartItems = useSelector(state => state.cart.items);
  const dispatch = useDispatch();

  const calculateTotalAmount = () => {
    return cartItems.reduce((total, item) => total + item.cost * item.quantity, 0);
  };

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
    } else {
      dispatch(removeItem({ name: item.name }));
    }
  };

  const handleRemove = (item) => {
    dispatch(removeItem({ name: item.name }));
  };

  const handleCheckout = () => {
    alert('Próximamente: Función de pago en desarrollo');
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Carrito de Compras</h2>
      <h3>Costo Total del Carrito: ${calculateTotalAmount()}</h3>

      {cartItems.length === 0 ? (
        <p>El carrito está vacío.</p>
      ) : (
        cartItems.map((item, index) => (
          <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '20px', borderBottom: '1px solid #ddd', padding: '10px 0' }}>
            <img src={item.image} alt={item.name} style={{ width: '80px', height: '80px', objectFit: 'cover' }} />
            <div>
              <h4>{item.name}</h4>
              <p>Precio Unitario: ${item.cost}</p>
              <p>Subtotal: ${item.cost * item.quantity}</p>
            </div>
            <div>
              <button onClick={() => handleDecrement(item)}>-</button>
              <span style={{ margin: '0 10px' }}>{item.quantity}</span>
              <button onClick={() => handleIncrement(item)}>+</button>
            </div>
            <button onClick={() => handleRemove(item)} style={{ backgroundColor: '#ff4d4d', color: 'white', border: 'none', padding: '5px 10px', cursor: 'pointer' }}>
              Eliminar
            </button>
          </div>
        ))
      )}

      <div style={{ marginTop: '20px' }}>
        <button onClick={onContinueShopping} style={{ padding: '10px 20px', marginRight: '10px', cursor: 'pointer' }}>
          Continuar Comprando
        </button>
        <button onClick={handleCheckout} style={{ padding: '10px 20px', backgroundColor: '#2e7d32', color: 'white', border: 'none', cursor: 'pointer' }}>
          Pagar (Próximamente)
        </button>
      </div>
    </div>
  );
}

export default CartItem;
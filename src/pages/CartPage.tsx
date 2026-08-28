import { useCartStore } from '../store/useCartStore';
import { Link } from 'react-router-dom';
import { useEffect } from 'react';

function CartPage() {
  const { items, removeItem, updateQuantity, clearCart, totalPrice } = useCartStore();

  useEffect(() => {
    console.log('🛒 CartPage загрузился, items:', items);
  }, [items]);

  if (items.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '40px' }}>
        <h2>🛒 Корзина пуста</h2>
        <p>Добавьте товары на главной странице</p>
        <Link to="/" style={{ color: '#007bff' }}>Перейти к покупкам</Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <h2>🛒 Корзина</h2>

      {items.map((item) => (
        <div
          key={item.id}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            borderBottom: '1px solid #ddd',
            padding: '16px 0',
          }}
        >
          <img src={item.image} alt={item.name} style={{ width: '60px', height: '60px', objectFit: 'contain' }} />
          <div style={{ flex: 1 }}>
            <h4 style={{ margin: 0 }}>{item.name}</h4>
            <p style={{ margin: '4px 0', fontWeight: 'bold' }}>{item.price} ₽</p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <button onClick={() => updateQuantity(item.id, item.quantity - 1)} style={buttonStyle}>−</button>
            <span style={{ minWidth: '30px', textAlign: 'center' }}>{item.quantity}</span>
            <button onClick={() => updateQuantity(item.id, item.quantity + 1)} style={buttonStyle}>+</button>
          </div>

          <div style={{ minWidth: '100px', textAlign: 'right' }}>
            <strong>{item.price * item.quantity} ₽</strong>
          </div>

          <button
            onClick={() => removeItem(item.id)}
            style={{
              padding: '6px 12px',
              background: '#dc3545',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
            }}
          >
            Удалить
          </button>
        </div>
      ))}

      <div
        style={{
          marginTop: '24px',
          padding: '16px',
          background: '#f8f9fa',
          borderRadius: '8px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <h3>Общая сумма: {totalPrice} ₽</h3>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button onClick={clearCart} style={{ padding: '10px 20px', background: '#6c757d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            Очистить
          </button>
          <button style={{ padding: '10px 20px', background: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            Оформить заказ →
          </button>
        </div>
      </div>
    </div>
  );
}

const buttonStyle = {
  padding: '4px 12px',
  background: '#f0f0f0',
  border: '1px solid #ccc',
  borderRadius: '4px',
  cursor: 'pointer',
} as const;

export default CartPage;

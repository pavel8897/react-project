import { products } from '../data/products';
import { useCartStore } from '../store/useCartStore';

function HomePage() {
    const addItem = useCartStore((state) => state.addItem);

    const handleAddToCart = (product) => {
        console.log('🟢 Нажал на товар:', product.name);
        addItem({ ...product, quantity: 1 });
        console.log('🟢 После addItem, состояние корзины:', useCartStore.getState().items);
    };

    return (
        <div style={{ padding: '20px 0' }}>
            <h1>Каталог товаров</h1>
            <div
                style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
                    gap: '20px',
                    marginTop: '20px'
                }}
            >
                {products.map((product) => (
                    <div
                        key={product.id}
                        style={{
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            border: '1px solid #000',
                            borderRadius: '10px',
                            padding: '8px',
                            textAlign: 'center',
                            transition: '0.2s'
                        }}
                    >
                        <img
                            src={product.image}
                            alt={product.name}
                            style={{
                                width: '100%',
                                height: '150px',
                                objectFit: 'contain',
                                marginBottom: '12px'
                            }}
                        />
                        <h3
                            style={{
                                margin: '0',
                                fontSize: '16px'
                            }}>
                            {product.name}
                        </h3>
                        <p
                            style={{
                                fontWeight: 'bold',
                                margin: '8px 0'
                            }}
                        >
                            {product.price}
                        </p>
                        <button
                            onClick={() => handleAddToCart(product)}
                            style={{
                                padding: '8px 16px',
                                background: '#007bff',
                                color: 'white',
                                border: 'none',
                                borderRadius: '4px',
                                cursor: 'pointer',
                                fontSize: '14px', 
                            }}
                        >
                            В корзину
                        </button>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default HomePage;

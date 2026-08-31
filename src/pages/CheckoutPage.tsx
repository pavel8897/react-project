import { useForm } from "react-hook-form";
import { useCartStore } from "../store/useCartStore";

type formData = {
    name: string,
    email: string,
    phone: string,
    addewss: string,
    comment?: string,
};

function CheckoutPage() {
    const { register, handleSubmit, formState: { errors } } = useForm<formData>();
    const { items, totalPrice, clearCart } = useCartStore();

    const onSubmit = ( data: formData ) => {
        console.log('📦 Заказ оформлен:', data);
        console.log('🛒 Товары:', items);
        console.log('💰 Итого:', totalPrice);
        clearCart();
        alert('✅ Заказ оформлен!');
    };

    if(items.length === 0) {
        return (
            <div style={{ textAlign: 'center', padding: '40px' }}>
                <h2>🛒 Корзина пуста</h2>
                <p>Чтобы оформить заказ, добавьте товары</p>
            </div>
        );
    }

    return (
        <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px' }}>
            <h2>Оформление заказа</h2>

            <form onSubmit={ handleSubmit(onSubmit) }>
                <div style={{ marginBottom: '16px' }}>
                    <label>Имя</label>
                    <input
                        {...register('name', { required: 'Имя обязательно' })}
                        style={{ width: '100%', padding: '8px', marginTop: '4px' }}
                    />
                    {errors.name && <p style={{ color: 'red' }}>{errors.name.message}</p>}
                </div>

                <div style={{ marginBottom: '16px' }}>
                    <label>Email</label>
                    <input
                        {...register('email', {
                            required: 'Email обязательно',
                            pattern: {
                                value: /^\S+@\S+$/i,
                                message: 'Неверный формат email',
                            }
                        })}
                        style={{ width: '100%', padding: '8px', marginTop: '4px' }}
                    />
                    {errors.email && <p style={{ color: 'red' }}>{errors.email.message}</p>}
                </div>

                <div style={{ marginBottom: '16px' }}>
                    <label>Телефон</label>
                    <input
                        {...register('phone', {
                            required: 'Телефон обязательно',
                            minLength: {
                                value: 6,
                                message: 'Минимум 6 символов'
                            }
                        })}
                        style={{ width: '100%', padding: '8px', marginTop: '4px' }}
                    />
                    {errors.phone && <p style={{ color: 'red' }}>{errors.phone.message}</p>}
                </div>
                
                <div style={{ marginBottom: '16px' }}>
                    <label>Адрес доставки</label>
                    <input
                        {...register('address', {required: 'Адрес обязателен'})}
                        style={{ width: '100%', padding: '8px', marginTop: '4px' }}
                    />
                    {errors.address && <p style={{ color: 'red' }}>{errors.address.message}</p>}
                </div>

                <div style={{ marginBottom: '16px' }}>
                    <label>Комментарий к заказу (необязательно)</label>
                    <textarea
                        {...register('comment')}
                        style={{ width: '100%', padding: '8px', marginTop: '4px' }}
                    />
                </div>

                <div style={{ marginBottom: '16px' }}>
                    <p>Товаров в коризне: {items.length}</p>
                    <p>Общая сумма: {totalPrice}</p>
                </div>

                <button
                    type="submit"
                    style={{
                        padding: '12px 24px',
                        background: '#28a745',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        width: '100%',
                        fontSize: '16px',
                    }}
                >
                    Оформить заказ
                </button>
            </form>
        </div>
    )
}

export default CheckoutPage;
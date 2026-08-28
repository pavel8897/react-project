import { Routes, Route } from 'react-router-dom';
import HomePage from '../pages/HomePage';
import AboutPage from '../pages/AboutPage';
import ContactsForm from '../pages/ContactsPage';
import CartPage from '../pages/CartPage';

function AppRoutes() {
    return (
        <Routes>
            <Route path='/' element={<HomePage />} />
            <Route path='/about' element={<AboutPage />} />
            <Route path='/contacts' element={<ContactsForm />} />
            <Route path='/cart' element={<CartPage />} />
        </Routes>
    )
}

export default AppRoutes;

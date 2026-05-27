import React from 'react';
import Footer from '../components/Footer';
import HeaderShop from '../components/HeaderShop';
import HeroShop from '../components/HeroShop';
import RopasList from '../components/RopasList';
import ShopProducts from '../components/ShopProducts';


const ShopPage = () => {
    return (
        <div>
            <HeaderShop />
            <ShopProducts />
            <Footer></Footer>
            
        </div>
    );
}

export default ShopPage;

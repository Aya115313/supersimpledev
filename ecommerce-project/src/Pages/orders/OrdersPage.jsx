import axios from 'axios';
import { useState, useEffect, Fragment } from 'react';
import './OrdersPage.css';
import { Header } from '../../components/Header';
import { OrdersGrid } from './OrdersGrid';


export function OrdersPage({ cart, loadCart }) {
    const [orders, setOreders] = useState([]);
    useEffect(() => {
        const getOrderData = async () => {
            const response = await axios.get('/api/orders?expand=products')

            setOreders(response.data);
        }
        getOrderData();
    })


    return (
        <>
            <title>Orders</title>
            <link rel="icon" type="image/svg+xml" href="../../public/images/orders-favicon.png" />
            < Header cart={cart} />

            <div className="orders-page">
                <div className="page-title">Your Orders</div>

                <OrdersGrid orders={orders} loadCart={loadCart} />
            </div>
        </>
    )



}
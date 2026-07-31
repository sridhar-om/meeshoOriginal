import { Routes } from '@angular/router';
import { Tshirts } from './tshirts/tshirts';
import { Sarees } from './sarees/sarees';
import { LandingPage } from './landing-page/landing-page';
import { ProductDetail } from './product-detail/product-detail';
import { Cart } from './cart/cart';
import { Login } from './login/login';
import { Supplier } from './supplier/supplier';
import { OrdersHistory } from './orders-history/orders-history';

export const routes: Routes = [
    {
        path:'',
        component:LandingPage
    },
    {
        path: 'login',
        component: Login
    },
    {
        path: 'auth',
        component: Login
    },
    {
        path: 'loginpage',
        component: Login
    },
    {
        path: 'supplier',
        component: Supplier
    },
    {
        path: 'become-a-supplier',
        component: Supplier
    },
    {
        path: 'orders-history',
        component: OrdersHistory
    },
    {
        path:'Sarees',
        component:Sarees
    },
    {
        path: 'cart',
        component: Cart
    },
    {
        path: ':slug/p/:id',
        component: ProductDetail
    }
];

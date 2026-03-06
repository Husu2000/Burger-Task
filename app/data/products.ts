import { ImageSourcePropType } from 'react-native';

export interface Product {
    id: string;
    name: string;
    description: string;
    price: string;
    image: ImageSourcePropType | any; // allow any for local requires
    category: string;
    rating?: number;
}

export const FEATURED_PRODUCTS: Product[] = [
    {
        id: '1',
        name: 'Big Bang Burger',
        description: 'Chicken with cheese',
        price: 'Rs 239.00',
        image: require('../../assets/images/bigbang.png'),
        category: 'Classic',
        rating: 4.8
    },
    {
        id: '2',
        name: 'Garden Gourmet',
        description: 'Savor our "Garden Gourmet," a vegetarian masterpiece with a succulent plant-based patty, topped with fresh veggies and served on artisan buns. Enjoy a flavor-packed, guilt-free experience!',
        price: 'Rs 539.00',
        image: require('../../assets/images/garden.png'),
        category: 'Vegetarian',
        rating: 4.9
    }
];

export const MENU_ITEMS: Product[] = [
    {
        id: '3',
        name: 'Sunrise Special',
        description: 'Classic',
        price: 'Rs 239.00',
        image: require('../../assets/images/garden.png'),
        category: 'Gourmet',
        rating: 5
    },
    {
        id: '4',
        name: 'The Firecracker',
        description: 'Classic',
        price: 'Rs 539.00',
        image: require('../../assets/images/garden.png'),
        category: 'Classic',
        rating: 4.5
    },
    {
        id: '5',
        name: 'Avocado Bliss',
        description: 'Classic',
        price: 'Rs 450.00',
        image: require('../../assets/images/garden.png'),
        category: 'Vegetarian',
        rating: 5
    }
];

export const getAllProducts = () => [...FEATURED_PRODUCTS, ...MENU_ITEMS];
export const getProductById = (id: string) => getAllProducts().find(p => p.id === id);

export interface Product {
    image: {
        thumbnail: string;
        mobile: string;
        table: string;
        desktop: string;
    },
    name: string;
    category: string;
    price: number;
}
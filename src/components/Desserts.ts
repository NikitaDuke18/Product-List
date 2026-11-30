import type { Product } from "./Product";

const loadProducts = async () => {
    const response = await fetch("https://6ad9c034f89c5702ed9aeca6.mockapi.io/products");
    const data = await response.json();
    return data;
}

export const Desserts = async (): Promise<string> => {
    const products = await loadProducts();

    return products.map((product: Product) => {
        return `
        <li>
            <picture>
                <source media="(min-width: 1440px)" srcset="${product.image.desktop}">
                <source media="(min-width: 600px)" srcset="${product.image.tablet}">
                <img src="${product.image.mobile}" alt="${product.name}">
            </picture>
            <p>${product.category}</p>
            <h3>${product.name}</h3>
        </li>
        `
    }).join("");
}
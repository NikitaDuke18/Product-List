import { Desserts } from "./components/Desserts";
import "./styles/main.scss";

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
<header class="header">
    <h1 class="header__title">Desserts</h1>
</header>
<aside class="aside">
cart
</aside>
<main class="main">
    <ul class="desserts">
    </ul>
</main>
`

const desserts = document.querySelector(".desserts");

if (desserts) {
    desserts.innerHTML = await Desserts();
}
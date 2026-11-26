import { createApp, h } from 'vue';
import { createPinia } from 'pinia';
import SignInPanel from './components/SignInPanel.vue';
import OrquestacionDeSagaConCorrutinasEnKotlinSpringBootPanel from './components/OrquestacionDeSagaConCorrutinasEnKotlinSpringBootPanel.vue';

const App = { render: () => [h(SignInPanel), h(OrquestacionDeSagaConCorrutinasEnKotlinSpringBootPanel)] };

createApp(App).use(createPinia()).mount('#app');

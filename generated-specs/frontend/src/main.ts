import { createApp, defineAsyncComponent, h, onUnmounted, ref } from 'vue';
import { createPinia } from 'pinia';
import { currentSession, onSessionChange } from './api/auth';
import SignInPanel from './components/SignInPanel.vue';

const PANELS = {
  'orquestacion-de-saga-con-corrutinas-en-kotlin-spring-boot': { label: "Orquestación de Saga con Corrutinas en Kotlin Spring Boot", component: defineAsyncComponent(() => import('./components/OrquestacionDeSagaConCorrutinasEnKotlinSpringBootPanel.vue')) }
} as const;
type PanelId = keyof typeof PANELS;

const App = {
  setup() {
    const active = ref<PanelId>(Object.keys(PANELS)[0] as PanelId);
    const signedIn = ref(Boolean(currentSession()));
    const unsubscribe = onSessionChange(session => { signedIn.value = Boolean(session); });
    onUnmounted(unsubscribe);
    return () => [
      h(SignInPanel),
      signedIn.value
        ? h('div', [
            h('nav', { 'aria-label': 'Aggregates' }, (Object.keys(PANELS) as PanelId[]).map(id =>
              h('button', { type: 'button', onClick: () => { active.value = id; } }, PANELS[id].label)
            )),
            h(PANELS[active.value].component)
          ])
        : null
    ];
  }
};

createApp(App).use(createPinia()).mount('#app');

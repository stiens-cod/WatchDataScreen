import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import { initializeMocking } from '../mocks/browser';
import '../assets/styles/global.css';

async function bootstrap() {
  await initializeMocking();

  const app = createApp(App);
  app.use(createPinia());
  app.mount('#app');
}

void bootstrap();

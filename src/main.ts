// ...existing code...
import "./assets/main.css";

import { createApp } from "vue";
import { createPinia } from "pinia";
import { DefaultApolloClient } from '@vue/apollo-composable';
import App from "./App.vue";
import { apolloClient } from './apollo/client';

const store = createPinia();
const app = createApp(App);

app.use(store);
app.provide(DefaultApolloClient, apolloClient);

app.mount("#app");
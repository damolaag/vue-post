import { createApp, h, Suspense } from "vue";
import { createRouter, createWebHistory, RouterView } from "vue-router";
import App from "./App.vue";
import "./style.css";

const Home = () => import("./pages/Home.vue");
const PostDetail = () => import("./pages/PostDetail.vue");
const NotFound = () => import("./pages/NotFound.vue");

const routes = [
  { path: "/", name: "home", component: Home },
  { path: "/posts/:id", name: "post-detail", component: PostDetail, props: true },
  { path: "/:pathMatch(.*)*", name: "not-found", component: NotFound },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

createApp(App).use(router).mount("#app");
import { createRouter, createWebHistory } from 'vue-router';
import Marvel from '../Pestañas/Marvel.vue';
import Home from '../Home.vue';

const routes = [ 
    { path: '/', name: 'home', component: Home }, 
    { path: '/Marvel', name: 'ConMarvel', component: Marvel }, 
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
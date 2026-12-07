import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import AllProjects from '../views/AllProjects.vue'
import Blog from '../views/Blog.vue'

const routes = [
    {
        path: '/',
        name: 'Home',
        component: Home
    },
    {
        path: '/projetos',
        name: 'AllProjects',
        component: AllProjects
    },
    {
        path: '/blog',
        name: 'Blog',
        component: Blog
    },
    {
        // Rotas desconhecidas (ex.: o antigo /admin) voltam para a home
        path: '/:pathMatch(.*)*',
        redirect: '/'
    }
]

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes,
    scrollBehavior(to, from, savedPosition) {
        if (to.hash) {
            return {
                el: to.hash,
                behavior: 'smooth'
            }
        }
        return { top: 0 }
    }
})

export default router

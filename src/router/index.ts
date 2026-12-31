import { createMemoryHistory, createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import Home from '@/pages/Home.vue'
import ProjectDetail from '@/pages/ProjectDetail.vue'
import NotFound from '@/pages/NotFound.vue'
import { localeOf } from '@/i18n'
import { messages } from '@/i18n/messages'
import { pageTitle, projectMeta } from '@/data/project-meta'

// Español en la raíz para no romper las URLs ya compartidas
const routes: RouteRecordRaw[] = [
  { path: '/', name: 'home-es', component: Home, meta: { locale: 'es', page: 'home' } },
  { path: '/proyectos/:slug', name: 'project-es', component: ProjectDetail, meta: { locale: 'es', page: 'project' } },
  { path: '/en', name: 'home-en', component: Home, meta: { locale: 'en', page: 'home' } },
  { path: '/en/projects/:slug', name: 'project-en', component: ProjectDetail, meta: { locale: 'en', page: 'project' } },
  { path: '/en/:path(.*)*', name: 'not-found-en', component: NotFound, meta: { locale: 'en', page: 'not-found' } },
  { path: '/:path(.*)*', name: 'not-found-es', component: NotFound, meta: { locale: 'es', page: 'not-found' } },
]

export const createAppRouter = () => {
  const router = createRouter({
    history: import.meta.env.SSR ? createMemoryHistory() : createWebHistory(),
    routes,
    scrollBehavior(to, from, savedPosition) {
      if (savedPosition) return savedPosition
      if (to.hash) {
        return { el: to.hash, behavior: 'smooth', top: 72 }
      }
      // Cambio de idioma: conservar el scroll
      if (to.meta.page === from.meta.page && to.params.slug === from.params.slug) return false
      return { top: 0 }
    },
  })

  router.afterEach((to) => {
    if (import.meta.env.SSR) return
    const locale = localeOf(to)
    document.documentElement.lang = locale
    const project = to.meta.page === 'project' ? Object.entries(projectMeta).find(([slug]) => slug === to.params.slug)?.[1] : undefined
    document.title = project ? pageTitle(project.title[locale]) : (to.meta.page === 'not-found' ? messages[locale].notFound.pageTitle : messages[locale].meta.title)
    document.querySelector('meta[name="description"]')?.setAttribute('content', project?.tagline[locale] ?? messages[locale].meta.description)
  })

  return router
}

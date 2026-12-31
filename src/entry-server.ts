// Solo para el build: build/prerender.mjs la usa para escribir el contenido en cada HTML
import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import App from './App.vue'
import { createAppRouter } from './router'

export const render = async (path: string): Promise<string> => {
  const router = createAppRouter()
  const app = createSSRApp(App).use(router)
  await router.push(path)
  return renderToString(app)
}

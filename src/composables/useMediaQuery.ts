import { ref, readonly, onMounted, onUnmounted } from 'vue'

export const useMediaQuery = (query: string) => {
  // Al prerenderizar no hay ventana: se asume pantalla chica y sin preferencias
  if (import.meta.env.SSR) return readonly(ref(false))
  // En el navegador se puede leer al crear, así nada parpadea antes de montar
  const mql = window.matchMedia(query)
  const matches = ref(mql.matches)
  const update = () => {
    matches.value = mql.matches
  }

  onMounted(() => mql.addEventListener('change', update))
  onUnmounted(() => mql.removeEventListener('change', update))

  return readonly(matches)
}

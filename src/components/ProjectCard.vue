<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted } from 'vue'
import { Link, Github, Lock } from 'lucide-vue-next'
import TechBadge from './TechBadge.vue'
import MediaSlot from '@/components/MediaSlot.vue'
import MetricCounter from '@/components/MetricCounter.vue'
import { levelOf, type FeaturedProject } from '@/data/projects'
import { useLocale, projectRoute } from '@/i18n'
import { useVisitProgress } from '@/composables/useVisitProgress'
import { isSeen } from '@/lib/visit'

const props = defineProps<{
  project: FeaturedProject
  // La mira está sobre esta tarjeta: el contador de la métrica principal arranca
  locked?: boolean
}>()

const { locale, m, t, src } = useLocale()
const mainStat = computed(() => props.project.detail?.stats?.[0])

const thumb = computed(() => props.project.thumb ?? props.project.media)

// Cuenta como vista con la mitad de la tarjeta en pantalla, o la mitad de la pantalla si la tarjeta es muy alta
const { markProject } = useVisitProgress()
// Cada 5 %: el observador solo avisa al cruzar un umbral, y una tarjeta muy alta nunca llega a los grandes
const THRESHOLDS = Array.from({ length: 21 }, (_, i) => i / 20)
const root = ref<HTMLElement>()
let observer: IntersectionObserver | undefined

onMounted(() => {
  observer = new IntersectionObserver(([entry]) => {
    if (!entry?.isIntersecting) return
    if (!isSeen(entry.intersectionRatio, entry.intersectionRect.height, entry.rootBounds?.height ?? window.innerHeight)) return
    markProject(props.project.slug)
    observer?.disconnect()
  }, { threshold: THRESHOLDS })
  if (root.value) observer.observe(root.value)
})

onUnmounted(() => observer?.disconnect())
</script>

<template>
  <article ref="root" :class="['project', { 'project--lead': project.lead }]" :data-target="project.slug">
    <div class="project-media">
      <MediaSlot :media="thumb" focus="left top" />
    </div>

    <header class="project-head">
      <p class="project-level">{{ levelOf(project.slug) }} · {{ t(project.kind) }}</p>
      <h3>{{ t(project.title) }}</h3>
      <p class="project-context">{{ t(project.context) }}</p>
      <p v-if="mainStat" class="project-metric">
        <MetricCounter :value="src(mainStat.value)" :play="!!locked" />
        <span class="project-metric-label">{{ t(mainStat.label) }}</span>
      </p>
    </header>

    <div class="project-body">
      <p class="project-tagline">{{ t(project.tagline) }}</p>
      <p v-if="!project.compact" class="project-challenge">
        <span class="label">{{ m.project.challenge }}</span>
        {{ t(project.challenge) }}
      </p>

      <div class="techs">
        <TechBadge v-for="(tech, idx) in project.techs" :key="idx" :name="tech.name" :icon="tech.icon" />
      </div>

      <p v-if="project.status && !project.compact" class="project-status">{{ t(project.status) }}</p>

      <footer class="project-links">
        <RouterLink v-if="project.hasDetail" :to="projectRoute(locale, project.slug)" class="btn-primary">
          {{ m.project.seeProject }}
        </RouterLink>
        <a v-if="project.links.demo" class="link-quiet" :href="project.links.demo" target="_blank" rel="noopener noreferrer">
          <Link :size="16" aria-hidden="true" /> {{ m.project.seeDemo }}
        </a>
        <a
          v-for="repo in project.links.repos"
          :key="repo.url"
          class="link-quiet"
          :href="repo.url"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Github :size="16" aria-hidden="true" /> {{ t(repo.label) }}
        </a>
      </footer>

      <p v-if="project.links.privacyNote" class="privacy-note">
        <Lock :size="14" aria-hidden="true" /> {{ t(project.links.privacyNote) }}
      </p>
    </div>
  </article>
</template>

<style scoped>
.project {
  color: var(--ink);
}

h3 {
  margin: 0;
}

.project-level {
  margin: 0 0 var(--s-2);
  font-family: var(--font-pixel);
  font-size: 10px;
  text-transform: uppercase;
  color: var(--label);
}

.project-metric {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: var(--s-2);
  margin: var(--s-4) 0 0;
}

.project-metric-label {
  font-size: var(--step--1);
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--text-faint);
}

.project-context {
  margin: var(--s-2) 0 0;
  font-size: var(--step--1);
  color: var(--text-dim);
}

.project-tagline {
  margin: 0 0 var(--s-4);
  font-size: var(--step-1);
}

.project-challenge {
  max-width: 62ch;
  margin: 0 0 var(--s-5);
}

.label {
  display: block;
  margin-bottom: var(--s-1);
  font-size: var(--step--1);
  font-weight: 600;
  color: var(--text-dim);
}

.techs {
  display: flex;
  flex-wrap: wrap;
  gap: var(--s-2);
  margin-bottom: var(--s-5);
}

.project-status {
  margin: 0 0 var(--s-5);
  font-size: var(--step--1);
  color: var(--text-dim);
}

.project-links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--s-3) var(--s-6);
}

.privacy-note {
  display: flex;
  align-items: center;
  gap: var(--s-2);
  margin: var(--s-4) 0 0;
  font-size: var(--step--1);
  color: var(--text-dim);
}

/* Miniatura a la izquierda, contenido a la derecha */
.project {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  grid-template-areas:
    'media head'
    'media body';
  grid-template-rows: auto 1fr;
  column-gap: var(--s-7);
  row-gap: var(--s-4);
}

.project-media {
  grid-area: media;
  align-self: start;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: var(--r-surface);
}

.project-head {
  grid-area: head;
}

.project-body {
  grid-area: body;
}

h3 {
  font-size: var(--step-2);
}

/* Pieza principal: más ancha y con el título más grande */
.project--lead {
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
}

.project--lead h3 {
  font-size: var(--step-4);
}

@media (max-width: 900px) {
  .project,
  .project--lead {
    grid-template-columns: minmax(0, 1fr);
    grid-template-areas:
      'media'
      'head'
      'body';
    grid-template-rows: auto;
  }
}
</style>

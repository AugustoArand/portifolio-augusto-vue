<template>
  <section class="blog-page">
    <div class="container">
      <router-link to="/" class="back-link mono">← voltar</router-link>

      <div class="page-header">
        <h1 class="page-title">Blog</h1>
        <p class="page-subtitle mono">
          {{ wikis.length }} {{ wikis.length === 1 ? 'wiki' : 'wikis' }} · notas escritas no nexus notes
        </p>
      </div>

      <div v-if="wikis.length" class="toolbar">
        <label class="search mono">
          <span class="search-prompt" aria-hidden="true">&gt;</span>
          <input
            v-model="search"
            type="search"
            class="search-input"
            placeholder="buscar por título, resumo ou tag..."
            aria-label="Buscar wikis"
          />
        </label>

        <div v-if="allTags.length" class="tags mono" role="group" aria-label="Filtrar por tag">
          <button
            v-for="tag in allTags"
            :key="tag.name"
            type="button"
            class="tag-btn"
            :class="{ active: selectedTags.includes(tag.name) }"
            :aria-pressed="selectedTags.includes(tag.name)"
            @click="toggleTag(tag.name)"
          >
            #{{ tag.name }}<span class="tag-count">{{ tag.count }}</span>
          </button>
          <button
            v-if="selectedTags.length || search"
            type="button"
            class="clear-btn"
            @click="clearFilters"
          >
            limpar ×
          </button>
        </div>
      </div>

      <h2 class="section-label section-header">
        // wikis<template v-if="selectedTags.length || search"> · {{ filteredWikis.length }} {{ filteredWikis.length === 1 ? 'resultado' : 'resultados' }}</template>
      </h2>

      <ul v-if="filteredWikis.length" class="wiki-list">
        <li v-for="(wiki, index) in filteredWikis" :key="wiki.id ?? wiki.link" class="wiki-row">
          <span class="row-date mono">
            {{ wiki.date ? wiki.date.toLowerCase() : String(index + 1).padStart(2, '0') }}
          </span>
          <span class="row-main">
            <a :href="wiki.link" target="_blank" rel="noopener" class="row-title">{{ wiki.title }}</a>
            <span v-if="wiki.excerpt" class="row-excerpt">{{ wiki.excerpt }}</span>
            <span v-if="wiki.tags.length" class="row-tags mono">
              <button
                v-for="tag in wiki.tags"
                :key="tag"
                type="button"
                class="row-tag"
                :class="{ active: selectedTags.includes(tag) }"
                @click="toggleTag(tag)"
              >#{{ tag }}</button>
            </span>
          </span>
          <span class="row-meta mono">
            {{ wiki.category ? `${wiki.category.toLowerCase()} · ` : '' }}wiki ↗
          </span>
        </li>
      </ul>

      <p v-else-if="wikis.length" class="empty-state mono">// nenhuma wiki encontrada para esse filtro</p>
      <p v-else class="empty-state mono">// nenhuma wiki publicada ainda — em breve</p>
    </div>
  </section>
</template>

<script>
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { usePortfolioData } from '../composables/usePortfolioData.js'

const normalize = (str) =>
  String(str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .trim()

export default {
  name: 'Blog',
  setup() {
    const route = useRoute()
    const router = useRouter()
    const { portfolioData } = usePortfolioData()

    const wikis = computed(() =>
      (portfolioData.value.wikis || [])
        .filter((w) => w.link)
        .map((w) => ({
          ...w,
          tags: [...new Set((w.tags || []).map((t) => String(t).trim().toLowerCase()).filter(Boolean))],
        }))
    )

    // Todas as tags com contagem, das mais usadas para as menos usadas
    const allTags = computed(() => {
      const counts = new Map()
      wikis.value.forEach((w) => w.tags.forEach((t) => counts.set(t, (counts.get(t) || 0) + 1)))
      return [...counts.entries()]
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))
    })

    // Estado dos filtros, sincronizado com a URL (?tag=a,b&q=texto)
    const parseTags = (q) => (q ? String(q).split(',').map((t) => t.trim().toLowerCase()).filter(Boolean) : [])
    const selectedTags = ref(parseTags(route.query.tag))
    const search = ref(route.query.q ? String(route.query.q) : '')

    watch([selectedTags, search], () => {
      const query = {}
      if (selectedTags.value.length) query.tag = selectedTags.value.join(',')
      if (search.value.trim()) query.q = search.value.trim()
      router.replace({ query })
    }, { deep: true })

    function toggleTag(tag) {
      selectedTags.value = selectedTags.value.includes(tag)
        ? selectedTags.value.filter((t) => t !== tag)
        : [...selectedTags.value, tag]
    }

    function clearFilters() {
      selectedTags.value = []
      search.value = ''
    }

    // Filtro: a wiki precisa ter TODAS as tags selecionadas e casar com a busca
    const filteredWikis = computed(() => {
      const term = normalize(search.value)
      return wikis.value.filter((w) => {
        const matchesTags = selectedTags.value.every((t) => w.tags.includes(t))
        if (!matchesTags) return false
        if (!term) return true
        const haystack = normalize([w.title, w.excerpt, w.category, ...w.tags].join(' '))
        return haystack.includes(term)
      })
    })

    return { wikis, allTags, selectedTags, search, filteredWikis, toggleTag, clearFilters }
  },
}
</script>

<style scoped>
.blog-page {
  padding: 9rem 0 6rem;
  min-height: 100vh;
}

.back-link {
  display: inline-block;
  font-size: 0.8125rem;
  margin-bottom: 3rem;
}

.page-header {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 3rem;
}

.page-title {
  font-size: clamp(2.5rem, 6vw, 4.5rem);
  font-weight: 300;
  letter-spacing: -0.03em;
  line-height: 1;
}

.page-subtitle {
  font-size: 0.8125rem;
}

/* ── Busca + tags ─────────────────────────────────────────── */
.toolbar {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  margin-bottom: 3rem;
}

.search {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  max-width: 480px;
  padding: 0.75rem 0;
  border-bottom: 1px solid var(--color-border);
  font-size: 0.875rem;
  transition: border-color 0.2s ease;
}

.search:focus-within { border-bottom-color: var(--color-accent); }

.search-prompt { color: var(--color-accent); }

.search-input {
  flex: 1;
  background: transparent;
  border: none;
  outline: none;
  color: var(--color-text);
  font: inherit;
}

.search-input::placeholder { color: var(--color-text-muted); opacity: 0.7; }

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  font-size: 0.75rem;
}

.tag-btn,
.clear-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 32px;
  padding: 0 0.75rem;
  background: transparent;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  color: var(--color-text-muted);
  font: inherit;
  cursor: pointer;
  transition: color 0.2s ease, border-color 0.2s ease, background 0.2s ease;
}

.tag-btn:hover {
  color: var(--color-text);
  border-color: var(--color-accent);
}

.tag-btn.active {
  color: var(--color-accent);
  border-color: var(--color-accent);
  background: var(--color-accent-dim);
}

.tag-count {
  font-size: 0.6875rem;
  opacity: 0.6;
}

.clear-btn {
  border-color: transparent;
  color: var(--color-accent);
}

.clear-btn:hover { color: var(--color-accent-soft); }

/* ── Lista ────────────────────────────────────────────────── */
.section-header {
  margin-bottom: 2rem;
}

.wiki-list {
  list-style: none;
  border-top: 1px solid var(--color-border);
}

.wiki-row {
  position: relative;
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.5rem 2rem;
  padding: 1.5rem 0.75rem;
  border-bottom: 1px solid var(--color-border);
  transition: background 0.25s ease;
}

.wiki-row:hover { background: var(--color-bg-raised); }

.row-date {
  width: 7.5rem;
  font-size: 0.8125rem;
  color: var(--color-text-muted);
}

.row-main {
  flex: 1 1 360px;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.row-title {
  font-size: 1.125rem;
  line-height: 1.45;
  color: var(--color-text);
  transition: color 0.2s ease;
}

/* A linha inteira é clicável, mas as tags ficam acima do link */
.row-title::after {
  content: '';
  position: absolute;
  inset: 0;
}

.wiki-row:hover .row-title { color: var(--color-accent); }

.row-excerpt {
  font-size: 0.9375rem;
  line-height: 1.6;
  color: var(--color-text-muted);
}

.row-tags {
  position: relative;
  z-index: 1;
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 0.75rem;
  margin-top: 0.25rem;
  font-size: 0.75rem;
}

.row-tag {
  background: transparent;
  border: none;
  padding: 0.25rem 0;
  color: var(--color-text-muted);
  font: inherit;
  cursor: pointer;
  transition: color 0.2s ease;
}

.row-tag:hover,
.row-tag.active { color: var(--color-accent); }

.row-meta {
  font-size: 0.75rem;
  color: var(--color-accent);
}

.empty-state {
  padding: 2rem 0.75rem;
  border-top: 1px solid var(--color-border);
  border-bottom: 1px solid var(--color-border);
  font-size: 0.8125rem;
  color: var(--color-text-muted);
}
</style>

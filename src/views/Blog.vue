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

      <div v-if="categories.length > 1" class="filters mono" role="group" aria-label="Filtrar por categoria">
        <button
          v-for="cat in ['todas', ...categories]"
          :key="cat"
          type="button"
          class="filter-btn"
          :class="{ active: activeCategory === cat }"
          @click="activeCategory = cat"
        >
          {{ cat }}
        </button>
      </div>

      <h2 class="section-label section-header">// wikis</h2>

      <ul v-if="filteredWikis.length" class="wiki-list">
        <li v-for="(wiki, index) in filteredWikis" :key="wiki.id ?? wiki.link">
          <a :href="wiki.link" target="_blank" rel="noopener" class="wiki-row">
            <span class="row-date mono">
              {{ wiki.date ? wiki.date.toLowerCase() : String(index + 1).padStart(2, '0') }}
            </span>
            <span class="row-main">
              <span class="row-title">{{ wiki.title }}</span>
              <span v-if="wiki.excerpt" class="row-excerpt">{{ wiki.excerpt }}</span>
            </span>
            <span class="row-meta mono">
              {{ wiki.category ? `${wiki.category.toLowerCase()} · ` : '' }}wiki ↗
            </span>
          </a>
        </li>
      </ul>

      <p v-else class="empty-state mono">// nenhuma wiki publicada ainda — em breve</p>
    </div>
  </section>
</template>

<script>
import { computed, ref } from 'vue'
import { usePortfolioData } from '../composables/usePortfolioData.js'

export default {
  name: 'Blog',
  setup() {
    const { portfolioData } = usePortfolioData()
    const wikis = computed(() => (portfolioData.value.wikis || []).filter((w) => w.link))

    const categories = computed(() => {
      const set = new Set(
        wikis.value.map((w) => (w.category || '').trim().toLowerCase()).filter(Boolean)
      )
      return [...set]
    })

    const activeCategory = ref('todas')
    const filteredWikis = computed(() =>
      activeCategory.value === 'todas'
        ? wikis.value
        : wikis.value.filter((w) => (w.category || '').trim().toLowerCase() === activeCategory.value)
    )

    return { wikis, categories, activeCategory, filteredWikis }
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

.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 1.5rem;
  margin-bottom: 2.5rem;
  font-size: 0.8125rem;
}

.filter-btn {
  background: transparent;
  border: none;
  border-bottom: 1px solid transparent;
  padding: 0.25rem 0;
  color: var(--color-text-muted);
  font: inherit;
  cursor: pointer;
  transition: color 0.2s ease, border-color 0.2s ease;
}

.filter-btn:hover,
.filter-btn.active {
  color: var(--color-text);
  border-bottom-color: var(--color-accent);
}

.section-header {
  margin-bottom: 2rem;
}

.wiki-list {
  list-style: none;
  border-top: 1px solid var(--color-border);
}

.wiki-list li {
  border-bottom: 1px solid var(--color-border);
}

.wiki-row {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.5rem 2rem;
  padding: 1.5rem 0.75rem;
  color: var(--color-text);
  transition: background 0.25s ease;
}

.wiki-row:hover {
  background: var(--color-bg-raised);
  color: var(--color-text);
}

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
  transition: color 0.2s ease;
}

.wiki-row:hover .row-title { color: var(--color-accent); }

.row-excerpt {
  font-size: 0.9375rem;
  line-height: 1.6;
  color: var(--color-text-muted);
}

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

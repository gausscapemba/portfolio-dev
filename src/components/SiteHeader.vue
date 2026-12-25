<script setup>
import { ref } from 'vue'

defineProps({
  links: { type: Array, required: true },
  locale: { type: String, default: 'pt' },
})

const menuOpen = ref(false)
</script>

<template>
  <div class="sidebar-navigation">
    <button
      class="menu-toggle"
      type="button"
      :aria-expanded="menuOpen"
      aria-controls="primary-nav"
      :aria-label="menuOpen ? (locale === 'pt' ? 'Fechar menu' : 'Close menu') : (locale === 'pt' ? 'Abrir menu' : 'Open menu')"
      @click="menuOpen = !menuOpen"
    >
      {{ menuOpen ? (locale === 'pt' ? 'Fechar' : 'Close') : 'Menu' }}
    </button>

    <nav id="primary-nav" class="navigation" :class="{ 'is-open': menuOpen }" :aria-label="locale === 'pt' ? 'Navegação principal' : 'Main navigation'">
      <a
        v-for="link in links"
        :key="link.href"
        :href="link.href"
        :target="link.href.startsWith('http') ? '_blank' : undefined"
        :rel="link.href.startsWith('http') ? 'noopener noreferrer' : undefined"
        @click="menuOpen = false"
      >
        {{ link.label }}
      </a>
    </nav>
  </div>
</template>

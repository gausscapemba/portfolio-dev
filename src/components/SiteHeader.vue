<script setup>
import { ref } from 'vue'

defineProps({
  links: { type: Array, required: true },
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
      :aria-label="menuOpen ? 'Fechar menu' : 'Abrir menu'"
      @click="menuOpen = !menuOpen"
    >
      {{ menuOpen ? 'Fechar' : 'Menu' }}
    </button>

    <nav id="primary-nav" class="navigation" :class="{ 'is-open': menuOpen }" aria-label="Navegação principal">
      <a v-for="link in links" :key="link.href" :href="link.href" @click="menuOpen = false">{{ link.label }}</a>
    </nav>
  </div>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  name: { type: String, required: true },
  role: { type: String, required: true },
  links: { type: Array, required: true },
})

const menuOpen = ref(false)
</script>

<template>
  <header class="site-header">
    <div class="container header-content">
      <a class="brand" href="#inicio" @click="menuOpen = false">
        <span class="brand-mark" aria-hidden="true">G</span>
        <span class="brand-text">
          <strong>{{ name }}</strong>
          <small>{{ role }}</small>
        </span>
      </a>

      <button
        class="menu-toggle"
        type="button"
        :aria-expanded="menuOpen"
        aria-controls="primary-nav"
        :aria-label="menuOpen ? 'Fechar menu' : 'Abrir menu'"
        @click="menuOpen = !menuOpen"
      >
        <span></span><span></span><span></span>
      </button>

      <nav id="primary-nav" class="navigation" :class="{ 'is-open': menuOpen }" aria-label="Navegação principal">
        <a v-for="link in links" :key="link.href" :href="link.href" @click="menuOpen = false">{{ link.label }}</a>
      </nav>
      <a class="header-contact" href="#contacto" @click="menuOpen = false">Falar comigo</a>
    </div>
  </header>
</template>

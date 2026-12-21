<script setup>
import UiIcon from './UiIcon.vue'

defineProps({
  item: { type: Object, required: true },
  tone: { type: Number, default: 0 },
})
</script>

<template>
  <article class="feature-card" :class="`tone-${tone % 4}`">
    <span class="icon-box"><UiIcon :name="item.icon" /></span>
    <h3>{{ item.title }}</h3>
    <p>{{ item.description }}</p>
  </article>
</template>

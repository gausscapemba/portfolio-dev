<script setup>
import UiIcon from './UiIcon.vue'

defineProps({
  group: { type: Object, required: true },
  tone: { type: Number, default: 0 },
})
</script>

<template>
  <article class="skill-card" :class="`tone-${tone % 4}`">
    <span class="icon-box"><UiIcon :name="group.icon" /></span>
    <h3>{{ group.name }}</h3>
    <div class="skill-tags">
      <span v-for="skill in group.items" :key="skill">{{ skill }}</span>
    </div>
  </article>
</template>

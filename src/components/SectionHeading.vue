<script setup>
defineProps({
  eyebrow: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String, default: '' },
  split: { type: Boolean, default: false },
})
</script>

<template>
  <div class="section-heading" :class="{ 'section-heading-wide': split }">
    <div>
      <p class="eyebrow">{{ eyebrow }}</p>
      <h2>{{ title }}</h2>
    </div>
    <p v-if="description">{{ description }}</p>
  </div>
</template>

<script setup>
defineProps({
  item: { type: Object, required: true },
})
</script>

<template>
  <article class="experience-item">
    <div class="experience-date">{{ item.period }}</div>
    <div class="experience-content">
      <p class="experience-company">{{ item.company }}</p>
      <h3>{{ item.title || item.role }}</h3>
      <p v-if="item.previousRole" class="previous-role">{{ item.previousRole }}</p>
      <p v-if="item.description" class="experience-description">{{ item.description }}</p>
      <ul v-if="item.achievements">
        <li v-for="achievement in item.achievements" :key="achievement">
          {{ achievement }}
        </li>
      </ul>
    </div>
  </article>
</template>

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
      <h3>{{ item.title }}</h3>
      <p v-if="item.previousRole" class="previous-role">{{ item.previousRole }}</p>
      <ul>
        <li v-for="achievement in item.achievements" :key="achievement">
          {{ achievement }}
        </li>
      </ul>
    </div>
  </article>
</template>

<script setup>
defineProps({
  project: { type: Object, required: true },
})
</script>

<template>
  <article class="project-card" :class="{ 'project-card-linkable': project.url }">
    <div class="project-details">
      <p class="card-kicker">Projecto</p>
      <h3>{{ project.name }}</h3>
      <p>{{ project.description }}</p>
    </div>
    <a
      v-if="project.url"
      class="project-link"
      :href="project.url"
      target="_blank"
      rel="noopener noreferrer"
      :aria-label="`Abrir demonstração de ${project.name}`"
    >Ver demo</a>
  </article>
</template>

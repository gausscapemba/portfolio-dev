<script setup>
defineProps({
  project: { type: Object, required: true },
  locale: { type: String, default: 'pt' },
})
</script>

<template>
  <article class="project-card" :class="{ 'project-card-linkable': project.url }">
    <img v-if="project.image" class="project-image" :src="project.image" :alt="`${project.name} — ${locale === 'pt' ? 'pré-visualização' : 'preview'}`" />
    <div class="project-details">
      <p class="card-kicker">{{ locale === 'pt' ? 'Projecto' : 'Project' }}</p>
      <h3>{{ project.name }}</h3>
      <p>{{ project.description }}</p>
      <a
        v-if="project.url"
        class="project-link"
        :href="project.url"
        target="_blank"
        rel="noopener noreferrer"
        :aria-label="`${locale === 'pt' ? 'Abrir demonstração de' : 'Open demo for'} ${project.name}`"
      >{{ locale === 'pt' ? 'Ver demo' : 'View demo' }}</a>
    </div>
  </article>
</template>

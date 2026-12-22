<script setup>
defineProps({
  education: { type: String, required: true },
  institution: { type: String, required: true },
  languages: { type: Array, required: true },
  photo: { type: String, required: true },
})
</script>

<template>
  <aside class="profile-card" aria-label="Resumo profissional">
    <img class="profile-photo" :src="photo" alt="Retrato de Gauss de Sousa Capemba" />
    <div class="profile-facts">
      <div><span>Ocupação</span><strong>Programador Full Stack</strong></div>
      <div><span>Formação</span><strong>{{ education }} · {{ institution }}</strong></div>
      <div><span>Especialidades</span><strong>Backend, APIs, Frontend, Dados</strong></div>
      <div>
        <span>Idiomas</span>
        <strong>
          <template v-for="(language, index) in languages" :key="language.name">
            {{ language.name }} ({{ language.level }})<span v-if="index < languages.length - 1"> · </span>
          </template>
        </strong>
      </div>
    </div>
  </aside>
</template>

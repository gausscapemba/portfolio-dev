<script setup>
defineProps({
  name: { type: String, required: true },
  role: { type: String, required: true },
  location: { type: String, required: true },
  skills: { type: Array, required: true },
  languages: { type: Array, required: true },
  photo: { type: String, required: true },
})
</script>

<template>
  <section class="profile-card" aria-label="Resumo profissional">
    <img class="profile-photo" :src="photo" :alt="`Retrato de ${name}`" />
    <h2 class="sidebar-name">{{ name }}</h2>
    <p class="sidebar-role">{{ role }}</p>
    <p class="sidebar-location">{{ location }}</p>
    <div class="sidebar-details">
      <section aria-labelledby="sidebar-skills-title">
        <h3 id="sidebar-skills-title">O que sei fazer</h3>
        <ul class="sidebar-skills">
          <li v-for="skill in skills" :key="skill">{{ skill }}</li>
        </ul>
      </section>
      <section aria-labelledby="sidebar-languages-title">
        <h3 id="sidebar-languages-title">Idiomas</h3>
        <div class="sidebar-languages">
          <div v-for="language in languages" :key="language.name" class="sidebar-language">
            <strong>{{ language.name }}</strong>
            <span>{{ language.level }}</span>
          </div>
        </div>
      </section>
    </div>
  </section>
</template>

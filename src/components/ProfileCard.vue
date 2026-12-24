<script setup>
defineProps({
  name: { type: String, required: true },
  role: { type: String, required: true },
  location: { type: String, required: true },
  skills: { type: Array, required: true },
  languages: { type: Array, required: true },
  education: { type: Array, required: true },
  courses: { type: Array, required: true },
  photo: { type: String, required: true },
  locale: { type: String, default: 'pt' },
})
</script>

<template>
  <section class="profile-card" :aria-label="locale === 'pt' ? 'Resumo profissional' : 'Professional summary'">
    <img class="profile-photo" :src="photo" :alt="`${locale === 'pt' ? 'Retrato de' : 'Portrait of'} ${name}`" />
    <h2 class="sidebar-name">{{ name }}</h2>
    <p class="sidebar-role">{{ role }}</p>
    <p class="sidebar-location">{{ location }}</p>
    <div class="sidebar-details">
      <section aria-labelledby="sidebar-skills-title">
        <h3 id="sidebar-skills-title">{{ locale === 'pt' ? 'O que sei fazer' : 'What I do' }}</h3>
        <ul class="sidebar-skills">
          <li v-for="skill in skills" :key="skill">{{ skill }}</li>
        </ul>
      </section>
      <section aria-labelledby="sidebar-languages-title">
        <h3 id="sidebar-languages-title">{{ locale === 'pt' ? 'Idiomas' : 'Languages' }}</h3>
        <div class="sidebar-languages">
          <div v-for="language in languages" :key="language.name" class="sidebar-language">
            <strong>{{ language.name }}</strong>
            <span>{{ language.level }}</span>
          </div>
        </div>
      </section>
      <section aria-labelledby="sidebar-education-title">
        <h3 id="sidebar-education-title">{{ locale === 'pt' ? 'Formação' : 'Education' }}</h3>
        <div class="sidebar-education">
          <div v-for="item in education" :key="`${item.title}-${item.period}`" class="sidebar-education-item">
            <strong>{{ item.title }}</strong>
            <span>{{ item.institution }} · {{ item.period }}</span>
          </div>
        </div>
      </section>
      <section aria-labelledby="sidebar-courses-title">
        <h3 id="sidebar-courses-title">{{ locale === 'pt' ? 'Cursos' : 'Courses' }}</h3>
        <div class="sidebar-courses">
          <div v-for="course in courses" :key="course.title" class="sidebar-course">
            <strong>{{ course.title }}</strong>
            <span>{{ course.institution }} · {{ course.period }}</span>
            <div v-if="course.certificates" class="sidebar-course-links">
              <a
                v-for="(certificate, index) in course.certificates"
                :key="certificate"
                :href="certificate"
                target="_blank"
                rel="noopener"
              >
                {{ course.certificates.length > 1 ? `${locale === 'pt' ? 'Certificado' : 'Certificate'} ${index + 1}` : (locale === 'pt' ? 'Certificado' : 'Certificate') }}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  </section>
</template>

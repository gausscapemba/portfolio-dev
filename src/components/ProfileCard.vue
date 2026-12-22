<script setup>
defineProps({
  location: { type: String, required: true },
  education: { type: String, required: true },
  photo: { type: String, required: true },
})
</script>

<template>
  <aside class="profile-card" aria-label="Resumo profissional">
    <p class="infobox-title">Gauss de Sousa Capemba</p>
    <img class="infobox-photo" :src="photo" alt="Retrato de Gauss de Sousa Capemba" />
    <p class="infobox-caption">Full Stack Developer</p>
    <table>
      <tbody>
        <tr><th>Ocupação</th><td>Programador Full Stack</td></tr>
        <tr><th>Localização</th><td>{{ location }}</td></tr>
        <tr><th>Formação</th><td>{{ education }}</td></tr>
        <tr><th>Especialidades</th><td>Backend e APIs<br />Frontend<br />Dados</td></tr>
      </tbody>
    </table>
  </aside>
</template>

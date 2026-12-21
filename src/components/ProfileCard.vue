<script setup>
import UiIcon from './UiIcon.vue'

defineProps({
  location: { type: String, required: true },
  education: { type: String, required: true },
})
</script>

<template>
  <aside class="profile-card" aria-label="Resumo profissional">
    <div class="profile-card-top">
      <span class="profile-location"><span aria-hidden="true"></span>{{ location }}</span>
      <span class="profile-initials" aria-hidden="true">GC</span>
    </div>
    <p class="card-kicker">O meu foco</p>
    <h2>Do backend à interface.</h2>
    <div class="profile-highlights">
      <span><UiIcon name="server" /> APIs</span>
      <span><UiIcon name="database" /> Dados</span>
      <span><UiIcon name="check" /> Qualidade</span>
    </div>
    <div class="profile-facts">
      <div><span>Formação</span><strong>{{ education }}</strong></div>
    </div>
  </aside>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  name: { type: String, required: true },
  size: { type: [Number, String], default: 18 },
})

const slugs = {
  'Node.js': 'nodedotjs',
  Express: 'express',
  Laravel: 'laravel',
  JWT: 'jsonwebtokens',
  'Vue.js': 'vuedotjs',
  HTML5: 'html5',
  CSS3: 'css',
  JavaScript: 'javascript',
  PHP: 'php',
  Python: 'python',
  'AngularJS*': 'angular',
  AngularJS: 'angular',
  MySQL: 'mysql',
  MariaDB: 'mariadb',
  PostgreSQL: 'postgresql',
  Git: 'git',
  Docker: 'docker',
  Postman: 'postman',
  Jira: 'jira',
  Render: 'render',
  Vercel: 'vercel',
  n8n: 'n8n',
  Codex: '',
  Claude: 'anthropic',
  ChatGPT: '',
  'REST': 'openapiinitiative',
}

const slug = computed(() => slugs[props.name])
const src = computed(() => slug.value ? `https://cdn.simpleicons.org/${slug.value}` : '')
</script>

<template>
  <img
    v-if="src"
    class="tech-icon"
    :src="src"
    :alt="`${name} logo`"
    :style="{ width: `${size}px`, height: `${size}px` }"
    loading="lazy"
  />
</template>

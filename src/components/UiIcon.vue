<script setup>
import { computed } from 'vue'

const props = defineProps({
  name: { type: String, required: true },
})

// GC Icons: proprietary 24px outline family used by this portfolio.
const iconPaths = {
  briefcase: [
    'M4 8.5h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2Z',
    'M9 8.5V5h6v3.5',
    'M2 13h20',
    'M10 13v3h4v-3',
  ],
  check: [
    'M20.5 5.5 9.5 18l-6-6',
    'M4 3.5h16v17H4z',
  ],
  cloud: [
    'M7 18.5h11a4 4 0 0 0 .7-7.9A6.5 6.5 0 0 0 6.2 8.8 4.9 4.9 0 0 0 7 18.5Z',
  ],
  code: [
    'm8.5 6-5.5 6 5.5 6',
    'm15.5 6 5.5 6-5.5 6',
    'm14 4-4 16',
  ],
  database: [
    'M4 6c0-2 3.6-3.5 8-3.5S20 4 20 6s-3.6 3.5-8 3.5S4 8 4 6Z',
    'M4 6v12c0 2 3.6 3.5 8 3.5s8-1.5 8-3.5V6',
    'M4 12c0 2 3.6 3.5 8 3.5s8-1.5 8-3.5',
  ],
  globe: [
    'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z',
    'M3.5 12h17',
    'M12 3c2.2 2.4 3.2 5.4 3.2 9S14.2 18.6 12 21c-2.2-2.4-3.2-5.4-3.2-9S9.8 5.4 12 3Z',
  ],
  layout: [
    'M3 3h18v18H3z',
    'M3 9h18',
    'M9 9v12',
  ],
  linkedin: [
    'M5 9v11',
    'M5 5.5v.1',
    'M10 20V9h4v2.1c1-1.5 2.4-2.4 4.4-2.4 2.2 0 3.6 1.5 3.6 4.3v7',
  ],
  message: [
    'M4 5h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-9l-5.5 3v-3H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z',
    'M7 11h10',
  ],
  route: [
    'M6 5.5h8.5A3.5 3.5 0 0 1 18 9v6',
    'M18 15l-3 3',
    'M18 15l3 3',
    'M3 5.5a3 3 0 1 0 6 0 3 3 0 0 0-6 0Z',
  ],
  server: [
    'M3 4h18v6H3z',
    'M3 14h18v6H3z',
    'M7 7h.1',
    'M7 17h.1',
  ],
  sparkles: [
    'M12 2.5 14.2 9l6.3 2.2-6.3 2.2L12 20l-2.2-6.6L3.5 11.2l6.3-2.2L12 2.5Z',
    'M19 2.5v4',
    'M17 4.5h4',
  ],
  school: [
    'm2.5 9 9.5-5 9.5 5-9.5 5-9.5-5Z',
    'M7 11.5V17c2.8 2.2 7.2 2.2 10 0v-5.5',
    'M21.5 9v6',
  ],
  users: [
    'M9 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z',
    'M2.5 20v-1.5A5.5 5.5 0 0 1 8 13h2a5.5 5.5 0 0 1 5.5 5.5V20',
    'M16.5 5.5a3.5 3.5 0 0 1 0 6.8',
    'M18 13.5a5 5 0 0 1 3.5 4.8V20',
  ],
  'arrow-up-right': [
    'M5 19 19 5',
    'M8 5h11v11',
  ],
  download: [
    'M12 3v13',
    'm6.5 10.5 5.5 5.5 5.5-5.5',
    'M4 21h16',
  ],
  eye: [
    'M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z',
    'M15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0Z',
  ],
  mail: [
    'M3 5h18v14H3z',
    'm3.5 6 8.5 7 8.5-7',
  ],
  phone: [
    'M7.2 3.5 4 4.8c-.8.3-1.2 1.1-1 1.9 1.7 7.1 7.1 12.5 14.3 14.3.8.2 1.6-.2 1.9-1l1.3-3.2-5-2-1.8 2.1a15.2 15.2 0 0 1-6-6l2.1-1.8-2-5Z',
  ],
}

const paths = computed(() => iconPaths[props.name] ?? iconPaths.sparkles)
</script>

<template>
  <svg
    aria-hidden="true"
    focusable="false"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.65"
    stroke-linecap="round"
    stroke-linejoin="round"
  >
    <path v-for="(path, index) in paths" :key="index" :d="path" />
  </svg>
</template>

<script setup>
import { computed, ref } from 'vue'
import { portfolio } from './data/portfolio.js'
import profilePhoto from '../foto.png'
import FeatureCard from './components/FeatureCard.vue'
import ProjectCard from './components/ProjectCard.vue'
import SectionHeading from './components/SectionHeading.vue'
import SiteHeader from './components/SiteHeader.vue'
import ExperienceItem from './components/ExperienceItem.vue'
import UiIcon from './components/UiIcon.vue'

const props = defineProps({
  initialLocale: { type: String, default: '' },
})

let savedLocale = null
try {
  savedLocale = props.initialLocale || (typeof localStorage !== 'undefined' ? localStorage.getItem('portfolio-locale') : null)
} catch {
  savedLocale = null
}
const locale = ref(savedLocale === 'en' ? 'en' : 'pt')
if (typeof document !== 'undefined') document.documentElement.lang = locale.value
const content = computed(() => portfolio[locale.value])
const ui = computed(() => content.value.ui)
const whatsappUrl = computed(() => `https://wa.me/${portfolio.shared.phone.replace(/\D/g, '')}`)
const navigationLinks = computed(() => [
  { label: ui.value.projectsNav, href: '#projectos' },
  { label: ui.value.servicesNav, href: '#oferta' },
  { label: ui.value.aboutNav, href: '#sobre' },
  { label: ui.value.contactNav, href: whatsappUrl.value },
])

function setLocale(nextLocale) {
  locale.value = nextLocale
  localStorage.setItem('portfolio-locale', nextLocale)
  document.documentElement.lang = nextLocale
}
</script>

<template>
  <div class="site-shell">
    <header class="topbar">
      <div class="container topbar-inner">
        <a class="topbar-brand" href="#inicio" aria-label="Gauss Capemba">
          <span class="topbar-mark">GC</span>
          <span>
            <strong>{{ portfolio.shared.name }}</strong>
            <small>{{ content.location }}</small>
          </span>
        </a>
        <SiteHeader :links="navigationLinks" :locale="locale" />
        <div class="topbar-actions">
          <div class="language-switcher" role="group" :aria-label="locale === 'pt' ? 'Idioma' : 'Language'">
            <button type="button" :class="{ active: locale === 'pt' }" :aria-pressed="locale === 'pt'" @click="setLocale('pt')">PT</button>
            <button type="button" :class="{ active: locale === 'en' }" :aria-pressed="locale === 'en'" @click="setLocale('en')">EN</button>
          </div>
          <a class="topbar-contact" :href="whatsappUrl" target="_blank" rel="noopener noreferrer">{{ ui.contact }}</a>
        </div>
      </div>
    </header>

    <main>
      <section id="inicio" class="hero">
        <div class="container hero-grid">
          <div class="hero-copy">
            <span class="availability"><span class="availability-dot" aria-hidden="true"></span>{{ content.availability }}</span>
            <h1>{{ portfolio.shared.name }}</h1>
            <p class="hero-role">{{ content.role }}</p>
            <p class="hero-description">{{ content.introduction }}</p>
            <div class="hero-actions">
              <a class="button button-primary" href="#projectos">{{ ui.projects }}</a>
              <a class="button button-secondary" :href="whatsappUrl" target="_blank" rel="noopener noreferrer">{{ ui.contact }}</a>
              <a class="button button-text" :href="locale === 'pt' ? '/cv-gauss-capemba.pdf' : '/cv-gauss-capemba-en.pdf'" target="_blank" rel="noopener">{{ ui.cv }}</a>
            </div>
          </div>
          <img class="hero-photo" :src="profilePhoto" :alt="`${locale === 'pt' ? 'Retrato de' : 'Portrait of'} ${portfolio.shared.name}`" />
        </div>
      </section>

      <section id="projectos" class="section">
        <div class="container">
          <SectionHeading :eyebrow="ui.projectsEyebrow" :title="ui.projectsTitle" />
          <div class="projects-grid">
            <ProjectCard v-for="project in content.projects" :key="project.name" :project="project" :locale="locale" />
          </div>
        </div>
      </section>

      <section id="oferta" class="section section-muted">
        <div class="container">
          <SectionHeading :eyebrow="ui.servicesEyebrow" :title="ui.servicesTitle" />
          <div class="offerings-grid">
            <FeatureCard v-for="(item, index) in content.offerings" :key="item.title" :item="item" :tone="index" />
          </div>
        </div>
      </section>

      <section id="sobre" class="section">
        <div class="container about-grid">
          <SectionHeading eyebrow="" :title="ui.aboutNav" />
          <p class="about-copy">{{ content.profile }}</p>
        </div>
      </section>

      <section id="experiencia" class="section experience-section">
        <div class="container">
          <SectionHeading :eyebrow="ui.experienceEyebrow" :title="ui.experienceTitle" />
          <div class="experience-list">
            <ExperienceItem v-for="item in content.experience" :key="item.company" :item="item" />
          </div>
        </div>
      </section>

      <section id="contacto" class="contact-section section">
        <div class="container contact-panel">
          <div class="contact-content">
            <p class="eyebrow">{{ ui.contactEyebrow }}</p>
            <h2>{{ ui.contactTitle }}</h2>
            <p>{{ ui.contactDescription }}</p>
          </div>
          <div class="contact-actions">
            <a class="contact-action contact-action-primary" :href="whatsappUrl" target="_blank" rel="noopener noreferrer">
              <UiIcon name="whatsapp" />
              <span><strong>WhatsApp</strong><small>{{ portfolio.shared.phone }}</small></span>
            </a>
            <a class="contact-action" :href="portfolio.shared.linkedinUrl" target="_blank" rel="noopener noreferrer">
              <UiIcon name="linkedin" />
              <span><strong>LinkedIn</strong><small>{{ portfolio.shared.name }}</small></span>
            </a>
            <a class="contact-action" :href="portfolio.shared.githubUrl" target="_blank" rel="noopener noreferrer">
              <UiIcon name="github" />
              <span><strong>GitHub</strong><small>{{ portfolio.shared.githubUrl.replace('https://github.com/', '') }}</small></span>
            </a>
          </div>
        </div>
      </section>
    </main>

    <footer class="site-footer">
      <div class="container footer-content">
        <span>{{ portfolio.shared.name }}</span>
        <a href="#inicio">{{ ui.backToTop }}</a>
      </div>
    </footer>
  </div>
</template>

<style>
@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600&family=Overpass:wght@400;500;600;700&family=Reddit+Mono:wght@400;500&display=swap');

:root {
  font-family: 'Overpass', sans-serif;
  color: #0B1D3A;
  background: #fff;
  font-synthesis: none;
  text-rendering: optimizeLegibility;
  --primary: #0B1D3A;
  --neutral: #E5E5E5;
  --sky: #87CEEB;
  --ink: var(--primary);
  --navy: var(--primary);
  --muted: color-mix(in srgb, var(--primary) 72%, white);
  --gold: var(--sky);
  --sand: var(--neutral);
  --line: var(--neutral);
  --soft: var(--neutral);
  --blue: var(--primary);
  --teal: var(--sky);
  --orange: var(--primary);
  --violet: var(--primary);
  --page-width: 1120px;
}

* { box-sizing: border-box; }
html { scroll-behavior: smooth; scroll-padding-top: 82px; }
body { margin: 0; }
a { color: inherit; }
button { font: inherit; }
.container { width: min(var(--page-width), calc(100% - 48px)); margin: 0 auto; }
.site-header { position: sticky; z-index: 10; top: 0; color: white; background: var(--ink); border-bottom: 1px solid var(--navy); }
.header-content { min-height: 68px; display: flex; align-items: center; justify-content: space-between; gap: 24px; }
.brand { display: inline-flex; align-items: center; gap: 10px; text-decoration: none; font-family: Alata, sans-serif; font-size: 17px; white-space: nowrap; }
.brand-mark { width: 10px; height: 10px; background: var(--gold); border-radius: 50%; }
.navigation { display: flex; align-items: center; gap: 26px; }
.navigation a { color: #fff; font-size: 14px; font-weight: 600; text-decoration: none; transition: color .15s ease; }
.navigation a:hover, .navigation a:focus-visible { color: var(--gold); }
.menu-toggle { display: none; }
.section { padding: 88px 0; }
.hero { padding: 90px 0; background: linear-gradient(115deg, #f2efe8 0%, #fff 52%, #f7f0eb 100%); }
.hero-grid { display: grid; grid-template-columns: minmax(0, 1.35fr) minmax(300px, .75fr); gap: 84px; align-items: center; }
.eyebrow, .card-kicker, .experience-company { margin: 0; color: var(--navy); font-family: 'Spline Sans Mono', monospace; font-size: 12px; font-weight: 500; letter-spacing: .09em; text-transform: uppercase; }
.eyebrow { display: flex; align-items: center; gap: 10px; }
.eyebrow-line { width: 24px; height: 2px; background: var(--gold); }
h1, h2, h3, p { margin-top: 0; }
.hero h1 { max-width: 690px; margin: 24px 0 8px; font-family: Alata, sans-serif; font-size: 58px; font-weight: 400; letter-spacing: -.035em; line-height: 1.08; white-space: nowrap; }
.hero-role { margin: 0; color: var(--muted); font-size: 18px; }
.hero-role span { color: var(--gold); }
.hero-description { max-width: 650px; margin: 25px 0 0; color: var(--muted); font-size: 18px; line-height: 1.7; }
.hero-actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 30px; }
.button { display: inline-flex; min-height: 46px; align-items: center; justify-content: center; gap: 12px; padding: 0 18px; border: 1px solid transparent; border-radius: 5px; font-size: 14px; font-weight: 600; text-decoration: none; transition: background .15s ease, color .15s ease, border-color .15s ease; }
.button-primary { color: #fff; background: var(--ink); }
.button-primary:hover { background: var(--navy); }
.button-secondary { color: var(--ink); background: white; border-color: var(--line); }
.button-secondary:hover { background: var(--soft); }
.profile-card { padding: 26px; border: 1px solid #e2dbd1; border-radius: 12px; background: linear-gradient(145deg, #fff 48%, #f2efe8 100%); box-shadow: 0 16px 45px rgb(11 19 32 / 8%); }
.profile-card-top { display: flex; align-items: center; justify-content: space-between; }
.profile-location { display: inline-flex; align-items: center; gap: 7px; color: var(--muted); font-size: 12px; font-weight: 600; }
.profile-location span { width: 7px; height: 7px; border-radius: 50%; background: var(--gold); }
.profile-initials { display: grid; width: 46px; height: 46px; place-items: center; border-radius: 15px; color: white; background: linear-gradient(145deg, var(--navy), var(--orange)); font-family: Alata, sans-serif; font-size: 16px; }
.card-kicker { margin: 26px 0 9px; }
.profile-card h2 { margin: 0; font-family: Alata, sans-serif; font-size: 27px; font-weight: 400; line-height: 1.25; }
.profile-highlights { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 20px; }
.profile-highlights span { display: inline-flex; align-items: center; gap: 7px; padding: 8px 10px; border-radius: 6px; color: var(--navy); background: #edf0f5; font-size: 12px; font-weight: 600; }
.profile-highlights span:nth-child(2) { color: var(--navy); background: color-mix(in srgb, var(--sand) 24%, white); }
.profile-highlights span:nth-child(3) { color: var(--orange); background: #f6ebe5; }
.profile-highlights svg { width: 15px; height: 15px; }
.profile-facts { display: grid; gap: 14px; margin-top: 24px; padding-top: 19px; border-top: 1px solid var(--line); }
.profile-facts div { display: flex; flex-direction: column; gap: 4px; }
.profile-facts span { color: #757779; font-size: 12px; }
.profile-facts strong { font-size: 14px; font-weight: 600; }
.section-muted { background: var(--soft); border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); }
.about-grid { display: grid; grid-template-columns: .8fr 1.2fr; gap: 60px; }
.about-profile { display: flex; align-items: flex-start; gap: 24px; }
.about-photo-card { width: 174px; flex: 0 0 auto; margin: 0; padding: 8px; border: 1px solid var(--line); background: white; text-align: center; }
.about-photo-card img { display: block; width: 100%; height: 190px; object-fit: cover; object-position: center 35%; }
.about-photo-card figcaption { padding-top: 8px; color: var(--muted); font-size: 12px; line-height: 1.4; }
.section-heading h2, .contact-content h2 { margin: 12px 0 0; font-family: Alata, sans-serif; font-size: 42px; font-weight: 400; letter-spacing: -.02em; }
.about-copy p { margin-bottom: 17px; color: var(--muted); font-size: 17px; line-height: 1.75; }
.text-link { display: inline-flex; gap: 10px; margin-top: 5px; color: var(--ink); font-size: 14px; font-weight: 600; text-decoration-color: var(--gold); text-underline-offset: 5px; }
.section-heading-wide { display: flex; align-items: end; justify-content: space-between; gap: 24px; margin-bottom: 34px; }
.section-heading-wide > p { max-width: 290px; margin: 0 0 4px; color: var(--muted); font-size: 14px; line-height: 1.55; }
.skills-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
.skill-card { min-height: 158px; padding: 19px; border: 1px solid var(--line); border-top: 3px solid var(--tone-color); border-radius: 9px; background: linear-gradient(145deg, #fff 58%, var(--tone-bg)); transition: transform .18s ease, box-shadow .18s ease; }
.skill-card:hover { transform: translateY(-3px); box-shadow: 0 12px 28px rgb(41 46 52 / 8%); }
.tone-0 { --tone-color: var(--blue); --tone-bg: #edf0f5; }
.tone-1 { --tone-color: var(--orange); --tone-bg: #f6ebe5; }
.tone-2 { --tone-color: #655545; --tone-bg: color-mix(in srgb, var(--sand) 24%, white); }
.tone-3 { --tone-color: var(--navy); --tone-bg: var(--soft); }
.icon-box { display: inline-grid; width: 42px; height: 42px; flex: 0 0 auto; place-items: center; border-radius: 12px; color: var(--tone-color, var(--blue)); background: var(--tone-bg, #eef1ff); }
.icon-box svg { width: 21px; height: 21px; }
.skill-card h3 { margin: 13px 0 12px; font-size: 15px; font-weight: 700; }
.skill-tags { display: flex; flex-wrap: wrap; gap: 7px; }
.skill-tags span { display: inline-flex; padding: 5px 8px; border: 1px solid color-mix(in srgb, var(--tone-color, var(--blue)) 18%, white); border-radius: 5px; color: #42474e; background: color-mix(in srgb, var(--tone-color, var(--blue)) 6%, white); font-family: 'Spline Sans Mono', monospace; font-size: 10px; line-height: 1.3; }
.skill-tags span { align-items: center; gap: 5px; }
.tech-icon { display: inline-block; flex: 0 0 auto; object-fit: contain; }
.inline-tech { display: inline-flex; align-items: center; gap: 3px; margin: 0 2px; white-space: nowrap; }
.skills-note { margin: 13px 0 0; color: var(--muted); font-size: 11px; }
.experience-list { border-top: 1px solid var(--line); }
.experience-item { display: grid; grid-template-columns: 220px 1fr; gap: 40px; padding: 28px 0; border-bottom: 1px solid var(--line); }
.experience-date { padding-top: 3px; color: var(--muted); font-family: 'Spline Sans Mono', monospace; font-size: 12px; }
.experience-company { display: flex; align-items: center; gap: 9px; margin-bottom: 8px; }
.experience-icon { display: inline-grid; width: 28px; height: 28px; place-items: center; border-radius: 8px; color: var(--blue); background: #edf0f5; }
.experience-icon svg { width: 15px; height: 15px; }
.experience-content h3 { margin: 0 0 5px; font-family: Alata, sans-serif; font-size: 22px; font-weight: 400; }
.previous-role { margin: 0; color: var(--muted); font-size: 13px; }
.experience-content ul { display: grid; gap: 8px; margin: 16px 0 0; padding-left: 18px; color: var(--muted); font-size: 14px; line-height: 1.6; }
.project-card { display: grid; grid-template-columns: minmax(0, 1fr); align-items: start; gap: 24px; padding: 25px 0; border-top: 1px solid var(--line); }
.project-card:last-child { border-bottom: 1px solid var(--line); }
.project-card-linkable { grid-template-columns: minmax(0, 1fr) 48px; }
.project-details .card-kicker { margin: 0 0 9px; }
.project-details h3 { margin: 0 0 9px; font-family: Alata, sans-serif; font-size: 26px; font-weight: 400; }
.project-details > p:not(.card-kicker) { max-width: 600px; margin: 0; color: var(--muted); font-size: 14px; line-height: 1.6; }
.project-link { display: grid; width: 42px; height: 42px; place-items: center; border: 1px solid color-mix(in srgb, var(--sand) 60%, white); border-radius: 13px; color: var(--orange); background: white; text-decoration: none; transition: color .15s ease, background .15s ease; }
.project-link svg { width: 19px; height: 19px; }
.project-link:hover { color: var(--ink); }
.process-grid, .offerings-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 48px; border-top: 1px solid var(--line); }
.feature-card { display: grid; grid-template-columns: 38px minmax(0, 1fr); align-content: start; column-gap: 12px; min-height: 0; padding: 22px 0; border: 0; border-bottom: 1px solid var(--line); border-radius: 0; background: transparent; }
.feature-card .icon-box { grid-row: span 2; width: 34px; height: 34px; border-radius: 50%; }
.feature-card h3 { margin: 0 0 6px; font-family: Alata, sans-serif; font-size: 18px; font-weight: 400; }
.feature-card p { max-width: 470px; margin: 0; color: var(--muted); font-size: 13px; line-height: 1.5; }
.icon-box-small { width: 30px; height: 30px; margin-right: 7px; border-radius: 9px; }
.icon-box-small svg { width: 16px; height: 16px; }
.details-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
.detail-card { min-height: 170px; padding: 24px; border: 1px solid var(--line); border-radius: 7px; background: #fff; }
.detail-card h2 { margin: 17px 0 6px; font-family: Alata, sans-serif; font-size: 21px; font-weight: 400; }
.detail-card > p:last-child { margin: 0; color: var(--muted); font-size: 14px; }
.detail-card > p span { color: var(--gold); }
.language-row { display: flex; justify-content: space-between; padding: 13px 0 0; font-size: 14px; }
.language-row span { color: var(--muted); }
.contact-section { color: white; background: linear-gradient(115deg, var(--navy), var(--ink) 68%); text-align: center; }
.contact-content { display: flex; flex-direction: column; align-items: center; }
.contact-content .eyebrow { color: var(--sand); }
.contact-content h2 { margin-top: 14px; font-size: 52px; }
.contact-content > p:not(.eyebrow) { margin: 12px 0 23px; color: #d3d5d7; font-size: 15px; }
.contact-content .button-primary { color: var(--ink); background: var(--gold); }
.contact-content .button-primary:hover { background: #fff18a; }
.contact-links { display: flex; flex-wrap: wrap; gap: 22px; margin-top: 22px; }
.contact-links a { display: inline-flex; align-items: center; gap: 8px; color: #e1e2e4; font-size: 13px; text-decoration: none; }
.contact-links svg { width: 16px; height: 16px; color: var(--teal); }
.contact-links a:hover { color: var(--gold); }
.site-footer { color: white; background: var(--ink); border-top: 1px solid var(--navy); }
.footer-content { display: flex; align-items: center; justify-content: flex-end; gap: 20px; min-height: 88px; }
.footer-content strong { font-family: Alata, sans-serif; font-size: 15px; font-weight: 400; }
.footer-content p { margin: 4px 0 0; color: #d3d5d7; font-size: 12px; }
.footer-content > a { display: inline-flex; align-items: center; gap: 5px; color: var(--teal); font-size: 13px; text-decoration: none; }
.footer-content > a svg { width: 15px; height: 15px; }

main { background: #fff; }
.language-switcher { display: grid; gap: 7px; margin-bottom: 22px; }
.language-label { color: var(--muted); font-family: 'Reddit Mono', monospace; font-size: 10px; font-weight: 500; letter-spacing: .08em; text-transform: uppercase; }
.language-options { display: grid; grid-template-columns: 1fr 1fr; gap: 3px; padding: 3px; border: 1px solid var(--line); border-radius: 9px; background: #f7f7f7; }
.language-switcher button { min-height: 34px; border: 0; border-radius: 6px; color: var(--muted); background: transparent; cursor: pointer; font-size: 12px; font-weight: 700; }
.language-switcher button.active { color: #fff; background: var(--primary); }
.container { width: min(var(--page-width), calc(100% - 48px)); }
.site-header { position: sticky; z-index: 20; top: 0; color: var(--ink); background: #fff; border-bottom: 1px solid var(--line); }
.header-content { min-height: 72px; display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 24px; }
.brand { display: inline-flex; align-items: center; gap: 9px; color: var(--ink); font-family: 'Overpass', sans-serif; font-size: 15px; text-decoration: none; white-space: nowrap; }
.brand-mark { display: grid; width: 36px; height: 36px; place-items: center; border-radius: 9px; color: #fff; background: var(--primary); font-family: 'Fraunces', serif; font-size: 17px; }
.brand-text { display: flex; flex-direction: column; line-height: 1.15; }
.brand-text strong { font-size: 15px; font-weight: 600; }
.brand-text small { margin-top: 3px; color: var(--muted); font-family: 'Reddit Mono', monospace; font-size: 10px; letter-spacing: .02em; }
.navigation { display: flex; align-items: center; justify-content: center; gap: 25px; }
.navigation a { color: var(--muted); font-size: 13px; font-weight: 600; text-decoration: none; transition: color .15s ease; }
.navigation a:hover, .navigation a:focus-visible { color: var(--primary); }
.header-contact { display: inline-flex; min-height: 42px; align-items: center; justify-content: center; padding: 0 17px; border-radius: 9px; color: #fff; background: var(--primary); font-size: 14px; font-weight: 700; text-decoration: none; transition: color .15s ease, background .15s ease; }
.header-contact:hover { color: var(--primary); background: var(--sky); }
.menu-toggle { display: none; }

.section { padding: 64px 0; }
.hero { padding: 48px 0 64px; background: #fff; border-bottom: 1px solid var(--line); }
.hero-grid { display: grid; grid-template-columns: minmax(0, 7fr) minmax(360px, 5fr); gap: 48px; align-items: start; }
.hero-copy { display: flex; flex-direction: column; align-items: flex-start; }
.hero-status { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; }
.location-chip { padding: 6px 12px; border-radius: 999px; color: var(--primary); background: var(--sky); font-size: 12px; font-weight: 600; }
.availability { display: inline-flex; align-items: center; gap: 8px; padding: 7px 12px; border-radius: 999px; color: var(--primary); background: var(--neutral); font-family: 'Reddit Mono', monospace; font-size: 11px; }
.availability-dot { width: 7px; height: 7px; flex: 0 0 auto; border-radius: 50%; background: var(--sky); }
.hero h1 { max-width: 650px; margin: 24px 0 0; color: var(--ink); font-family: 'Fraunces', Georgia, serif; font-size: 58px; font-weight: 600; letter-spacing: -.035em; line-height: 1.08; white-space: normal; }
.hero-description { max-width: 640px; margin: 22px 0 0; color: var(--muted); font-size: 18px; line-height: 1.6; }
.hero-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; margin-top: 28px; }
.button { display: inline-flex; min-height: 46px; align-items: center; justify-content: center; gap: 9px; padding: 0 18px; border: 1px solid transparent; border-radius: 9px; font-size: 14px; font-weight: 700; text-decoration: none; transition: color .15s ease, background .15s ease, border-color .15s ease; }
.button svg { width: 17px; height: 17px; }
.button-primary { color: #fff; background: var(--primary); }
.button-primary:hover { color: var(--primary); background: var(--sky); }
.button-secondary { color: var(--ink); background: #fff; border-color: var(--line); }
.button-secondary:hover { background: var(--soft); }
.button-cv { color: var(--primary); border-color: transparent; }
.button-cv:hover { border-color: var(--line); }
.hero-quick-links { display: flex; flex-wrap: wrap; gap: 10px 24px; width: 100%; margin-top: 24px; padding-top: 20px; border-top: 1px solid var(--line); }
.hero-quick-links a { color: var(--ink); font-size: 13px; font-weight: 600; text-decoration: none; }
.hero-quick-links a:hover { color: var(--primary); }

.profile-card { min-width: 0; padding: 16px; border: 1px solid var(--line); border-radius: 17px; background: #fff; box-shadow: none; }
.profile-photo { display: block; width: 100%; height: 320px; border-radius: 12px; background: var(--soft); object-fit: cover; object-position: center 24%; }
.profile-facts { display: grid; gap: 0; margin-top: 12px; padding: 0 4px 2px; border: 0; }
.profile-facts div { display: flex; align-items: baseline; justify-content: space-between; gap: 14px; padding: 10px 0; border-bottom: 1px solid var(--line); }
.profile-facts div:last-child { border-bottom: 0; }
.profile-facts span { color: var(--muted); font-size: 11px; }
.profile-facts strong { color: var(--ink); font-size: 13px; font-weight: 600; text-align: right; }

.section-muted { background: #fff; border-top: 0; border-bottom: 1px solid var(--line); }
.about-grid { display: grid; grid-template-columns: minmax(0, 4fr) minmax(0, 8fr); gap: 32px; }
.about-profile { display: block; }
.about-copy p { margin-bottom: 17px; color: var(--ink); font-size: 17px; line-height: 1.65; }
.about-copy p + p { color: var(--muted); font-size: 15px; }
.text-link { display: inline-flex; gap: 8px; margin-top: 2px; color: var(--primary); font-size: 14px; font-weight: 700; text-underline-offset: 4px; }
.section-heading h2, .contact-content h2 { margin: 0; color: var(--ink); font-family: 'Fraunces', Georgia, serif; font-size: 36px; font-weight: 600; letter-spacing: -.02em; line-height: 1.15; }
.eyebrow { margin-bottom: 8px; color: var(--primary); font-family: 'Reddit Mono', monospace; font-size: 11px; font-weight: 500; letter-spacing: .05em; text-transform: uppercase; }
.eyebrow:empty { display: none; }
.eyebrow-line { display: none; }
.section-heading-wide { display: grid; grid-template-columns: minmax(0, 1fr) minmax(280px, 460px); align-items: start; gap: 48px; margin-bottom: 28px; }
.section-heading-wide > p { max-width: 460px; margin: 8px 0 0; color: var(--muted); font-size: 14px; line-height: 1.5; }

.skills-section .container, .experience-section .container { display: grid; grid-template-columns: minmax(0, 4fr) minmax(0, 8fr); align-items: start; gap: 24px 32px; }
.skills-section .section-heading-wide, .experience-section .section-heading-wide { display: block; margin: 0; }
.skills-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
.skill-card { min-height: 236px; padding: 22px; border: 1px solid var(--line); border-top: 1px solid var(--line); border-radius: 16px; background: var(--soft); transition: transform .18s ease, box-shadow .18s ease; }
.skill-card:hover { transform: translateY(-2px); box-shadow: 0 10px 24px rgb(31 26 24 / 7%); }
.tone-0, .tone-1, .tone-2, .tone-3 { --tone-color: var(--primary); --tone-bg: var(--neutral); }
.icon-box { display: inline-grid; width: 34px; height: 34px; flex: 0 0 auto; place-items: center; border-radius: 9px; color: var(--primary); background: var(--sky); }
.skill-card > .icon-box { display: grid; margin-inline: auto; }
.icon-box svg { width: 18px; height: 18px; }
.skill-card h3 { margin: 14px 0 10px; color: var(--ink); font-size: 16px; font-weight: 700; }
.skill-tags { display: flex; flex-wrap: wrap; gap: 7px; }
.skill-tags span { display: inline-flex; align-items: center; gap: 5px; padding: 5px 8px; border: 1px solid var(--line); border-radius: 8px; color: var(--ink); background: #fff; font-family: 'Reddit Mono', monospace; font-size: 10px; line-height: 1.4; }
.tech-icon { display: inline-block; flex: 0 0 auto; object-fit: contain; }
.inline-tech { display: inline-flex; align-items: center; gap: 3px; margin: 0 2px; white-space: nowrap; }
.skills-note { grid-column: 2; margin: -12px 0 0; color: var(--muted); font-size: 11px; }

.experience-list { display: grid; gap: 16px; border-top: 0; }
.experience-item { display: grid; grid-template-columns: minmax(130px, 1fr) minmax(0, 2fr); gap: 20px; padding: 22px; border: 1px solid var(--line); border-radius: 16px; background: #fff; }
.experience-date { padding-top: 3px; color: var(--primary); font-family: 'Reddit Mono', monospace; font-size: 11px; }
.experience-company { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; color: var(--ink); font-family: 'Overpass', sans-serif; font-size: 15px; font-weight: 700; letter-spacing: 0; text-transform: none; }
.experience-icon { display: none; }
.experience-content h3 { margin: 0 0 5px; color: var(--primary); font-family: 'Overpass', sans-serif; font-size: 15px; font-weight: 700; }
.previous-role { margin: 0; color: var(--muted); font-size: 12px; }
.experience-content ul { display: grid; gap: 8px; margin: 16px 0 0; padding-left: 18px; color: var(--muted); font-size: 14px; line-height: 1.5; }

.projects-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
.project-card { min-height: 210px; display: grid; grid-template-columns: minmax(0, 1fr); align-content: start; gap: 14px; padding: 0 0 22px; overflow: hidden; border: 1px solid var(--line); border-radius: 16px; background: #fff; }
.project-card-linkable { grid-template-columns: minmax(0, 1fr) auto; }
.project-card:last-child { border-bottom: 1px solid var(--line); }
.project-image { grid-column: 1 / -1; width: 100%; height: 170px; object-fit: cover; object-position: top; border-bottom: 1px solid var(--line); }
.project-details, .project-card > .project-link { margin-right: 22px; margin-left: 22px; }
.project-details .card-kicker { display: none; }
.project-details h3 { margin: 0 0 9px; color: var(--ink); font-family: 'Fraunces', Georgia, serif; font-size: 23px; font-weight: 600; line-height: 1.2; }
.project-details > p:not(.card-kicker) { margin: 0; color: var(--muted); font-size: 14px; line-height: 1.55; }
.project-link { display: inline-flex; align-items: center; margin-top: 16px; color: var(--primary); font-size: 13px; font-weight: 700; text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 4px; }
.project-link:hover { color: var(--primary); text-decoration-thickness: 2px; }

.process-grid, .offerings-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; border-top: 0; }
.feature-card { display: flex; min-height: 150px; flex-direction: column; align-items: flex-start; gap: 6px; padding: 22px; border: 1px solid var(--line); border-radius: 16px; background: var(--soft); }
.feature-card .icon-box { width: 32px; height: 32px; align-self: center; margin: 0 auto 3px; border-radius: 9px; }
.feature-card h3 { margin: 0; color: var(--ink); font-family: 'Overpass', sans-serif; font-size: 15px; font-weight: 700; }
.feature-card p { margin: 0; color: var(--muted); font-size: 14px; line-height: 1.5; }
.details-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.detail-card { min-height: 150px; padding: 24px; border: 1px solid var(--line); border-radius: 16px; background: var(--soft); }
.detail-card h2 { margin: 14px 0 6px; color: var(--ink); font-family: 'Fraunces', Georgia, serif; font-size: 21px; font-weight: 600; }
.detail-card > p:last-child { margin: 0; color: var(--muted); font-size: 14px; }
.detail-card > p span { color: var(--primary); }
.language-row { display: flex; justify-content: space-between; gap: 16px; padding: 8px 0 0; font-size: 14px; }
.language-row span { color: var(--muted); }

.contact-section { padding: 64px 0; color: #fff; background: #fff; border-top: 1px solid var(--line); text-align: left; }
.contact-panel { display: grid; grid-template-columns: minmax(0, 1fr) minmax(300px, .8fr); align-items: center; gap: 40px; padding: 42px 48px; border-radius: 16px; color: #fff; background: var(--primary); }
.contact-content { display: flex; flex-direction: column; align-items: flex-start; }
.contact-content .eyebrow { color: var(--sky); }
.contact-content h2 { margin: 0; color: #fff; font-size: 42px; }
.contact-content > p:not(.eyebrow) { max-width: 560px; margin: 14px 0 0; color: #fff; font-size: 16px; line-height: 1.6; }
.contact-links { display: grid; gap: 8px; margin: 0; }
.contact-links a { display: flex; min-height: 48px; align-items: center; gap: 10px; padding: 0 16px; border: 1px solid rgb(255 255 255 / 55%); border-radius: 9px; color: var(--primary); background: var(--sky); font-size: 13px; font-weight: 700; text-decoration: none; }
.contact-links a:hover { background: var(--neutral); }
.contact-links .contact-email { color: var(--ink); background: #fff; }
.contact-links .contact-email:hover { background: var(--soft); }
.contact-links a svg { width: 16px; height: 16px; flex: 0 0 auto; }
.contact-links a svg:last-child { margin-left: auto; }
.site-footer { color: var(--ink); background: var(--soft); border-top: 1px solid var(--line); }
.footer-content { display: flex; min-height: 88px; align-items: center; justify-content: flex-end; gap: 20px; }
.footer-content strong { font-family: 'Overpass', sans-serif; font-size: 14px; font-weight: 700; }
.footer-content p { margin: 4px 0 0; color: var(--muted); font-family: 'Reddit Mono', monospace; font-size: 10px; }
.footer-content > a { display: inline-flex; align-items: center; gap: 6px; padding: 9px 12px; border: 1px solid var(--line); border-radius: 9px; color: var(--ink); background: #fff; font-size: 12px; font-weight: 600; text-decoration: none; }
.footer-content > a svg { width: 15px; height: 15px; }

@media (max-width: 1000px) {
  .header-content { grid-template-columns: 1fr auto; gap: 12px; padding-top: 10px; padding-bottom: 10px; }
  .menu-toggle { display: flex; width: 40px; height: 40px; grid-column: 2; grid-row: 1; flex-direction: column; align-items: center; justify-content: center; gap: 5px; border: 0; border-radius: 9px; color: #fff; background: var(--primary); cursor: pointer; }
  .menu-toggle span { width: 17px; height: 2px; background: currentColor; }
  .navigation { display: none; grid-column: 1 / -1; grid-row: 2; align-items: stretch; flex-direction: column; gap: 0; padding: 4px 0 8px; }
  .navigation.is-open { display: flex; }
  .navigation a { padding: 10px 0; border-top: 1px solid var(--line); }
  .header-contact { display: none; }
  .hero-grid { grid-template-columns: minmax(0, 1fr) minmax(300px, .85fr); gap: 28px; }
}

@media (max-width: 800px) {
  .section { padding: 52px 0; }
  .hero { padding: 42px 0 52px; }
  .hero-grid { grid-template-columns: 1fr; gap: 32px; }
  .profile-card { max-width: 560px; }
  .profile-photo { height: 340px; }
  .skills-section .container, .experience-section .container { grid-template-columns: 1fr; gap: 22px; }
  .skills-note { grid-column: 1; margin-top: -10px; }
  .about-grid { gap: 22px; }
  .section-heading-wide { align-items: flex-start; flex-direction: column; gap: 12px; }
  .contact-panel { gap: 28px; padding: 34px; }
}

@media (max-width: 640px) {
  .container { width: min(100% - 36px, var(--page-width)); }
  .brand-text strong { font-size: 14px; }
  .brand-text small { font-size: 10px; }
  .hero h1 { font-size: 48px; }
  .hero-description { font-size: 16px; }
  .hero-description,
  .about-copy p,
  .section-heading-wide > p,
  .experience-content ul,
  .feature-card p,
  .detail-card > p:last-child,
  .contact-content > p:not(.eyebrow) {
    hyphens: auto;
  }
  .about-copy p { font-size: 16px; line-height: 1.65; }
  .about-copy p + p { font-size: 15px; }
  .section-heading-wide > p,
  .experience-content ul,
  .feature-card p,
  .detail-card > p:last-child { font-size: 15px; }
  .skill-tags span { font-size: 11px; }
  .footer-content p { font-size: 11px; }
  .hero-actions { gap: 8px; }
  .button { min-height: 43px; padding: 0 13px; font-size: 13px; }
  .hero-quick-links { gap: 10px 16px; }
  .hero-quick-links a { font-size: 12px; }
  .profile-card { padding: 12px; }
  .profile-photo { height: 290px; }
  .profile-facts div { align-items: flex-start; flex-direction: column; gap: 4px; }
  .profile-facts strong { text-align: left; }
  .about-grid, .details-grid { grid-template-columns: 1fr; gap: 20px; }
  .skills-grid, .process-grid, .offerings-grid, .projects-grid { grid-template-columns: 1fr; }
  .skill-card { min-height: 0; }
  .experience-item { grid-template-columns: 1fr; gap: 10px; padding: 18px; }
  .project-card { min-height: 0; }
  .contact-panel { grid-template-columns: 1fr; gap: 24px; padding: 28px 22px; }
  .contact-links a { overflow-wrap: anywhere; }
  .footer-content { align-items: flex-start; flex-direction: column; justify-content: center; padding: 18px 0; }
}

.portfolio-layout { position: relative; display: grid; min-height: 100vh; grid-template-columns: 260px minmax(0, 1fr) 178px; }
.portfolio-sidebar { position: sticky; top: 0; display: flex; height: 100vh; flex-direction: column; gap: 22px; align-self: start; overflow-y: auto; padding: 26px 20px; border-right: 1px solid var(--line); background: #fff; }
.portfolio-main { min-width: 0; }
.portfolio-navigation-sidebar { position: sticky; top: 0; display: flex; height: 100vh; flex-direction: column; align-self: start; padding: 26px 12px; border-left: 1px solid var(--line); background: #fff; }
.site-header { position: static; border: 0; background: transparent; }
.profile-card { padding: 0; border: 0; border-radius: 0; background: transparent; box-shadow: none; }
.profile-photo { width: 126px; height: 126px; margin: 0 auto 17px; border-radius: 50%; object-position: center 22%; }
.sidebar-details { display: grid; gap: 20px; margin-top: 18px; padding-top: 18px; border-top: 1px solid var(--line); }
.sidebar-details h3 { margin: 0; color: var(--ink); font-size: 11px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; }
.sidebar-skills { display: grid; gap: 10px; margin: 10px 0 0; padding: 0; list-style: none; }
.sidebar-skills li { color: var(--muted); font-size: 12px; line-height: 1.45; }
.sidebar-languages { display: grid; gap: 8px; margin: 10px 0 0; }
.sidebar-language { display: flex; justify-content: space-between; gap: 8px; font-size: 12px; }
.sidebar-language span { color: var(--muted); text-align: right; }
.sidebar-education { display: grid; gap: 10px; margin: 10px 0 0; }
.sidebar-education-item { display: grid; gap: 3px; font-size: 12px; line-height: 1.35; }
.sidebar-education-item span { color: var(--muted); }
.sidebar-courses { display: grid; gap: 12px; margin: 10px 0 0; }
.sidebar-course { display: grid; gap: 3px; font-size: 12px; line-height: 1.35; }
.sidebar-course span { color: var(--muted); }
.sidebar-course-links { display: flex; flex-wrap: wrap; gap: 8px; }
.sidebar-course-links a { color: var(--primary); font-size: 11px; font-weight: 700; text-decoration-thickness: 1px; text-underline-offset: 3px; }
.sidebar-navigation { position: relative; }
.menu-toggle { display: none; }
.navigation { position: static; display: flex; grid-column: auto; grid-row: auto; align-items: stretch; flex-direction: column; justify-content: flex-start; gap: 3px; padding: 0; }
.navigation a { padding: 9px 11px; border-radius: 8px; color: var(--muted); font-size: 13px; font-weight: 600; text-decoration: none; }
.navigation a:hover, .navigation a:focus-visible { color: var(--primary); background: var(--neutral); }
.sidebar-contact { display: flex; min-height: 44px; align-items: center; justify-content: center; gap: 8px; margin-top: auto; border-radius: 9px; color: #fff; background: var(--primary); font-size: 14px; font-weight: 700; text-decoration: none; }
.sidebar-contact:hover { color: var(--primary); background: var(--sky); }
.hero-grid { display: block; }
.hero { padding-top: 76px; }
.details-grid { grid-template-columns: minmax(0, 620px); }
.project-link { display: inline-flex; width: auto; height: auto; align-items: center; margin-top: 16px; padding: 0; color: var(--primary); font-size: 13px; font-weight: 700; }
.project-link:hover { color: var(--primary); background: transparent; text-decoration: underline; }

@media (max-width: 900px) {
  .portfolio-layout { grid-template-columns: minmax(0, 1fr); }
  .portfolio-sidebar { position: relative; z-index: 30; height: auto; min-height: 68px; gap: 12px; overflow: visible; padding: 9px 70px 14px 18px; border-right: 0; border-bottom: 1px solid var(--line); }
  .portfolio-navigation-sidebar { position: absolute; z-index: 70; top: 12px; right: 14px; width: 44px; height: 44px; padding: 0; border: 0; background: transparent; }
  .portfolio-navigation-sidebar .sidebar-contact { display: none; }
  .portfolio-navigation-sidebar .language-switcher { position: fixed; z-index: 72; top: 12px; right: 70px; margin: 0; }
  .portfolio-navigation-sidebar .language-label { display: none; }
  .portfolio-navigation-sidebar .language-options { width: 92px; background: #fff; box-shadow: 0 4px 16px rgb(11 29 58 / 12%); }
  .profile-card { display: grid; min-width: 0; grid-template-columns: 48px minmax(0, 1fr); align-items: center; column-gap: 10px; }
  .profile-photo { width: 48px; height: 48px; grid-column: 1; grid-row: 1 / span 2; margin: 0; }
  .sidebar-details { grid-template-columns: minmax(0, 1fr) minmax(110px, .6fr); gap: 18px; margin: 0 0 0 58px; padding-top: 12px; }
  .sidebar-navigation { flex: 0 0 auto; }
  .menu-toggle { position: fixed; z-index: 72; top: 12px; right: 14px; display: flex; width: 44px; height: 44px; align-items: center; justify-content: center; border: 0; border-radius: 9px; color: #fff; background: var(--primary); font-size: 12px; font-weight: 700; cursor: pointer; }
  .navigation { position: fixed; z-index: 71; top: 0; right: 0; display: none; width: 280px; height: 100dvh; align-items: stretch; justify-content: flex-start; gap: 0; padding: 74px 12px 12px; border: 0; border-left: 1px solid var(--line); border-radius: 0; background: #fff; box-shadow: -12px 0 32px rgb(11 29 58 / 16%); }
  .navigation.is-open { display: flex; }
  .navigation a { padding: 14px 12px; border-top: 1px solid var(--line); border-radius: 0; }
  .navigation a:first-child { border-top: 0; }
  .hero { padding-top: 48px; }
}

@media (max-width: 480px) {
  .portfolio-sidebar { padding-right: 70px; padding-left: 14px; }
  .sidebar-details { grid-template-columns: minmax(0, 1fr); gap: 14px; margin-left: 0; }
}

/* Mobile-first type and spacing. Larger breakpoints only increase or extend these defaults. */
.container { width: calc(100% - 28px); }
.hero h1 { font-size: 40px; }
.section-heading h2 { font-size: 32px; }
.contact-content h2 { font-size: 32px; }

@media (max-width: 360px) {
  .navigation { width: 240px; }
}

@media (min-width: 361px) {
  .container { width: calc(100% - 36px); }
  .hero h1 { font-size: 44px; }
  .section-heading h2 { font-size: 36px; }
  .contact-content h2 { font-size: 36px; }
}

@media (min-width: 481px) {
  .hero h1 { font-size: 48px; }
  .contact-content h2 { font-size: 42px; }
}

@media (min-width: 641px) {
  .container { width: min(var(--page-width), calc(100% - 48px)); }
  .hero h1 { font-size: 58px; }
}

/* Mobile-first, reduced-chrome layout. */
.site-shell { min-width: 0; background: #fff; }
.topbar {
  position: sticky;
  z-index: 80;
  top: 0;
  border-bottom: 1px solid var(--line);
  background: rgb(255 255 255 / 96%);
  backdrop-filter: blur(14px);
}
.topbar-inner {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 18px;
  min-height: 68px;
}
.topbar-brand {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  color: var(--ink);
  text-decoration: none;
}
.topbar-brand > span:last-child { display: grid; line-height: 1.1; }
.topbar-brand strong { font-size: 14px; }
.topbar-brand small { margin-top: 4px; color: var(--muted); font-size: 10px; }
.topbar-mark {
  display: grid;
  width: 36px;
  height: 36px;
  flex: 0 0 auto;
  place-items: center;
  border-radius: 50%;
  color: #fff;
  background: var(--primary);
  font-family: 'Fraunces', Georgia, serif;
  font-size: 13px;
}
.topbar-inner > .sidebar-navigation { min-width: 0; }
.topbar-inner .navigation {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: clamp(12px, 2vw, 28px);
  height: auto;
  padding: 0;
  border: 0;
  background: transparent;
  box-shadow: none;
}
.topbar-inner .navigation a {
  padding: 8px 0;
  border: 0;
  color: var(--muted);
  font-size: 13px;
}
.topbar-inner .navigation a:hover { color: var(--primary); background: transparent; }
.topbar-actions { display: flex; align-items: center; gap: 10px; }
.topbar-actions .language-switcher {
  display: flex;
  margin: 0;
  padding: 3px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: #fff;
}
.topbar-actions .language-switcher button { min-height: 30px; padding: 0 8px; border-radius: 5px; }
.topbar-contact {
  display: inline-flex;
  min-height: 38px;
  align-items: center;
  padding: 0 13px;
  border-radius: 8px;
  color: #fff;
  background: var(--primary);
  font-size: 12px;
  font-weight: 700;
  text-decoration: none;
}

.hero { border-bottom: 1px solid var(--line); background: #fff; }
.hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 30px;
  align-items: center;
}
.hero-copy { max-width: 760px; }
.hero-status { margin-bottom: 18px; }
.hero h1 {
  margin: 0;
  color: var(--ink);
  font-family: 'Fraunces', Georgia, serif;
  font-size: clamp(40px, 12vw, 58px);
  font-weight: 600;
  letter-spacing: -.045em;
  line-height: .98;
  white-space: normal;
}
.hero-role { margin: 16px 0 0; color: var(--primary); font-size: clamp(16px, 4.5vw, 20px); font-weight: 600; line-height: 1.35; }
.hero-description { max-width: 680px; margin-top: 20px; font-size: 16px; line-height: 1.65; }
.hero-actions { margin-top: 24px; }
.hero-photo {
  width: 100%;
  max-height: 420px;
  aspect-ratio: 4 / 5;
  border-radius: 16px;
  object-fit: cover;
  object-position: center 22%;
}

.section-heading h2 { font-size: clamp(30px, 8vw, 42px); }
.section-heading-wide { margin-bottom: 28px; }
.about-copy { max-width: 760px; margin: 0; color: var(--muted); font-size: 17px; line-height: 1.7; }
.skills-section .container, .experience-section .container { grid-template-columns: 1fr; }
.skills-grid { grid-template-columns: 1fr; }
.skill-card {
  min-height: 0;
  border: 0;
  border-bottom: 1px solid var(--line);
  border-radius: 0;
  background: transparent;
  text-align: left;
}
.skill-card > .icon-box { margin: 0 0 12px; }
.offerings-grid { grid-template-columns: 1fr; gap: 0; }
.feature-card { border: 0; border-bottom: 1px solid var(--line); border-radius: 0; background: transparent; }
.experience-list { gap: 0; }
.experience-item { border: 0; border-bottom: 1px solid var(--line); border-radius: 0; background: transparent; }
.projects-grid { grid-template-columns: 1fr; gap: 0; }
.project-card { min-height: 0; border: 0; border-top: 1px solid var(--line); border-radius: 0; background: transparent; }
.project-card:last-child { border-bottom: 1px solid var(--line); }
.project-image { height: auto; aspect-ratio: 16 / 9; border: 1px solid var(--line); border-radius: 12px; }
.project-details { margin: 0; }

.contact-section { background: var(--primary); }
.contact-panel {
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;
  padding: 0;
  border-radius: 0;
  background: transparent;
}
.contact-content h2 { color: #fff; font-size: clamp(32px, 9vw, 52px); }
.contact-content > p:not(.eyebrow) { color: #dfe6f0; }
.contact-actions { display: grid; gap: 8px; width: 100%; }
.contact-action {
  display: grid;
  grid-template-columns: 38px minmax(0, 1fr);
  align-items: center;
  gap: 12px;
  min-height: 58px;
  padding: 8px 12px;
  border: 1px solid rgb(255 255 255 / 28%);
  border-radius: 10px;
  color: #fff;
  background: rgb(255 255 255 / 7%);
  text-decoration: none;
}
.contact-action-primary { color: var(--primary); background: var(--sky); border-color: var(--sky); }
.contact-action svg { width: 24px; height: 24px; }
.contact-action span { display: grid; min-width: 0; text-align: left; }
.contact-action strong { font-size: 13px; line-height: 1.2; }
.contact-action small { margin-top: 3px; overflow: hidden; color: currentColor; font-size: 11px; opacity: .78; text-overflow: ellipsis; white-space: nowrap; }
.contact-action:hover { background: #fff; color: var(--primary); }
.contact-action-primary:hover { background: #b8e4f8; }
.footer-content { justify-content: space-between; }

@media (min-width: 641px) {
  .container { width: min(var(--page-width), calc(100% - 64px)); }
  .hero-grid { grid-template-columns: minmax(0, 1.45fr) minmax(260px, .55fr); }
  .hero-photo { max-height: 460px; }
  .skills-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .offerings-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 32px; }
  .projects-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 30px; }
  .project-card { border: 0; border-radius: 0; }
  .project-card:last-child { border-bottom: 0; }
  .contact-panel { grid-template-columns: minmax(0, 1.3fr) minmax(240px, .7fr); align-items: end; }
}

@media (min-width: 901px) {
  .topbar-inner { min-height: 76px; }
  .topbar-inner .menu-toggle { display: none; }
  .hero { padding: 92px 0; }
  .skills-section .container, .experience-section .container { grid-template-columns: minmax(210px, 3fr) minmax(0, 7fr); gap: 48px; }
  .skills-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .experience-section .section-heading-wide { position: sticky; top: 112px; }
  .experience-item { grid-template-columns: 170px minmax(0, 1fr); }
  .about-grid { grid-template-columns: minmax(200px, 3fr) minmax(0, 7fr); }
  .projects-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .contact-panel { padding: 18px 0; }
}

@media (max-width: 900px) {
  .topbar-inner { grid-template-columns: 1fr auto auto; gap: 8px; }
  .topbar-inner > .sidebar-navigation { grid-column: 3; grid-row: 1; }
  .topbar-actions { grid-column: 2; grid-row: 1; }
  .topbar-actions .topbar-contact { display: none; }
  .topbar-actions .language-switcher { width: 92px; }
  .topbar-inner .navigation {
    position: fixed;
    z-index: 71;
    top: 0;
    right: 0;
    display: none;
    width: min(280px, 82vw);
    height: 100dvh;
    flex-direction: column;
    align-items: stretch;
    justify-content: flex-start;
    gap: 0;
    padding: 74px 12px 12px;
    border-left: 1px solid var(--line);
    background: #fff;
    box-shadow: -12px 0 32px rgb(11 29 58 / 16%);
  }
  .topbar-inner .navigation.is-open { display: flex; }
  .topbar-inner .navigation a { padding: 14px 12px; border-top: 1px solid var(--line); }
  .topbar-inner .menu-toggle {
    position: static;
    width: 44px;
    height: 44px;
    font-size: 0;
  }
  .topbar-inner .menu-toggle span { display: none; }
  .topbar-inner .menu-toggle::after { content: 'Menu'; font-size: 10px; }
  .topbar-inner .menu-toggle[aria-expanded='true']::after { content: 'Fechar'; font-size: 10px; }
  .topbar-actions .language-switcher { position: static; }
  .topbar-brand small { display: none; }
}

@media (max-width: 800px) {
  .section-heading-wide { grid-template-columns: 1fr; gap: 10px; }
  .section-heading-wide > p { max-width: 620px; margin-top: 0; }
}

@media (max-width: 640px) {
  .topbar-brand > span:last-child { display: none; }
  .topbar-inner { grid-template-columns: 1fr auto auto; }
  .topbar-actions .language-switcher { width: 82px; }
  .hero-grid { gap: 24px; }
  .hero-photo { max-height: 360px; }
  .hero-actions .button { width: 100%; }
  .hero-actions .button-text { border: 0; }
  .section { padding: 48px 0; }
  .section-heading-wide { display: grid; }
  .section-heading-wide > p { max-width: none; }
  .about-grid { grid-template-columns: 1fr; }
  .experience-item { grid-template-columns: 1fr; }
  .contact-actions { width: 100%; }
  .footer-content { flex-direction: row; }
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { scroll-behavior: auto !important; transition-duration: .01ms !important; }
}
</style>

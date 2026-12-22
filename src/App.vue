<script setup>
import { portfolio } from './data/portfolio.js'
import profilePhoto from '../foto.png'
import ExperienceItem from './components/ExperienceItem.vue'
import FeatureCard from './components/FeatureCard.vue'
import ProfileCard from './components/ProfileCard.vue'
import ProjectCard from './components/ProjectCard.vue'
import SectionHeading from './components/SectionHeading.vue'
import SkillCard from './components/SkillCard.vue'
import SiteHeader from './components/SiteHeader.vue'
import UiIcon from './components/UiIcon.vue'

const navigationLinks = [
  { label: 'Início', href: '#inicio' },
  { label: 'Quem sou', href: '#sobre' },
  { label: 'O que faço', href: '#competencias' },
  { label: 'O que já fiz', href: '#experiencia' },
  { label: 'Como trabalho', href: '#como-trabalho' },
  { label: 'O que ofereço', href: '#oferta' },
  { label: 'Contacto', href: '#contacto' },
]
</script>

<template>
  <div>
    <SiteHeader :name="portfolio.name" :links="navigationLinks" />

    <main>
      <section id="inicio" class="hero section">
        <div class="container wiki-article-tabs" aria-label="Secções do artigo">
          <span>Artigo</span>
          <a href="#contacto">Contacto</a>
          <a href="#inicio">Ler</a>
        </div>
        <div class="container hero-grid">
          <div class="hero-copy">
            <h1>{{ portfolio.name }}</h1>
            <p class="wiki-lead"><strong>{{ portfolio.name }}</strong> é um {{ portfolio.role }} de {{ portfolio.location }}.</p>
            <p class="hero-description">{{ portfolio.introduction }}</p>
            <nav class="wiki-toc" aria-label="Índice">
              <strong>Índice</strong>
              <ol>
                <li><a href="#sobre">1 Quem sou</a></li>
                <li><a href="#competencias">2 Competências</a></li>
                <li><a href="#experiencia">3 Experiência</a></li>
                <li><a href="#projectos">4 Projectos</a></li>
                <li><a href="#como-trabalho">5 Como trabalho</a></li>
                <li><a href="#oferta">6 Como posso contribuir</a></li>
              </ol>
            </nav>
            <div class="hero-actions">
              <a class="button button-primary" href="#experiencia">Ver projectos <UiIcon name="arrow-up-right" /></a>
              <a class="button button-secondary" href="#contacto">Falar comigo <UiIcon name="message" /></a>
              <a class="button button-secondary button-cv" href="/cv-gauss-capemba.pdf" target="_blank" rel="noopener"><UiIcon name="download" /> CV</a>
            </div>
          </div>

          <ProfileCard :location="portfolio.location" :education="portfolio.education.degree" :photo="profilePhoto" />
        </div>
      </section>

      <section id="sobre" class="section section-muted">
        <div class="container about-grid">
          <SectionHeading eyebrow="Quem sou" title="Quem sou eu?" />
          <div class="about-profile">
            <div class="about-copy">
              <p>{{ portfolio.profile }}</p>
              <p>Acredito em desenvolver soluções que resolvam problemas reais e sejam claras para quem as utiliza. Valorizo a colaboração com equipas, a comunicação e a qualidade em cada etapa do desenvolvimento.</p>
              <a class="text-link" href="#experiencia">Ver a minha experiência <span aria-hidden="true">→</span></a>
            </div>
            <figure class="about-photo-card">
              <img :src="profilePhoto" alt="Retrato de Gauss de Sousa Capemba" />
              <figcaption>Gauss de Sousa Capemba</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section id="competencias" class="section">
        <div class="container">
          <SectionHeading
            eyebrow="Competências"
            title="O que sei fazer"
            split
          />
          <div class="skills-grid">
            <SkillCard v-for="(group, index) in portfolio.skills" :key="group.name" :group="group" :tone="index" />
          </div>
          <p class="skills-note">* AngularJS: familiaridade</p>
        </div>
      </section>

      <section id="experiencia" class="section section-muted">
        <div class="container">
          <SectionHeading
            eyebrow="Experiência"
            title="O que já fiz"
            split
          />
          <div class="experience-list">
            <ExperienceItem v-for="item in portfolio.experience" :key="item.company" :item="item" />
          </div>
        </div>
      </section>

      <section id="projectos" class="section">
        <div class="container">
          <SectionHeading
            eyebrow="Projectos seleccionados"
            title="Projectos"
            description="Soluções que desenvolvi para responder a necessidades concretas."
            split
          />
          <ProjectCard
            v-for="project in portfolio.projects"
            :key="project.name"
            :project="project"
          />
        </div>
      </section>

      <section id="como-trabalho" class="section section-muted">
        <div class="container">
          <SectionHeading
            eyebrow="Como faço"
            title="O seu desafio é o ponto de partida."
            description="Você traz o desafio. Eu ajudo a encontrar o caminho."
            split
          />
          <div class="process-grid">
            <FeatureCard
              v-for="(item, index) in portfolio.approach"
              :key="item.title"
              :item="item"
              :tone="index"
            />
          </div>
        </div>
      </section>

      <section id="oferta" class="section">
        <div class="container">
          <SectionHeading
            eyebrow="Colaboração"
            title="Como posso contribuir?"
            description="Para equipas que procuram reforço técnico e parceiros para tirar projectos do papel."
            split
          />
          <div class="offerings-grid">
            <FeatureCard
              v-for="(item, index) in portfolio.offerings"
              :key="item.title"
              :item="item"
              :tone="index"
            />
          </div>
        </div>
      </section>

      <section class="section section-muted">
        <div class="container details-grid">
          <article class="detail-card">
            <p class="eyebrow"><span class="icon-box icon-box-small"><UiIcon name="school" /></span> Formação</p>
            <h2>{{ portfolio.education.degree }}</h2>
            <p>{{ portfolio.education.institution }} <span>·</span> {{ portfolio.education.year }}</p>
          </article>
          <article class="detail-card">
            <p class="eyebrow"><span class="icon-box icon-box-small"><UiIcon name="globe" /></span> Idiomas</p>
            <div v-for="language in portfolio.languages" :key="language.name" class="language-row">
              <strong>{{ language.name }}</strong><span>{{ language.level }}</span>
            </div>
          </article>
        </div>
      </section>

      <section id="contacto" class="contact-section section">
        <div class="container contact-content">
          <p class="eyebrow">Próximo passo</p>
          <h2>Vamos conversar?</h2>
          <p>Está a recrutar, a formar uma equipa ou procura um parceiro para um projecto? Entre em contacto.</p>
          <a class="button button-primary" :href="`mailto:${portfolio.email}`"><UiIcon name="mail" /> {{ portfolio.email }} <UiIcon name="arrow-up-right" /></a>
          <div class="contact-links">
            <a :href="`tel:${portfolio.phone.replaceAll(' ', '')}`"><UiIcon name="phone" /> {{ portfolio.phone }}</a>
            <a :href="portfolio.linkedinUrl" target="_blank" rel="noopener noreferrer"><UiIcon name="linkedin" /> LinkedIn</a>
          </div>
        </div>
      </section>
    </main>

    <footer class="site-footer">
      <div class="container footer-content">
        <div>
          <strong>{{ portfolio.name }}</strong>
          <p>{{ portfolio.role }} · {{ portfolio.location }}</p>
        </div>
        <a href="#inicio">Voltar ao início <UiIcon name="arrow-up-right" /></a>
      </div>
    </footer>
  </div>
</template>

<style>
@import url('https://fonts.googleapis.com/css2?family=Alata&family=Instrument+Sans:wght@400;500;600;700&family=Spline+Sans+Mono:wght@400;500&display=swap');

:root {
  font-family: 'Instrument Sans', sans-serif;
  color: #0b1320;
  background: #f2efe8;
  font-synthesis: none;
  text-rendering: optimizeLegibility;
  font-smooth: always;
  --ink: #0b1320;
  --navy: #1f2a44;
  --muted: #555963;
  --gold: #b46a55;
  --sand: #c7b8a6;
  --line: #e2dbd1;
  --soft: #f2efe8;
  --blue: #1f2a44;
  --teal: #c7b8a6;
  --orange: #854d3d;
  --violet: #1f2a44;
  --page-width: 1120px;
}

* { box-sizing: border-box; }
html { scroll-behavior: smooth; scroll-padding-top: 82px; }
body { margin: 0; min-width: 320px; }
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
.hero h1 { max-width: 690px; margin: 24px 0 8px; font-family: Alata, sans-serif; font-size: clamp(24px, 5.2vw, 58px); font-weight: 400; letter-spacing: -.035em; line-height: 1.08; white-space: nowrap; }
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
.section-heading h2, .contact-content h2 { margin: 12px 0 0; font-family: Alata, sans-serif; font-size: clamp(32px, 4vw, 42px); font-weight: 400; letter-spacing: -.02em; }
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
.project-link:hover { color: var(--ink); background: var(--gold); }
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
.contact-content h2 { margin-top: 14px; font-size: clamp(38px, 5vw, 52px); }
.contact-content > p:not(.eyebrow) { margin: 12px 0 23px; color: #d3d5d7; font-size: 15px; }
.contact-content .button-primary { color: var(--ink); background: var(--gold); }
.contact-content .button-primary:hover { background: #fff18a; }
.contact-links { display: flex; flex-wrap: wrap; gap: 22px; margin-top: 22px; }
.contact-links a { display: inline-flex; align-items: center; gap: 8px; color: #e1e2e4; font-size: 13px; text-decoration: none; }
.contact-links svg { width: 16px; height: 16px; color: var(--teal); }
.contact-links a:hover { color: var(--gold); }
.site-footer { color: white; background: var(--ink); border-top: 1px solid var(--navy); }
.footer-content { display: flex; align-items: center; justify-content: space-between; gap: 20px; min-height: 88px; }
.footer-content strong { font-family: Alata, sans-serif; font-size: 15px; font-weight: 400; }
.footer-content p { margin: 4px 0 0; color: #d3d5d7; font-size: 12px; }
.footer-content > a { display: inline-flex; align-items: center; gap: 5px; color: var(--teal); font-size: 13px; text-decoration: none; }
.footer-content > a svg { width: 15px; height: 15px; }

/* Wikipedia-inspired article presentation */
:root {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  color: #202122;
  background: #f8f9fa;
  --ink: #202122;
  --navy: #202122;
  --muted: #54595d;
  --gold: #36c;
  --sand: #a2a9b1;
  --line: #a2a9b1;
  --soft: #f8f9fa;
  --blue: #36c;
  --teal: #54595d;
  --orange: #72777d;
  --violet: #36c;
  --page-width: 1080px;
}

body { background: #fff; }
.site-header { height: auto; color: var(--ink); background: #fff; border-bottom: 1px solid #a2a9b1; }
.wiki-header { width: min(1180px, calc(100% - 48px)); min-height: 72px; margin: 0 auto; display: grid; grid-template-columns: 1fr auto; align-items: center; gap: 24px; }
.brand { gap: 10px; color: var(--ink); font-family: Georgia, 'Times New Roman', serif; font-size: 17px; white-space: normal; }
.wiki-globe { display: grid; width: 44px; height: 44px; flex: 0 0 auto; place-items: center; border: 2px solid #202122; border-radius: 50%; font-family: Georgia, serif; font-size: 25px; }
.brand-text { display: flex; flex-direction: column; line-height: 1; }
.brand-text strong { font-size: 21px; font-weight: 400; }
.brand-text small { margin-top: 4px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; font-size: 8px; letter-spacing: .12em; }
.navigation { gap: 18px; }
.navigation a { color: #36c; font-size: 13px; font-weight: 400; }
.navigation a:hover, .navigation a:focus-visible { color: #2a4b8d; text-decoration: underline; }

main { background: #fff; }
.section { padding: 34px 0 48px; }
.hero { background: #fff; border: 0; }
.wiki-article-tabs { display: flex; gap: 0; margin-bottom: 8px; border-bottom: 1px solid #a2a9b1; }
.wiki-article-tabs span, .wiki-article-tabs a { padding: 8px 12px; border: 0; color: #36c; background: transparent; font-size: 13px; text-decoration: none; }
.wiki-article-tabs span { border-bottom: 2px solid #36c; color: #202122; }
.wiki-article-tabs a:hover { text-decoration: underline; }
.hero-grid { grid-template-columns: minmax(0, 1fr) 286px; gap: 28px; align-items: start; }
.hero-copy h1 { width: 100%; margin: 0 0 9px; padding-bottom: 8px; border-bottom: 1px solid #a2a9b1; font-family: 'Linux Libertine', Georgia, 'Times New Roman', serif; font-size: 43px; font-weight: 400; letter-spacing: 0; line-height: 1.1; white-space: normal; }
.wiki-lead { margin: 14px 0 8px; color: #202122; font-size: 14px; }
.hero-description { max-width: none; margin: 0; color: #202122; font-family: Georgia, 'Times New Roman', serif; font-size: 15px; line-height: 1.6; }
.wiki-toc { width: fit-content; min-width: 280px; margin: 18px 0 22px; padding: 8px 14px 10px; border: 1px solid #a2a9b1; background: #f8f9fa; font-size: 13px; }
.wiki-toc > strong { display: block; margin-bottom: 4px; text-align: center; }
.wiki-toc ol { margin: 0; padding-left: 18px; }
.wiki-toc li { margin: 3px 0; }
.wiki-toc a { color: #36c; text-decoration: none; }
.wiki-toc a:hover { text-decoration: underline; }
.hero-actions { margin-top: 20px; }
.button { min-height: 34px; border-radius: 2px; font-size: 13px; }
.button-primary { color: #36c; background: #f8f9fa; border: 1px solid #a2a9b1; }
.button-primary:hover { color: #2a4b8d; background: #eaecf0; }
.button-secondary { border-radius: 2px; }

.profile-card { padding: 0; border: 1px solid #a2a9b1; border-radius: 0; background: #f8f9fa; box-shadow: none; font-size: 12px; }
.infobox-title { margin: 0; padding: 7px; background: #cedff2; font-weight: 700; text-align: center; }
.infobox-photo { display: block; width: 180px; height: 210px; margin: 8px auto 3px; object-fit: cover; object-position: center 25%; }
.infobox-caption { margin: 0 0 8px; text-align: center; }
.profile-card table { width: 100%; border-collapse: collapse; }
.profile-card th, .profile-card td { padding: 5px 7px; border-top: 1px solid #c8ccd1; vertical-align: top; }
.profile-card th { width: 86px; text-align: left; background: #eaecf0; }
.profile-card td svg { width: 12px; height: 12px; margin-right: 3px; vertical-align: -2px; }

.section-muted { background: #fff; border: 0; }
.section-heading h2, .contact-content h2 { font-family: 'Linux Libertine', Georgia, 'Times New Roman', serif; font-weight: 400; letter-spacing: 0; }
.section-heading h2 { margin: 18px 0 8px; padding-bottom: 3px; border-bottom: 1px solid #a2a9b1; font-size: 30px; }
.eyebrow { color: #202122; font-family: Georgia, serif; letter-spacing: 0; text-transform: none; }
.eyebrow-line { display: none; }
.about-grid { grid-template-columns: 220px 1fr; }
.about-profile { gap: 30px; }
.about-copy p { color: #202122; font-family: Georgia, 'Times New Roman', serif; font-size: 15px; line-height: 1.6; }
.about-photo-card { border-radius: 0; }
.skills-grid { gap: 12px; }
.skill-card { border: 1px solid #c8ccd1; border-top: 1px solid #c8ccd1; border-radius: 0; background: #fff; }
.skill-card:hover { transform: none; box-shadow: none; }
.experience-list { border-top: 1px solid #a2a9b1; }
.experience-item { border-bottom: 1px solid #c8ccd1; }
.process-grid, .offerings-grid { border-top: 1px solid #a2a9b1; }
.feature-card { border-bottom: 1px solid #c8ccd1; }
.detail-card { border-radius: 0; }
.contact-section { color: #202122; background: #fff; text-align: left; border-top: 1px solid #a2a9b1; }
.contact-content { align-items: flex-start; }
.contact-content .eyebrow { color: #202122; }
.contact-content h2 { border-bottom: 1px solid #a2a9b1; }
.contact-content > p:not(.eyebrow) { color: #202122; }
.contact-links a { color: #36c; }
.site-footer { color: #54595d; background: #f8f9fa; border-top: 1px solid #c8ccd1; }
.footer-content p { color: #54595d; }

@media (max-width: 800px) {
  .section { padding: 68px 0; }
  .hero { padding: 68px 0; }
  .wiki-header { grid-template-columns: 1fr; gap: 8px; padding: 8px 0; }
  .navigation { justify-content: flex-start; overflow-x: auto; }
  .hero-grid { grid-template-columns: 1fr; gap: 38px; }
  .profile-card { max-width: 540px; }
  .skills-grid { grid-template-columns: repeat(2, 1fr); }
  .about-grid { gap: 30px; }
}

@media (max-width: 640px) {
  .container { width: min(100% - 36px, var(--page-width)); }
  .wiki-header { width: calc(100% - 36px); min-height: 62px; grid-template-columns: 1fr auto; }
  .brand-text strong { font-size: 16px; }
  .brand-text small { display: none; }
  .wiki-globe { width: 36px; height: 36px; font-size: 21px; }
  .menu-toggle { display: flex; width: 40px; height: 40px; flex-direction: column; align-items: center; justify-content: center; gap: 5px; border: 0; border-radius: 4px; color: white; background: var(--navy); cursor: pointer; }
  .menu-toggle span { width: 17px; height: 2px; background: currentColor; }
  .navigation { display: none; grid-column: 1 / -1; width: 100%; align-items: stretch; flex-direction: column; gap: 0; padding: 0 0 12px; }
  .navigation.is-open { display: flex; }
  .navigation a { padding: 10px 0; }
  .hero h1 { font-size: clamp(24px, 7.5vw, 40px); }
  .hero-description { font-size: 16px; }
  .about-grid, .details-grid { grid-template-columns: 1fr; gap: 24px; }
  .about-profile { flex-direction: column; }
  .about-photo-card { width: 174px; align-self: center; }
  .section-heading-wide { align-items: start; flex-direction: column; gap: 12px; }
  .skills-grid { grid-template-columns: 1fr; }
  .skill-card { min-height: unset; }
  .process-grid, .offerings-grid { grid-template-columns: 1fr; }
  .experience-item { grid-template-columns: 1fr; gap: 10px; }
  .project-card { grid-template-columns: minmax(0, 1fr); gap: 12px; }
  .project-card-linkable { grid-template-columns: minmax(0, 1fr) 36px; }
  .project-link { width: 36px; height: 36px; }
  .footer-content { align-items: flex-start; flex-direction: column; justify-content: center; padding: 20px 0; }
}
</style>

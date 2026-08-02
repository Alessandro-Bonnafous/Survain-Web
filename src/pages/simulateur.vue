<!--
  Page Simulateur de forge (Sprint M3) : mini-jeu d'artisanat « T3 — Hall des
  Artisans » porté depuis le legacy. Layout `blank` (nav fixe partagée).
  Toute la logique vit dans `useForgeSimulator` ; l'UI dans `ForgeSimulator`.
-->
<route>
{
  meta: {
    layout: 'blank'
  }
}
</route>

<template>
  <main class="forge-page">
    <div class="forge-page__inner">
      <header class="forge-page__head">
        <p class="forge-page__eyebrow">
          <span class="forge-page__rule" aria-hidden="true" />
          {{ t('forge.page.eyebrow') }}
          <span class="forge-page__rule" aria-hidden="true" />
        </p>
        <h1 class="forge-page__title">{{ t('forge.page.title') }}</h1>
      </header>

      <div class="forge-page__desktop">
        <ForgeSimulator />
      </div>

      <section class="forge-page__mobile" aria-labelledby="forge-mobile-title">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
          <rect x="4" y="3" width="16" height="18" rx="2" />
          <path d="M8 7h8M8 11h5M9 17h6" />
        </svg>
        <h2 id="forge-mobile-title">{{ t('forge.page.mobile.title') }}</h2>
        <p>{{ t('forge.page.mobile.text') }}</p>
        <RouterLink to="/gameplay">{{ t('forge.page.mobile.cta') }}</RouterLink>
      </section>
    </div>
  </main>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import ForgeSimulator from '@/components/forge/ForgeSimulator.vue'

const { t } = useI18n()
</script>

<style scoped>
.forge-page {
  min-height: 100vh;
  background: var(--ink);
  padding: clamp(7rem, 14vh, 10rem) 0 clamp(4rem, 10vh, 7rem);
}
.forge-page__inner {
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 2.5rem;
}
.forge-page__head {
  text-align: center;
  margin-bottom: 2.6rem;
}
.forge-page__eyebrow {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1.1rem;
  margin: 0 0 1rem;
  font-family: var(--font-display);
  text-transform: uppercase;
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: var(--tracking-caps);
  color: var(--color-gold);
}
.forge-page__rule {
  height: 1px;
  width: clamp(1.5rem, 9vw, 5rem);
  background: linear-gradient(90deg, transparent, rgba(202, 164, 90, 0.6));
}
.forge-page__eyebrow .forge-page__rule:last-child {
  background: linear-gradient(90deg, rgba(202, 164, 90, 0.6), transparent);
}
.forge-page__title {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: clamp(2.2rem, 5vw, 3.4rem);
  letter-spacing: 0.04em;
  color: var(--stone-light);
  margin: 0;
}

.forge-page__mobile {
  display: none;
}

@media (max-width: 680px) {
  .forge-page {
    padding: 6.5rem 0 4rem;
  }
  .forge-page__inner {
    padding: 0 1.2rem;
  }
  .forge-page__head,
  .forge-page__desktop {
    display: none;
  }
  .forge-page__mobile {
    display: flex;
    min-height: calc(100svh - 12rem);
    flex-direction: column;
    align-items: center;
    justify-content: center;
    max-width: 32rem;
    margin: 0 auto;
    padding: 2rem 1.4rem;
    text-align: center;
    color: var(--parchment);
    background: rgba(202, 164, 90, 0.04);
    border: 1px solid rgba(202, 164, 90, 0.25);
  }
  .forge-page__mobile svg {
    width: 3rem;
    color: var(--color-gold);
    stroke-width: 1.3;
  }
  .forge-page__mobile h2 {
    margin: 1.4rem 0 0.8rem;
    font-family: var(--font-display);
    font-size: 1.55rem;
    color: var(--stone-light);
  }
  .forge-page__mobile p {
    max-width: 32ch;
    margin: 0;
    line-height: 1.7;
    color: var(--ash);
  }
  .forge-page__mobile a {
    margin-top: 1.6rem;
    padding: 0.75rem 1rem;
    font-family: var(--font-display);
    font-size: 0.7rem;
    font-weight: 600;
    letter-spacing: 0.12em;
    color: var(--color-gold-light);
    text-decoration: none;
    text-transform: uppercase;
    border: 1px solid rgba(202, 164, 90, 0.4);
  }
}
</style>

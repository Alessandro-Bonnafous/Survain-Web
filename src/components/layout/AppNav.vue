<template>
  <header :class="['nav', (scrolled || menuOpen) && 'is-scrolled']">
    <RouterLink to="/" class="brand" :aria-label="t('site.title')" @click="closeMenu">
      <img
        class="brand__logo"
        src="/images/survain-wordmark-transparent.png"
        :alt="t('site.title')"
      />
    </RouterLink>

    <nav>
      <ul class="nav__links">
        <li>
          <RouterLink to="/#univers" @click="closeMenu">{{ t('nav.univers') }}</RouterLink>
        </li>
        <li>
          <RouterLink to="/#jeu" @click="closeMenu">{{ t('nav.jeu') }}</RouterLink>
        </li>
        <li>
          <RouterLink to="/#ascension" @click="closeMenu">{{ t('nav.ascension') }}</RouterLink>
        </li>
        <li>
          <RouterLink to="/gameplay" @click="closeMenu">{{ t('nav.gameplay') }}</RouterLink>
        </li>
        <li class="nav__forge-link">
          <RouterLink to="/simulateur" @click="closeMenu">{{ t('nav.simulateur') }}</RouterLink>
        </li>
        <li>
          <RouterLink to="/#communaute" @click="closeMenu">{{ t('nav.communaute') }}</RouterLink>
        </li>
      </ul>
    </nav>

    <div class="nav__right">
      <div class="nav__social">
        <a :href="EXTERNAL_LINKS.discord" target="_blank" rel="noopener" aria-label="Discord">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path
              d="M19.27 5.33C17.94 4.71 16.5 4.26 15 4a.09.09 0 0 0-.07.03c-.18.33-.39.76-.53 1.09a16.09 16.09 0 0 0-4.8 0c-.14-.34-.35-.76-.54-1.09-.01-.02-.04-.03-.07-.03-1.5.26-2.93.71-4.27 1.33-.01 0-.02.01-.03.02-2.72 4.07-3.47 8.03-3.1 11.95 0 .02.01.04.03.05 1.8 1.32 3.53 2.12 5.24 2.65.03.01.06 0 .07-.02.4-.55.76-1.13 1.07-1.74.02-.04 0-.08-.04-.09-.57-.22-1.11-.48-1.64-.78-.04-.02-.04-.08-.01-.11.11-.08.22-.17.33-.25.02-.02.05-.02.07-.01 3.44 1.57 7.15 1.57 10.55 0 .02-.01.05 0 .07.01.11.09.22.17.33.26.04.03.04.09-.01.11-.52.31-1.07.56-1.64.78-.04.01-.05.06-.04.09.32.61.68 1.19 1.07 1.74.03.01.06.02.09.01 1.72-.53 3.45-1.33 5.25-2.65.02-.01.03-.03.03-.05.44-4.53-.73-8.46-3.1-11.95-.01-.01-.02-.02-.04-.02zM8.52 14.91c-1.03 0-1.89-.95-1.89-2.12s.84-2.12 1.89-2.12c1.06 0 1.9.96 1.89 2.12 0 1.17-.84 2.12-1.89 2.12zm6.97 0c-1.03 0-1.89-.95-1.89-2.12s.84-2.12 1.89-2.12c1.06 0 1.9.96 1.89 2.12 0 1.17-.83 2.12-1.89 2.12z"
            />
          </svg>
        </a>
        <a :href="EXTERNAL_LINKS.trailer" target="_blank" rel="noopener" aria-label="YouTube">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path
              d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.51A3.02 3.02 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3.02 3.02 0 0 0 2.12 2.14c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.8zM9.6 15.6V8.4l6.27 3.6L9.6 15.6z"
            />
          </svg>
        </a>
      </div>
      <div class="nav__sep" />
      <LangSwitcher />
    </div>

    <button
      class="nav__menu-toggle"
      type="button"
      :aria-label="t(menuOpen ? 'nav.close_menu' : 'nav.open_menu')"
      aria-controls="mobile-navigation"
      :aria-expanded="menuOpen"
      @click="toggleMenu"
    >
      <span aria-hidden="true" />
      <span aria-hidden="true" />
      <span aria-hidden="true" />
    </button>

    <button
      v-if="menuOpen"
      class="nav__backdrop"
      type="button"
      tabindex="-1"
      :aria-label="t('nav.close_menu')"
      @click="closeMenu"
    />

    <nav v-if="menuOpen" id="mobile-navigation" class="nav__drawer" :aria-label="t('nav.mobile')">
      <ul class="nav__drawer-links">
        <li>
          <RouterLink to="/#univers" @click="closeMenu">{{ t('nav.univers') }}</RouterLink>
        </li>
        <li>
          <RouterLink to="/#jeu" @click="closeMenu">{{ t('nav.jeu') }}</RouterLink>
        </li>
        <li>
          <RouterLink to="/#ascension" @click="closeMenu">{{ t('nav.ascension') }}</RouterLink>
        </li>
        <li>
          <RouterLink to="/gameplay" @click="closeMenu">{{ t('nav.gameplay') }}</RouterLink>
        </li>
        <li class="nav__forge-link">
          <RouterLink to="/simulateur" @click="closeMenu">{{ t('nav.simulateur') }}</RouterLink>
        </li>
        <li>
          <RouterLink to="/#communaute" @click="closeMenu">{{ t('nav.communaute') }}</RouterLink>
        </li>
      </ul>
      <div class="nav__drawer-social">
        <a :href="EXTERNAL_LINKS.discord" target="_blank" rel="noopener">Discord</a>
        <a :href="EXTERNAL_LINKS.trailer" target="_blank" rel="noopener">YouTube</a>
      </div>
    </nav>
  </header>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useI18n } from 'vue-i18n'
import LangSwitcher from '@/components/ui/LangSwitcher.vue'
import { EXTERNAL_LINKS } from '@/config/links'

const { t } = useI18n()
const scrolled = ref(false)
const menuOpen = ref(false)

function onScroll() {
  scrolled.value = window.scrollY > 40
}

function closeMenu() {
  menuOpen.value = false
  document.body.style.overflow = ''
}

function toggleMenu() {
  menuOpen.value = !menuOpen.value
  document.body.style.overflow = menuOpen.value ? 'hidden' : ''
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && menuOpen.value) closeMenu()
}

function onResize() {
  if (window.innerWidth > 1180 && menuOpen.value) closeMenu()
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onResize, { passive: true })
  document.addEventListener('keydown', onKeydown)
  onScroll()
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onResize)
  document.removeEventListener('keydown', onKeydown)
  document.body.style.overflow = ''
})
</script>

<style scoped>
.nav {
  position: fixed;
  inset: 0 0 auto 0;
  z-index: 100;
  display: flex;
  align-items: center;
  gap: 2rem;
  padding: 1.1rem 2.5rem;
  transition:
    background 0.5s ease,
    border-color 0.5s ease,
    padding 0.5s ease;
  border-bottom: 1px solid transparent;
}
.nav.is-scrolled {
  background: rgba(5, 6, 8, 0.9);
  backdrop-filter: blur(12px);
  border-bottom-color: rgba(202, 164, 90, 0.16);
  padding: 0.7rem 2.5rem;
}

.brand {
  display: flex;
  flex: none;
}
.brand__logo {
  height: 34px;
  width: auto;
  max-width: 220px;
  object-fit: contain;
  display: block;
}

.nav__links {
  display: flex;
  gap: 1.9rem;
  align-items: center;
  list-style: none;
  margin: 0 0 0 1.5rem;
  padding: 0;
}
.nav__links a {
  font-family: var(--font-display);
  text-transform: uppercase;
  font-size: 0.72rem;
  font-weight: 500;
  letter-spacing: 0.16em;
  color: var(--parchment);
  text-decoration: none;
  padding: 0.4rem 0;
  transition: color 0.3s;
}
.nav__links a:hover {
  color: var(--color-gold-light);
}

.nav__right {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 1.3rem;
}
.nav__social {
  display: flex;
  gap: 1rem;
  align-items: center;
}
.nav__social a {
  color: var(--parchment);
  opacity: 0.85;
  transition:
    color 0.3s,
    opacity 0.3s;
  display: grid;
  place-items: center;
}
.nav__social a:hover {
  color: var(--color-gold-light);
  opacity: 1;
}
.nav__social svg {
  width: 18px;
  height: 18px;
}
.nav__sep {
  width: 1px;
  height: 22px;
  background: rgba(202, 164, 90, 0.25);
}

.nav__menu-toggle,
.nav__drawer,
.nav__backdrop {
  display: none;
}

@media (max-width: 1180px) {
  .nav__links {
    display: none;
  }

  .nav__menu-toggle {
    position: relative;
    z-index: 2;
    display: grid;
    gap: 5px;
    flex: none;
    width: 44px;
    height: 44px;
    place-content: center;
    color: var(--parchment);
    background: rgba(202, 164, 90, 0.06);
    border: 1px solid rgba(202, 164, 90, 0.3);
    cursor: pointer;
  }
  .nav__menu-toggle span {
    display: block;
    width: 20px;
    height: 1px;
    background: currentColor;
    transition:
      transform 0.25s var(--ease-theatrical),
      opacity 0.2s;
  }
  .nav__menu-toggle[aria-expanded='true'] span:first-child {
    transform: translateY(6px) rotate(45deg);
  }
  .nav__menu-toggle[aria-expanded='true'] span:nth-child(2) {
    opacity: 0;
  }
  .nav__menu-toggle[aria-expanded='true'] span:last-child {
    transform: translateY(-6px) rotate(-45deg);
  }
  .nav__menu-toggle:focus-visible {
    outline: 2px solid var(--color-gold-light);
    outline-offset: 3px;
  }

  .nav__backdrop {
    position: fixed;
    inset: 0;
    z-index: -1;
    display: block;
    width: 100%;
    height: 100%;
    padding: 0;
    background: rgba(0, 0, 0, 0.58);
    border: 0;
  }

  .nav__drawer {
    position: absolute;
    top: 100%;
    right: 0;
    display: flex;
    flex-direction: column;
    width: min(28rem, 100vw);
    max-height: calc(100svh - 100%);
    overflow-y: auto;
    padding: 1.1rem 2rem 1.6rem;
    background: rgba(7, 8, 10, 0.98);
    border-top: 1px solid rgba(202, 164, 90, 0.18);
    border-bottom: 1px solid rgba(202, 164, 90, 0.28);
    box-shadow: 0 20px 45px rgba(0, 0, 0, 0.5);
  }
  .nav__drawer-links {
    list-style: none;
    margin: 0;
    padding: 0;
  }
  .nav__drawer-links a {
    display: block;
    padding: 0.9rem 0;
    font-family: var(--font-display);
    font-size: 0.85rem;
    font-weight: 600;
    letter-spacing: 0.16em;
    color: var(--parchment);
    text-decoration: none;
    text-transform: uppercase;
    border-bottom: 1px solid rgba(202, 164, 90, 0.14);
  }
  .nav__drawer-links a:hover,
  .nav__drawer-links a:focus-visible {
    color: var(--color-gold-light);
  }
  .nav__drawer-social {
    display: flex;
    gap: 1.4rem;
    padding-top: 1.3rem;
  }
  .nav__drawer-social a {
    font-family: var(--font-display);
    font-size: 0.7rem;
    letter-spacing: 0.12em;
    color: var(--color-gold);
    text-decoration: none;
    text-transform: uppercase;
  }
}
@media (max-width: 680px) {
  .nav {
    padding: 0.9rem 1.2rem;
    gap: 1rem;
  }
  .nav__social {
    display: none;
  }
  .brand__logo {
    width: min(40vw, 150px);
    height: auto;
  }
  .nav__right {
    gap: 0.7rem;
  }
  .nav__sep {
    display: none;
  }
  .nav__drawer {
    width: 100vw;
    padding-inline: 1.2rem;
  }
  .nav__forge-link {
    display: none;
  }
}
</style>

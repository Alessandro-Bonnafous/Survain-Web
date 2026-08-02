import { afterEach, describe, expect, it } from 'vitest'
import { RouterLinkStub, mount } from '@vue/test-utils'
import { createTestI18n } from '../helpers/i18n'
import AppNav from '@/components/layout/AppNav.vue'

function mountNav() {
  return mount(AppNav, {
    attachTo: document.body,
    global: {
      plugins: [createTestI18n()],
      stubs: { RouterLink: RouterLinkStub },
    },
  })
}

afterEach(() => {
  document.body.innerHTML = ''
  document.body.style.overflow = ''
})

describe('AppNav', () => {
  it('ouvre la navigation mobile et bloque le défilement de la page', async () => {
    const wrapper = mountNav()
    const toggle = wrapper.get('.nav__menu-toggle')

    expect(toggle.attributes('aria-expanded')).toBe('false')
    expect(wrapper.find('#mobile-navigation').exists()).toBe(false)

    await toggle.trigger('click')

    expect(toggle.attributes('aria-expanded')).toBe('true')
    expect(wrapper.get('#mobile-navigation').attributes('aria-label')).toBe('Navigation mobile')
    expect(document.body.style.overflow).toBe('hidden')

    wrapper.unmount()
  })

  it('ferme le menu après le choix d’un lien', async () => {
    const wrapper = mountNav()
    await wrapper.get('.nav__menu-toggle').trigger('click')

    await wrapper.get('.nav__drawer-links a').trigger('click')

    expect(wrapper.find('#mobile-navigation').exists()).toBe(false)
    expect(document.body.style.overflow).toBe('')
    wrapper.unmount()
  })

  it('ferme le menu avec Échap', async () => {
    const wrapper = mountNav()
    await wrapper.get('.nav__menu-toggle').trigger('click')

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    await wrapper.vm.$nextTick()

    expect(wrapper.find('#mobile-navigation').exists()).toBe(false)
    wrapper.unmount()
  })
})

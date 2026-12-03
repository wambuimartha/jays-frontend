/**
 * v-reveal directive: fades and gently lifts elements once on scroll into view.
 * Respects prefers-reduced-motion and cleans up its IntersectionObserver.
 */
export const revealDirective = {
  mounted(el, binding) {
    const delay = typeof binding.value === 'number' ? binding.value : binding.value?.delay ?? 0
    if (delay > 0) {
      el.style.transitionDelay = `${delay}ms`
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      el.classList.add('is-revealed')
      return
    }

    el.classList.add('reveal-ready')

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.classList.add('is-revealed')
            observer.unobserve(el)
            observer.disconnect()
            el._revealObserver = null
            break
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -32px 0px' },
    )

    el._revealObserver = observer
    observer.observe(el)
  },

  unmounted(el) {
    if (el._revealObserver) {
      el._revealObserver.disconnect()
      el._revealObserver = null
    }
  },
}

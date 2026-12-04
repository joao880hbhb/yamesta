import type { ObjectDirective } from 'vue'

let observer: IntersectionObserver | undefined

function getObserver() {
  if (!observer && typeof window !== 'undefined' && 'IntersectionObserver' in window) {
    observer = new IntersectionObserver(
      (entries, activeObserver) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return

          entry.target.classList.add('scroll-revealed')
          activeObserver.unobserve(entry.target)
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
  }

  return observer
}

export const vScrollReveal: ObjectDirective<HTMLElement> = {
  mounted(element) {
    element.setAttribute('data-scroll-reveal', '')

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      element.classList.add('scroll-revealed')
      return
    }

    const activeObserver = getObserver()
    if (!activeObserver) {
      element.classList.add('scroll-revealed')
      return
    }

    document.documentElement.classList.add('scroll-reveal-enabled')
    activeObserver.observe(element)
  },
  unmounted(element) {
    observer?.unobserve(element)
  },
}

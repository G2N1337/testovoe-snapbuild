import { useLayoutEffect } from 'react'

const REVEAL_SELECTOR = 'main > section:not(#top)'

export function useScrollReveal() {
  useLayoutEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR))

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      sections.forEach(section => section.classList.add('is-revealed'))
      return
    }

    sections.forEach(section => section.classList.add('scroll-reveal'))

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return

        entry.target.classList.add('is-revealed')
        observer.unobserve(entry.target)
      })
    }, {
      threshold: 0.08,
      rootMargin: '0px 0px -10% 0px',
    })

    sections.forEach(section => observer.observe(section))

    return () => observer.disconnect()
  }, [])
}

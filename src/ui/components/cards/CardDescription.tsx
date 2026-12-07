import { useLayoutEffect, useRef } from 'react'

import CardEffectText from './CardEffectText'

interface CardDescriptionProps {
  readonly description: string
}

export default function CardDescription({
  description,
}: CardDescriptionProps) {
  const areaRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const area = areaRef.current
    const content = contentRef.current

    if (!area || !content) {
      return
    }

    let animationFrame = 0
    let disposed = false

    function fitText() {
      if (!area || !content || disposed) {
        return
      }

      // Restaura o tamanho original da fonte.

      content.style.removeProperty('font-size')
      area.removeAttribute('data-overflow')
      area.removeAttribute('title')

      const availableWidth = area.clientWidth
      const availableHeight = area.clientHeight

      if (
        availableWidth <= 0 ||
        availableHeight <= 0
      ) {
        return
      }

      const originalSize = Number.parseFloat(
        window.getComputedStyle(content).fontSize,
      )

      if (!Number.isFinite(originalSize)) {
        return
      }

      const configuredScale = Number.parseFloat(
        window
          .getComputedStyle(area)
          .getPropertyValue('--description-min-scale'),
      )

      const minScale = Number.isFinite(configuredScale)
        ? Math.min(1, Math.max(0.1, configuredScale))
        : 0.45

      function fits(): boolean {
        if (!area || !content) {
          return false
        }

        return (
          content.scrollHeight <= area.clientHeight &&
          content.scrollWidth <= area.clientWidth &&
          content.getBoundingClientRect().height <=
            area.getBoundingClientRect().height
        )
      }

      // Mantem a fonte original quando o texto cabe.

      if (fits()) {
        return
      }

      const minimumSize = originalSize * minScale

      content.style.fontSize = `${minimumSize}px`

      // Se necessario, permite uma reducao adicional
      // para evitar cortar descricoes muito extensas.

      let low = minimumSize
      let high = originalSize

      if (!fits()) {
        low = Math.min(1, minimumSize)
        high = minimumSize

        content.style.fontSize = `${low}px`

        if (!fits()) {
          area.dataset.overflow = 'true'
          area.title = description

          content.style.fontSize = `${minimumSize}px`

          return
        }
      }

      // Encontra a maior fonte que cabe na area.

      for (let i = 0; i < 12; i++) {
        const middle = (low + high) / 2

        content.style.fontSize = `${middle}px`

        if (fits()) {
          low = middle
        } else {
          high = middle
        }
      }

      content.style.fontSize = `${low}px`
    }

    function scheduleFit() {
      if (disposed) {
        return
      }

      window.cancelAnimationFrame(animationFrame)

      animationFrame =
        window.requestAnimationFrame(fitText)
    }

    // Ajuste inicial.

    fitText()

    // Observa somente a area disponivel.

    const resizeObserver = new ResizeObserver(
      scheduleFit,
    )

    resizeObserver.observe(area)

    // Observa alteracoes no texto e nos icones.

    const mutationObserver = new MutationObserver(
      scheduleFit,
    )

    mutationObserver.observe(content, {
      childList: true,
      subtree: true,
      characterData: true,
    })

    // Recalcula quando imagens terminam de carregar.

    content.addEventListener('load', scheduleFit, true)
    content.addEventListener('error', scheduleFit, true)

    // Recalcula quando fontes terminam de carregar.

    document.fonts?.ready.then(scheduleFit)

    document.fonts?.addEventListener(
      'loadingdone',
      scheduleFit,
    )

    return () => {
      disposed = true

      resizeObserver.disconnect()
      mutationObserver.disconnect()

      window.cancelAnimationFrame(animationFrame)

      content.removeEventListener(
        'load',
        scheduleFit,
        true,
      )

      content.removeEventListener(
        'error',
        scheduleFit,
        true,
      )

      document.fonts?.removeEventListener(
        'loadingdone',
        scheduleFit,
      )
    }
  }, [description])

  return (
    <div
      ref={areaRef}
      className="sc-card__description"
    >
      <div
        ref={contentRef}
        className="sc-card__description-content"
      >
        <CardEffectText
          description={description}
        />
      </div>
    </div>
  )
}

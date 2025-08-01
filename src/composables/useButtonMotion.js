import { computed } from 'vue'

export function useButtonMotion(options = {}) {
  const { entrance, hasShadow, shineDuration = 0.5 } = options

  const buttonVariants = computed(() => {
    const variants = {
      initial: {
        scale: 1,
        y: 0,
        ...entrance?.initial
      },
      animate: {
        scale: 1,
        y: 0,
        opacity: 1,
        ...entrance?.animate
      },
      hover: {
        scale: 1.05,
        y: -2,
        transition: { duration: 0.2 }
      },
      press: {
        scale: 0.95,
        y: 0,
        transition: { duration: 0.2 }
      }
    }

    if (hasShadow) {
      variants.hover.boxShadow = '0 10px 25px rgba(59, 130, 246, 0.3)'
    }

    return variants
  })

  const shineEffectVariants = computed(() => ({
    initial: {
      x: '-110%'
    },
    hover: {
      x: '110%',
      transition: {
        duration: shineDuration,
        ease: 'linear'
      }
    }
  }))

  return {
    buttonVariants,
    shineEffectVariants
  }
}

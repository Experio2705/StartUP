import { useMemo } from 'react'

/**
 * Detects WebGL support once per mount. Returns false when the browser
 * has no WebGL 2/1 context or context creation throws.
 */
export function useWebGLSupport() {
  return useMemo(() => {
    if (typeof window === 'undefined') return false
    try {
      const canvas = document.createElement('canvas')
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl')
      return Boolean(gl)
    } catch {
      return false
    }
  }, [])
}

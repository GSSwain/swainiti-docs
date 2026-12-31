import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import { nextTick } from 'vue'
import './custom.css'

const STORAGE_KEY = 'swainiti-os-platform'
const PLATFORMS = new Set(['macOS', 'Linux', 'Windows (PowerShell)'])

let isSyncing = false

function syncPlatformTabs(platform: string, sourceGroup?: Element | null) {
  if (!platform || !PLATFORMS.has(platform)) return

  isSyncing = true
  try {
    const groups = document.querySelectorAll('.vp-code-group')
    groups.forEach((group) => {
      if (sourceGroup && group === sourceGroup) return

      const labels = group.querySelectorAll<HTMLLabelElement>('.tabs label')
      labels.forEach((label) => {
        if (label.textContent?.trim() !== platform) return
        const forId = label.getAttribute('for')
        const input = forId
          ? document.getElementById(forId) as HTMLInputElement | null
          : null
        if (input && !input.checked) {
          label.click()
        }
      })
    })
  } finally {
    isSyncing = false
  }
}

function applySavedPlatform() {
  if (typeof window === 'undefined') return
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved && PLATFORMS.has(saved)) {
      syncPlatformTabs(saved)
    }
  } catch {
    // Ignore storage access errors (e.g. private browsing restrictions)
  }
}

export default {
  extends: DefaultTheme,
  enhanceApp({ router }) {
    if (typeof window === 'undefined') return

    document.addEventListener('change', (event) => {
      if (isSyncing) return
      const target = event.target as HTMLElement | null
      if (!target || target.tagName !== 'INPUT') return

      const group = target.closest('.vp-code-group')
      if (!group) return

      const id = target.getAttribute('id')
      if (!id) return
      const label = group.querySelector<HTMLLabelElement>(`label[for="${CSS.escape(id)}"]`)
      const platform = label?.textContent?.trim()
      if (!platform || !PLATFORMS.has(platform)) return

      try {
        window.localStorage.setItem(STORAGE_KEY, platform)
      } catch {
        // Ignore storage access errors
      }
      syncPlatformTabs(platform, group)
    })

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => {
        void nextTick(applySavedPlatform)
      })
    } else {
      void nextTick(applySavedPlatform)
    }

    const prevAfterRouteChange = router.onAfterRouteChange
    router.onAfterRouteChange = async (to) => {
      if (prevAfterRouteChange) {
        await prevAfterRouteChange(to)
      }
      await nextTick()
      applySavedPlatform()
    }
  },
} satisfies Theme

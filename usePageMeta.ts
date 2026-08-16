import { useEffect } from 'react'
import { setPageMeta } from '../lib/utils'

export function usePageMeta(title: string, description: string) {
  useEffect(() => setPageMeta(title, description), [title, description])
}

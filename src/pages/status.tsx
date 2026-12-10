import { useLayoutEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { brand, route, type Language } from '../shared/site'
import { ActionButton, ActionLink } from '../shared/ui'
import styles from './status.module.css'

export function StatusPage({ language, kind }: { language: Language; kind: 'notFound' | 'error' }) {
  const { t } = useTranslation(undefined, { lng: language })
  const title = t(`status.${kind}.title`)
  const isError = kind === 'error'

  useLayoutEffect(() => {
    document.documentElement.lang = language
    document.title = `${title} | ${brand}`
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [language, title])

  return (
    <main className={styles.page}>
      <div className={styles.content}>
        <p className={styles.brand}>{brand}</p>
        <p className={styles.code}>{isError ? '500' : '404'}</p>
        <h1>{title}</h1>
        <p className={styles.description}>{t(`status.${kind}.description`)}</p>
        <div className={styles.actions}>
          {isError && <ActionButton onClick={() => window.location.reload()}>{t('status.retry')}</ActionButton>}
          <ActionLink href={route(language)}>{t('status.home')}</ActionLink>
        </div>
      </div>
    </main>
  )
}

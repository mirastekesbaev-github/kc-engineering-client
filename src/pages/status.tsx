import { useLayoutEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { i18n } from '../shared/i18n'
import { MinimalHeader } from '../widgets'
import { brand, contacts, phoneHref, route, type Language } from '../shared/site'
import styles from './status.module.css'

export function StatusPage({ language, kind }: { language: Language; kind: 'notFound' | 'error' }) {
  const { t } = useTranslation(undefined, { lng: language })
  const title = t(`status.${kind}.title`)
  const isError = kind === 'error'
  const code = isError ? '500' : '404'

  useLayoutEffect(() => {
    if (!isError) void i18n.changeLanguage(language)
    document.documentElement.lang = language
    document.title = `${title} | ${brand}`
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [isError, language, title])

  return (
    <>
    {!isError && <MinimalHeader language={language} />}
    <main className={`${styles.page} ${isError ? '' : styles.withHeader}`}>
      <span className={styles.glow} aria-hidden="true" />
      <div className={styles.frame}>
        {isError && (
          <header className={styles.top}>
            <a className={styles.brand} href={route(language)}>{brand}</a>
            <a className={styles.phone} href={phoneHref}>{contacts.phone}</a>
          </header>
        )}

        <div className={styles.layout}>
          <div className={styles.content}>
            <p className={styles.eyebrow}><span aria-hidden="true" />{t('status.code', { code })}</p>
            <h1>{title}</h1>
            <p className={styles.description}>{t(`status.${kind}.description`)}</p>
            <div className={styles.actions}>
              {isError && (
                <button type="button" className={styles.primary} onClick={() => window.location.reload()}>
                  {t('status.retry')}
                </button>
              )}
              <a className={isError ? styles.secondary : styles.primary} href={route(language)}>{t('status.home')}</a>
            </div>

            {isError && (
              <p className={styles.help}>
                {t('status.help')} <a href={phoneHref}>{contacts.phone}</a>
              </p>
            )}
          </div>

          <div className={`${styles.art} ${isError ? styles.artError : ''}`} aria-hidden="true">
            <span className={styles.ring} />
            <span className={styles.ring} />
            <span className={styles.orbit}><i /></span>
            <span className={styles.code}>{code}</span>
          </div>
        </div>
      </div>
    </main>
    </>
  )
}

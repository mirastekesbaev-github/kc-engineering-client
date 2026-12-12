import { Component, type ReactNode } from 'react'
import { useLocation } from 'react-router'
import { StatusPage } from '../pages'
import { pathLanguage } from '../shared/site'

type BoundaryProps = { children: ReactNode; fallback: ReactNode; resetKey: string }

// Ошибка сбрасывается при переходе на другой адрес: ссылки в шапке страницы 500 открывают рабочую страницу.
class ErrorBoundary extends Component<BoundaryProps, { failed: boolean; resetKey: string }> {
  state = { failed: false, resetKey: this.props.resetKey }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  static getDerivedStateFromProps(props: BoundaryProps, state: { failed: boolean; resetKey: string }) {
    return props.resetKey === state.resetKey ? null : { failed: false, resetKey: props.resetKey }
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

export function SiteErrorBoundary({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  const language = pathLanguage(pathname) ?? 'ru'
  return <ErrorBoundary resetKey={pathname} fallback={<StatusPage language={language} kind="error" />}>{children}</ErrorBoundary>
}

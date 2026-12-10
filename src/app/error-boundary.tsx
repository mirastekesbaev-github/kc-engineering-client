import { Component, type ReactNode } from 'react'
import { useLocation } from 'react-router'
import { StatusPage } from '../pages'
import { pathLanguage } from '../shared/site'

class ErrorBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

export function SiteErrorBoundary({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  const language = pathLanguage(pathname) ?? 'ru'
  return <ErrorBoundary fallback={<StatusPage language={language} kind="error" />}>{children}</ErrorBoundary>
}

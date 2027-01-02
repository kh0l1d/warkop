import { Component, type ErrorInfo, type ReactNode } from "react"


type ErrorBoundaryProps = {
  children: ReactNode,
  fallback?: ReactNode
}

type ErrorBoundaryState = {
  hasError: boolean
}


class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false
  }

  static getDerivedStateFromError():ErrorBoundaryState {
    return {hasError: true}
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error("tertangkap oleh ErrorBoundary: ", error, errorInfo)
  }

  render(): ReactNode {
    if (this.state.hasError) {
      return this.props.fallback ?? <p>Kesalahan Terjadi pada bagian ini</p>
    }

    return this.props.children
  }
}

export default ErrorBoundary
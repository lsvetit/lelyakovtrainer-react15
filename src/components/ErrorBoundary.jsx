import { Component } from "react";

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: "" };
    this.handleRetry = this.handleRetry.bind(this);
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorMessage: error?.message || "Произошла непредвиденная ошибка",
    };
  }

  componentDidCatch(error, info) {
    console.error("ErrorBoundary перехватил ошибку:", error, info);
  }

  handleRetry() {
    this.setState({ hasError: false, errorMessage: "" });
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary" role="alert">
          <h2>Что-то пошло не так при отображении интерфейса</h2>
          <p>{this.state.errorMessage}</p>
          <button type="button" onClick={this.handleRetry}>
            Попробовать снова
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
import { Component } from "react";

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    if (this.props.onError) {
      this.props.onError(error, info);
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-black text-white flex items-center justify-center p-6">
          <div className="max-w-md text-center space-y-4">
            <div className="w-10 h-10 mx-auto bg-white/10 rounded-full" />
            <h1 className="text-xl font-black uppercase tracking-widest">
              System Fault
            </h1>
            <p className="text-xs text-white/50 uppercase tracking-[0.2em]">
              Please refresh or contact support.
            </p>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    message: '',
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error.message };
  }

  public componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Uncaught UI error:', error, info);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#FBF9F5] dark:bg-[#141210] px-6 text-center">
          <div className="max-w-lg border border-[#E5DED2] dark:border-[#302B25] bg-white dark:bg-[#1C1916] p-8">
            <h2 className="text-2xl font-bold mb-3">حدث خطأ غير متوقع / Unexpected Error</h2>
            <p className="text-sm text-[#57534E] dark:text-[#C2B9AC] mb-6 leading-relaxed">
              {this.state.message || 'Please reload the page to continue exploring the encyclopedia.'}
            </p>
            <button
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 text-sm font-medium bg-[#1C1917] dark:bg-[#F2EDE4] text-[#FBF9F5] dark:text-[#141210]"
            >
              إعادة تحميل الصفحة / Reload
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

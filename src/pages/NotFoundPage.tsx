import { Link } from 'react-router-dom';
import { QPowerLogoIcon } from '@/components/Logo';
import { ArrowRight } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 text-center space-y-6">
      <QPowerLogoIcon size={64} />
      <div className="space-y-2">
        <h1 className="text-5xl font-extrabold text-[#1A2E28] font-headline">404</h1>
        <p className="text-lg font-semibold text-[#3e4946]">Page not found</p>
        <p className="text-sm text-[#6e7a76] max-w-sm">
          The page you're looking for doesn't exist or has been moved.
        </p>
      </div>
      <Link
        to="/"
        className="px-6 py-3 rounded-xl bg-[#006356] hover:bg-[#004d43] text-white text-xs font-bold font-headline flex items-center gap-2 transition-colors"
      >
        Back to Home <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
}

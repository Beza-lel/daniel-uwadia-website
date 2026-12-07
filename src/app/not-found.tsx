import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <div className="pt-24 lg:pt-28 flex-1 flex items-center justify-center">
      <div className="text-center px-5 py-32">
        <p className="text-6xl font-black text-brand-blue mb-4">404</p>
        <h1 className="text-2xl font-black mb-4">Page Not Found</h1>
        <p className="text-text-secondary mb-8 max-w-md mx-auto">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Button href="/" withArrow>Go Home</Button>
      </div>
    </div>
  );
}

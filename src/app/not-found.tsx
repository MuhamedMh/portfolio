import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6">
      <p className="text-xs tracking-[0.3em] uppercase text-muted mb-6">404</p>
      <h1 className="text-display text-4xl md:text-6xl font-light mb-6">Page not found</h1>
      <p className="text-muted mb-10 max-w-md">The page you&apos;re looking for doesn&apos;t exist or has been moved.</p>
      <Button href="/" variant="primary">
        Back to Home
      </Button>
    </div>
  );
}

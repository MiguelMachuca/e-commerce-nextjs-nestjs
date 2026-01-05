import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function NotFound() {
    return (
        <div className="container mx-auto py-20 text-center">
            <h1 className="text-9xl font-bold text-slate-200 mb-4">404</h1>
            <h2 className="text-3xl font-bold mb-4 text-slate-900">Page Not Found</h2>
            <p className="text-xl text-slate-600 mb-8 max-w-md mx-auto">
                Oops! The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
            </p>
            <Link href="/">
                <Button size="lg">Go Back Home</Button>
            </Link>
        </div>
    );
}

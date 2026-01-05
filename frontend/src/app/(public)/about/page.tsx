import React from 'react';

export default function AboutPage() {
    return (
        <div className="container mx-auto py-16 px-4">
            <h1 className="text-4xl font-bold mb-8 text-center">About Us</h1>
            <div className="max-w-3xl mx-auto space-y-6 text-lg text-slate-700">
                <p>
                    Welcome to <strong>E-Store</strong>, your number one source for all things tech and lifestyle.
                    We're dedicated to providing you the very best of products, with an emphasis on quality,
                    customer service, and uniqueness.
                </p>
                <p>
                    Founded in 2024, E-Store has come a long way from its beginnings. When we first started out,
                    our passion for eco-friendly and innovative products drove us to start our own business.
                </p>
                <p>
                    We hope you enjoy our products as much as we enjoy offering them to you. If you have any
                    questions or comments, please don't hesitate to contact us.
                </p>
                <p className="font-semibold mt-8">
                    Sincerely,<br />
                    The E-Store Team
                </p>
            </div>
        </div>
    );
}

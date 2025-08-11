import React from 'react'

export default function Footer({ mode }) {
    return (
        <footer className={`py-6 ${mode === 'dark' ? 'bg-gray-800 text-gray-300' : 'bg-gray-100 text-gray-700'}`}>
            <div className="max-w-4xl mx-auto px-4 text-center">
                <p>© {new Date().getFullYear()} TextUtils. All rights reserved.</p>
                <p className="mt-2 text-sm">
                    Made with ❤️ for text enthusiasts
                </p>
            </div>
        </footer>
    )
}
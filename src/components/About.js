import React from 'react'

export default function About(props) {
    return (
        <div className={`max-w-4xl mx-auto p-6 ${props.mode === 'dark' ? 'bg-gray-800 text-white' : 'bg-white text-gray-800'} rounded-lg shadow-md`}>
            <h1 className="text-3xl font-bold mb-6">About TextUtils</h1>
            
            <div className="space-y-4">
                <div className={`p-4 rounded-lg ${props.mode === 'dark' ? 'bg-gray-700' : 'bg-gray-100'}`}>
                    <h2 className="text-xl font-semibold mb-2 flex items-center">
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                        </svg>
                        Analyze Your Text
                    </h2>
                    <p className="text-gray-300">
                        TextUtils gives you a way to analyze your text quickly and efficiently. Whether you need word count, character count, or text transformation, we've got you covered.
                    </p>
                </div>
                
                <div className={`p-4 rounded-lg ${props.mode === 'dark' ? 'bg-gray-700' : 'bg-gray-100'}`}>
                    <h2 className="text-xl font-semibold mb-2 flex items-center">
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Free to Use
                    </h2>
                    <p className="text-gray-300">
                        TextUtils is a completely free character counter tool that provides instant character count and word count statistics for any given text. Our reports include detailed word and character counts, making it perfect for writing text with word/character limits.
                    </p>
                </div>
                
                <div className={`p-4 rounded-lg ${props.mode === 'dark' ? 'bg-gray-700' : 'bg-gray-100'}`}>
                    <h2 className="text-xl font-semibold mb-2 flex items-center">
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                        Browser Compatible
                    </h2>
                    <p className="text-gray-300">
                        This word counter software works in any web browser such as Chrome, Firefox, Internet Explorer, Safari, and Opera. It's perfect for counting characters in social media posts, blogs, books, Excel documents, PDFs, essays, and more.
                    </p>
                </div>
            </div>
        </div>
    )
}
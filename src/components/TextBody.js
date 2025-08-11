import React, { useState } from 'react'

export default function TextBody(props) {
    const handleUpClick = () => {
        let newText = text.toUpperCase();
        setText(newText)
        props.showAlert("Converted to uppercase!", "success");
    }

    const handleLoClick = () => { 
        let newText = text.toLowerCase();
        setText(newText)
        props.showAlert("Converted to lowercase!", "success");
    }

    const handleClearClick = () => { 
        let newText = '';
        setText(newText);
        props.showAlert("Text Cleared!", "success");
    }

    const handleOnChange = (event) => {
        setText(event.target.value)
    }

    const handleCopy = () => {
        navigator.clipboard.writeText(text);
        props.showAlert("Copied to Clipboard!", "success");
    }

    const handleExtraSpaces = () => {
        let newText = text.split(/[ ]+/);
        setText(newText.join(" "));
        props.showAlert("Extra spaces removed!", "success");
    }
    
    const [text, setText] = useState('');

    return (
        <div className={`max-w-4xl mx-auto p-6 ${props.mode === 'dark' ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow-md`}>
            <h2 className={`text-2xl font-bold mb-6 ${props.mode === 'dark' ? 'text-blue-300' : 'text-blue-600'}`}>
                {props.heading}
            </h2>
            
            <textarea 
                className={`w-full p-4 mb-6 rounded-lg border ${props.mode === 'dark' ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-800'} focus:ring-2 focus:ring-blue-500 focus:border-blue-500`} 
                value={text} 
                onChange={handleOnChange} 
                placeholder="Enter your text here..."
                rows="8"
            ></textarea>
            
            <div className="flex flex-wrap gap-3 mb-8">
                <button 
                    disabled={text.length === 0}
                    className={`px-4 py-2 rounded-lg font-medium ${text.length === 0 ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 text-white'} transition-colors`}
                    onClick={handleUpClick}
                >
                    Uppercase
                </button>
                <button 
                    disabled={text.length === 0}
                    className={`px-4 py-2 rounded-lg font-medium ${text.length === 0 ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 text-white'} transition-colors`}
                    onClick={handleLoClick}
                >
                    Lowercase
                </button>
                <button 
                    disabled={text.length === 0}
                    className={`px-4 py-2 rounded-lg font-medium ${text.length === 0 ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 text-white'} transition-colors`}
                    onClick={handleClearClick}
                >
                    Clear
                </button>
                <button 
                    disabled={text.length === 0}
                    className={`px-4 py-2 rounded-lg font-medium ${text.length === 0 ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 text-white'} transition-colors`}
                    onClick={handleCopy}
                >
                    Copy
                </button>
                <button 
                    disabled={text.length === 0}
                    className={`px-4 py-2 rounded-lg font-medium ${text.length === 0 ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 text-white'} transition-colors`}
                    onClick={handleExtraSpaces}
                >
                    Remove Spaces
                </button>
            </div>
            
            <div className={`p-6 rounded-lg ${props.mode === 'dark' ? 'bg-gray-700' : 'bg-gray-100'}`}>
                <h3 className={`text-xl font-semibold mb-4 ${props.mode === 'dark' ? 'text-blue-300' : 'text-blue-600'}`}>
                    Text Summary
                </h3>
                <p className="mb-2">
                    <span className="font-medium">Words:</span> {text.split(/\s+/).filter((element) => { return element.length !== 0 }).length}
                </p>
                <p className="mb-2">
                    <span className="font-medium">Characters:</span> {text.length}
                </p>
                <p className="mb-4">
                    <span className="font-medium">Reading Time:</span> {0.008 * text.split(" ").filter((element) => { return element.length !== 0 }).length} minutes
                </p>
                
                <h3 className={`text-xl font-semibold mb-2 ${props.mode === 'dark' ? 'text-blue-300' : 'text-blue-600'}`}>
                    Preview
                </h3>
                <div className={`p-3 rounded ${props.mode === 'dark' ? 'bg-gray-600' : 'bg-gray-200'}`}>
                    {text.length > 0 ? text : "Nothing to preview"}
                </div>
            </div>
        </div>
    )
}
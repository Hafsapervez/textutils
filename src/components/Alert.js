import React from 'react'

export default function Alert(props) {
    const capitalize = (word) => {
        const lower = word.toLowerCase();
        return lower.charAt(0).toUpperCase() + lower.slice(1);
    }
    
    const alertColors = {
        success: 'bg-green-100 border-green-400 text-green-700',
        error: 'bg-red-100 border-red-400 text-red-700',
        warning: 'bg-yellow-100 border-yellow-400 text-yellow-700',
        info: 'bg-blue-100 border-blue-400 text-blue-700'
    }

    return (
        <div className="fixed top-16 left-0 right-0 z-50 flex justify-center">
            {props.alert && (
                <div className={`${alertColors[props.alert.type]} border px-4 py-3 rounded relative max-w-md w-full mx-4 shadow-lg`} role="alert">
                    <strong className="font-bold">{capitalize(props.alert.type)}: </strong>
                    <span className="block sm:inline">{props.alert.msg}</span>
                </div>
            )}
        </div>
    )
}

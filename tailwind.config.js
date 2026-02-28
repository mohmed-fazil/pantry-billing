/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                ios: {
                    blue: '#007AFF',
                    green: '#34C759',
                    indigo: '#5856D6',
                    orange: '#FF9500',
                    pink: '#FF2D55',
                    purple: '#AF52DE',
                    red: '#FF3B30',
                    teal: '#5AC8FA',
                    yellow: '#FFCC00',
                    gray: {
                        100: '#8E8E93',
                        200: '#AEAEB2',
                        300: '#C7C7CC',
                        400: '#D1D1D6',
                        500: '#E5E5EA',
                        600: '#F2F2F7',
                    },
                    darkgray: {
                        100: '#8E8E93',
                        200: '#636366',
                        300: '#48484A',
                        400: '#3A3A3C',
                        500: '#2C2C2E',
                        600: '#1C1C1E',
                    },
                    bg: '#F2F2F7',
                    darkbg: '#000000',
                    card: '#FFFFFF',
                    darkcard: '#1C1C1E',
                    text: '#000000',
                    darktext: '#FFFFFF'
                }
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Open Sans', 'Helvetica Neue', 'sans-serif'],
            },
            boxShadow: {
                'ios': '0 4px 24px rgba(0,0,0,0.06)',
                'ios-sm': '0 1px 3px rgba(0,0,0,0.1)',
            }
        },
    },
    plugins: [],
}

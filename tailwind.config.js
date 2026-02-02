// tailwind.config.js
module.exports = {
    content: ["./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
    theme: {
        extend: {
            colors: {
                primary: {
                    50: '#fef3e2',
                    100: '#fde7c5',
                    200: '#fbcf8b',
                    300: '#f9b751',
                    400: '#f79f17',
                    500: '#f58b00',
                    600: '#c46f00',
                    700: '#935300',
                    800: '#623700',
                    900: '#311c00',
                },
                success: '#10b981',
                danger: '#ef4444',
                warning: '#f59e0b',
            },
        },
    },
    plugins: [],
}

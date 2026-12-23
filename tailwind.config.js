export default {
    content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
    theme: {
        extend: {
            fontFamily: {
                dot: ['var(--font-dot)'],
                body: ['var(--font-body)'],
            },
        },
    },
    plugins: [],
};

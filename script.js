const quoteText = document.getElementById('quoteText');
const quoteAuthor = document.getElementById('quoteAuthor');
const newQuoteBtn = document.getElementById('newQuoteBtn');

const fallbackQuotes = [
    { content: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
    { content: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
    { content: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
    { content: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
    { content: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius" },
    { content: "Everything you've ever wanted is on the other side of fear.", author: "George Addair" },
    { content: "The best time to plant a tree was 20 years ago. The second best time is now.", author: "Chinese Proverb" },
    { content: "Your limitation—it's only your imagination.", author: "Unknown" },
    { content: "Push yourself, because no one else is going to do it for you.", author: "Unknown" },
    { content: "Great things never come from comfort zones.", author: "Unknown" },
    { content: "Dream it. Wish it. Do it.", author: "Unknown" },
    { content: "Success doesn't just find you. You have to go out and get it.", author: "Unknown" },
    { content: "The harder you work for something, the greater you'll feel when you achieve it.", author: "Unknown" },
    { content: "Don't stop when you're tired. Stop when you're done.", author: "Unknown" },
    { content: "Wake up with determination. Go to bed with satisfaction.", author: "Unknown" },
    { content: "Do something today that your future self will thank you for.", author: "Sean Patrick Flanery" },
    { content: "Little things make big days.", author: "Unknown" },
    { content: "It's going to be hard, but hard does not mean impossible.", author: "Unknown" },
    { content: "Don't wait for opportunity. Create it.", author: "Unknown" },
    { content: "Sometimes we're tested not to show our weaknesses, but to discover our strengths.", author: "Unknown" }
];

const backgroundColors = [
    'linear-gradient(135deg, #6B46C1 0%, #9F7AEA 50%, #B794F4 100%)',
    'linear-gradient(135deg, #E53E3E 0%, #FC8181 50%, #FEB2B2 100%)',
    'linear-gradient(135deg, #2B6CB0 0%, #4299E1 50%, #90CDF4 100%)',
    'linear-gradient(135deg, #2F855A 0%, #48BB78 50%, #9AE6B4 100%)',
    'linear-gradient(135deg, #D69E2E 0%, #ECC94B 50%, #FAF089 100%)',
    'linear-gradient(135deg, #DD6B20 0%, #ED8936 50%, #FBD38D 100%)',
    'linear-gradient(135deg, #D53F8C 0%, #ED64A6 50%, #FBB6CE 100%)',
    'linear-gradient(135deg, #319795 0%, #38B2AC 50%, #81E6D9 100%)'
];

let lastQuoteIndex = -1;
let lastColorIndex = 0;

function getRandomQuote() {
    let index;
    do {
        index = Math.floor(Math.random() * fallbackQuotes.length);
    } while (index === lastQuoteIndex && fallbackQuotes.length > 1);
    lastQuoteIndex = index;
    return fallbackQuotes[index];
}

function changeBackgroundColor() {
    let newIndex;
    do {
        newIndex = Math.floor(Math.random() * backgroundColors.length);
    } while (newIndex === lastColorIndex);
    lastColorIndex = newIndex;
    document.body.style.background = backgroundColors[newIndex];
}

async function fetchQuote() {
    newQuoteBtn.disabled = true;
    newQuoteBtn.textContent = 'Loading...';

    changeBackgroundColor();

    try {
        const response = await fetch('https://api.quotable.io/random', {
            signal: AbortSignal.timeout(5000)
        });
        
        if (!response.ok) {
            throw new Error('Failed to fetch quote');
        }

        const data = await response.json();
        quoteText.textContent = data.content;
        quoteAuthor.textContent = data.author;
    } catch (error) {
        console.log('Using fallback quotes');
        const quote = getRandomQuote();
        quoteText.textContent = quote.content;
        quoteAuthor.textContent = quote.author;
    } finally {
        newQuoteBtn.disabled = false;
        newQuoteBtn.textContent = 'New Quote';
    }
}

newQuoteBtn.addEventListener('click', fetchQuote);

const compliments = [
    "Ты делаешь этот мир ярче ✨",
    "Тебе не стоит плакать, ведь у тебя такая прекрасная улыбка 😊",
    "Чуть-чуть конченная, но такая милая☀️",
    "Ты крутышка 🚀",
    "Самая веселая и лучшая подруга на свете ❤️",
    "Дурында :3",
    "У тебя довольно сильный удар 👍",
    "На коньках хорошо катаешься 👉👈"
    
];

const btnCompliment = document.getElementById('btn-compliment');
const btnSurprise = document.getElementById('btn-surprise');
const dynamicText = document.getElementById('dynamic-text');

btnCompliment.addEventListener('click', () => {
    // Выбираем случайный комплимент
    const randomIndex = Math.floor(Math.random() * compliments.length);
    dynamicText.textContent = compliments[randomIndex];
    dynamicText.classList.remove('hidden');
});

btnSurprise.addEventListener('click', () => {
    dynamicText.textContent = "🎈 А может cгоняем опять как-нибудь на коньки или на картинг?)🎈";
    dynamicText.classList.remove('hidden');
    
    // Эффект конфетти прямо в консоли или можно добавить анимацию
    console.log("🎉 Сюрприз активирован!");
});

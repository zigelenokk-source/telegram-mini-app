const express = require('express');
const bodyParser = require('body-parser');
const axios = require('axios');

const app = express();
app.use(bodyParser.json());

const TELEGRAM_TOKEN = '8262999288:AAFMS6JfFzlm7HORBbjPDJlARtSQSYRkxkw';

app.post('/api/spin', (req, res) => {
    const sectors = {
        '100,000₽': 0.02,
        '50,000₽': 0.06,
        '20,000₽': 0.10,
        '10,000₽': 0.20,
        '5,000₽': 0.30,
        '1,000₽': 0.40,
        'Без выигрыша': 0.15,
    };

    const rand = Math.random();
    let cumulativeProbability = 0.0;
    let result = 'Ошибка';

    for (const [prize, probability] of Object.entries(sectors)) {
        cumulativeProbability += probability;
        if (rand <= cumulativeProbability) {
            result = prize;
            break;
        }
    }

    // Отправка сообщения в Telegram (можно раскомментировать, если нужно)
    // axios.post(https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage, {
    //     chat_id: YOUR_CHAT_ID,
    //     text: Пользователь выиграл: ${result}
    // });

    res.json({ result });
});

app.post('/api/buy_ticket', (req, res) => {
    // Логика для проверки и уменьшения баланса
    res.json({ message: "Билет на розыгрыш 100,000₽ успешно куплен!" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(Server is running on port ${PORT});
});
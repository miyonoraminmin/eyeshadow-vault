# Eyeshadow Vault — деплой на Vercel

Приложение использует OpenRouter — работает в любом регионе, есть бесплатные модели.

## Структура

```
eyeshadow-vault-vercel/
├── api/gemini.js      ← серверная функция (прокси к OpenRouter)
├── public/index.html  ← само приложение
├── vercel.json        ← конфигурация
└── README.md
```

---

## Шаг 1 — Получи бесплатный OpenRouter ключ

1. Открой **openrouter.ai** → Sign up (через Google или GitHub)
2. Перейди в **Keys → Create Key**
3. Скопируй ключ (начинается с `sk-or-...`)

Бесплатные модели не требуют пополнения баланса.

---

## Шаг 2 — Загрузи на GitHub

1. Зайди на **github.com** → New repository → назови `eyeshadow-vault`
2. Нажми **uploading an existing file**
3. Перетащи все файлы из этой папки → Commit changes

---

## Шаг 3 — Задеплой на Vercel

1. Зайди на **vercel.com** → Continue with GitHub
2. **Add New → Project** → выбери `eyeshadow-vault` → Import
3. Ничего не меняй → **Deploy**

---

## Шаг 4 — Добавь API ключ

1. В Vercel открой проект → **Settings → Environment Variables**
2. Нажми **Add**:
   - Name: `OPENROUTER_API_KEY`
   - Value: твой ключ `sk-or-...`
   - Выбери все окружения
3. Save → **Deployments → Redeploy**

---

## Готово!

Ты получишь ссылку `eyeshadow-vault.vercel.app`.
Пользователи открывают и сразу пользуются — никаких ключей вводить не нужно.

**Бесплатные лимиты:**
- Vercel: 100 000 запросов/месяц
- OpenRouter бесплатные модели: без оплаты, разумные лимиты

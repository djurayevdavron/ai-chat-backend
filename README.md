# AI Chat Backend | AI Chat Backend

Modern AI chat backend built with Node.js, Express.js, Groq AI and MongoDB Atlas. | Node.js, Express.js, Groq AI va MongoDB Atlas yordamida qurilgan zamonaviy AI chat backend.

AI powered REST API with conversation memory and secure backend architecture. | Conversation memory va xavfsiz backend arxitekturaga ega AI REST API.

---

# Features | Imkoniyatlar

## AI Integration | AI Integratsiyasi

* Groq AI implemented | Groq AI ishlatilgan
* AI conversation memory | AI suhbat xotirasi mavjud
* Multilingual responses | Ko‘p tilli javoblar
* Context aware chat | Contextni eslab qoluvchi chat
* AI error handling | AI error handling tizimi

---

## Security System | Xavfsizlik Tizimi

* Helmet security implemented | Helmet security ishlatilgan
* API rate limiting | API rate limiting mavjud
* Global error handler | Global error handler mavjud
* Request validation | Request validation ishlatilgan
* Timeout protection | Timeout protection mavjud

---

## Backend Architecture | Backend Arxitekturasi

* MVC architecture implemented | MVC arxitekturasi ishlatilgan
* REST API structure | REST API strukturasi mavjud
* Clean folder structure | Toza folder strukturasi
* Middleware system | Middleware tizimi
* MongoDB Atlas integration | MongoDB Atlas integratsiyasi

---

## Database System | Database Tizimi

* MongoDB Atlas database | MongoDB Atlas bazasi
* Message history storage | Xabarlar tarixi saqlanadi
* User conversation records | Foydalanuvchi suhbatlari yoziladi
* Timestamp support | Timestamp support mavjud
* Chat history delete support | Chat history o‘chirish imkoniyati mavjud

---

# Technologies | Texnologiyalar

* Node.js
* Express.js
* MongoDB Atlas
* Mongoose
* Groq API
* Helmet
* Morgan
* Express Rate Limit

---

# Installation | O‘rnatish

## Install Dependencies | Paketlarni O‘rnatish

```bash
npm install
```

---

## Create .env File | .env Fayl Yaratish

```env
PORT=5000

MONGO_URI=YOUR_MONGODB_URI

GROQ_API_KEY=YOUR_GROQ_API_KEY
```

---

## Run Project | Loyihani Ishga Tushirish

```bash
npm run dev
```

---

# API Routes | API Routelar

## Send Message | Xabar Yuborish

```http
POST /api/chat
```

### Request Body | So‘rov Body Qismi

```json
{
  "message": "Hello"
}
```

### Response | Javob

```json
{
  "success": true,
  "user": "Hello",
  "ai": "Hello, how can I help you?"
}
```

---

## Get Chat History | Chat Tarixini Olish

```http
GET /api/chat/history
```

### Response | Javob

```json
{
  "success": true,
  "messages": []
}
```

---

## Delete Chat History | Chat Tarixini O‘chirish

```http
DELETE /api/chat/history
```

### Response | Javob

```json
{
  "success": true,
  "message": "All messages deleted"
}
```

---

# Author | Muallif

Davron Jurayev | Davron Jurayev

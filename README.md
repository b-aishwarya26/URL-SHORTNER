
# URL Shortener 🚀

A simple and scalable **URL Shortener application** built using **Node.js and Express.js**, designed to generate short, shareable links and redirect users to the original URLs.

## 📌 Features
- Shorten long URLs into easy-to-share links  
- Redirect users from shortened URLs to the original link  
- RESTful API endpoints for creating and accessing URLs  
- Persistent storage using MongoDB  
- Error handling for invalid or expired URLs  

---

## 🛠️ Tech Stack
- **Backend:** Node.js, Express.js  
- **Database:** MongoDB  
- **API:** RESTful APIs  
- **Tools:** Git, GitHub  

---

## 🚀 Getting Started

### Prerequisites
Make sure you have the following installed:
- [Node.js](https://nodejs.org/)  
- [MongoDB](https://www.mongodb.com/)  

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/url-shortener.git
   cd url-shortener
````

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file and add your MongoDB connection string:

   ```env
   MONGO_URI=your_mongodb_connection_string
   PORT=5000
   ```

4. Run the server:

   ```bash
   npm start
   ```

---

## 📡 API Endpoints

### 1. Shorten a URL

**POST** `/api/shorten`

```json
{
  "longUrl": "https://example.com/very/long/url"
}
```

**Response:**

```json
{
  "shortUrl": "http://localhost:5000/abc123"
}
```

### 2. Redirect to Original URL

**GET** `/:shortId`
Redirects user to the original long URL.

---

## 📸 Demo

* Generate short links instantly
* Redirect seamlessly to the original website

---

# 🛒 Product Management App

מערכת לניהול והצגת מוצרים, הכוללת צד שרת מבוסס Node.js + Express עם MongoDB, וצד לקוח מבוסס React. המשתמש יכול להוסיף מוצרים חדשים דרך טופס, ולצפות ברשימת המוצרים הקיימים.

---

## 📦 טכנולוגיות עיקריות

### Backend
- Node.js
- Express.js
- MongoDB + Mongoose
- CORS

### Frontend
- React
- fetch API

---

## 🏗️ מבנה המערכת

/server
├── models/
│ └── Product.js
├── routes/
│ └── product.js
├── server.js

/client
├── src/
│ ├── components/
│ │ ├── AddProduct.js
│ │ └── ProductsList.js
│ └── App.js


---

## ⚙️ התקנה והפעלה

### 1. הפעלת השרת (Backend)

```bash
cd server
npm install
node server.js

2. הפעלת הקליינט (Frontend)

cd client
npm install
npm start

🖼️ תכונות עיקריות
טופס הוספת מוצר הכולל שם, מחיר ותמונה.

הצגת כל המוצרים עם עיצוב בסיסי.

טעינת תמונות עם תמונת ברירת מחדל במקרה של שגיאה.

📌 דרישות
Node.js

MongoDB

npm

🚀 לעתיד (רעיונות לפיתוח נוסף)
אימות נתונים בטופס (ולידציה מתקדמת)

הוספת Firebase Authentication

מחיקת מוצרים / עדכון מוצרים

עיצוב עם Material UI / TailwindCSS




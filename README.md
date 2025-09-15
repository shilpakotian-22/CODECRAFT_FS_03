# Local Store E-commerce Platform — CODECRAFT_FS_03

# 🛍 ShopEase

ShopEase is a simple *e-commerce frontend* built with *HTML, CSS, and JavaScript*.  
It provides basic shopping features like user registration, login, wishlist, and cart management.


## Features

- User Registration & Login (stored in browser localStorage)  
- Save and update delivery address  
- Add/Remove products from Wishlist ❤  
- Add products to Cart with quantity tracking 
- Checkout simulation (clears the cart after placing an order)    
- Filter products by category (Fashion, Electronics, Home, Sports, All)  
- Responsive design with navbar, banners, and product grid  


## 🖼 Project Structure

CODECRAFT_FS_03/
│── backend/
│   ├── controllers/
│   │   ├── orderController.js
│   │   └── productController.js
│   ├── models/
│   │   ├── Order.js
│   │   ├── Product.js
│   │   └── User.js
│   ├── routes/
│   │   ├── orderRoutes.js
│   │   ├── productRoutes.js
│   │   └── userRoutes.js
│   ├── seedProducts.js
│   └── server.js
│
│── frontend/
│   ├── css/
│   ├── images/
│   │   ├── headphone.jpg
│   │   ├── shoe.jpg
│   │   └── tshirt.jpg
│   ├── js/
│   ├── cart.html
│   ├── index.html
│   └── product.html
│
│── .env
│── package.json
│── package-lock.json
│── README.md

### Tech Stack

Backend: Node.js, Express, Socket.IO, MongoDB

Frontend: HTML, CSS, JavaScript

Database: MongoDB



## 🛠 Setup Instructions

### Frontend
1. Open the index.html in any modern browser.
### Backend
1. Go inside backend folder 
   ```bash
   cd backend
   npm install
   node server.js
### MongoDB 
1. Database Name: shopease
2. Collection Name: users

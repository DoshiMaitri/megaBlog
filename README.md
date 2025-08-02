## 📰 MegaBlog

**MegaBlog** is a modern and responsive blog platform built with **React** and **Appwrite**. It allows users to register, log in, and publish blog posts. Authenticated users can browse all posts, while unauthenticated users are prompted to log in to access content.

---

### 🚀 Features

* ✨ User Authentication (Sign up, Login, Logout)
* 📝 Create, Read, Update, Delete (CRUD) blog posts
* 🖼 Post previews with featured images
* 🔐 Protected routes (only logged-in users can view posts)
* 🧱 Responsive layout using Tailwind CSS
* ⚙️ Appwrite for backend services
* 🧠 State management using Redux

---

### 🛠 Tech Stack

* **Frontend:** React, Redux, Tailwind CSS
* **Backend:** Appwrite (Auth + Database)
* **Build Tool:** Vite
* **React Router DOM:** Routing and navigation
* **Rich Text Editor:** TinyMCE

---

### 🧪 Setup Instructions

1. **Clone the repo**

    git clone https://github.com/YourUsername/megaBlog.git
    cd megaBlog

2. **Install dependencies**

    npm install

3. **Configure Appwrite**

* Create an Appwrite project
* Add Web Platform ((http://localhost:5173) or your dev URL)
* Set up:

  * Database with a collection (e.g., `posts`)
  * User Authentication
  * Permissions (read/write access)
* Add your Appwrite config :
    export default {
        appwriteUrl: "YOUR_APPWRITE_ENDPOINT",
        appwriteProjectId: "YOUR_PROJECT_ID",
        appwriteDatabaseId: "YOUR_DATABASE_ID",
        appwriteCollectionId: "YOUR_COLLECTION_ID"
    };

4. **Run the app**

    npm run dev

---

### 📸 Screenshots

### 🏠 Home Page
![Home](./screenshots/home.png)

### 🔐 Login Page
![Login](./screenshots/login.png)

### 📝 Signup Page
![Signup](./screenshots/signup.png)

### 👁️ View Post Page
![View Post](./screenshots/viewPost.png)

### ➕ Add Post Page
![Add Post](./screenshots/addPosts.png)

### 📋 All Posts Page
![All Posts](./screenshots/allPosts.png)

### ✏️ Edit Post Page
![Edit Post](./screenshots/editPost.png)

### 📄 License

This project is open source and available under the [MIT License](LICENSE).


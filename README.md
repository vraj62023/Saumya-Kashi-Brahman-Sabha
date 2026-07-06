# 🪔 Shri Saumya Kashi Brahman Sabha - Uttarkashi

A premium, full-stack MERN portal for the sacred temple in Uttarkashi. The application features a cinematic homepage, dynamic festival calendars, secure devotee identity profiles, an administrative dashboard, and Cloudinary-integrated media uploads.

## 📁 Project Structure

This project is set up as a unified monorepo:

*   `/backend` - Express.js REST API server with MongoDB schemas and routing.
*   `/frontend` - React.js user interface styled with Tailwind CSS and Vite.
*   `/package.json` - Root package settings to coordinate unified production builds.
*   `/.gitignore` - Git settings to safeguard credential directories and secrets.

---

## 🛠️ Local Development

### 1. Configure Environmental Variables

Create a `.env` file inside the `backend/` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

### 2. Run Locally (Coordinated Scripts)

Run the following commands from the root directory:

*   **Install dependencies**: `npm run install-all`
*   **Start Backend**: `npm run dev` or `npm start` (inside `backend/` directory)
*   **Start Frontend**: `npm run dev` (inside `frontend/` directory)

---

## 🚀 GitHub Push Instructions

Initialize Git and upload the project files to your GitHub repository:

1.  **Initialize Git**:
    ```bash
    git init
    ```
2.  **Add files to Git**:
    ```bash
    git add .
    ```
3.  **Commit the files**:
    ```bash
    git commit -m "feat: initial commit for unified MERN portal deployment"
    ```
4.  **Link to GitHub & Push**:
    Create a new repository on your GitHub account, copy the URL, and execute:
    ```bash
    git branch -M main
    git remote add origin YOUR_GITHUB_REPO_URL
    git push -u origin main
    ```

---

## ☁️ Render Production Deployment

Follow these settings to deploy the portal as a **single Render Web Service**:

1.  Sign in to [Render](https://render.com) and click **New > Web Service**.
2.  Connect your GitHub repository.
3.  Fill in the following configurations:
    *   **Name**: `uttarkashi-mandir` (or your preferred name)
    *   **Region**: Select a region closest to you
    *   **Branch**: `main`
    *   **Root Directory**: (Leave blank / root)
    *   **Runtime**: `Node`
    *   **Build Command**: `npm run build`
    *   **Start Command**: `npm start`
4.  Expand the **Advanced** section and add the following **Environment Variables**:
    *   `NODE_ENV` = `production`
    *   `MONGO_URI` = `YOUR_MONGODB_URI`
    *   `JWT_SECRET` = `YOUR_RANDOM_SECRET_KEY`
    *   `CLOUDINARY_CLOUD_NAME` = `YOUR_CLOUDINARY_NAME`
    *   `CLOUDINARY_API_KEY` = `YOUR_CLOUDINARY_API_KEY`
    *   `CLOUDINARY_API_SECRET` = `YOUR_CLOUDINARY_API_SECRET`
5.  Click **Deploy Web Service**. Render will automatically install dependencies, build the React frontend, and host the entire application statically from the Express backend!

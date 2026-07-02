<h1 align="center">🏥 Patient Record System</h1>

<p align="center">
  <b>A full-stack Node.js web application for managing patient health records.</b>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express" />
  <img src="https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" />
</p>

## 📖 About The Project

This project is a complete **Patient Record System** developed as part of a university module for *Emerging Technologies and Frameworks (ETF)*. 

It is designed to securely manage, search, and update patient medical records utilizing a modern, REST-based backend architecture and a cloud database.

## ✨ Key Features

*   **📝 Patient Registration:** Securely add new patients to the system with their medical details.
*   **🔍 Search & Retrieval:** Instantly search the database for specific patient records.
*   **🔄 Record Updates:** Edit and manage existing patient histories.
*   **☁️ Cloud Database:** Fully integrated with MongoDB Atlas for secure, cloud-based data storage.

## 🛠️ Technology Stack

*   **Backend:** Node.js, Express.js
*   **Database:** MongoDB Atlas (accessed via Mongoose ORM)
*   **Frontend:** HTML5, CSS3, Vanilla JavaScript (AJAX)
*   **Security:** `dotenv` for environment variable protection

## 🚀 Getting Started

### Prerequisites
*   Node.js installed on your machine.
*   A MongoDB Atlas Cluster (or local MongoDB server).

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/lochanachamod/PatientRecordSystem.git
    ```
2.  **Install Dependencies:**
    ```bash
    cd PatientRecordSystem
    npm install
    ```
3.  **Environment Variables:**
    *   Create a `.env` file in the root directory.
    *   Add your MongoDB connection string:
        ```env
        MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.../patientDB
        ```
4.  **Run the Server:**
    ```bash
    node server.js
    ```
5.  Open your browser and navigate to `http://localhost:3000`.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

# 🏦 Loan Approval Prediction using Machine Learning

A complete end-to-end Machine Learning project that predicts whether a loan application is likely to be approved based on applicant financial information. This project integrates **Python**, **Scikit-learn**, **Flask**, **HTML**, **CSS**, and **JavaScript** to provide an interactive web application.

---

## 📌 Project Overview

The Loan Approval Prediction System uses a **Random Forest Classifier** trained on historical loan application data to predict whether a loan will be approved.

The web application allows users to enter financial details and instantly receive a prediction along with the model's confidence score.

---

## 🚀 Features

- User-friendly Flask Web Application
- Loan Approval Prediction
- Random Forest Machine Learning Model
- Data Cleaning & Preprocessing
- Missing Value Handling
- Duplicate Removal
- Outlier Detection using IQR
- Interactive Prediction Interface
- Responsive Design
- Input Validation
- Prediction Confidence Score
- Error Handling

---

## 🛠️ Technologies Used

### Programming Language
- Python

### Machine Learning
- Scikit-learn
- Pandas
- NumPy

### Backend
- Flask

### Frontend
- HTML5
- CSS3
- JavaScript
- Font Awesome

### Model Serialization
- Joblib

---

## 📂 Project Structure

```
loan_approval/
│
├── Data/
│   ├── loan_approval.csv
│   └── clean2_loan_approval.csv
│
├── Model/
│   └── loan_approval_model.joblib
│
├── static/
│   ├── style.css
│   ├── script.js
│   └── images/
│       ├── loan.png
│       └── loan2.png
│
├── templates/
│   ├── layout.html
│   ├── navbar.html
│   ├── footer.html
│   ├── index.html
│   ├── predict.html
│   ├── result.html
│   ├── about.html
│   ├── features.html
│   ├── faq.html
│   ├── contact.html
│   └── 404.html
│
├── loan_code.ipynb
├── app.py
├── requirements.txt
├── README.md
└── .gitignore
```

---

## 📊 Dataset Features

The model uses the following input features:

- Annual Income
- Credit Score
- Loan Amount
- Years Employed

Target Variable:

- Loan Approved (Yes/No)

---

## 🧹 Data Preprocessing

The dataset was processed using the following techniques:

- Handling Missing Values
- Removing Duplicate Records
- Removing Leading/Trailing Spaces
- Outlier Detection using IQR Method
- Feature Selection
- Train-Test Split

---

## 🤖 Machine Learning Model

**Algorithm Used**

Random Forest Classifier

### Why Random Forest?

- High Accuracy
- Handles Non-linear Relationships
- Robust Against Overfitting
- Works Well with Structured Data

---

## 📈 Model Evaluation

Evaluation Metrics Used

- Accuracy Score
- Confusion Matrix
- Classification Report
- Prediction Probability

---

## 💻 Installation

### Clone Repository

```bash
git clone https://github.com/yourusername/loan-approval-prediction.git
```

### Navigate to Project Folder

```bash
cd loan-approval-prediction
```

### Install Dependencies

```bash
pip install -r requirements.txt
```

### Run Flask Application

```bash
python app.py
```

Open your browser:

```
http://127.0.0.1:5000
```

---

## 📷 Application Pages

- Home
- Loan Prediction
- Result
- Features
- About
- FAQ
- Contact
- Custom 404 Page

---

## 📌 Future Improvements

- User Authentication
- Prediction History
- Dashboard Analytics
- Database Integration
- Cloud Deployment
- Model Comparison
- Explainable AI (SHAP/LIME)

---

## 👨‍💻 Author

**Vidyanand Mahto**

Engineering Student | AI & Data Science Enthusiast

---

## ⭐ Support

If you found this project useful, consider giving it a ⭐ on GitHub.
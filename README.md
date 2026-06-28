# 💰 Loan Approval Prediction Using Machine Learning

A Machine Learning classification project that predicts whether a loan application will be approved based on applicant information and financial details.

The project demonstrates the complete machine learning workflow, including data preprocessing, feature engineering, outlier removal, model training, evaluation, and model deployment readiness.

---

## 📌 Features

* Loan approval prediction
* Data cleaning and preprocessing
* Missing value handling
* Duplicate removal
* Label Encoding
* Outlier Detection (IQR Method)
* Random Forest Classification
* Model evaluation with Accuracy, Confusion Matrix, and Classification Report
* Model saving using Joblib

---

## 🛠️ Technologies Used

* Python
* Pandas
* NumPy
* Scikit-learn
* Joblib
* Jupyter Notebook

---

## 📂 Project Structure

```text
loan-approval-prediction/
│
├── loan_code.ipynb
├── loan_approval_model.joblib
├── clean2_loan_approval.csv
├── requirements.txt
├── README.md
├── .gitignore
│
└── Data/
    └── loan_approval.csv
```

---

## 📊 Dataset

The dataset contains applicant information such as:

* Age
* Income
* Employment Status
* Credit Score
* Loan Amount
* Loan Term
* Other financial details

Target Variable:

* loan_approved

---

## ⚙️ Machine Learning Workflow

* Import Dataset
* Data Cleaning
* Missing Value Treatment
* Duplicate Removal
* Label Encoding
* Outlier Detection using IQR
* Feature Selection
* Train-Test Split
* Model Training
* Model Evaluation
* Model Saving using Joblib

---

## 🤖 Machine Learning Model

**Algorithm Used**

* Random Forest Classifier

---

## 📈 Evaluation Metrics

* Accuracy Score
* Confusion Matrix
* Classification Report

---

## 🚀 Installation

Clone the repository

```bash
git clone https://github.com/yourusername/loan-approval-prediction.git
```

Move to the project folder

```bash
cd loan-approval-prediction
```

Create a virtual environment

Windows

```bash
python -m venv venv
```

Activate

```bash
venv\Scripts\activate
```

Install dependencies

```bash
pip install -r requirements.txt
```

Run the notebook or Python script.

---

## 📊 Output

The trained model predicts whether a loan application is:

* ✅ Loan Approved
* ❌ Loan Not Approved

---

## 🔮 Future Improvements

* Flask Web Application
* Hyperparameter Tuning
* Feature Importance Visualization
* Cross Validation
* Model Comparison
* Deployment on Render or Streamlit

---

## 👨‍💻 Author

Vidyanand Mahto

---

## 📜 License

This project is licensed under the MIT License.

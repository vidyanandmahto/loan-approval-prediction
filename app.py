from flask import Flask, render_template, request
import joblib
import pandas as pd
import os

app = Flask(__name__)

MODEL_PATH = os.path.join("Model", "loan_approval_model.joblib")


model = joblib.load(MODEL_PATH)



@app.route("/")
def home():
    return render_template("index.html")


@app.route("/predict")
def predict_page():
    return render_template("predict.html")


@app.route("/about")
def about():
    return render_template("about.html")


@app.route("/features")
def features():
    return render_template("features.html")


@app.route("/faq")
def faq():
    return render_template("faq.html")


@app.route("/contact")
def contact():
    return render_template("contact.html")



@app.route("/predict", methods=["POST"])
def predict():

    data = {
        "income": float(request.form["income"]),
        "credit_score": float(request.form["credit_score"]),
        "loan_amount": float(request.form["loan_amount"]),
        "years_employed": float(request.form["years_employed"])
    }

    # ==========================
    # Input Validation
    # ==========================

    if data["income"] <= 0:
        return render_template(
            "result.html",
            status="error",
            prediction="Annual Income must be greater than ₹0."
        )

    if data["credit_score"] < 300 or data["credit_score"] > 900:
        return render_template(
            "result.html",
            status="error",
            prediction="Credit Score must be between 300 and 900."
        )

    if data["loan_amount"] <= 0:
        return render_template(
            "result.html",
            status="error",
            prediction="Loan Amount must be greater than ₹0."
        )

    if data["years_employed"] < 0:
        return render_template(
            "result.html",
            status="error",
            prediction="Years Employed cannot be negative."
        )

    if data["years_employed"] > 50:
        return render_template(
            "result.html",
            status="error",
            prediction="Years Employed cannot exceed 50 years."
        )

    # ==========================
    # Prediction
    # ==========================

    df = pd.DataFrame([data])

    prediction = model.predict(df)[0]

    probability = None
    if hasattr(model, "predict_proba"):
        probability = round(model.predict_proba(df)[0].max() * 100, 2)

    if prediction == 1:
        status = "approved"
        message = "Congratulations! Your loan is likely to be approved."
    else:
        status = "rejected"
        message = "Loan approval is unlikely based on the provided details."

    return render_template(
        "result.html",
        status=status,
        prediction=message,
        probability=probability
    )


@app.errorhandler(404)
def page_not_found(e):
    return render_template("404.html"), 404


if __name__ == "__main__":
    app.run(debug=True)
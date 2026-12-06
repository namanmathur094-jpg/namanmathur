
from flask import Flask, request, jsonify, render_template

app = Flask(__name__)

expenses = []


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/add-expense", methods=["POST"])
def add_expense():

    data = request.json

    expense = {
        "date": data["date"],
        "category": data["category"],
        "description": data["description"],
        "amount": float(data["amount"])
    }

    expenses.append(expense)

    return jsonify({"message": "Expense Added Successfully"})


@app.route("/get-expenses")
def get_expenses():

    total = 0

    for expense in expenses:
        total = total + expense["amount"]

    return jsonify({
        "expenses": expenses,
        "total": total
    })


@app.route("/delete-expense/<int:index>", methods=["DELETE"])
def delete_expense(index):

    if 0 <= index < len(expenses):
        expenses.pop(index)
        return jsonify({"message": "Expense Deleted"})

    return jsonify({"message": "Expense Not Found"}), 404


if __name__ == "__main__":
    app.run(debug=True)

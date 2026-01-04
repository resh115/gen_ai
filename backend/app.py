from flask import Flask, request, jsonify
from flask_cors import CORS
import os

app = Flask(__name__)
CORS(app)

UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

stored_text = ""

@app.route("/upload", methods=["POST"])
def upload_file():
    global stored_text

    if "file" not in request.files:
        return jsonify({"message": "No file uploaded"}), 400

    file = request.files["file"]
    filepath = os.path.join(UPLOAD_FOLDER, file.filename)
    file.save(filepath)

    # Read text (simple)
    with open(filepath, "r", errors="ignore") as f:
        stored_text = f.read()

    return jsonify({"message": "File uploaded and processed successfully"})

@app.route("/ask", methods=["POST"])
def ask_question():
    global stored_text
    data = request.json
    question = data.get("question", "")

    if stored_text == "":
        return jsonify({"answer": "No document uploaded yet."})
    
    if question.lower() in stored_text.lower():
        answer = "Yes, this topic exists in the document."
    else:
        answer = "Based on the uploaded document, this information is not found."

    return jsonify({"answer": answer})

if __name__ == "__main__":
    app.run(debug=True)

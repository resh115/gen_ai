function uploadFile() {
    const fileInput = document.getElementById("fileInput");
    const file = fileInput.files[0];

    if (!file) {
        alert("Please select a file");
        return;
    }

    const formData = new FormData();
    formData.append("file", file);

    fetch("http://localhost:5000/upload", {
        method: "POST",
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        alert(data.message);
    })
    .catch(() => {
        alert("File upload failed");
    });
}

function askQuestion() {
    const question = document.getElementById("questionInput").value;
    const answerBox = document.getElementById("answerBox");
    const loading = document.getElementById("loading");

    if (question.trim() === "") {
        alert("Please enter a question");
        return;
    }

    loading.classList.remove("hidden");
    answerBox.innerHTML = "";

    fetch("http://localhost:5000/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question })
    })
    .then(response => response.json())
    .then(data => {
        loading.classList.add("hidden");
        answerBox.innerHTML = `<b>Answer:</b><br>${data.answer}`;
    })
    .catch(() => {
        loading.classList.add("hidden");
        answerBox.innerHTML = "Error connecting to AI server";
    });
}

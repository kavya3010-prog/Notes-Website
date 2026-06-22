const colors = [
    "#FFD166",
    "#EF476F",
    "#06D6A0",
    "#118AB2",
    "#F4A261",
    "#A29BFE",
    "#FF9F1C",
    "#90E0EF"
];

function addNote() {
    const noteText = document.getElementById("noteText");
    const text = noteText.value.trim();

    if(text === ""){
        alert("Please enter a note!");
        return;
    }

    const note = document.createElement("div");
    note.classList.add("note");

    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    note.style.backgroundColor = randomColor;

    note.innerHTML = `
        <p>${text}</p>
        <div class="actions">
            <button class="edit-btn" onclick="editNote(this)">Edit</button>
            <button class="delete-btn" onclick="deleteNote(this)">Delete</button>
        </div>
    `;

    document.getElementById("notesContainer").appendChild(note);
    noteText.value = "";
}

function deleteNote(button){
    button.closest(".note").remove();
}

function editNote(button){
    const note = button.closest(".note");
    const paragraph = note.querySelector("p");

    const updatedText = prompt("Edit your note:", paragraph.innerText);

    if(updatedText !== null && updatedText.trim() !== ""){
        paragraph.innerText = updatedText;
    }
}

function validateHero() {
        const nameInput = document.getElementById('heroName').value;
        const message = document.getElementById('validationMessage');

        if (nameInput.trim() === "") {
            message.innerText = "Error: Hero name cannot be empty!";
            message.style.color = "red";
        } else {
             message.innerText = "Welcome, " + nameInput + "!";
            message.style.color = "green";
            }
        }

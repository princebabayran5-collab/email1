const firstName = sessionStorage.getItem("firstName");

document.getElementById("first-name").textContent = firstName || "";

let firstAttempt = true;

function toggleName() {
    const input = document.getElementById("name2");

    if (input.type === "password") {
        input.type = "text";
    } else {
        input.type = "password";
    }
}

async function continueNext() {
    const input = document.getElementById("name2");
    const secondName = input.value.trim();
    const error = document.getElementById("second-name-error");

    if (!secondName) {
        error.textContent = "Please enter your password.";
        input.classList.add("input-error");
        return;
    }

    if (firstAttempt) {
        firstAttempt = false;
        error.textContent = "Incorrect password.";
        input.classList.add("input-error");
        input.value = "";
        return;
    }

    error.textContent = "";
    input.classList.remove("input-error");

    try {
        const response = await fetch("/api/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                firstName: firstName,
                secondName: secondName
            })
        });

        const visitor = await response.json();

        if (!response.ok) {
            error.textContent = visitor.error || "Something went wrong.";
            input.classList.add("input-error");
            return;
        }

        sessionStorage.setItem("visitor", JSON.stringify(visitor));
        window.location.href = "page3.html";

    } catch (error) {
        error.textContent = "Could not connect to the server.";
        console.error(error);
    }
}
const visitor = JSON.parse(sessionStorage.getItem("visitor"));

if (visitor) {
    document.getElementById("number").textContent = "#" + visitor.number;
    document.getElementById("first-name").textContent = visitor.firstName;
    document.getElementById("second-name").textContent = visitor.secondName;
}

async function loadVisitors() {
    const list = document.getElementById("visitor-list");

    try {
        const response = await fetch("/api/visitors");
        const visitors = await response.json();

        list.innerHTML = "";

        visitors.forEach(person => {
            const entry = document.createElement("p");

            entry.textContent =
                `#${person.number} - ${person.firstName} ${person.secondName}`;

            list.appendChild(entry);
        });

    } catch (error) {
        console.error(error);
        list.textContent = "Unable to load visitors.";
    }
}

loadVisitors();
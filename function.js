async function krijoUser() {
    const user = document.getElementById('username').value;
    const pass = document.getElementById('password').value;
    const roli = document.getElementById('roli').value;
    const outputBox = document.getElementById('output');

    if(user === "" || pass === "") {
        alert("Të lutem plotëso Username dhe Fjalëkalimin!");
        return;
    }

    outputBox.style.display = "block";
    outputBox.innerHTML = "> Duke dërguar të dhënat te serveri Node.js...";
    

    try {
        // RREGULLIMI: Adresa duhet të jetë ekzaktë si në server.js
        const response = await fetch('http://localhost:3001/krijo-user', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
        username: user,
        password: pass,
        roli: roli
    })
});

        const result = await response.json();

        if (response.ok) {
            outputBox.innerHTML = `> SQL Server: ${result.message}<br>> Aksesi u krijua me sukses!`;
            outputBox.style.borderLeft = "3px solid #00ff00"; // Jeshile për sukses
        } else {
            outputBox.innerHTML = `> Gabim nga SQL: ${result.message || result.error}`;
            outputBox.style.borderLeft = "3px solid #ff0000"; // E kuqe për gabim
        }

    } catch (error) {
        outputBox.innerHTML = `> Gabim: Serveri nuk po përgjigjet! Sigurohu që terminali është i ndezur.`;
        outputBox.style.borderLeft = "3px solid #ff0000";
        console.error("Gabimi:", error);
    }
}
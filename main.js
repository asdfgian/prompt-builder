document.getElementById("generateBtn").addEventListener("click", () => {
    const role = document.getElementById("role").value.trim();
    const goal = document.getElementById("goal").value.trim();
    const detail = document.getElementById("detail").value;
    const tone = document.getElementById("tone").value;
    const extra = document.getElementById("extra").value.trim();

    if (!goal) {
        alert("Por favor, especifica al menos el objetivo del prompt.");
        return;
    }

    const prompt = `
        Rol: ${role ? role : "Actúa como un asistente experto en IA."}
        Tu tarea: ${goal}.
        Nivel de detalle: ${detail}.
        Estilo de respuesta: ${tone}.
        ${extra ? "Instrucciones adicionales: " + extra : ""}
    `.trim();

    const output = document.getElementById("output");
    const result = document.getElementById("promptResult");

    result.textContent = prompt;
    output.classList.remove("hidden");
});

document.getElementById("copyBtn").addEventListener("click", () => {
    const text = document.getElementById("promptResult").textContent;
    navigator.clipboard.writeText(text);
    alert("✅ Prompt copiado al portapapeles");
});

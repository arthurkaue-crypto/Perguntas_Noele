let listaPerguntas = [];

document.getElementById("arquivo").addEventListener("change", async function () {
    const file = this.files[0];
    if (!file) return;

    // Lê o arquivo .docx usando Mammoth
    const arrayBuffer = await file.arrayBuffer();

    mammoth.extractRawText({ arrayBuffer })
        .then(function (result) {
            const texto = result.value;

            // Divide por quebras de linha e filtra vazios
            listaPerguntas = texto
                .split("\n")
                .map(t => t.trim())
                .filter(t => t.length > 0);

            alert("Arquivo carregado! " + listaPerguntas.length + " perguntas encontradas.");
        })
        .catch(function (err) {
            console.log(err);
            alert("Erro ao ler o arquivo!");
        });
});

document.getElementById("btn").addEventListener("click", function () {
    if (listaPerguntas.length === 0) {
        alert("Carregue o arquivo Perguntas.docx primeiro!");
        return;
    }

    const aleatoria = listaPerguntas[Math.floor(Math.random() * listaPerguntas.length)];

    document.getElementById("resultado").textContent = aleatoria;
});

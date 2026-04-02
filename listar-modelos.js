require('dotenv').config();

async function descobrirModelos() {
    console.log("Buscando modelos disponíveis para a sua chave...");
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
        console.log("❌ Chave não encontrada no .env");
        return;
    }

    try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);
        const data = await response.json();

        if (data.error) {
            console.error("❌ Erro do Google:", data.error.message);
            return;
        }

        console.log("✅ Modelos liberados para você:");
        // Filtra só os modelos que servem para gerar texto (generateContent)
        const modelosDeTexto = data.models.filter(m => m.supportedGenerationMethods.includes("generateContent"));
        
        modelosDeTexto.forEach(m => {
            console.log(`- NOME EXATO: "${m.name.replace('models/', '')}"`);
        });

    } catch (error) {
        console.error("Erro na requisição:", error.message);
    }
}

descobrirModelos();
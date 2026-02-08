async function generateSpeech() {

    const text = document.getElementById("text").value;
    const lang = document.getElementById("language").value;
    const audio = document.getElementById("audio");

    if (!text) {
        alert("Please enter some text");
        return;
    }

    const API_KEY = "sk_9c3e1fbd55280edeb7ccd543c72f1a1b47160bd248d8209f";
    
    // Multilingual female voice
    const VOICE_ID = "cgSgspJ2msm6clMCkdW9";

    const response = await fetch(
        `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`,
        {
            method: "POST",
            headers: {
                "xi-api-key": API_KEY,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                text: text,
                model_id: "eleven_multilingual_v2",
                language: lang,
                voice_settings: {
                    stability: 0.4,
                    similarity_boost: 0.85
                }
            })
        }
    );

    const blob = await response.blob();
    audio.src = URL.createObjectURL(blob);
    audio.play();
}
/*
| -------- | ---- | ------------ | --------------------- |
| English  | en | Rachel       | EXAVITQu4vr4xnSDxMaL |
| Urdu     | ur | Bella (soft) | MF3mGyEYCl7XYWbV9V6O |
| Hindi    | hi | Elli         | TxGEqnHWrfWFTfGW9XjX |
| Spanish  | es | Camila       | pFZP5JQG7iQjIQuC4Bku |
| French   | fr | Charlotte    | XB0fDUnXU5powFXDhCwa |
| German   | de | Hannah       | cgSgspJ2msm6clMCkdW9 |
*/
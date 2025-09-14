let inp = document.querySelector("#myinp");
let i = document.querySelector(".fa.fa-search");

i.addEventListener("click", async () => {
    let word = inp.value.trim();
    if (!word) {
        alert("Please enter a word!");
        return;
    }

    try {
        let url = `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`;
        let output = await axios.get(url);

        let h = document.querySelector("#res");
        h.innerText = output.data[0].meanings[0].definitions[0].definition;

        let audioUrl = output.data[0].phonetics[0]?.audio;
        if (audioUrl) {
            let audioBtn = document.querySelector("#audioBtn");
            audioBtn.style.display = "inline-block";
            audioBtn.onclick = () => {
                let audio = new Audio(audioUrl);
                audio.play();
            };
        }
    } catch (error) {
        document.querySelector("#res").innerText = "Word not found!";
    }
});

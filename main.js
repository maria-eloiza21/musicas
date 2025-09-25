const buscarBtn = document.getElementById('buscar');
const inputMusica = document.getElementById('musica');
const audioSource = document.getElementById('audioSource');
const player = document.getElementById('player');
function removeOldScript() {
    const oldScript = document.getElementById('jsonpScript');
    if (oldScript) oldScript.remove();
}
buscarBtn.addEventListener('click', () => {
    const query = inputMusica.value.trim();
    if (!query) return alert('Digite o nome de uma música!');
    removeOldScript();
    const script = document.createElement('script');
    script.id = 'jsonpScript';
    script.src = `https://api.deezer.com/search?q=${encodeURIComponent(query)}&output=jsonp&callback=deezerCallback`;
    document.body.appendChild(script);
});
function deezerCallback(response) {
    if(response.data.length === 0){
        alert('Música não encontrada!');
        return;
    }
    const track = response.data[0];
    if(!track.preview){
        alert('Não há prévia disponível para esta música.');
        return;
    }
    document.querySelector('.track-art').style.backgroundImage = `url(${track.album.cover_medium})`;
    document.querySelector('.track-name').textContent = track.title;
    document.querySelector('.track-artistic').textContent = track.artist.name;

    audioSource.src = track.preview;
    player.load();
    player.play();
}

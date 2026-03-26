let songs = JSON.parse(localStorage.getItem("songs")) || [];
let songTable = document.getElementById("songTable");
let editId = null;

function renderSongs(data){
    songTable.innerHTML = "";
    data.forEach(song => {
        songTable.innerHTML += `
        <tr>
            <td>${song.id}</td>
            <td>${song.title}</td>
            <td>${song.artist}</td>
            <td>
                <button onclick="editSong(${song.id})">Sửa</button>
                <button onclick="deleteSong(${song.id})">Xóa</button>
            </td>
        </tr>
        `;
    });
}

function handleSubmit(){
    const titleInput = document.getElementById("title");
    const artistInput = document.getElementById("artist");
    const title = titleInput.value.trim();
    const artist = artistInput.value.trim();
    if(title === "" || artist === ""){
        alert("Không được để trống!");
        return;
    }
    if(editId === null){
        const newSong = {
            id: songs.length !== 0 ? songs[songs.length - 1].id + 1 : 1,
            title: title,
            artist: artist
        };

        songs.push(newSong);
    }
    else{
        songs = songs.map(song => {
            if(song.id === editId){
                return {...song, title, artist};
            }
            return song;
        });

        editId = null;
        document.getElementById("formTitle").innerText = "🎵 Thêm bài hát";
        document.getElementById("submitBtn").innerText = "Thêm";
    }
    localStorage.setItem("songs", JSON.stringify(songs));
    renderSongs(songs);
    titleInput.value = "";
    artistInput.value = "";
  }

function deleteSong(id){
    const confirmDelete = confirm("Bạn có chắc muốn xóa không?");
    if(confirmDelete){
        songs = songs.filter(song => song.id !== id);
        localStorage.setItem("songs", JSON.stringify(songs));
        renderSongs(songs);
    }
}

function editSong(id){
    const song = songs.find(song => song.id === id);
    document.getElementById("title").value = song.title;
    document.getElementById("artist").value = song.artist;
    editId = id;
    document.getElementById("formTitle").innerText = "✏️ Sửa bài hát";
    document.getElementById("submitBtn").innerText = "Cập nhật";
}

function searchSong(){
    const keyword = document.getElementById("search").value.toLowerCase();
    const result = songs.filter(song => 
        song.title.toLowerCase().includes(keyword)
    );
    renderSongs(result);
}
renderSongs(songs);
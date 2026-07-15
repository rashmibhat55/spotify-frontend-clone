const songs = [

"Top Hits",

"Workout",

"Chill",

"Party",

"Romantic"

];

let currentSong = 0;

let playing = false;

const playBtn = document.getElementById("playBtn");

const nextBtn = document.getElementById("nextBtn");

const prevBtn = document.getElementById("prevBtn");

const songTitle = document.getElementById("songTitle");

playBtn.addEventListener("click",function(){

playing=!playing;

if(playing){

playBtn.innerHTML="⏸";

}

else{

playBtn.innerHTML="▶";

}

});

nextBtn.addEventListener("click",function(){

currentSong++;

if(currentSong>=songs.length){

currentSong=0;

}

songTitle.innerHTML=songs[currentSong];

});

prevBtn.addEventListener("click",function(){

currentSong--;

if(currentSong<0){

currentSong=songs.length-1;

}

songTitle.innerHTML=songs[currentSong];

});
const maPlaylist = document.querySelector('.playlist')
const favoris = document.querySelector('.favor')
const allLike = [...document.querySelectorAll('.fa-regular fa-heart')]
const lancePlay = [...document.querySelectorAll('.lancePlay')]
const song = document.querySelector('#song')
const start = document.querySelector('#start')
const end = document.querySelector('#end')
const prevBtn = document.querySelector('.prevBtn')
const nextBtn = document.querySelector('.nextBtn')
const playBtn = document.querySelector('.playBtn')
const titre = document.querySelector('.title')
const chanteur = document.querySelector('.artist')
const progresSong = document.querySelector('#progress')
const picture = document.querySelector('#picture')

const allMusics = [

    {
        audio: 'songs/Yuma_Love__Radio_Edit_(256k).mp3',
        artist: 'Yuma',
        title: 'YUMA LOVE',
        image: 'images/pexels-ahmetyuksek-32377813.jpg'
    },
    {
        audio: 'songs/6IX9INE_-_MALA__Lyrics_(256k).mp3',
        artist: '6xNine',
        title: 'MALA',
        image: 'images/pexels-cottonbro-6864494.jpg'
    },
    {
        audio: 'songs/21_Savage_-_redrum__Official_Music_Video_(256k).mp3',
        artist: '21Savage',
        title: 'REDRUM',
        image: 'images/pexels-cottonbro-6875119.jpg'
    },
    {
        audio: 'songs/Boi_Chase__-_Darling__Focus___Glitch_Live_Session(256k).mp3',
        artist: 'Boi chase',
        title: 'FOCUS',
        image: 'images/pexels-cottonbro-6875742.jpg'
    },
    {
        audio: 'songs/CUANDO_SE_TE_MOJA_LA_TAREA__FUNK_(256k).mp3',
        artist: 'Moja',
        title: 'LA TAREA',
        image: 'images/pexels-davegarcia-32404132.jpg'
    },
    {
        audio: 'songs/Favé_-_FLASHBACK_ft._Gazo__Clip_Officiel_(140).m4a',
        artist: 'Fave & Gazo',
        title: 'FLASHBACK',
        image: 'images/pexels-elifnur-gokmenoglu-54877017-13233605.jpg'
    },
    {
        audio: 'songs/Gaëlle_-_Foutaise_ft_@FreshLapeufra___Clip_officiel_(256k).mp3',
        artist: 'Gaelle',
        title: 'FOUTAISE',
        image: 'images/pexels-eva-bronzini-6261275.jpg'
    },
    {
        audio: 'songs/If_We_Being_Rëal_[Official_Audio](256k).mp3',
        artist: 'Landa',
        title: 'IF WE BEING REAL',
        image: 'images/pexels-fotios-photos-23833883.jpg'
    },
    {
        audio: 'songs/JNR_CHOI,_Sam_Tompkins_-_TO_THE_MOON__Official_Music_Video_(256k).mp3',
        artist: 'Jnr choi',
        title: 'TO THE MOON',
        image: 'images/pexels-koolshooters-6621706.jpg'
    },
    {
        audio: 'songs/MHD_-_Maman_j_ai_mal(256k).mp3',
        artist: 'Mhd',
        title: 'MAMAN JAI MAL',
        image: 'images/pexels-lany-12801797.jpg'
    },
    {
        audio: 'songs/Michael_Jackson_-__This_Time_Around_Lyrics_中文字幕(256k).mp3',
        artist: 'Michael Jackson',
        title: 'TIME AROUND',
        image: 'images/pexels-mahdi-yousefi-1276588-2885788.jpg'
    },
    {
        audio: 'songs/Montagem_Braskil_Drivon_Rítmica_2__Ultra_Slowed_(256k).mp3',
        artist: 'Braksil',
        title: 'MONTAGEM',
        image: 'images/pexels-monstera-17332012.jpg'
    },
    {
        audio: 'songs/PASSO_BEM_SOLTO_-___Slowed___-_ATLXS(256k).mp3',
        artist: 'Slowed',
        title: 'PASSO BEM SOLTO',
        image: 'images/pexels-rana-aldemir-2151415483-32072555.jpg'
    },
    {
        audio: 'songs/Peaches___X_Equis___Slowed_Reverb___Lofi_lullabies(256k).mp3',
        artist: 'Peaches & Equis',
        title: 'SLOWED REVERB',
        image: 'images/pexels-roman-odintsov-5061198.jpg'
    },
    {
        audio: 'songs/POP_SMOKE_-_DIOR__OFFICIAL_VIDEO_(251).mp3',
        artist: 'Pop smoke',
        title: 'DIOR',
        image: 'images/pexels-tima-miroshnichenko-6827400.jpg'
    }

]

const icon = document.querySelector('#icon')
let isPlaying = false
playBtn.addEventListener('click', (e) => {

    if (isPlaying) {
        song.pause()
        playBtn.innerHTML = '<i class="fa-solid fa-pause" id="icon">'
    } else {
        song.play()
        playBtn.innerHTML = 'S'
    }
    isPlaying = !isPlaying
})

let currentSong = 0
function loadSong (index) {
    const music = allMusics[index]
    song.src = music.audio
    picture.src = music.image
    titre.textContent = music.title
    chanteur.textContent = music.artist
}

prevBtn.addEventListener('click', (e) => {
    if (currentSong - 1 < 0) {
        currentSong = allMusics.length - 1
    } else {
        currentSong--
    }
    loadSong(currentSong)
    if (isPlaying) song.play()
})

nextBtn.addEventListener('click', (e) => {
    currentSong = (currentSong + 1) % allMusics.length
    loadSong(currentSong)
    if (isPlaying) song.play()
})

song.addEventListener('timeupdate', () => {
    progresSong.value = (song.currentTime / song.duration) * 100
    start.textContent = formatTime(song.currentTime)
    end.textContent = formatTime(song.duration)
})
function formatTime (seconds) {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds%60)
    return `${mins<10 ? '0' : ''}${mins}:${secs<10 ? '0' : ''}${secs}`
}

progresSong.addEventListener('input', () => {
    song.currentTime = (progresSong.value / 100) * song.duration
})

const play0 = lancePlay[0]
const play1 = lancePlay[1]
const play2 = lancePlay[2]
const play3 = lancePlay[3]
const play4 = lancePlay[4]
const play5 = lancePlay[5]
const play6 = lancePlay[6]
const play7 = lancePlay[7]
const play8 = lancePlay[8]
const play9 = lancePlay[9]
const play10 = lancePlay[10]
const play11 = lancePlay[11]
const play12 = lancePlay[12]
const play13 = lancePlay[13]
const play14 = lancePlay[14]

play0.addEventListener('click', () => {
    loadSong(0)
    song.play()
})
play1.addEventListener('click', () => {
    loadSong(1)
    song.play()
})
play2.addEventListener('click', () => {
    loadSong(2)
    song.play()
})
play3.addEventListener('click', () => {
    loadSong(3)
    song.play()
})
play4.addEventListener('click', () => {
    loadSong(4)
    song.play()
})
play5.addEventListener('click', () => {
    loadSong(5)
    song.play()
})
play6.addEventListener('click', () => {
    loadSong(6)
    song.play()
})
play7.addEventListener('click', () => {
    loadSong(7)
    song.play()
})
play8.addEventListener('click', () => {
    loadSong(8)
    song.play()
})
play9.addEventListener('click', () => {
    loadSong(9)
    song.play()
})
play10.addEventListener('click', () => {
    loadSong(10)
    song.play()
})
play11.addEventListener('click', () => {
    loadSong(11)
    song.play()
})
play12.addEventListener('click', () => {
    loadSong(12)
    song.play()
})
play13.addEventListener('click', () => {
    loadSong(13)
    song.play()
})
play14.addEventListener('click', () => {
    loadSong(14)
    song.play()
})






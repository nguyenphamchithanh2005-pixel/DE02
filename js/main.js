document.addEventListener('DOMContentLoaded', () => {

    /* --- GLOBAL: MENU & FOOTER --- */
    window.toggleMenu = function() {
        document.getElementById('navLinks').classList.toggle('active');
    };
    const yearSpan = document.getElementById('year');
    if(yearSpan) yearSpan.textContent = new Date().getFullYear();


    /* --- INDEX: ABOUT - CONTACT - QUIZ --- */
    
    // 1. About (Sở thích & Prompt & Đổi màu nền)
    const hobbies = document.querySelectorAll('.hobby-item');
    const aboutSec = document.getElementById('about');
    hobbies.forEach(item => {
        item.addEventListener('click', () => {
            const desc = prompt(`Bạn thích "${item.innerText}" vì lý do gì?`);
            if(desc) {
                alert("Đã lưu ghi chú: " + desc);
                if(aboutSec) aboutSec.style.backgroundColor = "#eaf2f8";
            }
        });
    });

    // 2. Contact (Validation & LocalStorage)
    const contactForm = document.getElementById('contactForm');
    if(contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('cName').value.trim();
            const email = document.getElementById('cEmail').value.trim();
            const msg = document.getElementById('cMsg').value.trim();

            if(!name || !msg) { alert("Vui lòng nhập tên và tin nhắn!"); return; }
            if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { alert("Email không hợp lệ!"); return; }

            const data = { name, email, msg, date: new Date().toISOString() };
            localStorage.setItem('contactData', JSON.stringify(data));

            if(confirm("Gửi thành công! Dữ liệu đã lưu. Reset form?")) contactForm.reset();
        });
    }

    // 3. Quiz (Bài 34)
    window.checkQuiz = function() {
        let score = 0;
        const q1 = document.querySelector('input[name="q1"]:checked');
        const q2 = document.querySelector('input[name="q2"]:checked');
        const resEl = document.getElementById('quizResult');

        if(q1 && q1.value === 'b') score++;
        if(q2 && q2.value === 'b') score++;
        if(resEl) resEl.innerText = `Kết quả: ${score}/2 câu đúng.`;
    };


    /* --- BAI 01: GALLERY --- */
    window.changeImage = function(thumb) {
        const mainImg = document.getElementById('current-img');
        const allThumbs = document.querySelectorAll('.thumb');
        
        mainImg.style.opacity = 0.5;
        setTimeout(() => {
            mainImg.src = thumb.src;
            mainImg.style.opacity = 1;
        }, 200);

        allThumbs.forEach(t => t.classList.remove('active-thumb'));
        thumb.classList.add('active-thumb');
    };


    /* --- BAI 02: GAME ĐOÁN SỐ --- */
    const guessInput = document.getElementById('guessInput');
    if(guessInput) {
        let target = Math.floor(Math.random() * 101) + 50;
        let count = 0;
        window.checkGame = function() {
            const val = parseInt(guessInput.value);
            const msg = document.getElementById('gameMsg');
            const countEl = document.getElementById('attempts');

            if(isNaN(val) || val < 50 || val > 150) { msg.textContent = "Nhập số từ 50-150!"; return; }
            count++; countEl.textContent = count;

            if(val === target) {
                msg.textContent = `CHÍNH XÁC! Số là ${target}`; msg.style.color = "green";
                createConfetti();
            } else if(val < target) { msg.textContent = "Thấp quá ⬆️"; msg.style.color = "orange"; } 
            else { msg.textContent = "Cao quá ⬇️"; msg.style.color = "orange"; }
        };

        function createConfetti() {
            for(let i=0; i<30; i++) {
                const c = document.createElement('div');
                c.className = 'confetti';
                c.style.left = Math.random()*100 + 'vw';
                c.style.background = `hsl(${Math.random()*360},100%,50%)`;
                document.body.appendChild(c);
                setTimeout(()=>c.remove(), 3000);
            }
        }
    }


    /* --- BAI 03: MUSIC PLAYER --- */
    const audio = document.getElementById('mainAudio');
    if(audio) {
        const songs = [
            { name: "Song A", artist: "Artist 1", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
            { name: "Song B", artist: "Artist 2", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
            { name: "Song C", artist: "Artist 3", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" }
        ];

        let index = 0; let isRandom = false; let isRepeat = false;
        
        const titleEl = document.getElementById('mTitle');
        const artistEl = document.getElementById('mArtist');
        const diskEl = document.querySelector('.disk');
        const playBtn = document.getElementById('playBtn');
        const progress = document.getElementById('progressBar');
        const playlist = document.getElementById('playlist');

        function loadSong(i) {
            titleEl.textContent = songs[i].name;
            artistEl.textContent = songs[i].artist;
            audio.src = songs[i].src;
            renderPlaylist();
        }

        function renderPlaylist() {
            playlist.innerHTML = '';
            songs.forEach((s, i) => {
                const div = document.createElement('div');
                div.className = 'song-item';
                div.style.color = (i === index) ? '#3498db' : 'white';
                div.innerHTML = `<span>${s.name}</span> <small>${s.artist}</small>`;
                div.onclick = () => { index = i; loadSong(index); playAudio(); };
                playlist.appendChild(div);
            });
        }

        function playAudio() {
            audio.play();
            diskEl.classList.add('playing');
            playBtn.innerText = '⏸';
        }

        window.togglePlay = function() {
            if(audio.paused) playAudio();
            else {
                audio.pause();
                diskEl.classList.remove('playing');
                playBtn.innerText = '▶';
            }
        };

        window.nextSong = function() {
            if(isRandom) index = Math.floor(Math.random() * songs.length);
            else index = (index + 1) % songs.length;
            loadSong(index); playAudio();
        };

        window.prevSong = function() {
            index = (index - 1 + songs.length) % songs.length;
            loadSong(index); playAudio();
        };

        window.toggleShuffle = function(btn) {
            isRandom = !isRandom; isRepeat = false;
            btn.classList.toggle('active-btn');
            document.getElementById('repeatBtn').classList.remove('active-btn');
        };

        window.toggleRepeat = function(btn) {
            isRepeat = !isRepeat; isRandom = false;
            btn.classList.toggle('active-btn');
            document.getElementById('shuffleBtn').classList.remove('active-btn');
        };

        audio.addEventListener('timeupdate', () => {
            if(audio.duration) progress.style.width = (audio.currentTime / audio.duration * 100) + '%';
        });

        audio.addEventListener('ended', () => {
            if(isRepeat) { audio.currentTime = 0; playAudio(); }
            else nextSong();
        });

        loadSong(index);
    }
});
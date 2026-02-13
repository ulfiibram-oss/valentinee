let heartClickCount = 0;
let totalClicks = 0;
let userName = "Sayangku";

const memoryStories = [
    {
        title: "Kencan Pertama Kita",
        content: "Aku masih ingat dengan jelas hari itu. Kamu datang dengan senyum yang membuat hatiku berdebar. Kita mengobrol selama berjam-jam sampai lupa waktu. Itu adalah awal dari segalanya. Dari hari itu, aku tahu bahwa kamu adalah seseorang yang spesial."
    },
    {
        title: "Momen Lucu Yang Tak Terlupakan",
        content: "Ingat saat kita tersesat dan malah menemukan tempat makan enak? Atau saat kamu salah ucap kata dan kita ketawa sampai perut sakit? Setiap kesalahan kecil bersamamu selalu berubah menjadi kenangan manis yang membuatku tersenyum."
    },
    {
        title: "Kejutan Yang Membuatku Terharu",
        content: "Kamu selalu tahu cara membuatku bahagia. Setiap kejutan kecil, setiap perhatian detail, setiap usahamu untuk membuatku tersenyum - semua itu tidak pernah terlewatkan. Kamu membuat hari-hari biasa menjadi istimewa."
    },
    {
        title: "Petualangan dan Perjalanan Kita",
        content: "Dari pantai hingga gunung, dari kota hingga desa, setiap tempat yang kita kunjungi bersama selalu menjadi petualangan yang tak terlupakan. Bukan tentang tempatnya, tapi tentang siapa yang menemani. Dan bersamamu, kemana saja menjadi sempurna."
    },
    {
        title: "Pesan-Pesan Cinta Kita",
        content: "Setiap 'good morning' dan 'good night' darimu, setiap chat random di tengah hari, setiap emoticon yang kamu kirim - semua itu adalah bagian kecil yang membentuk cerita cinta kita. Kamu selalu ada, dan itu yang paling berarti."
    },
    {
        title: "Malam-Malam Romantis",
        content: "Malam berbintang yang kita habiskan di balkon, bicara tentang mimpi dan masa depan. Atau malam hujan dimana kita hanya duduk berdua, mendengarkan suara rintik air. Setiap malam bersamamu adalah malam yang ingin kuulangi terus."
    }
];

const galleryMessages = [
    {
        title: "Pertama Kali Bertemu",
        content: "Aku tidak akan pernah melupakan hari pertama kali kita bertemu. Mata kita bertemu, dan entah bagaimana aku tahu bahwa hidupku akan berubah. Kamu berdiri di sana dengan senyum yang hangat, dan hatiku langsung merasa seperti menemukan rumah."
    },
    {
        title: "Perayaan Ulang Tahun",
        content: "Setiap ulang tahun yang kita rayakan bersama adalah pesta kecil yang penuh cinta. Lilin, kue, dan tawa - tapi yang paling berharga adalah kehangatan kebersamaan kita. Terima kasih sudah membuat setiap tahun lebih indah."
    },
    {
        title: "Petualangan Kita",
        content: "Dari jalan-jalan spontan hingga liburan yang terencana, setiap petualangan kita adalah bab baru dalam cerita kita. Kamu membuat setiap destinasi terasa seperti surga, karena yang penting adalah kita bersama."
    },
    {
        title: "Momen Makan Bersama",
        content: "Makan bersama bukan hanya tentang makanan, tapi tentang percakapan hangat, tawa terbahak, dan tatapan mata yang penuh cinta. Dari restoran fancy hingga warung pinggir jalan, semuanya spesial karena kita berdua."
    },
    {
        title: "Sunset Romantis",
        content: "Sunset yang kita nikmati bersama selalu terasa magis. Langit yang berubah warna, angin yang sepoi-sepoi, dan tanganmu yang menggenggam tanganku. Tidak ada pemandangan yang lebih indah dari melihat sunset bersamamu."
    },
    {
        title: "Perayaan Spesial",
        content: "Setiap momen spesial yang kita rayakan - anniversary, pencapaian, atau bahkan hari biasa yang kita jadikan istimewa. Kamu selalu tahu cara membuat setiap hari terasa seperti celebration. Aku bersyukur untuk setiap momen."
    }
];

// Create particles
function createParticles() {
    const particles = document.getElementById('particles');
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * 100 + 'vw';
            particle.style.width = particle.style.height = (Math.random() * 4 + 2) + 'px';
            particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
            particle.style.animationDelay = Math.random() * 5 + 's';
            particles.appendChild(particle);
            
            setTimeout(() => particle.remove(), 20000);
        }, i * 200);
    }
}

setInterval(createParticles, 5000);
createParticles();

// Update click counter
function updateClicks() {
    totalClicks++;
    document.getElementById('clickCounter').textContent = totalClicks;
}

// Custom Alert
function showAlert(title, message) {
    document.getElementById('alertTitle').innerHTML = title;
    document.getElementById('alertMessage').innerHTML = message;
    document.getElementById('alertOverlay').classList.add('show');
    document.getElementById('customAlert').classList.add('show');
}

function closeAlert() {
    document.getElementById('alertOverlay').classList.remove('show');
    document.getElementById('customAlert').classList.remove('show');
}

// Create sparkles
function createSparkles(x, y, count = 12) {
    for (let i = 0; i < count; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.innerHTML = '✦';
        sparkle.style.left = x + 'px';
        sparkle.style.top = y + 'px';
        sparkle.style.color = ['#fff', '#fecaca', '#fca5a5'][Math.floor(Math.random() * 3)];
        document.body.appendChild(sparkle);
        
        setTimeout(() => sparkle.remove(), 1500);
    }
}

// Title Click
function titleClick() {
    updateClicks();
    createSparkles(window.innerWidth / 2, 150);
    showAlert('Hari Valentine', 
        'Hari ini istimewa karena aku bisa merayakan orang paling penting dalam hidupku - kamu. Terima kasih sudah menjadi segalanya bagiku.');
}

// Heart Click
function heartClick() {
    heartClickCount++;
    updateClicks();
    document.getElementById('heartCounter').textContent = heartClickCount;
    
    createSparkles(window.innerWidth / 2, window.innerHeight / 2, 20);

    const messages = [
        'Kamu membuat jantungku berdetak lebih cepat',
        'Setiap hari bersamamu adalah berkah',
        'Kamu adalah petualangan terbaikku',
        'Cintaku padamu tumbuh lebih kuat setiap hari',
        'Kamu melengkapiku dalam segala hal'
    ];

    if (heartClickCount % 5 === 0) {
        showAlert('Pesan Untukmu', messages[Math.floor(Math.random() * messages.length)]);
    }
}

// Love Message
function loveMessage() {
    updateClicks();
    const messages = [
        'Kamu adalah puisi yang tak pernah bisa kutulis, lagu yang tak pernah bisa kunyanyikan, dan mimpi yang tak ingin kubangunkan darinya.',
        'Di matamu, aku melihat masa depanku. Di senyummu, aku temukan kebahagiaanku. Di hatimu, aku menemukan rumahku.',
        'Setiap momen yang kuhabiskan bersamamu adalah momen yang kusimpan sebagai harta karun. Kamu adalah hari ini dan semua hari esokku.',
        'Kamu bukan hanya kekasihku, tapi juga sahabat terbaikku, tempat curhatku, segalanya bagiku.',
        'Bersamamu, aku menemukan cinta yang melampaui semua pengertian dan mengisi setiap sudut jiwaku.',
        'Kamu adalah alasan aku percaya pada cinta, alasan aku tersenyum, dan alasan jantungku berdetak.'
    ];
    
    createSparkles(window.innerWidth / 2, window.innerHeight / 2);
    showAlert('Dari Hatiku', messages[Math.floor(Math.random() * messages.length)]);
}

// Ask Name
function askName() {
    updateClicks();
    showAlert('Personalisasi Pengalaman Ini', 
        '<input type="text" class="input-box" id="nameInput" placeholder="Masukkan namamu..." onkeypress="if(event.key===\'Enter\') saveName()"><br><button class="alert-btn" onclick="saveName()" style="margin-top: 15px;">Simpan</button>');
    setTimeout(() => {
        const input = document.getElementById('nameInput');
        if (input) input.focus();
    }, 100);
}

function saveName() {
    const input = document.getElementById('nameInput');
    if (input && input.value.trim() !== '') {
        userName = input.value.trim();
        document.getElementById('nameDisplay').textContent = userName;
        closeAlert();
        setTimeout(() => {
            showAlert('Selamat Datang, ' + userName, 
                'Nama yang indah untuk jiwa yang cantik. Aku sangat bersyukur memilikimu dalam hidupku.');
        }, 300);
    }
}

// Love Quiz
function loveQuiz() {
    updateClicks();
    const questions = [
        {
            q: 'Apa yang membuat hubungan kita spesial?',
            answers: ['Koneksi mendalam yang kita punya', 'Cara kita saling mengerti', 'Semua tentang kita berdua']
        },
        {
            q: 'Apa yang paling kamu hargai dari kita?',
            answers: ['Kenangan yang kita ciptakan', 'Kepercayaan yang kita bangun', 'Cinta yang tumbuh setiap hari']
        },
        {
            q: 'Bagaimana kamu melihat masa depan kita?',
            answers: ['Membangun hidup bersama', 'Menciptakan kenangan tak terbatas', 'Tumbuh lebih kuat dalam cinta']
        }
    ];

    const randomQ = questions[Math.floor(Math.random() * questions.length)];
    const optionsHtml = randomQ.answers.map((a, i) => 
        `<button class="alert-btn" onclick="quizAnswer(${i})" style="margin: 8px; display: block; width: 100%;">${a}</button>`
    ).join('');
    
    showAlert(randomQ.q, optionsHtml);
}

function quizAnswer(index) {
    closeAlert();
    setTimeout(() => {
        showAlert('Jawaban yang Sempurna', 
            'Apapun yang kamu pilih, ketahuilah bahwa setiap momen bersamamu adalah tempat yang ingin kutuju. Kamu adalah pilihan sempurnaku.');
    }, 300);
}

// Generate Love Letter
function generateLoveLetter() {
    updateClicks();
    const letters = [
        {
            salutation: `${userName} Tersayang,`,
            body: `Saat aku menulis ini, hatiku dipenuhi emosi yang hampir tak bisa ditangkap oleh kata-kata. Kamu telah menjadi pusat alam semestaku, detak di jantungku, dan cahaya dalam hidupku.

Setiap hari bersamamu adalah hadiah yang kusyukuri. Kehadiranmu membawaku kedamaian, tawamu mengisi hatiku dengan kegembiraan, dan cintamu memberiku kekuatan.

Aku berjanji akan berdiri di sampingmu di setiap musim kehidupan, mendukung mimpi-mimpimu, merayakan kemenanganmu, dan menghiburmu di saat-saat sulit.

Kamu adalah selamanya bagiku.`,
            signature: 'Dengan segenap cinta,<br>Selalu milikmu'
        },
        {
            salutation: `Untuk ${userName},`,
            body: `Sejak kamu masuk dalam hidupku, segalanya berubah. Kamu membawa warna di hari-hari kelabuku, kehangatan di malam-malam dinginku, dan makna dalam eksistensiku.

Kebaikanmu menyentuh jiwaku, senyummu menerangi duniaku, dan cintamu melengkapiku dengan cara yang tak pernah kubayangkan.

Aku ingin menghabiskan setiap matahari terbit dan terbenam bersamamu, menciptakan kenangan yang akan bertahan selamanya. Kamu bukan hanya pasanganku, tapi jiwa kembar, sahabat terbaik, segalanya bagiku.

Terima kasih telah memilihku, mencintaiku, menjadi dirimu.`,
            signature: 'Selamanya milikmu,<br>Dengan cinta tanpa batas'
        },
        {
            salutation: `${userName}, Cintaku,`,
            body: `Waktu seperti berhenti saat aku bersamamu. Di matamu, aku melihat masa depan yang penuh kebahagiaan, petualangan, dan cinta tanpa syarat.

Kamu menginspirasi aku untuk menjadi lebih baik, bermimpi lebih besar, dan mencintai lebih dalam. Bersamamu, aku menemukan arti sejati dari memberikan hatiku sepenuhnya kepada seseorang.

Aku berjanji akan menghargaimu, menghormatimu, membuatmu tertawa, dan memelukmu erat. Kamu pantas mendapat semua cinta di dunia, dan aku akan menghabiskan seumur hidupku untuk mencoba memberikannya padamu.

Kamu adalah hari ini dan semua hari esokku.`,
            signature: 'Selalu dan selamanya,<br>Milikmu sepenuhnya'
        }
    ];

    const letter = letters[Math.floor(Math.random() * letters.length)];
    
    const letterHTML = `
        <div class="love-letter-container">
            <div class="love-letter">
                <div class="salutation">${letter.salutation}</div>
                ${letter.body.split('\n\n').map(p => `<p>${p}</p>`).join('')}
                <div class="signature">${letter.signature}</div>
            </div>
        </div>
    `;

    document.getElementById('alertMessage').innerHTML = letterHTML;
    document.getElementById('alertTitle').innerHTML = 'Surat Cinta Untukmu';
    document.getElementById('alertOverlay').classList.add('show');
    document.getElementById('customAlert').classList.add('show');
}

// Date Idea
function dateIdea() {
    updateClicks();
    const ideas = [
        'Makan malam romantis dengan lilin di bawah bintang-bintang, hanya kita berdua berbagi cerita dan mimpi',
        'Jalan-jalan saat sunset di pantai, bergandengan tangan, menonton langit melukis dirinya dengan warna-warna cinta',
        'Nonton film favorit di rumah dengan camilan enak dan pelukan tanpa akhir',
        'Piknik dadakan di taman yang indah, dikelilingi alam dan kebersamaan kita',
        'Liburan akhir pekan ke tempat yang belum pernah kita kunjungi, menciptakan kenangan baru bersama',
        'Kursus memasak dimana kita belajar membuat makanan favorit satu sama lain',
        'Kunjungan ke galeri seni diikuti dengan ngopi dan percakapan mendalam',
        'Road trip spontan tanpa tujuan, hanya kita dan jalan terbuka',
        'Malam menatap bintang jauh dari lampu kota, menemukan konstelasi dan membuat harapan',
        'Kelas menari untuk belajar tarian romantis bersama, bergerak sebagai satu'
    ];

    const idea = ideas[Math.floor(Math.random() * ideas.length)];
    showAlert('Petualangan Kita Selanjutnya', idea + '<br><br>Yang paling penting adalah kita bersama. Setiap momen bersamamu sempurna.');
}

// Love Calculator
function loveCalculator() {
    updateClicks();
    const percentage = Math.floor(Math.random() * 10) + 91;
    
    const messages = {
        100: 'Kesempurnaan Mutlak — Cinta yang ditulis di bintang',
        99: 'Hampir Sempurna — Ikatan yang melampaui segalanya',
        98: 'Kecocokan Luar Biasa — Dua jiwa yang selaras sempurna',
        97: 'Koneksi Istimewa — Cinta yang menginspirasi',
        96: 'Chemistry Menakjubkan — Bersama kalian tak terkalahkan',
        95: 'Ikatan Extraordinary — Hubungan yang dibangun untuk bertahan',
        94: 'Persatuan Magnificent — Cinta dalam bentuk paling murni',
        93: 'Harmoni Wonderful — Hati berdetak sebagai satu',
        92: 'Sinkronisasi Indah — Saling melengkapi sempurna',
        91: 'Kompatibilitas Excellent — Perpaduan yang dibuat dengan hati-hati'
    };

    const message = messages[percentage];
    createSparkles(window.innerWidth / 2, window.innerHeight / 2);
    
    showAlert('Skor Cinta Kita', 
        `<div style="font-size: 4rem; color: #fecaca; margin: 20px 0; font-weight: 300;">${percentage}%</div>${message}<br><br>Cinta kita tidak diukur dengan angka, tapi dengan momen-momen kebahagiaan, kepercayaan, dan dedikasi yang tak terhitung yang kita bagikan.`);
}

// Show Gallery Message
function showGalleryMessage(index) {
    updateClicks();
    const gallery = galleryMessages[index];
    createSparkles(window.innerWidth / 2, window.innerHeight / 2);
    showAlert(gallery.title, gallery.content);
}

// Show Memory
function showMemory(index) {
    updateClicks();
    const memory = memoryStories[index];
    showAlert(memory.title, memory.content);
}

// Welcome message
window.addEventListener('load', function() {
    setTimeout(() => {
        showAlert('Selamat Datang', 
            'Ruang ini didedikasikan untuk merayakan cinta kita. Setiap tombol, setiap pesan, setiap momen di sini diciptakan dengan memikirkan dirimu.<br><br>Jelajahi, berinteraksi, dan ketahuilah bahwa kamu sangat berharga.');
    }, 1500);
});

// Subtle mouse interaction
let lastSparkle = 0;
document.addEventListener('mousemove', function(e) {
    const now = Date.now();
    if (now - lastSparkle > 500 && Math.random() > 0.98) {
        lastSparkle = now;
        const sparkle = document.createElement('div');
        sparkle.innerHTML = '✦';
        sparkle.style.position = 'fixed';
        sparkle.style.left = e.pageX + 'px';
        sparkle.style.top = e.pageY + 'px';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.color = 'rgba(255, 255, 255, 0.6)';
        sparkle.style.fontSize = '12px';
        sparkle.style.zIndex = '9999';
        sparkle.className = 'sparkle';
        document.body.appendChild(sparkle);
        
        setTimeout(() => sparkle.remove(), 1500);
    }
});
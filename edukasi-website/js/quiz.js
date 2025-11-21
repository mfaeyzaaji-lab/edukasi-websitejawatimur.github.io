document.addEventListener('DOMContentLoaded', function () {
    const questions = [
        { q: "Apa ibu kota Jawa Timur?", options: ["Malang", "Surabaya", "Madura"], answer: "Surabaya" },
        { q: "Gunung terkenal di Jawa Timur?", options: ["Bromo", "Merapi", "Lawu"], answer: "Bromo" },
        { q: "Tari khas Jawa Timur adalah?", options: ["Tari Remo", "Tari Saman", "Tari Piring"], answer: "Tari Remo" },
        { q: "Makanan khas yang berkuah hitam?", options: ["Rawon", "Soto", "Pecel"], answer: "Rawon" },
        { q: "Kawah biru di Bondowoso?", options: ["Kawah Ijen", "Kawah Dieng", "Kawah Putih"], answer: "Kawah Ijen" },
        { q: "Bandara utama Surabaya?", options: ["Juanda", "Adi Sucipto", "Ngurah Rai"], answer: "Juanda" },
        { q: "Kota terkenal dengan apel?", options: ["Malang", "Jember", "Sidoarjo"], answer: "Malang" },
        { q: "Pertunjukan sandiwara rakyat khas?", options: ["Ludruk", "Wayang", "Ketoprak"], answer: "Ludruk" },
        { q: "Kabupaten dengan batik tulis?", options: ["Madura", "Tuban", "Banyuwangi"], answer: "Madura" },
        { q: "Sungai terbesar di Surabaya?", options: ["Brantas", "Solo", "Tuntang"], answer: "Brantas" },
        { q: "Festival busana terbesar di Jember?", options: ["Jember Fashion Carnival", "Pesta Kebo-Keboan", "Sekaten"], answer: "Jember Fashion Carnival" },
        { q: "Taman Nasional savana di ujung timur?", options: ["Baluran", "Alas Purwo", "Meru Betiri"], answer: "Baluran" },
        { q: "Pantai indah di Jember?", options: ["Papuma", "Parangtritis", "Kuta"], answer: "Papuma" },
        { q: "Bahasa ibu Jawa Timur?", options: ["Jawa Arekan & Mataraman", "Sunda", "Betawi"], answer: "Jawa Arekan & Mataraman" },
        { q: "Kota pelabuhan utama di Surabaya?", options: ["Tanjung Perak", "Tanjung Priok", "Bakauheni"], answer: "Tanjung Perak" },
        { q: "Kabupaten penghasil tembakau?", options: ["Jember", "Malang", "Surabaya"], answer: "Jember" },
        { q: "Perayaan besar di Madura?", options: ["Karapan Sapi", "Pesona Batik", "Sekaten"], answer: "Karapan Sapi" },
        { q: "Universitas negeri tertua di Surabaya?", options: ["Universitas Airlangga", "ITS", "UB"], answer: "Universitas Airlangga" },
        { q: "Pulau kecil di selatan Jawa Timur?", options: ["Sempu", "Bali", "Madura"], answer: "Sempu" },
        { q: "Makanan khas lontong, tahu, tauge, petis?", options: ["Lontong Balap", "Gudeg", "Soto Ayam"], answer: "Lontong Balap" }
    ];

    function loadQuiz() {
        const quizForm = document.getElementById('quizForm');
        quizForm.innerHTML = "";

        questions.forEach(function (item, idx) {
            const div = document.createElement('div');
            div.className = 'question';
            let html = <p>${idx + 1}. ${item.q}</p>;

            item.options.forEach(function (opt) {
                html += <label><input type="radio" name="q${idx}" value="${opt}"> ${opt}</label><br>;
            });

            div.innerHTML = html;
            quizForm.appendChild(div);
        });

        const submitBtn = document.createElement('button');
        submitBtn.type = 'submit';
        submitBtn.textContent = 'Submit Jawaban';
        quizForm.appendChild(submitBtn);
    }

    loadQuiz();

    document.getElementById('quizForm').addEventListener('submit', function (event) {
        event.preventDefault();
        let score = 0;

        questions.forEach(function (item, idx) {
            const user = document.querySelector(input[name="q${idx}"]:checked);
            if (user && user.value === item.answer) {
                score++;
            }
        });

        const resultDiv = document.getElementById('result');
        resultDiv.innerHTML =
            Skor Anda: ${score} dari ${questions.length}<br><button onclick="window.location.href='index.html'">Kembali ke Beranda</button>;
    });
});
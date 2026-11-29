
const surahs = {
    kafir: {
        title: "سوره کافرون",
        ayahs: [
            ["قُلْ يَا أَيُّهَا الْكَافِرُونَ", "بگو ای کافران"],
            ["لَا أَعْبُدُ مَا تَعْبُدُونَ", "من آنچه را شما می‌پرستید، نمی‌پرستم."],
            ["وَلَا أَنْتُمْ عَابِدُونَ مَا أَعْبُدُ", "و شما پرستنده آنچه من می‌پرستم نیستید."],
            ["وَلَا أَنَا عَابِدٌ مَا عَبَدْتُمْ", "و من پرستنده آنچه شما پرستیده‌اید نیستم."],
            ["وَلَا أَنْتُمْ عَابِدُونَ مَا أَعْبُدُ", "و شما پرستنده آنچه من می‌پرستم نیستید."],
            ["لَكُمْ دِينُكُمْ وَلِيَ دِينِ", "دین شما برای خودتان و دین من برای خودم."]
        ]
    },

    ikhlas: {
        title: "سوره اخلاص",
        ayahs: [
            ["قُلْ هُوَ اللَّهُ أَحَدٌ", "بگو: اوست خداوند یگانه."],
            ["اللَّهُ الصَّمَدُ", "خداوند بی‌نیاز و پناه همگان است."],
            ["لَمْ يَلِدْ وَلَمْ يُولَدْ", "نه زاده و نه زاده شده است."],
            ["وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ", "و هیچ‌کس همتای او نیست."]
        ]
    },

    falaq: {
        title: "سوره فلق",
        ayahs: [
            ["قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ", "بگو: به پروردگار سپیده‌دم پناه می‌برم."],
            ["مِنْ شَرِّ مَا خَلَقَ", "از شر آنچه آفریده است."],
            ["وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ", "و از شر تاریکی شب، هنگامی که فراگیر شود."],
            ["وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ", "و از شر دمندگان در گره‌ها."],
            ["وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ", "و از شر حسود، هنگامی که حسادت ورزد."]
        ]
    },

    nas: {
        title: "سوره ناس",
        ayahs: [
            ["قُلْ أَعُوذُ بِرَبِّ النَّاسِ", "بگو: به پروردگار مردم پناه می‌برم."],
            ["مَلِكِ النَّاسِ", "فرمانروای مردم."],
            ["إِلَٰهِ النَّاسِ", "معبود مردم."],
            ["مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ", "از شر وسوسه‌گر پنهان‌شونده."],
            ["الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ", "همان که در سینه‌های مردم وسوسه می‌کند."],
            ["مِنَ الْجِنَّةِ وَالنَّاسِ", "از میان جن و انسان."]
        ]
    }
};

function showSurah(name) {
    const surah = surahs[name];

    document.getElementById("home").style.display = "none";
    document.getElementById("reader").style.display = "block";
    document.getElementById("surahTitle").textContent = surah.title;

    const container = document.getElementById("surahText");

    container.innerHTML = `
        <div class="bismillah">
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            <p>به نام خداوند بخشنده مهربان</p>
        </div>
        ${surah.ayahs.map((ayah, index) => `
            <div class="ayah-card">
                <div class="arabic">${ayah[0]} ﴿${index + 1}﴾</div>
                <div class="translation">${ayah[1]}</div>
            </div>
        `).join("")}
    `;

    window.scrollTo(0, 0);
}

function goHome() {
    document.getElementById("reader").style.display = "none";
    document.getElementById("home").style.display = "grid";
    window.scrollTo(0, 0);
}

function openCollection() {
    document.getElementById("collectionBlur").style.display = "block";
    document.getElementById("collectionPopup").style.display = "block";
}

function closeCollection() {
    document.getElementById("collectionBlur").style.display = "none";
    document.getElementById("collectionPopup").style.display = "none";
}



function goToAyat() {
    window.location.href = "https://shafinoori29-afk.github.io/Ayut-Alkursi/";
}

function goToYasin() {
    window.location.href = "https://shafinoori29-afk.github.io/sorah-yasin/";
}

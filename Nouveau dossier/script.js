const btnLa = document.getElementById('btn-la');
const btnAh = document.getElementById('btn-ah');
const questionText = document.getElementById('question');
const emojiDisplay = document.getElementById('emoji-container');
const heartBackground = document.getElementById('heart-background');

let clickCount = 0;
let ahScale = 1;

const messages = [
    "wayli🙄",
    "wax m2akda🧐",
    "matham9inix🥺",
    "rah ghadi nskhaflik hna😐",
    "kathadri dyal bsh😡🔪",
    "wakha makatbghinix ana kanbghik azin 💖💓"
];

// --- وظيفة لتوليد قلوب عائمة في الخلفية بانتظام ---
function createFloatingHeart() {
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.innerHTML = '❤️'; // يمكنك تغييرها بـ '💖' إذا فضلت
    
    // وضع عشوائي أفقي
    heart.style.left = Math.random() * 100 + 'vw';
    
    // حجم عشوائي
    const size = Math.random() * 15 + 10;
    heart.style.fontSize = size + 'px';
    
    // سرعة عشوائية للحركة (بين 8 و 15 ثانية)
    const duration = Math.random() * 7 + 8;
    heart.style.animationDuration = duration + 's';
    
    // تأخير عشوائي لبدء الحركة
    const delay = Math.random() * 5;
    heart.style.animationDelay = delay + 's';

    heartBackground.appendChild(heart);

    // إزالة القلب بعد انتهاء الحركة لتوفير الموارد
    setTimeout(() => {
        heart.remove();
    }, (duration + delay) * 1000);
}

// توليد قلب جديد كل 500 مللي ثانية (يمكنك تعديل السرعة)
setInterval(createFloatingHeart, 500);
// --- نهاية وظائف الخلفية ---


btnLa.addEventListener('click', () => {
    if (clickCount < messages.length) {
        // تغيير النص
        questionText.innerText = messages[clickCount];
        
        // تكبير زر AH
        ahScale += 0.4; 
        btnAh.style.transform = `scale(${ahScale})`;
        
        // تصغير زر LA تدريجياً
        let laScale = 1 - (clickCount * 0.15);
        btnLa.style.transform = `scale(${laScale < 0.3 ? 0.3 : laScale})`;

        // تغيير الإيموجي في بعض المراحل
        if (clickCount === 4) emojiDisplay.innerText = "😠";
        if (clickCount === 5) {
            emojiDisplay.innerText = "❤️";
            btnLa.style.display = "none"; // إخفاء زر "لا" في النهاية
        }

        clickCount++;
    }
});

btnAh.addEventListener('click', () => {
    emojiDisplay.innerText = "😍";
    questionText.innerText = "hta ana kanhma9 3lik azin😍🥺";
    btnLa.style.display = "none";
    btnAh.style.transform = "scale(1.2)";
    
    // تشغيل تأثير القلوب المتطايرة المكثف عند الموافقة (المنطق السابق)
    setInterval(createHeartSuccess, 300);
});

// القلوب التي تظهر عند الموافقة (تبقى كما هي)
function createHeartSuccess() {
    const heart = document.createElement('div');
    heart.className = 'heart-particle';
    heart.innerHTML = '❤️';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.fontSize = (Math.random() * 20 + 10) + 'px';
    heart.style.animationDuration = (Math.random() * 2 + 3) + 's';
    document.body.appendChild(heart);
    
    setTimeout(() => { heart.remove(); }, 4000);
}
// 1. منيو الموبايل
document.getElementById('menu-toggle').addEventListener('click', () => {
    document.getElementById('nav-menu').classList.toggle('nav-open');
});

// 2. حاسبة BMI + سعرات
document.getElementById('calc-btn').addEventListener('click', () => {
    const weight = parseFloat(document.getElementById('weight').value);
    const height = parseFloat(document.getElementById('height').value);
    const age = parseFloat(document.getElementById('age').value);
    const gender = document.getElementById('gender').value;
    const activity = parseFloat(document.getElementById('activity').value);
    
    if (!weight || !height || !age) {
        alert('املا كل البيانات');
        return;
    }
    
    // BMI
    const bmi = (weight / ((height / 100) ** 2)).toFixed(1);
    let bmiCategory = '';
    if (bmi < 18.5) bmiCategory = 'نحافة';
    else if (bmi < 25) bmiCategory = 'وزن مثالي 💪';
    else if (bmi < 30) bmiCategory = 'زيادة وزن';
    else bmiCategory = 'سمنة';
    
    // BMR + TDEE
    let bmr = gender === 'male' 
        ? 10 * weight + 6.25 * height - 5 * age + 5
        : 10 * weight + 6.25 * height - 5 * age - 161;
    
    const tdee = Math.round(bmr * activity);
    
    // Macros للتضخيم
    const protein = Math.round(weight * 2.2);
    const fats = Math.round((tdee * 0.25) / 9);
    const carbs = Math.round((tdee - (protein * 4) - (fats * 9)) / 4);
    
    document.getElementById('calc-result').innerHTML = `
        <h4>نتايجك:</h4>
        <p><strong>BMI:</strong> ${bmi} - ${bmiCategory}</p>
        <p><strong>سعرات الثبات:</strong> ${tdee} كالوري/يوم</p>
        <p><strong>للتضخيم:</strong> ${tdee + 300} كالوري</p>
        <p><strong>للتنشيف:</strong> ${tdee - 500} كالوري</p>
        <hr style="margin:15px 0; border-color: var(--neon);">
        <p><strong>الماكروز (تضخيم):</strong></p>
        <p>بروتين: ${protein}g | كارب: ${carbs}g | دهون: ${fats}g</p>
    `;
    document.getElementById('calc-result').classList.add('show');
});

// 3. مؤقت HIIT
let timerInterval;
let timeLeft = 30;
let isRunning = false;

const timerDisplay = document.getElementById('timer-display');
const startBtn = document.getElementById('start-timer');

function updateTimer() {
    const mins = Math.floor(timeLeft / 60);
    const secs = timeLeft % 60;
    timerDisplay.textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

document.getElementById('start-timer').addEventListener('click', () => {
    if (!isRunning) {
        isRunning = true;
        startBtn.textContent = 'وقف';
        timerInterval = setInterval(() => {
            if (timeLeft > 0) {
                timeLeft--;
                updateTimer();
            } else {
                clearInterval(timerInterval);
                isRunning = false;
                startBtn.textContent = 'ابدأ';
                alert('عاش يا وحش! 🔥');
            }
        }, 1000);
    } else {
        clearInterval(timerInterval);
        isRunning = false;
        startBtn.textContent = 'ابدأ';
    }
});

document.getElementById('reset-timer').addEventListener('click', () => {
    clearInterval(timerInterval);
    isRunning = false;
    timeLeft = 30;
    updateTimer();
    startBtn.textContent = 'ابدأ';
});

document.querySelectorAll('.timer-presets button').forEach(btn => {
    btn.addEventListener('click', () => {
        timeLeft = parseInt(btn.dataset.time);
        updateTimer();
    });
});

// 4. جدول AI
const workoutPlans = {
    bulk: {
        3: ['Push: بنش + كتف + تراي', 'Pull: ظهر + باي', 'Legs: رجل كاملة'],
        4: ['Upper: علوي', 'Lower: سفلي', 'Push: دفع', 'Pull: سحب'],
        5: ['Chest: بنش', 'Back: ظهر', 'Legs: رجل', 'Shoulders: كتف', 'Arms: دراع'],
        6: ['Push', 'Pull', 'Legs', 'Push', 'Pull', 'Legs']
    },
    cut: {
        3: ['Full Body + كارديو', 'Full Body + HIIT', 'Full Body + كارديو'],
        4: ['Upper + كارديو', 'Lower + HIIT', 'Upper + كارديو', 'Lower + HIIT'],
        5: ['Push + كارديو', 'Pull + HIIT', 'Legs + كارديو', 'Upper', 'Cardio فقط'],
        6: ['Push', 'Pull', 'Legs', 'Cardio', 'Push', 'Pull']
    },
    fit: {
        3: ['Full Body', 'Cardio + Core', 'Full Body'],
        4: ['Upper', 'Lower', 'Cardio', 'Full Body'],
        5: ['Push', 'Pull', 'Legs', 'Cardio', 'Core'],
        6: ['Push', 'Pull', 'Legs', 'Cardio', 'Upper', 'Lower']
    },
    strength: {
        3: ['Squat + Bench', 'Deadlift + OHP', 'Squat + Bench'],
        4: ['Squat', 'Bench', 'Deadlift', 'OHP'],
        5: ['Squat', 'Bench', 'Deadlift', 'OHP', 'Accessory'],
        6: ['Squat', 'Bench', 'Deadlift', 'OHP', 'Squat', 'Bench']
    }
};

document.getElementById('generate-plan').addEventListener('click', () => {
    const goal = document.getElementById('ai-goal').value;
    const days = document.getElementById('ai-days').value;
    const level = document.getElementById('ai-level').value;
    const resultDiv = document.getElementById('ai-result');

    if (!goal ||!days ||!level) {
        alert('اختار كل البيانات الأول');
        return;
    }

    const plan = workoutPlans[goal][days];
    let planHTML = `<h4>خطتك لمدة ${days} أيام - هدف: ${document.getElementById('ai-goal').options[document.getElementById('ai-goal').selectedIndex].text}</h4>`;

    plan.forEach((day, index) => {
        planHTML += `
            <div class="day-plan">
                <strong>اليوم ${index + 1}:</strong> ${day}
                <p>المستوى: ${document.getElementById('ai-level').options[document.getElementById('ai-level').selectedIndex].text}</p>
            </div>
        `;
    });

    planHTML += `<p style="margin-top:20px; color:var(--neon);">💡 نصيحة: الراحة بين المجموعات ${level === 'beginner'? '90 ثانية' : level === 'intermediate'? '60 ثانية' : '45 ثانية'}</p>`;

    resultDiv.innerHTML = planHTML;
    resultDiv.classList.add('show');
});

// 5. الكلاسات
const classesData = [
    { name: 'CrossFit الوحوش', time: '6:00 ص', coach: 'كابتن أحمد', spots: 3, img: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400' },
    { name: 'Zumba Party', time: '7:00 م', coach: 'كوتش سارة', spots: 8, img: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400' },
    { name: 'MMA قتال', time: '8:00 م', coach: 'كابتن خالد', spots: 2, img: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=400' },
    { name: 'Yoga استرخاء', time: '9:00 ص', coach: 'كوتش نور', spots: 12, img: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400' },
    { name: 'Spin بايك', time: '6:30 م', coach: 'كابتن عمر', spots: 5, img: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400' },
    { name: 'حديد للمبتدئين', time: '5:00 م', coach: 'كابتن محمد', spots: 10, img: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400' }
];

const classesGrid = document.getElementById('classes-grid');
classesGrid.innerHTML = classesData.map(cls => `
    <div class="class-card">
        <img src="${cls.img}" alt="${cls.name}">
        <div class="class-content">
            <h3>${cls.name}</h3>
            <div class="class-meta">
                <span><i class="fas fa-clock"></i> ${cls.time}</span>
                <span><i class="fas fa-user"></i> ${cls.coach}</span>
            </div>
            <div class="class-spots">
                متبقي ${cls.spots} أماكن فقط
            </div>
            <button class="btn-primary" onclick="bookClass('${cls.name}')">احجز مكانك</button>
        </div>
    </div>
`).join('');

function bookClass(className) {
    const msg = `مرحبا، عايز أحجز كلاس ${className} في FitZone Pro`;
    window.open(`https://wa.me/201000000000?text=${msg}`, '_blank');
}

// 6. المتجر + سلة المشتريات
const products = [
    { id: 1, name: 'Whey Protein Gold', price: 1200, img: 'https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=400' },
    { id: 2, name: 'Creatine Monohydrate', price: 450, img: 'https://images.unsplash.com/photo-1579722820308-d74e571900a9?w=400' },
    { name: 'Pre-Workout Boom', price: 600, img: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400' },
    { id: 4, name: 'Shaker برو', price: 150, img: 'https://images.unsplash.com/photo-1605296867304-46d5465a13f1?w=400' },
    { id: 5, name: 'Omega 3', price: 350, img: 'https://images.unsplash.com/photo-1584362917165-526a968579e8?w=400' },
    { id: 6, name: 'قفازات تمرين', price: 200, img: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400' }
];

let cart = [];

const shopGrid = document.getElementById('shop-grid');
shopGrid.innerHTML = products.map(p => `
    <div class="product-card">
        <img src="${p.img}" alt="${p.name}">
        <div class="product-content">
            <h3>${p.name}</h3>
            <div class="product-price">${p.price} جنيه</div>
            <button class="btn-primary" onclick="addToCart(${p.id}, '${p.name}', ${p.price})">ضيف للسلة</button>
        </div>
    </div>
`).join('');

function addToCart(id, name, price) {
    const existing = cart.find(item => item.id === id);
    if (existing) {
        existing.qty++;
    } else {
        cart.push({ id, name, price, qty: 1 });
    }
    updateCart();
}

function updateCart() {
    const cartItems = document.getElementById('cart-items');
    const cartCount = document.getElementById('cart-count');
    const cartTotal = document.getElementById('cart-total');

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <span>${item.name} x${item.qty}</span>
            <span>${item.price * item.qty} ج</span>
        </div>
    `).join('');

    cartCount.textContent = cart.reduce((sum, item) => sum + item.qty, 0);
    cartTotal.textContent = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
}

document.getElementById('checkout').addEventListener('click', () => {
    if (cart.length === 0) {
        alert('السلة فاضية');
        return;
    }

    let msg = `مرحبا، عايز أطلب من FitZone Pro:%0A`;
    cart.forEach(item => {
        msg += `- ${item.name} x${item.qty} = ${item.price * item.qty}ج%0A`;
    });
    msg += `%0Aالإجمالي: ${cart.reduce((sum, item) => sum + (item.price * item.qty), 0)} جنيه`;

    window.open(`https://wa.me/201000000000?text=${msg}`, '_blank');
});

// 7. بطاقة 3D بتتحرك مع الماوس
const card3d = document.getElementById('card-3d');
card3d.addEventListener('mousemove', (e) => {
    const rect = card3d.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = (y - centerY) / 10;
    const rotateY = (centerX - x) / 10;

    card3d.querySelector('.card-front').style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
});

card3d.addEventListener('mouseleave', () => {
    card3d.querySelector('.card-front').style.transform = 'rotateX(0) rotateY(0)';
});

// 8. اشتراكات العضوية
document.querySelectorAll('.member-card button').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const plan = e.target.closest('.member-card').querySelector('h3').textContent;
        const msg = `مرحبا، عايز أشترك في عضوية ${plan} في FitZone Pro`;
        window.open(`https://wa.me/201000000000?text=${msg}`, '_blank');
    });
});
// GoldenEarn - ملف JavaScript الرئيسي

// تهيئة الموقع عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    initializeCounters();
    initializeNotifications();
    initializeForms();
    initializeDashboard();
    initializeAdmin();
});

// العدادات المتحركة
function initializeCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 3000; // 3 ثواني
        const increment = target / (duration / 16); // 60 FPS
        let current = 0;
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.textContent = Math.floor(current).toLocaleString();
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target.toLocaleString();
            }
        };
        
        // بدء العداد عند ظهور العنصر في الشاشة
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCounter();
                    observer.unobserve(entry.target);
                }
            });
        });
        
        observer.observe(counter);
    });
}

// الإشعارات المنبثقة للأرباح الجديدة
function initializeNotifications() {
    const notifications = [
        "أحمد من مصر ربح للتو 45 دولار!",
        "فاطمة من الإمارات أكملت مهمة بقيمة 32 دولار!",
        "محمد من السعودية حقق ربح 67 دولار!",
        "سارة من الكويت ربحت 28 دولار من استبيان واحد!",
        "علي من قطر حصل على مكافأة 55 دولار!",
        "نور من الأردن أكملت 3 مهام وربحت 89 دولار!",
        "خالد من البحرين حقق هدفه اليومي: 120 دولار!",
        "ليلى من لبنان ربحت 41 دولار في 30 دقيقة!"
    ];
    
    function showNotification() {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px;">
                <span style="font-size: 1.2rem;">💰</span>
                <span>${notifications[Math.floor(Math.random() * notifications.length)]}</span>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        // إزالة الإشعار بعد 4 ثواني
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.5s ease-in forwards';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 500);
        }, 4000);
    }
    
    // عرض إشعار كل 8-15 ثانية
    setInterval(showNotification, Math.random() * 7000 + 8000);
    
    // عرض أول إشعار بعد 3 ثواني
    setTimeout(showNotification, 3000);
}

// تهيئة النماذج
function initializeForms() {
    // نموذج التسجيل
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showLoading(this);
            
            setTimeout(() => {
                hideLoading(this);
                showMessage('تم إنشاء حسابك بنجاح! تم إضافة مكافأة 50 دولار لحسابك.', 'success');
                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 2000);
            }, 2000);
        });
    }
    
    // نموذج تسجيل الدخول
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showLoading(this);
            
            setTimeout(() => {
                hideLoading(this);
                showMessage('تم تسجيل الدخول بنجاح!', 'success');
                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 1500);
            }, 1500);
        });
    }
    
    // نموذج الإيداع
    const depositForm = document.getElementById('depositForm');
    if (depositForm) {
        depositForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showLoading(this);
            
            setTimeout(() => {
                hideLoading(this);
                showMessage('تم استلام طلب الإيداع. سيتم إضافة المبلغ لحسابك خلال 24 ساعة.', 'success');
            }, 2000);
        });
    }
    
    // نموذج السحب
    const withdrawForm = document.getElementById('withdrawForm');
    if (withdrawForm) {
        withdrawForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showMessage('يجب تفعيل حسابك أولاً قبل السحب. يرجى إيداع 100 دولار لتفعيل الحساب.', 'warning');
        });
    }
}

// تهيئة لوحة التحكم
function initializeDashboard() {
    if (document.querySelector('.dashboard')) {
        updateDashboardData();
        setInterval(updateDashboardData, 30000); // تحديث كل 30 ثانية
    }
}

// تحديث بيانات لوحة التحكم
function updateDashboardData() {
    // تحديث الرصيد
    const balanceElement = document.querySelector('.balance-amount');
    if (balanceElement) {
        const currentBalance = parseFloat(balanceElement.textContent.replace('$', ''));
        const newBalance = currentBalance + (Math.random() * 5); // زيادة عشوائية
        balanceElement.textContent = '$' + newBalance.toFixed(2);
    }
    
    // تحديث المهام المكتملة
    const tasksElement = document.querySelector('.completed-tasks');
    if (tasksElement) {
        const currentTasks = parseInt(tasksElement.textContent);
        tasksElement.textContent = currentTasks + Math.floor(Math.random() * 3);
    }
    
    // إضافة مهام جديدة
    addNewTasks();
}

// إضافة مهام جديدة
function addNewTasks() {
    const tasksList = document.querySelector('.tasks-list');
    if (tasksList) {
        const tasks = [
            { title: "استبيان عن المنتجات الغذائية", reward: "$12.50", time: "15 دقيقة" },
            { title: "تقييم تطبيق جديد", reward: "$8.75", time: "10 دقائق" },
            { title: "مشاهدة إعلان تجاري", reward: "$3.25", time: "2 دقيقة" },
            { title: "استبيان عن السفر والسياحة", reward: "$15.00", time: "20 دقيقة" },
            { title: "تجربة موقع إلكتروني", reward: "$6.50", time: "8 دقائق" }
        ];
        
        // إضافة مهمة عشوائية كل فترة
        if (Math.random() > 0.7) {
            const randomTask = tasks[Math.floor(Math.random() * tasks.length)];
            const taskElement = document.createElement('div');
            taskElement.className = 'task-item';
            taskElement.innerHTML = `
                <div class="task-info">
                    <h4>${randomTask.title}</h4>
                    <p>المكافأة: ${randomTask.reward} | الوقت المطلوب: ${randomTask.time}</p>
                </div>
                <button class="btn btn-primary" onclick="completeTask(this, '${randomTask.reward}')">ابدأ المهمة</button>
            `;
            
            tasksList.insertBefore(taskElement, tasksList.firstChild);
            
            // إزالة المهام القديمة إذا كان العدد كبير
            if (tasksList.children.length > 8) {
                tasksList.removeChild(tasksList.lastChild);
            }
        }
    }
}

// إكمال مهمة
function completeTask(button, reward) {
    button.innerHTML = '<span class="loading"></span> جاري التحميل...';
    button.disabled = true;
    
    setTimeout(() => {
        button.innerHTML = '✅ مكتملة';
        button.style.background = '#10B981';
        
        // إضافة المكافأة للرصيد
        const balanceElement = document.querySelector('.balance-amount');
        if (balanceElement) {
            const currentBalance = parseFloat(balanceElement.textContent.replace('$', ''));
            const rewardAmount = parseFloat(reward.replace('$', ''));
            balanceElement.textContent = '$' + (currentBalance + rewardAmount).toFixed(2);
        }
        
        showMessage(`تهانينا! لقد ربحت ${reward} من إكمال هذه المهمة.`, 'success');
        
        // إزالة المهمة بعد 3 ثواني
        setTimeout(() => {
            button.parentElement.style.animation = 'fadeOut 0.5s ease-out forwards';
            setTimeout(() => {
                if (button.parentElement.parentElement) {
                    button.parentElement.parentElement.removeChild(button.parentElement);
                }
            }, 500);
        }, 3000);
    }, 3000);
}

// تهيئة لوحة تحكم الأدمن
function initializeAdmin() {
    if (document.querySelector('.admin-content')) {
        updateAdminStats();
        loadAdminData();
        setInterval(updateAdminStats, 10000); // تحديث كل 10 ثواني
    }
}

// تحديث إحصائيات الأدمن
function updateAdminStats() {
    const stats = {
        users: document.querySelector('.admin-users-count'),
        revenue: document.querySelector('.admin-revenue'),
        deposits: document.querySelector('.admin-deposits'),
        withdrawals: document.querySelector('.admin-withdrawals')
    };
    
    Object.keys(stats).forEach(key => {
        if (stats[key]) {
            const current = parseInt(stats[key].textContent.replace(/[^0-9]/g, ''));
            const increase = Math.floor(Math.random() * 5) + 1;
            stats[key].textContent = (current + increase).toLocaleString();
        }
    });
}

// تحميل بيانات الأدمن
function loadAdminData() {
    // بيانات وهمية للمستخدمين
    const usersData = [
        { id: 1, name: "أحمد محمد", email: "ahmed@email.com", balance: "$245.50", status: "active", joined: "2024-01-15" },
        { id: 2, name: "فاطمة علي", email: "fatima@email.com", balance: "$189.25", status: "active", joined: "2024-01-20" },
        { id: 3, name: "محمد خالد", email: "mohamed@email.com", balance: "$67.75", status: "pending", joined: "2024-02-01" },
        { id: 4, name: "سارة أحمد", email: "sara@email.com", balance: "$312.00", status: "active", joined: "2024-01-10" },
        { id: 5, name: "علي حسن", email: "ali@email.com", balance: "$0.00", status: "blocked", joined: "2024-02-05" }
    ];
    
    // بيانات وهمية للطلبات
    const requestsData = [
        { id: 1, user: "أحمد محمد", type: "سحب", amount: "$150.00", status: "pending", date: "2024-02-08" },
        { id: 2, user: "فاطمة علي", type: "إيداع", amount: "$100.00", status: "completed", date: "2024-02-08" },
        { id: 3, user: "محمد خالد", type: "سحب", amount: "$50.00", status: "pending", date: "2024-02-07" },
        { id: 4, user: "سارة أحمد", type: "إيداع", amount: "$200.00", status: "completed", date: "2024-02-07" }
    ];
    
    // ملء جدول المستخدمين
    const usersTable = document.querySelector('#usersTable tbody');
    if (usersTable) {
        usersTable.innerHTML = '';
        usersData.forEach(user => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${user.id}</td>
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td>${user.balance}</td>
                <td><span class="status-badge ${user.status}">${getStatusText(user.status)}</span></td>
                <td>${user.joined}</td>
                <td>
                    <button class="btn btn-primary" onclick="editUser(${user.id})">تعديل</button>
                    <button class="btn btn-secondary" onclick="blockUser(${user.id})">حظر</button>
                </td>
            `;
            usersTable.appendChild(row);
        });
    }
    
    // ملء جدول الطلبات
    const requestsTable = document.querySelector('#requestsTable tbody');
    if (requestsTable) {
        requestsTable.innerHTML = '';
        requestsData.forEach(request => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${request.id}</td>
                <td>${request.user}</td>
                <td>${request.type}</td>
                <td>${request.amount}</td>
                <td><span class="status-badge ${request.status}">${getStatusText(request.status)}</span></td>
                <td>${request.date}</td>
                <td>
                    <button class="btn btn-primary" onclick="approveRequest(${request.id})">موافقة</button>
                    <button class="btn btn-secondary" onclick="rejectRequest(${request.id})">رفض</button>
                </td>
            `;
            requestsTable.appendChild(row);
        });
    }
}

// الحصول على نص الحالة
function getStatusText(status) {
    const statusTexts = {
        'active': 'نشط',
        'pending': 'في الانتظار',
        'blocked': 'محظور',
        'completed': 'مكتمل'
    };
    return statusTexts[status] || status;
}

// وظائف الأدمن
function editUser(userId) {
    showMessage(`تم فتح نافذة تعديل المستخدم رقم ${userId}`, 'success');
}

function blockUser(userId) {
    if (confirm('هل أنت متأكد من حظر هذا المستخدم؟')) {
        showMessage(`تم حظر المستخدم رقم ${userId}`, 'success');
    }
}

function approveRequest(requestId) {
    showMessage(`تم الموافقة على الطلب رقم ${requestId}`, 'success');
}

function rejectRequest(requestId) {
    if (confirm('هل أنت متأكد من رفض هذا الطلب؟')) {
        showMessage(`تم رفض الطلب رقم ${requestId}`, 'error');
    }
}

// وظائف مساعدة
function showLoading(form) {
    const submitButton = form.querySelector('button[type="submit"]');
    if (submitButton) {
        submitButton.innerHTML = '<span class="loading"></span> جاري التحميل...';
        submitButton.disabled = true;
    }
}

function hideLoading(form) {
    const submitButton = form.querySelector('button[type="submit"]');
    if (submitButton) {
        submitButton.innerHTML = submitButton.getAttribute('data-original-text') || 'إرسال';
        submitButton.disabled = false;
    }
}

function showMessage(message, type = 'success') {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    messageDiv.textContent = message;
    
    // البحث عن مكان لإدراج الرسالة
    const form = document.querySelector('form');
    const container = form || document.querySelector('.form-container') || document.body;
    
    if (form) {
        form.insertBefore(messageDiv, form.firstChild);
    } else {
        container.appendChild(messageDiv);
    }
    
    // إزالة الرسالة بعد 5 ثواني
    setTimeout(() => {
        if (messageDiv.parentNode) {
            messageDiv.style.animation = 'fadeOut 0.5s ease-out forwards';
            setTimeout(() => {
                if (messageDiv.parentNode) {
                    messageDiv.parentNode.removeChild(messageDiv);
                }
            }, 500);
        }
    }, 5000);
}

// تبديل طريقة الدفع
function togglePaymentMethod(method) {
    const methods = document.querySelectorAll('.payment-method');
    methods.forEach(m => m.style.display = 'none');
    
    const selectedMethod = document.getElementById(method + 'Method');
    if (selectedMethod) {
        selectedMethod.style.display = 'block';
    }
}

// تحديث العدادات في الوقت الفعلي
function updateLiveCounters() {
    const counters = {
        users: document.querySelector('.live-users-count'),
        earnings: document.querySelector('.live-earnings'),
        tasks: document.querySelector('.live-tasks-count')
    };
    
    Object.keys(counters).forEach(key => {
        if (counters[key]) {
            const current = parseInt(counters[key].textContent.replace(/[^0-9]/g, ''));
            const increase = Math.floor(Math.random() * 10) + 1;
            counters[key].textContent = (current + increase).toLocaleString();
        }
    });
}

// تشغيل العدادات المباشرة كل 5 ثواني
setInterval(updateLiveCounters, 5000);

// إضافة تأثيرات CSS للرسوم المتحركة
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOut {
        from { opacity: 1; transform: translateY(0); }
        to { opacity: 0; transform: translateY(-20px); }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    
    .task-item {
        transition: all 0.3s ease;
    }
    
    .task-item:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 15px rgba(0,0,0,0.1);
    }
`;
document.head.appendChild(style);


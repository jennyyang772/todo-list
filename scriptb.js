// 頁面載入時，主動詢問使用者是否開啟通知權限
if (Notification.permission === "default") {
    Notification.requestPermission();
}

// 設定通知中所欲顯示的內容
function notifyUser(task, time) {
    if (Notification.permission === "granted") {
        // 優化：將時間轉成更好閱讀的本地格式顯示在通知裡
        const formattedTime = new Date(time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        new Notification("📌 待辦事項提醒", {
            body: `記得做：${task}\n時間：${formattedTime}`,
            icon: "https://cdn-icons-png.flaticon.com/512/2098/2098402.png" // 可選：加個小圖示讓通知更美觀
        });
    }
}

// 設定何時跳出通知(即時間計算)
function scheduleReminder(task, time) {
    const now = new Date();
    const reminderTime = new Date(time);
    const delay = reminderTime - now;

    if (delay > 0) {
        setTimeout(() => notifyUser(task, time), delay);
    } else {
        // 優化：防呆機制，如果選了過去的時間，立刻跳出警告
        alert(`提示：「${task}」設定的是過去的時間，將不會跳出瀏覽器通知喔！`);
    }
}

function addTodo() {
    const input = document.getElementById('todo-input');
    const timeInput = document.getElementById('todo-time');
    const newTodoText = input.value.trim();
    const reminderTime = timeInput.value;

    if (newTodoText !== '') {
        const li = document.createElement('li');
        li.className = 'todo-item';

        const textSpan = document.createElement('span');
        textSpan.textContent = newTodoText;

        const timeSpan = document.createElement('span');
        // 優化：微調文字樣式，讓時間呈現灰色、字體小一點，畫面更有層次感
        timeSpan.style.color = '#888';
        timeSpan.style.fontSize = '0.85em';
        timeSpan.textContent = reminderTime ? `⏱️ ${new Date(reminderTime).toLocaleString()}` : '沒有設定提醒時間';

        li.appendChild(textSpan);
        li.appendChild(timeSpan);

        li.onclick = function() {
            this.classList.toggle('completed');
        };
        
        li.ondblclick = function() {
            this.remove();
        };

        document.getElementById('todo-list').appendChild(li);
        
        input.value = ''; // 清空待辦事項輸入框
        timeInput.value = ''; // 清空時間輸入框

        if (reminderTime) {
            scheduleReminder(newTodoText, reminderTime);
        }
    }
}

// 優化：支援按 Enter 鍵快速新增
document.addEventListener('DOMContentLoaded', () => {
    const input = document.getElementById('todo-input');
    if (input) {
        input.addEventListener('keypress', function(event) {
            if (event.key === 'Enter') {
                addTodo();
            }
        });
    }
});
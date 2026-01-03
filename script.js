// 陆嘉雯博客 - 最终版JavaScript
// 学号：13

console.log("========== 博客脚本启动 ==========");
console.log("作者：陆嘉雯");
console.log("学号：13");
console.log("时间：" + new Date().toLocaleString());

// ========== 全局变量 ==========
window.visitorCount = 1;

// ========== 核心函数 ==========
// 增加访客数
window.addVisitor = function() {
    console.log("addVisitor函数被调用");
    window.visitorCount++;
    updateCounter();
    alert("✅ 计数增加！\n现在访问次数：" + window.visitorCount);
    return false; // 防止默认行为
};

// 重置计数器
window.resetCounter = function() {
    console.log("resetCounter函数被调用");
    if (confirm("确定要重置计数器吗？\n当前次数：" + window.visitorCount)) {
        window.visitorCount = 0;
        updateCounter();
        alert("🔄 计数器已重置为0！");
    }
    return false;
};

// ========== 辅助函数 ==========
// 更新计数器显示
function updateCounter() {
    const counterElement = document.getElementById('visitor-count');
    if (counterElement) {
        counterElement.textContent = "访问次数：" + window.visitorCount;
        console.log("计数器更新为：" + window.visitorCount);
    }
}

// 显示时间
function showTime() {
    const timeElement = document.getElementById('page-time');
    if (timeElement) {
        const now = new Date();
        const timeStr = now.toLocaleString('zh-CN', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
        timeElement.textContent = "页面加载时间：" + timeStr;
    }
}

// ========== 初始化 ==========
// DOM加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    console.log("DOM加载完成，开始初始化...");
    
    // 更新计数器显示
    updateCounter();
    
    // 显示时间
    showTime();
    
    // 绑定所有按钮（备用方法）
    bindButtons();
    
    console.log("初始化完成！");
    console.log("可以调用：addVisitor() 和 resetCounter()");
});

// 备用绑定方法
function bindButtons() {
    console.log("绑定按钮...");
    
    // 方法1：通过ID绑定
    if (document.getElementById('add-btn')) {
        document.getElementById('add-btn').onclick = window.addVisitor;
        console.log("add-btn绑定成功");
    }
    
    if (document.getElementById('reset-btn')) {
        document.getElementById('reset-btn').onclick = window.resetCounter;
        console.log("reset-btn绑定成功");
    }
    
    // 方法2：通过文本内容绑定
    const allButtons = document.getElementsByTagName('button');
    for (let i = 0; i < allButtons.length; i++) {
        const btn = allButtons[i];
        const text = btn.textContent || btn.innerText;
        
        if (text.includes('增加') || text.includes('点我')) {
            btn.onclick = window.addVisitor;
            console.log("绑定增加按钮：" + text);
        }
        if (text.includes('重置')) {
            btn.onclick = window.resetCounter;
            console.log("绑定重置按钮：" + text);
        }
    }
    
    console.log("总共找到按钮：" + allButtons.length + "个");
}

// ========== 页面完全加载后 ==========
window.onload = function() {
    console.log("========== 页面完全加载 ==========");
    console.log("visitorCount值：" + window.visitorCount);
    console.log("addVisitor函数：" + (typeof window.addVisitor));
    console.log("resetCounter函数：" + (typeof window.resetCounter));
    
    // 最后检查
    setTimeout(function() {
        const counter = document.getElementById('visitor-count');
        if (counter && counter.textContent.includes('加载中')) {
            updateCounter(); // 强制更新
        }
    }, 500);
};

// ========== 导出函数供测试 ==========
// 在浏览器控制台输入 testBlog() 测试
window.testBlog = function() {
    console.log("=== 博客功能测试 ===");
    console.log("1. 当前计数：" + window.visitorCount);
    console.log("2. 调用 addVisitor()...");
    window.addVisitor();
    console.log("3. 测试完成");
    return "测试完成，当前计数：" + window.visitorCount;
};

console.log("✅ script.js加载完成");
console.log("💡 在控制台输入 testBlog() 测试功能");
// CSS动画展示网站的交互功能

document.addEventListener('DOMContentLoaded', function() {
    // 为所有代码块添加点击复制功能
    const codeBlocks = document.querySelectorAll('.code-block');
    
    codeBlocks.forEach(block => {
        // 创建复制按钮
        const copyButton = document.createElement('button');
        copyButton.className = 'copy-button';
        copyButton.textContent = '复制代码';
        copyButton.style.cssText = `
            position: absolute;
            top: 10px;
            right: 10px;
            padding: 5px 10px;
            background: #4a5568;
            color: white;
            border: none;
            border-radius: 4px;
            cursor: pointer;
            font-size: 0.8rem;
        `;
        
        // 获取代码块的父容器
        const codeContainer = block.parentElement;
        codeContainer.style.position = 'relative';
        codeContainer.appendChild(copyButton);
        
        // 添加复制功能
        copyButton.addEventListener('click', function() {
            const text = block.textContent;
            navigator.clipboard.writeText(text).then(function() {
                // 临时更改按钮文本
                const originalText = copyButton.textContent;
                copyButton.textContent = '已复制!';
                
                setTimeout(() => {
                    copyButton.textContent = originalText;
                }, 2000);
            }).catch(function(err) {
                console.error('复制失败: ', err);
            });
        });
    });
    
    // 添加动画控制功能 - 暂停/播放动画
    const animationElements = document.querySelectorAll(`
        .fade-box, .move-box, .rotate-box, .scale-box, 
        .bounce-box, .pulse-box, .swing-box, .blink-box, 
        .combo-box, .loader
    `);
    
    // 创建控制面板
    const controlsContainer = document.createElement('div');
    controlsContainer.className = 'animation-controls';
    controlsContainer.innerHTML = `
        <div style="text-align: center; margin: 20px 0; padding: 15px; background: #e3f2fd; border-radius: 8px;">
            <button id="pauseAllBtn" style="padding: 8px 16px; margin: 0 5px; background: #f44336; color: white; border: none; border-radius: 4px; cursor: pointer;">暂停所有动画</button>
            <button id="resumeAllBtn" style="padding: 8px 16px; margin: 0 5px; background: #4caf50; color: white; border: none; border-radius: 4px; cursor: pointer;">恢复所有动画</button>
        </div>
    `;
    
    const mainElement = document.querySelector('main');
    mainElement.insertBefore(controlsContainer, mainElement.firstChild);
    
    // 暂停所有动画
    document.getElementById('pauseAllBtn').addEventListener('click', function() {
        animationElements.forEach(el => {
            el.style.animationPlayState = 'paused';
        });
    });
    
    // 恢复所有动画
    document.getElementById('resumeAllBtn').addEventListener('click', function() {
        animationElements.forEach(el => {
            el.style.animationPlayState = 'running';
        });
    });
    
    // 为每个动画元素添加单独的暂停/播放功能
    animationElements.forEach(el => {
        el.addEventListener('click', function(e) {
            e.stopPropagation();
            const currentState = this.style.animationPlayState;
            if (currentState === 'paused' || !currentState) {
                this.style.animationPlayState = 'running';
            } else {
                this.style.animationPlayState = 'paused';
            }
        });
    });
});
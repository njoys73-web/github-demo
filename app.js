document.addEventListener('DOMContentLoaded', () => {
    // Elements
    const terminalScreen = document.getElementById('terminal-screen');
    const btnGitAdd = document.getElementById('btn-git-add');
    const btnGitCommit = document.getElementById('btn-git-commit');
    const btnGitPush = document.getElementById('btn-git-push');
    const btnClearLogs = document.getElementById('btn-clear-logs');
    const connectionLatency = document.getElementById('connection-latency');

    // Simulated latency fluctuate
    setInterval(() => {
        const randomLatency = Math.floor(Math.random() * 8) + 10; // 10ms - 17ms
        connectionLatency.innerHTML = `<i class="fa-solid fa-bolt"></i> ${randomLatency}ms (최상)`;
    }, 4000);

    // Append line helper
    function appendTerminalLine(content, type = 'output') {
        const line = document.createElement('div');
        line.className = `line ${type}`;
        
        if (type === 'command') {
            line.innerHTML = `<span class="prompt">$</span> ${content}`;
        } else {
            line.innerHTML = content;
        }
        
        terminalScreen.appendChild(line);
        terminalScreen.scrollTop = terminalScreen.scrollHeight;
    }

    // Interactive simulator steps
    btnGitAdd.addEventListener('click', () => {
        // Stage 1: git add .
        appendTerminalLine('git add .', 'command');
        
        setTimeout(() => {
            appendTerminalLine('warning: LF will be replaced by CRLF in index.html.<br>The file will have its original line endings in your working directory', 'output');
            appendTerminalLine('<span class="text-success">✔ All changes successfully staged for commit!</span>', 'output');
            
            // Enable next step
            btnGitAdd.disabled = true;
            btnGitCommit.disabled = false;
            
            // Update prompt
            updateActivePrompt('git commit -m "feat: setup premium github integration dashboard"');
        }, 600);
    });

    btnGitCommit.addEventListener('click', () => {
        // Stage 2: git commit
        const commitMsg = 'feat: setup premium github integration dashboard';
        appendTerminalLine(`git commit -m "${commitMsg}"`, 'command');
        
        setTimeout(() => {
            appendTerminalLine(`[main c079323] ${commitMsg}<br> 3 files changed, 275 insertions(+)<br> create mode 100644 index.html<br> create mode 100644 index.css<br> create mode 100644 app.js`, 'output');
            appendTerminalLine('<span class="text-success">✔ Local commit created successfully! Ready to push.</span>', 'output');
            
            // Enable next step
            btnGitCommit.disabled = true;
            btnGitPush.disabled = false;
            
            updateActivePrompt('git push origin main');
        }, 800);
    });

    btnGitPush.addEventListener('click', () => {
        // Stage 3: git push
        appendTerminalLine('git push origin main', 'command');
        
        // Simulating the realistic network transfer logs of Git
        setTimeout(() => {
            appendTerminalLine('Connecting to github.com...', 'output');
        }, 400);

        setTimeout(() => {
            appendTerminalLine('Enumerating objects: 5, done.<br>Counting objects: 100% (5/5), done.<br>Delta compression using up to 12 threads', 'output');
        }, 1000);

        setTimeout(() => {
            appendTerminalLine('Compressing objects: 100% (4/4), done.<br>Writing objects: 100% (5/5), 3.42 KiB | 3.42 MiB/s, done.<br>Total 5 (delta 1), reused 0 (delta 0), pack-reused 0', 'output');
        }, 2000);

        setTimeout(() => {
            appendTerminalLine('To github.com:njoys73-web/github-demo.git<br> * [new branch]      main -> main<br>branch \'main\' set up to track remote branch \'main\' from \'origin\'.', 'output');
            appendTerminalLine('<br><span class="text-success" style="font-size: 1.1rem; font-weight: bold;"><i class="fa-solid fa-cloud-check"></i> [Success] GitHub 저장소에 코드가 성공적으로 푸시되었습니다! 🎉</span>', 'output');
            
            btnGitPush.disabled = true;
            updateActivePrompt('작업이 완료되었습니다! 실제 터미널에서도 연동을 시작할 준비가 되었습니다.');
        }, 3200);
    });

    // Clear logs
    btnClearLogs.addEventListener('click', () => {
        terminalScreen.innerHTML = '';
        appendTerminalLine('# 시뮬레이터가 초기화되었습니다. 다시 1단계부터 시작하실 수 있습니다.', 'comment');
        
        btnGitAdd.disabled = false;
        btnGitCommit.disabled = true;
        btnGitPush.disabled = true;
        
        updateActivePrompt('코드를 변경하고 아래 버튼을 클릭하여 커밋하세요.');
    });

    // Helper to update typing placeholder
    function updateActivePrompt(text) {
        // Remove existing active command lines
        const activeLines = terminalScreen.querySelectorAll('.command-active');
        activeLines.forEach(line => line.remove());
        
        const line = document.createElement('div');
        line.className = 'line command-active';
        line.innerHTML = `<span class="prompt">$</span> <span class="typing-placeholder">${text}</span>`;
        
        terminalScreen.appendChild(line);
        terminalScreen.scrollTop = terminalScreen.scrollHeight;
    }
});

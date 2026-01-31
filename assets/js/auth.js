function login(username, password, rememberMe) {
    const users = getDemoUsers();
    const user = users.find(u => u.username === username && u.password === password);
    
    if (user) {
        const sessionUser = {
            id: user.id,
            username: user.username,
            fullName: user.fullName,
            role: user.role,
            loginTime: new Date().toISOString(),
            rememberMe: rememberMe
        };
        setCurrentUser(sessionUser);
        return true;
    }
    return false;
}

function logout() {
    clearCurrentUser();
    window.location.href = 'index.html';
}

function isAuthenticated() {
    const user = getCurrentUser();
    if (!user) return false;
    
    const loginTime = new Date(user.loginTime);
    const now = new Date();
    const hoursSinceLogin = (now - loginTime) / (1000 * 60 * 60);
    
    if (!user.rememberMe && hoursSinceLogin > 24) {
        clearCurrentUser();
        return false;
    }
    
    return true;
}
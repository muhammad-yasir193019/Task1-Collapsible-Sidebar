const sidebar = document.getElementById("sidebar");
const toggleBtn = document.getElementById("toggle-btn");

toggleBtn.addEventListener("click", () => {
    const isCollapsed = sidebar.classList.toggle("collapsed");
    
    toggleBtn.setAttribute("aria-expanded", !isCollapsed);
    
    toggleBtn.setAttribute("aria-label", 
        isCollapsed ? "Expand sidebar" : "Collapse sidebar"
    );
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !sidebar.classList.contains('collapsed')) {
        sidebar.classList.add('collapsed');
        toggleBtn.setAttribute("aria-expanded", "false");
        toggleBtn.setAttribute("aria-label", "Expand sidebar");
    }
});

document.addEventListener('click', (e) => {
    if (window.innerWidth <= 768 && 
        !sidebar.contains(e.target) && 
        !toggleBtn.contains(e.target) &&
        !sidebar.classList.contains('collapsed')) {
        sidebar.classList.add('collapsed');
        toggleBtn.setAttribute("aria-expanded", "false");
        toggleBtn.setAttribute("aria-label", "Expand sidebar");
    }
});
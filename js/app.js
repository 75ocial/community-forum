// Sample forum data
const threads = [
    {
        id: 1,
        title: "Welcome to 75ocial Forum",
        content: "Welcome to our community forum. Share your thoughts and ideas here.",
        author: "Admin",
        date: "2026-12-06",
        category: "general",
        access: "free"
    },
    {
        id: 2,
        title: "Paid Members Only Thread",
        content: "This thread is for paid subscribers only.",
        author: "Admin",
        date: "2026-12-06",
        category: "premium",
        access: "paid"
    }
];

const categories = [
    { id: "general", name: "General Discussion", access: "free" },
    { id: "premium", name: "Premium (Paid)", access: "paid" },
    { id: "hacking", name: "Hacking & Security", access: "free" },
    { id: "blogs", name: "Blogs", access: "free" },
    { id: "shop", name: "Shop & Marketplace", access: "free" }
];

// Load threads on page
function loadThreads() {
    const grid = document.getElementById('threadsGrid');
    if (!grid) return;

    grid.innerHTML = threads.map(t => {
        const cat = categories.find(c => c.id === t.category);
        const badge = t.access === 'paid' ? 
            '<span class="paid-badge">Paid</span>' :
            '<span class="free-badge">Free</span>';
        return `
            <div class="thread-card">
                ${badge}
                <h3>${t.title}</h3>
                <p>${t.content}</p>
                <div class="thread-meta">
                    <span>${cat ? cat.name : ''}</span>
                    <span>${t.author} · ${t.date}</span>
                </div>
            </div>
        `;
    }).join('');
}

document.addEventListener('DOMContentLoaded', loadThreads);
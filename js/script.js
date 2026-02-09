// Mobile menu toggle
const navbarToggle = document.querySelector('[data-collapse-toggle="navbar-sticky"]');
const navbarMenu = document.getElementById('navbar-sticky');

if (navbarToggle && navbarMenu) {
    navbarToggle.addEventListener('click', () => {
        const isExpanded = navbarToggle.getAttribute('aria-expanded') === 'true';
        navbarToggle.setAttribute('aria-expanded', !isExpanded);
        navbarMenu.classList.toggle('hidden');
    });
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth'
            });

            // Close mobile menu if open
            if (!navbarMenu.classList.contains('hidden')) {
                navbarMenu.classList.add('hidden');
                navbarToggle.setAttribute('aria-expanded', 'false');
            }
        }
    });
});

// Projects Data
const projects = [
    {
        title: "Afet Yönetim Sistemi (Turkcell Code Night)",
        description: "Turkcell Geleceği Yazanlar Hackathon'unda geliştirilen, afet durumlarında kaynak yönetimini sağlayan backend/database projesi.",
        tech: ["JavaScript", "MSSQL"],
        link: "https://github.com/mstfkrca/AfetYonetim_TURKCELLCODENIGHT"
    },
    {
        title: "Emlak Veri Analizi & Otomasyonu",
        description: "Emlak verilerini toplayıp analiz eden ve n8n entegrasyonu ile süreçleri otomatize eden veri projesi.",
        tech: ["Python"],
        link: "https://github.com/mstfkrca/EmlakProjesi"
    },
    {
        title: "Entity Framework N-Tier Architecture",
        description: "Kurumsal yazılım geliştirme standartlarına uygun, Entity Framework kullanılarak geliştirilmiş N-Katmanlı mimari altyapısı.",
        tech: ["C#", ".NET"],
        link: "https://github.com/mstfkrca/EntityFrameworkNKatmanliMimari"
    },
    {
        title: "Bütçe Yönetimi (Console & MSSQL)",
        description: "MSSQL veritabanı bağlantılı, gelir-gider takibi yapabilen ve finansal verileri yöneten konsol uygulaması.",
        tech: ["C#", "MSSQL"],
        link: "https://github.com/mstfkrca/CsharpveMSSQL-baglantili-butce-yonetimi-console-uygulamasi"
    },
    {
        title: "Sayı Tahmin V2 (ADO.NET & WinForms)",
        description: "ADO.NET kullanılarak veritabanı bağlantısı yapılmış, kullanıcı etkileşimli masaüstü oyunu.",
        tech: ["C#", "Windows Forms"],
        link: "https://github.com/mstfkrca/sayitahmin-v2-ADO.NET-WINDOWSFORMS-"
    }
];

// Helper function to get badge color based on tech
function getBadgeColor(tech) {
    const lowerTech = tech.toLowerCase();
    if (lowerTech.includes('c#') || lowerTech.includes('.net')) {
        return 'bg-purple-900/30 text-purple-400 border border-purple-700/50';
    } else if (lowerTech.includes('python')) {
        return 'bg-blue-900/30 text-blue-400 border border-blue-700/50';
    } else if (lowerTech.includes('javascript') || lowerTech.includes('js')) {
        return 'bg-yellow-900/30 text-yellow-400 border border-yellow-700/50';
    } else if (lowerTech.includes('mssql') || lowerTech.includes('sql')) {
        return 'bg-tech-secondary/20 text-tech-secondary border border-tech-secondary/30';
    } else {
        return 'bg-gray-800 text-gray-300 border border-gray-700'; // Default
    }
}

// Function to render projects
function renderProjects() {
    const container = document.getElementById('projects-container');
    if (!container) return;

    container.innerHTML = projects.map(project => `
        <div class="group relative overflow-hidden rounded-lg">
            <div class="bg-white/5 p-8 h-full border border-white/10 hover:border-tech-primary/50 transition-colors flex flex-col">
                <div class="flex justify-between items-start mb-4">
                    <h3 class="text-xl font-bold text-white group-hover:text-tech-primary transition-colors pr-4">${project.title}</h3>
                </div>
                
                <p class="text-gray-400 mb-6 text-sm flex-grow leading-relaxed">
                    ${project.description}
                </p>

                <div class="flex flex-wrap gap-2 mb-6">
                    ${project.tech.map(t => `<span class="px-3 py-1 text-xs rounded-full font-mono ${getBadgeColor(t)}">${t}</span>`).join('')}
                </div>

                <a href="${project.link}" target="_blank" 
                   class="inline-flex items-center text-white hover:text-tech-primary transition-colors text-sm font-semibold mt-auto group-hover:translate-x-1 duration-300">
                    View on GitHub <i class="fas fa-arrow-right ml-2 text-xs"></i>
                </a>
            </div>
        </div>
    `).join('');
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderProjects();
});

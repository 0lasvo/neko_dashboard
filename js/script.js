document.addEventListener('DOMContentLoaded', () => {
    // Navigation Logic
    const navItems = document.querySelectorAll('.sidebar li');
    const sections = document.querySelectorAll('.dashboard-section');

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            // Remove active class from all
            navItems.forEach(nav => nav.classList.remove('active'));
            sections.forEach(sec => sec.classList.remove('active'));

            // Add active class to clicked
            item.classList.add('active');
            const target = item.getAttribute('data-target');
            document.getElementById(target).classList.add('active');
        });
    });

    // Date Display
    const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('currentDate').textContent = new Date().toLocaleDateString('es-MX', dateOptions);

    // Chart Configuration Defaults
    Chart.defaults.color = '#a0a0a0';
    Chart.defaults.borderColor = 'rgba(255, 255, 255, 0.1)';
    Chart.defaults.font.family = "'Rajdhani', sans-serif";

    // 1. Main Financial Chart (Overview)
    const ctxMain = document.getElementById('mainFinancialChart').getContext('2d');
    new Chart(ctxMain, {
        type: 'line',
        data: {
            labels: ['Mes 1', 'Mes 2', 'Mes 3'],
            datasets: [{
                label: 'Ingresos',
                data: [65000, 78000, 82000],
                borderColor: '#00f3ff',
                backgroundColor: 'rgba(0, 243, 255, 0.1)',
                tension: 0.4,
                fill: true
            }, {
                label: 'Gastos',
                data: [45000, 48000, 51000],
                borderColor: '#ff0055',
                backgroundColor: 'rgba(255, 0, 85, 0.1)',
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { position: 'top' }
            }
        }
    });

    // 2. Revenue Distribution (Overview)
    const ctxPie = document.getElementById('revenueDistributionChart').getContext('2d');
    new Chart(ctxPie, {
        type: 'doughnut',
        data: {
            labels: ['Venta Productos', 'Servicios Ensamble', 'Soporte'],
            datasets: [{
                data: [70, 20, 10],
                backgroundColor: ['#b026ff', '#00f3ff', '#ff0055'],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            cutout: '70%'
        }
    });

    // 3. Scenarios Chart (Financial)
    const ctxScenarios = document.getElementById('scenariosChart').getContext('2d');
    const scenariosChart = new Chart(ctxScenarios, {
        type: 'bar',
        data: {
            labels: ['Mes 1', 'Mes 2', 'Mes 3', 'Mes 4', 'Mes 5', 'Mes 6'],
            datasets: [{
                label: 'Proyección de Ingresos',
                data: [60000, 62000, 65000, 68000, 70000, 75000], // Conservative default
                backgroundColor: '#b026ff',
                borderRadius: 6
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: { beginAtZero: true }
            }
        }
    });

    // Scenario Data
    const scenarioData = {
        conservative: [60000, 62000, 65000, 68000, 70000, 75000],
        medium: [75000, 80000, 85000, 90000, 95000, 100000],
        optimistic: [90000, 100000, 115000, 130000, 150000, 180000]
    };

    window.updateFinancialChart = (scenario) => {
        // Update buttons
        document.querySelectorAll('.chart-controls .btn').forEach(btn => btn.classList.remove('active'));
        event.target.classList.add('active');

        // Update chart
        scenariosChart.data.datasets[0].data = scenarioData[scenario];
        scenariosChart.update();
    };

    // 4. Costs Structure (Financial)
    const ctxCosts = document.getElementById('costsChart').getContext('2d');
    new Chart(ctxCosts, {
        type: 'polarArea',
        data: {
            labels: ['Inventario', 'Renta', 'MKT', 'Nómina', 'Servicios'],
            datasets: [{
                data: [45, 15, 10, 20, 10],
                backgroundColor: [
                    'rgba(176, 38, 255, 0.7)',
                    'rgba(0, 243, 255, 0.7)',
                    'rgba(255, 0, 85, 0.7)',
                    'rgba(255, 255, 255, 0.7)',
                    'rgba(160, 160, 160, 0.7)'
                ],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            scales: {
                r: { grid: { color: 'rgba(255, 255, 255, 0.1)' } }
            }
        }
    });

    // 5. Burndown Chart (Agile)
    const ctxBurndown = document.getElementById('burndownChart').getContext('2d');
    new Chart(ctxBurndown, {
        type: 'line',
        data: {
            labels: ['Día 1', 'Día 3', 'Día 5', 'Día 7', 'Día 10', 'Día 14'],
            datasets: [{
                label: 'Esfuerzo Restante (Puntos)',
                data: [100, 85, 70, 60, 30, 0],
                borderColor: '#00f3ff',
                backgroundColor: 'rgba(0, 243, 255, 0.1)',
                stepped: true,
                fill: true
            }, {
                label: 'Ideal',
                data: [100, 80, 60, 40, 20, 0],
                borderColor: 'rgba(255, 255, 255, 0.3)',
                borderDash: [5, 5],
                pointRadius: 0
            }]
        },
        options: {
            responsive: true
        }
    });
});

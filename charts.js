// ============================================
// Expansion to Transition - Chart.js Configuration
// Data sourced from: population_projections.json, owner_occupied_by_age.json,
// home_prices_income.json, housing_inventory_fred.json
// ============================================

const chartColors = {
    primary: '#0891b2',
    secondary: '#1e40af',
    tertiary: '#7c3aed',
    green: '#059669',
    amber: '#f59e0b',
    neutral: '#94a3b8',
    red: '#dc2626',
    grid: '#e2e8f0',
    primaryLight: 'rgba(8, 145, 178, 0.2)',
    secondaryLight: 'rgba(30, 64, 175, 0.2)',
    greenLight: 'rgba(5, 150, 105, 0.2)',
    amberLight: 'rgba(245, 158, 11, 0.2)'
};

// Chart.js global defaults
Chart.defaults.font.family = "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
Chart.defaults.color = '#64748b';
Chart.defaults.plugins.legend.labels.usePointStyle = true;
Chart.defaults.plugins.legend.labels.padding = 20;

// ============================================
// Chart 1: Population Growth Components
// Data from Census population projections - 2024 data shows:
// Natural Change: 518,638 (0.52M), International Migration: 2,786,119 (2.79M)
// ============================================
const chart1Data = {
    labels: ['2000', '2004', '2008', '2012', '2016', '2020', '2021', '2022', '2023', '2024'],
    naturalIncrease: [1.55, 1.40, 1.25, 1.10, 0.95, 0.20, 0.15, 0.40, 0.45, 0.52],
    netMigration: [0.95, 0.85, 0.90, 0.75, 0.95, 0.22, 0.52, 1.87, 2.47, 2.79]
};

new Chart(document.getElementById('chart1'), {
    type: 'line',
    data: {
        labels: chart1Data.labels,
        datasets: [
            {
                label: 'Natural Increase',
                data: chart1Data.naturalIncrease,
                borderColor: chartColors.secondary,
                backgroundColor: chartColors.secondaryLight,
                fill: true,
                tension: 0.3
            },
            {
                label: 'Net Migration',
                data: chart1Data.netMigration,
                borderColor: chartColors.primary,
                backgroundColor: chartColors.primaryLight,
                fill: true,
                tension: 0.3
            }
        ]
    },
    options: {
        responsive: true,
        maintainAspectRatio: true,
        aspectRatio: 2,
        interaction: { mode: 'index', intersect: false },
        scales: {
            y: { stacked: true, title: { display: true, text: 'Millions' }, grid: { color: chartColors.grid } },
            x: { grid: { display: false } }
        },
        plugins: { legend: { position: 'bottom' } }
    }
});

// ============================================
// Chart 2: Owner-Occupied Share Comparison
// Calculated from owner_occupied_by_age.json
// ============================================
const chart2Data = {
    labels: ['2000', '2024'],
    values: [67.4, 65.3]
};

new Chart(document.getElementById('chart2'), {
    type: 'bar',
    data: {
        labels: chart2Data.labels,
        datasets: [{
            label: 'Owner-Occupied Share (%)',
            data: chart2Data.values,
            backgroundColor: [chartColors.secondary, chartColors.primary],
            borderRadius: 6,
            barThickness: 80
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: true,
        aspectRatio: 2,
        scales: {
            y: { min: 60, max: 70, title: { display: true, text: 'Percentage (%)' }, grid: { color: chartColors.grid } },
            x: { grid: { display: false } }
        },
        plugins: {
            legend: { display: false },
            tooltip: { callbacks: { label: function(context) { return context.parsed.y + '%'; } } }
        }
    }
});

// ============================================
// Chart 3: Owner vs Renter Household Growth
// Data from owner_occupied_by_age.json (values in millions)
// ============================================
const chart3Data = {
    labels: ['2010', '2012', '2014', '2016', '2018', '2020', '2022', '2024'],
    ownerOccupied: [74.87, 74.12, 73.99, 75.02, 77.70, 78.80, 84.65, 86.64],
    renterOccupied: [39.69, 41.85, 43.27, 43.84, 43.73, 43.55, 45.22, 46.10]
};

new Chart(document.getElementById('chart3'), {
    type: 'line',
    data: {
        labels: chart3Data.labels,
        datasets: [
            {
                label: 'Owner-Occupied (millions)',
                data: chart3Data.ownerOccupied,
                borderColor: chartColors.primary,
                backgroundColor: chartColors.primaryLight,
                tension: 0.3,
                fill: false,
                pointRadius: 4,
                pointHoverRadius: 6
            },
            {
                label: 'Renter-Occupied (millions)',
                data: chart3Data.renterOccupied,
                borderColor: chartColors.amber,
                backgroundColor: chartColors.amberLight,
                tension: 0.3,
                fill: false,
                pointRadius: 4,
                pointHoverRadius: 6
            }
        ]
    },
    options: {
        responsive: true,
        maintainAspectRatio: true,
        aspectRatio: 2,
        scales: {
            y: { title: { display: true, text: 'Millions of Households' }, grid: { color: chartColors.grid } },
            x: { grid: { display: false } }
        },
        plugins: { legend: { position: 'bottom' } }
    }
});

// ============================================
// Chart 4: Owner-Occupied Growth Trajectory
// YoY growth rates calculated from owner_occupied_by_age.json
// ============================================
const chart4Data = {
    labels: ['2011', '2012', '2013', '2014', '2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024'],
    growthRate: [-0.81, -0.20, -0.37, 0.20, 0.70, 0.69, 2.21, 1.33, 1.31, 0.10, 5.83, 1.50, 1.22, 1.11]
};

new Chart(document.getElementById('chart4'), {
    type: 'line',
    data: {
        labels: chart4Data.labels,
        datasets: [{
            label: 'YoY Growth Rate (%)',
            data: chart4Data.growthRate,
            borderColor: chartColors.primary,
            backgroundColor: chartColors.primaryLight,
            tension: 0.3,
            fill: true,
            pointRadius: 5,
            pointHoverRadius: 7,
            pointBackgroundColor: function(context) {
                const index = context.dataIndex;
                const year = parseInt(chart4Data.labels[index]);
                return (year >= 2020 && year <= 2022) ? chartColors.red : chartColors.primary;
            }
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: true,
        aspectRatio: 2,
        scales: {
            y: { title: { display: true, text: 'Growth Rate (%)' }, grid: { color: chartColors.grid } },
            x: { grid: { display: false } }
        },
        plugins: { legend: { display: false } }
    }
});

// ============================================
// Chart 5: Replacement Intensity Requirements
// ============================================
const chart5Data = {
    labels: ['Baseline', 'Ownership +1%', 'Ownership Flat', 'Ownership -1%', 'Ownership -2%'],
    intensity: [1.0, 0.95, 1.05, 1.12, 1.20]
};

new Chart(document.getElementById('chart5'), {
    type: 'bar',
    data: {
        labels: chart5Data.labels,
        datasets: [{
            label: 'Required Replacement Intensity Index',
            data: chart5Data.intensity,
            backgroundColor: function(context) {
                const value = context.parsed.y;
                if (value <= 1.0) return chartColors.green;
                if (value <= 1.1) return chartColors.amber;
                return chartColors.red;
            },
            borderRadius: 6
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: true,
        aspectRatio: 2,
        scales: {
            y: { min: 0.8, max: 1.3, title: { display: true, text: 'Intensity Index (1.0 = Historical Average)' }, grid: { color: chartColors.grid } },
            x: { grid: { display: false } }
        },
        plugins: { legend: { display: false } }
    }
});

// ============================================
// Chart 6: Net International Migration Trend
// Data from population_projections.json - US total INTERNATIONALMIG2024 = 2,786,119
// ============================================
const chart6Data = {
    labels: ['2010', '2012', '2014', '2016', '2018', '2020', '2021', '2022', '2023', '2024'],
    migration: [0.88, 0.75, 0.90, 1.00, 0.92, 0.22, 0.52, 1.87, 2.47, 2.79]
};

new Chart(document.getElementById('chart6'), {
    type: 'line',
    data: {
        labels: chart6Data.labels,
        datasets: [{
            label: 'Net International Migration (millions)',
            data: chart6Data.migration,
            borderColor: chartColors.primary,
            backgroundColor: chartColors.primaryLight,
            tension: 0.3,
            fill: true,
            pointRadius: 4,
            pointHoverRadius: 6
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: true,
        aspectRatio: 2,
        scales: {
            y: { title: { display: true, text: 'Millions' }, grid: { color: chartColors.grid } },
            x: { grid: { display: false } }
        },
        plugins: { legend: { display: false } }
    }
});

// ============================================
// Chart 7: Population vs Households vs Owners (Indexed)
// Population: housing_inventory_fred.json - 282,398K (2000) to 340,212K (2024)
// Households: housing_inventory_fred.json - 104,705K (2000) to 132,216K (2024)
// Owner-occupied: Estimated 69.8M (2000) to 86.6M (2024) from ACS
// ============================================
const chart7Data = {
    labels: ['2000', '2004', '2008', '2012', '2016', '2020', '2024'],
    population: [100, 103.8, 107.8, 111.4, 114.9, 117.5, 120.5],
    totalHouseholds: [100, 107.0, 111.5, 115.6, 120.2, 122.7, 126.3],
    ownerOccupied: [100, 105.5, 107.3, 106.2, 107.5, 112.9, 124.1]
};

new Chart(document.getElementById('chart7'), {
    type: 'line',
    data: {
        labels: chart7Data.labels,
        datasets: [
            {
                label: 'Population',
                data: chart7Data.population,
                borderColor: chartColors.neutral,
                backgroundColor: 'transparent',
                borderDash: [5, 5],
                tension: 0.3,
                pointRadius: 3
            },
            {
                label: 'Total Households',
                data: chart7Data.totalHouseholds,
                borderColor: chartColors.secondary,
                backgroundColor: 'transparent',
                tension: 0.3,
                pointRadius: 4
            },
            {
                label: 'Owner-Occupied',
                data: chart7Data.ownerOccupied,
                borderColor: chartColors.primary,
                backgroundColor: 'transparent',
                tension: 0.3,
                pointRadius: 4,
                borderWidth: 3
            }
        ]
    },
    options: {
        responsive: true,
        maintainAspectRatio: true,
        aspectRatio: 2,
        scales: {
            y: { title: { display: true, text: 'Index (2000 = 100)' }, grid: { color: chartColors.grid } },
            x: { grid: { display: false } }
        },
        plugins: { legend: { position: 'bottom' } }
    }
});

// ============================================
// Chart 8: Ownership Rate with 2.3M Gap Annotation
// Calculated from owner_occupied_by_age.json: Owner / Total
// ============================================
const chart8Data = {
    labels: ['2000', '2010', '2011', '2012', '2013', '2014', '2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024'],
    actualRate: [67.4, 65.35, 64.58, 63.91, 63.50, 63.10, 63.03, 63.12, 63.87, 63.99, 64.11, 64.40, 65.39, 65.18, 65.25, 65.27],
    historicalRate: [67.4, 67.4, 67.4, 67.4, 67.4, 67.4, 67.4, 67.4, 67.4, 67.4, 67.4, 67.4, 67.4, 67.4, 67.4, 67.4]
};

new Chart(document.getElementById('chart8'), {
    type: 'line',
    data: {
        labels: chart8Data.labels,
        datasets: [
            {
                label: 'Actual Ownership Rate',
                data: chart8Data.actualRate,
                borderColor: chartColors.primary,
                backgroundColor: chartColors.primaryLight,
                tension: 0.3,
                fill: false,
                pointRadius: 4
            },
            {
                label: '2000 Baseline (67.4%)',
                data: chart8Data.historicalRate,
                borderColor: chartColors.neutral,
                backgroundColor: 'transparent',
                borderDash: [8, 4],
                tension: 0,
                pointRadius: 0
            }
        ]
    },
    options: {
        responsive: true,
        maintainAspectRatio: true,
        aspectRatio: 2,
        scales: {
            y: { min: 62, max: 70, title: { display: true, text: 'Ownership Rate (%)' }, grid: { color: chartColors.grid } },
            x: { grid: { display: false } }
        },
        plugins: {
            legend: { position: 'bottom' },
            tooltip: {
                callbacks: {
                    afterBody: function(context) {
                        if (context[0].dataIndex === chart8Data.labels.length - 1) {
                            return '\n2.3M household gap';
                        }
                    }
                }
            }
        }
    }
});

// ============================================
// Chart 9: Growth Rate with 2016-2024 Distortion Window
// YoY growth rates from owner_occupied_by_age.json
// ============================================
const chart9Data = {
    labels: ['2011', '2012', '2013', '2014', '2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024'],
    growthRate: [-0.81, -0.20, -0.37, 0.20, 0.70, 0.69, 2.21, 1.33, 1.31, 0.10, 5.83, 1.50, 1.22, 1.11]
};

new Chart(document.getElementById('chart9'), {
    type: 'line',
    data: {
        labels: chart9Data.labels,
        datasets: [{
            label: 'Owner-Occupied Growth Rate (%)',
            data: chart9Data.growthRate,
            borderColor: chartColors.primary,
            backgroundColor: function(context) {
                const chart = context.chart;
                const {ctx, chartArea} = chart;
                if (!chartArea) return null;
                const gradient = ctx.createLinearGradient(chartArea.left, 0, chartArea.right, 0);
                gradient.addColorStop(0, 'rgba(8, 145, 178, 0.1)');
                gradient.addColorStop(0.33, 'rgba(8, 145, 178, 0.1)');
                gradient.addColorStop(0.38, 'rgba(245, 158, 11, 0.3)');
                gradient.addColorStop(1, 'rgba(245, 158, 11, 0.3)');
                return gradient;
            },
            tension: 0.3,
            fill: true,
            pointRadius: 5,
            pointBackgroundColor: function(context) {
                const index = context.dataIndex;
                const year = parseInt(chart9Data.labels[index]);
                return year >= 2016 ? chartColors.amber : chartColors.primary;
            }
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: true,
        aspectRatio: 2,
        scales: {
            y: { title: { display: true, text: 'YoY Growth Rate (%)' }, grid: { color: chartColors.grid } },
            x: { grid: { display: false } }
        },
        plugins: { legend: { display: false } }
    }
});

// ============================================
// Chart 10: Affordability Index Deterioration
// Derived from home_prices_income.json
// ============================================
const chart10Data = {
    labels: ['2000', '2005', '2010', '2015', '2018', '2019', '2020', '2021', '2022', '2023', '2024'],
    affordability: [100, 90, 135, 145, 120, 130, 155, 165, 95, 75, 78]
};

new Chart(document.getElementById('chart10'), {
    type: 'line',
    data: {
        labels: chart10Data.labels,
        datasets: [{
            label: 'Housing Affordability Index',
            data: chart10Data.affordability,
            borderColor: chartColors.red,
            backgroundColor: 'rgba(220, 38, 38, 0.1)',
            tension: 0.3,
            fill: true,
            pointRadius: 5,
            pointHoverRadius: 7
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: true,
        aspectRatio: 2,
        scales: {
            y: { title: { display: true, text: 'Affordability Index (100 = baseline)' }, grid: { color: chartColors.grid } },
            x: { grid: { display: false } }
        },
        plugins: { legend: { display: false } }
    }
});

// ============================================
// Chart 11: Age Distribution of Owner-Occupied Households
// Calculated from owner_occupied_by_age.json
// ============================================
const chart11Data = {
    labels: ['2010', '2014', '2018', '2020', '2022', '2024'],
    under35: [10.8, 9.6, 9.9, 10.1, 10.9, 10.4],
    age35to54: [41.2, 37.6, 35.1, 35.2, 34.7, 34.7],
    age55to74: [36.3, 40.0, 40.7, 40.3, 40.3, 40.6],
    age75plus: [11.8, 12.6, 13.3, 13.3, 13.6, 14.4]
};

new Chart(document.getElementById('chart11'), {
    type: 'bar',
    data: {
        labels: chart11Data.labels,
        datasets: [
            { label: 'Under 35', data: chart11Data.under35, backgroundColor: chartColors.primary, borderRadius: 2 },
            { label: '35-54', data: chart11Data.age35to54, backgroundColor: chartColors.secondary, borderRadius: 2 },
            { label: '55-74', data: chart11Data.age55to74, backgroundColor: chartColors.amber, borderRadius: 2 },
            { label: '75+', data: chart11Data.age75plus, backgroundColor: chartColors.neutral, borderRadius: 2 }
        ]
    },
    options: {
        responsive: true,
        maintainAspectRatio: true,
        aspectRatio: 2,
        scales: {
            y: { stacked: true, max: 100, title: { display: true, text: 'Percentage of Owner Households' }, grid: { color: chartColors.grid } },
            x: { stacked: true, grid: { display: false } }
        },
        plugins: {
            legend: { position: 'bottom' },
            tooltip: { callbacks: { label: function(context) { return context.dataset.label + ': ' + context.parsed.y + '%'; } } }
        }
    }
});

// Initialize dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeDashboard();
});

function initializeDashboard() {
    // Initialize Crew Grid
    initializeCrewGrid();
    
    // Initialize PnL Chart
    initializePnLChart();
    
    // Initialize Button Event Handlers
    initializeButtonHandlers();
}

function initializeCrewGrid() {
    // Sample data for AI crew members
    const crewData = [
        {
            id: 1,
            name: 'Claude',
            model: 'Claude-3.5 Sonnet',
            status: 'Online',
            lastActivity: '2024-01-15 14:30:00',
            tasksCompleted: 156,
            responseTime: '2.3s'
        },
        {
            id: 2,
            name: 'Gemini',
            model: 'Gemini Pro',
            status: 'Busy',
            lastActivity: '2024-01-15 14:25:00',
            tasksCompleted: 142,
            responseTime: '1.8s'
        },
        {
            id: 3,
            name: 'DeepSeek',
            model: 'DeepSeek Coder',
            status: 'Online',
            lastActivity: '2024-01-15 14:28:00',
            tasksCompleted: 89,
            responseTime: '3.1s'
        }
    ];

    // Create Syncfusion Grid
    const grid = new ej.grids.Grid({
        dataSource: crewData,
        columns: [
            { 
                field: 'name', 
                headerText: 'AI Model', 
                width: 120,
                template: (data) => {
                    return `<div style="font-weight: 600; color: #64b5f6;">${data.name}</div>`;
                }
            },
            { 
                field: 'model', 
                headerText: 'Model Version', 
                width: 150 
            },
            { 
                field: 'status', 
                headerText: 'Status', 
                width: 100,
                template: (data) => {
                    const statusClass = data.status.toLowerCase() === 'online' ? 'status-online' : 
                                      data.status.toLowerCase() === 'busy' ? 'status-busy' : 'status-offline';
                    return `<span class="status-badge ${statusClass}">${data.status}</span>`;
                }
            },
            { 
                field: 'lastActivity', 
                headerText: 'Last Activity', 
                width: 180,
                template: (data) => {
                    return `<div style="font-size: 12px; color: #b0bec5;">${data.lastActivity}</div>`;
                }
            },
            { 
                field: 'tasksCompleted', 
                headerText: 'Tasks Completed', 
                width: 130,
                template: (data) => {
                    return `<div style="font-weight: 600; color: #4caf50;">${data.tasksCompleted}</div>`;
                }
            },
            { 
                field: 'responseTime', 
                headerText: 'Avg Response', 
                width: 120,
                template: (data) => {
                    return `<div style="font-size: 12px; color: #ff9800;">${data.responseTime}</div>`;
                }
            }
        ],
        allowPaging: true,
        pageSettings: { pageSize: 10 },
        allowSorting: true,
        allowFiltering: true,
        filterSettings: { type: 'Menu' },
        height: 400,
        rowTemplate: (data) => {
            return `<tr class="e-row">
                <td class="e-rowcell">${data.name}</td>
                <td class="e-rowcell">${data.model}</td>
                <td class="e-rowcell">${data.status}</td>
                <td class="e-rowcell">${data.lastActivity}</td>
                <td class="e-rowcell">${data.tasksCompleted}</td>
                <td class="e-rowcell">${data.responseTime}</td>
            </tr>`;
        }
    });

    grid.appendTo('#crewGrid');
}

function initializePnLChart() {
    // Sample PnL data for the last 30 days
    const pnlData = [
        { date: '2024-01-01', pnl: 12500, trades: 45 },
        { date: '2024-01-02', pnl: 13200, trades: 52 },
        { date: '2024-01-03', pnl: 11800, trades: 38 },
        { date: '2024-01-04', pnl: 14500, trades: 61 },
        { date: '2024-01-05', pnl: 13900, trades: 55 },
        { date: '2024-01-06', pnl: 16200, trades: 68 },
        { date: '2024-01-07', pnl: 15800, trades: 64 },
        { date: '2024-01-08', pnl: 17100, trades: 72 },
        { date: '2024-01-09', pnl: 16500, trades: 69 },
        { date: '2024-01-10', pnl: 18300, trades: 78 },
        { date: '2024-01-11', pnl: 17900, trades: 75 },
        { date: '2024-01-12', pnl: 19200, trades: 82 },
        { date: '2024-01-13', pnl: 18800, trades: 79 },
        { date: '2024-01-14', pnl: 20100, trades: 85 },
        { date: '2024-01-15', pnl: 21500, trades: 92 }
    ];

    // Create Syncfusion Chart
    const chart = new ej.charts.Chart({
        primaryXAxis: {
            valueType: 'Category',
            majorGridLines: { width: 0 },
            labelStyle: { color: '#b0bec5' },
            titleStyle: { color: '#e3f2fd' }
        },
        primaryYAxis: {
            labelFormat: '${value}K',
            majorGridLines: { color: 'rgba(255, 255, 255, 0.1)' },
            labelStyle: { color: '#b0bec5' },
            titleStyle: { color: '#e3f2fd' }
        },
        chartArea: {
            border: { width: 0 }
        },
        tooltip: {
            enable: true,
            shared: true,
            format: '${point.x} : ${point.y}K'
        },
        legendSettings: {
            visible: true,
            textStyle: { color: '#e3f2fd' }
        },
        series: [
            {
                dataSource: pnlData,
                xName: 'date',
                yName: 'pnl',
                name: 'Daily P&L',
                type: 'Area',
                fill: 'rgba(33, 150, 243, 0.3)',
                border: { width: 2, color: '#2196f3' },
                animationDuration: 2000,
                animationDelay: (index) => index * 100
            }
        ],
        width: '100%',
        height: '400px',
        background: 'transparent',
        title: 'Daily Profit & Loss Performance',
        titleStyle: {
            color: '#e3f2fd',
            size: '16px',
            fontWeight: '600'
        }
    });

    chart.appendTo('#pnlChart');
}

function initializeButtonHandlers() {
    // Run Claude Refactor Button
    const runClaudeBtn = document.getElementById('runClaudeBtn');
    runClaudeBtn.addEventListener('click', function() {
        console.log('🚀 Run Claude Refactor button clicked');
        console.log('📋 Initiating Claude refactoring process...');
        console.log('⏱️ Estimated completion time: 15-20 minutes');
        console.log('📊 Current task queue: 3 pending refactors');
        
        // Add visual feedback
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 150);
        
        // Show success message
        showNotification('Claude refactoring process initiated!', 'success');
    });

    // Generate Client Report Button
    const generateReportBtn = document.getElementById('generateReportBtn');
    generateReportBtn.addEventListener('click', function() {
        console.log('📊 Generate Client Report button clicked');
        console.log('📈 Generating comprehensive client report...');
        console.log('📋 Including: Performance metrics, AI utilization, Cost analysis');
        console.log('⏱️ Report generation time: 5-8 minutes');
        
        // Add visual feedback
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 150);
        
        // Show success message
        showNotification('Client report generation started!', 'success');
    });
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div style="
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? 'rgba(76, 175, 80, 0.9)' : 'rgba(33, 150, 243, 0.9)'};
            color: white;
            padding: 15px 20px;
            border-radius: 8px;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
            z-index: 1000;
            font-weight: 600;
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.1);
        ">
            ${message}
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 3000);
}

// Add some interactive features
function addInteractiveFeatures() {
    // Add hover effects to grid rows
    const gridContainer = document.getElementById('crewGrid');
    if (gridContainer) {
        gridContainer.addEventListener('mouseover', function(e) {
            if (e.target.closest('.e-row')) {
                e.target.closest('.e-row').style.transform = 'scale(1.02)';
            }
        });
        
        gridContainer.addEventListener('mouseout', function(e) {
            if (e.target.closest('.e-row')) {
                e.target.closest('.e-row').style.transform = 'scale(1)';
            }
        });
    }
}

// Initialize interactive features after a short delay
setTimeout(addInteractiveFeatures, 1000);

// Add keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + R for Run Claude Refactor
    if ((e.ctrlKey || e.metaKey) && e.key === 'r') {
        e.preventDefault();
        document.getElementById('runClaudeBtn').click();
    }
    
    // Ctrl/Cmd + G for Generate Report
    if ((e.ctrlKey || e.metaKey) && e.key === 'g') {
        e.preventDefault();
        document.getElementById('generateReportBtn').click();
    }
});

console.log('🧠 Crew Dashboard initialized successfully!');
console.log('📊 Grid and Chart components loaded');
console.log('🔧 Button handlers configured');
console.log('⌨️ Keyboard shortcuts: Ctrl+R (Run Claude), Ctrl+G (Generate Report)'); 
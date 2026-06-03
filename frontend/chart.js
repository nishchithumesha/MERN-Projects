// Chart.js - Password Analysis Visualization

class PasswordChart {
    constructor() {
        this.history = JSON.parse(localStorage.getItem("passwordHistory")) || [];
    }

    // Generate ASCII bar chart for password history
    generateBarChart() {
        if (this.history.length === 0) {
            return "No analysis history yet";
        }

        let chart = "PASSWORD SCORE HISTORY\n";
        chart += "=".repeat(40) + "\n\n";

        this.history.forEach((item, index) => {
            const barLength = Math.round(item.score / 5);
            const bar = "█".repeat(barLength) + "░".repeat(20 - barLength);
            chart += `${index + 1}. ${bar} ${item.score}%\n`;
            chart += `   ${item.timestamp}\n\n`;
        });

        return chart;
    }

    // Get statistics
    getStatistics() {
        if (this.history.length === 0) {
            return {
                averageScore: 0,
                highestScore: 0,
                lowestScore: 0,
                totalAnalyses: 0
            };
        }

        const scores = this.history.map(item => item.score);
        const average = scores.reduce((a, b) => a + b, 0) / scores.length;

        return {
            averageScore: average.toFixed(1),
            highestScore: Math.max(...scores),
            lowestScore: Math.min(...scores),
            totalAnalyses: this.history.length,
            trend: this.calculateTrend()
        };
    }

    // Calculate trend (improving or declining)
    calculateTrend() {
        if (this.history.length < 2) return "neutral";

        const recent = this.history.slice(-3).map(item => item.score);
        const older = this.history.slice(0, 3).map(item => item.score);

        const recentAvg = recent.reduce((a, b) => a + b, 0) / recent.length;
        const olderAvg = older.reduce((a, b) => a + b, 0) / older.length;

        if (recentAvg > olderAvg) return "improving";
        if (recentAvg < olderAvg) return "declining";
        return "stable";
    }

    // Export as CSV
    exportAsCSV() {
        if (this.history.length === 0) {
            alert("No data to export");
            return;
        }

        let csv = "Password (masked),Score,Timestamp\n";
        this.history.forEach(item => {
            csv += `"${item.password}",${item.score},"${item.timestamp}"\n`;
        });

        const element = document.createElement("a");
        element.setAttribute("href", "data:text/csv;charset=utf-8," + encodeURIComponent(csv));
        element.setAttribute("download", "password_history_" + Date.now() + ".csv");
        element.style.display = "none";
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);
    }

    // Create visual representation
    displayChart() {
        const chart = this.generateBarChart();
        const stats = this.getStatistics();

        let display = chart + "\n\nSTATISTICS\n";
        display += "=".repeat(40) + "\n";
        display += `Total Analyses: ${stats.totalAnalyses}\n`;
        display += `Average Score: ${stats.averageScore}/100\n`;
        display += `Highest Score: ${stats.highestScore}/100\n`;
        display += `Lowest Score: ${stats.lowestScore}/100\n`;
        display += `Trend: ${stats.trend.toUpperCase()}\n`;

        return display;
    }
}

// Usage
const chart = new PasswordChart();

import React from 'react';
import './AdminScreen.css';
import { useGetOrderStatsQuery } from '../slices/ordersApiSlice';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    ArcElement,
} from 'chart.js';
import { Bar, Line, Pie } from 'react-chartjs-2';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    ArcElement
);

const AnalyticsScreen = () => {
    const { data: stats, isLoading, error } = useGetOrderStatsQuery();

    if (isLoading) return <div className="loading-spinner">Loading analytics data...</div>;
    if (error) return <div className="error-message">Error loading analytics</div>;

    // Daily Sales Data (Last 30 Days)
    const dailySalesData = {
        labels: stats.dailySales.map((s) => s._id).slice(-30),
        datasets: [
            {
                label: 'Daily Revenue (₹)',
                data: stats.dailySales.map((s) => s.totalSales).slice(-30),
                borderColor: '#1e3a8a',
                backgroundColor: 'rgba(30, 58, 138, 0.5)',
                tension: 0.3,
            },
        ],
    };

    // Category Performance
    const categoryData = {
        labels: stats.categoryPerformance.map((c) => c._id),
        datasets: [
            {
                label: 'Revenue by Category',
                data: stats.categoryPerformance.map((c) => c.revenue),
                backgroundColor: [
                    'rgba(20, 184, 166, 0.7)',
                    'rgba(99, 102, 241, 0.7)',
                    'rgba(245, 158, 11, 0.7)',
                    'rgba(239, 68, 68, 0.7)',
                    'rgba(139, 92, 246, 0.7)',
                ],
                borderWidth: 1,
            },
        ],
    };

    return (
        <div className="admin-container">
            <div className="header-actions">
                <div>
                    <h1>Analytics</h1>
                    <p style={{ color: '#64748b', margin: '0.25rem 0 0 0', fontSize: '0.95rem' }}>Deep dive into your store's performance metrics.</p>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginTop: '2rem' }}>
                <div className="table-card" style={{ padding: '1.5rem' }}>
                    <h3 style={{ marginBottom: '1rem', color: '#0f172a' }}>Revenue Over Time (Last 30 Days)</h3>
                    <Line data={dailySalesData} options={{ responsive: true, plugins: { legend: { position: 'top' } } }} />
                </div>
                
                <div className="table-card" style={{ padding: '1.5rem' }}>
                    <h3 style={{ marginBottom: '1rem', color: '#0f172a' }}>Sales by Category</h3>
                    <div style={{ width: '80%', margin: '0 auto' }}>
                        <Pie data={categoryData} />
                    </div>
                </div>
                
                {stats.bestSellers && stats.bestSellers.length > 0 && (
                    <div className="table-card" style={{ padding: '1.5rem', gridColumn: '1 / -1' }}>
                        <h3 style={{ marginBottom: '1rem', color: '#0f172a' }}>Top 5 Best Selling Products</h3>
                        <Bar 
                            data={{
                                labels: stats.bestSellers.map(b => b.name.substring(0, 25) + '...'),
                                datasets: [{
                                    label: 'Units Sold',
                                    data: stats.bestSellers.map(b => b.qty),
                                    backgroundColor: 'rgba(56, 189, 248, 0.8)'
                                }]
                            }} 
                            options={{ responsive: true, indexAxis: 'y' }} 
                        />
                    </div>
                )}
            </div>
        </div>
    );
};

export default AnalyticsScreen;

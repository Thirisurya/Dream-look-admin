import { useGetOrderStatsQuery } from '../slices/ordersApiSlice';
import { useGetIntelligenceDataQuery } from '../slices/adminApiSlice';
import { Bar, Pie } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement,
} from 'chart.js';
import { FaRupeeSign, FaShoppingCart, FaBoxOpen, FaUsers, FaArrowUp, FaArrowDown, FaMinus } from 'react-icons/fa';
import './AdminScreen.css';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement
);

const DashboardScreen = () => {
    const { data: stats, isLoading, error } = useGetOrderStatsQuery();
    const { data: aiData, isLoading: aiLoading } = useGetIntelligenceDataQuery();

    if (isLoading || aiLoading) return <h2>Loading Intelligence Dashboard...</h2>;
    if (error) return <div className="error-message">{error?.data?.message || error.error}</div>;

    // 1. Daily Sales Data Mapping
    const dailyMap = {};
    if (stats.dailySales) {
        stats.dailySales.forEach(item => {
            dailyMap[item._id] = item.totalSales;
        });
    }

    const dailyLabels = [];
    const dailyDataRaw = [];
    for (let i = 6; i >= 0; i--) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        const dateStr = d.toISOString().split('T')[0];
        dailyLabels.push(dateStr);
        dailyDataRaw.push(dailyMap[dateStr] || 0);
    }

    const dailySalesData = {
        labels: dailyLabels,
        datasets: [
            {
                label: 'Revenue (₹)',
                data: dailyDataRaw,
                backgroundColor: 'rgba(53, 162, 235, 0.7)',
            },
        ],
    };

    // 2. Monthly Sales Data Mapping
    const monthlyLabels = stats.monthlySales ? stats.monthlySales.map(item => item._id) : ['Current Month'];
    const monthlyData = stats.monthlySales ? stats.monthlySales.map(item => item.totalSales) : [0];

    const monthlySalesData = {
        labels: monthlyLabels.length > 0 ? monthlyLabels : ['Current Month'],
        datasets: [
            {
                label: 'Revenue (₹)',
                data: monthlyLabels.length > 0 ? monthlyData : [0],
                backgroundColor: 'rgba(75, 192, 192, 0.7)',
            },
        ],
    };

    // 3. Orders Status (Pie)
    const ordersData = {
        labels: ['Paid', 'Not Paid', 'Delivered', 'Not Delivered'],
        datasets: [
            {
                label: '# of Orders',
                data: [
                    stats.orderStatuses?.paid || 0,
                    stats.orderStatuses?.notPaid || 0,
                    stats.orderStatuses?.delivered || 0,
                    stats.orderStatuses?.notDelivered || 0,
                ],
                backgroundColor: [
                    'rgba(75, 192, 192, 0.7)',
                    'rgba(255, 99, 132, 0.7)',
                    'rgba(54, 162, 235, 0.7)',
                    'rgba(255, 206, 86, 0.7)',
                ],
                borderWidth: 1,
            },
        ],
    };

    // 4. Top 5 Best Sellers
    const bestSellers = stats.bestSellers || [];

    // 5. Category Performance
    const categoryDataMap = stats.categoryPerformance || [];
    const categoryLabels = categoryDataMap.map(c => c._id || 'Unknown');
    const categoryDataValues = categoryDataMap.map(c => c.revenue);

    const categoryColors = [
        'rgba(153, 102, 255, 0.7)',
        'rgba(255, 159, 64, 0.7)',
        'rgba(75, 192, 192, 0.7)',
        'rgba(255, 99, 132, 0.7)',
        'rgba(54, 162, 235, 0.7)',
        'rgba(255, 206, 86, 0.7)',
    ];

    const categoryPerformanceData = {
        labels: categoryLabels.length > 0 ? categoryLabels : ['No Data'],
        datasets: [
            {
                label: 'Revenue by Category',
                data: categoryLabels.length > 0 ? categoryDataValues : [1],
                backgroundColor: categoryColors,
                borderWidth: 1,
            },
        ],
    };

    return (
        <div className="admin-container">
            <div className="header-actions" style={{ marginBottom: '2rem' }}>
                <div>
                    <h1>Dashboard Overview</h1>
                    <p style={{ color: '#64748b', margin: '0.25rem 0 0 0', fontSize: '0.95rem' }}>Here's what's happening with your store today.</p>
                </div>
            </div>

            <div className="dashboard-cards">
                <div className="stat-card">
                    <div className="stat-card-header">
                        <div>
                            <p className="stat-title">Total Revenue</p>
                            <h3 className="stat-value">₹{stats.totalSales.toFixed(2)}</h3>
                        </div>
                        <div className="stat-icon-wrapper" style={{ backgroundColor: '#eff6ff', color: '#3b82f6' }}>
                            <FaRupeeSign />
                        </div>
                    </div>
                    <div className="stat-trend trend-up">
                        <FaArrowUp size={12} />
                        <span>12.5%</span>
                        <span className="trend-text">from last month</span>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-card-header">
                        <div>
                            <p className="stat-title">Total Orders</p>
                            <h3 className="stat-value">{stats.totalOrders}</h3>
                        </div>
                        <div className="stat-icon-wrapper" style={{ backgroundColor: '#f0fdf4', color: '#22c55e' }}>
                            <FaShoppingCart />
                        </div>
                    </div>
                    <div className="stat-trend trend-up">
                        <FaArrowUp size={12} />
                        <span>8.2%</span>
                        <span className="trend-text">from last month</span>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-card-header">
                        <div>
                            <p className="stat-title">Total Products</p>
                            <h3 className="stat-value">{stats.productsCount}</h3>
                        </div>
                        <div className="stat-icon-wrapper" style={{ backgroundColor: '#fef2f2', color: '#ef4444' }}>
                            <FaBoxOpen />
                        </div>
                    </div>
                    <div className="stat-trend trend-neutral">
                        <FaMinus size={12} />
                        <span>0.0%</span>
                        <span className="trend-text">from last month</span>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-card-header">
                        <div>
                            <p className="stat-title">Total Users</p>
                            <h3 className="stat-value">{stats.usersCount}</h3>
                        </div>
                        <div className="stat-icon-wrapper" style={{ backgroundColor: '#fffbeb', color: '#f59e0b' }}>
                            <FaUsers />
                        </div>
                    </div>
                    <div className="stat-trend trend-up">
                        <FaArrowUp size={12} />
                        <span>4.1%</span>
                        <span className="trend-text">from last month</span>
                    </div>
                </div>
            </div>

            <div className="charts-container">
                <div className="chart-item">
                    <h3>Orders Overview</h3>
                    <div style={{ height: '300px', display: 'flex', justifyContent: 'center' }}>
                        <Pie data={ordersData} options={{ maintainAspectRatio: false }} />
                    </div>
                </div>
                <div className="chart-item">
                    <h3>Category Performance</h3>
                    <div style={{ height: '300px', display: 'flex', justifyContent: 'center' }}>
                        <Pie data={categoryPerformanceData} options={{ maintainAspectRatio: false }} />
                    </div>
                </div>
                <div className="chart-item">
                    <h3>Daily Sales (Last 7 Days)</h3>
                    <div style={{ height: '300px' }}>
                        <Bar options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'top' } } }} data={dailySalesData} />
                    </div>
                </div>
                <div className="chart-item">
                    <h3>Monthly Revenue</h3>
                    <div style={{ height: '300px' }}>
                        <Bar options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'top' } } }} data={monthlySalesData} />
                    </div>
                </div>
            </div>

            <div className="tables-container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
                {bestSellers.length > 0 && (
                    <div className="table-card table-responsive">
                        <div className="table-card-header">
                            <h2>Best Selling Products</h2>
                            <span style={{ fontSize: '0.85rem', color: '#64748b' }}>Top Performers</span>
                        </div>
                        <table className="table">
                            <thead>
                                <tr>
                                    <th>Product</th>
                                    <th>Qty Sold</th>
                                    <th>Revenue</th>
                                </tr>
                            </thead>
                            <tbody>
                                {bestSellers.map((product, index) => (
                                    <tr key={index}>
                                        <td className="td-product">
                                            <img src={product.image} alt={product.name} className="product-thumbnail" />
                                            <span className="product-name-bold">{product.name}</span>
                                        </td>
                                        <td style={{ fontWeight: '600', color: '#334155' }}>{product.qty}</td>
                                        <td className="product-revenue">₹{product.revenue.toFixed(2)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {stats.lowStockProducts && stats.lowStockProducts.length > 0 && (
                    <div className="table-card table-responsive" style={{ borderTop: '4px solid #ef4444' }}>
                        <div className="table-card-header">
                            <h2 style={{ color: '#0f172a' }}>Low Stock Alert</h2>
                            <span className="badge badge-danger">Critical</span>
                        </div>
                        <table className="table">
                            <thead>
                                <tr>
                                    <th>Product Name</th>
                                    <th>Stock Option</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {stats.lowStockProducts.map((product) => (
                                    <tr key={product._id}>
                                        <td className="product-name-bold">{product.name}</td>
                                        <td style={{ color: '#ef4444', fontWeight: 'bold' }}>{product.countInStock} Left</td>
                                        <td>
                                            <a href={`/admin/product/${product._id}/edit`} className="badge" style={{ background: '#eff6ff', color: '#3b82f6', textDecoration: 'none' }}>Restock</a>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* AI Intelligence Sector */}
            {aiData && (
                <div style={{ marginTop: '2rem' }}>
                    <h2 style={{ marginBottom: '1rem', color: '#1e293b', borderBottom: '2px solid #e2e8f0', paddingBottom: '10px' }}>🤖 AI Intelligence Core</h2>
                    <div className="tables-container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem', marginBottom: '2rem' }}>

                        {/* Restock Suggestions */}
                        <div className="card">
                            <h3 style={{ color: '#d97706', marginBottom: '1rem' }}>📈 AI Restock Suggestions</h3>
                            <table className="table">
                                <thead><tr><th>Product</th><th>30d Velocity</th><th>Stock</th></tr></thead>
                                <tbody>
                                    {aiData.restockSuggestions.map((p) => (
                                        <tr key={p.id}>
                                            <td>{p.name}</td>
                                            <td>{p.qtySold} sold</td>
                                            <td style={{ color: '#dc2626', fontWeight: 'bold' }}>{p.stock}</td>
                                        </tr>
                                    ))}
                                    {aiData.restockSuggestions.length === 0 && <tr><td colSpan="3">No urgent restocks needed.</td></tr>}
                                </tbody>
                            </table>
                        </div>

                        {/* Trending Products */}
                        <div className="card">
                            <h3 style={{ color: '#16a34a', marginBottom: '1rem' }}>🔥 Trending Now (Views + Sales)</h3>
                            <table className="table">
                                <thead><tr><th>Product</th><th>Views</th><th>Sold</th></tr></thead>
                                <tbody>
                                    {aiData.trendingProducts.map((p) => (
                                        <tr key={p.id}>
                                            <td>{p.name}</td>
                                            <td>{p.views}</td>
                                            <td>{p.qtySold}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Slow Moving Dead Stock */}
                        <div className="card">
                            <h3 style={{ color: '#475569', marginBottom: '1rem' }}>🐌 Slow-Moving / Dead Stock Alert</h3>
                            <table className="table">
                                <thead><tr><th>Product</th><th>Views</th><th>Stock</th></tr></thead>
                                <tbody>
                                    {aiData.slowMoving.map((p) => (
                                        <tr key={p.id}>
                                            <td>{p.name}</td>
                                            <td>{p.views}</td>
                                            <td>{p.stock}</td>
                                        </tr>
                                    ))}
                                    {aiData.slowMoving.length === 0 && <tr><td colSpan="3">Inventory is moving healthily!</td></tr>}
                                </tbody>
                            </table>
                        </div>

                        {/* Return Rate Monitor */}
                        <div className="card">
                            <h3 style={{ color: '#ef4444', marginBottom: '1rem' }}>📉 High Return Monitor</h3>
                            <table className="table">
                                <thead><tr><th>Product</th><th>Returns</th><th>Revenue</th></tr></thead>
                                <tbody>
                                    {aiData.mostReturned.map((p) => (
                                        <tr key={p.id}>
                                            <td>{p.name}</td>
                                            <td style={{ color: '#ef4444', fontWeight: 'bold' }}>{p.returnCount}</td>
                                            <td>₹{p.revenue}</td>
                                        </tr>
                                    ))}
                                    {aiData.mostReturned.length === 0 && <tr><td colSpan="3">No returned products yet.</td></tr>}
                                </tbody>
                            </table>
                        </div>

                    </div>
                </div>
            )}
        </div>
    );
};

export default DashboardScreen;

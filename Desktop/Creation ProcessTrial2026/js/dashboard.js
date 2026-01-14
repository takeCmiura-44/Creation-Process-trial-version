// Creation Process - 管理ダッシュボード

class Dashboard {
    constructor() {
        this.charts = {};
        this.data = {
            analytics: [],
            inquiries: []
        };
        this.init();
    }

    async init() {
        // 現在日時を表示
        this.updateDateTime();
        setInterval(() => this.updateDateTime(), 60000);

        // データを読み込み
        await this.loadData();

        // 統計を更新
        this.updateStatistics();

        // チャートを描画
        this.renderCharts();

        // 定期更新（5分ごと）
        setInterval(() => this.refreshData(), 300000);
    }

    updateDateTime() {
        const now = new Date();
        const dateStr = now.toLocaleString('ja-JP', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
        document.getElementById('current-date').textContent = dateStr;
    }

    async loadData() {
        try {
            // アナリティクスデータを取得
            const analyticsResponse = await fetch('tables/user_analytics?limit=1000&sort=-timestamp');
            const analyticsData = await analyticsResponse.json();
            this.data.analytics = analyticsData.data || [];

            // 問い合わせデータを取得
            const inquiriesResponse = await fetch('tables/inquiries?limit=100&sort=-submitted_at');
            const inquiriesData = await inquiriesResponse.json();
            this.data.inquiries = inquiriesData.data || [];

            console.log('データ読み込み完了:', {
                analytics: this.data.analytics.length,
                inquiries: this.data.inquiries.length
            });

        } catch (error) {
            console.error('データ読み込みエラー:', error);
        }
    }

    updateStatistics() {
        // ユニークセッション数
        const uniqueSessions = new Set(this.data.analytics.map(a => a.session_id)).size;
        document.getElementById('total-sessions').textContent = uniqueSessions.toLocaleString();

        // 診断完了数
        const diagnosisCompleted = this.data.analytics.filter(a => a.event_type === 'diagnosis_completed').length;
        document.getElementById('diagnosis-completed').textContent = diagnosisCompleted.toLocaleString();

        // 診断開始数
        const diagnosisStarted = this.data.analytics.filter(a => a.event_type === 'diagnosis_started').length;
        const diagnosisRate = diagnosisStarted > 0 ? ((diagnosisCompleted / diagnosisStarted) * 100).toFixed(1) : '0';
        document.getElementById('diagnosis-rate').textContent = diagnosisRate + '%';

        // Foundation完了数
        const foundationCompleted = this.data.analytics.filter(a => a.event_type === 'foundation_completed').length;
        document.getElementById('foundation-completed').textContent = foundationCompleted.toLocaleString();

        // Direction継続数
        const userInterests = this.data.analytics.filter(a => a.event_type === 'user_interest');
        const directionContinued = userInterests.filter(a => {
            try {
                const eventData = JSON.parse(a.event_data);
                return eventData.action === 'continued_to_direction' && eventData.value === true;
            } catch {
                return false;
            }
        }).length;
        document.getElementById('direction-continued').textContent = directionContinued.toLocaleString();

        // Direction継続率
        const continueRate = foundationCompleted > 0 
            ? ((directionContinued / foundationCompleted) * 100).toFixed(1) 
            : '0';
        document.getElementById('direction-continue-rate').textContent = continueRate + '%';

        // 問い合わせ数
        const totalInquiries = this.data.inquiries.length;
        document.getElementById('total-inquiries').textContent = totalInquiries.toLocaleString();

        // 未対応問い合わせ数
        const pendingInquiries = this.data.inquiries.filter(i => i.status === 'new').length;
        document.getElementById('pending-inquiries').textContent = pendingInquiries.toLocaleString();

        // 成長率（過去7日間 vs その前の7日間）
        const sessionsGrowth = this.calculateGrowthRate();
        document.getElementById('sessions-growth').textContent = sessionsGrowth;
    }

    calculateGrowthRate() {
        const now = new Date();
        const sevenDaysAgo = new Date(now - 7 * 24 * 60 * 60 * 1000);
        const fourteenDaysAgo = new Date(now - 14 * 24 * 60 * 60 * 1000);

        const recentSessions = new Set(
            this.data.analytics
                .filter(a => new Date(a.timestamp) > sevenDaysAgo)
                .map(a => a.session_id)
        ).size;

        const previousSessions = new Set(
            this.data.analytics
                .filter(a => {
                    const date = new Date(a.timestamp);
                    return date > fourteenDaysAgo && date <= sevenDaysAgo;
                })
                .map(a => a.session_id)
        ).size;

        if (previousSessions === 0) return '+100%';
        const growth = ((recentSessions - previousSessions) / previousSessions * 100).toFixed(1);
        return growth > 0 ? `+${growth}%` : `${growth}%`;
    }

    renderCharts() {
        this.renderFunnelChart();
        this.renderActivityChart();
        this.renderInquiryTypeChart();
        this.renderRecentInquiries();
        this.renderAnalyticsTable();
    }

    renderFunnelChart() {
        const ctx = document.getElementById('funnelChart');
        
        const diagnosisStarted = this.data.analytics.filter(a => a.event_type === 'diagnosis_started').length;
        const diagnosisCompleted = this.data.analytics.filter(a => a.event_type === 'diagnosis_completed').length;
        const foundationStarted = this.data.analytics.filter(a => a.event_type === 'foundation_started').length;
        const foundationCompleted = this.data.analytics.filter(a => a.event_type === 'foundation_completed').length;
        const directionStarted = this.data.analytics.filter(a => a.event_type === 'direction_started').length;
        const roadmapViewed = this.data.analytics.filter(a => a.event_type === 'roadmap_viewed').length;
        const inquirySubmitted = this.data.analytics.filter(a => a.event_type === 'inquiry_submitted').length;

        this.charts.funnel = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['診断開始', '診断完了', 'Foundation開始', 'Foundation完了', 'Direction開始', 'ロードマップ閲覧', '問い合わせ'],
                datasets: [{
                    label: 'ユーザー数',
                    data: [diagnosisStarted, diagnosisCompleted, foundationStarted, foundationCompleted, directionStarted, roadmapViewed, inquirySubmitted],
                    backgroundColor: [
                        'rgba(99, 102, 241, 0.8)',
                        'rgba(139, 92, 246, 0.8)',
                        'rgba(168, 85, 247, 0.8)',
                        'rgba(192, 132, 252, 0.8)',
                        'rgba(236, 72, 153, 0.8)',
                        'rgba(251, 146, 60, 0.8)',
                        'rgba(34, 197, 94, 0.8)'
                    ]
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }

    renderActivityChart() {
        const ctx = document.getElementById('activityChart');
        
        // 過去7日間のデータを集計
        const dates = [];
        const counts = [];
        
        for (let i = 6; i >= 0; i--) {
            const date = new Date();
            date.setDate(date.getDate() - i);
            date.setHours(0, 0, 0, 0);
            
            const dateStr = date.toLocaleDateString('ja-JP', { month: 'short', day: 'numeric' });
            dates.push(dateStr);
            
            const nextDate = new Date(date);
            nextDate.setDate(nextDate.getDate() + 1);
            
            const count = new Set(
                this.data.analytics
                    .filter(a => {
                        const timestamp = new Date(a.timestamp);
                        return timestamp >= date && timestamp < nextDate;
                    })
                    .map(a => a.session_id)
            ).size;
            
            counts.push(count);
        }

        this.charts.activity = new Chart(ctx, {
            type: 'line',
            data: {
                labels: dates,
                datasets: [{
                    label: 'ユニークユーザー',
                    data: counts,
                    borderColor: 'rgba(139, 92, 246, 1)',
                    backgroundColor: 'rgba(139, 92, 246, 0.1)',
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: true
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }

    renderInquiryTypeChart() {
        const ctx = document.getElementById('inquiryTypeChart');
        
        const typeCounts = {
            'course_info': 0,
            'enrollment': 0,
            'pricing': 0,
            'other': 0
        };

        this.data.inquiries.forEach(inquiry => {
            if (typeCounts.hasOwnProperty(inquiry.inquiry_type)) {
                typeCounts[inquiry.inquiry_type]++;
            }
        });

        const labels = {
            'course_info': '講座内容',
            'enrollment': '受講申し込み',
            'pricing': '料金',
            'other': 'その他'
        };

        this.charts.inquiryType = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: Object.keys(typeCounts).map(key => labels[key]),
                datasets: [{
                    data: Object.values(typeCounts),
                    backgroundColor: [
                        'rgba(99, 102, 241, 0.8)',
                        'rgba(236, 72, 153, 0.8)',
                        'rgba(251, 146, 60, 0.8)',
                        'rgba(156, 163, 175, 0.8)'
                    ]
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }

    renderRecentInquiries() {
        const container = document.getElementById('recent-inquiries');
        const recent = this.data.inquiries.slice(0, 5);

        if (recent.length === 0) {
            container.innerHTML = '<p class="text-center text-gray-500 py-8">問い合わせがまだありません</p>';
            return;
        }

        container.innerHTML = recent.map(inquiry => `
            <div class="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                <div class="flex items-start justify-between mb-2">
                    <div>
                        <h4 class="font-semibold text-gray-800">${inquiry.name}</h4>
                        <p class="text-sm text-gray-600">${inquiry.email}</p>
                    </div>
                    <span class="text-xs px-2 py-1 rounded ${
                        inquiry.status === 'new' ? 'bg-yellow-100 text-yellow-800' :
                        inquiry.status === 'contacted' ? 'bg-blue-100 text-blue-800' :
                        'bg-green-100 text-green-800'
                    }">${inquiry.status}</span>
                </div>
                <p class="text-sm text-gray-700 line-clamp-2">${inquiry.message}</p>
                <p class="text-xs text-gray-500 mt-2">${new Date(inquiry.submitted_at).toLocaleString('ja-JP')}</p>
            </div>
        `).join('');
    }

    renderAnalyticsTable() {
        const container = document.getElementById('analytics-table');
        
        // イベントタイプごとに集計
        const eventStats = {};
        
        this.data.analytics.forEach(event => {
            if (!eventStats[event.event_type]) {
                eventStats[event.event_type] = {
                    count: 0,
                    sessions: new Set()
                };
            }
            eventStats[event.event_type].count++;
            eventStats[event.event_type].sessions.add(event.session_id);
        });

        const eventLabels = {
            'diagnosis_started': '診断開始',
            'diagnosis_completed': '診断完了',
            'foundation_started': 'Foundation開始',
            'foundation_completed': 'Foundation完了',
            'user_interest': 'Direction選択',
            'direction_started': 'Direction開始',
            'direction_completed': 'Direction完了',
            'roadmap_viewed': 'ロードマップ閲覧',
            'inquiry_form_viewed': '問い合わせフォーム表示',
            'inquiry_submitted': '問い合わせ送信'
        };

        container.innerHTML = Object.entries(eventStats).map(([type, stats]) => `
            <tr>
                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    ${eventLabels[type] || type}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    ${stats.count.toLocaleString()}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    ${stats.sessions.size.toLocaleString()}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    ---
                </td>
            </tr>
        `).join('');
    }

    async refreshData() {
        console.log('データ更新中...');
        await this.loadData();
        this.updateStatistics();
        
        // チャートを再描画
        Object.values(this.charts).forEach(chart => chart.destroy());
        this.renderCharts();
        
        console.log('データ更新完了');
    }
}

// ダッシュボード初期化
document.addEventListener('DOMContentLoaded', () => {
    new Dashboard();
});

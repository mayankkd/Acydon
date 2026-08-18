import React, { useState } from 'react';
import {
  demoWorkspace,
  summaryMetrics,
  commitActivityChart,
  recentActivityFeed,
  demoProjects,
  demoDeployments,
} from '../data/demoData';

export default function Dashboard({ dashboardRef }) {
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'activity' | 'deployments'
  const [activityFilter, setActivityFilter] = useState('all'); // 'all' | 'commit' | 'deployment' | 'issue'
  const [hoveredBarIndex, setHoveredBarIndex] = useState(null);

  // Filtered activity for the Activity tab
  const filteredActivity = recentActivityFeed.filter((item) => {
    if (activityFilter === 'all') return true;
    if (activityFilter === 'commit') return item.type === 'commit' || item.type === 'pr';
    return item.type === activityFilter;
  });

  return (
    <section className="dashboard-preview-section" id="product" ref={dashboardRef}>
      <div className="section-container">
        <div className="dashboard-container" id="demo">
          {/* Top Window Bar (Simulated Modern Developer Frame) */}
          <div className="dashboard-window-bar">
            <div className="window-controls">
              <span className="window-dot" aria-hidden="true"></span>
              <span className="window-dot" aria-hidden="true"></span>
              <span className="window-dot" aria-hidden="true"></span>
            </div>

            <div className="window-meta">
              <span className="workspace-badge">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                  <polyline points="9 22 9 12 15 12 15 22" />
                </svg>
                {demoWorkspace.name} / {demoWorkspace.branch}
              </span>
              <span className="demo-pill">Demo Workspace</span>
            </div>

            <div className="window-shortcuts">
              <span className="shortcut-key">⌘K</span>
            </div>
          </div>

          {/* Subnav & Tabs */}
          <div className="dashboard-subnav">
            <div className="dashboard-tabs" role="tablist" aria-label="Dashboard views">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'overview'}
                className={`dashboard-tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
                onClick={() => setActiveTab('overview')}
              >
                Overview
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'activity'}
                className={`dashboard-tab-btn ${activeTab === 'activity' ? 'active' : ''}`}
                onClick={() => setActiveTab('activity')}
              >
                Activity
                <span className="tab-counter">{recentActivityFeed.length}</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'deployments'}
                className={`dashboard-tab-btn ${activeTab === 'deployments' ? 'active' : ''}`}
                onClick={() => setActiveTab('deployments')}
              >
                Deployments
                <span className="tab-counter">{demoDeployments.length}</span>
              </button>
            </div>

            <div className="dashboard-sync-status">
              <span className="status-dot-green" aria-hidden="true"></span>
              <span>{demoWorkspace.lastSync}</span>
            </div>
          </div>

          {/* Tab Views Content */}
          <div className="dashboard-body">
            {/* Greeting Header */}
            <div className="dashboard-greeting-row">
              <div className="greeting-text-group">
                <h3>Good morning</h3>
                <p>Overview for Acme Engineering across 3 active repositories</p>
              </div>
              <div className="dashboard-demo-indicator">
                <span className="status-dot-green" aria-hidden="true"></span>
                <span>Sample Workspace Data</span>
              </div>
            </div>

            {/* Summary Cards */}
            <div className="summary-cards-grid">
              {summaryMetrics.map((metric) => (
                <div key={metric.id} className="summary-card">
                  <div className="summary-card-header">
                    <span className="summary-card-label">{metric.label}</span>
                    <span className="summary-card-period">{metric.period}</span>
                  </div>
                  <div className="summary-card-value-row">
                    <span className="summary-card-value">{metric.value}</span>
                  </div>
                  <div
                    className={`summary-card-subtext ${
                      metric.highlight === 'success' ? 'highlight-success' : ''
                    }`}
                  >
                    {metric.subtext}
                  </div>
                </div>
              ))}
            </div>

            {/* TAB 1: OVERVIEW */}
            {activeTab === 'overview' && (
              <div className="dashboard-tab-content" key="overview">
                <div className="overview-main-grid">
                  {/* Left Column: 14-Day Commit Velocity Chart */}
                  <div className="panel-container">
                    <div className="panel-header">
                      <span className="panel-title">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                        </svg>
                        Commit Velocity
                      </span>
                      <span className="panel-subtitle">Last 14 Days</span>
                    </div>

                    <div className="chart-wrapper">
                      <div className="chart-bars-row">
                        {commitActivityChart.map((item, idx) => (
                          <div
                            key={item.day}
                            className={`chart-bar-col ${item.isCurrent ? 'is-current' : ''}`}
                            onMouseEnter={() => setHoveredBarIndex(idx)}
                            onMouseLeave={() => setHoveredBarIndex(null)}
                          >
                            <div
                              className="chart-bar"
                              style={{ height: `${item.heightPercent}%` }}
                            ></div>
                            <div className="chart-bar-tooltip">
                              {item.day}: {item.count} commits
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="chart-labels-row">
                        <span>Aug 05</span>
                        <span>Aug 12</span>
                        <span style={{ color: 'var(--accent-primary)' }}>Today (24)</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Recent Activity Feed */}
                  <div className="panel-container">
                    <div className="panel-header">
                      <span className="panel-title">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <circle cx="12" cy="12" r="10" />
                          <polyline points="12 6 12 12 16 14" />
                        </svg>
                        Recent Activity
                      </span>
                      <span className="panel-subtitle">Live Stream</span>
                    </div>

                    <div className="activity-list">
                      {recentActivityFeed.slice(0, 4).map((activity) => (
                        <div key={activity.id} className="activity-item">
                          <div className="activity-item-left">
                            <span
                              className={`activity-icon-badge ${
                                activity.type === 'deployment'
                                  ? 'badge-deploy'
                                  : activity.type === 'issue'
                                  ? 'badge-issue'
                                  : ''
                              }`}
                            >
                              {activity.badge}
                            </span>
                            <div className="activity-text-col">
                              <span className="activity-title">{activity.title}</span>
                              <span className="activity-desc">{activity.description}</span>
                            </div>
                          </div>

                          <div className="activity-meta-col">
                            <span className="activity-time">{activity.timestamp}</span>
                            <span className="activity-repo-tag">{activity.repo}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: ACTIVITY STREAM */}
            {activeTab === 'activity' && (
              <div className="dashboard-tab-content" key="activity">
                <div className="activity-tab-view">
                  <div className="activity-filters-bar">
                    <div className="filter-buttons">
                      <button
                        type="button"
                        className={`btn-filter ${activityFilter === 'all' ? 'active' : ''}`}
                        onClick={() => setActivityFilter('all')}
                      >
                        All Events
                      </button>
                      <button
                        type="button"
                        className={`btn-filter ${activityFilter === 'commit' ? 'active' : ''}`}
                        onClick={() => setActivityFilter('commit')}
                      >
                        Commits & PRs
                      </button>
                      <button
                        type="button"
                        className={`btn-filter ${activityFilter === 'deployment' ? 'active' : ''}`}
                        onClick={() => setActivityFilter('deployment')}
                      >
                        Deployments
                      </button>
                      <button
                        type="button"
                        className={`btn-filter ${activityFilter === 'issue' ? 'active' : ''}`}
                        onClick={() => setActivityFilter('issue')}
                      >
                        Issues
                      </button>
                    </div>

                    <span className="panel-subtitle">Showing {filteredActivity.length} events</span>
                  </div>

                  <div className="deployments-table-wrapper">
                    <table className="activity-full-table">
                      <thead>
                        <tr>
                          <th>Event</th>
                          <th>Description</th>
                          <th>Repository</th>
                          <th>SHA / Ref</th>
                          <th>Author</th>
                          <th>Time</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredActivity.map((act) => (
                          <tr key={act.id}>
                            <td>
                              <span
                                className={`activity-icon-badge ${
                                  act.type === 'deployment'
                                    ? 'badge-deploy'
                                    : act.type === 'issue'
                                    ? 'badge-issue'
                                    : ''
                                }`}
                              >
                                {act.badge}
                              </span>
                            </td>
                            <td>
                              <strong style={{ color: 'var(--text-primary)', display: 'block' }}>
                                {act.title}
                              </strong>
                              <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                                {act.description}
                              </span>
                            </td>
                            <td>
                              <span className="env-tag">{act.repo}</span>
                            </td>
                            <td>
                              {act.sha ? (
                                <code className="sha-tag">{act.sha}</code>
                              ) : (
                                <span style={{ color: 'var(--text-muted)' }}>—</span>
                              )}
                            </td>
                            <td>{act.author}</td>
                            <td>{act.timestamp}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: DEPLOYMENTS */}
            {activeTab === 'deployments' && (
              <div className="dashboard-tab-content" key="deployments">
                <div className="deployments-tab-view">
                  <div className="deployments-table-wrapper">
                    <table className="deployments-table">
                      <thead>
                        <tr>
                          <th>Project</th>
                          <th>Version</th>
                          <th>Environment</th>
                          <th>Cluster</th>
                          <th>Commit</th>
                          <th>Duration</th>
                          <th>Status</th>
                          <th>Time</th>
                        </tr>
                      </thead>
                      <tbody>
                        {demoDeployments.map((dep) => (
                          <tr key={dep.id}>
                            <td>
                              <strong style={{ color: 'var(--text-primary)' }}>{dep.project}</strong>
                            </td>
                            <td>
                              <span className="sha-tag">{dep.version}</span>
                            </td>
                            <td>
                              <span className="env-tag">{dep.env}</span>
                            </td>
                            <td style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem' }}>
                              {dep.cluster}
                            </td>
                            <td>
                              <code className="sha-tag">{dep.sha}</code>
                            </td>
                            <td style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem' }}>
                              {dep.duration}
                            </td>
                            <td>
                              <span className="status-badge-live">
                                <span className="status-dot-green" aria-hidden="true"></span>
                                {dep.status}
                              </span>
                            </td>
                            <td style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>
                              {dep.time}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

import React, { useState } from "react";
import omnisyncSuite from "../../assets/image/omnisync_management.jpg";
import ManagementSystemModal from "./ManagementSystemModal";

const FeaturedProjectShowcase = () => {
  const [activePlatform, setActivePlatform] = useState("web"); // 'web' | 'ios' | 'android' | 'ecosystem'
  const [isSimulatorOpen, setIsSimulatorOpen] = useState(false);

  return (
    <div className="omni-featured-showcase">
      {/* ── Banner Header ── */}
      <div className="omni-featured-badge-wrap">
        <span className="omni-pill omni-pill--primary">
          <i className="bi bi-star-fill"></i> Flagship Showcase
        </span>
        <span className="omni-pill omni-pill--platforms">
          <i className="bi bi-browser-chrome"></i> Web &bull;{" "}
          <i className="bi bi-apple"></i> iOS &bull;{" "}
          <i className="bi bi-android2"></i> Android
        </span>
      </div>

      <div className="row align-items-center mb-4">
        <div className="col-lg-8">
          <h3 className="omni-featured-title">
            OmniSync Enterprise AI — Unified Management Suite
          </h3>
          <p className="omni-featured-subtitle">
            An enterprise-grade omnichannel management system engineered
            simultaneously for <strong>Web ERP</strong>, native{" "}
            <strong>iOS (Apple App Store)</strong>, and native{" "}
            <strong>Android (Google Play)</strong>. Features sub-50ms real-time
            WebSocket syncing, offline-first data replication, intelligent team
            workflow automation, and automated financial/attendance analytics.
          </p>
        </div>
        <div className="col-lg-4 text-lg-end">
          <button
            className="omni-btn-launch"
            onClick={() => setIsSimulatorOpen(true)}
            id="launch-omnisync-simulator"
          >
            <i className="bi bi-play-circle-fill"></i> Launch Interactive Simulator
          </button>
        </div>
      </div>

      {/* ── Platform Switcher Tabs ── */}
      <div className="omni-platform-nav">
        <button
          className={`omni-nav-tab ${activePlatform === "web" ? "active" : ""}`}
          onClick={() => setActivePlatform("web")}
        >
          <i className="bi bi-laptop"></i> Web Enterprise Portal
        </button>
        <button
          className={`omni-nav-tab ${activePlatform === "ios" ? "active" : ""}`}
          onClick={() => setActivePlatform("ios")}
        >
          <i className="bi bi-apple"></i> iOS App (iPhone 16 Pro)
        </button>
        <button
          className={`omni-nav-tab ${activePlatform === "android" ? "active" : ""}`}
          onClick={() => setActivePlatform("android")}
        >
          <i className="bi bi-android2"></i> Android App (Material 3)
        </button>
        <button
          className={`omni-nav-tab ${activePlatform === "ecosystem" ? "active" : ""}`}
          onClick={() => setActivePlatform("ecosystem")}
        >
          <i className="bi bi-diagram-3-fill"></i> Unified Cloud Architecture
        </button>
      </div>

      {/* ── Platform Interactive Display ── */}
      <div className="omni-display-window">
        {/* PLATFORM: WEB */}
        {activePlatform === "web" && (
          <div className="omni-platform-view web-view">
            <div className="omni-window-bar">
              <div className="omni-window-dots">
                <span className="dot red"></span>
                <span className="dot yellow"></span>
                <span className="dot green"></span>
              </div>
              <div className="omni-window-address">
                <i className="bi bi-lock-fill"></i> https://enterprise.omnisync.cloud/dashboard
              </div>
              <div className="omni-window-badge">
                <span className="live-indicator"></span> 50,000+ Concurrent Nodes
              </div>
            </div>

            <div className="omni-dashboard-grid">
              {/* Top Metrics Row */}
              <div className="omni-kpi-row">
                <div className="omni-kpi-card">
                  <div className="kpi-icon kpi-rev">
                    <i className="bi bi-cash-stack"></i>
                  </div>
                  <div>
                    <div className="kpi-label">Quarterly Revenue</div>
                    <div className="kpi-val">$1.84M</div>
                    <div className="kpi-sub positive">
                      <i className="bi bi-arrow-up-right"></i> +18.4% vs Q3
                    </div>
                  </div>
                </div>

                <div className="omni-kpi-card">
                  <div className="kpi-icon kpi-users">
                    <i className="bi bi-people-fill"></i>
                  </div>
                  <div>
                    <div className="kpi-label">Active Team Nodes</div>
                    <div className="kpi-val">4,280</div>
                    <div className="kpi-sub positive">
                      <i className="bi bi-check-circle"></i> 100% Synced
                    </div>
                  </div>
                </div>

                <div className="omni-kpi-card">
                  <div className="kpi-icon kpi-tasks">
                    <i className="bi bi-kanban"></i>
                  </div>
                  <div>
                    <div className="kpi-label">Sprint Task Velocity</div>
                    <div className="kpi-val">94.6%</div>
                    <div className="kpi-sub">124 Completed / 8 Pending</div>
                  </div>
                </div>

                <div className="omni-kpi-card">
                  <div className="kpi-icon kpi-health">
                    <i className="bi bi-shield-check"></i>
                  </div>
                  <div>
                    <div className="kpi-label">Uptime SLA</div>
                    <div className="kpi-val">99.98%</div>
                    <div className="kpi-sub positive">Zero Data Loss</div>
                  </div>
                </div>
              </div>

              {/* Center Banner & Mock Screenshot Showcase */}
              <div className="row g-4 mt-1">
                <div className="col-lg-8">
                  <div className="omni-visual-card">
                    <img
                      src={omnisyncSuite}
                      alt="OmniSync Enterprise Multi-Platform Management"
                      className="omni-hero-img"
                    />
                    <div className="omni-img-overlay">
                      <span className="live-sync-pill">
                        <i className="bi bi-broadcast"></i> Live Multi-Device Sync Active
                      </span>
                    </div>
                  </div>
                </div>

                <div className="col-lg-4">
                  <div className="omni-side-console">
                    <h5 className="console-title">
                      <i className="bi bi-cpu-fill"></i> Enterprise Management Controls
                    </h5>
                    <ul className="console-feature-list">
                      <li>
                        <i className="bi bi-check2-circle text-warning"></i>
                        <strong>Real-Time Team Tracking:</strong> Instant attendance, GPS check-ins & project attribution across devices.
                      </li>
                      <li>
                        <i className="bi bi-check2-circle text-warning"></i>
                        <strong>Financial & Payroll Pipeline:</strong> Automated invoice approvals and budget burn-down forecasts.
                      </li>
                      <li>
                        <i className="bi bi-check2-circle text-warning"></i>
                        <strong>Role-Based Access Control:</strong> SuperAdmin, PM, Member & Client portals with granular security.
                      </li>
                      <li>
                        <i className="bi bi-check2-circle text-warning"></i>
                        <strong>Offline Sync Engine:</strong> Changes made offline on mobile auto-resolve upon connection.
                      </li>
                    </ul>

                    <div className="console-cta-group">
                      <button
                        className="btn-console-primary"
                        onClick={() => setIsSimulatorOpen(true)}
                      >
                        <i className="bi bi-window-fullscreen"></i> Test Live Simulation
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* PLATFORM: iOS */}
        {activePlatform === "ios" && (
          <div className="omni-platform-view mobile-view">
            <div className="row align-items-center g-4">
              <div className="col-lg-6 text-center">
                {/* iPhone 16 Pro Mockup Shell */}
                <div className="iphone-frame">
                  <div className="iphone-island">
                    <div className="island-cam"></div>
                  </div>
                  <div className="iphone-screen">
                    <div className="ios-status-bar">
                      <span className="ios-time">9:41</span>
                      <div className="ios-icons">
                        <i className="bi bi-reception-4"></i>
                        <i className="bi bi-wifi"></i>
                        <i className="bi bi-battery-full"></i>
                      </div>
                    </div>

                    <div className="ios-app-header">
                      <div>
                        <span className="ios-welcome">Welcome back, Sarah</span>
                        <h4 className="ios-app-title">Team FlowState</h4>
                      </div>
                      <div className="ios-avatar">
                        <i className="bi bi-person-fill"></i>
                      </div>
                    </div>

                    {/* Attendance Pill */}
                    <div className="ios-attendance-card">
                      <div className="d-flex justify-content-between align-items-center">
                        <span className="ios-badge">
                          <i className="bi bi-geo-alt-fill"></i> Headquarters (Active)
                        </span>
                        <span className="ios-status-tag">Clocked In: 09:02 AM</span>
                      </div>
                      <div className="ios-avatars-row mt-2">
                        <span className="av-circle av1">Sarah</span>
                        <span className="av-circle av2">Alex</span>
                        <span className="av-circle av3">Mike</span>
                        <span className="av-circle av4">Zoe</span>
                        <span className="av-more">+18</span>
                      </div>
                    </div>

                    {/* Priority Task */}
                    <div className="ios-task-preview mt-3">
                      <div className="task-preview-header">
                        <span>Sprint Tasks (12 Due)</span>
                        <span className="text-warning">94% Done</span>
                      </div>
                      <div className="ios-task-item">
                        <div className="ios-check checked">✓</div>
                        <div className="ios-task-info">
                          <h6>Finalize Enterprise Architecture Audit</h6>
                          <p>Cloud Security &bull; High Priority</p>
                        </div>
                      </div>
                      <div className="ios-task-item">
                        <div className="ios-check"></div>
                        <div className="ios-task-info">
                          <h6>Approve Q4 Budget Allocation</h6>
                          <p>Finance &bull; Due 4:00 PM</p>
                        </div>
                      </div>
                    </div>

                    {/* iOS Bottom Navigation */}
                    <div className="ios-tab-bar">
                      <div className="ios-tab active">
                        <i className="bi bi-grid-fill"></i>
                        <span>Dashboard</span>
                      </div>
                      <div className="ios-tab">
                        <i className="bi bi-check2-square"></i>
                        <span>Tasks</span>
                      </div>
                      <div className="ios-tab">
                        <i className="bi bi-graph-up-arrow"></i>
                        <span>Analytics</span>
                      </div>
                      <div className="ios-tab">
                        <i className="bi bi-gear-fill"></i>
                        <span>Settings</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-lg-6">
                <div className="mobile-details-content">
                  <div className="platform-tag ios">
                    <i className="bi bi-apple"></i> iOS Native Mobile Build
                  </div>
                  <h3>Designed for Apple Ecosystem & iOS Guidelines</h3>
                  <p>
                    Engineered with React Native / Swift Native bridge, leveraging
                    Apple's Human Interface Guidelines. Delivers 120Hz ProMotion
                    fluid transitions, native FaceID authentication, Dynamic Island
                    live task activities, and push notification sync.
                  </p>

                  <div className="spec-grid">
                    <div className="spec-card">
                      <span className="spec-num">120 FPS</span>
                      <span className="spec-label">ProMotion Fluidity</span>
                    </div>
                    <div className="spec-card">
                      <span className="spec-num">&lt; 35ms</span>
                      <span className="spec-label">Biometric Auth Speed</span>
                    </div>
                    <div className="spec-card">
                      <span className="spec-num">Dynamic</span>
                      <span className="spec-label">Island Live Activities</span>
                    </div>
                    <div className="spec-card">
                      <span className="spec-num">CoreData</span>
                      <span className="spec-label">Instant Offline DB</span>
                    </div>
                  </div>

                  <div className="store-badges-row mt-4">
                    <div className="store-badge apple">
                      <i className="bi bi-apple"></i>
                      <div>
                        <span className="store-small">Available on</span>
                        <span className="store-name">Apple App Store</span>
                      </div>
                    </div>
                    <button
                      className="btn-open-preview"
                      onClick={() => setIsSimulatorOpen(true)}
                    >
                      <i className="bi bi-phone"></i> Run iOS Simulator
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* PLATFORM: ANDROID */}
        {activePlatform === "android" && (
          <div className="omni-platform-view mobile-view">
            <div className="row align-items-center g-4">
              <div className="col-lg-6 text-center">
                {/* Android Pixel 9 Pro Frame */}
                <div className="android-frame">
                  <div className="android-camera-dot"></div>
                  <div className="android-screen">
                    <div className="android-status-bar">
                      <span className="android-time">9:41</span>
                      <div className="android-icons">
                        <i className="bi bi-broadcast-pin"></i>
                        <i className="bi bi-reception-4"></i>
                        <i className="bi bi-wifi"></i>
                        <i className="bi bi-battery-charging"></i>
                      </div>
                    </div>

                    <div className="android-app-bar">
                      <div>
                        <span className="mat-badge">Material You 3.0</span>
                        <h5 className="mat-title">FlowState Enterprise</h5>
                      </div>
                      <div className="mat-action">
                        <i className="bi bi-search"></i>
                      </div>
                    </div>

                    <div className="android-kanban-card">
                      <div className="d-flex justify-content-between align-items-center mb-2">
                        <span className="mat-kanban-title">Sprint Velocity</span>
                        <span className="mat-points">104 pts / week</span>
                      </div>
                      <div className="mat-progress-bar">
                        <div className="mat-progress-fill" style={{ width: "86%" }}></div>
                      </div>
                      <div className="d-flex justify-content-between text-muted small mt-1">
                        <span>Sprint 24 Goal</span>
                        <span className="text-warning">86% Achieved</span>
                      </div>
                    </div>

                    <div className="android-workflow-list mt-3">
                      <div className="workflow-card">
                        <div className="wf-tag">Backlog &bull; #DEV-301</div>
                        <h6>Integrate Biometric Key Vault</h6>
                        <span className="wf-assignee">Assigned to: Alex M.</span>
                      </div>
                      <div className="workflow-card">
                        <div className="wf-tag">In Progress &bull; #API-112</div>
                        <h6>Deploy Regional Edge Replicas</h6>
                        <span className="wf-assignee">Assigned to: Sarah J.</span>
                      </div>
                    </div>

                    {/* Floating Action Button */}
                    <div className="android-fab">
                      <i className="bi bi-plus-lg"></i>
                    </div>

                    {/* Android Navigation Bar */}
                    <div className="android-nav-bar">
                      <div className="android-nav-pill active">
                        <i className="bi bi-speedometer2"></i>
                      </div>
                      <div className="android-nav-pill">
                        <i className="bi bi-folder2-open"></i>
                      </div>
                      <div className="android-nav-pill">
                        <i className="bi bi-person-lines-fill"></i>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-lg-6">
                <div className="mobile-details-content">
                  <div className="platform-tag android">
                    <i className="bi bi-android2"></i> Android Native Material 3
                  </div>
                  <h3>Built for Android 15 & Material Design 3</h3>
                  <p>
                    Engineered with Kotlin / React Native architecture, featuring
                    adaptive Material You theming that matches device wallpaper
                    colors, Android WorkManager for background sync, and Room SQLite
                    for ultra-resilient offline persistence.
                  </p>

                  <div className="spec-grid">
                    <div className="spec-card">
                      <span className="spec-num">Adaptive</span>
                      <span className="spec-label">Material You 3 Theming</span>
                    </div>
                    <div className="spec-card">
                      <span className="spec-num">WorkManager</span>
                      <span className="spec-label">Background Sync</span>
                    </div>
                    <div className="spec-card">
                      <span className="spec-num">Room SQLite</span>
                      <span className="spec-label">Zero-Latency Cache</span>
                    </div>
                    <div className="spec-card">
                      <span className="spec-num">FCM</span>
                      <span className="spec-label">Firebase Cloud Messaging</span>
                    </div>
                  </div>

                  <div className="store-badges-row mt-4">
                    <div className="store-badge google">
                      <i className="bi bi-google-play"></i>
                      <div>
                        <span className="store-small">Get it on</span>
                        <span className="store-name">Google Play</span>
                      </div>
                    </div>
                    <button
                      className="btn-open-preview"
                      onClick={() => setIsSimulatorOpen(true)}
                    >
                      <i className="bi bi-phone"></i> Run Android Simulator
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* PLATFORM: UNIFIED ARCHITECTURE */}
        {activePlatform === "ecosystem" && (
          <div className="omni-platform-view arch-view">
            <div className="row g-4">
              <div className="col-lg-4">
                <div className="arch-tier-card">
                  <div className="arch-icon web">
                    <i className="bi bi-globe2"></i>
                  </div>
                  <h4>Web Client Tier</h4>
                  <p>Next.js 15, React 19, TypeScript, TailwindCSS, Chart.js, GSAP</p>
                  <ul>
                    <li>Real-time multi-tenant dashboard</li>
                    <li>Granular RBAC permission gates</li>
                    <li>Export to PDF, CSV, Excel & QuickBooks</li>
                  </ul>
                </div>
              </div>

              <div className="col-lg-4">
                <div className="arch-tier-card highlighted">
                  <div className="arch-icon core">
                    <i className="bi bi-lightning-charge-fill"></i>
                  </div>
                  <h4>OmniSync Core Engine</h4>
                  <p>Node.js, Express, Socket.IO, Redis Cache, PostgreSQL</p>
                  <ul>
                    <li>Sub-50ms WebSocket Broadcasts</li>
                    <li>Conflict-Free Replicated Data (CRDTs)</li>
                    <li>End-to-End Encryption & Audit Logs</li>
                  </ul>
                </div>
              </div>

              <div className="col-lg-4">
                <div className="arch-tier-card">
                  <div className="arch-icon mobile">
                    <i className="bi bi-phone-fill"></i>
                  </div>
                  <h4>iOS & Android Client Tier</h4>
                  <p>React Native, Swift & Kotlin native modules, SQLite, Redux</p>
                  <ul>
                    <li>Biometric FaceID / Fingerprint lock</li>
                    <li>Background GPS attendance tracking</li>
                    <li>Push notifications via Apple APNs & FCM</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="arch-footer-banner mt-4 text-center">
              <span className="banner-txt">
                <i className="bi bi-check-all text-warning"></i> Tested across 15+ browser configurations and 30+ physical iOS and Android mobile device models.
              </span>
            </div>
          </div>
        )}
      </div>

      {/* ── Interactive Simulator Modal ── */}
      {isSimulatorOpen && (
        <ManagementSystemModal onClose={() => setIsSimulatorOpen(false)} />
      )}
    </div>
  );
};

export default FeaturedProjectShowcase;

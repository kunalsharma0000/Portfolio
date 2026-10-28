import React, { useState, useEffect } from "react";

const ManagementSystemModal = ({ onClose }) => {
  const [activeSimDevice, setActiveSimDevice] = useState("web"); // 'web' | 'ios' | 'android'
  const [isOffline, setIsOffline] = useState(false);
  const [faceIdUnlocked, setFaceIdUnlocked] = useState(true);
  const [dynamicIslandExpanded, setDynamicIslandExpanded] = useState(false);
  const [notificationToast, setNotificationToast] = useState(null);

  // Simulated task list
  const [tasks, setTasks] = useState([
    { id: 1, title: "Review Multi-Tenant Security Audits", priority: "High", done: true, tag: "Security" },
    { id: 2, title: "Sync iOS / Android Push Tokens (APNs & FCM)", priority: "Urgent", done: false, tag: "Mobile" },
    { id: 3, title: "Deploy Redis Cluster for WebSocket Broadcaster", priority: "Medium", done: false, tag: "DevOps" },
    { id: 4, title: "Approve Q4 Team Performance Bonuses", priority: "Normal", done: true, tag: "HR" },
  ]);

  // Attendance status
  const [clockedIn, setClockedIn] = useState(true);
  const [attendanceCount, setAttendanceCount] = useState(48);

  const toggleTask = (id) => {
    setTasks(prev =>
      prev.map(t => (t.id === id ? { ...t, done: !t.done } : t))
    );
    showToast("Task status updated & synced to all nodes!");
  };

  const handleClockToggle = () => {
    setClockedIn(!clockedIn);
    setAttendanceCount(prev => (clockedIn ? prev - 1 : prev + 1));
    showToast(clockedIn ? "Clocked OUT of headquarters." : "Clocked IN with GPS verification.");
  };

  const handleBroadcastPush = () => {
    showToast("🔔 Push Broadcast Sent to 4,280 active devices (iOS & Android)!");
    setDynamicIslandExpanded(true);
    setTimeout(() => setDynamicIslandExpanded(false), 3500);
  };

  const showToast = (msg) => {
    setNotificationToast(msg);
    setTimeout(() => {
      setNotificationToast(null);
    }, 3000);
  };

  // Close on ESC
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <div className="sim-modal-overlay" onClick={onClose}>
      <div className="sim-modal-container" onClick={(e) => e.stopPropagation()}>
        {/* Modal Topbar */}
        <div className="sim-modal-header">
          <div className="sim-header-title">
            <span className="live-dot-pulse"></span>
            <h5>OmniSync Live Multi-Platform Simulator</h5>
            <span className="sim-version-badge">Enterprise v3.4</span>
          </div>

          <div className="sim-platform-switcher">
            <button
              className={`sim-switch-btn ${activeSimDevice === "web" ? "active" : ""}`}
              onClick={() => setActiveSimDevice("web")}
            >
              <i className="bi bi-browser-chrome"></i> Web ERP
            </button>
            <button
              className={`sim-switch-btn ${activeSimDevice === "ios" ? "active" : ""}`}
              onClick={() => setActiveSimDevice("ios")}
            >
              <i className="bi bi-apple"></i> iOS App
            </button>
            <button
              className={`sim-switch-btn ${activeSimDevice === "android" ? "active" : ""}`}
              onClick={() => setActiveSimDevice("android")}
            >
              <i className="bi bi-android2"></i> Android App
            </button>
          </div>

          <button className="sim-close-btn" onClick={onClose} aria-label="Close modal">
            <i className="bi bi-x-lg"></i>
          </button>
        </div>

        {/* Real-time Toast alert */}
        {notificationToast && (
          <div className="sim-toast-banner">
            <i className="bi bi-broadcast"></i> {notificationToast}
          </div>
        )}

        {/* Modal Body */}
        <div className="sim-modal-body">
          {/* ────────────────── 1. WEB SIMULATION ────────────────── */}
          {activeSimDevice === "web" && (
            <div className="sim-web-view">
              <div className="sim-web-chrome-bar">
                <div className="dots">
                  <span className="dot d1"></span>
                  <span className="dot d2"></span>
                  <span className="dot d3"></span>
                </div>
                <div className="address-bar">
                  <i className="bi bi-shield-lock-fill text-success"></i> https://portal.omnisync.enterprise/live-admin
                </div>
                <div className="sim-quick-actions">
                  <button
                    className={`btn-sim-action ${isOffline ? "offline" : "online"}`}
                    onClick={() => {
                      setIsOffline(!isOffline);
                      showToast(isOffline ? "Reconnected: Synced pending changes!" : "Simulating Offline Mode (SQLite buffering active)");
                    }}
                  >
                    <i className={`bi bi-${isOffline ? "cloud-slash" : "cloud-check"}`}></i>
                    {isOffline ? "Offline Mode (Simulated)" : "Online (Live Sync)"}
                  </button>
                  <button className="btn-sim-action action-btn-accent" onClick={handleBroadcastPush}>
                    <i className="bi bi-send-fill"></i> Broadcast Push Notification
                  </button>
                </div>
              </div>

              {/* Web Dashboard Content */}
              <div className="sim-web-content">
                <div className="row g-3 mb-3">
                  <div className="col-md-3 col-6">
                    <div className="sim-stat-box">
                      <span className="stat-label">Active Headcount</span>
                      <div className="stat-number">{attendanceCount} / 50 Present</div>
                      <span className="stat-badge green">96% On-Site</span>
                    </div>
                  </div>
                  <div className="col-md-3 col-6">
                    <div className="sim-stat-box">
                      <span className="stat-label">Real-Time Sync Latency</span>
                      <div className="stat-number">{isOffline ? "Paused" : "28 ms"}</div>
                      <span className="stat-badge orange">{isOffline ? "Cached in SQLite" : "WebSocket Heartbeat"}</span>
                    </div>
                  </div>
                  <div className="col-md-3 col-6">
                    <div className="sim-stat-box">
                      <span className="stat-label">Pending Approvals</span>
                      <div className="stat-number">
                        {tasks.filter(t => !t.done).length} Tasks
                      </div>
                      <span className="stat-badge blue">Sprint Active</span>
                    </div>
                  </div>
                  <div className="col-md-3 col-6">
                    <div className="sim-stat-box">
                      <span className="stat-label">My Attendance</span>
                      <button
                        className={`btn-attendance-toggle ${clockedIn ? "clocked-in" : "clocked-out"}`}
                        onClick={handleClockToggle}
                      >
                        <i className={`bi bi-${clockedIn ? "check-circle-fill" : "box-arrow-in-right"}`}></i>
                        {clockedIn ? "Clocked In (09:02 AM)" : "Clock In Now"}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Interactive Task Management Table */}
                <div className="sim-interactive-card">
                  <div className="card-top-header">
                    <h6>
                      <i className="bi bi-list-check"></i> Live Interactive Task Synchronization (Tap checkboxes to test sync)
                    </h6>
                    <span className="text-muted small">Instant multi-device state dispatch</span>
                  </div>

                  <div className="sim-task-table">
                    {tasks.map((task) => (
                      <div
                        key={task.id}
                        className={`sim-task-row ${task.done ? "task-completed" : ""}`}
                        onClick={() => toggleTask(task.id)}
                      >
                        <input
                          type="checkbox"
                          checked={task.done}
                          onChange={() => toggleTask(task.id)}
                          className="sim-checkbox"
                        />
                        <div className="sim-task-details">
                          <span className="task-title">{task.title}</span>
                          <span className={`task-tag tag-${task.tag.toLowerCase()}`}>{task.tag}</span>
                        </div>
                        <span className={`priority-pill p-${task.priority.toLowerCase()}`}>
                          {task.priority}
                        </span>
                        <div className="sim-sync-status">
                          <i className="bi bi-cloud-check text-success"></i> Synced
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ────────────────── 2. iOS SIMULATION ────────────────── */}
          {activeSimDevice === "ios" && (
            <div className="sim-mobile-wrapper">
              <div className="sim-device-container">
                <div className="sim-iphone-shell">
                  {/* Dynamic Island */}
                  <div
                    className={`sim-dynamic-island ${dynamicIslandExpanded ? "expanded" : ""}`}
                    onClick={() => setDynamicIslandExpanded(!dynamicIslandExpanded)}
                    title="Click to toggle Dynamic Island"
                  >
                    {!dynamicIslandExpanded ? (
                      <div className="island-compact">
                        <span className="island-dot"></span>
                        <span className="island-text">FlowState Active</span>
                        <i className="bi bi-broadcast text-warning small ms-1"></i>
                      </div>
                    ) : (
                      <div className="island-full">
                        <div className="d-flex justify-content-between align-items-center">
                          <span>🔔 Sprint Update Received</span>
                          <span className="badge bg-warning text-dark">Just now</span>
                        </div>
                        <small className="text-muted">Task sync completed across Web, Android, iOS</small>
                      </div>
                    )}
                  </div>

                  {/* iOS Status */}
                  <div className="sim-ios-header">
                    <span>9:41</span>
                    <div className="sim-header-icons">
                      <i className="bi bi-reception-4"></i>
                      <i className="bi bi-wifi"></i>
                      <i className="bi bi-battery-full"></i>
                    </div>
                  </div>

                  {/* iOS App UI */}
                  <div className="sim-ios-body">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <div>
                        <span className="sim-label-muted">iOS Enterprise</span>
                        <h5 className="mb-0 text-white font-weight-bold">FlowState Mobile</h5>
                      </div>
                      <button
                        className="btn-faceid"
                        onClick={() => {
                          setFaceIdUnlocked(!faceIdUnlocked);
                          showToast(faceIdUnlocked ? "Biometric Locked" : "FaceID Verified (32ms)");
                        }}
                      >
                        <i className={`bi bi-${faceIdUnlocked ? "unlock-fill text-warning" : "lock-fill text-danger"}`}></i>
                        {faceIdUnlocked ? "FaceID Active" : "Locked"}
                      </button>
                    </div>

                    {/* Clock In Card */}
                    <div className="sim-mobile-card mb-3">
                      <div className="d-flex justify-content-between align-items-center">
                        <span className="badge bg-dark border border-warning text-warning">
                          <i className="bi bi-geo-alt"></i> HQ Beacon Detected
                        </span>
                        <span className="small text-muted">{clockedIn ? "Clocked IN" : "Clocked OUT"}</span>
                      </div>
                      <button
                        className="btn-sim-clock-action mt-2 w-100"
                        onClick={handleClockToggle}
                      >
                        {clockedIn ? "Clock Out (End Shift)" : "Clock In with FaceID"}
                      </button>
                    </div>

                    {/* iOS Tasks list */}
                    <div className="sim-mobile-card">
                      <div className="d-flex justify-content-between mb-2">
                        <strong className="text-white">Active Tasks</strong>
                        <span className="text-warning small">Tap to Complete</span>
                      </div>
                      {tasks.map((t) => (
                        <div
                          key={t.id}
                          className="sim-mobile-task-item"
                          onClick={() => toggleTask(t.id)}
                        >
                          <div className={`ios-sim-checkbox ${t.done ? "checked" : ""}`}>
                            {t.done && "✓"}
                          </div>
                          <div className="sim-m-text">
                            <span className={t.done ? "text-decoration-line-through text-muted" : "text-white"}>
                              {t.title}
                            </span>
                            <span className="small text-warning d-block">{t.priority} priority</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* iOS Tab bar */}
                  <div className="sim-ios-nav">
                    <div className="nav-item active">
                      <i className="bi bi-grid-1x2-fill"></i>
                      <span>Home</span>
                    </div>
                    <div className="nav-item">
                      <i className="bi bi-check2-circle"></i>
                      <span>Tasks</span>
                    </div>
                    <div className="nav-item">
                      <i className="bi bi-graph-up"></i>
                      <span>Stats</span>
                    </div>
                    <div className="nav-item">
                      <i className="bi bi-person"></i>
                      <span>Profile</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Instructions Panel */}
              <div className="sim-instructions-card">
                <h5>
                  <i className="bi bi-apple"></i> iOS Simulator Instructions
                </h5>
                <ul>
                  <li>Click on the <strong>Dynamic Island</strong> pill to expand and collapse simulated iOS live activities!</li>
                  <li>Click <strong>FaceID</strong> to test biometric authentication gating.</li>
                  <li>Tap any task checkbox to verify sub-50ms synchronized state update.</li>
                  <li>Supports iOS 18+, Apple Watch Companion & Siri Shortcuts integration.</li>
                </ul>
              </div>
            </div>
          )}

          {/* ────────────────── 3. ANDROID SIMULATION ────────────────── */}
          {activeSimDevice === "android" && (
            <div className="sim-mobile-wrapper">
              <div className="sim-device-container">
                <div className="sim-android-shell">
                  {/* Punch Hole Camera */}
                  <div className="android-punch-hole"></div>

                  {/* Android Status */}
                  <div className="sim-android-status">
                    <span>9:41</span>
                    <div className="sim-header-icons">
                      <i className="bi bi-broadcast"></i>
                      <i className="bi bi-wifi"></i>
                      <i className="bi bi-battery-charging"></i>
                    </div>
                  </div>

                  {/* Android App UI */}
                  <div className="sim-android-body">
                    <div className="mat-header mb-3">
                      <span className="mat-chip">Material You 3</span>
                      <h5 className="text-white mt-1">FlowState Enterprise</h5>
                    </div>

                    {/* Offline / Online Toggle */}
                    <div className="mat-sync-banner mb-3">
                      <div>
                        <strong>{isOffline ? "SQLite Offline Mode" : "Google Cloud Synced"}</strong>
                        <p className="mb-0 small text-muted">
                          {isOffline ? "Changes stored locally in Room DB" : "Real-time WebSocket active"}
                        </p>
                      </div>
                      <button
                        className="btn btn-sm btn-outline-warning"
                        onClick={() => {
                          setIsOffline(!isOffline);
                          showToast(isOffline ? "Android reconnected: Pushed to Cloud!" : "Android in Offline Flight Mode");
                        }}
                      >
                        {isOffline ? "Go Online" : "Go Offline"}
                      </button>
                    </div>

                    {/* Android Kanban Tasks */}
                    <div className="mat-card">
                      <div className="d-flex justify-content-between mb-2">
                        <span className="text-white font-weight-bold">Workflow Items</span>
                        <span className="text-warning small">{tasks.filter(t => !t.done).length} Remaining</span>
                      </div>
                      {tasks.map((t) => (
                        <div
                          key={t.id}
                          className="mat-task-row"
                          onClick={() => toggleTask(t.id)}
                        >
                          <input
                            type="checkbox"
                            checked={t.done}
                            onChange={() => toggleTask(t.id)}
                            className="mat-check"
                          />
                          <div className="ms-2">
                            <span className={t.done ? "text-decoration-line-through text-muted small" : "text-white small"}>
                              {t.title}
                            </span>
                            <span className="d-block text-warning small">{t.tag}</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Material Floating Action Button */}
                    <button
                      className="mat-fab-button"
                      onClick={() => {
                        const newTask = {
                          id: Date.now(),
                          title: `Quick Task #${tasks.length + 1} from Android`,
                          priority: "Normal",
                          done: false,
                          tag: "Mobile",
                        };
                        setTasks([newTask, ...tasks]);
                        showToast("Created new task from Android Material FAB!");
                      }}
                      title="Add task via Material FAB"
                    >
                      <i className="bi bi-plus-lg"></i>
                    </button>
                  </div>

                  {/* Android Navigation Bar */}
                  <div className="sim-android-nav">
                    <div className="nav-bar-pill"></div>
                  </div>
                </div>
              </div>

              {/* Instructions Panel */}
              <div className="sim-instructions-card">
                <h5>
                  <i className="bi bi-android2"></i> Android Material 3 Instructions
                </h5>
                <ul>
                  <li>Click the <strong>Material FAB (+)</strong> button to dynamically inject tasks directly from the simulated mobile app!</li>
                  <li>Click <strong>Go Offline</strong> to test offline data persistence via Android Room SQLite and background WorkManager.</li>
                  <li>Supports Android 15, dynamic Material You color extraction & Wear OS companions.</li>
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="sim-modal-footer">
          <div className="footer-tech-stack">
            <span>Stack:</span>
            <span className="tech-tag">React 19</span>
            <span className="tech-tag">React Native</span>
            <span className="tech-tag">Swift & Kotlin</span>
            <span className="tech-tag">Node.js</span>
            <span className="tech-tag">PostgreSQL</span>
            <span className="tech-tag">Redis</span>
            <span className="tech-tag">WebSockets</span>
          </div>
          <div>
            <button className="btn-close-modal" onClick={onClose}>
              Close Simulator
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManagementSystemModal;

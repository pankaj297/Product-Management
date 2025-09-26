import React, { useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { AuthContext } from "../contexts/AuthContext";
import styles from "../styles/Profile.module.css";
import { getTasksByUser } from "../services/task";
import { getCategories } from "../services/category";

const Profile = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("overview");
  const [stats, setStats] = useState({
    totalTasks: 0,
    completedTasks: 0,
    pendingTasks: 0,
    categories: 0,
  });
  const [recentActivity, setRecentActivity] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("darkMode") === "true";
  });
  const [editMode, setEditMode] = useState(false);
  const [editForm, setEditForm] = useState({
    name: "",
    email: "",
  });

  // Fetch user's tasks and categories
  useEffect(() => {
    if (user) {
      loadUserData();
      setEditForm({
        name: user.name || "",
        email: user.email || "",
      });
    }
  }, [user]);

  // Apply dark mode
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  const loadUserData = async () => {
    try {
      // Fetch tasks
      const tasksRes = await getTasksByUser(user.id);
      const userTasks = tasksRes.data || [];
      setTasks(userTasks);

      // Fetch categories
      const categoriesRes = await getCategories();
      const userCategories = categoriesRes.data || [];
      setCategories(userCategories);

      // Calculate stats
      const completedTasks = userTasks.filter((task) => task.completed).length;
      const pendingTasks = userTasks.filter((task) => !task.completed).length;

      setStats({
        totalTasks: userTasks.length,
        completedTasks: completedTasks,
        pendingTasks: pendingTasks,
        categories: userCategories.length,
      });

      // Generate recent activity from tasks
      const activity = userTasks
        .sort(
          (a, b) =>
            new Date(b.updatedAt || b.createdAt) -
            new Date(a.updatedAt || a.createdAt)
        )
        .slice(0, 4)
        .map((task) => ({
          type: task.completed ? "completed" : "created",
          task: task.title || task.tasksName || "Untitled Task",
          time: formatTime(task.updatedAt || task.createdAt),
        }));

      setRecentActivity(activity);
    } catch (error) {
      console.error("Error loading user data:", error);
    }
  };

  const formatTime = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));

    if (diffInHours < 1) {
      return "Just now";
    } else if (diffInHours < 24) {
      return `${diffInHours} hour${diffInHours > 1 ? "s" : ""} ago`;
    } else {
      const diffInDays = Math.floor(diffInHours / 24);
      return `${diffInDays} day${diffInDays > 1 ? "s" : ""} ago`;
    }
  };

  const getInitials = (name) => {
    if (!name) return "U";
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  const getJoinDate = () => {
    if (user && user.createdAt) {
      return new Date(user.createdAt).getFullYear();
    }
    return new Date().getFullYear();
  };

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      logout();
      navigate("/login");
    }
  };

  const handleEditProfile = () => {
    setEditMode(true);
  };

  const handleCancelEdit = () => {
    setEditMode(false);
    setEditForm({
      name: user.name || "",
      email: user.email || "",
    });
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
  
    try {
      // await updateUserProfile(user.id, editForm);
      alert("Profile updated successfully!");
      setEditMode(false);
      // Refresh user data
      loadUserData();
    } catch (error) {
      console.error("Error updating profile:", error);
      alert("Failed to update profile");
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  if (!user) {
    return (
      <div className={styles.loginPrompt}>
        <div className={styles.loginMessage}>
          <h2>Please Login</h2>
          <p>You need to be logged in to view your profile</p>
          <button
            className={styles.loginButton}
            onClick={() => navigate("/login")}
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <div className={styles.container}>
        {/* Back Button */}
        <button
          className={styles.backButton}
          onClick={() => navigate("/dashboard")}
        >
          <span className={styles.backIcon}>←</span>
          Back to Dashboard
        </button>

        <div className={styles.profileContainer}>
          {/* Profile Header */}
          <div className={styles.profileHeader}>
            <div className={styles.banner}>
              <img
                src="./images/profilebackground1.jpg"
                alt="Profile banner"
                className={styles.bannerImage}
              />
              <div className={styles.bannerOverlay}></div>
            </div>

            <div className={styles.profileInfo}>
              <div className={styles.avatarContainer}>
                <div className={styles.avatarWrapper}>
                  <img
                    src={
                      user.imagePath
                        ? `http://localhost:8080/image/${user.imagePath}`
                        : "/images/default-avatar.png"
                    }
                    alt="Profile"
                    className={styles.avatar}
                    onError={(e) => {
                      e.target.style.display = "none";
                      e.target.nextSibling.style.display = "flex";
                    }}
                  />
                  <div className={styles.avatarFallback}>
                    {getInitials(user.name)}
                  </div>
                </div>
                <div className={styles.verifiedBadge} title="Verified User">
                  ✓
                </div>
              </div>

              <div className={styles.userDetails}>
                {editMode ? (
                  <form
                    onSubmit={handleSaveProfile}
                    className={styles.editForm}
                  >
                    <input
                      type="text"
                      name="name"
                      value={editForm.name}
                      onChange={handleInputChange}
                      className={styles.editInput}
                      required
                    />
                    <input
                      type="email"
                      name="email"
                      value={editForm.email}
                      onChange={handleInputChange}
                      className={styles.editInput}
                      required
                    />
                    <div className={styles.editActions}>
                      <button type="submit" className={styles.saveButton}>
                        Save
                      </button>
                      <button
                        type="button"
                        onClick={handleCancelEdit}
                        className={styles.cancelButton}
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                ) : (
                  <>
                    <h1 className={styles.userName}>{user.name}</h1>
                    <p className={styles.userEmail}>{user.email}</p>
                    <div className={styles.userStats}>
                      <span className={styles.stat}>
                        <strong>{stats.totalTasks}</strong> Tasks
                      </span>
                      <span className={styles.stat}>
                        <strong>{stats.completedTasks}</strong> Completed
                      </span>
                      <span className={styles.stat}>
                        <strong>{getJoinDate()}</strong> Joined
                      </span>
                    </div>
                  </>
                )}
              </div>

              {!editMode && (
                <button
                  className={styles.editButton}
                  onClick={handleEditProfile}
                >
                  <span className={styles.editIcon}>✏️</span>
                  Edit Profile
                </button>
              )}
            </div>
          </div>

          {/* Profile Content */}
          <div className={styles.profileContent}>
            <div className={styles.tabNavigation}>
              <button
                className={`${styles.tab} ${
                  activeTab === "overview" ? styles.activeTab : ""
                }`}
                onClick={() => setActiveTab("overview")}
              >
                Overview
              </button>
              <button
                className={`${styles.tab} ${
                  activeTab === "activity" ? styles.activeTab : ""
                }`}
                onClick={() => setActiveTab("activity")}
              >
                Recent Activity
              </button>
              <button
                className={`${styles.tab} ${
                  activeTab === "settings" ? styles.activeTab : ""
                }`}
                onClick={() => setActiveTab("settings")}
              >
                Settings
              </button>
            </div>

            <div className={styles.tabContent}>
              {activeTab === "overview" && (
                <div className={styles.overview}>
                  <div className={styles.statsGrid}>
                    <div className={styles.statCard}>
                      <div className={styles.statIcon}>📊</div>
                      <div className={styles.statInfo}>
                        <h3>{stats.totalTasks}</h3>
                        <p>Total Tasks</p>
                      </div>
                    </div>
                    <div className={styles.statCard}>
                      <div className={styles.statIcon}>✅</div>
                      <div className={styles.statInfo}>
                        <h3>{stats.completedTasks}</h3>
                        <p>Completed</p>
                      </div>
                    </div>
                    <div className={styles.statCard}>
                      <div className={styles.statIcon}>⏳</div>
                      <div className={styles.statInfo}>
                        <h3>{stats.pendingTasks}</h3>
                        <p>Pending</p>
                      </div>
                    </div>
                    <div className={styles.statCard}>
                      <div className={styles.statIcon}>📁</div>
                      <div className={styles.statInfo}>
                        <h3>{stats.categories}</h3>
                        <p>Categories</p>
                      </div>
                    </div>
                  </div>

                  <div className={styles.progressSection}>
                    <h3>Completion Rate</h3>
                    <div className={styles.progressBar}>
                      <div
                        className={styles.progressFill}
                        style={{
                          width: `${
                            stats.totalTasks > 0
                              ? (stats.completedTasks / stats.totalTasks) * 100
                              : 0
                          }%`,
                        }}
                      ></div>
                    </div>
                    <span className={styles.progressText}>
                      {stats.totalTasks > 0
                        ? Math.round(
                            (stats.completedTasks / stats.totalTasks) * 100
                          )
                        : 0}
                      % Complete
                    </span>
                  </div>
                </div>
              )}

              {activeTab === "activity" && (
                <div className={styles.activity}>
                  <h3>Recent Activity</h3>
                  <div className={styles.activityList}>
                    {recentActivity.length > 0 ? (
                      recentActivity.map((activity, index) => (
                        <div key={index} className={styles.activityItem}>
                          <div className={styles.activityIcon}>
                            {activity.type === "completed" ? "✅" : "🆕"}
                          </div>
                          <div className={styles.activityDetails}>
                            <p>{activity.task}</p>
                            <span className={styles.activityTime}>
                              {activity.time}
                            </span>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className={styles.noActivity}>No recent activity</p>
                    )}
                  </div>
                </div>
              )}

              {activeTab === "settings" && (
                <div className={styles.settings}>
                  <h3>Account Settings</h3>
                  <div className={styles.settingsList}>
                    <div className={styles.settingItem}>
                      <span>Dark Mode</span>
                      <label className={styles.toggle}>
                        <input
                          type="checkbox"
                          checked={darkMode}
                          onChange={(e) => setDarkMode(e.target.checked)}
                        />
                        <span className={styles.slider}></span>
                      </label>
                    </div>
                    <div className={styles.settingItem}>
                      <span>Email Notifications</span>
                      <label className={styles.toggle}>
                        <input type="checkbox" defaultChecked />
                        <span className={styles.slider}></span>
                      </label>
                    </div>
                    <div className={styles.settingItem}>
                      <span>Logout</span>
                      <button
                        className={styles.logoutButton}
                        onClick={handleLogout}
                      >
                        Logout📤
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Profile;

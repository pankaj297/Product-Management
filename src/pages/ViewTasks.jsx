import React, { useContext, useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import styles from "../styles/ViewTasks.module.css";

import {
  getTasksByUser,
  getTasksByCategoryName,
  getTasksByUserAndCategory,
  updateTask,
  deleteTask,
} from "../services/task";
import TaskCard from "../components/TaskCard";
import { AuthContext } from "../contexts/AuthContext";

const ViewTasks = () => {
  const [search] = useSearchParams();
  const categoryId = search.get("categoryId");
  const searchCategoryName = search.get("categoryName");
  const { user } = useContext(AuthContext);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const load = async () => {
    if (!user) return;

    try {
      setLoading(true);
      let items = [];

    
      if (categoryId && user.id) {
        try {
          const res = await getTasksByUserAndCategory(user.id, categoryId);
          items = res.data || [];
        } catch (error) {
          console.warn("Failed to fetch by user and category, falling back...");
        }
      }

      if (items.length === 0 && user.id) {
        const res = await getTasksByUser(user.id);
        items = res.data || [];

        // Filter by category if categoryId is provided
        if (categoryId) {
          items = items.filter((task) => {
            const taskCategory = task.category || task.Category || task.cat;
            return (
              taskCategory && String(taskCategory.id) === String(categoryId)
            );
          });
        }
      }

      setTasks(items);
    } catch (err) {
      console.error("Error loading tasks:", err);
      setTasks([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [categoryId, searchCategoryName, user]);

  const categoryName =
    searchCategoryName || tasks[0]?.category?.name || "All Tasks";

  const onToggle = async (task) => {
    if (!user) return;

    const updated = {
      ...task,
      completed: !task.completed,
      title: task.title || task.tasksName || task.tasks_name,
      description: task.description || task.desc || "",
      userId: user.id,
    };

    try {
      await updateTask(updated);
      load();
    } catch (err) {
      console.error(err);
      alert("Update failed");
    }
  };

  const onDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;
    try {
      await deleteTask(id);
      load();
    } catch (err) {
      console.error(err);
      alert("Delete failed");
    }
  };

  const onEdit = (task) => {
    navigate(
      `/update-task?taskId=${task.id || task.taskId}&title=${encodeURIComponent(
        task.title || task.tasksName || ""
      )}&description=${encodeURIComponent(
        task.description || ""
      )}&categoryId=${categoryId}&categoryName=${encodeURIComponent(
        categoryName
      )}`
    );
  };

  const navigateToAddTask = () => {
    if (categoryId && categoryName) {
      navigate(
        `/add-task?categoryId=${categoryId}&categoryName=${encodeURIComponent(
          categoryName
        )}`
      );
    } else {
      navigate("/add-task");
    }
  };

  if (loading) {
    return (
      <div className={styles.loadingContainer}>
        <div className={styles.spinner}></div>
        <p>Loading tasks...</p>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.headerContent}>
          {/* Back to Dashboard button */}
          <button
            className={styles.backButton}
            onClick={() => navigate("/dashboard")} 
          >
            <span className={styles.backIcon}>←</span>
            Back to Dashboard
          </button>
          <div className={styles.titleSection}>
            <h1 className={styles.title}>My Tasks</h1>
            <p className={styles.subtitle}>in "{categoryName}"</p>
            <div className={styles.taskCount}>
              {tasks.length} task{tasks.length !== 1 ? "s" : ""}
            </div>
          </div>
        </div>
      </div>

      <div className={styles.content}>
        {tasks.length === 0 ? (
          <div className={styles.emptyState}>
            <div className={styles.emptyIcon}>📝</div>
            <h3>No tasks found</h3>
            <p>Get started by creating a new task in this category</p>
            {/* Fixed: Create Your First Task button */}
            <button
              className={styles.createButton}
              onClick={navigateToAddTask} // Use the fixed function
            >
              Create Your First Task
            </button>
          </div>
        ) : (
          <div className={styles.grid}>
            {tasks.map((task) => {
              const id = task.id || task.taskId;
              return (
                <TaskCard
                  key={id}
                  task={{ ...task, id }}
                  onToggleComplete={onToggle}
                  onDelete={onDelete}
                  onEdit={() => onEdit(task)}
                />
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default ViewTasks;

import React from "react";
import styles from "./TaskCard.module.css";

const TaskCard = ({ task, onToggleComplete, onDelete, onEdit }) => {
  return (
    <div className={`${styles.card} ${task.completed ? styles.completed : ""}`}>
      {/* Header with status indicator */}
      <div className={styles.header}>
        <div className={styles.statusIndicator}></div>
        <div className={styles.titleSection}>
          <h3 className={styles.title}>
            {task.title || task.tasksName || task.tasks_name}
          </h3>
          <span className={styles.date}>
            {task.createdAt
              ? new Date(task.createdAt).toLocaleDateString()
              : ""}
          </span>
        </div>
        <div className={styles.checkboxContainer}>
          <label className={styles.checkboxLabel}>
            <input
              type="checkbox"
              checked={!!task.completed}
              onChange={() => onToggleComplete(task)}
              className={styles.checkbox}
            />
            <span className={styles.checkmark}></span>
            <span className={styles.checkboxText}>
              {task.completed ? "Completed" : "Mark Complete"}
            </span>
          </label>
        </div>
      </div>

      {/* Description */}
      {task.description && (
        <div className={styles.description}>
          <p>{task.description}</p>
        </div>
      )}

      {/* Action buttons */}
      <div className={styles.actions}>
        <button
          className={`${styles.btn} ${styles.editBtn}`}
          onClick={() => onEdit(task)}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path
              d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"
              stroke="currentColor"
              strokeWidth="2"
            />
            <path
              d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"
              stroke="currentColor"
              strokeWidth="2"
            />
          </svg>
          Edit
        </button>
        <button
          className={`${styles.btn} ${styles.deleteBtn}`}
          onClick={() => onDelete(task.id)}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M3 6h18" stroke="currentColor" strokeWidth="2" />
            <path
              d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"
              stroke="currentColor"
              strokeWidth="2"
            />
            <path d="M10 11v6" stroke="currentColor" strokeWidth="2" />
            <path d="M14 11v6" stroke="currentColor" strokeWidth="2" />
          </svg>
          Delete
        </button>
      </div>

      {/* Completed badge */}
      {task.completed && (
        <div className={styles.completedBadge}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path
              d="M20 6L9 17l-5-5"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Completed
        </div>
      )}
    </div>
  );
};

export default TaskCard;

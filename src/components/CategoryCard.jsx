import React from "react";
import { Link } from "react-router-dom";
import styles from "./CategoryCard.module.css";

const CategoryCard = ({ category, onDelete }) => {
  return (
    <div className={styles.card}>
      <div className={styles.icon}>{category.name.charAt(0)}</div>
      <div className={styles.content}>
        <h3 className={styles.title}>{category.name}</h3>
        <div className={styles.actions}>
          {/* <Link
            to={`/add-task?categoryId=${
              category.id
            }&categoryName=${encodeURIComponent(category.name)}`}
            className={`${styles.btn} ${styles.btnPrimary}`}
          >
            Add Task
          </Link> */}
          <Link
            to={`/add-task?categoryId=${
              category.id
            }&categoryName=${encodeURIComponent(category.name)}`}
            className={`${styles.btn} ${styles.btnPrimary}`}
          >
            Add Task
          </Link>
          <Link
            to={`/view-tasks?categoryId=${
              category.id
            }&categoryName=${encodeURIComponent(category.name)}`}
            className={`${styles.btn} ${styles.btnOutline}`}
          >
            View Tasks
          </Link>
          <button
            className={`${styles.btn} ${styles.btnDanger}`}
            onClick={() => onDelete(category.id)}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default CategoryCard;
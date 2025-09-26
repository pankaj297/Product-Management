import React, { useContext, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";
import { updateTask } from "../services/task";
import styles from "../styles/Update.module.css"; // ✅ CSS Module import

const UpdateTask = () => {
  const { user } = useContext(AuthContext);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  // URL params
  const taskId = searchParams.get("taskId");
  const categoryId = searchParams.get("categoryId");
  const categoryName = searchParams.get("categoryName"); // ✅ include categoryName

  const [title, setTitle] = useState(searchParams.get("title") || "");
  const [description, setDescription] = useState(
    searchParams.get("description") || ""
  );

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await updateTask({
        id: taskId,
        title: title.trim(),
        description: description.trim(),
        userId: user.id,
        categoryId: categoryId,
      });

      // ✅ Navigate back with categoryId & categoryName
      navigate(
        `/view-tasks?categoryId=${categoryId}&categoryName=${encodeURIComponent(
          categoryName || ""
        )}`
      );
    } catch (error) {
      console.error("❌ Error updating task", error);
      alert("Failed to update task. Please try again.");
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h2 className={styles.title}>✏️ Update Task</h2>
        <form onSubmit={handleUpdate} className={styles.form}>
          <label className={styles.label}>Title</label>
          <input
            type="text"
            value={title}
            maxLength={100}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter task title"
            required
            className={styles.input}
          />
          <label className={styles.label}>Description</label>
          <textarea
            value={description}
            maxLength={500}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter task description"
            required
            className={styles.textarea}
          />
          <div className={styles.buttons}>
            <button type="submit" className={`${styles.btn} ${styles.btnSave}`}>
              ✅ Save Changes
            </button>
            <button
              type="button"
              onClick={() =>
                navigate(
                  `/view-tasks?categoryId=${categoryId}&categoryName=${encodeURIComponent(
                    categoryName || ""
                  )}`
                )
              }
              className={`${styles.btn} ${styles.btnCancel}`}
            >
              ❌ Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateTask;

import React, { useContext, useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { addTask } from "../services/task";
import { AuthContext } from "../contexts/AuthContext";
import styles from "../styles/AddTask.module.css";

const AddTask = () => {
  const [search] = useSearchParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  const categoryId = search.get("categoryId");
  const categoryName = search.get("categoryName");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  // Validate categoryId on component load
  useEffect(() => {
    if (!categoryId || categoryId === "null") {
      setError("Category ID is missing. Please go back and select a category.");
    }
  }, [categoryId]);

  const submit = async (e) => {
    e.preventDefault();

    if (!user) return alert("Login required");
    if (!categoryId || categoryId === "null") {
      alert("Please select a category first");
      return;
    }

    const payload = {
      title,
      description,
      tasksName: title,
    };

    try {
      await addTask(user.id, categoryId, payload);
      alert("Task added successfully ✅");
      navigate(
        `/view-tasks?categoryId=${categoryId}&categoryName=${encodeURIComponent(
          categoryName
        )}`
      );
    } catch (err) {
      console.error(err);
      alert("Failed to add task ❌");
    }
  };

  const cancel = () => {
    if (categoryId && categoryId !== "null") {
      navigate(
        `/view-tasks?categoryId=${categoryId}&categoryName=${encodeURIComponent(
          categoryName
        )}`
      );
    } else {
      navigate("/dashboard");
    }
  };

  if (error) {
    return (
      <div className={styles.wrapper}>
        <div className={styles.card}>
          <div className={styles.error}>
            <h3>Error</h3>
            <p>{error}</p>
            <button
              onClick={() => navigate("/dashboard")}
              className={styles.btn}
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>
        <h2 className={styles.title}>Add Task in {categoryName}</h2>
        <form onSubmit={submit} className={styles.form}>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Task title"
            className={styles.input}
            required
          />
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Description (optional)"
            className={styles.textarea}
          />
          <div className={styles.buttons}>
            <button
              className={`${styles.btn} ${styles.submitBtn}`}
              type="submit"
            >
              ➕ Add Task
            </button>
            <button
              type="button"
              className={`${styles.btn} ${styles.cancelBtn}`}
              onClick={cancel}
            >
              ❌ Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddTask;

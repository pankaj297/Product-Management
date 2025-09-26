import React, { useContext, useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import CategoryCard from "../components/CategoryCard";
import {
  getCategories,
  addCategory,
  deleteCategory,
} from "../services/category";
import { AuthContext } from "../contexts/AuthContext";
import styles from "../styles/Dashboard.module.css"; // ✅ CSS Module import
import { getTasksByUser } from "../services/task";
// import { getCategories } from "../services/category";

const Dashboard = () => {

  const [showForm, setShowForm] = useState(false);
  const [newCategory, setNewCategory] = useState("");
  const { user } = useContext(AuthContext); // Load categories
  const [tasks, setTasks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);

   const loadUserTasks = async (userId) => {
     try {
       const res = await getTasksByUser(userId);
       setTasks(res.data || []);
     } catch (error) {
       console.error("Error loading tasks:", error);
     }
  };
  
  const loadUserCategories = async () => {
    try {
      const res = await getCategories();
      setCategories(res.data);
    } catch (err) {
      console.error("Error fetching categories:", err);
    }
  };

 useEffect(() => {
   if (user) {
     loadUserTasks(user.id);
     loadUserCategories();
   }
 }, [user]);
  
    if (loading) {
      return <div>Loading...</div>;
    }



  const handleAddCategory = async (e) => {
    e.preventDefault();
    if (!newCategory.trim()) return alert("Enter category name");
    try {
      const res = await addCategory({ name: newCategory.trim() });
      setCategories((prev) => [...prev, res.data]); // update UI immediately
      setNewCategory("");
      setShowForm(false);
    } catch (err) {
      console.error("Error adding category:", err);
      alert("Failed to add category");
    }
  }; // Handle category deletion

  const handleDeleteCategory = async (id) => {
    if (window.confirm("Are you sure you want to delete this category?")) {
      try {
        await deleteCategory(id); // Filter out the deleted category from the state
        setCategories((prev) =>
          prev.filter((cat) => (cat.id ?? cat.catId) !== id)
        );
      } catch (err) {
        console.error("Error deleting category:", err);
        alert("Failed to delete category");
      }
    }
  };

  return (
    <>
      <Navbar />
      <main className={styles.wrapper}>
        {/* Header Section */}
        <header className={styles.header}>
          <div className={styles.headerContent}>
            <img
              src="/images/dashboard.png"
              alt="Dashboard Banner"
              className={styles.banner}
            />
            <div className={styles.headerText}>
              <h2 className={styles.title}>
                Welcome, <span>{user?.name}</span>
              </h2>
              <p className={styles.subtitle}>
                Select a category to add or view your tasks
              </p>
            </div>
          </div>
          {/* Add Category Button */}
          <button className={styles.addBtn} onClick={() => setShowForm(true)}>
            + Add Category
          </button>
        </header>
        {/* Add Category Form (Modal style) */}
        {showForm && (
          <div className={styles.modal}>
            <form className={styles.form} onSubmit={handleAddCategory}>
              <h3>Add New Category</h3>
              <input
                type="text"
                placeholder="Category name"
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                required
              />
              <div className={styles.formActions}>
                <button type="submit" className={styles.formSubmit}>
                  Add
                </button>
                <button
                  type="button"
                  className={styles.formCancel}
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}
        {/* Categories Grid */}
        <section className={styles.categoriesSection}>
          <div className={styles.categoriesGrid}>
            {categories.length > 0 ? (
              categories.map((cat) => (
                <CategoryCard
                  key={cat.id || cat.catId}
                  category={{
                    id: cat.id ?? cat.catId,
                    name: cat.name,
                  }}
                  onDelete={handleDeleteCategory} // Pass the delete handler
                />
              ))
            ) : (
              <p className={styles.noCategories}>No categories available</p>
            )}
          </div>
        </section>
      </main>
    </>
  );
};

export default Dashboard;

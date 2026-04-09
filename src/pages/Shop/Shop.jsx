import React, { useState } from 'react';
import styles from './shop.module.css';
import Products from "../../../data/products.json"

const Shop = () => {

  const [Count, setCount] = useState(0)
  const [InpValue, setInpValue] = useState("")
  const [Category, setCategory] = useState("")

  return (
    <div className={styles.appContainer}>
      <header className={styles.header}>
        <div className={styles.container}>
          <div className={styles.nav}>
            <div className={styles.logo}>{localStorage.getItem("Fullname")}</div>

            <div className={styles.searchBar}>
              <span className={styles.searchIcon}>🔍</span>
              <input
                type="search"
                placeholder="Search products..."
                className={styles.searchInput} 
                onChange={(e) => {
                  setInpValue(e.target.value)
                }}
                />
            </div>

            <div className={styles.navActions}>
              <button className={styles.iconBtn}>
                <span className={styles.cartIcon}>🛒</span>
                <span className={styles.badge}>{localStorage.getItem("Count")}</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className={styles.container}>
        <section className={styles.filterSection}>
          <button className={styles.filterTab} onClick={() => {
            setCategory("All")
          }}>All Products</button>
          <button className={styles.filterTab} onClick={() => {
            setCategory("Lifestyle")
          }}>Lifestyle</button>
          <button className={styles.filterTab} onClick={() => {
            setCategory("Tech")
          }}>Tech</button>
          <button className={styles.filterTab} onClick={() => {
            setCategory("Minimal")
          }}>Minimal</button>
          <button className={styles.filterTab} onClick={() => {
            setCategory("Accessories")
          }}>Accessories</button>
        </section>

        <section className={styles.productGrid}>
          {Products.filter(item => item.name.toLowerCase().includes(InpValue.toLowerCase()) && item.category.toLowerCase().includes(Category.toLocaleLowerCase())).map(item => (
            <div className={styles.card} key={item.id}>
              <div className={styles.imageWrapper}>
                <img src={item.image} alt="Product" />
              </div>
              <div className={styles.content}>
                <p className={styles.categoryTag}>{item.category}</p>
                <h3 className={styles.title}>{item.name}</h3>
                <p className={styles.price}> {item.price} </p>
                <button className={styles.addBtn} onClick={() => {
                  setCount(prev => prev + 1)
                  localStorage.setItem("Count", Count)
                }}>Add to Cart</button>
              </div>
            </div>
          ))}
        </section>

        <section className={styles.emptyState}>
          <div className={styles.emptyIcon}>📦</div>
          <h2>No items found</h2>
          <p>We couldn't find what you're looking for. Try a different category.</p>
          <button className={styles.resetBtn}>Reset Search</button>
        </section>
      </main>
    </div>
  );
};

export default Shop;
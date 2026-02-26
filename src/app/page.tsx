// app/page.tsx
'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { FLAVORS, DEFAULT_FLAVOR, Flavor } from '@/constants/flavors';
import Navbar from '@/components/Navbar';
import styles from './page.module.css';

export default function Home() {
  const [currentFlavor, setCurrentFlavor] = useState<Flavor>(DEFAULT_FLAVOR);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    setIsTransitioning(true);
    const timer = setTimeout(() => setIsTransitioning(false), 600);
    document.body.classList.remove('theme-strawberry', 'theme-blueberry', 'theme-chocolate');
    document.body.classList.add(`theme-${currentFlavor.id}`);
    return () => clearTimeout(timer);
  }, [currentFlavor]);

  return (
    <>
      <Navbar />

      <main
        className={`${styles.hero} ${isTransitioning ? styles.heroTransitionOut : styles.heroTransitionIn}`}
      >
        <div className={styles.heroRow}>
          {/* Left */}
          <div className={styles.leftColumn}>
            <div className={styles.titleWrapper}>
              <h1 className={styles.title}>
                {currentFlavor.name}
              </h1>
            </div>

            <p className={styles.description}>
              {currentFlavor.description}
            </p>

            <div className={styles.buttons}>
              <button>Order Now</button>
              <button
                style={{
                  background: 'transparent',
                  border: '2px solid #000000',
                  color: '#000000',
                  borderRadius: '50px',
                }}
              >
                View Menu
              </button>
            </div>

            <div className={styles.smallDonuts}>
              {FLAVORS.map((flavor) => (
                <div
                  key={flavor.id}
                  onClick={() => setCurrentFlavor(flavor)}
                  style={{
                    cursor: 'pointer',
                    transition: 'transform 0.4s ease, box-shadow 0.4s ease',
                    transform: currentFlavor.id === flavor.id ? 'scale(1.3) rotate(5deg)' : 'scale(1)',
                  }}
                >
                  <Image
                    src={flavor.smallImage}
                    alt={flavor.shortName}
                    width={120}
                    height={120}
                    style={{
                      borderRadius: '50%',
                      border: `3px solid ${flavor.accentColor}`,
                      boxShadow:
                        currentFlavor.id === flavor.id
                          ? `0 0 30px ${flavor.accentColor}80`
                          : 'none',
                    }}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Right */}
          <div className={styles.mainDonutContainer}>
            <Image
              src={currentFlavor.mainImage}
              alt={currentFlavor.name}
              fill
              style={{ objectFit: 'contain' }}
              priority
            />
          </div>
        </div>
      </main>
    </>
  );
}
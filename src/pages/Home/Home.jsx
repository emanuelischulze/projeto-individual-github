import React from 'react'
import { useNavigate } from 'react-router-dom'
import Card from '../../components/Card/Card'
import Button from '../../components/Button/Button'
import Footer from '../../components/Footer/Footer'
import styles from './Home.module.css'

const Home = () => {
  const navigate = useNavigate()

  const handleLogout = () => {
    navigate('/')
  }

  const repositories = [
    {
      id: 1,
      title: 'react-project',
      description: 'A modern React application with hooks and context',
      language: 'JavaScript',
      stars: 15,
      forks: 3,
      updatedAt: 'on 15 Dec 2024'
    },
    {
      id: 2,
      title: 'node-api',
      description: 'REST API built with Node.js and Express',
      language: 'JavaScript',
      stars: 8,
      forks: 2,
      updatedAt: 'on 10 Dec 2024'
    },
    {
      id: 3,
      title: 'portfolio-site',
      description: 'Personal portfolio website built with Next.js',
      language: 'TypeScript',
      stars: 12,
      forks: 1,
      updatedAt: 'on 5 Dec 2024'
    },
    {
      id: 4,
      title: 'ui-design-system',
      description: 'Custom CSS design system with reusable components',
      language: 'CSS',
      stars: 12,
      forks: 2,
      updatedAt: 'on 10 Dec 2024'
    },
    {
      id: 5,
      title: 'docs',
      description: 'Project documentation and guides',
      language: 'HTML',
      stars: 5,
      forks: 1,
      updatedAt: 'on 28 Nov 2024'
    },
    {
      id: 6,
      title: 'cli-tool',
      description: 'Command line interface for project management',
      language: 'Python',
      stars: 18,
      forks: 4,
      updatedAt: 'on 25 Nov 2024'
    }
  ]

  return (
    <div className={styles.homeContainer}>
      <header className={styles.header}>
        <div className={styles.navbar}>
          <div className={styles.logo}>
            <svg height="32" viewBox="0 0 16 16" width="32">
              <path fill="#24292f" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/>
            </svg>
            <span className={styles.logoText}>GitHub</span>
          </div>
          
          <nav className={styles.nav}>
            <a href="#" className={styles.navLink} onClick={(e) => e.preventDefault()}>Dashboard</a>
            <a href="#" className={styles.navLink} onClick={(e) => e.preventDefault()}>Repositories</a>
            <a href="#" className={styles.navLink} onClick={(e) => e.preventDefault()}>Projects</a>
          </nav>
          
          <div className={styles.userSection}>
            <Button 
              variant="secondary" 
              onClick={handleLogout}
              className={styles.signOutButton}
            >
              Sign out
            </Button>
          </div>
        </div>
      </header>

      <main className={styles.main}>
        <div className={styles.container}>
          <div className={styles.welcomeSection}>
            <h1 className={styles.welcomeTitle}>Welcome back, Developer!</h1>
            <p className={styles.welcomeSubtitle}>
              Here are your recent repositories
            </p>
          </div>

          <div className={styles.repositoriesGrid}>
            {repositories.map(repo => (
              <Card
                key={repo.id}
                title={repo.title}
                description={repo.description}
                language={repo.language}
                stars={repo.stars}
                forks={repo.forks}
                updatedAt={repo.updatedAt}
                onClick={() => console.log(`Clicked on ${repo.title}`)}
              />
            ))}
          </div>
        </div>
      </main>

      <Footer />

    </div>
  )
}

export default Home
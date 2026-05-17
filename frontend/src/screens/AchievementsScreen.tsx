import React from 'react';
import { useAppSelector } from '../state/store';
import { selectUnlockedAchievements, selectAchievementProgress } from '../state/slices/achievements.slice';
import { Page } from '../components/layout/Page';
import { Section } from '../components/layout/Section';
import { Card } from '../components/ui/Card';
import styles from './AchievementsScreen.module.css';

interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  requirement: number;
  reward: number;
}

const ALL_ACHIEVEMENTS: Achievement[] = [
  {
    id: 'first-weather',
    name: 'Weather Watcher',
    description: 'Log your first weather entry',
    icon: '🌤️',
    requirement: 1,
    reward: 50,
  },
  {
    id: 'first-bill',
    name: 'Bill Buster',
    description: 'Log your first bill',
    icon: '💰',
    requirement: 1,
    reward: 50,
  },
  {
    id: 'week-streak',
    name: '7-Day Streak',
    description: 'Log weather 7 days in a row',
    icon: '🔥',
    requirement: 7,
    reward: 200,
  },
  {
    id: 'cosmetics-collector',
    name: 'Collector',
    description: 'Unlock 5 cosmetics',
    icon: '👘',
    requirement: 5,
    reward: 150,
  },
  {
    id: 'points-master',
    name: 'Points Master',
    description: 'Earn 1000 lifetime points',
    icon: '⭐',
    requirement: 1000,
    reward: 300,
  },
];

export function AchievementsScreen(): React.JSX.Element {
  const unlocked = useAppSelector(selectUnlockedAchievements);
  const progress = useAppSelector(selectAchievementProgress);

  return (
    <Page title="Achievements">
      <Section title="Your Milestones">
        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statLabel}>Unlocked</span>
            <span className={styles.statValue}>{unlocked.length}</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statLabel}>Total</span>
            <span className={styles.statValue}>{ALL_ACHIEVEMENTS.length}</span>
          </div>
        </div>
      </Section>

      <Section title="Badges">
        <div className={styles.grid}>
          {ALL_ACHIEVEMENTS.map((achievement) => {
            const isUnlocked = unlocked.includes(achievement.id);
            const prog = progress[achievement.id];
            const currentProgress = prog?.current ?? 0;
            const progressPercent = Math.min((currentProgress / achievement.requirement) * 100, 100);

            return (
              <Card
                key={achievement.id}
                className={`${styles.achievementCard} ${isUnlocked ? styles.unlocked : styles.locked}`}
              >
                <div className={styles.badge}>{isUnlocked ? achievement.icon : '🔒'}</div>
                <h4>{achievement.name}</h4>
                <p className={styles.description}>{achievement.description}</p>

                <div className={styles.progressBar}>
                  <div className={styles.progressFill} style={{ width: `${progressPercent}%` }} />
                </div>
                <span className={styles.progressText}>
                  {currentProgress} / {achievement.requirement}
                </span>

                {isUnlocked && (
                  <div className={styles.reward}>
                    <span>+{achievement.reward} points</span>
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      </Section>
    </Page>
  );
}

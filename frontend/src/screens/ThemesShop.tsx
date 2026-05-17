import React from 'react';
import { useAppDispatch, useAppSelector } from '../state/store';
import { switchTheme, selectActiveTheme, selectOwnedThemes } from '../state/slices/themes.slice';
import { Page } from '../components/layout/Page';
import { Section } from '../components/layout/Section';
import { Card } from '../components/ui/Card';
import styles from './ThemesShop.module.css';

interface ThemeConfig {
  id: string;
  name: string;
  bg: string;
  primary: string;
  accent: string;
  cost: number;
  description: string;
}

const THEMES: ThemeConfig[] = [
  {
    id: 'default',
    name: 'Warm Neutral',
    bg: '#FFF5E6',
    primary: '#8B7355',
    accent: '#FFD700',
    cost: 0,
    description: 'Cozy and welcoming',
  },
  {
    id: 'ocean',
    name: 'Ocean Calm',
    bg: '#E0F2FE',
    primary: '#0369A1',
    accent: '#06B6D4',
    cost: 150,
    description: 'Cool and peaceful',
  },
  {
    id: 'forest',
    name: 'Forest Green',
    bg: '#DCFCE7',
    primary: '#15803D',
    accent: '#84CC16',
    cost: 150,
    description: 'Fresh and natural',
  },
  {
    id: 'sunset',
    name: 'Warm Sunset',
    bg: '#FEF3C7',
    primary: '#D97706',
    accent: '#F97316',
    cost: 150,
    description: 'Vibrant and energetic',
  },
  {
    id: 'midnight',
    name: 'Midnight',
    bg: '#1F2937',
    primary: '#60A5FA',
    accent: '#A78BFA',
    cost: 200,
    description: 'Dark and mysterious',
  },
];

export function ThemesShop(): React.JSX.Element {
  const dispatch = useAppDispatch();
  const activeTheme = useAppSelector(selectActiveTheme);
  const ownedThemes = useAppSelector(selectOwnedThemes);

  const handleSwitchTheme = (themeId: string) => {
    if (ownedThemes.includes(themeId)) {
      dispatch(switchTheme(themeId));
    }
  };

  return (
    <Page title="Themes">
      <Section title="Customize Your Experience">
        <p style={{ color: '#666', marginBottom: '16px' }}>
          Switch themes to personalize your Pufflet experience. Each theme changes the app colors and mood.
        </p>
      </Section>

      <Section title="Available Themes">
        <div className={styles.grid}>
          {THEMES.map((theme) => {
            const isOwned = ownedThemes.includes(theme.id);
            const isActive = activeTheme === theme.id;

            return (
              <div
                key={theme.id}
                className={`${styles.themeCard} ${isActive ? styles.active : ''}`}
                style={{ background: theme.bg, borderColor: theme.accent }}
              >
                <Card className={styles.inner}>
                  <div className={styles.preview}>
                    <div
                      className={styles.primaryColor}
                      style={{ background: theme.primary }}
                      title="Primary color"
                    />
                    <div
                      className={styles.accentColor}
                      style={{ background: theme.accent }}
                      title="Accent color"
                    />
                  </div>

                  <h4 style={{ marginTop: '12px', marginBottom: '4px', color: theme.primary }}>
                    {theme.name}
                  </h4>
                  <p className={styles.description}>{theme.description}</p>

                  <div className={styles.footer}>
                    <span className={styles.cost}>{theme.cost === 0 ? 'Free' : `💰 ${theme.cost}`}</span>
                    {isActive ? (
                      <span className={styles.activeLabel}>✓ Active</span>
                    ) : isOwned ? (
                      <button
                        className={styles.switchBtn}
                        onClick={() => handleSwitchTheme(theme.id)}
                        style={{ borderColor: theme.primary, color: theme.primary }}
                      >
                        Switch
                      </button>
                    ) : (
                      <button className={styles.lockedBtn} disabled>
                        🔒 Locked
                      </button>
                    )}
                  </div>
                </Card>
              </div>
            );
          })}
        </div>
      </Section>
    </Page>
  );
}

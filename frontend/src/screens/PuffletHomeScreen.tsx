import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

import { routes } from '../navigation/routes';
import { fetchPuffletHome, selectPuffletHome } from '../state/slices/pufflet.slice';
import { selectOwnedCosmetics } from '../state/slices/cosmetics.slice';
import { selectUnlockedAchievements } from '../state/slices/achievements.slice';
import { fetchAnomaly } from '../state/slices/anomaly.slice';
import { selectAnomaly } from '../state/slices/anomaly.slice';
import { fetchEngagement } from '../state/slices/engagement.slice';
import { selectEngagement } from '../state/slices/engagement.slice';
import { fetchInsights } from '../state/slices/insights.slice';
import { selectInsights } from '../state/slices/insights.slice';
import { fetchUsage } from '../state/slices/usage.slice';
import { selectUsage } from '../state/slices/usage.slice';
import {
  clearShapePreview,
  evaluateShapeUnlocks,
  previewShape,
  selectActiveShape,
  selectRenderedShape,
  selectShapeReaction,
  selectUnlockedShapes,
  setActiveShape,
} from '../state/slices/shapes.slice';
import {
  clearWeatherAnimations,
  dismissWeatherBubble,
  postWeatherLogWithRewards,
  runWeatherDailyReset,
  selectPointsEarned as selectWeatherPointsEarned,
  selectShouldShowWeatherBubble,
  selectWeatherAnimations,
  selectWeatherButtonVisible,
  selectWeatherHistory,
  selectWeatherLastEntry,
  selectWeatherPostLogPrompt,
  selectWeatherPrompt,
  selectWeatherStreak,
  triggerWeatherAttentionBounce,
} from '../state/slices/weather.slice';
import { useAppDispatch, useAppSelector } from '../state/store';
import { Page } from '../components/layout/Page';
import { Section } from '../components/layout/Section';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { PuffletAvatar } from '../components/PuffletAvatar';
import { PointsCelebration } from '../components/PointsCelebration';
import { SHAPE_DEFINITIONS, SHAPE_EMOTION_STYLE } from '../utils/pufflet-shapes';
import styles from './PuffletHomeScreen.module.css';

const WEATHER_OPTIONS = ['sunny', 'cloudy', 'rainy', 'stormy', 'snowy', 'windy'] as const;

export function PuffletHomeScreen(): React.JSX.Element {
  const dispatch = useAppDispatch();
  const puffletHome = useAppSelector(selectPuffletHome);
  const ownedCosmetics = useAppSelector(selectOwnedCosmetics);
  const unlockedAchievements = useAppSelector(selectUnlockedAchievements);
  const weatherPrompt = useAppSelector(selectWeatherPrompt);
  const weatherPostLogPrompt = useAppSelector(selectWeatherPostLogPrompt);
  const showWeatherBubble = useAppSelector(selectShouldShowWeatherBubble);
  const weatherButtonVisible = useAppSelector(selectWeatherButtonVisible);
  const weatherStreak = useAppSelector(selectWeatherStreak);
  const weatherAnimations = useAppSelector(selectWeatherAnimations);
  const weatherPointsEarned = useAppSelector(selectWeatherPointsEarned);
  const weatherHistory = useAppSelector(selectWeatherHistory);
  const weatherLastEntry = useAppSelector(selectWeatherLastEntry);
  const usage = useAppSelector(selectUsage);
  const anomaly = useAppSelector(selectAnomaly);
  const engagement = useAppSelector(selectEngagement);
  const insights = useAppSelector(selectInsights);
  const unlockedShapes = useAppSelector(selectUnlockedShapes);
  const activeShape = useAppSelector(selectActiveShape);
  const renderedShape = useAppSelector(selectRenderedShape);
  const shapeReaction = useAppSelector(selectShapeReaction);
  
  const [celebratePoints, setCelebratePoints] = useState(0);
  const [lastPoints, setLastPoints] = useState(0);
  const [showCelebration, setShowCelebration] = useState(false);
  const [lastCosmetics, setLastCosmetics] = useState(0);
  const [weatherModalOpen, setWeatherModalOpen] = useState(false);
  const [weatherCondition, setWeatherCondition] = useState<(typeof WEATHER_OPTIONS)[number]>('sunny');
  const [weatherTemperature, setWeatherTemperature] = useState('');

  // Trigger celebration animation when points increase
  useEffect(() => {
    const currentPoints = puffletHome?.points.currentPoints ?? 0;
    if (currentPoints > lastPoints && lastPoints > 0) {
      const gained = currentPoints - lastPoints;
      setCelebratePoints(gained);
      setShowCelebration(true);
    }
    setLastPoints(currentPoints);
  }, [puffletHome?.points.currentPoints, lastPoints]);

  useEffect(() => {
    if (weatherPointsEarned > 0) {
      setCelebratePoints(weatherPointsEarned);
      setShowCelebration(true);
    }
  }, [weatherPointsEarned]);

  // Show notification when new cosmetics unlocked
  useEffect(() => {
    if (ownedCosmetics.length > lastCosmetics && lastCosmetics > 0) {
      console.log('✨ New cosmetic unlocked!', ownedCosmetics);
    }
    setLastCosmetics(ownedCosmetics.length);
  }, [ownedCosmetics.length, lastCosmetics]);

  useEffect(() => {
    dispatch(runWeatherDailyReset());

    const timer = window.setInterval(() => {
      dispatch(runWeatherDailyReset());
    }, 60_000);

    return () => window.clearInterval(timer);
  }, [dispatch]);

  useEffect(() => {
    void dispatch(evaluateShapeUnlocks());
  }, [
    dispatch,
    weatherHistory.length,
    weatherStreak,
    usage?.logs.length,
    anomaly?.flags.length,
    engagement?.userActions.length,
    insights?.computedInsights.length,
    weatherLastEntry?.timestamp,
  ]);

  useEffect(() => {
    if (weatherAnimations.length === 0) {
      return;
    }

    const timer = window.setTimeout(() => {
      dispatch(clearWeatherAnimations());
    }, 2500);

    return () => window.clearTimeout(timer);
  }, [dispatch, weatherAnimations]);

  const weatherAnalyticsMessage = useMemo(() => {
    if (weatherStreak >= 5) {
      return `You're on a ${weatherStreak}-day streak! Keep it up!`;
    }

    if (weatherHistory.length >= 3) {
      const recentConditions = weatherHistory.slice(-5).map((entry) => entry.condition.toLowerCase());
      const cloudyDays = recentConditions.filter((condition) => condition === 'cloudy').length;
      if (cloudyDays >= 3) {
        return "Looks like it's been cloudy a lot lately.";
      }
    }

    if (weatherHistory.length >= 2) {
      const latestTwo = weatherHistory
        .slice(-2)
        .map((entry) => entry.temperature)
        .filter((temperature): temperature is number => temperature !== null);
      if (latestTwo.length === 2 && Math.abs(latestTwo[1] - latestTwo[0]) >= 15) {
        return 'Whoa, big temperature drop today!';
      }
    }

    if (weatherLastEntry === null) {
      return 'Consistency helps me learn your weather patterns.';
    }

    return null;
  }, [weatherHistory, weatherLastEntry, weatherStreak]);

  const bubbleToneClass = useMemo(() => {
    switch (renderedShape) {
      case 'weather':
        return styles.bubbleToneWeather;
      case 'usage':
        return styles.bubbleToneUsage;
      case 'anomaly':
        return styles.bubbleToneAnomaly;
      case 'engagement':
        return styles.bubbleToneEngagement;
      case 'insights':
        return styles.bubbleToneInsights;
      case 'seasonal-snow':
        return styles.bubbleToneSeasonalSnow;
      case 'seasonal-leaf':
        return styles.bubbleToneSeasonalLeaf;
      case 'seasonal-sun':
        return styles.bubbleToneSeasonalSun;
      case 'variant-random-14':
        return styles.bubbleToneVariantRandom14;
      case 'variant-rare-30':
        return styles.bubbleToneVariantRare30;
      default:
        return styles.bubbleToneCore;
    }
  }, [renderedShape]);

  const selectableShapes = useMemo(
    () => SHAPE_DEFINITIONS.filter((shape) => unlockedShapes.includes(shape.id)),
    [unlockedShapes],
  );

  const handleWeatherPromptOpen = (): void => {
    dispatch(triggerWeatherAttentionBounce());
    setWeatherModalOpen(true);
  };

  const handleWeatherSubmit = async (): Promise<void> => {
    await dispatch(
      postWeatherLogWithRewards({
        condition: weatherCondition,
        temperature: weatherTemperature.length > 0 ? Number(weatherTemperature) : undefined,
      }),
    );

    await dispatch(fetchPuffletHome());
    void dispatch(fetchUsage());
    void dispatch(fetchAnomaly());
    void dispatch(fetchEngagement());
    void dispatch(fetchInsights());

    setWeatherModalOpen(false);
    setWeatherCondition('sunny');
    setWeatherTemperature('');
  };

  return (
    <Page title="Your Pufflet">
      <PointsCelebration
        points={celebratePoints}
        visible={showCelebration}
        onComplete={() => setShowCelebration(false)}
      />

      <Section title="">
        <div className={styles.avatarContainer}>
          {showWeatherBubble && weatherPrompt ? (
            <div className={`${styles.weatherBubble} ${styles.avatarBubble} ${bubbleToneClass}`}>
              <div className={styles.weatherBubbleHeader}>
                <span className={styles.weatherPriorityTag}>Priority 2: Weather</span>
                <button
                  type="button"
                  className={styles.dismissBubbleButton}
                  onClick={() => dispatch(dismissWeatherBubble())}
                >
                  Dismiss
                </button>
              </div>
              <p className={styles.weatherPromptText}>{weatherPrompt}</p>
              {weatherStreak > 0 ? <p className={styles.streakText}>You're on a {weatherStreak}-day streak!</p> : null}
              <div className={styles.bubbleTaskRow}>
                {weatherButtonVisible ? (
                  <button
                    type="button"
                    className={styles.weatherLogButton}
                    onClick={handleWeatherPromptOpen}
                  >
                    Today's Weather
                  </button>
                ) : null}
                <Link to={routes.bills} className={styles.bubbleTaskLink}>
                  Bills Task
                </Link>
                <Link to={routes.analyticsDashboard} className={styles.bubbleTaskLink}>
                  Insights Task
                </Link>
              </div>
            </div>
          ) : null}
          <PuffletAvatar pufflet={puffletHome?.pufflet ?? null} size="large" />
          <div className={styles.avatarShapePicker}>
            <label htmlFor="avatar-shape-picker" className={styles.infoLabel}>Choose your Pufflet</label>
            <select
              id="avatar-shape-picker"
              className={styles.modalSelect}
              value={activeShape}
              onChange={(event) => {
                const selected = event.target.value as (typeof SHAPE_DEFINITIONS)[number]['id'];
                dispatch(setActiveShape(selected));
                dispatch(clearShapePreview());
              }}
            >
              {selectableShapes.map((shape) => (
                <option key={shape.id} value={shape.id}>
                  {shape.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </Section>

      <Section title="Your Companion">
        <Card>
          <h3 style={{ marginTop: 0, textAlign: 'center', fontSize: '1.5rem' }}>
            {puffletHome?.pufflet.name ?? 'Pufflet'}
          </h3>
          <div className={styles.infoGrid}>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Mood</span>
              <span className={styles.infoValue}>
                {puffletHome?.pufflet.mood === 'happy'
                  ? '😊 Happy'
                  : puffletHome?.pufflet.mood === 'excited'
                    ? '🎉 Excited'
                    : puffletHome?.pufflet.mood === 'thoughtful'
                      ? '🤔 Thoughtful'
                      : puffletHome?.pufflet.mood === 'glitchy'
                        ? '🌀 Glitchy'
                        : puffletHome?.pufflet.mood === 'energetic'
                          ? '⚡ Energetic'
                          : puffletHome?.pufflet.mood === 'lazy'
                            ? '😴 Lazy'
                            : '😌 Calm'}
              </span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Current Points</span>
              <span className={styles.infoValue}>{puffletHome?.points.currentPoints ?? 0}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Lifetime Points</span>
              <span className={styles.infoValue}>{puffletHome?.points.lifetimePoints ?? 0}</span>
            </div>
          </div>
          <div className={styles.reaction}>
            <p>"{puffletHome?.pufflet.lastReaction ?? 'Ready for today.'}"</p>
          </div>

          <div className={styles.shapeQuickPicker}>
            <label htmlFor="quick-shape-picker" className={styles.infoLabel}>Choose your Pufflet</label>
            <select
              id="quick-shape-picker"
              className={styles.modalSelect}
              value={activeShape}
              onChange={(event) => {
                const selected = event.target.value as (typeof SHAPE_DEFINITIONS)[number]['id'];
                dispatch(setActiveShape(selected));
                dispatch(clearShapePreview());
              }}
            >
              {selectableShapes.map((shape) => (
                <option key={shape.id} value={shape.id}>
                  {shape.name}
                </option>
              ))}
            </select>
          </div>

          {weatherPostLogPrompt ? (
            <div className={styles.weatherThanksBubble}>
              <strong>Pufflet:</strong> {weatherPostLogPrompt}
            </div>
          ) : null}


          {weatherAnimations.length > 0 ? (
            <div className={styles.weatherAnimations}>
              {weatherAnimations.map((animation) => (
                <span key={animation} className={styles.weatherAnimationChip}>
                  {animation}
                </span>
              ))}
            </div>
          ) : null}

          {weatherAnalyticsMessage ? <p className={styles.weatherAnalyticsText}>{weatherAnalyticsMessage}</p> : null}
          
          {/* Show newly unlocked items */}
          {ownedCosmetics.length > 0 && (
            <div className={styles.unlockedItems}>
              <strong>🎁 Unlocked Cosmetics: {ownedCosmetics.length}</strong>
              <div style={{ fontSize: '14px', color: '#666', marginTop: '8px' }}>
                Collection: {ownedCosmetics.slice(0, 3).join(', ')}{ownedCosmetics.length > 3 ? '...' : ''}
              </div>
            </div>
          )}

          {unlockedAchievements.length > 0 && (
            <div className={styles.unlockedItems}>
              <strong>🏆 Achievements: {unlockedAchievements.length}</strong>
              <div style={{ fontSize: '14px', color: '#666', marginTop: '8px' }}>
                {unlockedAchievements.includes('first-weather') && '✓ Weather Watcher '}
                {unlockedAchievements.includes('first-bill') && '✓ Bill Buster'}
              </div>
            </div>
          )}
        </Card>
      </Section>

      <Section title="Customize">
        <div className={styles.shopGrid}>
          <Link to="/cosmetics" className={styles.shopCard}>
            <div className={styles.shopIcon}>👘</div>
            <h4>Cosmetics</h4>
            <p>{ownedCosmetics.length} owned</p>
          </Link>
          <Link to="/themes" className={styles.shopCard}>
            <div className={styles.shopIcon}>🎨</div>
            <h4>Themes</h4>
            <p>Customize appearance</p>
          </Link>
          <Link to="/achievements" className={styles.shopCard}>
            <div className={styles.shopIcon}>🏆</div>
            <h4>Achievements</h4>
            <p>{unlockedAchievements.length} unlocked</p>
          </Link>
        </div>
      </Section>

      <Section title="Shapes">
        <Card>
          <p className={styles.shapeDescription}>
            Active shape: <strong>{activeShape}</strong> | Tone: {SHAPE_EMOTION_STYLE[renderedShape].idle}
          </p>
          <p className={styles.shapeReaction}>{shapeReaction}</p>

          <div className={styles.shapeGrid}>
            {SHAPE_DEFINITIONS.map((shape) => {
              const unlocked = unlockedShapes.includes(shape.id);
              const isActive = activeShape === shape.id;
              const isPreview = renderedShape === shape.id && !isActive;

              return (
                <div key={shape.id} className={`${styles.shapeCard} ${isActive ? styles.shapeActive : ''}`}>
                  <h4>{shape.name}</h4>
                  <p>{shape.description}</p>
                  <p className={styles.shapeTone}>Idle: {SHAPE_EMOTION_STYLE[shape.id].idle}</p>
                  {unlocked ? (
                    <div className={styles.shapeActions}>
                      <Button
                        type="button"
                        onClick={() => {
                          dispatch(previewShape(shape.id));
                        }}
                      >
                        {isPreview ? 'Previewing' : 'Preview'}
                      </Button>
                      <Button
                        type="button"
                        style={{ background: isActive ? '#16a34a' : undefined }}
                        onClick={() => {
                          dispatch(setActiveShape(shape.id));
                          dispatch(clearShapePreview());
                        }}
                      >
                        {isActive ? 'Equipped' : 'Equip'}
                      </Button>
                    </div>
                  ) : (
                    <button type="button" className={styles.shapeLocked} disabled>
                      Locked
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </Card>
      </Section>

      <Section title="Log Today">
        <div className={styles.actionGrid}>
          <Link to={routes.bills} className={styles.actionButton}>
            <span className={styles.actionIcon}>💰</span>
            <span>Bills Log</span>
          </Link>
          <Link to={routes.analyticsDashboard} className={styles.actionButton}>
            <span className={styles.actionIcon}>📊</span>
            <span>Analytics</span>
          </Link>
        </div>
      </Section>

      {weatherModalOpen ? (
        <div className={styles.modalOverlay} role="dialog" aria-modal="true" aria-label="Weather logging modal">
          <div className={styles.modalCard}>
            <h3 className={styles.modalTitle}>Today's Weather</h3>
            <p className={styles.modalHelp}>Pufflet says: quick check-in. What's the weather like today?</p>

            <label className={styles.modalLabel}>
              Weather Category
              <select
                value={weatherCondition}
                onChange={(event) => setWeatherCondition(event.target.value as (typeof WEATHER_OPTIONS)[number])}
                className={styles.modalSelect}
              >
                {WEATHER_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>

            <label className={styles.modalLabel}>
              Temperature (optional)
              <Input
                value={weatherTemperature}
                onChange={(event) => setWeatherTemperature(event.target.value)}
                placeholder="e.g. 72"
              />
            </label>

            <div className={styles.modalActions}>
              <Button
                type="button"
                style={{ background: '#6b7280' }}
                onClick={() => {
                  setWeatherModalOpen(false);
                }}
              >
                Cancel
              </Button>
              <Button type="button" style={{ background: '#dc2626' }} onClick={() => void handleWeatherSubmit()}>
                Save Weather
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </Page>
  );
}

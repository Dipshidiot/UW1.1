import React, { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../state/store';
import {
  equipCosmeticForShape,
  selectOwnedCosmetics,
  selectShapeEquippedCosmetics,
  evaluateCosmeticUnlocks,
} from '../state/slices/cosmetics.slice';
import { announceCosmeticEquip } from '../state/slices/pufflet.slice';
import { selectActiveShape } from '../state/slices/shapes.slice';
import { Page } from '../components/layout/Page';
import { Section } from '../components/layout/Section';
import { Card } from '../components/ui/Card';
import { isCosmeticAllowedForShape } from '../utils/pufflet-shapes';
import {
  AURA_COSMETICS,
  TRAIL_COSMETICS,
  ACCESSORY_COSMETICS,
  BACKGROUND_COSMETICS,
  type CosmeticDef,
} from '../utils/pufflet-cosmetics';
import styles from './CosmeticsShop.module.css';

const SLOT_ICON: Record<string, string> = {
  aura: '⚡',
  trail: '💠',
  accessory: '🧩',
  background: '🌫️',
};

const CATALOG_BY_SLOT: Record<string, CosmeticDef[]> = {
  aura: AURA_COSMETICS,
  trail: TRAIL_COSMETICS,
  accessory: ACCESSORY_COSMETICS,
  background: BACKGROUND_COSMETICS,
};

const SLOT_LABELS: Record<string, string> = {
  aura: 'Edge Effects',
  trail: 'Motion Trails',
  accessory: 'Object Orbiters',
  background: 'Ambient Effects',
};

const SLOT_HELP: Record<string, string> = {
  aura: 'Animated edge treatments: crackle, frost, drip, shimmer lines.',
  trail: 'Movement-triggered streaks, dust, drips, and directional traces.',
  accessory: 'Small 3D objects that orbit without blocking the face.',
  background: 'Subtle ambient atmosphere: mist, haze, static, drifting particles.',
};

function previewShape(slot: string): React.JSX.Element {
  if (slot === 'aura') {
    return (
      <div className={styles.previewBars}>
        <span />
        <span />
        <span />
      </div>
    );
  }

  if (slot === 'trail') {
    return (
      <div className={styles.previewTrail}>
        <span />
        <span />
        <span />
      </div>
    );
  }

  if (slot === 'accessory') {
    return (
      <div className={styles.previewObjects}>
        <span />
        <span />
        <span />
      </div>
    );
  }

  return (
    <div className={styles.previewAmbient}>
      <span />
      <span />
      <span />
      <span />
    </div>
  );
}

export function CosmeticsShop(): React.JSX.Element {
  const dispatch = useAppDispatch();
  const owned = useAppSelector(selectOwnedCosmetics);
  const shapeEquipped = useAppSelector(selectShapeEquippedCosmetics);
  const activeShape = useAppSelector(selectActiveShape);
  const [selectedSlot, setSelectedSlot] = useState<string>('aura');

  const equipped = shapeEquipped[activeShape] ?? {};
  const filteredCosmetics = CATALOG_BY_SLOT[selectedSlot] ?? [];

  // Evaluate unlocks on mount
  useEffect(() => {
    void dispatch(evaluateCosmeticUnlocks());
  }, [dispatch]);

  const handleEquip = (cosmetic: CosmeticDef) => {
    dispatch(equipCosmeticForShape({ shapeId: activeShape, category: cosmetic.slot, cosmeticId: cosmetic.id }));
    dispatch(announceCosmeticEquip({ name: cosmetic.name, slot: cosmetic.slot }));
  };

  return (
    <Page title="Cosmetics Shop">
      <Section title="Customize Your Pufflet">
        <p style={{ marginTop: 0, color: '#6b7280', fontWeight: 600, fontSize: 13 }}>
          Active shape: <strong>{activeShape}</strong> — cosmetics are now edge, particle, object, trail, burst, and ambient effects.
        </p>
        <p className={styles.directiveHint}>
          Circular effects are deprecated. Equip themed effects that match your Pufflet type.
        </p>
        <div className={styles.categoryFilter}>
          {Object.keys(CATALOG_BY_SLOT).map((slot) => (
            <button
              key={slot}
              className={`${styles.categoryBtn} ${selectedSlot === slot ? styles.active : ''}`}
              onClick={() => setSelectedSlot(slot)}
            >
              {SLOT_ICON[slot]} {SLOT_LABELS[slot]}
            </button>
          ))}
        </div>
      </Section>

      <Section title={`${SLOT_ICON[selectedSlot]} ${SLOT_LABELS[selectedSlot]}`}>
        <p className={styles.slotHelp}>{SLOT_HELP[selectedSlot]}</p>
        <div className={styles.grid}>
          {filteredCosmetics.map((cosmetic) => {
            const isOwned = owned.includes(cosmetic.id);
            const isEquipped = equipped[cosmetic.slot] === cosmetic.id;
            const allowed = isCosmeticAllowedForShape(activeShape, cosmetic.id);

            return (
              <Card key={cosmetic.id} className={styles.cosmeticCard}>
                <div className={styles.preview}>
                  <div
                    className={styles.previewIcon}
                    style={{
                      background: `linear-gradient(135deg, ${cosmetic.color}33, rgba(15,23,42,0.05))`,
                      border: `2px solid ${cosmetic.color}88`,
                      borderRadius: 8,
                      width: 48,
                      height: 48,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 3,
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 22,
                      clipPath: 'polygon(6% 0, 100% 8%, 92% 100%, 0 92%)',
                    }}
                  >
                    <span className={styles.slotGlyph}>{SLOT_ICON[cosmetic.slot]}</span>
                    {previewShape(cosmetic.slot)}
                  </div>
                </div>
                <h4 style={{ margin: '8px 0 4px', fontSize: 14 }}>{cosmetic.name}</h4>
                <p className={styles.description}>{cosmetic.description}</p>
                <p style={{ fontSize: 11, color: '#9ca3af', margin: '4px 0 8px' }}>
                  🔓 {cosmetic.unlockSource.replace(/-/g, ' ')}
                </p>
                <div className={styles.footer}>
                  {!allowed ? (
                    <button className={`${styles.button} ${styles.locked}`} disabled>
                      Shape Restricted
                    </button>
                  ) : isOwned ? (
                    <button
                      className={`${styles.button} ${isEquipped ? styles.equipped : styles.equip}`}
                      onClick={() => handleEquip(cosmetic)}
                      disabled={isEquipped}
                    >
                      {isEquipped ? '✓ Equipped' : 'Equip'}
                    </button>
                  ) : (
                    <button className={`${styles.button} ${styles.locked}`} disabled>
                      🔒 Locked
                    </button>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      </Section>
    </Page>
  );
}


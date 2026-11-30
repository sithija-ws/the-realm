// ==============================================================================
// THE REALM — Phase 4: Narrative Discovery & Safety Test Suite
// Verifies content validation, world bindings, safety locks, error resilience,
// physical artifact colliders, and Three.js bundle isolation.
// ==============================================================================

import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { DISCOVERY_CATALOG } from '../src/content/discoveries.ts';
import {
  getDiscoveriesForWorld,
  getDiscoveryById,
  validateDiscoveryCatalog,
} from '../src/lib/explore/discoverySystem.ts';
import {
  canActivateInteractable,
  isPlayerInputLocked,
  resolveDiscoveryForInteractable,
} from '../src/lib/explore/interactionSafety.ts';
import { findNearestInteractable } from '../src/lib/explore/interactionSystem.ts';
import { getWorldDefinition, WORLD_REGISTRY } from '../src/lib/explore/worldRegistry.ts';

describe('Phase 4: Discovery Content Catalog & Verified Personal Story', () => {
  test('Full discovery catalog passes schema and uniqueness validation', () => {
    const result = validateDiscoveryCatalog(DISCOVERY_CATALOG);
    assert.equal(result.valid, true, `Validation errors: ${result.errors.join('; ')}`);
    assert.equal(DISCOVERY_CATALOG.length, 5);
  });

  test('Contains all five authentic story discoveries with grounded facts', () => {
    const titles = DISCOVERY_CATALOG.map((d) => d.title);
    assert.ok(titles.includes("THE ARCHITECT'S AMBITION"));
    assert.ok(titles.includes('THE BEGINNING OF THE JOURNEY'));
    assert.ok(titles.includes('WHERE IT BEGAN'));
    assert.ok(titles.includes('BEYOND THE CODE'));
    assert.ok(titles.includes('WHAT LIES AHEAD'));

    // Origin accuracy check: 2022 A/L -> University of Kelaniya FCT BICT (Hons)
    const origin = getDiscoveryById('discovery-the-origin');
    assert.ok(origin?.briefContent.includes('2022'));
    assert.ok(origin?.briefContent.includes('University of Kelaniya'));
    assert.ok(origin?.briefContent.includes('BICT (Hons)'));

    // First Spark accuracy check: Grade 9 Python -> C, JavaScript, Java
    const spark = getDiscoveryById('discovery-first-spark');
    assert.ok(spark?.briefContent.includes('Grade 9'));
    assert.ok(spark?.briefContent.includes('Python'));
    assert.deepEqual(spark?.techTags, ['Python', 'C', 'JavaScript', 'Java']);
  });

  test('validateDiscoveryCatalog catches duplicate IDs, missing fields, and bad links', () => {
    const invalidCatalog = [
      {
        id: 'dup-id',
        category: 'vision',
        categoryLabel: '01',
        title: 'Valid Title',
        briefContent: 'Valid brief',
        artifactStyle: 'monolith-stele',
        worldId: 'gate-courtyard',
      },
      {
        id: 'dup-id',
        category: 'origin',
        categoryLabel: '02',
        title: '',
        briefContent: '',
        artifactStyle: 'architectural-plinth',
        worldId: 'gate-courtyard',
        links: [{ label: '', href: '' }],
      },
    ];

    const res = validateDiscoveryCatalog(invalidCatalog);
    assert.equal(res.valid, false);
    assert.ok(res.errors.some((e) => e.includes('Duplicate')));
    assert.ok(res.errors.some((e) => e.includes('missing a title')));
    assert.ok(res.errors.some((e) => e.includes('missing briefContent')));
    assert.ok(res.errors.some((e) => e.includes('incomplete link')));
  });

  test('Gracefully handles missing or invalid discovery lookups without crashing', () => {
    assert.equal(getDiscoveryById(undefined), null);
    assert.equal(getDiscoveryById(null), null);
    assert.equal(getDiscoveryById('non-existent-discovery'), null);
    assert.equal(resolveDiscoveryForInteractable(null), null);
    assert.equal(
      resolveDiscoveryForInteractable({
        id: 'broken-node',
        kind: 'discovery',
        title: 'Broken',
        actionLabel: 'Inspect',
        x: 0,
        y: 0,
        z: 0,
        radius: 2,
        discoveryId: 'missing-id',
      }),
      null
    );
  });
});

describe('Phase 4: World Integration, Artifact Placement & Coexistence with Portals', () => {
  test('Gate Courtyard hosts Vision and Origin; Obsidian Sanctum hosts First Spark, Mindset, and Next Horizon', () => {
    const courtyardDiscoveries = getDiscoveriesForWorld('gate-courtyard').map((d) => d.id);
    assert.deepEqual(courtyardDiscoveries, ['discovery-the-vision', 'discovery-the-origin']);

    const sanctumDiscoveries = getDiscoveriesForWorld('sanctum-antechamber').map((d) => d.id);
    assert.deepEqual(sanctumDiscoveries, [
      'discovery-first-spark',
      'discovery-engineering-mindset',
      'discovery-next-horizon',
    ]);
  });

  test('Every world discovery interactable maps to a valid catalog entry and physical collider', () => {
    for (const world of Object.values(WORLD_REGISTRY)) {
      const discoveryNodes = world.interactables.filter((i) => i.kind === 'discovery');
      assert.ok(discoveryNodes.length >= 2, `${world.id} must have discovery artifacts`);

      for (const node of discoveryNodes) {
        const entry = resolveDiscoveryForInteractable(node);
        assert.ok(entry, `Discovery node "${node.id}" failed to resolve in catalog`);
        assert.equal(entry.worldId, world.id);

        // Verify matching solid collider exists so avatar cannot walk straight through artifact
        const collider = world.colliders.find((c) => c.id === `${node.id}-collider`);
        assert.ok(collider, `Missing collider for discovery artifact "${node.id}"`);
      }
    }
  });

  test('Discovery trigger zones do not overlap portal trigger zones or arrival spawns', () => {
    for (const world of Object.values(WORLD_REGISTRY)) {
      const discoveries = world.interactables.filter((i) => i.kind === 'discovery');
      const portals = world.interactables.filter((i) => i.kind === 'portal');

      for (const d of discoveries) {
        for (const p of portals) {
          const dist = Math.hypot(d.x - p.x, d.z - p.z);
          assert.ok(
            dist > d.radius + p.radius,
            `Discovery "${d.id}" trigger zone overlaps portal "${p.id}"`
          );
        }

        // Approaching discovery directly yields that discovery cleanly
        const match = findNearestInteractable(d.x + 1.0, d.z, world.interactables);
        assert.equal(match?.interactable.id, d.id);
      }
    }
  });
});

describe('Phase 4: Input Locking & Interaction Conflict Safety', () => {
  test('Opening a discovery locks movement and prevents concurrent portal or discovery triggers', () => {
    const courtyard = getWorldDefinition('gate-courtyard');
    const portalNode = courtyard.interactables.find((i) => i.kind === 'portal');
    const visionNode = courtyard.interactables.find((i) => i.id === 'discovery-the-vision');
    const originNode = courtyard.interactables.find((i) => i.id === 'discovery-the-origin');

    // Normal exploration state: unlocked & activations permitted
    const unlockedState = { isTransitioning: false, activeDiscoveryId: null };
    assert.equal(isPlayerInputLocked(unlockedState), false);
    assert.equal(canActivateInteractable(visionNode, unlockedState), true);
    assert.equal(canActivateInteractable(portalNode, unlockedState), true);

    // While reading Vision discovery: movement locked & secondary activations blocked
    const readingState = { isTransitioning: false, activeDiscoveryId: 'discovery-the-vision' };
    assert.equal(isPlayerInputLocked(readingState), true);
    assert.equal(canActivateInteractable(originNode, readingState), false);
    assert.equal(canActivateInteractable(portalNode, readingState), false);

    // During world transition: movement locked & discovery activations blocked
    const transitioningState = { isTransitioning: true, activeDiscoveryId: null };
    assert.equal(isPlayerInputLocked(transitioningState), true);
    assert.equal(canActivateInteractable(visionNode, transitioningState), false);
  });
});

describe('Phase 4: Content Isolation & Zero Three.js Leak Verification', () => {
  test('Discovery content and safety modules contain zero Three.js or R3F dependencies', () => {
    const contentSrc = fs.readFileSync(path.resolve('src/content/discoveries.ts'), 'utf8');
    const systemSrc = fs.readFileSync(path.resolve('src/lib/explore/discoverySystem.ts'), 'utf8');
    const safetySrc = fs.readFileSync(
      path.resolve('src/lib/explore/interactionSafety.ts'),
      'utf8'
    );

    for (const src of [contentSrc, systemSrc, safetySrc]) {
      assert.ok(!src.includes("from 'three'"));
      assert.ok(!src.includes('@react-three/fiber'));
      assert.ok(!src.includes('THREE.'));
    }
  });

  test('Professional Mode remains completely isolated from Explore discovery & 3D modules', () => {
    const publicLayout = fs.readFileSync(path.resolve('src/app/(public)/layout.tsx'), 'utf8');
    const portfolio2d = fs.readFileSync(
      path.resolve('src/components/fallback/SemanticPortfolio2D.tsx'),
      'utf8'
    );

    for (const src of [publicLayout, portfolio2d]) {
      assert.ok(!src.includes('DiscoveryOverlay'));
      assert.ok(!src.includes('DiscoveryArtifact'));
      assert.ok(!src.includes('@react-three/fiber'));
      assert.ok(!src.includes("from 'three'"));
    }
  });
});

// ==============================================================================
// THE REALM — Phase R1 Content Truth, Registry & Design Foundation Test Suite
// Verifies all 6 primary projects + architecture study, asset readiness inventory,
// aligned timeline/skills/decisions, Basalt tokens, and 0 kB 3D isolation.
// ==============================================================================

import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

import { fallbackProjects } from '../src/content/projects.ts';
import { fallbackSkills } from '../src/content/skills.ts';
import { fallbackTimeline } from '../src/content/timeline.ts';
import { fallbackADRs } from '../src/content/adrs.ts';
import { PROJECT_ASSET_INVENTORY } from '../src/content/assetInventory.ts';
import {
  PROJECT_REGISTRY,
  getOrderedProjects,
  getPrimarySoftwareProjects,
  getProjectsByClassification,
  getProjectBySlugFromRegistry,
  getProjectsByTechnology,
  validateProjectCatalog,
} from '../src/lib/content/projectRegistry.ts';
import {
  getAssetReadinessForProject,
  getMissingOwnerAssetsForProject,
  summarizePortfolioAssetReadiness,
  validateInventoryCoverage,
} from '../src/lib/content/assetReadiness.ts';
import {
  BASALT_COLORS,
  getBasaltAccentColor,
} from '../src/lib/design/basaltTokens.ts';

describe('Phase R1: Unified Project Registry & All 6 Verified Projects', () => {
  test('Contains all 6 primary software projects plus architecture study with valid schemas', () => {
    const validation = validateProjectCatalog(PROJECT_REGISTRY);
    assert.equal(validation.valid, true, `Validation errors: ${validation.errors.join('; ')}`);

    const primary = getPrimarySoftwareProjects();
    assert.equal(primary.length, 6, 'Must include all 6 primary software projects');

    const expectedSlugs = [
      'unicolourlight-bookshop-pos',
      'edvora-learning-platform',
      'salon-neo',
      'ecodrop',
      'notevault',
      'uok-fct-tutoring-center',
    ];
    for (const slug of expectedSlugs) {
      const found = getProjectBySlugFromRegistry(slug);
      assert.ok(found, `Missing verified project slug: ${slug}`);
    }

    // THE REALM remains accessible as secondary architecture study
    const studies = getProjectsByClassification('architecture-study');
    assert.equal(studies.length, 1);
    assert.equal(studies[0].slug, 'the-realm-portfolio');
    assert.ok(studies[0].displayOrder > 6);
  });

  test('Strictly verifies technology stacks without inventing unverified links or fake captures', () => {
    const unicolour = getProjectBySlugFromRegistry('unicolourlight-bookshop-pos');
    assert.deepEqual(
      unicolour?.techStack.map((t) => t.name),
      ['Java', 'Swing', 'SQLite3']
    );

    const salon = getProjectBySlugFromRegistry('salon-neo');
    assert.deepEqual(
      salon?.techStack.map((t) => t.name),
      ['Next.js', 'PostgreSQL']
    );

    const ecodrop = getProjectBySlugFromRegistry('ecodrop');
    assert.deepEqual(
      ecodrop?.techStack.map((t) => t.name),
      ['React Native', 'Firebase']
    );

    const notevault = getProjectBySlugFromRegistry('notevault');
    assert.deepEqual(
      notevault?.techStack.map((t) => t.name),
      ['HTML', 'CSS3', 'Python']
    );

    const uok = getProjectBySlugFromRegistry('uok-fct-tutoring-center');
    assert.deepEqual(
      uok?.techStack.map((t) => t.name),
      ['MongoDB', 'Express.js', 'React', 'Node.js']
    );

    // None of the 6 primary projects fabricate github/live URLs or verified screenshots
    for (const project of getPrimarySoftwareProjects()) {
      assert.equal(project.githubUrl, undefined);
      assert.equal(project.liveUrl, undefined);
      assert.equal(project.linksStatus?.github, 'unprovided');
      assert.ok(
        project.screenshots?.every((s) => s.status === 'awaiting-owner-capture' && !s.src),
        `${project.slug} must not invent screenshot paths`
      );
    }
  });

  test('Technology-to-project lookup resolves matching projects accurately', () => {
    const postgresProjects = getProjectsByTechnology('PostgreSQL').map((p) => p.slug);
    assert.deepEqual(postgresProjects, ['edvora-learning-platform', 'salon-neo']);

    const sqliteProjects = getProjectsByTechnology('SQLite3').map((p) => p.slug);
    assert.deepEqual(sqliteProjects, ['unicolourlight-bookshop-pos']);

    const reactNativeProjects = getProjectsByTechnology('React Native').map((p) => p.slug);
    assert.deepEqual(reactNativeProjects, ['ecodrop']);
  });

  test('validateProjectCatalog rejects broken links, duplicates, and missing fields', () => {
    const res = validateProjectCatalog([
      ...fallbackProjects,
      {
        ...fallbackProjects[0],
        title: '',
        techStack: [],
        linksStatus: { github: 'verified', liveDemo: 'unprovided' },
        githubUrl: undefined,
      },
    ]);

    assert.equal(res.valid, false);
    assert.ok(res.errors.some((e) => e.includes('Duplicate project id')));
    assert.ok(res.errors.some((e) => e.includes('missing a title')));
    assert.ok(res.errors.some((e) => e.includes('at least one verified technology')));
    assert.ok(res.errors.some((e) => e.includes('verified github link without githubUrl')));
  });
});

describe('Phase R1: Timeline, Skills & Engineering Decisions Alignment', () => {
  test('Timeline reflects authentic chronological progression without implied senior employment', () => {
    assert.equal(fallbackTimeline.length, 6);
    const joinedText = fallbackTimeline.map((e) => `${e.dateDisplay} ${e.title} ${e.description}`).join(' ');

    assert.ok(joinedText.includes('Grade 9'));
    assert.ok(joinedText.includes('Python'));
    assert.ok(joinedText.includes('C, JavaScript'));
    assert.ok(joinedText.includes('2022'));
    assert.ok(joinedText.includes('University of Kelaniya'));
    assert.ok(joinedText.includes('Software Engineering & System Design'));

    assert.doesNotMatch(joinedText, /senior engineer|tech lead|years of industry/i);
  });

  test('Applied skills map strictly to real projects in the unified registry', () => {
    const validSlugs = new Set(getOrderedProjects().map((p) => p.slug));
    const applied = fallbackSkills.filter((s) => s.level === 'applied');

    for (const skill of applied) {
      assert.ok(
        skill.associatedProjectSlugs && skill.associatedProjectSlugs.length > 0,
        `Applied skill "${skill.name}" must link to at least one real project`
      );
      for (const slug of skill.associatedProjectSlugs) {
        assert.ok(validSlugs.has(slug), `Unknown project slug "${slug}" referenced by "${skill.name}"`);
      }
    }
  });

  test('Engineering decisions are explicitly categorized as project-grounded or learning-exploration', () => {
    assert.ok(fallbackADRs.length >= 4);
    for (const adr of fallbackADRs) {
      assert.ok(
        adr.decisionType === 'project-grounded' || adr.decisionType === 'learning-exploration',
        `ADR "${adr.id}" must declare decisionType`
      );
      assert.ok(
        adr.groundedProjectSlugs && adr.groundedProjectSlugs.length > 0,
        `ADR "${adr.id}" must reference groundedProjectSlugs`
      );
    }
  });
});

describe('Phase R1: Asset Readiness Inventory & Design System Foundation', () => {
  test('Asset inventory covers every project cleanly and flags awaiting evidence honestly', () => {
    const coverage = validateInventoryCoverage(fallbackProjects, PROJECT_ASSET_INVENTORY);
    assert.equal(coverage.valid, true, `Missing asset entries: ${coverage.missingSlugs.join(', ')}`);

    const summary = summarizePortfolioAssetReadiness();
    assert.equal(summary.totalProjects, 7);
    assert.ok(summary.missingScreenshotsProjects.length === 6);
    assert.ok(summary.missingRepoProjects.length === 7);

    const ecodropMissing = getMissingOwnerAssetsForProject('ecodrop');
    assert.ok(ecodropMissing.some((item) => item.category === 'ui-screenshots'));
    assert.ok(getAssetReadinessForProject('non-existent') === null);
  });

  test('Basalt Workbench design tokens match approved hex values in globals.css & basaltTokens.ts', () => {
    assert.equal(BASALT_COLORS.deepGround, '#08090C');
    assert.equal(BASALT_COLORS.matteBasalt, '#101218');
    assert.equal(BASALT_COLORS.machinedSlate, '#161A22');
    assert.equal(BASALT_COLORS.structuralRule, '#242936');
    assert.equal(BASALT_COLORS.ashChalk, '#EFE9E0');
    assert.equal(BASALT_COLORS.warmGraphite, '#9BA1AE');
    assert.equal(BASALT_COLORS.forgeAmber, '#FF5C00');
    assert.equal(BASALT_COLORS.solarBrass, '#E5A93C');
    assert.equal(BASALT_COLORS.blueprintOxide, '#60A5FA');
    assert.equal(BASALT_COLORS.verdigris, '#34D399');
    assert.equal(getBasaltAccentColor('execution'), '#FF5C00');

    const globalsCss = fs.readFileSync(path.resolve('src/app/globals.css'), 'utf8');
    for (const hex of Object.values(BASALT_COLORS)) {
      assert.ok(globalsCss.includes(hex), `globals.css missing Basalt token ${hex}`);
    }
  });

  test('R1 content, design, and primitive modules contain zero Three.js or R3F dependencies', () => {
    const filesToCheck = [
      'src/content/projects.ts',
      'src/content/skills.ts',
      'src/content/timeline.ts',
      'src/content/adrs.ts',
      'src/content/assetInventory.ts',
      'src/lib/content/projectRegistry.ts',
      'src/lib/content/assetReadiness.ts',
      'src/lib/design/basaltTokens.ts',
      'src/components/primitives/BasaltPrimitives.tsx',
    ];

    for (const relPath of filesToCheck) {
      const content = fs.readFileSync(path.resolve(relPath), 'utf8');
      assert.ok(!content.includes("from 'three'"), `${relPath} must not import three`);
      assert.ok(!content.includes('@react-three/fiber'), `${relPath} must not import @react-three/fiber`);
      assert.ok(!content.includes('@react-three/drei'), `${relPath} must not import @react-three/drei`);
    }
  });
});

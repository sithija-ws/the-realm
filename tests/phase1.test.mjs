// ==============================================================================
// THE REALM — Phase 1 Verification Test Suite
// Verifies: Shared Content Accuracy, Honesty Protocol, Zero-Fabrication, and Layout Integrity.
// ==============================================================================

import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { fallbackProfile } from '../src/content/profile.ts';
import { fallbackProjects } from '../src/content/projects.ts';
import { fallbackSkills } from '../src/content/skills.ts';
import { fallbackTimeline } from '../src/content/timeline.ts';
import { fallbackADRs } from '../src/content/adrs.ts';
import { fallbackSiteConfig } from '../src/content/siteConfig.ts';
import fs from 'node:fs';
import path from 'node:path';

describe('Phase 1: Personal Content Accuracy & Verified Facts', () => {
  test('Profile contains verified university, faculty, and specialization', () => {
    assert.equal(fallbackProfile.education.institution, 'University of Kelaniya');
    assert.equal(fallbackProfile.education.degree, 'BICT (Hons), Faculty of Computing & Technology');
    assert.equal(fallbackProfile.education.specialization, 'Software Systems');
  });

  test('Profile does not contain fabricated metrics, employment, or placeholder URLs', () => {
    assert.ok(!fallbackProfile.contactEmail.includes('[email-placeholder'));
    assert.ok(!fallbackProfile.contactEmail.includes('your-name'));
    assert.equal(fallbackProfile.githubUrl, undefined);
    assert.equal(fallbackProfile.linkedinUrl, undefined);
    assert.equal(fallbackProfile.resumePdfUrl, undefined);
  });

  test('Projects contain verified real-world platform: Edvora', () => {
    const edvora = fallbackProjects.find((p) => p.slug === 'edvora-learning-platform');
    assert.ok(edvora, 'Edvora case study must be present');
    assert.equal(edvora.title, 'Edvora: Tuition Learning Platform');
    assert.ok(edvora.techStack.some((t) => t.name.includes('Next.js')));
    assert.ok(edvora.techStack.some((t) => t.name.includes('Supabase')));
    assert.ok(edvora.techStack.some((t) => t.name.includes('PostgreSQL')));

    // Verify defensive security practices
    assert.ok(
      edvora.securityPractices.some((s) => s.includes('Row Level Security') || s.includes('RLS')),
      'Edvora must specify database-level Row Level Security'
    );
  });

  test('Projects contain verified architectural project: The Realm', () => {
    const realm = fallbackProjects.find((p) => p.slug === 'the-realm-portfolio');
    assert.ok(realm, 'The Realm case study must be present');
    assert.ok(realm.architectureSummary.includes('Dual-track') || realm.architectureSummary.includes('Route Groups'));
  });

  test('Skills adhere to Three-Tier Honesty Protocol', () => {
    const appliedSkills = fallbackSkills.filter((s) => s.level === 'applied');
    const foundationalSkills = fallbackSkills.filter((s) => s.level === 'foundational');

    assert.ok(appliedSkills.length >= 4, 'Must have applied competencies');
    assert.ok(foundationalSkills.length >= 2, 'Must have foundational academic competencies');

    // Applied must include verified stack
    const appliedNames = appliedSkills.map((s) => s.name.toLowerCase());
    assert.ok(appliedNames.some((n) => n.includes('next.js')));
    assert.ok(appliedNames.some((n) => n.includes('typescript')));
    assert.ok(appliedNames.some((n) => n.includes('supabase')));
  });

  test('ADRs document real architectural decisions', () => {
    assert.ok(fallbackADRs.length >= 2, 'Must have at least two documented ADRs');
    const adr001 = fallbackADRs.find((a) => a.slug.includes('dual-track'));
    const adr002 = fallbackADRs.find((a) => a.slug.includes('route-group'));

    assert.ok(adr001, 'ADR-001 (Dual-Track) must exist');
    assert.ok(adr002, 'ADR-002 (Route Group Isolation) must exist');
    assert.equal(adr001.status, 'accepted');
    assert.equal(adr002.status, 'accepted');
  });
});

describe('Phase 1: Route & Bundle Isolation Verification', () => {
  test('PublicLayout does not import Three.js, R3F, or LazyCanvas', () => {
    const layoutPath = path.resolve('src/app/(public)/layout.tsx');
    const content = fs.readFileSync(layoutPath, 'utf8');

    assert.ok(!content.includes('three'), 'PublicLayout must not import three');
    assert.ok(!content.includes('@react-three/fiber'), 'PublicLayout must not import @react-three/fiber');
    assert.ok(!content.includes('LazyCanvas'), 'PublicLayout must not mount LazyCanvas');
    assert.ok(!content.includes('BootOverlay'), 'PublicLayout must not mount BootOverlay in 2D mode');
  });

  test('SemanticPortfolio2D does not import Three.js or R3F', () => {
    const portfolioPath = path.resolve('src/components/fallback/SemanticPortfolio2D.tsx');
    const content = fs.readFileSync(portfolioPath, 'utf8');

    assert.ok(!content.includes("from 'three'"), 'SemanticPortfolio2D must not import three');
    assert.ok(!content.includes("from '@react-three/fiber'"), 'SemanticPortfolio2D must not import @react-three/fiber');
    assert.ok(!content.includes("from '@react-three/drei'"), 'SemanticPortfolio2D must not import @react-three/drei');
  });

  test('Resume page does not import 3D modules and supports print action', () => {
    const resumePath = path.resolve('src/app/(public)/resume/page.tsx');
    const content = fs.readFileSync(resumePath, 'utf8');

    assert.ok(!content.includes('three'), 'Resume page must not import three');
    assert.ok(content.includes('PrintButton'), 'Resume page must support print action');
  });
});

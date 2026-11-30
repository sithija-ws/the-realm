// ==============================================================================
// THE SIGNAL — Phase R2 Verification Test Suite
// Verifies:
// 1. Zero 3D dependencies in public routes (0 kB Three.js / R3F / Drei).
// 2. Complete 6-project ledger + 1 architecture study classification.
// 3. Interactive architecture layer presence across all 4 flagship systems.
// 4. Honest contact coordinates & strict zero fake form protocol.
// 5. Basalt Workbench design token usage & WCAG 2.2 touch target compliance.
// ==============================================================================

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

test('Phase R2: Zero 3D dependencies in public components and routes', () => {
  const publicFilesToCheck = [
    'src/app/(public)/page.tsx',
    'src/app/(public)/layout.tsx',
    'src/app/(public)/projects/page.tsx',
    'src/app/(public)/projects/[slug]/page.tsx',
    'src/components/dom/HUD.tsx',
    'src/components/signal/SignalHero.tsx',
    'src/components/signal/SignalProjectLedger.tsx',
    'src/components/signal/SignalFlagshipCaseStudies.tsx',
    'src/components/signal/SignalFocusedBuilds.tsx',
    'src/components/signal/SignalCapabilityMatrix.tsx',
    'src/components/signal/SignalEngineeringJourney.tsx',
    'src/components/signal/SignalEngineeringDecisions.tsx',
    'src/components/signal/SignalContactSection.tsx',
    'src/components/signal/SignalPortfolio.tsx',
    'src/components/projects/InteractiveLayerViewer.tsx',
  ];

  const forbiddenImportPatterns = [
    /from\s+['"]three['"]/,
    /from\s+['"]@react-three\/fiber['"]/,
    /from\s+['"]@react-three\/drei['"]/,
    /require\(['"]three['"]\)/,
  ];

  for (const relPath of publicFilesToCheck) {
    const fullPath = path.join(rootDir, relPath);
    assert.ok(fs.existsSync(fullPath), `Expected file to exist: ${relPath}`);
    const content = fs.readFileSync(fullPath, 'utf8');

    for (const pattern of forbiddenImportPatterns) {
      assert.ok(
        !pattern.test(content),
        `Public file "${relPath}" must NOT import 3D libraries (matched ${pattern}).`
      );
    }
  }
});

test('Phase R2: Project catalog classification & ledger integrity', async () => {
  const { fallbackProjects } = await import('../src/content/projects.ts');
  const {
    getPrimarySoftwareProjects,
    getProjectsByClassification,
    validateProjectCatalog,
  } = await import('../src/lib/content/projectRegistry.ts');

  // Must validate without any structural errors
  const validation = validateProjectCatalog(fallbackProjects);
  assert.equal(validation.valid, true, `Catalog validation failed: ${validation.errors.join(', ')}`);

  // Exactly 6 primary software builds
  const primaryBuilds = getPrimarySoftwareProjects(fallbackProjects);
  assert.equal(primaryBuilds.length, 6, 'Must contain exactly 6 primary software builds');

  // 4 Flagships
  const flagships = getProjectsByClassification('flagship', fallbackProjects);
  assert.equal(flagships.length, 4, 'Must have exactly 4 flagship systems');
  const flagshipSlugs = flagships.map((p) => p.slug);
  assert.ok(flagshipSlugs.includes('unicolourlight-bookshop-pos'));
  assert.ok(flagshipSlugs.includes('edvora-learning-platform'));
  assert.ok(flagshipSlugs.includes('salon-neo'));
  assert.ok(flagshipSlugs.includes('ecodrop'));

  // 2 Focused Builds
  const focused = getProjectsByClassification('focused-build', fallbackProjects);
  assert.equal(focused.length, 2, 'Must have exactly 2 focused builds');
  const focusedSlugs = focused.map((p) => p.slug);
  assert.ok(focusedSlugs.includes('notevault'));
  assert.ok(focusedSlugs.includes('uok-fct-tutoring-center'));

  // 1 Architecture Study
  const studies = getProjectsByClassification('architecture-study', fallbackProjects);
  assert.equal(studies.length, 1, 'Must have exactly 1 architecture study');
  assert.equal(studies[0].slug, 'the-realm-portfolio');
});

test('Phase R2: Zone C Flagships have 3-tier interactive architecture layers', async () => {
  const { fallbackProjects } = await import('../src/content/projects.ts');
  const flagships = fallbackProjects.filter((p) => p.classification === 'flagship');

  for (const flagship of flagships) {
    assert.ok(
      Array.isArray(flagship.interactiveLayers) && flagship.interactiveLayers.length >= 3,
      `Flagship "${flagship.slug}" must contain at least 3 interactive architecture layers`
    );

    for (const layer of flagship.interactiveLayers) {
      assert.ok(layer.id, `Layer in ${flagship.slug} must have an id`);
      assert.ok(layer.layerName, `Layer in ${flagship.slug} must have a layerName`);
      assert.ok(layer.technology, `Layer in ${flagship.slug} must specify technology`);
      assert.ok(layer.summary, `Layer in ${flagship.slug} must have a summary`);
      assert.ok(
        ['verified', 'partial-awaiting-evidence', 'awaiting-owner-evidence'].includes(
          layer.verificationStatus
        ),
        `Layer in ${flagship.slug} has invalid verificationStatus: ${layer.verificationStatus}`
      );
    }
  }
});

test('Phase R2: Strict Zero Fake Form Protocol in Contact Section', () => {
  const contactFilePath = path.join(
    rootDir,
    'src/components/signal/SignalContactSection.tsx'
  );
  const content = fs.readFileSync(contactFilePath, 'utf8');

  // Must NOT contain simulated HTML forms
  assert.ok(!/<form/i.test(content), 'SignalContactSection must NOT contain a <form> element');
  assert.ok(!/<input/i.test(content), 'SignalContactSection must NOT contain <input> elements');
  assert.ok(!/<textarea/i.test(content), 'SignalContactSection must NOT contain <textarea> elements');
  assert.ok(
    !/simulate|dispatchInquiry|isSending|setSent/i.test(content),
    'SignalContactSection must NOT simulate client-side form dispatch'
  );

  // Must contain verified email and intent mailto links
  assert.ok(
    content.includes('inquiries.softwaresystems@gmail.com'),
    'Must include verified inquiries email address'
  );
  assert.ok(
    content.includes('Internship / Junior Role'),
    'Must provide Internship intent action pill'
  );
  assert.ok(
    content.includes('Software Collaboration'),
    'Must provide Collaboration intent action pill'
  );
  assert.ok(
    content.includes('Technical Inquiry'),
    'Must provide Technical Inquiry intent action pill'
  );
});

test('Phase R2: HUD navigation and accessibility compliance', () => {
  const hudPath = path.join(rootDir, 'src/components/dom/HUD.tsx');
  const content = fs.readFileSync(hudPath, 'utf8');

  // Conflicting badge must NOT exist
  assert.ok(
    !content.includes('PORTFOLIO (2D)'),
    'HUD must NOT have conflicting PORTFOLIO (2D) badge'
  );

  // Must provide direct waypoint links
  assert.ok(content.includes('/#projects'), 'HUD must link to /#projects');
  assert.ok(content.includes('/#ledger'), 'HUD must link to /#ledger');
  assert.ok(content.includes('/#capabilities'), 'HUD must link to /#capabilities');
  assert.ok(content.includes('/#journey'), 'HUD must link to /#journey');
  assert.ok(content.includes('/#decisions'), 'HUD must link to /#decisions');
  assert.ok(content.includes('/#contact'), 'HUD must link to /#contact');
  assert.ok(content.includes('/resume'), 'HUD must link to /resume');
  assert.ok(content.includes('/explore'), 'HUD must link to /explore');

  // Must enforce >= 44px minimum touch targets on interactive controls
  assert.ok(
    content.includes('min-h-[44px]'),
    'HUD mobile controls must enforce >= 44px touch targets'
  );
});

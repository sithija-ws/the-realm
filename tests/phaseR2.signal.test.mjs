// ==============================================================================
// THE SIGNAL — Multi-Page Architecture & Identity Verification Test Suite
// Verifies:
// 1. Zero 3D dependencies across all multi-page routes and components (0 kB Three.js).
// 2. Personal identity accuracy: Sithija Himantha, UoK FCT, sithija.ws@gmail.com, WhatsApp.
// 3. Portrait image presence: public/images/portrait.jpg exists.
// 4. Multi-page routing: /, /projects, /projects/[slug], /engineering, /journey, /resume, /contact.
// 5. Complete 6-project ledger + 1 architecture study classification.
// 6. Interactive architecture layers on all 4 flagship systems.
// 7. Strict zero fake form protocol on contact page and contact components.
// 8. HUD navigation and WCAG 2.2 touch target compliance.
// ==============================================================================

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

test('Multi-Page THE SIGNAL: Zero 3D dependencies in public routes and components', () => {
  const publicFilesToCheck = [
    'src/app/(public)/page.tsx',
    'src/app/(public)/layout.tsx',
    'src/app/(public)/projects/page.tsx',
    'src/app/(public)/projects/[slug]/page.tsx',
    'src/app/(public)/engineering/page.tsx',
    'src/app/(public)/journey/page.tsx',
    'src/app/(public)/resume/page.tsx',
    'src/app/(public)/contact/page.tsx',
    'src/components/dom/HUD.tsx',
    'src/components/signal/SignalOverviewPage.tsx',
    'src/components/projects/ProjectDirectoryView.tsx',
    'src/components/projects/InteractiveLayerViewer.tsx',
    'src/components/contact/ContactActionsView.tsx',
    'src/components/signal/SignalCapabilityMatrix.tsx',
    'src/components/signal/SignalEngineeringJourney.tsx',
    'src/components/signal/SignalEngineeringDecisions.tsx',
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

test('Multi-Page THE SIGNAL: Personal identity, portrait asset and contact coordinates', async () => {
  const { fallbackProfile } = await import('../src/content/profile.ts');

  // Name & academic credentials
  assert.equal(fallbackProfile.fullName, 'Sithija Himantha');
  assert.equal(fallbackProfile.education.institution, 'University of Kelaniya');
  assert.equal(fallbackProfile.education.degree, 'BICT (Hons), Faculty of Computing & Technology');
  assert.equal(fallbackProfile.education.specialization, 'Software Systems');

  // Verified coordinates
  assert.equal(fallbackProfile.contactEmail, 'sithija.ws@gmail.com');
  assert.equal(fallbackProfile.whatsappNumber, '0787494303');
  assert.equal(fallbackProfile.whatsappUrl, 'https://wa.me/94787494303');

  // Portrait asset
  assert.equal(fallbackProfile.portraitUrl, '/images/portrait.jpg');
  const portraitPath = path.join(rootDir, 'public/images/portrait.jpg');
  assert.ok(fs.existsSync(portraitPath), 'Portrait photo must exist at public/images/portrait.jpg');
  const stat = fs.statSync(portraitPath);
  assert.ok(stat.size > 10000, 'Portrait image must be a valid non-empty image');
});

test('Multi-Page THE SIGNAL: Project catalog classification & ledger integrity', async () => {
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

test('Multi-Page THE SIGNAL: Flagships have 3-tier interactive architecture layers', async () => {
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

test('Multi-Page THE SIGNAL: Strict Zero Fake Form Protocol in Contact Views', () => {
  const contactFilePath = path.join(
    rootDir,
    'src/components/contact/ContactActionsView.tsx'
  );
  const content = fs.readFileSync(contactFilePath, 'utf8');

  // Must NOT contain simulated HTML forms
  assert.ok(!/<form/i.test(content), 'ContactActionsView must NOT contain a <form> element');
  assert.ok(!/<input/i.test(content), 'ContactActionsView must NOT contain <input> elements');
  assert.ok(!/<textarea/i.test(content), 'ContactActionsView must NOT contain <textarea> elements');
  assert.ok(
    !/simulate|dispatchInquiry|isSending|setSent/i.test(content),
    'ContactActionsView must NOT simulate client-side form dispatch'
  );

  // Must contain verified email, whatsapp, and intent mailto links
  assert.ok(
    content.includes('sithija.ws@gmail.com'),
    'Must include verified email address'
  );
  assert.ok(
    content.includes('wa.me/94787494303'),
    'Must include verified WhatsApp link'
  );
  assert.ok(
    content.includes('Internship / Junior Role Inquiry'),
    'Must provide Internship intent action pill'
  );
  assert.ok(
    content.includes('Software Project Collaboration'),
    'Must provide Collaboration intent action pill'
  );
  assert.ok(
    content.includes('Technical Systems Inquiry'),
    'Must provide Technical Systems Inquiry intent action pill'
  );
});

test('Multi-Page THE SIGNAL: HUD navigation across all 6 dedicated pages', () => {
  const hudPath = path.join(rootDir, 'src/components/dom/HUD.tsx');
  const content = fs.readFileSync(hudPath, 'utf8');

  // Conflicting badge must NOT exist
  assert.ok(
    !content.includes('PORTFOLIO (2D)'),
    'HUD must NOT have conflicting PORTFOLIO (2D) badge'
  );

  // Must provide direct multi-page route links
  assert.ok(content.includes('href: "/"') || content.includes("href: '/'"), 'HUD must link to /');
  assert.ok(content.includes('/projects'), 'HUD must link to /projects');
  assert.ok(content.includes('/engineering'), 'HUD must link to /engineering');
  assert.ok(content.includes('/journey'), 'HUD must link to /journey');
  assert.ok(content.includes('/resume'), 'HUD must link to /resume');
  assert.ok(content.includes('/contact'), 'HUD must link to /contact');
  assert.ok(content.includes('/explore'), 'HUD must link to /explore');

  // Must support aria-current for active page indication
  assert.ok(
    content.includes('aria-current={active ? \'page\' : undefined}'),
    'HUD must set aria-current="page" on active route'
  );

  // Must enforce >= 44px minimum touch targets on interactive controls
  assert.ok(
    content.includes('min-h-[44px]'),
    'HUD mobile controls must enforce >= 44px touch targets'
  );
});

// ==============================================================================
// THE REALM — Project Asset Readiness Inventory (Zero-Fabrication Registry)
// Explicitly tracks verified assets, conceptual schematics, and missing
// owner-supplied evidence across all portfolio projects.
// ==============================================================================

import type { AssetEvidenceStatus } from '@/types/content';

export type AssetCategory =
  | 'ui-screenshots'
  | 'architecture-diagram'
  | 'implemented-feature-scope'
  | 'github-repository'
  | 'live-deployment'
  | '3d-procedural-diorama';

export interface ProjectAssetChecklistItem {
  category: AssetCategory;
  status: AssetEvidenceStatus;
  canGenerateProcedurally: boolean;
  notes: string;
}

export interface ProjectAssetReadinessEntry {
  projectId: string;
  projectSlug: string;
  projectTitle: string;
  overallStatus: 'ready' | 'partial-conceptual-only' | 'awaiting-owner-evidence';
  checklist: ProjectAssetChecklistItem[];
}

export const PROJECT_ASSET_INVENTORY: ProjectAssetReadinessEntry[] = [
  {
    projectId: 'proj-unicolourlight-pos',
    projectSlug: 'unicolourlight-bookshop-pos',
    projectTitle: 'UnicolourLight Bookshop POS System',
    overallStatus: 'awaiting-owner-evidence',
    checklist: [
      {
        category: 'ui-screenshots',
        status: 'awaiting-owner-capture',
        canGenerateProcedurally: false,
        notes: 'Requires 2–3 real Java Swing desktop window screenshots (never generated artificially).',
      },
      {
        category: 'architecture-diagram',
        status: 'conceptual-schematic',
        canGenerateProcedurally: true,
        notes: 'Conceptual Swing → Java Logic → SQLite3 layering schematic can be illustrated; exact ER schema awaits owner verification.',
      },
      {
        category: 'implemented-feature-scope',
        status: 'not-provided',
        canGenerateProcedurally: false,
        notes: 'Verified Java/Swing/SQLite3 POS domain only; specific workflows await owner confirmation.',
      },
      {
        category: 'github-repository',
        status: 'not-provided',
        canGenerateProcedurally: false,
        notes: 'Repository URL unprovided.',
      },
      {
        category: '3d-procedural-diorama',
        status: 'conceptual-schematic',
        canGenerateProcedurally: true,
        notes: 'Desktop Terminal + SQLite plinth diorama planned procedurally for Space 02 (Phase R4).',
      },
    ],
  },
  {
    projectId: 'proj-edvora',
    projectSlug: 'edvora-learning-platform',
    projectTitle: 'Edvora: Tuition Learning Platform',
    overallStatus: 'partial-conceptual-only',
    checklist: [
      {
        category: 'ui-screenshots',
        status: 'awaiting-owner-capture',
        canGenerateProcedurally: false,
        notes: 'Requires real browser screenshots of student and instructor dashboards.',
      },
      {
        category: 'architecture-diagram',
        status: 'verified-asset',
        canGenerateProcedurally: true,
        notes: 'Existing EdvoraArchitectureDiagram SVG present in repo (upgradable to Basalt Workbench interactive layers in R2).',
      },
      {
        category: 'implemented-feature-scope',
        status: 'verified-asset',
        canGenerateProcedurally: false,
        notes: 'Core Next.js, Supabase, PostgreSQL RLS course & student management context verified.',
      },
      {
        category: 'github-repository',
        status: 'not-provided',
        canGenerateProcedurally: false,
        notes: 'Repository URL unprovided.',
      },
      {
        category: 'live-deployment',
        status: 'not-provided',
        canGenerateProcedurally: false,
        notes: 'Live deployment URL unprovided.',
      },
      {
        category: '3d-procedural-diorama',
        status: 'conceptual-schematic',
        canGenerateProcedurally: true,
        notes: 'Tiered Gateway + RLS barrier diorama planned procedurally for Space 02 (Phase R4).',
      },
    ],
  },
  {
    projectId: 'proj-salon-neo',
    projectSlug: 'salon-neo',
    projectTitle: 'Salon Neo',
    overallStatus: 'awaiting-owner-evidence',
    checklist: [
      {
        category: 'ui-screenshots',
        status: 'awaiting-owner-capture',
        canGenerateProcedurally: false,
        notes: 'Requires real Salon Neo web UI screenshots from owner.',
      },
      {
        category: 'architecture-diagram',
        status: 'conceptual-schematic',
        canGenerateProcedurally: true,
        notes: 'Conceptual Next.js + PostgreSQL diagram can be drawn; exact tables/routes await confirmation.',
      },
      {
        category: 'implemented-feature-scope',
        status: 'not-provided',
        canGenerateProcedurally: false,
        notes: 'Exact implemented booking/management capabilities await owner confirmation.',
      },
      {
        category: 'github-repository',
        status: 'not-provided',
        canGenerateProcedurally: false,
        notes: 'Repository URL unprovided.',
      },
      {
        category: 'live-deployment',
        status: 'not-provided',
        canGenerateProcedurally: false,
        notes: 'Live URL unprovided.',
      },
      {
        category: '3d-procedural-diorama',
        status: 'conceptual-schematic',
        canGenerateProcedurally: true,
        notes: 'Pavilion Frame diorama planned procedurally for Space 02 (Phase R4).',
      },
    ],
  },
  {
    projectId: 'proj-ecodrop',
    projectSlug: 'ecodrop',
    projectTitle: 'EcoDrop',
    overallStatus: 'awaiting-owner-evidence',
    checklist: [
      {
        category: 'ui-screenshots',
        status: 'awaiting-owner-capture',
        canGenerateProcedurally: false,
        notes: 'Requires 2–3 real portrait Android/iOS React Native captures.',
      },
      {
        category: 'architecture-diagram',
        status: 'conceptual-schematic',
        canGenerateProcedurally: true,
        notes: 'Conceptual React Native → Firebase illustration possible; specific Firebase services await verification.',
      },
      {
        category: 'implemented-feature-scope',
        status: 'not-provided',
        canGenerateProcedurally: false,
        notes: 'Exact mobile user flows and domain scope await owner confirmation.',
      },
      {
        category: 'github-repository',
        status: 'not-provided',
        canGenerateProcedurally: false,
        notes: 'Repository URL unprovided.',
      },
      {
        category: '3d-procedural-diorama',
        status: 'conceptual-schematic',
        canGenerateProcedurally: true,
        notes: 'Mobile Totem diorama planned procedurally for Space 02 (Phase R4).',
      },
    ],
  },
  {
    projectId: 'proj-notevault',
    projectSlug: 'notevault',
    projectTitle: 'NoteVault',
    overallStatus: 'awaiting-owner-evidence',
    checklist: [
      {
        category: 'ui-screenshots',
        status: 'awaiting-owner-capture',
        canGenerateProcedurally: false,
        notes: 'Requires real browser screenshots of NoteVault interface.',
      },
      {
        category: 'architecture-diagram',
        status: 'conceptual-schematic',
        canGenerateProcedurally: true,
        notes: 'Conceptual HTML/CSS3 → Python illustration ready; exact Python framework/persistence awaiting verification.',
      },
      {
        category: 'implemented-feature-scope',
        status: 'not-provided',
        canGenerateProcedurally: false,
        notes: 'Exact Python backend stack & implemented note features await owner confirmation.',
      },
      {
        category: 'github-repository',
        status: 'not-provided',
        canGenerateProcedurally: false,
        notes: 'Repository URL unprovided.',
      },
      {
        category: '3d-procedural-diorama',
        status: 'conceptual-schematic',
        canGenerateProcedurally: true,
        notes: 'Twin-Blade Vault monolith planned procedurally for Space 02 (Phase R4).',
      },
    ],
  },
  {
    projectId: 'proj-uok-fct-tutoring',
    projectSlug: 'uok-fct-tutoring-center',
    projectTitle: 'UOK FCT Tutoring Center Website',
    overallStatus: 'awaiting-owner-evidence',
    checklist: [
      {
        category: 'ui-screenshots',
        status: 'awaiting-owner-capture',
        canGenerateProcedurally: false,
        notes: 'Requires real screenshots of the UOK FCT Tutoring Center Website.',
      },
      {
        category: 'architecture-diagram',
        status: 'conceptual-schematic',
        canGenerateProcedurally: true,
        notes: 'Conceptual MERN stack flow ready; exact API routes & schemas await owner verification.',
      },
      {
        category: 'implemented-feature-scope',
        status: 'not-provided',
        canGenerateProcedurally: false,
        notes: 'Implemented modules and solo/team role boundaries await owner confirmation.',
      },
      {
        category: 'github-repository',
        status: 'not-provided',
        canGenerateProcedurally: false,
        notes: 'Repository URL unprovided.',
      },
      {
        category: 'live-deployment',
        status: 'not-provided',
        canGenerateProcedurally: false,
        notes: 'Deployment URL unprovided.',
      },
      {
        category: '3d-procedural-diorama',
        status: 'conceptual-schematic',
        canGenerateProcedurally: true,
        notes: 'Campus Conduit Ring plinth planned procedurally for Space 02 (Phase R4).',
      },
    ],
  },
  {
    projectId: 'proj-the-realm',
    projectSlug: 'the-realm-portfolio',
    projectTitle: 'The Realm: Interactive Engineering Portfolio',
    overallStatus: 'ready',
    checklist: [
      {
        category: 'architecture-diagram',
        status: 'verified-asset',
        canGenerateProcedurally: true,
        notes: 'Verified RealmArchitectureDiagram SVG and live codebase in this repository.',
      },
      {
        category: 'implemented-feature-scope',
        status: 'verified-asset',
        canGenerateProcedurally: false,
        notes: 'Verified directly from active repository source and automated test suites.',
      },
      {
        category: 'github-repository',
        status: 'not-provided',
        canGenerateProcedurally: false,
        notes: 'Public GitHub repository URL unprovided.',
      },
    ],
  },
];

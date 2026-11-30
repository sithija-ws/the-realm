// ==============================================================================
// THE REALM — Narrative Discovery Domain Types
// Strongly typed content schema decoupled from 3D meshes and world engine.
// ==============================================================================

import type { WorldId } from '@/lib/explore/worldTypes';

export type DiscoveryCategory =
  | 'vision'
  | 'origin'
  | 'learning'
  | 'engineering'
  | 'project'
  | 'horizon';

export type DiscoveryArtifactStyle =
  | 'monolith-stele'
  | 'suspended-prism'
  | 'architectural-plinth'
  | 'conduit-beacon'
  | 'horizon-crest';

export interface DiscoveryLink {
  label: string;
  href: string;
  isExternal?: boolean;
}

export interface DiscoveryEntry {
  id: string;
  category: DiscoveryCategory;
  categoryLabel: string;
  title: string;
  subtitle?: string;
  briefContent: string;
  extendedContent?: string[];
  highlights?: string[];
  techTags?: string[];
  links?: DiscoveryLink[];
  artifactStyle: DiscoveryArtifactStyle;
  accentColor?: string;
  hint?: string;
  worldId: WorldId;
  metadata?: {
    chapterTag?: string;
    timeframe?: string;
  };
}

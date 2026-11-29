// ==============================================================================
// THE REALM — Supabase PostgreSQL Database Schema Definitions
// ==============================================================================

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type CompetencyLevelEnum = 'applied' | 'foundational' | 'exploring';
export type ProjectCategoryEnum = 'system-architecture' | 'full-stack' | 'ai-systems' | 'mobile-systems';
export type PublicationStatusEnum = 'draft' | 'published' | 'archived';
export type ADRStatusEnum = 'accepted' | 'superseded' | 're-evaluated';
export type TimelineCategoryEnum = 'education' | 'project' | 'milestone' | 'hurdle' | 'research';
export type StorageBucketEnum = 'portfolio-media' | 'portfolio-documents';

export interface Database {
  public: {
    Tables: {
      admin_users: {
        Row: {
          id: string;
          auth_user_id: string;
          email: string;
          role: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          auth_user_id: string;
          email: string;
          role?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          auth_user_id?: string;
          email?: string;
          role?: string;
          created_at?: string;
        };
      };
      profiles: {
        Row: {
          id: string;
          full_name: string;
          title: string;
          headline: string;
          bio: string;
          engineering_philosophy: string;
          education_institution: string;
          education_degree: string;
          specialization: string;
          avatar_url: string | null;
          resume_pdf_url: string | null;
          contact_email: string;
          github_url: string | null;
          linkedin_url: string | null;
          location: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          full_name: string;
          title: string;
          headline: string;
          bio: string;
          engineering_philosophy: string;
          education_institution: string;
          education_degree: string;
          specialization: string;
          avatar_url?: string | null;
          resume_pdf_url?: string | null;
          contact_email: string;
          github_url?: string | null;
          linkedin_url?: string | null;
          location?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          full_name?: string;
          title?: string;
          headline?: string;
          bio?: string;
          engineering_philosophy?: string;
          education_institution?: string;
          education_degree?: string;
          specialization?: string;
          avatar_url?: string | null;
          resume_pdf_url?: string | null;
          contact_email?: string;
          github_url?: string | null;
          linkedin_url?: string | null;
          location?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      skill_categories: {
        Row: {
          id: string;
          name: string;
          slug: string;
          display_order: number;
          description: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          display_order?: number;
          description?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          slug?: string;
          display_order?: number;
          description?: string | null;
          created_at?: string;
        };
      };
      skills: {
        Row: {
          id: string;
          category_id: string;
          name: string;
          slug: string;
          level: CompetencyLevelEnum;
          experience_years: number | null;
          description: string;
          evidence_links: Json;
          is_published: boolean;
          display_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          category_id: string;
          name: string;
          slug: string;
          level?: CompetencyLevelEnum;
          experience_years?: number | null;
          description: string;
          evidence_links?: Json;
          is_published?: boolean;
          display_order?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          category_id?: string;
          name?: string;
          slug?: string;
          level?: CompetencyLevelEnum;
          experience_years?: number | null;
          description?: string;
          evidence_links?: Json;
          is_published?: boolean;
          display_order?: number;
          created_at?: string;
          updated_at?: string;
        };
      };
      projects: {
        Row: {
          id: string;
          title: string;
          slug: string;
          summary: string;
          description: string;
          category: ProjectCategoryEnum;
          cover_image_url: string | null;
          gallery_urls: Json;
          problem_statement: string;
          objectives: string;
          architecture_summary: string;
          architecture_diagram_url: string | null;
          tech_stack: Json;
          challenges: Json;
          solutions: Json;
          security_practices: Json;
          testing_strategy: Json;
          performance_metrics: Json;
          lessons_learned: Json;
          future_roadmap: Json;
          github_url: string | null;
          live_url: string | null;
          publication_status: PublicationStatusEnum;
          is_featured: boolean;
          display_order: number;
          created_at: string;
          updated_at: string;
          published_at: string | null;
        };
        Insert: {
          id?: string;
          title: string;
          slug: string;
          summary: string;
          description: string;
          category: ProjectCategoryEnum;
          cover_image_url?: string | null;
          gallery_urls?: Json;
          problem_statement: string;
          objectives: string;
          architecture_summary: string;
          architecture_diagram_url?: string | null;
          tech_stack?: Json;
          challenges?: Json;
          solutions?: Json;
          security_practices?: Json;
          testing_strategy?: Json;
          performance_metrics?: Json;
          lessons_learned?: Json;
          future_roadmap?: Json;
          github_url?: string | null;
          live_url?: string | null;
          publication_status?: PublicationStatusEnum;
          is_featured?: boolean;
          display_order?: number;
          created_at?: string;
          updated_at?: string;
          published_at?: string | null;
        };
        Update: {
          id?: string;
          title?: string;
          slug?: string;
          summary?: string;
          description?: string;
          category?: ProjectCategoryEnum;
          cover_image_url?: string | null;
          gallery_urls?: Json;
          problem_statement?: string;
          objectives?: string;
          architecture_summary?: string;
          architecture_diagram_url?: string | null;
          tech_stack?: Json;
          challenges?: Json;
          solutions?: Json;
          security_practices?: Json;
          testing_strategy?: Json;
          performance_metrics?: Json;
          lessons_learned?: Json;
          future_roadmap?: Json;
          github_url?: string | null;
          live_url?: string | null;
          publication_status?: PublicationStatusEnum;
          is_featured?: boolean;
          display_order?: number;
          created_at?: string;
          updated_at?: string;
          published_at?: string | null;
        };
      };
      project_skills: {
        Row: {
          project_id: string;
          skill_id: string;
        };
        Insert: {
          project_id: string;
          skill_id: string;
        };
        Update: {
          project_id?: string;
          skill_id?: string;
        };
      };
      engineering_case_studies: {
        Row: {
          id: string;
          title: string;
          slug: string;
          date_display: string;
          status: ADRStatusEnum;
          context: string;
          decision: string;
          alternatives_considered: Json;
          consequences: Json;
          testing_evidence: Json;
          performance_improvements: Json;
          security_practices: Json;
          display_order: number;
          is_published: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          slug: string;
          date_display: string;
          status?: ADRStatusEnum;
          context: string;
          decision: string;
          alternatives_considered?: Json;
          consequences?: Json;
          testing_evidence?: Json;
          performance_improvements?: Json;
          security_practices?: Json;
          display_order?: number;
          is_published?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          slug?: string;
          date_display?: string;
          status?: ADRStatusEnum;
          context?: string;
          decision?: string;
          alternatives_considered?: Json;
          consequences?: Json;
          testing_evidence?: Json;
          performance_improvements?: Json;
          security_practices?: Json;
          display_order?: number;
          is_published?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      timeline_entries: {
        Row: {
          id: string;
          category: TimelineCategoryEnum;
          title: string;
          date_display: string;
          event_date: string;
          description: string;
          takeaway: string;
          associated_media_url: string | null;
          display_order: number;
          is_published: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          category: TimelineCategoryEnum;
          title: string;
          date_display: string;
          event_date: string;
          description: string;
          takeaway: string;
          associated_media_url?: string | null;
          display_order?: number;
          is_published?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          category?: TimelineCategoryEnum;
          title?: string;
          date_display?: string;
          event_date?: string;
          description?: string;
          takeaway?: string;
          associated_media_url?: string | null;
          display_order?: number;
          is_published?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      media_assets: {
        Row: {
          id: string;
          filename: string;
          storage_path: string;
          public_url: string;
          mime_type: string;
          file_size_bytes: number;
          alt_text: string;
          caption: string | null;
          bucket: StorageBucketEnum;
          width: number | null;
          height: number | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          filename: string;
          storage_path: string;
          public_url: string;
          mime_type: string;
          file_size_bytes: number;
          alt_text: string;
          caption?: string | null;
          bucket?: StorageBucketEnum;
          width?: number | null;
          height?: number | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          filename?: string;
          storage_path?: string;
          public_url?: string;
          mime_type?: string;
          file_size_bytes?: number;
          alt_text?: string;
          caption?: string | null;
          bucket?: StorageBucketEnum;
          width?: number | null;
          height?: number | null;
          created_at?: string;
        };
      };
      site_configuration: {
        Row: {
          id: string;
          hero_title: string;
          hero_subtitle: string;
          hero_philosophy: string;
          chapter_visibility: Json;
          seo_title: string;
          seo_description: string;
          og_image_url: string | null;
          contact_email: string;
          github_url: string | null;
          linkedin_url: string | null;
          is_3d_enabled_default: boolean;
          updated_at: string;
        };
        Insert: {
          id?: string;
          hero_title: string;
          hero_subtitle: string;
          hero_philosophy: string;
          chapter_visibility?: Json;
          seo_title: string;
          seo_description: string;
          og_image_url?: string | null;
          contact_email: string;
          github_url?: string | null;
          linkedin_url?: string | null;
          is_3d_enabled_default?: boolean;
          updated_at?: string;
        };
        Update: {
          id?: string;
          hero_title?: string;
          hero_subtitle?: string;
          hero_philosophy?: string;
          chapter_visibility?: Json;
          seo_title?: string;
          seo_description?: string;
          og_image_url?: string | null;
          contact_email?: string;
          github_url?: string | null;
          linkedin_url?: string | null;
          is_3d_enabled_default?: boolean;
          updated_at?: string;
        };
      };
    };
    Functions: {
      is_admin: {
        Args: Record<string, never>;
        Returns: boolean;
      };
    };
  };
}

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      appointments: {
        Row: {
          campaign_id: string | null
          created_at: string
          created_by: string | null
          duration_min: number
          id: string
          notes: string | null
          responsible: string
          scheduled_at: string
          status: Database["public"]["Enums"]["appointment_status"]
          submission_id: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          campaign_id?: string | null
          created_at?: string
          created_by?: string | null
          duration_min?: number
          id?: string
          notes?: string | null
          responsible: string
          scheduled_at: string
          status?: Database["public"]["Enums"]["appointment_status"]
          submission_id: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          campaign_id?: string | null
          created_at?: string
          created_by?: string | null
          duration_min?: number
          id?: string
          notes?: string | null
          responsible?: string
          scheduled_at?: string
          status?: Database["public"]["Enums"]["appointment_status"]
          submission_id?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "appointments_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointments_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "form_submissions"
            referencedColumns: ["id"]
          },
        ]
      }
      campaign_assets: {
        Row: {
          campaign_id: string
          created_at: string
          created_by: string | null
          id: string
          kind: string
          mime_type: string | null
          original_filename: string | null
          storage_bucket: string
          storage_path: string
        }
        Insert: {
          campaign_id: string
          created_at?: string
          created_by?: string | null
          id?: string
          kind?: string
          mime_type?: string | null
          original_filename?: string | null
          storage_bucket: string
          storage_path: string
        }
        Update: {
          campaign_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
          kind?: string
          mime_type?: string | null
          original_filename?: string | null
          storage_bucket?: string
          storage_path?: string
        }
        Relationships: [
          {
            foreignKeyName: "campaign_assets_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      campaign_events: {
        Row: {
          campaign_id: string
          created_at: string
          created_by: string | null
          event_type: string
          id: string
          next_phase: Database["public"]["Enums"]["campaign_phase"] | null
          next_status: Database["public"]["Enums"]["campaign_status"] | null
          note: string | null
          prev_phase: Database["public"]["Enums"]["campaign_phase"] | null
          prev_status: Database["public"]["Enums"]["campaign_status"] | null
        }
        Insert: {
          campaign_id: string
          created_at?: string
          created_by?: string | null
          event_type: string
          id?: string
          next_phase?: Database["public"]["Enums"]["campaign_phase"] | null
          next_status?: Database["public"]["Enums"]["campaign_status"] | null
          note?: string | null
          prev_phase?: Database["public"]["Enums"]["campaign_phase"] | null
          prev_status?: Database["public"]["Enums"]["campaign_status"] | null
        }
        Update: {
          campaign_id?: string
          created_at?: string
          created_by?: string | null
          event_type?: string
          id?: string
          next_phase?: Database["public"]["Enums"]["campaign_phase"] | null
          next_status?: Database["public"]["Enums"]["campaign_status"] | null
          note?: string | null
          prev_phase?: Database["public"]["Enums"]["campaign_phase"] | null
          prev_status?: Database["public"]["Enums"]["campaign_status"] | null
        }
        Relationships: [
          {
            foreignKeyName: "campaign_events_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      campaigns: {
        Row: {
          created_at: string
          created_by: string | null
          development_id: string
          end_date: string | null
          id: string
          landing_url: string | null
          messages_ad_sets: string | null
          messages_planned_date: string | null
          messages_started_at: string | null
          monthly_budget: number | null
          name: string
          notes: string | null
          phase: Database["public"]["Enums"]["campaign_phase"]
          pipeline_stage: Database["public"]["Enums"]["campaign_pipeline_stage"]
          remarketing_ad_sets: string | null
          remarketing_planned_date: string | null
          remarketing_started_at: string | null
          remarketing_ugc_spec: string | null
          start_date: string | null
          status: Database["public"]["Enums"]["campaign_status"]
          traffic_ad_sets: string | null
          traffic_planned_date: string | null
          traffic_started_at: string | null
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          development_id: string
          end_date?: string | null
          id?: string
          landing_url?: string | null
          messages_ad_sets?: string | null
          messages_planned_date?: string | null
          messages_started_at?: string | null
          monthly_budget?: number | null
          name: string
          notes?: string | null
          phase?: Database["public"]["Enums"]["campaign_phase"]
          pipeline_stage?: Database["public"]["Enums"]["campaign_pipeline_stage"]
          remarketing_ad_sets?: string | null
          remarketing_planned_date?: string | null
          remarketing_started_at?: string | null
          remarketing_ugc_spec?: string | null
          start_date?: string | null
          status?: Database["public"]["Enums"]["campaign_status"]
          traffic_ad_sets?: string | null
          traffic_planned_date?: string | null
          traffic_started_at?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          development_id?: string
          end_date?: string | null
          id?: string
          landing_url?: string | null
          messages_ad_sets?: string | null
          messages_planned_date?: string | null
          messages_started_at?: string | null
          monthly_budget?: number | null
          name?: string
          notes?: string | null
          phase?: Database["public"]["Enums"]["campaign_phase"]
          pipeline_stage?: Database["public"]["Enums"]["campaign_pipeline_stage"]
          remarketing_ad_sets?: string | null
          remarketing_planned_date?: string | null
          remarketing_started_at?: string | null
          remarketing_ugc_spec?: string | null
          start_date?: string | null
          status?: Database["public"]["Enums"]["campaign_status"]
          traffic_ad_sets?: string | null
          traffic_planned_date?: string | null
          traffic_started_at?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "campaigns_development_id_fkey"
            columns: ["development_id"]
            isOneToOne: false
            referencedRelation: "developments"
            referencedColumns: ["id"]
          },
        ]
      }
      closing_checklist_items: {
        Row: {
          closing_id: string
          created_at: string
          created_by: string | null
          done_at: string | null
          id: string
          is_done: boolean
          note: string | null
          sort_order: number
          title: string
        }
        Insert: {
          closing_id: string
          created_at?: string
          created_by?: string | null
          done_at?: string | null
          id?: string
          is_done?: boolean
          note?: string | null
          sort_order?: number
          title: string
        }
        Update: {
          closing_id?: string
          created_at?: string
          created_by?: string | null
          done_at?: string | null
          id?: string
          is_done?: boolean
          note?: string | null
          sort_order?: number
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "closing_checklist_items_closing_id_fkey"
            columns: ["closing_id"]
            isOneToOne: false
            referencedRelation: "closings"
            referencedColumns: ["id"]
          },
        ]
      }
      closing_documents: {
        Row: {
          closing_id: string
          created_at: string
          created_by: string | null
          id: string
          kind: string
          mime_type: string | null
          original_filename: string | null
          storage_bucket: string
          storage_path: string
        }
        Insert: {
          closing_id: string
          created_at?: string
          created_by?: string | null
          id?: string
          kind: string
          mime_type?: string | null
          original_filename?: string | null
          storage_bucket: string
          storage_path: string
        }
        Update: {
          closing_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
          kind?: string
          mime_type?: string | null
          original_filename?: string | null
          storage_bucket?: string
          storage_path?: string
        }
        Relationships: [
          {
            foreignKeyName: "closing_documents_closing_id_fkey"
            columns: ["closing_id"]
            isOneToOne: false
            referencedRelation: "closings"
            referencedColumns: ["id"]
          },
        ]
      }
      closings: {
        Row: {
          anticipo_amount: number | null
          anticipo_currency: string
          anticipo_paid_at: string | null
          created_at: string
          created_by: string | null
          escritura_status: Database["public"]["Enums"]["escritura_status"]
          id: string
          lost_reason: string | null
          notes: string | null
          status: Database["public"]["Enums"]["closing_status"]
          updated_at: string
          updated_by: string | null
          visit_id: string
        }
        Insert: {
          anticipo_amount?: number | null
          anticipo_currency?: string
          anticipo_paid_at?: string | null
          created_at?: string
          created_by?: string | null
          escritura_status?: Database["public"]["Enums"]["escritura_status"]
          id?: string
          lost_reason?: string | null
          notes?: string | null
          status?: Database["public"]["Enums"]["closing_status"]
          updated_at?: string
          updated_by?: string | null
          visit_id: string
        }
        Update: {
          anticipo_amount?: number | null
          anticipo_currency?: string
          anticipo_paid_at?: string | null
          created_at?: string
          created_by?: string | null
          escritura_status?: Database["public"]["Enums"]["escritura_status"]
          id?: string
          lost_reason?: string | null
          notes?: string | null
          status?: Database["public"]["Enums"]["closing_status"]
          updated_at?: string
          updated_by?: string | null
          visit_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "closings_visit_id_fkey"
            columns: ["visit_id"]
            isOneToOne: false
            referencedRelation: "visits"
            referencedColumns: ["id"]
          },
        ]
      }
      development_assets: {
        Row: {
          created_at: string
          created_by: string | null
          development_id: string
          id: string
          kind: Database["public"]["Enums"]["development_asset_kind"]
          mime_type: string | null
          original_filename: string | null
          sort_order: number
          storage_bucket: string
          storage_path: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          development_id: string
          id?: string
          kind: Database["public"]["Enums"]["development_asset_kind"]
          mime_type?: string | null
          original_filename?: string | null
          sort_order?: number
          storage_bucket: string
          storage_path: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          development_id?: string
          id?: string
          kind?: Database["public"]["Enums"]["development_asset_kind"]
          mime_type?: string | null
          original_filename?: string | null
          sort_order?: number
          storage_bucket?: string
          storage_path?: string
        }
        Relationships: [
          {
            foreignKeyName: "development_assets_development_id_fkey"
            columns: ["development_id"]
            isOneToOne: false
            referencedRelation: "developments"
            referencedColumns: ["id"]
          },
        ]
      }
      developments: {
        Row: {
          agreement_partner: string
          commission_pct: number
          created_at: string
          created_by: string | null
          id: string
          location_colony: string
          location_municipality: string
          name: string
          price_range: string | null
          slug: string
          stage: Database["public"]["Enums"]["development_stage"]
          status: Database["public"]["Enums"]["development_status"]
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          agreement_partner: string
          commission_pct?: number
          created_at?: string
          created_by?: string | null
          id?: string
          location_colony: string
          location_municipality: string
          name: string
          price_range?: string | null
          slug: string
          stage?: Database["public"]["Enums"]["development_stage"]
          status?: Database["public"]["Enums"]["development_status"]
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          agreement_partner?: string
          commission_pct?: number
          created_at?: string
          created_by?: string | null
          id?: string
          location_colony?: string
          location_municipality?: string
          name?: string
          price_range?: string | null
          slug?: string
          stage?: Database["public"]["Enums"]["development_stage"]
          status?: Database["public"]["Enums"]["development_status"]
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      form_submissions: {
        Row: {
          apartment_interest: string | null
          contacted_at: string | null
          contacted_by: string | null
          created_at: string
          email: string
          form_source: string
          id: string
          last_name: string | null
          message: string | null
          name: string
          phone: string
          status: string
        }
        Insert: {
          apartment_interest?: string | null
          contacted_at?: string | null
          contacted_by?: string | null
          created_at?: string
          email: string
          form_source: string
          id?: string
          last_name?: string | null
          message?: string | null
          name: string
          phone: string
          status?: string
        }
        Update: {
          apartment_interest?: string | null
          contacted_at?: string | null
          contacted_by?: string | null
          created_at?: string
          email?: string
          form_source?: string
          id?: string
          last_name?: string | null
          message?: string | null
          name?: string
          phone?: string
          status?: string
        }
        Relationships: []
      }
      project_visibility: {
        Row: {
          is_visible: boolean
          slug: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          is_visible?: boolean
          slug: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          is_visible?: boolean
          slug?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      visits: {
        Row: {
          appointment_id: string
          created_at: string
          created_by: string | null
          id: string
          next_action_at: string | null
          next_action_note: string | null
          notes: string | null
          responsible: string
          status: Database["public"]["Enums"]["visit_status"]
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          appointment_id: string
          created_at?: string
          created_by?: string | null
          id?: string
          next_action_at?: string | null
          next_action_note?: string | null
          notes?: string | null
          responsible: string
          status?: Database["public"]["Enums"]["visit_status"]
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          appointment_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
          next_action_at?: string | null
          next_action_note?: string | null
          notes?: string | null
          responsible?: string
          status?: Database["public"]["Enums"]["visit_status"]
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "visits_appointment_id_fkey"
            columns: ["appointment_id"]
            isOneToOne: false
            referencedRelation: "appointments"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role:
        | "admin"
        | "moderator"
        | "user"
        | "proyectos"
        | "creativo"
        | "perfilamiento"
        | "visitas"
        | "legal"
        | "dueno"
      appointment_status:
        | "pendiente"
        | "confirmada"
        | "reprogramada"
        | "no_show"
      campaign_phase:
        | "brief"
        | "produccion"
        | "lanzamiento"
        | "optimizacion"
        | "cierre"
      campaign_pipeline_stage:
        | "preparacion"
        | "trafico_activo"
        | "optimizacion_mensajes"
        | "remarketing_ugc"
        | "pausado"
        | "cerrado"
      campaign_status: "planeada" | "activa" | "pausada" | "cerrada"
      closing_status: "en_proceso" | "ganado" | "perdido"
      development_asset_kind: "foto" | "brochure"
      development_stage: "preventa" | "entrega_inmediata" | "oferta" | "otro"
      development_status:
        | "registrado"
        | "material_recibido"
        | "listo_para_campana"
        | "en_campana"
        | "pausado"
        | "cerrado"
      escritura_status: "sin_iniciar" | "en_proceso" | "firmada" | "inscrita"
      visit_status: "agendada" | "realizada" | "seguimiento" | "cerrada"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: [
        "admin",
        "moderator",
        "user",
        "proyectos",
        "creativo",
        "perfilamiento",
        "visitas",
        "legal",
        "dueno",
      ],
      appointment_status: [
        "pendiente",
        "confirmada",
        "reprogramada",
        "no_show",
      ],
      campaign_phase: [
        "brief",
        "produccion",
        "lanzamiento",
        "optimizacion",
        "cierre",
      ],
      campaign_pipeline_stage: [
        "preparacion",
        "trafico_activo",
        "optimizacion_mensajes",
        "remarketing_ugc",
        "pausado",
        "cerrado",
      ],
      campaign_status: ["planeada", "activa", "pausada", "cerrada"],
      closing_status: ["en_proceso", "ganado", "perdido"],
      development_asset_kind: ["foto", "brochure"],
      development_stage: ["preventa", "entrega_inmediata", "oferta", "otro"],
      development_status: [
        "registrado",
        "material_recibido",
        "listo_para_campana",
        "en_campana",
        "pausado",
        "cerrado",
      ],
      escritura_status: ["sin_iniciar", "en_proceso", "firmada", "inscrita"],
      visit_status: ["agendada", "realizada", "seguimiento", "cerrada"],
    },
  },
} as const

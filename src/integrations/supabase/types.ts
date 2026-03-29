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
    PostgrestVersion: "14.4"
  }
  public: {
    Tables: {
      community_reports: {
        Row: {
          id: string
          queue_minutes: number | null
          reported_at: string
          shop_id: string
          stock_available: boolean
          user_id: string
        }
        Insert: {
          id?: string
          queue_minutes?: number | null
          reported_at?: string
          shop_id: string
          stock_available?: boolean
          user_id: string
        }
        Update: {
          id?: string
          queue_minutes?: number | null
          reported_at?: string
          shop_id?: string
          stock_available?: boolean
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "community_reports_shop_id_fkey"
            columns: ["shop_id"]
            isOneToOne: false
            referencedRelation: "shops"
            referencedColumns: ["id"]
          },
        ]
      }
      complaints: {
        Row: {
          complaint_en: string | null
          complaint_ta: string | null
          created_at: string
          expected_quantity: number
          formal_letter: string | null
          grievance_id: string | null
          id: string
          item: string
          received_quantity: number
          status: string
          user_id: string
        }
        Insert: {
          complaint_en?: string | null
          complaint_ta?: string | null
          created_at?: string
          expected_quantity: number
          formal_letter?: string | null
          grievance_id?: string | null
          id?: string
          item: string
          received_quantity: number
          status?: string
          user_id: string
        }
        Update: {
          complaint_en?: string | null
          complaint_ta?: string | null
          created_at?: string
          expected_quantity?: number
          formal_letter?: string | null
          grievance_id?: string | null
          id?: string
          item?: string
          received_quantity?: number
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "complaints_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "ration_users"
            referencedColumns: ["id"]
          },
        ]
      }
      entitlements: {
        Row: {
          created_at: string
          distribution_date: string
          id: string
          kerosene_litre: number
          month: string
          rice_kg: number
          sugar_kg: number
          user_id: string
        }
        Insert: {
          created_at?: string
          distribution_date?: string
          id?: string
          kerosene_litre?: number
          month?: string
          rice_kg?: number
          sugar_kg?: number
          user_id: string
        }
        Update: {
          created_at?: string
          distribution_date?: string
          id?: string
          kerosene_litre?: number
          month?: string
          rice_kg?: number
          sugar_kg?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "entitlements_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "ration_users"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          action_url: string | null
          created_at: string
          id: string
          is_read: boolean
          message_en: string
          message_ta: string
          type: string
          user_id: string
        }
        Insert: {
          action_url?: string | null
          created_at?: string
          id?: string
          is_read?: boolean
          message_en: string
          message_ta: string
          type?: string
          user_id: string
        }
        Update: {
          action_url?: string | null
          created_at?: string
          id?: string
          is_read?: boolean
          message_en?: string
          message_ta?: string
          type?: string
          user_id?: string
        }
        Relationships: []
      }
      ration_users: {
        Row: {
          created_at: string
          family_members: number
          id: string
          mobile: string
          name: string
          name_ta: string | null
          ration_shop_id: string | null
        }
        Insert: {
          created_at?: string
          family_members?: number
          id?: string
          mobile: string
          name: string
          name_ta?: string | null
          ration_shop_id?: string | null
        }
        Update: {
          created_at?: string
          family_members?: number
          id?: string
          mobile?: string
          name?: string
          name_ta?: string | null
          ration_shop_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ration_users_ration_shop_id_fkey"
            columns: ["ration_shop_id"]
            isOneToOne: false
            referencedRelation: "shops"
            referencedColumns: ["id"]
          },
        ]
      }
      shop_scores: {
        Row: {
          avg_queue_time: number
          grade: string
          id: string
          month: string
          report_count: number
          shop_id: string
          shortfall_rate: number
          stock_reliability: number
        }
        Insert: {
          avg_queue_time?: number
          grade?: string
          id?: string
          month: string
          report_count?: number
          shop_id: string
          shortfall_rate?: number
          stock_reliability?: number
        }
        Update: {
          avg_queue_time?: number
          grade?: string
          id?: string
          month?: string
          report_count?: number
          shop_id?: string
          shortfall_rate?: number
          stock_reliability?: number
        }
        Relationships: [
          {
            foreignKeyName: "shop_scores_shop_id_fkey"
            columns: ["shop_id"]
            isOneToOne: false
            referencedRelation: "shops"
            referencedColumns: ["id"]
          },
        ]
      }
      shops: {
        Row: {
          id: string
          name: string
          name_ta: string
          status: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          name_ta: string
          status?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          name_ta?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      user_preferences: {
        Row: {
          call_alerts: boolean
          id: string
          language: string
          reminder_days_before_month_end: number
          user_id: string
          whatsapp_alerts: boolean
        }
        Insert: {
          call_alerts?: boolean
          id?: string
          language?: string
          reminder_days_before_month_end?: number
          user_id: string
          whatsapp_alerts?: boolean
        }
        Update: {
          call_alerts?: boolean
          id?: string
          language?: string
          reminder_days_before_month_end?: number
          user_id?: string
          whatsapp_alerts?: boolean
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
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
    Enums: {},
  },
} as const

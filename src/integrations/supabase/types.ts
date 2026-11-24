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
      blog_categories: {
        Row: {
          created_at: string
          id: string
          name: string
          sort_order: number
        }
        Insert: {
          created_at?: string
          id?: string
          name: string
          sort_order?: number
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          sort_order?: number
        }
        Relationships: []
      }
      blog_posts: {
        Row: {
          category_id: string | null
          content: string | null
          created_at: string
          excerpt: string | null
          id: string
          is_published: boolean
          published_at: string | null
          title: string
        }
        Insert: {
          category_id?: string | null
          content?: string | null
          created_at?: string
          excerpt?: string | null
          id?: string
          is_published?: boolean
          published_at?: string | null
          title: string
        }
        Update: {
          category_id?: string | null
          content?: string | null
          created_at?: string
          excerpt?: string | null
          id?: string
          is_published?: boolean
          published_at?: string | null
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "blog_posts_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "blog_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      call_bookings: {
        Row: {
          created_at: string
          email: string
          id: string
          message: string | null
          name: string
          phone: string | null
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          message?: string | null
          name: string
          phone?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          message?: string | null
          name?: string
          phone?: string | null
        }
        Relationships: []
      }
      compatibility_check_submissions: {
        Row: {
          age_range: string | null
          buying_readiness: number
          coping_style: string
          coping_style_other: string | null
          created_at: string
          desired_outcome: string
          desired_outcome_other: string | null
          email: string
          emotional_load: number
          full_name: string
          healing_readiness: string
          id: string
          journey_duration: string | null
          journey_stage: string
          location: string | null
          medical_context: string[] | null
          open_text: string | null
          phone: string
          primary_pain: string
          primary_pain_other: string | null
          referral_source: string | null
          support_level: string
        }
        Insert: {
          age_range?: string | null
          buying_readiness?: number
          coping_style: string
          coping_style_other?: string | null
          created_at?: string
          desired_outcome: string
          desired_outcome_other?: string | null
          email: string
          emotional_load?: number
          full_name: string
          healing_readiness: string
          id?: string
          journey_duration?: string | null
          journey_stage: string
          location?: string | null
          medical_context?: string[] | null
          open_text?: string | null
          phone: string
          primary_pain: string
          primary_pain_other?: string | null
          referral_source?: string | null
          support_level: string
        }
        Update: {
          age_range?: string | null
          buying_readiness?: number
          coping_style?: string
          coping_style_other?: string | null
          created_at?: string
          desired_outcome?: string
          desired_outcome_other?: string | null
          email?: string
          emotional_load?: number
          full_name?: string
          healing_readiness?: string
          id?: string
          journey_duration?: string | null
          journey_stage?: string
          location?: string | null
          medical_context?: string[] | null
          open_text?: string | null
          phone?: string
          primary_pain?: string
          primary_pain_other?: string | null
          referral_source?: string | null
          support_level?: string
        }
        Relationships: []
      }
      contact_submissions: {
        Row: {
          created_at: string
          email: string
          id: string
          inquiry_type: string | null
          message: string
          name: string
          phone: string | null
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          inquiry_type?: string | null
          message: string
          name: string
          phone?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          inquiry_type?: string | null
          message?: string
          name?: string
          phone?: string | null
        }
        Relationships: []
      }
      download_events: {
        Row: {
          created_at: string
          file_href: string | null
          id: string
          lead_email: string | null
          lead_id: string | null
          lead_name: string | null
          product_slug: string
          product_title: string | null
          referrer: string | null
          resource_id: string
          resource_label: string | null
          resource_type: string | null
          source: string | null
          user_agent: string | null
        }
        Insert: {
          created_at?: string
          file_href?: string | null
          id?: string
          lead_email?: string | null
          lead_id?: string | null
          lead_name?: string | null
          product_slug: string
          product_title?: string | null
          referrer?: string | null
          resource_id: string
          resource_label?: string | null
          resource_type?: string | null
          source?: string | null
          user_agent?: string | null
        }
        Update: {
          created_at?: string
          file_href?: string | null
          id?: string
          lead_email?: string | null
          lead_id?: string | null
          lead_name?: string | null
          product_slug?: string
          product_title?: string | null
          referrer?: string | null
          resource_id?: string
          resource_label?: string | null
          resource_type?: string | null
          source?: string | null
          user_agent?: string | null
        }
        Relationships: []
      }
      faqs: {
        Row: {
          answer: string
          created_at: string
          id: string
          is_published: boolean
          question: string
          sort_order: number
        }
        Insert: {
          answer: string
          created_at?: string
          id?: string
          is_published?: boolean
          question: string
          sort_order?: number
        }
        Update: {
          answer?: string
          created_at?: string
          id?: string
          is_published?: boolean
          question?: string
          sort_order?: number
        }
        Relationships: []
      }
      purchases: {
        Row: {
          amount: number
          buyer_email: string
          buyer_name: string | null
          buyer_phone: string | null
          created_at: string
          currency: string
          id: string
          paid_at: string | null
          product_slug: string
          product_title: string | null
          razorpay_order_id: string
          razorpay_payment_id: string | null
          status: string
        }
        Insert: {
          amount: number
          buyer_email: string
          buyer_name?: string | null
          buyer_phone?: string | null
          created_at?: string
          currency?: string
          id?: string
          paid_at?: string | null
          product_slug: string
          product_title?: string | null
          razorpay_order_id: string
          razorpay_payment_id?: string | null
          status?: string
        }
        Update: {
          amount?: number
          buyer_email?: string
          buyer_name?: string | null
          buyer_phone?: string | null
          created_at?: string
          currency?: string
          id?: string
          paid_at?: string | null
          product_slug?: string
          product_title?: string | null
          razorpay_order_id?: string
          razorpay_payment_id?: string | null
          status?: string
        }
        Relationships: []
      }
      testimonials: {
        Row: {
          after_state: string | null
          before_state: string | null
          context: string | null
          created_at: string
          id: string
          is_published: boolean
          name: string
          quote: string
          sort_order: number
        }
        Insert: {
          after_state?: string | null
          before_state?: string | null
          context?: string | null
          created_at?: string
          id?: string
          is_published?: boolean
          name: string
          quote: string
          sort_order?: number
        }
        Update: {
          after_state?: string | null
          before_state?: string | null
          context?: string | null
          created_at?: string
          id?: string
          is_published?: boolean
          name?: string
          quote?: string
          sort_order?: number
        }
        Relationships: []
      }
      toolkit_interests: {
        Row: {
          created_at: string
          email: string
          full_name: string
          id: string
          phone: string
          source: string | null
        }
        Insert: {
          created_at?: string
          email: string
          full_name: string
          id?: string
          phone: string
          source?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          phone?: string
          source?: string | null
        }
        Relationships: []
      }
      webinar_registrations: {
        Row: {
          created_at: string
          email: string
          first_name: string
          id: string
          phone: string | null
        }
        Insert: {
          created_at?: string
          email: string
          first_name: string
          id?: string
          phone?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          first_name?: string
          id?: string
          phone?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      download_stats: {
        Row: {
          first_downloaded_at: string | null
          last_downloaded_at: string | null
          product_slug: string | null
          product_title: string | null
          resource_id: string | null
          resource_label: string | null
          resource_type: string | null
          total_downloads: number | null
          unique_people: number | null
        }
        Relationships: []
      }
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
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

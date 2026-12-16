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
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      guest_photos: {
        Row: {
          created_at: string
          id: string
          name: string | null
          path: string
          slug: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name?: string | null
          path: string
          slug: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string | null
          path?: string
          slug?: string
        }
        Relationships: [
          {
            foreignKeyName: "guest_photos_slug_fkey"
            columns: ["slug"]
            isOneToOne: false
            referencedRelation: "invites"
            referencedColumns: ["slug"]
          },
        ]
      }
      guest_voices: {
        Row: {
          created_at: string
          id: string
          name: string | null
          path: string
          slug: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name?: string | null
          path: string
          slug: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string | null
          path?: string
          slug?: string
        }
        Relationships: [
          {
            foreignKeyName: "guest_voices_slug_fkey"
            columns: ["slug"]
            isOneToOne: false
            referencedRelation: "invites"
            referencedColumns: ["slug"]
          },
        ]
      }
      invitation_uploads: {
        Row: {
          bucket: string
          created_at: string
          ip: string | null
          path: string
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          bucket: string
          created_at?: string
          ip?: string | null
          path: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          bucket?: string
          created_at?: string
          ip?: string | null
          path?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      invitations: {
        Row: {
          audio_url: string | null
          bride: string
          created_at: string | null
          customer_phone: string | null
          edit_code: string
          event_date: string
          event_time: string
          event_type: string
          greeting: string | null
          groom: string
          id: string
          is_active: boolean | null
          map_url: string | null
          price: number
          receipt_url: string | null
          slug: string
          template_id: string
          tier: string
          track: string | null
          venue: string
        }
        ComputedFields: never
        Insert: {
          audio_url?: string | null
          bride: string
          created_at?: string | null
          customer_phone?: string | null
          edit_code: string
          event_date: string
          event_time: string
          event_type: string
          greeting?: string | null
          groom: string
          id?: string
          is_active?: boolean | null
          map_url?: string | null
          price: number
          receipt_url?: string | null
          slug: string
          template_id: string
          tier: string
          track?: string | null
          venue: string
        }
        Update: {
          audio_url?: string | null
          bride?: string
          created_at?: string | null
          customer_phone?: string | null
          edit_code?: string
          event_date?: string
          event_time?: string
          event_type?: string
          greeting?: string | null
          groom?: string
          id?: string
          is_active?: boolean | null
          map_url?: string | null
          price?: number
          receipt_url?: string | null
          slug?: string
          template_id?: string
          tier?: string
          track?: string | null
          venue?: string
        }
        Relationships: []
      }
      invite_codes: {
        Row: {
          code: string
          created_at: string
          note: string | null
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          note?: string | null
        }
        Update: {
          code?: string
          created_at?: string
          note?: string | null
        }
        Relationships: []
      }
      invite_orders: {
        Row: {
          code: string
          created_at: string
          id: number
          ip: string | null
          name: string | null
          phone: string
          price: string | null
          receipt: string
          slug: string
          status: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          id?: number
          ip?: string | null
          name?: string | null
          phone: string
          price?: string | null
          receipt: string
          slug: string
          status?: string
          user_id?: string | null
        }
        Update: {
          code?: string
          created_at?: string
          id?: number
          ip?: string | null
          name?: string | null
          phone?: string
          price?: string | null
          receipt?: string
          slug?: string
          status?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "invite_orders_slug_fkey"
            columns: ["slug"]
            isOneToOne: false
            referencedRelation: "invites"
            referencedColumns: ["slug"]
          },
        ]
      }
      invite_rsvps: {
        Row: {
          attending: boolean
          created_at: string
          device: string | null
          guests: number
          id: string
          name: string
          note: string | null
          slug: string
        }
        ComputedFields: never
        Insert: {
          attending: boolean
          created_at?: string
          device?: string | null
          guests?: number
          id?: string
          name: string
          note?: string | null
          slug: string
        }
        Update: {
          attending?: boolean
          created_at?: string
          device?: string | null
          guests?: number
          id?: string
          name?: string
          note?: string | null
          slug?: string
        }
        Relationships: [
          {
            foreignKeyName: "invite_rsvps_slug_fkey"
            columns: ["slug"]
            isOneToOne: false
            referencedRelation: "invites"
            referencedColumns: ["slug"]
          },
        ]
      }
      invites: {
        Row: {
          code: string
          created_at: string
          data: NonNullable<Json>
          slug: string
          status: string
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          data: NonNullable<Json>
          slug: string
          status?: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          code?: string
          created_at?: string
          data?: NonNullable<Json>
          slug?: string
          status?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      memories_albums: {
        Row: {
          bride: string
          bride_en: string | null
          code: string
          created_at: string
          event_date: string
          groom: string
          groom_en: string | null
          id: string
          ip: string | null
          name: string | null
          order_no: number
          phone: string
          quota_bytes: number
          receipt: string
          slug: string
          src: Json | null
          status: string
          style: string
          updated_at: string
          uploads_open: boolean
          welcome: string | null
        }
        ComputedFields: never
        Insert: {
          bride: string
          bride_en?: string | null
          code: string
          created_at?: string
          event_date: string
          groom: string
          groom_en?: string | null
          id?: string
          ip?: string | null
          name?: string | null
          order_no?: never
          phone: string
          quota_bytes?: number
          receipt: string
          slug: string
          src?: Json | null
          status?: string
          style?: string
          updated_at?: string
          uploads_open?: boolean
          welcome?: string | null
        }
        Update: {
          bride?: string
          bride_en?: string | null
          code?: string
          created_at?: string
          event_date?: string
          groom?: string
          groom_en?: string | null
          id?: string
          ip?: string | null
          name?: string | null
          order_no?: never
          phone?: string
          quota_bytes?: number
          receipt?: string
          slug?: string
          src?: Json | null
          status?: string
          style?: string
          updated_at?: string
          uploads_open?: boolean
          welcome?: string | null
        }
        Relationships: []
      }
      memories_items: {
        Row: {
          album_id: string
          body: string | null
          created_at: string
          done: boolean
          guest_name: string | null
          id: string
          ip: string | null
          kind: string
          path: string | null
          size: number
        }
        ComputedFields: never
        Insert: {
          album_id: string
          body?: string | null
          created_at?: string
          done?: boolean
          guest_name?: string | null
          id?: string
          ip?: string | null
          kind: string
          path?: string | null
          size?: number
        }
        Update: {
          album_id?: string
          body?: string | null
          created_at?: string
          done?: boolean
          guest_name?: string | null
          id?: string
          ip?: string | null
          kind?: string
          path?: string | null
          size?: number
        }
        Relationships: [
          {
            foreignKeyName: "memories_items_album_id_fkey"
            columns: ["album_id"]
            isOneToOne: false
            referencedRelation: "memories_albums"
            referencedColumns: ["id"]
          },
        ]
      }
      rsvp_responses: {
        Row: {
          created_at: string | null
          guest_name: string
          guests_count: number | null
          id: string
          invitation_slug: string
          note: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          guest_name: string
          guests_count?: number | null
          id?: string
          invitation_slug: string
          note?: string | null
          status: string
        }
        Update: {
          created_at?: string | null
          guest_name?: string
          guests_count?: number | null
          id?: string
          invitation_slug?: string
          note?: string | null
          status?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      add_guest_photo: {
        Args: { p_name: string; p_path: string; p_slug: string }
        Returns: undefined
      }
      add_guest_voice: {
        Args: { p_name: string; p_path: string; p_slug: string }
        Returns: undefined
      }
      add_rsvp: {
        Args: {
          p_attending: boolean
          p_device?: string
          p_guests?: number
          p_name: string
          p_note?: string
          p_slug: string
        }
        Returns: undefined
      }
      admin_new_code: { Args: { p_note?: string }; Returns: string }
      admin_set_album: {
        Args: { p_id: string; p_status: string }
        Returns: undefined
      }
      admin_set_invite: {
        Args: { p_slug: string; p_status: string }
        Returns: undefined
      }
      admin_set_order: {
        Args: { p_id: number; p_status: string }
        Returns: undefined
      }
      check_code: { Args: { p_code: string; p_slug: string }; Returns: string }
      create_order: {
        Args: {
          p_data: Json
          p_name?: string
          p_phone: string
          p_price: string
          p_receipt: string
          p_slug: string
        }
        Returns: Json
      }
      get_invite: { Args: { p_slug: string }; Returns: Json }
      guest_photos_by_code: {
        Args: { p_code: string }
        Returns: {
          created_at: string
          name: string
          path: string
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      invitation_can_upload: {
        Args: { p_bucket: string; p_path: string }
        Returns: boolean
      }
      load_by_code: { Args: { p_code: string }; Returns: Json }
      memories_by_code: {
        Args: { p_code: string }
        Returns: {
          bride: string
          bride_en: string | null
          code: string
          created_at: string
          event_date: string
          groom: string
          groom_en: string | null
          id: string
          ip: string | null
          name: string | null
          order_no: number
          phone: string
          quota_bytes: number
          receipt: string
          slug: string
          src: Json | null
          status: string
          style: string
          updated_at: string
          uploads_open: boolean
          welcome: string | null
        }
        SetofOptions: {
          from: "*"
          to: "memories_albums"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      memories_can_upload: { Args: { p_name: string }; Returns: boolean }
      memories_claim: { Args: { p_code: string }; Returns: Json }
      memories_create_order: {
        Args: {
          p_bride: string
          p_bride_en: string
          p_date: string
          p_groom: string
          p_groom_en: string
          p_name: string
          p_phone: string
          p_receipt: string
          p_src?: Json
          p_style: string
          p_welcome: string
        }
        Returns: Json
      }
      memories_done: { Args: { p_path: string }; Returns: undefined }
      memories_forget: {
        Args: { p_code: string; p_id: string }
        Returns: string
      }
      memories_list: {
        Args: { p_code: string }
        Returns: {
          body: string
          created_at: string
          guest_name: string
          id: string
          kind: string
          path: string
          size: number
        }[]
      }
      memories_message: {
        Args: { p_name: string; p_slug: string; p_text: string }
        Returns: undefined
      }
      memories_public: { Args: { p_slug: string }; Returns: Json }
      memories_reserve: {
        Args: {
          p_ext: string
          p_kind: string
          p_name?: string
          p_size: number
          p_slug: string
          p_type: string
        }
        Returns: string
      }
      memories_set_open: {
        Args: { p_code: string; p_open: boolean }
        Returns: undefined
      }
      memories_set_style: {
        Args: { p_code: string; p_style: string }
        Returns: undefined
      }
      my_guest_photos: {
        Args: { p_slug: string }
        Returns: {
          created_at: string
          name: string
          path: string
        }[]
      }
      my_invites: {
        Args: Record<PropertyKey, never>
        Returns: {
          bride: string
          code: string
          created_at: string
          groom: string
          slug: string
          status: string
          tpl: string
        }[]
      }
      reserve_invitation_upload: {
        Args: {
          p_bucket: string
          p_extension: string
          p_guest?: boolean
          p_slug: string
        }
        Returns: string
      }
      roza_client_ip: { Args: Record<PropertyKey, never>; Returns: string }
      roza_new_code: { Args: Record<PropertyKey, never>; Returns: string }
      roza_slug_ok: { Args: { p: string }; Returns: boolean }
      rsvps_by_code: {
        Args: { p_code: string }
        Returns: {
          attending: boolean
          created_at: string
          guests: number
          name: string
          note: string
        }[]
      }
      save_invite: {
        Args: { p_code: string; p_data: Json; p_slug: string }
        Returns: string
      }
      voices_by_code: {
        Args: { p_code: string }
        Returns: {
          created_at: string
          name: string
          path: string
        }[]
      }
    }
    Enums: {
      app_role: "admin" | "user"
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
    Enums: {
      app_role: ["admin", "user"],
    },
  },
} as const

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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      admin_audit_logs: {
        Row: {
          action: string
          admin_id: string | null
          created_at: string
          details: Json | null
          id: string
          ip_address: string | null
          target_id: string | null
          target_type: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          admin_id?: string | null
          created_at?: string
          details?: Json | null
          id?: string
          ip_address?: string | null
          target_id?: string | null
          target_type?: string | null
        }
        Update: {
          action?: string
          admin_id?: string | null
          created_at?: string
          details?: Json | null
          id?: string
          ip_address?: string | null
          target_id?: string | null
          target_type?: string | null
        }
        Relationships: []
      }
      admin_settings: {
        Row: {
          created_at: string | null
          id: string
          mercado_pago_access_token: string | null
          tenant_id: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          mercado_pago_access_token?: string | null
          tenant_id: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          mercado_pago_access_token?: string | null
          tenant_id?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      app_phrases: {
        Row: {
          active: boolean | null
          created_at: string | null
          id: string
          tenant_id: string
          text: string
          type: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean | null
          created_at?: string | null
          id?: string
          tenant_id: string
          text: string
          type: string
        }
        Update: {
          active?: boolean | null
          created_at?: string | null
          id?: string
          tenant_id?: string
          text?: string
          type?: string
        }
        Relationships: []
      }
      auction_claim_messages: {
        Row: {
          auction_id: string
          created_at: string | null
          id: string
          is_admin_reply: boolean | null
          message: string
          sender_id: string
        }
        ComputedFields: never
        Insert: {
          auction_id: string
          created_at?: string | null
          id?: string
          is_admin_reply?: boolean | null
          message: string
          sender_id: string
        }
        Update: {
          auction_id?: string
          created_at?: string | null
          id?: string
          is_admin_reply?: boolean | null
          message?: string
          sender_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "auction_claim_messages_auction_id_fkey"
            columns: ["auction_id"]
            isOneToOne: false
            referencedRelation: "auctions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "auction_claim_messages_auction_id_fkey"
            columns: ["auction_id"]
            isOneToOne: false
            referencedRelation: "v_home_live_auctions"
            referencedColumns: ["id"]
          },
        ]
      }
      auctions: {
        Row: {
          bid_count: number | null
          confirmed_at: string | null
          created_at: string
          current_price: number | null
          end_time: string | null
          id: string
          is_finalizing: boolean | null
          last_bidder_id: string | null
          min_balance_required: number | null
          modality: string | null
          product_id: string | null
          robot_enabled: boolean | null
          slug: string | null
          start_time: string | null
          status: string | null
          target_winner: string | null
          tenant_id: string
          timer_duration: number | null
        }
        ComputedFields: never
        Insert: {
          bid_count?: number | null
          confirmed_at?: string | null
          created_at?: string
          current_price?: number | null
          end_time?: string | null
          id?: string
          is_finalizing?: boolean | null
          last_bidder_id?: string | null
          min_balance_required?: number | null
          modality?: string | null
          product_id?: string | null
          robot_enabled?: boolean | null
          slug?: string | null
          start_time?: string | null
          status?: string | null
          target_winner?: string | null
          tenant_id: string
          timer_duration?: number | null
        }
        Update: {
          bid_count?: number | null
          confirmed_at?: string | null
          created_at?: string
          current_price?: number | null
          end_time?: string | null
          id?: string
          is_finalizing?: boolean | null
          last_bidder_id?: string | null
          min_balance_required?: number | null
          modality?: string | null
          product_id?: string | null
          robot_enabled?: boolean | null
          slug?: string | null
          start_time?: string | null
          status?: string | null
          target_winner?: string | null
          tenant_id?: string
          timer_duration?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "auctions_last_bidder_id_fkey"
            columns: ["last_bidder_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "auctions_last_bidder_id_fkey"
            columns: ["last_bidder_id"]
            isOneToOne: false
            referencedRelation: "v_user_ranking"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "auctions_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      banners: {
        Row: {
          active: boolean | null
          created_at: string | null
          end_at: string | null
          id: string
          image_url: string
          link_url: string | null
          loop_count: number | null
          media_type: string | null
          order_index: number | null
          show_button: boolean | null
          start_at: string | null
          subtitle: string | null
          tenant_id: string
          title: string | null
          transition_duration: number | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean | null
          created_at?: string | null
          end_at?: string | null
          id?: string
          image_url: string
          link_url?: string | null
          loop_count?: number | null
          media_type?: string | null
          order_index?: number | null
          show_button?: boolean | null
          start_at?: string | null
          subtitle?: string | null
          tenant_id: string
          title?: string | null
          transition_duration?: number | null
        }
        Update: {
          active?: boolean | null
          created_at?: string | null
          end_at?: string | null
          id?: string
          image_url?: string
          link_url?: string | null
          loop_count?: number | null
          media_type?: string | null
          order_index?: number | null
          show_button?: boolean | null
          start_at?: string | null
          subtitle?: string | null
          tenant_id?: string
          title?: string | null
          transition_duration?: number | null
        }
        Relationships: []
      }
      bid_packages: {
        Row: {
          bid_amount: number
          created_at: string
          id: string
          image_url: string | null
          name: string
          price: number
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          bid_amount: number
          created_at?: string
          id?: string
          image_url?: string | null
          name: string
          price: number
          tenant_id: string
        }
        Update: {
          bid_amount?: number
          created_at?: string
          id?: string
          image_url?: string | null
          name?: string
          price?: number
          tenant_id?: string
        }
        Relationships: []
      }
      bids: {
        Row: {
          auction_id: string | null
          created_at: string
          id: string
          price_at_bid: number | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          auction_id?: string | null
          created_at?: string
          id?: string
          price_at_bid?: number | null
          user_id?: string | null
        }
        Update: {
          auction_id?: string | null
          created_at?: string
          id?: string
          price_at_bid?: number | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "bids_auction_id_fkey"
            columns: ["auction_id"]
            isOneToOne: false
            referencedRelation: "auctions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bids_auction_id_fkey"
            columns: ["auction_id"]
            isOneToOne: false
            referencedRelation: "v_home_live_auctions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bids_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bids_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "v_user_ranking"
            referencedColumns: ["user_id"]
          },
        ]
      }
      chat_messages: {
        Row: {
          auction_id: string | null
          created_at: string
          id: string
          message: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          auction_id?: string | null
          created_at?: string
          id?: string
          message: string
          user_id?: string | null
        }
        Update: {
          auction_id?: string | null
          created_at?: string
          id?: string
          message?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "chat_messages_auction_id_fkey"
            columns: ["auction_id"]
            isOneToOne: false
            referencedRelation: "auctions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chat_messages_auction_id_fkey"
            columns: ["auction_id"]
            isOneToOne: false
            referencedRelation: "v_home_live_auctions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chat_messages_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chat_messages_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "v_user_ranking"
            referencedColumns: ["user_id"]
          },
        ]
      }
      demo_auctions: {
        Row: {
          created_at: string | null
          current_price: number | null
          id: string
          is_active: boolean | null
          last_bidder_avatar: string | null
          last_bidder_name: string | null
          market_value: number
          modality: string
          order_index: number | null
          product_image: string
          product_name: string
          tenant_id: string
          timer_seconds: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          current_price?: number | null
          id?: string
          is_active?: boolean | null
          last_bidder_avatar?: string | null
          last_bidder_name?: string | null
          market_value: number
          modality?: string
          order_index?: number | null
          product_image: string
          product_name: string
          tenant_id: string
          timer_seconds?: number | null
        }
        Update: {
          created_at?: string | null
          current_price?: number | null
          id?: string
          is_active?: boolean | null
          last_bidder_avatar?: string | null
          last_bidder_name?: string | null
          market_value?: number
          modality?: string
          order_index?: number | null
          product_image?: string
          product_name?: string
          tenant_id?: string
          timer_seconds?: number | null
        }
        Relationships: []
      }
      future_auction_templates: {
        Row: {
          created_at: string | null
          id: string
          is_active: boolean | null
          template_text: string
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          template_text: string
          tenant_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          template_text?: string
          tenant_id?: string
        }
        Relationships: []
      }
      narration_phrases: {
        Row: {
          category: string
          created_at: string | null
          id: string
          is_active: boolean | null
          mention_future_auctions: boolean | null
          phrase: string
          tenant_id: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          category?: string
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          mention_future_auctions?: boolean | null
          phrase: string
          tenant_id: string
          updated_at?: string | null
        }
        Update: {
          category?: string
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          mention_future_auctions?: boolean | null
          phrase?: string
          tenant_id?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      products: {
        Row: {
          category: string | null
          created_at: string
          description: string | null
          id: string
          images: string[] | null
          market_value: number
          name: string
          slug: string | null
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          created_at?: string
          description?: string | null
          id?: string
          images?: string[] | null
          market_value: number
          name: string
          slug?: string | null
          tenant_id: string
        }
        Update: {
          category?: string | null
          created_at?: string
          description?: string | null
          id?: string
          images?: string[] | null
          market_value?: number
          name?: string
          slug?: string | null
          tenant_id?: string
        }
        Relationships: []
      }
      profile_secrets: {
        Row: {
          cpf: string | null
          created_at: string | null
          id: string
          phone: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          cpf?: string | null
          created_at?: string | null
          id: string
          phone?: string | null
          updated_at?: string | null
        }
        Update: {
          cpf?: string | null
          created_at?: string | null
          id?: string
          phone?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "profile_secrets_id_fkey"
            columns: ["id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "profile_secrets_id_fkey"
            columns: ["id"]
            isOneToOne: true
            referencedRelation: "v_user_ranking"
            referencedColumns: ["user_id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          bid_balance: number | null
          city: string | null
          created_at: string
          current_page: string | null
          full_name: string | null
          gender: string | null
          id: string
          is_admin: boolean | null
          is_bot: boolean | null
          is_online: boolean | null
          last_seen_at: string | null
          phone: string | null
          state: string | null
          username: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          bid_balance?: number | null
          city?: string | null
          created_at?: string
          current_page?: string | null
          full_name?: string | null
          gender?: string | null
          id: string
          is_admin?: boolean | null
          is_bot?: boolean | null
          is_online?: boolean | null
          last_seen_at?: string | null
          phone?: string | null
          state?: string | null
          username?: string | null
        }
        Update: {
          avatar_url?: string | null
          bid_balance?: number | null
          city?: string | null
          created_at?: string
          current_page?: string | null
          full_name?: string | null
          gender?: string | null
          id?: string
          is_admin?: boolean | null
          is_bot?: boolean | null
          is_online?: boolean | null
          last_seen_at?: string | null
          phone?: string | null
          state?: string | null
          username?: string | null
        }
        Relationships: []
      }
      robot_settings: {
        Row: {
          active: boolean | null
          auction_id: string | null
          bid_chance: number | null
          created_at: string
          dispute_duration_minutes: number | null
          id: string
          inner_dispute_enabled: boolean | null
          inner_dispute_end_at: string | null
          last_robot_bid_at: string | null
          max_bids_per_robot: number | null
          max_delay: number | null
          min_delay: number | null
          start_after_minutes: number | null
          stop_after_minutes: number | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean | null
          auction_id?: string | null
          bid_chance?: number | null
          created_at?: string
          dispute_duration_minutes?: number | null
          id?: string
          inner_dispute_enabled?: boolean | null
          inner_dispute_end_at?: string | null
          last_robot_bid_at?: string | null
          max_bids_per_robot?: number | null
          max_delay?: number | null
          min_delay?: number | null
          start_after_minutes?: number | null
          stop_after_minutes?: number | null
        }
        Update: {
          active?: boolean | null
          auction_id?: string | null
          bid_chance?: number | null
          created_at?: string
          dispute_duration_minutes?: number | null
          id?: string
          inner_dispute_enabled?: boolean | null
          inner_dispute_end_at?: string | null
          last_robot_bid_at?: string | null
          max_bids_per_robot?: number | null
          max_delay?: number | null
          min_delay?: number | null
          start_after_minutes?: number | null
          stop_after_minutes?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "robot_settings_auction_id_fkey"
            columns: ["auction_id"]
            isOneToOne: true
            referencedRelation: "auctions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "robot_settings_auction_id_fkey"
            columns: ["auction_id"]
            isOneToOne: true
            referencedRelation: "v_home_live_auctions"
            referencedColumns: ["id"]
          },
        ]
      }
      robot_users: {
        Row: {
          avatar_url: string | null
          city: string | null
          created_at: string
          id: string
          state: string | null
          username: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          city?: string | null
          created_at?: string
          id?: string
          state?: string | null
          username: string
        }
        Update: {
          avatar_url?: string | null
          city?: string | null
          created_at?: string
          id?: string
          state?: string | null
          username?: string
        }
        Relationships: []
      }
      site_settings: {
        Row: {
          android_app_url: string | null
          block_background_color: string | null
          border_color: string | null
          card_background_color: string | null
          demo_auctions_enabled: boolean | null
          favicon_url: string | null
          fb_pixel_id: string | null
          font_color_primary: string | null
          font_color_secondary: string | null
          ga_id: string | null
          google_reviews_widget: string | null
          google_site_verification: string | null
          hero_display_mode: string | null
          id: string
          ios_app_url: string | null
          logo_height: number | null
          logo_height_mobile: number | null
          logo_padding_x: number | null
          logo_padding_y: number | null
          logo_url: string | null
          marquee_enabled: boolean | null
          marquee_text: string | null
          mercado_pago_public_key: string | null
          meta_description: string | null
          meta_keywords: string | null
          meta_title: string | null
          narration_enabled: boolean | null
          page_background_color: string | null
          pix_key: string | null
          pix_name: string | null
          primary_color: string | null
          privacy_policy: string | null
          pwa_enabled: boolean | null
          sales_page_enabled: boolean | null
          secondary_banner_image: string | null
          secondary_banner_link: string | null
          secondary_banner_subtitle: string | null
          secondary_banner_title: string | null
          secondary_color: string | null
          show_finished_auctions: boolean | null
          show_secondary_banner: boolean | null
          show_testimonials: boolean | null
          show_winners_ranking: boolean | null
          site_name: string | null
          sound_enabled: boolean | null
          support_whatsapp: string | null
          tenant_id: string
          terms_of_use: string | null
          theme_mode: string | null
          updated_at: string | null
          welcome_bids: number | null
          welcome_bids_expiry_days: number
          whatsapp_float_enabled: boolean | null
          whatsapp_number: string | null
        }
        ComputedFields: never
        Insert: {
          android_app_url?: string | null
          block_background_color?: string | null
          border_color?: string | null
          card_background_color?: string | null
          demo_auctions_enabled?: boolean | null
          favicon_url?: string | null
          fb_pixel_id?: string | null
          font_color_primary?: string | null
          font_color_secondary?: string | null
          ga_id?: string | null
          google_reviews_widget?: string | null
          google_site_verification?: string | null
          hero_display_mode?: string | null
          id?: string
          ios_app_url?: string | null
          logo_height?: number | null
          logo_height_mobile?: number | null
          logo_padding_x?: number | null
          logo_padding_y?: number | null
          logo_url?: string | null
          marquee_enabled?: boolean | null
          marquee_text?: string | null
          mercado_pago_public_key?: string | null
          meta_description?: string | null
          meta_keywords?: string | null
          meta_title?: string | null
          narration_enabled?: boolean | null
          page_background_color?: string | null
          pix_key?: string | null
          pix_name?: string | null
          primary_color?: string | null
          privacy_policy?: string | null
          pwa_enabled?: boolean | null
          sales_page_enabled?: boolean | null
          secondary_banner_image?: string | null
          secondary_banner_link?: string | null
          secondary_banner_subtitle?: string | null
          secondary_banner_title?: string | null
          secondary_color?: string | null
          show_finished_auctions?: boolean | null
          show_secondary_banner?: boolean | null
          show_testimonials?: boolean | null
          show_winners_ranking?: boolean | null
          site_name?: string | null
          sound_enabled?: boolean | null
          support_whatsapp?: string | null
          tenant_id: string
          terms_of_use?: string | null
          theme_mode?: string | null
          updated_at?: string | null
          welcome_bids?: number | null
          welcome_bids_expiry_days?: number
          whatsapp_float_enabled?: boolean | null
          whatsapp_number?: string | null
        }
        Update: {
          android_app_url?: string | null
          block_background_color?: string | null
          border_color?: string | null
          card_background_color?: string | null
          demo_auctions_enabled?: boolean | null
          favicon_url?: string | null
          fb_pixel_id?: string | null
          font_color_primary?: string | null
          font_color_secondary?: string | null
          ga_id?: string | null
          google_reviews_widget?: string | null
          google_site_verification?: string | null
          hero_display_mode?: string | null
          id?: string
          ios_app_url?: string | null
          logo_height?: number | null
          logo_height_mobile?: number | null
          logo_padding_x?: number | null
          logo_padding_y?: number | null
          logo_url?: string | null
          marquee_enabled?: boolean | null
          marquee_text?: string | null
          mercado_pago_public_key?: string | null
          meta_description?: string | null
          meta_keywords?: string | null
          meta_title?: string | null
          narration_enabled?: boolean | null
          page_background_color?: string | null
          pix_key?: string | null
          pix_name?: string | null
          primary_color?: string | null
          privacy_policy?: string | null
          pwa_enabled?: boolean | null
          sales_page_enabled?: boolean | null
          secondary_banner_image?: string | null
          secondary_banner_link?: string | null
          secondary_banner_subtitle?: string | null
          secondary_banner_title?: string | null
          secondary_color?: string | null
          show_finished_auctions?: boolean | null
          show_secondary_banner?: boolean | null
          show_testimonials?: boolean | null
          show_winners_ranking?: boolean | null
          site_name?: string | null
          sound_enabled?: boolean | null
          support_whatsapp?: string | null
          tenant_id?: string
          terms_of_use?: string | null
          theme_mode?: string | null
          updated_at?: string | null
          welcome_bids?: number | null
          welcome_bids_expiry_days?: number
          whatsapp_float_enabled?: boolean | null
          whatsapp_number?: string | null
        }
        Relationships: []
      }
      support_chat_messages: {
        Row: {
          chat_id: string
          content: string
          created_at: string
          id: string
          role: string
          session_id: string
        }
        ComputedFields: never
        Insert: {
          chat_id: string
          content: string
          created_at?: string
          id?: string
          role: string
          session_id: string
        }
        Update: {
          chat_id?: string
          content?: string
          created_at?: string
          id?: string
          role?: string
          session_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "support_chat_messages_chat_id_fkey"
            columns: ["chat_id"]
            isOneToOne: false
            referencedRelation: "support_chats"
            referencedColumns: ["id"]
          },
        ]
      }
      support_chats: {
        Row: {
          created_at: string
          handoff_whatsapp: boolean
          id: string
          last_message_at: string
          message_count: number
          session_id: string
          updated_at: string
          user_id: string | null
          visitor_name: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          handoff_whatsapp?: boolean
          id?: string
          last_message_at?: string
          message_count?: number
          session_id: string
          updated_at?: string
          user_id?: string | null
          visitor_name?: string | null
        }
        Update: {
          created_at?: string
          handoff_whatsapp?: boolean
          id?: string
          last_message_at?: string
          message_count?: number
          session_id?: string
          updated_at?: string
          user_id?: string | null
          visitor_name?: string | null
        }
        Relationships: []
      }
      support_faqs: {
        Row: {
          active: boolean
          answer: string
          category: string | null
          created_at: string
          id: string
          question: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          answer: string
          category?: string | null
          created_at?: string
          id?: string
          question: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          active?: boolean
          answer?: string
          category?: string | null
          created_at?: string
          id?: string
          question?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      support_messages: {
        Row: {
          body: string
          created_at: string
          id: string
          is_admin_reply: boolean
          ticket_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          id?: string
          is_admin_reply?: boolean
          ticket_id: string
          user_id: string
        }
        Update: {
          body?: string
          created_at?: string
          id?: string
          is_admin_reply?: boolean
          ticket_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "support_messages_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "support_tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      support_tickets: {
        Row: {
          created_at: string
          id: string
          priority: string
          status: string
          subject: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          priority?: string
          status?: string
          subject: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          priority?: string
          status?: string
          subject?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      tenant_email_configs: {
        Row: {
          api_key: string
          created_at: string
          enabled: boolean
          from_email: string
          from_name: string
          provider: string
          reply_to: string | null
          tenant_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          api_key: string
          created_at?: string
          enabled?: boolean
          from_email: string
          from_name?: string
          provider?: string
          reply_to?: string | null
          tenant_id: string
          updated_at?: string
        }
        Update: {
          api_key?: string
          created_at?: string
          enabled?: boolean
          from_email?: string
          from_name?: string
          provider?: string
          reply_to?: string | null
          tenant_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      tenant_email_logs: {
        Row: {
          created_at: string
          error: string | null
          id: string
          provider_response: Json | null
          status: string
          subject: string | null
          template_key: string | null
          tenant_id: string
          to_email: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error?: string | null
          id?: string
          provider_response?: Json | null
          status: string
          subject?: string | null
          template_key?: string | null
          tenant_id: string
          to_email: string
        }
        Update: {
          created_at?: string
          error?: string | null
          id?: string
          provider_response?: Json | null
          status?: string
          subject?: string | null
          template_key?: string | null
          tenant_id?: string
          to_email?: string
        }
        Relationships: []
      }
      tenant_email_templates: {
        Row: {
          created_at: string
          enabled: boolean
          html_body: string
          id: string
          subject: string
          template_key: string
          tenant_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          enabled?: boolean
          html_body: string
          id?: string
          subject: string
          template_key: string
          tenant_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          enabled?: boolean
          html_body?: string
          id?: string
          subject?: string
          template_key?: string
          tenant_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      testimonials: {
        Row: {
          active: boolean | null
          auction_id: string | null
          avatar_url: string | null
          content: string
          created_at: string | null
          id: string
          media_type: string | null
          media_url: string | null
          name: string
          rating: number | null
          status: string | null
          tenant_id: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean | null
          auction_id?: string | null
          avatar_url?: string | null
          content: string
          created_at?: string | null
          id?: string
          media_type?: string | null
          media_url?: string | null
          name: string
          rating?: number | null
          status?: string | null
          tenant_id: string
          user_id?: string | null
        }
        Update: {
          active?: boolean | null
          auction_id?: string | null
          avatar_url?: string | null
          content?: string
          created_at?: string | null
          id?: string
          media_type?: string | null
          media_url?: string | null
          name?: string
          rating?: number | null
          status?: string | null
          tenant_id?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "testimonials_auction_id_fkey"
            columns: ["auction_id"]
            isOneToOne: true
            referencedRelation: "auctions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "testimonials_auction_id_fkey"
            columns: ["auction_id"]
            isOneToOne: true
            referencedRelation: "v_home_live_auctions"
            referencedColumns: ["id"]
          },
        ]
      }
      transactions: {
        Row: {
          amount: number
          created_at: string
          description: string | null
          external_id: string | null
          id: string
          package_id: string | null
          payment_method: string | null
          pix_copy_paste: string | null
          pix_qr_code: string | null
          status: string | null
          type: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          description?: string | null
          external_id?: string | null
          id?: string
          package_id?: string | null
          payment_method?: string | null
          pix_copy_paste?: string | null
          pix_qr_code?: string | null
          status?: string | null
          type?: string | null
          user_id?: string | null
        }
        Update: {
          amount?: number
          created_at?: string
          description?: string | null
          external_id?: string | null
          id?: string
          package_id?: string | null
          payment_method?: string | null
          pix_copy_paste?: string | null
          pix_qr_code?: string | null
          status?: string | null
          type?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "transactions_package_id_fkey"
            columns: ["package_id"]
            isOneToOne: false
            referencedRelation: "bid_packages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transactions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transactions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "v_user_ranking"
            referencedColumns: ["user_id"]
          },
        ]
      }
      unique_bid_campaigns: {
        Row: {
          bid_step: number
          closed_at: string | null
          created_at: string
          description: string | null
          ends_at: string | null
          id: string
          max_bid_value: number
          min_bid_value: number
          product_id: string | null
          status: string
          tenant_id: string
          title: string
          updated_at: string
          winner_user_id: string | null
          winner_value: number | null
        }
        ComputedFields: never
        Insert: {
          bid_step?: number
          closed_at?: string | null
          created_at?: string
          description?: string | null
          ends_at?: string | null
          id?: string
          max_bid_value?: number
          min_bid_value?: number
          product_id?: string | null
          status?: string
          tenant_id: string
          title: string
          updated_at?: string
          winner_user_id?: string | null
          winner_value?: number | null
        }
        Update: {
          bid_step?: number
          closed_at?: string | null
          created_at?: string
          description?: string | null
          ends_at?: string | null
          id?: string
          max_bid_value?: number
          min_bid_value?: number
          product_id?: string | null
          status?: string
          tenant_id?: string
          title?: string
          updated_at?: string
          winner_user_id?: string | null
          winner_value?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "unique_bid_campaigns_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "unique_bid_campaigns_winner_user_id_fkey"
            columns: ["winner_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "unique_bid_campaigns_winner_user_id_fkey"
            columns: ["winner_user_id"]
            isOneToOne: false
            referencedRelation: "v_user_ranking"
            referencedColumns: ["user_id"]
          },
        ]
      }
      unique_bids: {
        Row: {
          campaign_id: string
          created_at: string
          id: string
          tenant_id: string
          user_id: string
          value: number
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          created_at?: string
          id?: string
          tenant_id: string
          user_id: string
          value: number
        }
        Update: {
          campaign_id?: string
          created_at?: string
          id?: string
          tenant_id?: string
          user_id?: string
          value?: number
        }
        Relationships: [
          {
            foreignKeyName: "unique_bids_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "unique_bid_campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "unique_bids_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "unique_bids_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "v_user_ranking"
            referencedColumns: ["user_id"]
          },
        ]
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
      visitor_sessions: {
        Row: {
          city: string | null
          country: string | null
          created_at: string | null
          current_page: string | null
          id: string
          ip_address: string | null
          last_seen_at: string | null
          session_id: string
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          city?: string | null
          country?: string | null
          created_at?: string | null
          current_page?: string | null
          id?: string
          ip_address?: string | null
          last_seen_at?: string | null
          session_id: string
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          city?: string | null
          country?: string | null
          created_at?: string | null
          current_page?: string | null
          id?: string
          ip_address?: string | null
          last_seen_at?: string | null
          session_id?: string
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      winners: {
        Row: {
          auction_id: string | null
          created_at: string
          final_price: number
          id: string
          payment_receipt_url: string | null
          payment_status: string | null
          savings_percentage: number | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          auction_id?: string | null
          created_at?: string
          final_price: number
          id?: string
          payment_receipt_url?: string | null
          payment_status?: string | null
          savings_percentage?: number | null
          user_id?: string | null
        }
        Update: {
          auction_id?: string | null
          created_at?: string
          final_price?: number
          id?: string
          payment_receipt_url?: string | null
          payment_status?: string | null
          savings_percentage?: number | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "winners_auction_id_fkey"
            columns: ["auction_id"]
            isOneToOne: true
            referencedRelation: "auctions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "winners_auction_id_fkey"
            columns: ["auction_id"]
            isOneToOne: true
            referencedRelation: "v_home_live_auctions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "winners_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "winners_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "v_user_ranking"
            referencedColumns: ["user_id"]
          },
        ]
      }
    }
    Views: {
      v_home_live_auctions: {
        Row: {
          bid_count: number | null
          confirmed_at: string | null
          current_price: number | null
          end_time: string | null
          id: string | null
          is_finalizing: boolean | null
          last_bidder: Json | null
          min_balance_required: number | null
          modality: string | null
          product: Json | null
          product_id: string | null
          robot_enabled: boolean | null
          start_time: string | null
          status: string | null
          timer_duration: number | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "auctions_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      v_home_recent_winners: {
        Row: {
          auction: Json | null
          created_at: string | null
          final_price: number | null
          id: string | null
          profile: Json | null
          savings_percentage: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      v_user_ranking: {
        Row: {
          avatar_url: string | null
          avg_savings: number | null
          total_savings_sum: number | null
          total_wins: number | null
          user_id: string | null
          username: string | null
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      add_bids_to_user: {
        Args: { p_amount: number; p_user_id: string }
        Returns: undefined
      }
      admin_close_unique_campaign: {
        Args: { p_campaign_id: string }
        Returns: Json
      }
      admin_get_audit_logs: {
        Args: { p_limit?: number; p_offset?: number }
        Returns: Json[]
      }
      admin_get_profile: {
        Args: { p_id: string }
        Returns: {
          avatar_url: string | null
          bid_balance: number | null
          city: string | null
          created_at: string
          current_page: string | null
          full_name: string | null
          gender: string | null
          id: string
          is_admin: boolean | null
          is_bot: boolean | null
          is_online: boolean | null
          last_seen_at: string | null
          phone: string | null
          state: string | null
          username: string | null
        }
        SetofOptions: {
          from: "*"
          to: "profiles"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      admin_get_unique_campaign_bids: {
        Args: { p_campaign_id: string }
        Returns: Json[]
      }
      admin_get_winner_full: { Args: { p_auction_id: string }; Returns: Json[] }
      admin_list_claims: { Args: { p_search?: string }; Returns: Json[] }
      admin_list_online_profiles: {
        Args: Record<PropertyKey, never>
        Returns: Json[]
      }
      admin_list_profiles: {
        Args: { p_limit?: number; p_offset?: number; p_search?: string }
        Returns: {
          data: Json
          total_count: number
        }[]
      }
      admin_list_robots: { Args: Record<PropertyKey, never>; Returns: Json[] }
      admin_list_unique_campaigns: {
        Args: Record<PropertyKey, never>
        Returns: Json[]
      }
      admin_update_winner_payment: {
        Args: { p_auction_id: string; p_status: string }
        Returns: Json
      }
      buy_credits: { Args: { p_package_id: string }; Returns: Json }
      can_manage_banners: { Args: Record<PropertyKey, never>; Returns: boolean }
      check_is_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      complete_payment: {
        Args: { p_external_id?: string; p_transaction_id: string }
        Returns: Json
      }
      confirm_auction_winner: { Args: { p_auction_id: string }; Returns: Json }
      create_pending_payment:
        | { Args: { p_method: string; p_package_id: string }; Returns: Json }
        | {
            Args: { p_method: string; p_package_id: string; p_user_id?: string }
            Returns: Json
          }
      ensure_live_auctions_robot_settings: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      expire_welcome_bids: { Args: Record<PropertyKey, never>; Returns: Json }
      get_admin_stats: { Args: Record<PropertyKey, never>; Returns: Json }
      get_admin_stats_v2: { Args: Record<PropertyKey, never>; Returns: Json }
      get_my_bids_history: {
        Args: { p_limit?: number; p_offset?: number }
        Returns: Json[]
      }
      get_my_dashboard_stats: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      get_my_profile: {
        Args: Record<PropertyKey, never>
        Returns: {
          avatar_url: string | null
          bid_balance: number | null
          city: string | null
          created_at: string
          current_page: string | null
          full_name: string | null
          gender: string | null
          id: string
          is_admin: boolean | null
          is_bot: boolean | null
          is_online: boolean | null
          last_seen_at: string | null
          phone: string | null
          state: string | null
          username: string | null
        }
        SetofOptions: {
          from: "*"
          to: "profiles"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      get_my_purchases: { Args: Record<PropertyKey, never>; Returns: Json[] }
      get_my_tickets: { Args: Record<PropertyKey, never>; Returns: Json[] }
      get_my_unique_bid_status: {
        Args: { p_campaign_id: string }
        Returns: Json
      }
      get_my_unique_bids: { Args: Record<PropertyKey, never>; Returns: Json[] }
      get_my_winners: { Args: Record<PropertyKey, never>; Returns: Json[] }
      get_server_time: { Args: Record<PropertyKey, never>; Returns: string }
      get_ticket_messages: { Args: { p_ticket_id: string }; Returns: Json[] }
      get_winner_payment: {
        Args: { p_auction_id: string }
        Returns: {
          payment_receipt_url: string
          payment_status: string
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      increment_bid_balance: {
        Args: { p_amount: number; p_user_id: string }
        Returns: Json
      }
      is_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      log_admin_action: {
        Args: {
          p_action: string
          p_details?: Json
          p_target_id?: string
          p_target_type?: string
        }
        Returns: undefined
      }
      open_support_ticket: {
        Args: { p_body: string; p_subject: string }
        Returns: Json
      }
      pay_with_bid_balance: { Args: { p_auction_id: string }; Returns: Json }
      place_bid:
        | { Args: { p_auction_id: string }; Returns: Json }
        | { Args: { p_auction_id: string; p_user_id: string }; Returns: Json }
      place_robot_bid: {
        Args: { p_auction_id: string; p_robot_id: string }
        Returns: Json
      }
      place_unique_bid: {
        Args: { p_campaign_id: string; p_value: number }
        Returns: Json
      }
      process_robot_bids: { Args: Record<PropertyKey, never>; Returns: Json }
      process_robot_bids_admin: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      reply_support_ticket: {
        Args: { p_body: string; p_ticket_id: string }
        Returns: Json
      }
      slugify: { Args: { v_text: string }; Returns: string }
      submit_winner_receipt: {
        Args: { p_auction_id: string; p_url: string }
        Returns: Json
      }
      tick_auctions: { Args: Record<PropertyKey, never>; Returns: Json }
      track_user_presence: {
        Args: { p_page: string; p_user_id: string }
        Returns: undefined
      }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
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
      app_role: ["admin", "moderator", "user"],
    },
  },
} as const

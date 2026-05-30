import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export const useFaqs = (limit?: number) =>
  useQuery({
    queryKey: ["faqs", limit ?? "all"],
    queryFn: async () => {
      let q = supabase.from("faqs").select("*").eq("is_published", true).order("sort_order");
      if (limit) q = q.limit(limit);
      const { data, error } = await q;
      if (error) throw error;
      return data ?? [];
    },
  });

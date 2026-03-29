import { Bell } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useUser } from "@/contexts/UserContext";

export const NotificationBell = () => {
  const navigate = useNavigate();
  const { user } = useUser();
  const [unread, setUnread] = useState(0);

  useEffect(() => {
    if (!user) return;
    const fetchCount = async () => {
      const { count } = await supabase
        .from("notifications")
        .select("*", { count: "exact", head: true })
        .eq("user_id", user.id)
        .eq("is_read", false);
      setUnread(count || 0);
    };
    fetchCount();
  }, [user]);

  return (
    <button
      onClick={() => navigate("/alerts")}
      className="relative rounded-full p-1.5 text-primary-foreground/80 transition hover:bg-primary-foreground/10"
    >
      <Bell className="h-5 w-5" />
      {unread > 0 && (
        <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-[9px] font-bold text-destructive-foreground">
          {unread}
        </span>
      )}
    </button>
  );
};

import { supabase } from "@/lib/supabase";

export const useRealtimeData = (tableName, userId, onDataChange) => {
  const subscription = supabase
    .channel(`public:${tableName}`)
    .on(
      "postgres_changes",
      {
        event: "*",
        schema: "public",
        table: tableName,
        filter: `user_id=eq.${userId}`,
      },
      (payload) => {
        if (onDataChange) {
          onDataChange(payload);
        }
      },
    )
    .subscribe();

  return () => {
    subscription.unsubscribe();
  };
};

export const useRealtimeSalesData = (userId) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch initial data
    const fetchData = async () => {
      const { data: salesData, error } = await supabase
        .from("sales_data")
        .select("*")
        .eq("user_id", userId);

      if (!error) {
        setData(salesData);
      }
      setLoading(false);
    };

    fetchData();

    // Subscribe to changes
    const unsubscribe = useRealtimeData("sales_data", userId, (payload) => {
      if (payload.eventType === "INSERT") {
        setData([payload.new, ...data]);
      } else if (payload.eventType === "UPDATE") {
        setData(data.map((d) => (d.id === payload.new.id ? payload.new : d)));
      } else if (payload.eventType === "DELETE") {
        setData(data.filter((d) => d.id !== payload.old.id));
      }
    });

    return unsubscribe;
  }, [userId]);

  return { data, loading };
};

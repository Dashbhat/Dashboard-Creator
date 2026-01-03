import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, type ReadingInput } from "@shared/routes";

// GET /api/readings/latest
export function useLatestReading() {
  return useQuery({
    queryKey: [api.readings.latest.path],
    queryFn: async () => {
      const res = await fetch(api.readings.latest.path);
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch latest reading");
      return api.readings.latest.responses[200].parse(await res.json());
    },
    refetchInterval: 30000, // Refresh every 30 seconds
  });
}

// GET /api/readings (History)
export function useReadings() {
  return useQuery({
    queryKey: [api.readings.list.path],
    queryFn: async () => {
      const res = await fetch(api.readings.list.path);
      if (!res.ok) throw new Error("Failed to fetch reading history");
      return api.readings.list.responses[200].parse(await res.json());
    },
  });
}

// POST /api/readings
export function useCreateReading() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: ReadingInput) => {
      const res = await fetch(api.readings.create.path, {
        method: api.readings.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      
      if (!res.ok) {
        if (res.status === 400) {
          const error = api.readings.create.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error("Failed to create reading");
      }
      return api.readings.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.readings.latest.path] });
      queryClient.invalidateQueries({ queryKey: [api.readings.list.path] });
    },
  });
}

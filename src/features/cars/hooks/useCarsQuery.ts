import { useQuery } from "@tanstack/react-query";
import { getCars } from "../services/getCars";

export function useCarsQuery() {
  return useQuery({
    queryKey: ["cars"],
    queryFn: getCars,
  });
}

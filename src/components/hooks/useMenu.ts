import { fetchMenus } from "../api/manuApi"
import { useQuery } from "@tanstack/react-query"


export function useMenus() {
  const query = useQuery({
    queryKey: ["menus"],
    queryFn: ({signal}) => fetchMenus(signal, Math.random() < 0.5)
  })

  return { 
    menus: query.data ?? [], 
    isLoading: query.isPending, 
    error: query.error ? query.error.message: null, 
    retry: () => {
      query.refetch()
    } 
  }
}

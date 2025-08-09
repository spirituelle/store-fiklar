import { apiClient } from "./client"
import type { FilterOptions, Attribute } from "@/lib/types"

export const filtersApi = {
  getFilterOptions: async (): Promise<Attribute[]> => {
    const res = await apiClient.get<FilterOptions>("/attribute");
    console.log(res.data); 
    return res.data
  },
}

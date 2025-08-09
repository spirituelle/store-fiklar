
"use client"

import { useQuery } from "@tanstack/react-query";
import { createContext, useCallback, useContext, useEffect, useState } from "react"
import { usePathname } from "next/navigation";
import { settingApi } from "@/lib/api/setting"
import {Setting, Tax} from "@/lib/types"

interface SettingContextType {
  settingData: Setting
  priceWithTax: (value: number, tax: Tax) => string

}

const SettingContext = createContext<SettingContextType | null>(null)


export function useSetting() {
  const context = useContext(SettingContext)
  if (!context) {
    throw new Error("useSetting must be used within CartProvider")
  }
  return context
}



export function SettingProvider ({children}: {children: React.ReactNode}) {
  const [settingData, setSettingData] = useState<Setting>({} as Setting);
//   const [settingObj, setSettingObj] = useState({});
  const { data, isLoading, refetch } = useQuery({
    queryKey: ["settings"],
        queryFn: settingApi.getSetting,
        enabled: false,
        refetchInterval: false
  });
  const pathName =usePathname()

  useEffect(()=>{
    refetch()

      // eslint-disable-next-line react-hooks/exhaustive-deps
  },[])

  useEffect(() => {
    if (data) {
      refetch()
      setSettingData(data);
    //   setSettingObj(data);
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoading,data,pathName]);

  // Convert Currency as per Exchange Rate
  const priceWithTax = useCallback(
    (value: number, tax: Tax) => {
        if(!tax) return Number(value) + " MAD"
           // return price HTT (prix HTT = value + value * parseFloat taxeRate / 100 );
           const taxRate = parseFloat(tax.rate) / 100
            const amount = Number(value + value * taxRate)
            return amount.toFixed(2) + " MAD"
    },
    []
  );
  return (
    <SettingContext.Provider value={{settingData, priceWithTax}}>
      {children}
    </SettingContext.Provider>
  );
};

import React, { useEffect } from "react";
import { createContext , useContext , useState } from "react";

export const transactioncontext = createContext(null);
export function TransactionProvider(prop){
 const [transactactions , settransaction] = useState(() => {
  const saved = localStorage.getItem("transactions");
  return saved ? JSON.parse(saved) : [];
});

useEffect(()=>{
    localStorage.setItem("transactions" , JSON.stringify(transactactions))
},[transactactions])
 
const addtransaction = (type , amount)=>{
const trns = {
    id:Date.now(),
    amount,
    time: new Date().toLocaleString(),
    type,
};
settransaction((prev) => [trns ,...prev]);
}
return(
    <transactioncontext.Provider value={{ transactactions , addtransaction}}>
    {prop.children}
    </transactioncontext.Provider>
)
}


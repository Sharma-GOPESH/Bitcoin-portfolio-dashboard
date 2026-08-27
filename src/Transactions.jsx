import React from "react";
import {NavLink} from "react-router-dom";
import Dashboard from "./Dashboard.jsx";
import { useState , useEffect,useContext, createContext } from "react";
import "./App.css";
import {transactioncontext , TransactionProvider} from "./transactioncontext.jsx"
function Transactions() {
const{ transactactions  }= useContext(transactioncontext)
    return(
    <>
        <div id="whole">
        <div id="nvgn">
        <NavLink to={'/'} id="frst">Dashboard</NavLink><br></br>
        <NavLink to={"/Transactions"} id="scnd">Transaction</NavLink>   
        </div>
        <div id="transactions">
        <h1>Transactions</h1>
        <hr></hr>
        <div id="elmnts">
           { transactactions.map((prev) =>(
                <div key={prev.id} className="div_elemnt">
            <h4>Amount:{prev.type ==="buy" || prev.type==="sell" ? `${prev.amount}BTC`:`$${prev.amount}`}</h4>
            <h4>Time:{prev.time}</h4>
            <h4>Transaction Type= {prev.type}</h4>        
                </div>
            ))
        }
        </div>
        </div>
        </div>
    </>
    )
    
}
export default Transactions

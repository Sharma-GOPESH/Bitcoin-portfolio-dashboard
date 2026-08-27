import React, { use } from "react";
import {NavLink} from "react-router-dom";
import "./App.css";
import { useState, useEffect , useContext , createContext } from 'react';
import { AreaChart,LineChart, Line,Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import {transactioncontext , TransactionProvider} from "./transactioncontext.jsx"


function Dashboard() {
    const { addtransaction ,transactactions}=useContext(transactioncontext)
    const [history , sethistory] = useState([])
    const [data , setdata] = useState([])
    const [loading , setloading] = useState(true)
    const [usdbalance ,setusdbalance] = useState(100000)
    const [btcholding ,setbtcholding] =useState(22.453)
    const[quantity, setquantity] = useState("")
    const[showbuybutton , setbuybutton] = useState(false)
    const[showsellbutton , setsellbutton] = useState(false)
    const [depositamnt , setdepositamnt] =useState("")
    const [depositbtn ,setdepositbtn] = useState(false)
    const [sellquantity , setsellquantity] = useState("")
    const[withdrawamnt , setwithdrawamnt] = useState("")
    const [wthdrbtn, setwthdrbtn] = useState(false)
    
    //*****************************************************************************************************************

// function to get data from api
    useEffect(()=>{
        const fetchdata = async () => {
            setloading(true)
        const response = await fetch("https://api.coingecko.com/api/v3/coins/bitcoin/market_chart?vs_currency=usd&days=1")
        const result = await response.json();
           const formatted = result.prices.map(item => ({
            time: new Date(item[0]).toLocaleDateString([], {hour:'2-digit' , minute :"2-digit"}),
            price: Number(item[1].toFixed(2))
        }))
        setdata(formatted)
        console.log(formatted)
        setloading(false)
        }
        fetchdata()
    },[])

    
    //********************************************************************************************************************** */
// function to buy BTC
    function tobuy(){
        if(!showbuybutton) return;
        const current_price =data[data.length -1].price
        const qty = parseInt(quantity)
        if(!qty||qty<=0){
            alert("enter valid amount!!")
            return;
        }
        if(!current_price){
            alert("Loading current price please wait!!")
        }

    const cost = qty*current_price

    if(usdbalance<cost){
        alert("Insufficient Balance!!")
        return;
    }
    setbtcholding(prev => prev +qty)
    setusdbalance(prev=>prev-cost)
    setquantity("")
    alert("Successfully purchased!!")
    addtransaction("buy" , qty)
    setquantity("")
    setbuybutton(false)
    }

    //********************************************************************************************************************** */

    // function to sell BTC
    function tosell(){
    if(!showsellbutton) return;
    if(!sellquantity||sellquantity>btcholding){
        alert("Insufficient Balance To Sell!!")
        return;
    }
    setsellquantity(sellquantity);
    setbtcholding(prev => prev-sellquantity)
    alert("Successfully Sold!!")
    addtransaction("sell" , sellquantity)
    setusdbalance(prev => prev+(sellquantity*`${data[data.length-1].price}`))
    setsellquantity("")
    setsellbutton(false)     
    }

    //********************************************************************************************************************** */

// function to deposit amount
    function deposit(){
        if(!depositbtn) return;
    const amnt = parseInt(depositamnt)
    if(!amnt||amnt<=0){
        alert("Enter Valid Amount!!")
        return;
    }
    setdepositamnt(amnt)
    setusdbalance(prev=>prev+amnt)
    alert("Amount Successfully Deposited!!")
    addtransaction("deposited" , amnt)
    setdepositamnt("")
    setdepositbtn(false)
    return;
    }

    //********************************************************************************************************************** */

// function to withdraw amount
       function withdraw(){
    const wthamnt = withdrawamnt
    if(!wthdrbtn) return;
    if(!wthamnt||wthamnt>parseInt(data[data.length-1].price * (btcholding))){
        alert("Enter Valid Amount!!")
        return;
    }
   setwithdrawamnt(wthamnt)
   setbtcholding(prev=>prev-(wthamnt/`${(data[data.length -1].price)}`))
    setusdbalance(prev=> prev + Number(wthamnt))
   alert("Amount Successfully Withdrawled!!")
   addtransaction("Withdrawled" , wthamnt)
   setwithdrawamnt("")
   setwthdrbtn(false)

    }

    useEffect(()=>{
    const save =  JSON.parse(localStorage.getItem("balance"))
    const save_2 = JSON.parse(localStorage.getItem("BTCHolding"))
    if(save!==null) setusdbalance(save);
    if(save_2!==null) setbtcholding(save_2)
    },[])

    useEffect(()=>{
        localStorage.setItem("balance" , JSON.stringify(usdbalance))
        localStorage.setItem("BTCHolding" , JSON.stringify(btcholding))
          if (data.length > 0) {
    const currentPrice = data[data.length - 1].price ?? data[data.length - 1][1];
    localStorage.setItem("portfolio", String(currentPrice * btcholding));
  }
    },[usdbalance,btcholding,data])

    //********************************************************************************************************************** */


        return(
        <>
        <div id="Father">
        <div id="nvgn">
        <NavLink to={'/'} id="frst">Dashboard</NavLink><br></br>
        <NavLink to={"/Transactions"} id="scnd">Transaction</NavLink>   
        </div>
        <div id="main">
             <div id="header">
         <h1>Dashboard</h1>
        <hr></hr>
        </div>
         <div id="prtfl">
            <div id="prt">
            <h4>Current PortFolio</h4>
            <h2>BTC: {btcholding.toFixed(2)} </h2>
            <h2>USD:{loading ? "Loading..." :`$${(data[data.length-1].price*(btcholding).toFixed(2)).toLocaleString()}`}</h2>
            </div>
            <div id="blnc">
            <h4>Balance</h4>
            <h2>{`$${(usdbalance.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2}))}`}</h2>
            </div>
            {depositbtn?(
                <>
              <input type="number" id="inpt" placeholder="Enter Deposit Amount" value={depositamnt} onChange={(e)=>{setdepositamnt(e.target.value)}}></input>
              <button id ="confirm" onClick={()=>{deposit()}}>Confirm</button>
              </>
            ):
            <button id="deposit" onClick={()=>{setdepositbtn(true)}} className="deposit">Deposit</button>
            }
              {wthdrbtn?(
                <>
              <input type="number" id="inpt" placeholder="Enter Withdraw Amount" value={withdrawamnt} onChange={(e)=>{setwithdrawamnt(e.target.value)}}></input>
              <button id ="confirm" onClick={()=>{withdraw()}}>Confirm</button>
              </>
            ):
            <button id="withdraw" onClick={()=>{setwthdrbtn(true)}} className="deposit">Withdraw</button>}
        </div>
            <h3>Current Price:{loading ? "Loading..." :`$${data[data.length -1].price.toLocaleString()}`}</h3>
             <div id="graph">
            <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={data}>
            <XAxis dataKey="time" />
            <YAxis domain={['auto', 'auto']} />
            <Tooltip 
            formatter={(value) => [`$${value.toLocaleString()}`, "Price"]} />
            <Area type="monotone" dataKey="price" stroke="#8884d8" dot={false} />
        </AreaChart>
    </ResponsiveContainer>
           {showbuybutton?(
            <>
            <input type="number" id="inpt" value={quantity} onChange={(e)=>setquantity(e.target.value)} placeholder="Enter Bitcoin quantity"></input>
           <button id ="confirm" onClick={()=>{tobuy()}}>Confirm</button>
           </>
           ): 
           <button id="buy" className="buy" onClick={()=>{setbuybutton(true)}}>BUY</button>}
            {showsellbutton?(
            <>
            <input type="number" id="inpt" value={sellquantity} onChange={(e)=>setsellquantity(e.target.value)} placeholder="Enter Selling quantity of BTC"></input>
           <button id ="confirm" onClick={()=>{tosell()}}>Confirm</button>
           </>
           ): 
            <button id="sell" onClick={()=>{setsellbutton(true)}} className="buy">SELL</button>}
        </div>
        </div>
        </div>
        </>
    )
    
}
export default Dashboard

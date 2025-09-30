

import logo from "./exchange.gif";
import './App.css'
import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [exchangeRates, setExchangeRates] = useState({});
  const [amount, setAmount] = useState(1);
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("INR");
  const [convertedAmount, setConvertedAmount] = useState(null);
  useEffect(() => {
    const apiUrl = `https://api.exchangerate-api.com/v4/latest/${fromCurrency}`;
    axios.get(apiUrl)
      .then(
        response => {
          setExchangeRates(response.data.rates);

        }
      )

      .catch(error => {
        console.error("Error fetching exchange rates:", error);

      });


  }, [fromCurrency])
  useEffect(() => {
    const conversionRate = exchangeRates[toCurrency];
    if (conversionRate) {
      const converted = amount * conversionRate;
      setConvertedAmount(converted.toFixed(2));

    }

  }, [amount, fromCurrency, toCurrency, exchangeRates]);


  const handlechange = (e) => {
    const { name, value } = e.target;
    switch (name) {
      case "amount": setAmount(value);
        break;

      case "fromCurrency": setFromCurrency(value);
        break;


      case "toCurrency": setToCurrency(value);
        break;


    }

  }


  return (
    <>
      <div className="card">
        <img src={logo} width="60" alt="test" />
        <h1 className="text-6xl">Currency Converter</h1>
        <div className="currency_exchange">

          <div className="input_container">
            <lebel className="input_label">Amount:</lebel>
            <input type="number" name="amount" value={amount} className="input_field" onChange={handlechange} />
          </div>
          <div className="input_container">
            <lebel className="input_label">From Currency:</lebel>
            <select name="fromCurrency" value={fromCurrency} onChange={handlechange} className="input_field">
              {

                Object.keys(exchangeRates).map(currency => (
                  <option key={currency} value={currency}>
                    {currency}

                  </option>

                ))}
              
            </select>
          </div>
          <div className="input_container">
            <lebel className="input_label">To Currency:</lebel>
            <select name="toCurrency" value={toCurrency} onChange={handlechange} className="input_field">
              {
                Object.keys(exchangeRates).map(currency =>(
                  <option key={currency} value={currency}>
                    {currency}
                  </option>
                ))
              }
            </select>
          </div>
        </div>

        <div className="output">
          <h2>Converted Amount:<b>{convertedAmount}</b></h2>
        </div>
      </div>
    </>
  )
}

export default App;

import { useEffect, useState } from "react";
import InputBox from "./components/InputBox";
import useCurrencyInfo from "./hooks/useCurrencyInfo";
function App() {
  const [from, setFrom] = useState("usd");
  const [to, setTo] = useState("inr");
  const currencyoptions = useCurrencyInfo(from);
  const [amount, setAmount] = useState(1);

  const [convertedAmount, setConvertedAmount] = useState(0);

  useEffect(() => {
    if (currencyoptions[to]) {
      setConvertedAmount((amount * currencyoptions[to]).toFixed(2));
    }
  }, [amount, to, currencyoptions]);

  const swap = () => {
    setFrom(to);
    setTo(from);
    setConvertedAmount(amount);
    setAmount(convertedAmount);
  };

  return (
    <>
      <div
        className="w-full h-screen flex justify-center items-center bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            'url("https://images.pexels.com/photos/3532544/pexels-photo-3532544.jpeg")',
        }}
      >
        <div className="h-auto w-150  rounded-2xl opacity-100 bg-slate-300 p-5 ">
          <h3 className="text-center font-bold text-2xl">
            💱 Currency Converter
          </h3>
          <div className="text-center text-sm">
            {currencyoptions[to] &&
              `${amount} ${from.toUpperCase()} = ${convertedAmount} ${to.toUpperCase()}`}
          </div>
          <InputBox
            label="From"
            currencyOptions={currencyoptions}
            selectedCurrency={from}
            onCurrencyChange={(currency) => setFrom(currency)}
            amount={amount}
            onAmountChange={(amount) => setAmount(amount)}
          />
          <div className="flex justify-center items-center">
            <button
              type="button"
              className="h-10 w-24 -mt-2.5 -mb-5.5 bg-sky-700 rounded text-white hover:bg-sky-600 transition cursor-pointer"
              onClick={swap}
            >
              Swap
            </button>
          </div>
          <InputBox
            label="To"
            currencyOptions={currencyoptions}
            onCurrencyChange={(currency) => setTo(currency)}
            selectedCurrency={to}
            amount={convertedAmount}
            amountDisabled
          />
        </div>
      </div>
    </>
  );
}

export default App;

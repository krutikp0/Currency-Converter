import React, { useId } from "react";

function InputBox({
  label,
  currencyOptions,
  selectedCurrency,
  amount,
  onAmountChange,
  onCurrencyChange,
  amountDisabled = false,
  currencyDisabled = false,
}) {
  const cid = useId();
  return (
    <div className="w-full h-auto mt-3 flex justify-between rounded-2xl p-4 bg-white">
      <div className="flex flex-col justify-around gap-5">
        <label htmlFor={cid} className="text-slate-600 ">
          {label}
        </label>
        <input
          id={cid}
          className="bg-blue-200 w-40 appearance-none rounded-xl h-10 outline-none px-2"
          type="number"
          value={amount}
          onChange={(e) => onAmountChange?.(Number(e.target.value))}
          disabled={amountDisabled}
        />
      </div>

      <div className="flex flex-col justify-between ">
        <label className="text-slate-600 ">Select Currency</label>
        <select
          className="h-10 bg-blue-200 rounded-xl px-4 outline-none"
          onChange={(e) => onCurrencyChange && onCurrencyChange(e.target.value)}
          value={selectedCurrency}
        >
          {currencyOptions &&
            Object.keys(currencyOptions).map((currency) => (
              <option key={currency} value={currency}>
                {currency.toUpperCase()}
              </option>
            ))}
        </select>
      </div>
    </div>
  );
}

export default InputBox;

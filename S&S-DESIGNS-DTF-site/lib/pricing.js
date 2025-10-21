export function calcPrice({ widthIn, heightIn, ratePerSqFt=6.5, minCharge=12, bulkBreaks=[{sqft:10,rate:6.0},{sqft:25,rate:5.5},{sqft:50,rate:5.0}] }) {
  const sqft = (widthIn*heightIn)/144;
  let rate = ratePerSqFt;
  for (const b of bulkBreaks) if (sqft>=b.sqft) rate=b.rate;
  const subtotal = Math.max(minCharge, sqft*rate);
  const total = +(subtotal).toFixed(2);
  return { sqft:+sqft.toFixed(2), rate, subtotal:+subtotal.toFixed(2), total };
}

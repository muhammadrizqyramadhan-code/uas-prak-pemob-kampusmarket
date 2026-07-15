export const formatRupiah = (usdPrice) => {
  const rate = 15500;
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(usdPrice * rate);
};

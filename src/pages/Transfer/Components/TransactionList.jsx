import TransactionCard from "./TransactionCard";

export default function TransactionList({ transaksi }) {
  return (
    <div className="space-y-2">
      {transaksi.map((item) => (
        <TransactionCard key={item.id} data={item} />
      ))}
    </div>
  );
}
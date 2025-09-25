import { numberFormat } from "@/utils/Helper";

interface TransactionsType {
    id: number,
    order_id: number,
    amount: number,
    status: string,
    trans_id: number,
    created_at: string
}

export default function Table({ transactions }: { transactions: TransactionsType[] }) {

    return (
        <div className="table-responsive">
            <table className="table align-middle">
                <thead>
                    <tr>
                        <th>شماره سفارش</th>
                        <th>مبلغ</th>
                        <th>وضعیت</th>
                        <th>شماره پیگیری</th>
                        <th>تاریخ</th>
                    </tr>
                </thead>
                <tbody>
                    {transactions.map(transaction => (
                        <tr key={transaction.id}>
                            <th>
                                {transaction.id}
                            </th>
                            <td className="text-warning">{numberFormat(transaction.amount)} تومان</td>
                            <td>
                                <span className={transaction.status === 'موفق' ? "text-success" : 'text-danger'}>{transaction.status}</span>
                            </td>
                            <td>{transaction.trans_id}</td>
                            <td>{transaction.created_at}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
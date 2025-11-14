

type TableProps<T extends Object>={
    title: string

    columns: {
        key: keyof T,
        col: string
    }[]

    data: T[];

    error?: string;
    loading?: boolean;
    emptyMessage?: string;

    onRowClick?: (id: string) => void;
    onChange?: (id: string) => void
};

export function Table<T extends { id: string }>({
    columns,
    data,
    error,
    loading,
    emptyMessage="Нет данных",
    title,
    onChange,
    onRowClick,
}: TableProps<T>) {
    return (
        <div>
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-4xl font-light text-black">
                    {title} <span className="text-2xl text-black/60">+</span>
                </h1>
                {onChange&&
                    <div className="flex-1 max-w-md">
                        <input
                            type="text"
                            placeholder="поиск"
                            onChange={(e) => onChange(e.target.value)}
                            className="w-full bg-transparent border-0 border-b border-black/30 text-black placeholder:text-black/50 focus:outline-none focus:border-back transition-colors pb-1 font-light"
                        />
                    </div>
                }
            </div>

            {error&&(
                <div className="bg-red-500/20 border border-red-500/50 text-red-400 px-4 py-3 rounded mb-4">
                    {error}
                </div>
            )}

            {loading? (
                <div className="text-black/60">Загрузка...</div>
            ):(
                <div className="bg-white border border-gray-200 overflow-hidden">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-gray-100">
                                {columns.map(({ key,col }) => (
                                    <th
                                        key={String(key)}
                                        className="text-left px-6 py-4 text-black/60 font-normal text-sm uppercase tracking-wider"
                                    >
                                        {col}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {!data.length? (
                                <tr>
                                    <td
                                        colSpan={columns.length}
                                        className="px-6 py-8 text-center text-black/60"
                                    >
                                        {emptyMessage}
                                    </td>
                                </tr>
                            ):(
                                data.map((row) => (
                                    <tr
                                        key={row.id}
                                        onClick={() => onRowClick?.(row.id)}
                                        className={`${onRowClick? 'cursor-pointer':''} border-b border-gray-200 hover:bg-gray-50 transition-colors ${onRowClick? "cursor-pointer":""
                                            }`}
                                    >

                                        {
                                            columns.map(({ key }) => (
                                                <td key={key as string} className="px-6 py-4 text-black">
                                                    {String(row[key])}
                                                </td>
                                            ))
                                        }
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
import { WhereCondition } from './queries/BaseQuery';

export function buildWhere<T>(
    where: Partial<T> | WhereCondition<T>[],
    quoteIdentifier: (col: string) => string,
    paramPlaceholder: (i: number) => string
) {
    const conditions: WhereCondition<T>[] = Array.isArray(where)
        ? where
        : Object.entries(where).map(([col, val]) => ({ column: col as keyof T, value: val }));

    const params: any[] = [];
    const sql = conditions
        .map((cond, i) => {
            const op = cond.operator ?? '=';
            const logic = i === 0 ? '' : ` ${cond.logic ?? 'AND'} `;
            params.push(cond.value);
            return `${logic}${quoteIdentifier(cond.column as string)} ${op} ${paramPlaceholder(i)}`;
        })
        .join('');

    return { sql, params };
}

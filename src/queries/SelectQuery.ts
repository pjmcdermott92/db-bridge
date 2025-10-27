import { buildWhere } from '../helpers';
import { BaseQuery, WhereCondition } from './BaseQuery';

export class SelectQuery<T> extends BaseQuery<T> {
    private _columns: (keyof T)[] = [];
    private _where: Partial<T> | WhereCondition<T>[] = [];
    private _limit?: number;

    select(cols: (keyof T)[] = []) {
        this._columns = cols;
        return this;
    }

    where(where: Partial<T> | WhereCondition<T>[]) {
        this._where = where;
        return this;
    }

    limit(limit: number) {
        this._limit = limit;
        return this;
    }

    toQuery() {
        if (!this._table) throw new Error('Table required');

        const params: any[] = [];
        const cols = this._columns.length
            ? this._columns.map(c => this.quoteIdentifier(c as string)).join(', ')
            : '*';

        let sql = 'SELECT ';
        if (this._adapter?.dialect === 'mssql' && this._limit !== undefined)
            sql += `TOP ${this._limit} `;

        sql += `${cols} FROM ${this.quoteIdentifier(this._table)}`;

        if (this._where && Object.keys(this._where).length !== 0) {
            const whereResult = buildWhere(
                this._where,
                this.quoteIdentifier.bind(this),
                (i: number) => this.paramPlaceholder(i)
            );
            sql += ` WHERE ${whereResult.sql}`;
            params.push(...whereResult.params);
        }

        if (this._adapter?.dialect !== 'mssql' && this._limit !== undefined)
            sql += ` LIMIT ${this._limit}`;

        return { sql, params };
    }
}

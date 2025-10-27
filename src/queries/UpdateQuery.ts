import { buildWhere } from '../helpers';
import { BaseQuery, WhereCondition } from './BaseQuery';

export class UpdateQuery<T> extends BaseQuery<T> {
    private _set: Partial<T> = {};
    private _where: Partial<T> | WhereCondition<T>[] = [];

    set(values: Partial<T>) {
        this._set = values;
        return this;
    }

    where(where: Partial<T> | WhereCondition<T>[]) {
        this._where = where;
        return this;
    }

    toQuery() {
        if (!this._table) throw new Error('Table required');
        const params: any[] = [];

        const setSql = Object.entries(this._set)
            .map(([col, val], i) => {
                params.push(val);
                return `${this.quoteIdentifier(col)} = ${this.paramPlaceholder(i)}`;
            })
            .join(', ');

        let sql = `UPDATE ${this.quoteIdentifier(this._table)} SET ${setSql}`;

        if (this._where && Object.keys(this._where).length !== 0) {
            const whereResult = buildWhere(
                this._where,
                this.quoteIdentifier.bind(this),
                (i: number) => this.paramPlaceholder(params.length + i)
            );
            sql += ` WHERE ${whereResult.sql}`;
            params.push(...whereResult.params);
        }

        return { sql, params };
    }
}

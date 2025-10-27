import { buildWhere } from '../helpers';
import { BaseQuery, WhereCondition } from './BaseQuery';

export class DeleteQuery<T> extends BaseQuery<T> {
    private _where: Partial<T> | WhereCondition<T>[] = [];

    where(where: Partial<T> | WhereCondition<T>[]) {
        this._where = where;
        return this;
    }

    toQuery() {
        if (!this._table) throw new Error('Table required');
        const params: any[] = [];
        let sql = `DELETE FROM ${this.quoteIdentifier(this._table)}`;

        if (this._where && Object.keys(this._where).length !== 0) {
            const whereResult = buildWhere(
                this._where,
                this.quoteIdentifier.bind(this),
                (i: number) => this.paramPlaceholder(i)
            );
            sql += ` WHERE ${whereResult.sql}`;
            params.push(...whereResult.params);
        }

        return { sql, params };
    }
}

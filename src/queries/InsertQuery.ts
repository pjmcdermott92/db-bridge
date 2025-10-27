import { BaseQuery } from './BaseQuery';

export class InsertQuery<T> extends BaseQuery<T> {
    private _values: Partial<T> = {};

    values(vals: Partial<T>) {
        this._values = vals;
        return this;
    }

    toQuery() {
        if (!this._table) throw new Error('Table required');
        const columns = Object.keys(this._values).map(c => this.quoteIdentifier(c));
        const params = Object.values(this._values);
        const placeholders = params.map((_, i) => this.paramPlaceholder(i));

        const sql = `INSERT INTO ${this.quoteIdentifier(this._table)} (${columns.join(
            ', '
        )}) VALUES (${placeholders.join(', ')})`;
        return { sql, params };
    }
}

import { BaseAdapter } from '../adapters/BaseAdapter';

export type WhereCondition<T> = {
    column: keyof T;
    value: any;
    operator?: string;
    logic?: 'AND' | 'OR';
};

export abstract class BaseQuery<T> {
    protected _table?: string;
    protected _adapter?: BaseAdapter;

    from(table: string) {
        this._table = table;
        return this;
    }

    setAdapter(adapter: BaseAdapter) {
        this._adapter = adapter;
        return this;
    }

    protected quoteIdentifier(col: string): string {
        switch (this._adapter?.dialect) {
            case 'mssql':
                return `${col}`;
            case 'postgres':
                return `"${col}"`;
            case 'mysql':
                return `\`${col}\``;
            default:
                return col;
        }
    }

    protected paramPlaceholder(idx: number): string {
        switch (this._adapter?.dialect) {
            case 'postgres':
                return `$${idx + 1}`;
            case 'mssql':
                return `@p${idx}`;
            default:
                return '?';
        }
    }

    abstract toQuery(): { sql: string; params: any[] };
}

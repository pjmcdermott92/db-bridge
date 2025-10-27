import { BaseAdapter } from '../adapters/BaseAdapter';
import { DeleteQuery, InsertQuery, SelectQuery, UpdateQuery } from '../queries';

export class TableClient<T> {
    constructor(private table: string, private adapter: BaseAdapter) {}

    findMany(opts?: { where?: Partial<T>; limit?: number }) {
        const query = new SelectQuery<T>().from(this.table).setAdapter(this.adapter);
        if (opts?.where) query.where(opts.where);
        if (opts?.limit) query.limit(opts.limit);
        return this.adapter.execute<T>(query);
    }

    findUnique(opts: { where: Partial<T> }) {
        const query = new SelectQuery<T>()
            .from(this.table)
            .setAdapter(this.adapter)
            .where(opts.where)
            .limit(1);
        return this.adapter.execute<T>(query).then(r => r[0] ?? null);
    }

    create(values: Partial<T>) {
        const query = new InsertQuery<T>().from(this.table).setAdapter(this.adapter).values(values);
        return this.adapter.execute(query);
    }

    update(values: Partial<T>, where: Partial<T>) {
        const query = new UpdateQuery<T>()
            .from(this.table)
            .setAdapter(this.adapter)
            .set(values)
            .where(where);
        return this.adapter.execute(query);
    }

    delete(where: Partial<T>) {
        const query = new DeleteQuery<T>().from(this.table).setAdapter(this.adapter).where(where);
        return this.adapter.execute(query);
    }
}

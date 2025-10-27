import sql, { ConnectionPool, config as MSSQLConfig } from 'mssql';
import { BaseAdapter, Dialect } from './BaseAdapter';
import { BaseQuery } from '../queries/BaseQuery';
export { type MSSQLConfig };

export class MSSQLAdapter extends BaseAdapter {
    dialect: Dialect = 'mssql';
    private pool: ConnectionPool | null = null;
    private connecting: Promise<void> | null = null;

    constructor(private config: MSSQLConfig) {
        super();
    }

    private async ensureConnected(): Promise<void> {
        if (this.pool?.connected) return;

        if (!this.connecting) {
            this.pool = new sql.ConnectionPool({
                ...this.config,
                options: {
                    encrypt: true,
                    trustServerCertificate: true,
                    ...this.config.options,
                },
            });

            this.connecting = this.pool
                .connect()
                .then(() => {
                    // Connected, we ignore the ConnectionPool result
                })
                .finally(() => {
                    this.connecting = null; // reset after connect attempt
                });
        }

        await this.connecting;
    }

    async execute<T>(query: BaseQuery<any>): Promise<T[]> {
        await this.ensureConnected();
        const { sql: sqlText, params } = query.toQuery();
        return this.rawExecute<T>(sqlText, params);
    }

    async rawExecute<T>(sqlText: string, params: any[] = []): Promise<T[]> {
        await this.ensureConnected();
        if (!this.pool) throw new Error('Connection pool not initialized');

        const request = this.pool.request();
        params.forEach((v, i) => request.input(`p${i}`, v));

        // Replace '?' placeholders with @p0, @p1, etc.
        let idx = 0;
        const finalSql = sqlText.replace(/\?/g, () => `@p${idx++}`);

        const result = await request.query(finalSql);
        return result.recordset as T[];
    }

    async close(): Promise<void> {
        if (this.pool) {
            await this.pool.close();
            this.pool = null;
        }
    }
}

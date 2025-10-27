import snowflake, { Connection as SnowflakeConnection, SnowflakeError } from 'snowflake-sdk';
import { BaseQuery } from '../queries/BaseQuery';
import { BaseAdapter, Dialect } from './BaseAdapter';

export type SnowflakeConfig = {
    account: string;
    username: string;
    password: string;
    warehouse: string;
    database: string;
    schema: string;
};

export class SnowflakeAdapter extends BaseAdapter {
    dialect: Dialect = 'snowflake';
    private connection: SnowflakeConnection;
    private connecting: Promise<void> | null = null;
    private connected = false;
    private config: SnowflakeConfig;

    constructor(config: SnowflakeConfig) {
        super();
        this.config = config;
        this.connection = snowflake.createConnection({
            account: config.account,
            username: config.username,
            password: config.password,
            warehouse: config.warehouse,
            database: config.database,
            schema: config.schema,
        });
    }

    private async ensureConnected(): Promise<void> {
        if (this.connected) return;

        if (!this.connecting) {
            this.connecting = new Promise<void>((resolve, reject) => {
                this.connection.connect(err => {
                    if (err) {
                        return reject(err);
                    }
                    this.connected = true;
                    resolve();
                });
            })
                .then(async () => {
                    await this.executeStatement(`USE WAREHOUSE "${this.config.warehouse}"`);
                    await this.executeStatement(`USE DATABASE "${this.config.database}"`);
                    await this.executeStatement(`USE SCHEMA "${this.config.schema}"`);
                })
                .finally(() => {
                    this.connecting = null;
                });
        }
        await this.connecting;
    }

    private executeStatement(sql: string, params: any[] = []): Promise<void> {
        return new Promise<void>((resolve, reject) => {
            this.connection.execute({
                sqlText: sql,
                binds: params,
                complete: (err: SnowflakeError | undefined) => {
                    if (err) reject(err);
                    else resolve();
                },
            });
        });
    }

    async execute<T>(query: BaseQuery<any>): Promise<T[]> {
        const { sql, params } = query.toQuery();
        return this.rawExecute<T>(sql, params);
    }

    async rawExecute<T>(sql: string, params: any[] = []): Promise<T[]> {
        await this.ensureConnected();

        return new Promise<T[]>((resolve, reject) => {
            this.connection.execute({
                sqlText: sql,
                binds: params,
                complete: (err: SnowflakeError | undefined, stmt: any, rows: T[] | undefined) => {
                    if (err) reject(err);
                    else resolve(rows ?? []);
                },
            });
        });
    }

    async close(): Promise<void> {
        if (this.connected) {
            return new Promise<void>((resolve, reject) => {
                this.connection.destroy(err => {
                    if (err) reject(err);
                    else {
                        this.connected = false;
                        resolve();
                    }
                });
            });
        }
    }
}

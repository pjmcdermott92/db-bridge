import { BaseQuery } from '../queries/BaseQuery';

export type Dialect = 'snowflake' | 'mssql' | 'mysql' | 'postgres';

export interface IDatabaseAdapter {
    dialect: Dialect;
    // Execute a query with parameters
    execute<T>(sql: string, params?: any[]): Promise<T[]>;
    // Wrap BaseQuery and generate dialect-specific SQL
    buildQuery(query: BaseQuery<any>): { sql: string; params: any[] };
}

export abstract class BaseAdapter {
    abstract dialect: Dialect;
    abstract execute<T>(query: BaseQuery<any>): Promise<T[]>;
    abstract rawExecute<T>(sql: string, params?: any[]): Promise<T[]>;
}
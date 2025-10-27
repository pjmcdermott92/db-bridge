import { BaseAdapter } from '../adapters/BaseAdapter';
import { TableClient } from './TableClient';

export class DatabaseClient {
    constructor(private adapter: BaseAdapter) {}

    table<T extends Record<string, any>>(tableName: string) {
        return new TableClient<T>(tableName, this.adapter);
    }
}

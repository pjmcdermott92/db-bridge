export interface Dialect {
    quoteIdentifier(identifier: string): string;
    paramPlaceholder(index: number): string;
    limitClause(limit?: number): string;
    returningClause(columns?: string[]): string;
}

export class SnowflakeDialect implements Dialect {
    quoteIdentifier(id: string) {
        return `"${id}"`;
    }
    paramPlaceholder(i: number) {
        return `:${i + 1}`;
    }
    limitClause(limit?: number) {
        return limit ? ` LIMIT ${limit}` : '';
    }
    returningClause(columns?: string[]) {
        return '';
    } // Snowflake doesn't support RETURNING
}

export class MSSQLDialect implements Dialect {
    quoteIdentifier(id: string) {
        return `[${id}]`;
    }
    paramPlaceholder(i: number) {
        return `@p${i}`;
    }
    limitClause(limit?: number) {
        return '';
    } // use TOP in SELECT
    returningClause(columns?: string[]) {
        return columns?.length ? ` OUTPUT ${columns.map(c => `[${c}]`).join(', ')}` : '';
    }
}

export class PostgresDialect implements Dialect {
    quoteIdentifier(id: string) {
        return `"${id}"`;
    }
    paramPlaceholder(i: number) {
        return `$${i + 1}`;
    }
    limitClause(limit?: number) {
        return limit ? ` LIMIT ${limit}` : '';
    }
    returningClause(columns?: string[]) {
        return columns?.length ? ` RETURNING ${columns.map(c => `"${c}"`).join(', ')}` : '';
    }
}

export class MySQLDialect implements Dialect {
    quoteIdentifier(id: string) {
        return `\`${id}\``;
    }
    paramPlaceholder(i: number) {
        return `?`;
    }
    limitClause(limit?: number) {
        return limit ? ` LIMIT ${limit}` : '';
    }
    returningClause(columns?: string[]) {
        return '';
    } // MySQL doesn't support RETURNING
}

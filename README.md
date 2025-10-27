# DBBridge

**DBBridge** is a TypeScript-first, lightweight database adapter library that allows developers to interact with multiple SQL databases using a unified, type-safe interface.

Inspired by Prisma, DBBridge emphasizes **typed queries, connection management**, and **table-level clients**, enabling flexible and maintainable database access without the overhead of a full ORM.

## Features

-   TypeScript-first design for strong typing and better developer experience
-   Supports multiple SQL databases (currently Snowflake and MSSQL)
-   Connection pooling and lifecycle management
-   Table-level clients with methods like `findMany`, `findUnique`, `insert`, `update`, and `delete`
-   Lightweight and extendable — add support for more databases easily
-   Inspired by Prisma’s type-safe query patterns

## Usage

```typescript
import dotenv from 'dotenv';
import { SnowflakeAdapter, SnowflakeConfig } from './src/adapters/SnowflakeAdapter';
import { TableClient } from './src/clients/TableClient';

dotenv.config();

const snowflakeConfig: SnowflakeConfig = {
    account: process.env.SNOWFLAKE_ACCOUNT!,
    username: process.env.DB_USERNAME!,
    password: process.env.DB_PASSWORD!,
    warehouse: process.env.SNOWFLAKE_WAREHOUSE!,
    database: process.env.SNOWFLAKE_DATABASE!,
    schema: process.env.SNOWFLAKE_SCHEMA!,
};

// This is a sample schema; you need to type your schemas as appropriate
interface Student {
    ID: number;
    LASTFIRST: string;
    STUDENT_NUMBER: string;
}

const adapter = new SnowflakeAdapter(snowflakeConfig);
const students = new TableClient<Student>('STUDENTS', adapter);

(async () => {
    const topStudents = await students.findMany({ limit: 5 });
    console.log(topStudents);

    const singleStudent = await students.findUnique({ where: { ID: 171723 } });
    console.log(singleStudent);
})();
```

## Project Structure
```bash
src/
├── adapters/ # Database adapters (Snowflake, MSSQL)
├── clients/ # TableClient and DatabaseClient
├── queries/ # Query builder classes
├── types/ # Type definitions
```

## Contributing
Contributions are welcome! If you want to:

- Add support for new databases
- Improve type safety
- Optimize connection management

…feel free to open an issue or submit a pull request.

## License
MIT License
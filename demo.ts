import dotenv from 'dotenv';
import { SnowflakeAdapter, SnowflakeConfig } from './src/adapters/SnowflakeAdapter';
import { DatabaseClient } from './src/clients/Database';
import { MSSQLAdapter, MSSQLConfig } from './src/adapters/MSSQLAdapter';
import { TableClient } from './src/clients/TableClient';

dotenv.config();

// CONFIG
const snowflakeConfig: SnowflakeConfig = {
    account: process.env.SNOWFLAKE_ACCOUNT!,
    username: process.env.DB_USERNAME!,
    password: process.env.DB_PASSWORD!,
    warehouse: process.env.SNOWFLAKE_WAREHOUSE!,
    database: process.env.SNOWFLAKE_DATABASE!,
    schema: process.env.SNOWFLAKE_SCHEMA!,
};
const mssqlConfig: MSSQLConfig = {
    user: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    server: process.env.MSSQL_SERVER!,
    options: {
        encrypt: true,
        trustServerCertificate: true,
    },
};

interface Student {
    ID: number;
    LASTFIRST: string;
    STUDENT_NUMBER: string;
}

// const adapter = new MSSQLAdapter(mssqlConfig);
const adapter = new SnowflakeAdapter(snowflakeConfig);
const students = new TableClient<Student>('STUDENTS', adapter);
// const students = new TableClient<Student>('[PowerSchool].[dbo].[STUDENTS]', adapter);

(async () => {
    const topStudents = await students.findMany({ limit: 5 });
    console.log(topStudents);
    const single = await students.findUnique({ where: { ID: 171723 } });
    console.log(single);
})();

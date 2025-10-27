import { InsertQuery } from '../src/queries';

describe('InsertQuery', () => {
    it('simple insert', () => {
        const query = new InsertQuery<{ name: string; age: number }>()
            .from('students')
            .values({ name: 'Alice', age: 15 })
            .toQuery();

        expect(query.sql).toBe('INSERT INTO students (name, age) VALUES (?, ?)');
        expect(query.params).toEqual(['Alice', 15]);
    });
});

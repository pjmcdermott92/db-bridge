import { DeleteQuery } from '../src/queries';
import { WhereCondition } from '../src/queries/BaseQuery';

describe('DeleteQuery', () => {
    it('single WHERE', () => {
        const query = new DeleteQuery<{ id: number }>().from('students').where({ id: 5 }).toQuery();

        expect(query.sql).toBe('DELETE FROM students WHERE id = ?');
        expect(query.params).toEqual([5]);
    });

    it('array WHERE with logic', () => {
        const where: WhereCondition<{ id: number; age: number }>[] = [
            { column: 'id', value: 5 },
            { column: 'age', value: 18, operator: '>=', logic: 'AND' },
        ];
        const query = new DeleteQuery<{ id: number; age: number }>()
            .from('students')
            .where(where)
            .toQuery();

        expect(query.sql).toBe('DELETE FROM students WHERE id = ? AND age >= ?');
        expect(query.params).toEqual([5, 18]);
    });
});

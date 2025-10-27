import { SelectQuery } from '../src/queries';
import { WhereCondition } from '../src/queries/BaseQuery';

describe('SelectQuery', () => {
    it('single object WHERE', () => {
        const query = new SelectQuery<{ grade_level: number; gpa: number }>()
            .from('students')
            .where({ grade_level: 10 })
            .toQuery();

        expect(query.sql).toBe('SELECT * FROM students WHERE grade_level = ?');
        expect(query.params).toEqual([10]);
    });

    it('array WHERE with operators and logic', () => {
        const where: WhereCondition<{ grade_level: number; gpa: number }>[] = [
            { column: 'grade_level', value: 10 },
            { column: 'gpa', value: 2.5, operator: '<', logic: 'OR' },
        ];
        const query = new SelectQuery<{ grade_level: number; gpa: number }>()
            .from('students')
            .where(where)
            .toQuery();

        expect(query.sql).toBe('SELECT * FROM students WHERE grade_level = ? OR gpa < ?');
        expect(query.params).toEqual([10, 2.5]);
    });
});

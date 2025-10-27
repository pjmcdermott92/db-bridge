import { UpdateQuery } from '../src/queries';
import { WhereCondition } from '../src/queries/BaseQuery';

describe('UpdateQuery', () => {
    it('update with object WHERE', () => {
        const query = new UpdateQuery<{ gpa: number; grade_level: number }>()
            .from('students')
            .set({ gpa: 3.0 })
            .where({ grade_level: 10 })
            .toQuery();

        expect(query.sql).toBe('UPDATE students SET gpa = ? WHERE grade_level = ?');
        expect(query.params).toEqual([3.0, 10]);
    });

    it('update with array WHERE', () => {
        const where: WhereCondition<{ gpa: number; grade_level: number }>[] = [
            { column: 'grade_level', value: 10 },
            { column: 'gpa', value: 2.0, operator: '<', logic: 'OR' },
        ];
        const query = new UpdateQuery<{ gpa: number; grade_level: number }>()
            .from('students')
            .set({ gpa: 3.0 })
            .where(where)
            .toQuery();

        expect(query.sql).toBe('UPDATE students SET gpa = ? WHERE grade_level = ? OR gpa < ?');
        expect(query.params).toEqual([3.0, 10, 2.0]);
    });
});

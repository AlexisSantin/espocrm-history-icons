import {test} from 'node:test';
import assert from 'node:assert/strict';
import {insertFields} from '../src/files/client/custom/modules/history-icons/src/helpers/preferences-layout.js';

const names = rows => rows.map(row => row.map(cell => cell ? cell.name : null));
const BOTH = ['historyIconsVisible', 'otherOption'];

test('adds the preferences on rows of their own below the theme, in order', () => {
    const layout = [
        {rows: [[{name: 'language'}, false]]},
        {tabBreak: true, rows: [[{name: 'theme'}, {name: 'pageContentWidth'}], [{name: 'other'}, false]]},
    ];

    assert.equal(insertFields(layout, BOTH), true);
    assert.deepEqual(names(layout[1].rows), [
        ['theme', 'pageContentWidth'],
        ['historyIconsVisible', null],
        ['otherOption', null],
        ['other', null],
    ]);
});

test('takes the free cell of the row below the theme for the first one', () => {
    const layout = [{rows: [[{name: 'theme'}, {name: 'pageContentWidth'}], [false, {name: 'recordContentWidth'}]]}];

    assert.equal(insertFields(layout, BOTH), true);
    assert.deepEqual(names(layout[0].rows), [
        ['theme', 'pageContentWidth'],
        ['historyIconsVisible', 'recordContentWidth'],
        ['otherOption', null],
    ]);
});

test('adds only the given preferences', () => {
    const layout = [{rows: [[{name: 'theme'}, false]]}];

    assert.equal(insertFields(layout, ['otherOption']), true);
    assert.deepEqual(names(layout[0].rows), [['theme', null], ['otherOption', null]]);
});

test('adds each one only once', () => {
    const layout = [{rows: [[{name: 'theme'}, false]]}];

    insertFields(layout, BOTH);

    assert.equal(insertFields(layout, BOTH), false);
    assert.equal(layout[0].rows.length, 3);
});

test('adds a block of its own when there is no theme field', () => {
    const layout = [{rows: [[{name: 'language'}, false]]}];

    assert.equal(insertFields(layout, BOTH), true);
    assert.deepEqual(names(layout[1].rows), [['historyIconsVisible', null], ['otherOption', null]]);
});

test('adds nothing without preferences', () => {
    const layout = [{rows: [[{name: 'theme'}, false]]}];

    assert.equal(insertFields(layout, []), false);
    assert.equal(layout[0].rows.length, 1);
});

test('ignores a layout that is not a list', () => {
    assert.equal(insertFields(null, BOTH), false);
});

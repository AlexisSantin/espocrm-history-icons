import {test} from 'node:test';
import assert from 'node:assert/strict';
import {
    getDefault,
    getDefaultSettings,
    getUserOptionList,
    getValue,
    isEnabled,
    isShown,
    isUserEditable,
    toStoredValue,
} from '../src/files/client/custom/modules/history-icons/src/helpers/options.js';

/** Settings or preferences holding the given values. */
const store = (values = {}) => ({get: name => values[name]});

test('History Icons is on until the administrator turns it off', () => {
    assert.equal(isEnabled(store()), true);
    assert.equal(isEnabled(store({historyIconsEnabled: false})), false);
});

test('the buttons show while nothing is set, as before', () => {
    assert.equal(getDefault(store(), 'historyIconsVisible'), true);
    assert.equal(isUserEditable(store(), 'historyIconsVisible'), true);
    assert.equal(isShown(store(), store()), true);
});

test('a user without a choice follows the administrator', () => {
    const config = store({historyIconsVisible: false});

    assert.equal(getValue(config, store(), 'historyIconsVisible'), false);
    assert.equal(isShown(config, store({historyIconsVisible: null})), false);
    assert.equal(isShown(config, null), false);
});

test('a user choice applies while users may change the option', () => {
    assert.equal(isShown(store(), store({historyIconsVisible: false})), false);
    assert.equal(isShown(store({historyIconsVisible: false}), store({historyIconsVisible: true})), true);
});

test('a user choice is ignored once users may no longer change the option', () => {
    const config = store({historyIconsVisible: false, historyIconsVisibleUserEditable: false});

    assert.equal(isShown(config, store({historyIconsVisible: true})), false);
});

test('a value the option does not allow falls back to the default', () => {
    assert.equal(getDefault(store({historyIconsVisible: 'yes'}), 'historyIconsVisible'), true);
    assert.equal(getValue(store(), store({historyIconsVisible: 1}), 'historyIconsVisible'), true);
});

test('no button while History Icons is off', () => {
    assert.equal(isShown(store({historyIconsEnabled: false}), store({historyIconsVisible: true})), false);
});

test('users see the option only when allowed and History Icons is on', () => {
    assert.deepEqual(getUserOptionList(store()), ['historyIconsVisible']);
    assert.deepEqual(getUserOptionList(store({historyIconsVisibleUserEditable: false})), []);
    assert.deepEqual(getUserOptionList(store({historyIconsEnabled: false})), []);
});

test('a choice equal to the administrator value is not stored', () => {
    assert.equal(toStoredValue(store(), 'historyIconsVisible', true), null);
    assert.equal(toStoredValue(store(), 'historyIconsVisible', false), false);
    assert.equal(toStoredValue(store({historyIconsVisible: false}), 'historyIconsVisible', false), null);
});

test('the administration page starts from the usual behaviour', () => {
    assert.deepEqual(getDefaultSettings(), {
        historyIconsEnabled: true,
        historyIconsVisible: true,
        historyIconsVisibleUserEditable: true,
    });
});

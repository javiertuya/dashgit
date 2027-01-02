import assert from 'assert';
import { Model } from '../app/core/Model.js'

describe('TestModel - Work item labels', function () {
  it('omits whitespace-only descriptions', function () {
    const model = new Model();
    model.addItem({ repo_name: 'org/repo', type: 'issue', iid: 1, labels: [] });
    model.addLastItemLabel('bug', 'ff0000', '  ');
    assert.deepStrictEqual(model.items[0].labels, [{ name: 'bug', color: 'ff0000' }]);
  });
});

/*
 * Copyright 2026, jayree
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
import { describe, it } from 'mocha';
import { expect } from 'chai';
import { getTargetOrgFromArgv } from '../../src/utils/argv.js';

describe('getTargetOrgFromArgv', () => {
  for (const args of [
    ['-o', 'my@org.com'],
    ['-o=my@org.com'],
    ['-omy@org.com'],
    ['--target-org', 'my@org.com'],
    ['--target-org=my@org.com'],
    ['-u', 'my@org.com'],
    ['--targetusername', 'my@org.com'],
  ]) {
    it(`reads ${args.join(' ')} and leaves argv unchanged`, () => {
      const argv = ['--manifest', 'package.xml', ...args, '--json'];
      const before = [...argv];
      expect(getTargetOrgFromArgv(argv)).to.equal('my@org.com');
      expect(argv).to.deep.equal(before);
    });
  }

  it('returns undefined and leaves argv unchanged when no org is given', () => {
    const argv = ['--manifest', 'package.xml', '--output-dir', 'out'];
    expect(getTargetOrgFromArgv(argv)).to.equal(undefined);
    expect(argv).to.have.length(4);
  });
});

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
/**
 * Returns the value of the target org flag without changing argv, because the command parses the same array afterwards.
 */
export function getTargetOrgFromArgv(argv) {
    for (const [index, input] of argv.entries()) {
        if (input === '--') {
            return undefined;
        }
        const match = /^(?:--target-org|--targetusername|-o|-u)(?:=(.*))?$/.exec(input) ?? /^-[ou](.+)$/.exec(input);
        if (match) {
            return match[1] ?? argv[index + 1];
        }
    }
    return undefined;
}
//# sourceMappingURL=argv.js.map
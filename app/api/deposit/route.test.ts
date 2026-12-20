/**
 * Copyright 2026 Circle Internet Group, Inc.  All rights reserved.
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
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { POST } from './route.ts';

test('the retired deposit route points callers to Gateway without redirecting a payment', async () => {
  const response = await POST();

  assert.equal(response.status, 410);
  assert.equal(response.headers.has('location'), false);
  assert.deepEqual(await response.json(), {
    error: 'This endpoint has been retired. Use /api/gateway/deposit instead.',
  });
});

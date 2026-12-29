import { test } from '@/fixtures';
import { setTestMetadata, Severity } from '@/utils/allureUtils';
import { testDataManager } from '@/utils/testDataManager';
import type { WebUserRow } from '../types';

test.describe('@smoke @inventory SauceDemo product sorting', () => {
  test('TC_WEB_INV_003: Sort products by price, low to high', async ({
    loginPage,
    inventoryPage,
  }) => {
    await setTestMetadata({
      feature: 'SauceDemo — Inventory',
      story: 'Sort products by price, low to high',
      severity: Severity.NORMAL,
      testId: 'TC_WEB_INV_003',
      tags: ['@smoke', '@inventory'],
    });
    const user = testDataManager.getByTcId<WebUserRow>('web_users', 'TC_WEB_AUTH_001');

    await loginPage.open();
    await loginPage.signIn(user.user, user.password);
    await inventoryPage.sortBy('lohi');
    await inventoryPage.verifySort('lohi');
    await inventoryPage.verifyFirstProduct('Sauce Labs Onesie');
  });
});

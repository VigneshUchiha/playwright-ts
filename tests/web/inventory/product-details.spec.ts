import { test } from '@/fixtures';
import { setTestMetadata, Severity } from '@/utils/allureUtils';
import { testDataManager } from '@/utils/testDataManager';
import type { WebUserRow } from '../types';

const BACKPACK = 'Sauce Labs Backpack';

test.describe('@smoke @inventory SauceDemo product details', () => {
  test('TC_WEB_INV_005: Open the details of a product', async ({
    loginPage,
    inventoryPage,
    productDetailsPage,
  }) => {
    await setTestMetadata({
      feature: 'SauceDemo — Inventory',
      story: 'Product details',
      severity: Severity.NORMAL,
      testId: 'TC_WEB_INV_005',
      tags: ['@smoke', '@inventory'],
    });

    const user = testDataManager.getByTcId<WebUserRow>('web_users', 'TC_WEB_AUTH_001');

    await loginPage.open();
    await loginPage.signIn(user.user, user.password);
    await inventoryPage.openProduct(BACKPACK);
    await productDetailsPage.verifyProductName(BACKPACK);
    await productDetailsPage.verifyPrice('$29.99');
    await productDetailsPage.verifyBackToProducts();
  });
});

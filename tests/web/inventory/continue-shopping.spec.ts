import { test } from '@/fixtures';
import { setTestMetadata, Severity } from '@/utils/allureUtils';
import { testDataManager } from '@/utils/testDataManager';
import type { WebUserRow } from '../types';

test.describe('@smoke @cart SauceDemo continue shopping', () => {
  test('TC_WEB_INV_006: Continue shopping keeps the cart', async ({
    loginPage,
    inventoryPage,
    cartPage,
  }) => {
    await setTestMetadata({
      feature: 'SauceDemo — Inventory',
      story: 'Continue shopping keeps the cart',
      severity: Severity.NORMAL,
      testId: 'TC_WEB_INV_006',
      tags: ['@smoke', '@cart'],
    });
    const user = testDataManager.getByTcId<WebUserRow>('web_users', 'TC_WEB_AUTH_001');

    await loginPage.open();
    await loginPage.signIn(user.user, user.password);
    await inventoryPage.addToCart('Sauce Labs Fleece Jacket');
    await inventoryPage.openCart();
    await cartPage.continueShopping();
    await inventoryPage.verifyTitle('Products');
    await inventoryPage.verifyCartBadge(1);
  });
});

import { test } from '@/fixtures';
import { setTestMetadata, Severity } from '@/utils/allureUtils';
import { testDataManager } from '@/utils/testDataManager';
import type { WebUserRow } from '../types';

test.describe('@smoke @cart SauceDemo cart', () => {
  test('TC_WEB_INV_004: Remove a product on the cart page', async ({
    loginPage,
    inventoryPage,
    cartPage,
  }) => {
    await setTestMetadata({
      feature: 'SauceDemo — Inventory',
      story: 'Cart — remove a product',
      severity: Severity.NORMAL,
      testId: 'TC_WEB_INV_004',
      tags: ['@smoke', '@cart'],
    });
    const user = testDataManager.getByTcId<WebUserRow>('web_users', 'TC_WEB_AUTH_001');

    await loginPage.open();
    await loginPage.signIn(user.user, user.password);
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.addToCart('Sauce Labs Bike Light');
    await inventoryPage.openCart();
    await cartPage.removeItem('Sauce Labs Backpack');
    await cartPage.verifyItemGone('Sauce Labs Backpack');
    await cartPage.verifyItem('Sauce Labs Bike Light');
    await inventoryPage.verifyCartBadge(1);
  });
});

import { test } from '@/fixtures';
import { setTestMetadata, Severity } from '@/utils/allureUtils';
import { testDataManager } from '@/utils/testDataManager';
import type { WebUserRow } from '../types';

const BACKPACK = 'Sauce Labs Backpack';

test.describe('@smoke @checkout SauceDemo checkout validation', () => {
  test('TC_WEB_E2E_002: First name is required at checkout', async ({
    loginPage,
    inventoryPage,
    cartPage,
    checkoutInfoPage,
  }) => {
    await setTestMetadata({
      feature: 'SauceDemo — Checkout',
      story: 'Checkout — first name required',
      severity: Severity.NORMAL,
      testId: 'TC_WEB_E2E_002',
      tags: ['@smoke', '@checkout'],
    });

    const user = testDataManager.getByTcId<WebUserRow>('web_users', 'TC_WEB_AUTH_001');

    await loginPage.open();
    await loginPage.signIn(user.user, user.password);
    await inventoryPage.addToCart(BACKPACK);
    await inventoryPage.openCart();
    await cartPage.checkout();
    await checkoutInfoPage.continue();
    await checkoutInfoPage.verifyError('Error: First Name is required');
  });
});

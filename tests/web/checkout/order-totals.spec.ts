import { test } from '@/fixtures';
import { setTestMetadata, Severity } from '@/utils/allureUtils';
import { testDataManager } from '@/utils/testDataManager';
import type { WebUserRow } from '../types';

test.describe('@smoke @checkout SauceDemo order totals', () => {
  test('TC_WEB_E2E_003: Totals of an order with two products', async ({
    loginPage,
    inventoryPage,
    cartPage,
    checkoutInfoPage,
    checkoutOverviewPage,
    checkoutCompletePage,
  }) => {
    await setTestMetadata({
      feature: 'SauceDemo — Checkout',
      story: 'Order totals — two products',
      severity: Severity.NORMAL,
      testId: 'TC_WEB_E2E_003',
      tags: ['@smoke', '@checkout'],
    });

    const user = testDataManager.getByTcId<WebUserRow>('web_users', 'TC_WEB_AUTH_001');

    await loginPage.open();
    await loginPage.signIn(user.user, user.password);
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.addToCart('Sauce Labs Bike Light');
    await inventoryPage.verifyCartBadge(2);
    await inventoryPage.openCart();
    await cartPage.checkout();
    await checkoutInfoPage.enterCustomerInfo({
      firstName: 'Jane',
      lastName: 'Smith',
      postalCode: '90210',
    });
    await checkoutInfoPage.continue();
    await checkoutOverviewPage.verifyItemSubtotal('Item total: $39.98');
    await checkoutOverviewPage.verifyTax('Tax: $3.20');
    await checkoutOverviewPage.verifyTotal('Total: $43.18');
    await checkoutOverviewPage.finish();
    await checkoutCompletePage.verifyOrderComplete();
  });
});

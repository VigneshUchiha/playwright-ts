import { test } from '@/fixtures';
import { setTestMetadata, Severity } from '@/utils/allureUtils';
import { testDataManager } from '@/utils/testDataManager';
import type { WebUserRow } from '../types';

test.describe('@smoke @auth SauceDemo logout', () => {
  test('TC_WEB_AUTH_004: Log out', async ({ loginPage, inventoryPage }) => {
    await setTestMetadata({
      feature: 'SauceDemo — Auth',
      story: 'Logout — standard user',
      severity: Severity.NORMAL,
      testId: 'TC_WEB_AUTH_004',
      tags: ['@smoke', '@auth'],
    });
    const user = testDataManager.getByTcId<WebUserRow>('web_users', 'TC_WEB_AUTH_001');
    await loginPage.open();
    await loginPage.signIn(user.user, user.password);
    await inventoryPage.logout();
    await loginPage.verifyLoginButtonVisible();
  });
});

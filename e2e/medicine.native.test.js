import { by, device, element, waitFor } from 'detox';
import testIDs from './testIds';

// import { openApp } from "../utils/openApp.native";

describe('Search And Filter', () => {
  beforeAll(async () => {
    await device.launchApp({
      // newInstance: true, // Ensures a clean start
      permissions: { notifications: 'YES' },
    });
  });

  // Test case 1
  it('Search Medicine "panadol" => no result', async () => {
    // Click tab favorite
    await element(by.id(testIDs.INPUT_SEARCH)).replaceText('panadol');
    // Check content empty list movie booked
    await expect(element(by.id(testIDs.TEXT_EMPTY))).toBeVisible();

  });
  // Test case 1
  it('Add to cart → verify quantity & total price', async () => {
    // Click tab favorite
    await element(by.id(testIDs.INPUT_SEARCH)).replaceText('');
    await waitFor(element(by.id(testIDs.LIST_MEDICINE)))
      .toBeVisible()
      .withTimeout(1500);

    await element(by.id(testIDs.INCREASE_CART + '1')).tap();
    await element(by.id(testIDs.INCREASE_CART + '1')).tap();
    await element(by.id(testIDs.INCREASE_CART + '2')).tap();
    // // Check content empty list movie booked
    await expect(
      element(by.id(testIDs.QUANTITY))
    ).toHaveText('3');
    await expect(
      element(by.id(testIDs.TOTAL_PRICE))
    ).toHaveText('75,000 ₫');

  });

});

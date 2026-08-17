import LoginPage from '../pageobjects/LoginPage.js';
import DiscoverPage from '../pageobjects/DiscoverPage.js';

describe('Daily Insights -Discover flow label click to verify', () => {

    beforeEach(async () => {

        console.log("Starting Daily Insights...");

        await driver.activateApp('com.dailyinsights');

        await browser.pause(5000);

    });


    it('Verify Discover Menu label of each menu item', async () => {

        await LoginPage.performLogin(process.env.USERNAMETMDA,
            process.env.PASSWORD);
        await DiscoverPage.openDiscoverMenu()
        await DiscoverPage.clickAllDiscoverCards()

    });

});
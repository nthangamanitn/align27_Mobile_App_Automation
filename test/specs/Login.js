import LoginPage from '../pageobjects/LoginPage.js';
import DiscoverPage from '../pageobjects/DiscoverPage.js';

describe('Daily Insights _login function ', () => {
    beforeEach(async () => {

        console.log("Starting Daily Insights...");

        await driver.activateApp('com.dailyinsights');

        await browser.pause(5000);

    });


    it('Verify Login to Verification', async () => {

        await LoginPage.performLogin(
            process.env.USERNAMETMDA,
            process.env.PASSWORD
        );


    });


});
class BasePage {

 
    async waitAndClick(locator, timeout = 15000) {
        const element = await $(locator);
        await element.waitForDisplayed({ timeout });
        await element.waitForEnabled({ timeout });
        await element.click();
    }


    async enterText(locator, value, timeout = 15000) {
        const element = await $(locator);
        await element.waitForDisplayed({ timeout });
        await element.clearValue();
        await element.setValue(value);
    }

    async isElementDisplayed(locator, timeout = 5000) {
        try {
            const element = await $(locator);
            await element.waitForDisplayed({ timeout });
            return await element.isDisplayed();
        } catch (e) {
            return false;
        }
    }

    async clickIfDisplayed(locator, timeout = 5000) {
        try {
            const element = await $(locator);

            if (await element.waitForDisplayed({ timeout })) {
                await element.click();
                console.log("Clicked : " + locator);
                return true;
            }

        } catch (e) {
            console.log("Element Not Displayed : " + locator);
            return false;
        }
    }

    async waitForElement(locator, timeout = 15000) {
        const element = await $(locator);
        await element.waitForDisplayed({ timeout });
        return element;
    }

    async verifyDisplayed(locator) {
        const element = await this.waitForElement(locator);
        await expect(element).toBeDisplayed();
    }

    async click(locator) {
        await (await $(locator)).click();
    }


    async getText(locator) {
        return await (await $(locator)).getText();
    }


    async swipeUp() {

        const { width, height } = await driver.getWindowSize();

        await driver.performActions([
            {
                type: 'pointer',
                id: 'finger1',
                parameters: { pointerType: 'touch' },
                actions: [
                    {
                        type: 'pointerMove',
                        duration: 0,
                        x: width / 2,
                        y: height * 0.80
                    },
                    {
                        type: 'pointerDown',
                        button: 0
                    },
                    {
                        type: 'pause',
                        duration: 500
                    },
                    {
                        type: 'pointerMove',
                        duration: 1000,
                        x: width / 2,
                        y: height * 0.20
                    },
                    {
                        type: 'pointerUp',
                        button: 0
                    }
                ]
            }
        ]);

        await driver.releaseActions();
    }

    async back() {
        await driver.back();
    }

    async pause(ms) {
        await browser.pause(ms);
    }

}

export default new BasePage();
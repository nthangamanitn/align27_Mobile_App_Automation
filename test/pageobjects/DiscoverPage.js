import BasePage from './BasePage.js';


const sideMenu = '//android.widget.RelativeLayout[@resource-id="com.dailyinsights:id/layoutMenu"]/android.widget.ImageView';

const discoverMenu = '//android.widget.LinearLayout[@resource-id="com.dailyinsights:id/layDiscover"]';

const discoverCard1 = '(//android.widget.GridView[@resource-id="com.dailyinsights:id/recylerView"]/androidx.appcompat.widget.LinearLayoutCompat[@resource-id="com.dailyinsights:id/llTopLayer"])[1]';

const discoverCard2 = '(//android.widget.GridView[@resource-id="com.dailyinsights:id/recylerView"]/androidx.appcompat.widget.LinearLayoutCompat[@resource-id="com.dailyinsights:id/llTopLayer"])[2]';

const discoverCard3 = '(//android.widget.GridView[@resource-id="com.dailyinsights:id/recylerView"]/androidx.appcompat.widget.LinearLayoutCompat[@resource-id="com.dailyinsights:id/llTopLayer"])[3]';

const discoverCard4 = '(//android.widget.GridView[@resource-id="com.dailyinsights:id/recylerView"]/androidx.appcompat.widget.LinearLayoutCompat[@resource-id="com.dailyinsights:id/llTopLayer"])[4]';

const discoverCard5 = '(//android.widget.GridView[@resource-id="com.dailyinsights:id/recylerView"]/androidx.appcompat.widget.LinearLayoutCompat[@resource-id="com.dailyinsights:id/llTopLayer"])[5]';

const discoverCard6 = '(//android.widget.GridView[@resource-id="com.dailyinsights:id/recylerView"]/androidx.appcompat.widget.LinearLayoutCompat[@resource-id="com.dailyinsights:id/llTopLayer"])[6]';

const discoverCard7 = '(//android.widget.GridView[@resource-id="com.dailyinsights:id/recylerView"]/androidx.appcompat.widget.LinearLayoutCompat[@resource-id="com.dailyinsights:id/llTopLayer"])[7]';

const discoverCard8 = '(//android.widget.GridView[@resource-id="com.dailyinsights:id/recylerView"]/androidx.appcompat.widget.LinearLayoutCompat[@resource-id="com.dailyinsights:id/llTopLayer"])[8]';

const recyclerItem = '//androidx.recyclerview.widget.RecyclerView[@resource-id="com.dailyinsights:id/recyclrView"]/android.widget.RelativeLayout';

const yearlyPlan = '//android.widget.ScrollView/android.view.View[5]';

const monthlyPlan = '//android.widget.ScrollView/android.view.View[6]';

const btnSubscriptionContinue = '//android.widget.ScrollView/android.view.View[2]/android.view.View';

class DiscoverPage {

    get sideMenu() {
        return sideMenu;
    }

    get discoverMenu() {
        return discoverMenu;
    }

    get discoverCard1() {
        return discoverCard1;
    }

    get discoverCard2() {
        return discoverCard2;
    }

    get discoverCard3() {
        return discoverCard3;
    }

    get discoverCard4() {
        return discoverCard4;
    }

    get discoverCard5() {
        return discoverCard5;
    }

    get discoverCard6() {
        return discoverCard6;
    }

    get discoverCard7() {
        return discoverCard7;
    }

    get discoverCard8() {
        return discoverCard8;
    }

    get recyclerItem() {
        return recyclerItem;
    }

    get yearlyPlan() {
        return yearlyPlan;
    }

    get monthlyPlan() {
        return monthlyPlan;
    }

    get continueButton() {
        return btnSubscriptionContinue;
    }
    async openMainFeature() {

        console.log("Opening Discover");

        await BasePage.waitAndClick(this.sideMenu);

        await BasePage.waitAndClick(this.discoverMenu);

    }
    async verifyMainUI() {

        if (!(await BasePage.isElementDisplayed(this.discoverCard1))) {
            throw new Error("Discover Card 1 Not Displayed");
        }

        if (!(await BasePage.isElementDisplayed(this.discoverCard2))) {
            throw new Error("Discover Card 2 Not Displayed");
        }

        console.log("Discover UI Verified");

    }

    // existing 
    async openDiscoverMenu() {

        console.log("Opening Side Menu");

        await BasePage.waitAndClick(this.sideMenu);

        await browser.pause(2000);

        console.log("Opening Discover");

        await BasePage.waitAndClick(this.discoverMenu);

        await browser.pause(3000);

    }
    async clickAllDiscoverCards() {

        const cards = [
            this.discoverCard1,
            this.discoverCard2,
            this.discoverCard3,
            this.discoverCard4,
            this.discoverCard5,
            this.discoverCard6,
            this.discoverCard7,
            this.discoverCard8
        ];

        for (let i = 0; i < cards.length; i++) {


            console.log(`Opening Discover Card ${i + 1}`);


            const element = await $(
                `(//android.widget.GridView[@resource-id="com.dailyinsights:id/recylerView"]/androidx.appcompat.widget.LinearLayoutCompat[@resource-id="com.dailyinsights:id/llTopLayer"])[${i + 1}]`
            );

            expect(await element.isDisplayed()).toBe(true);


            await BasePage.waitAndClick(cards[i]);

            await browser.pause(3000);



            await driver.back();

            await browser.pause(2000);


        }

    }


    async openSubscriptionScreen() {

        if (await BasePage.isElementDisplayed(this.recyclerItem)) {

            console.log("Opening Subscription Screen");

            await BasePage.waitAndClick(this.recyclerItem);

            await browser.pause(3000);

        }

    }


    async verifySubscriptionPlans() {

        if (await BasePage.isElementDisplayed(this.yearlyPlan)) {

            console.log("Yearly Plan Displayed");

        }

        if (await BasePage.isElementDisplayed(this.monthlyPlan)) {

            console.log("Monthly Plan Displayed");

        }

    }






}

export default new DiscoverPage();
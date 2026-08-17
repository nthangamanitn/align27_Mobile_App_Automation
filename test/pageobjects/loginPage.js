import BasePage from './BasePage.js';



const btnContinue = '//android.widget.TextView[@resource-id="com.dailyinsights:id/txtContinue"]';
const imgTransform = 'id=com.dailyinsights:id/flTransform';
const btnSkip = 'id=com.dailyinsights:id/txtSkip';
const txtLogin = 'id=com.dailyinsights:id/login_txt';
const txtEmail = 'id=com.dailyinsights:id/edtEmail';
const txtPassword = 'id=com.dailyinsights:id/edtPassword';
const btnLogin = 'id=com.dailyinsights:id/txtLogin';

const permissionFrame = '/hierarchy/android.widget.FrameLayout';
const btnPermissionDeny = 'id=android:id/button2';

const infoPopup = '//android.widget.ScrollView/android.view.View[4]';
const btnPopupContinue = '//android.widget.ScrollView/android.view.View[2]/android.view.View';

const profilePicker =
    '//android.widget.RelativeLayout[@resource-id="com.dailyinsights:id/rlPageHeader"]/android.widget.LinearLayout';
class LoginPage {

    get btnContinue() {
        return btnContinue;
    }

    get imgTransform() {
        return imgTransform;
    }

    get btnSkip() {
        return btnSkip;
    }

    get txtLogin() {
        return txtLogin;
    }

    get txtEmail() {
        return txtEmail;
    }

    get txtPassword() {
        return txtPassword;
    }

    get btnLogin() {
        return btnLogin;
    }

    get permissionFrame() {
        return permissionFrame;
    }

    get btnPermissionDeny() {
        return btnPermissionDeny;
    }

    get infoPopup() {
        return infoPopup;
    }

    get btnPopupContinue() {
        return btnPopupContinue;
    }

    get profilePicker() {
        return profilePicker;
    }

    async launchApplication() {

        console.log("Launching Application...");
        await browser.pause(3000);

    }

    async closePopupIfDisplayed() {

        const popup = '//android.widget.FrameLayout[@resource-id="android:id/content"]';

        if (await BasePage.isElementDisplayed(popup)) {

            console.log("Popup Displayed");

            await BasePage.waitAndClick(this.btnPopupContinue);

        } else {

            console.log("Popup Not Displayed");

        }

    }

    async handleWelcomeScreen() {

        console.log("Handling Welcome Screen...");

        // Continue Screen
        if (await BasePage.isElementDisplayed(this.btnContinue, 5000)) {

            console.log("Continue Button Displayed");
            await browser.pause(3000);

            await BasePage.waitAndClick(this.btnContinue);


        }

        // Wait for Transform Screen
        if (await BasePage.isElementDisplayed(this.imgTransform, 10000)) {

            console.log("Transform Screen Displayed");

            if (await BasePage.isElementDisplayed(this.btnSkip, 5000)) {

                console.log("Clicking Skip");

                await BasePage.waitAndClick(this.btnSkip);

                await browser.pause(3000);

            } else {

                console.log("Skip Button Not Displayed");

            }

        } else {

            console.log("Transform Screen Not Displayed");

        }

    }
    async login(USERNAMETMDA, PASSWORD) {

        const loginScreen = await BasePage.isElementDisplayed(this.txtLogin);
        console.log("Login Screen : " + loginScreen);

        if (loginScreen === true) {

            await BasePage.waitAndClick(this.txtLogin);
            console.log("Login Screen");

            await BasePage.enterText(this.txtEmail, USERNAMETMDA);

            await BasePage.enterText(this.txtPassword, PASSWORD);

            await BasePage.waitAndClick(this.btnLogin);

        } else {

            console.log("Login Screen Not Found");

        }

    }

    async handleContinuePopup() {

        if (await BasePage.isElementDisplayed(this.btnContinue)) {

            console.log("Continue Popup");

            await BasePage.waitAndClick(this.btnContinue);

        }

    }

    async handleAndroidPermission() {

        console.log("Checking Battery Optimization Popup...");

        await browser.pause(5000);

        const denyButton = await $('id=android:id/button2');

        if (await denyButton.isExisting()) {

            console.log("Permission Popup Found");

            await denyButton.click();

            console.log("Clicked Deny");

        } else {

            console.log("Permission Popup Not Found");

        }
    }

    async handleInformationPopup() {

        if (await BasePage.isElementDisplayed(this.infoPopup)) {

            console.log("Information Popup");

            await BasePage.waitAndClick(this.btnPopupContinue);

        }

    }

    async verifySuccessfulLogin() {
        await browser.pause(3000);

        if (await BasePage.isElementDisplayed(this.profilePicker)) {

            console.log("LOGIN SUCCESSFUL");

        } else {

            throw new Error("Login Failed");

        }

    }

    async performLogin(USERNAMETMDA, PASSWORD) {

        console.log("Launching Daily Insights...");

        await driver.activateApp('com.dailyinsights');

        await browser.pause(5000);

        await this.handleWelcomeScreen();

        await this.login(USERNAMETMDA, PASSWORD);

        await browser.pause(3000);

        await this.handleContinuePopup();

        await browser.pause(3000);

        await this.handleAndroidPermission();

        await browser.pause(3000);

        await this.handleInformationPopup();

        await browser.pause(3000);

        await this.handleAndroidPermission();

        await this.verifySuccessfulLogin();

        await this.handleAndroidPermission();

        await this.handleAndroidPermission();

        const loginStatus = await BasePage.isElementDisplayed(this.profilePicker)
        expect(loginStatus).toBe(true);


    }
}

export default new LoginPage();
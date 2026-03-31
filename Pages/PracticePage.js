const { expect } = require('@playwright/test');
class PracticePage {
    constructor(page, context) {
        this.page = page;
        this.context = context;
        this.btn_Practice = page.locator("//header/div/button[1]");
        this.btn_Login = page.locator("//header/div/button[1]/following-sibling::button[1]");
        this.radioBtn_Name = page.locator("//div[@id='radio-btn-example']/fieldset/label");
        this.radioBtn_Select = page.locator("//div[@id='radio-btn-example']/fieldset/label/input");
        this.autoSuggestive_TextBox = page.locator("//input[@id='autocomplete']");
        this.countryName = page.locator("//ul/li/div");
        this.select_DropDown = page.locator("select#dropdown-class-example");
        this.checkBox_Name = page.locator(".right-align fieldset label");
        this.checkBox_Select = page.locator("div[id='checkbox-example'] fieldset label input");
        this.btn_OpenWindow = page.locator("#openwindow");
        this.alertTextBox = page.locator("#name");
        this.btnAlert = page.locator("//input[@id='alertbtn']");
        this.hidShowTextBox = page.locator("//input[@id='displayed-text']");
        this.btnHide = page.locator("//input[@id='hide-textbox']");
        this.mouseHoverAction = page.locator("#mousehover");
        this.mouseHoverText = page.locator("//div[@class='mouse-hover-content']/a");
        this.frameBlock = page.frameLocator("//iframe[@id='courses-iframe']");
        this.clickOnMenuOptions = this.frameBlock.locator("//nav[@class='main-menu']/div[2]/ul/li");


    }

    async launchURL() {
        await this.page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    }
    async headerBtnClick() {
        await this.btn_Practice.click();
        await this.btn_Login.click();
    }
    async radioBtnSelect(radioOption) {
        const sizeOfRadioBtn = await this.radioBtn_Name.count();
        for (let i = 0; i < sizeOfRadioBtn; i++) {
            const radioBtnName = await this.radioBtn_Name.nth(i).textContent();
            const trimedRadiBtnName = await radioBtnName.trim();
            if (trimedRadiBtnName === radioOption) {
                await this.radioBtn_Select.nth(i).click();
                break;
            }
        }

    }
    async getCountryName(inputText, nameOfCountry) {
        await this.autoSuggestive_TextBox.fill(inputText);
        await this.countryName.last().waitFor();
        const totalCountries = await this.countryName.count();
        for (let i = 0; i < totalCountries; i++) {
            const country = await this.countryName.nth(i).textContent();
            if (country === nameOfCountry) {
                await this.countryName.nth(i).click();
                break;
            }
        }

    }
    async getSelectOption() {
        await this.select_DropDown.selectOption("Option3");
    }
    async checkBoxSelection(option) {
        const totalCheckBoxes = await this.checkBox_Name.count();
        for (let i = 0; i < totalCheckBoxes; i++) {
            const nameOfCheckBox = await this.checkBox_Name.nth(i).textContent();
            const trimedNameOfCheckBox = await nameOfCheckBox.trim();
            if (trimedNameOfCheckBox === option) {
                await this.checkBox_Select.nth(i).click();
                break;
            }
        }
    }
    async OpenWindow(textVerify) {
        const [newPage] = await Promise.all([
            this.context.waitForEvent('page'),
            this.btn_OpenWindow.click(),
        ]);
        const newPageText = await newPage.locator("div[class*= 'articleCard'] div h1").textContent();
        const splitedStr = await newPageText.split(" ")[2];
        console.log(splitedStr);
        expect(splitedStr).toEqual(textVerify);
        await newPage.close();


    }
    async handleAlert(nameText) {
        await this.alertTextBox.fill(nameText);
        await this.btnAlert.click();

        await this.page.on('dialog', async dialog => {
            await dialog.accept();
        })

    }
    async handleHideShowTextBox() {
        await expect(this.hidShowTextBox).toBeVisible();
        await this.btnHide.click();
        await expect(this.hidShowTextBox).toBeHidden();
    }
    async handleMouseHoverAction() {
        await this.mouseHoverAction.hover();
        await this.mouseHoverText.last().waitFor();
        const mouseHoverOptions = await this.mouseHoverText.allTextContents();
        console.log(mouseHoverOptions);
    }
    async frameHandle(selectedMenuOption) {
        const menuOptionsCount = await this.clickOnMenuOptions.count();
        for (let i = 0; i < menuOptionsCount; i++) {
            const menuName = await this.clickOnMenuOptions.nth(i).textContent();
            const trimedMenuName = await menuName.trim();
            console.log(trimedMenuName);
            if (trimedMenuName === selectedMenuOption) {
                await this.clickOnMenuOptions.nth(i).click();
                break;
            }
        }

    }
}
module.exports = { PracticePage };
const { test } = require('@playwright/test');
const { POM } = require('../Pages/POM.js');

test('Perform actions on each elements', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    const pom = new POM(page, context);
    await (await pom.getPracticePage()).launchURL();
    await (await pom.getPracticePage()).headerBtnClick();
    await (await pom.getPracticePage()).radioBtnSelect("Radio3");
    await (await pom.getPracticePage()).getCountryName("In", "Finland");
    await (await pom.getPracticePage()).getSelectOption();
    await (await pom.getPracticePage()).checkBoxSelection("Option2");
    await (await pom.getPracticePage()).OpenWindow("Modern");
    await (await pom.getPracticePage()).handleAlert("Anurag");
    await (await pom.getPracticePage()).handleHideShowTextBox();
    await (await pom.getPracticePage()).handleMouseHoverAction();
    await (await pom.getPracticePage()).frameHandle("All Access plan");



    await page.pause();

})

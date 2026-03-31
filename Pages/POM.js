const { PracticePage } = require('../Pages/PracticePage.js');
class POM {
    constructor(page, context) {
        this.page = page;
        this.context = context;
        this.practicePage = new PracticePage(this.page, this.context);
    }
    async getPracticePage() {
        return this.practicePage;
    }
}
module.exports = { POM };
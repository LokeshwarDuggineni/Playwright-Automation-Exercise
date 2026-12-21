const {test, expect}=require('../fixtures/testFixtures');
const testdata = require("../test-data/registerUserData.json")


test("Test", async ({loggedInPage})=>{
    await loggedInPage.verifyLoggedInUser(testdata.name);
        await expect(
        loggedInPage.page.getByRole("link", {name: /Logout/i})
    ).toBeVisible();

})
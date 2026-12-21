const {test:base, expect}= require('@playwright/test')
const {SignupPage} = require('../pages/SignupPage');
const {ContactUsPage} = require("../pages/ContactUsPage")
const {ProductsPage} = require("../pages/ProductsPage")
const testdata = require("../test-data/registerUserData.json")

const test= base.extend(
    {
    signupPage : async ({page}, use)=>{
        const signupPage= new SignupPage(page);
        await use(signupPage)
    },
    contactUsPage : async({page}, use)=>{
        const contactUsPage = new ContactUsPage(page);
        await use(contactUsPage);
    },
    productsPage: async ({page}, use)=>{
        const productsPage = new ProductsPage(page);
       await use(productsPage);
    },
    loggedInPage: async ({page, signupPage}, use)=>{
        await page.goto('/');
        await signupPage.verifyHome();
        await signupPage.openSignupPage();
        await signupPage.login(testdata.validEmail, testdata.validPassword);
        await signupPage.verifyLoggedInUser(testdata.name);
        await use(signupPage)
    }
})

module.exports ={test, expect};
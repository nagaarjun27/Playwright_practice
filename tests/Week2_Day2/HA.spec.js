import { test, webkit, chromium } from '@playwright/test';

//flipkart
test('launch flipkart website', async () => {

    let web = await webkit.launch({ headless: false });
    let page = await web.newPage();
    await page.goto('https://www.flipkart.com/');

    console.log("the page URL is: ", page.url());
    console.log("the page title is: ", await page.title());

});

//redbus
test('launch redbus website', async () => {

    let edge = await chromium.launch({ headless: false, channel: 'msedge' });
    let page = await edge.newPage();
    await page.goto('https://www.redbus.in/'); 
    console.log("the page URL is: ", page.url());  
    console.log("the page title is: ", await page.title());

});
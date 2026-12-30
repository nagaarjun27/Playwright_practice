import { chromium, firefox, test, webkit } from "@playwright/test";


test('learn to launch browser',async()=>{
    let browser = await webkit.launch()
    let context = await browser.newContext()
    let page = await context.newPage()


    await page.goto('https://www.amazon.in/')
    //url of the page
    console.log(page.url());

await page.waitForLoadState('domcontentloaded')
await page.waitForTimeout(3000)
    //title of the page


    console.log(await page.title())
    
    
})


// execute your test script use this command
// npx playwright test filename.spec.ts


//page fixture
/* 
let browser = await chromium.launch()
    let context = await browser.newContext()
    let page = await context.newPage() */


    /* page fixture is an inbuilt playwright fixture that provides a fresh browser tab for each test
    automatically, so we can directly perform actions without manually creating browser,context, page */


    test.only('launch browser using page fixture',async({page})=>{


        await page.goto('https://www.amazon.in')


        console.log(page.url());
        console.log(await page.title());
        
        
    })

import { chromium, Browser, BrowserContext, Page, APIRequestContext, request} from 'playwright'
import {Before, After,AfterAll} from '@cucumber/cucumber'
import { Request} from 'playwright';
import * as fs from 'fs'
import * as path from 'path'


let browser: Browser;
let context: BrowserContext;
let page: Page
let api_context: APIRequestContext


Before(async ()=>{

     browser=await chromium.launch({headless: false})
     context=await browser.newContext({
        recordVideo:{
            dir: 'videos/',
            size: {width: 1280, height:1080}
            }
            }
        
     );

     page= await context.newPage();

     api_context=await request.newContext()
    

     

})

After(async()=>{
  

   await page?.close()
    await context?.close()
    await browser?.close()
    
})



// After(async function (scenario) {

//   const video = page.video();
  

//   // Take screenshot on failure
//   if (scenario.result?.status === 'FAILED') {
//     await fs.promises.mkdir('screenshots', { recursive: true });
//     const screenshotPath = `screenshots/${scenario.pickle.name}.png`;
//     await this.page.screenshot({ path: screenshotPath, fullPage: true });
//     this.attach(fs.readFileSync(screenshotPath), 'image/png');
//   }

//   // Close the page and context BEFORE accessing video
//   await this.page?.close();
//   await this.context?.close();
//   await this.browser?.close(); // If you're keeping browser scoped

//   // Now safely access and move the video
//   if (video) {
//     const videoPath = await page.video()?.path(); // wait until file is ready
//     const safeName = scenario.pickle.name.replace(/[<>:"/\\|?*]/g, '_'); // sanitize filename
//     const destPath = path.join('videos', `${safeName}.webm`);
//     await fs.promises.mkdir('videos', { recursive: true });

//     try {
//       if (videoPath) {
//         await fs.promises.rename(videoPath, destPath);
//         console.log(`🎥 Video saved: ${destPath}`);
//       } else {
//         console.warn('No video path available.');
//       }
//     } catch (err) {
//       console.error('❌ Failed to move video file:', err);
//     }
//   }
// });


export {page, api_context}

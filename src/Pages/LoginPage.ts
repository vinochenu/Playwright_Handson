
import {Page} from 'playwright'
import { locators, URLS} from '../LocatorsRepo/Locators'



export class LoginPage{

     page: Page;

    constructor(page: Page){
        this.page=page;
    }

    async Launch_url(URL: string){
        //this.page.goto(URLS[URL])
       await this.page.goto("https://demo.automationtesting.in/Index.html")
    }


    async Enter(value: string, xpath: string){
    await this.page.locator(locators[xpath]).fill(value)
    }

    async Click(xpath: string){
        await this.page.locator(locators[xpath]).click()
    }

    


}
import {Given, When, Then} from '@cucumber/cucumber'
import {page} from '../Support/Hooks'
import { LoginPage} from '../Pages/LoginPage'
import { locators, URLS} from '../LocatorsRepo/Locators'

let login_page: LoginPage;


Given('Login using {string}',(URL: string)=>{

    login_page=new LoginPage(page)
      
   login_page.Launch_url(URLS[URL])
})

Given('Enter {string} in {string}',(value: string, xpath_locator: string)=>{
   login_page.Enter(value, xpath_locator)
    
})

Given('Click {string}',(xpath_locator: string)=>{
login_page.Click(xpath_locator)
})
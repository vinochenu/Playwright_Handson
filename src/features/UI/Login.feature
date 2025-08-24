Feature: Verify Login

Background: 
Given Login using "URL"

Scenario Outline: Validate Login 
When Enter "<email_id>" in "emailID_field"
When Click "Login" 

Examples:
    | email_id| 
    | vinoalphaq@gmail.com| 


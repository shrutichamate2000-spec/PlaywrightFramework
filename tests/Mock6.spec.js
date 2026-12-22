//https://rahulshettyacademy.com/AutomationPractice/
import {test,expect} from "@playwright/test";
test("Print the table content only 4 row",async ({page})=>{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
     const TableRow=page.locator("//table[@name='courses']//tr");
     const rowcount= await TableRow.count();
     console.log('Total row:',rowcount);
     for (let i=1;i<5;i++){
        const Course= await TableRow.nth(i).textContent()
        console.log(`${i + 1} - ${Course ? Course.trim() : ""}`);
     }

})

test ("CheckBoxes handling",async ({page})=>{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    const Checkboxes1=page.locator('#checkBoxOption1');
    const Checkboxes2=page.locator("#checkBoxOption2");
    const Checkboxes3=page.locator("#checkBoxOption3");

    await Checkboxes1.check();
    await Checkboxes2.check();
    await Checkboxes3.check();
    await expect ( Checkboxes1).toBeChecked();
    await expect ( Checkboxes2).toBeChecked();
    await expect ( Checkboxes3).toBeChecked();
})




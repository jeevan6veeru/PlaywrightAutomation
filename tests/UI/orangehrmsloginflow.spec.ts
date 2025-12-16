import "reflect-metadata";
import { test } from '@playwright/test';
import { IorangeHrmsLoginPage } from '../../interfaces/IorangeHrmsLoginPage';
import { container } from '../../containers/inversify.config'
import { TYPES } from '../../types';

test.describe('OrangeHRMS Login Flow cases', () => {
    test('should navigate to login page and perform login', async ({ page }) => {
        // Get the login page instance from the container
        const OrangeLogin = container.get<IorangeHrmsLoginPage>(TYPES.IorangeHrmsLoginPage);
        
        // Set the page instance
        (OrangeLogin as any).page = page;
        
        // Call the methods
        await OrangeLogin.navigateToLoginPage();
        await OrangeLogin.login('Admin', 'admin123');
        await OrangeLogin.verifyLoginSuccess();
    })
});



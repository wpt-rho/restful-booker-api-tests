const { defineConfig } = require('@playwright/test');
module.exports = defineConfig({
    use: { baseURL: 'https://restful-booker.herokuapp.com' },
});
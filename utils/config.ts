export const config = {
  baseUrl: process.env.BASE_URL || 'https://www.saucedemo.com',
  users: {
    standard: {
      username: 'standard_user',
      password: 'secret_sauce'
    },
    locked: {
      username: 'locked_out_user',
      password: 'secret_sauce'
    }
  },
  products: {
    backpack: 'Sauce Labs Backpack',
    bikeLight: 'Sauce Labs Bike Light',
    boltTShirt: 'Sauce Labs Bolt T-Shirt',
    hoodie: 'Sauce Labs Fleece Jacket'
  },
  checkout: {
    firstName: 'John',
    lastName: 'Doe',
    zipCode: '12345'
  }
};

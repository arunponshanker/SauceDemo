export const testData = {
  login: {
    validUser: { username: 'standard_user', password: 'secret_sauce' },
    lockedUser: { username: 'locked_out_user', password: 'secret_sauce' }
  },
  checkout: {
    firstName: 'John',
    lastName: 'Doe',
    zipCode: '12345'
  },
  expected: {
    inventoryTitle: 'Products',
    checkoutSuccess: 'Thank you for your order!'
  }
};

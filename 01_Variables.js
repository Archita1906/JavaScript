const accountid=987654321;

let accontEmail="arcita@gmail.com";
var accountpswd="123456";
account_city="Jaipur";
let account;

// accountid=987654321; not allowed
/*prefer not to use var beceause of 
issue in block scope and functional scope.
*/
console.log(accountid);
accontEmail="hch@gmail.com";
accountpswd="987654";
account_city="Delhi";
console.log(accontEmail);
console.table([accountid, accontEmail, accountpswd, account_city,account])

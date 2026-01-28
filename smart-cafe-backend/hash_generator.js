// hash_generator.js

const bcrypt = require('bcrypt');
const saltRounds = 10; // Standard salt rounds

const password = '1234'; // <<< The actual password you want to use

bcrypt.hash(password, saltRounds, function(err, hash) {
    if (err) throw err;
    console.log("Your new bcrypt hash for 'password' is:");
    console.log(hash);
    // Copy the hash output from the console!
});
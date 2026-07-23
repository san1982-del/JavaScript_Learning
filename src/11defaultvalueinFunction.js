
//here role has a default value as admin. wheile calling login function even if we dont specify role value than also its fine
//admin will be taken.
function login(username, password, role ='admin', status='active'){

    console.log(username,password,role,status);

};


//one to one mapping of parameters and values/arguments
login('a','b');//a b admin

login('a','b','seller');//a b seller --default value can be changed at runtime.

login('a','b', " ",'inactive');//a b   inactive
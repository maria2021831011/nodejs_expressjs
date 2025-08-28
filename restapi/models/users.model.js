const {v4:uuid4}=require("uuid");
const users=[
    {
        id:uuid4(),
        name:"maria",
        email:"ritukhan534@gmail.com"
    },
    {
        id:uuid4(),
        name:"tasnia",
        email:"tasniam591@gmail.com"
    },
];
module.exports=users;
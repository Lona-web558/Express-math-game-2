const express = require("express");
const auth = require("./middleware");
const User = require("./User");
const Withdrawal = require("../models/Withdrawal");


const router = express.Router();



router.get("/wallet", auth, async(req,res)=>{


const user =
await User.findById(req.user.id);



res.render("wallet",{
user
});


});





router.post("/wallet", auth, async(req,res)=>{


const user =
await User.findById(req.user.id);



user.walletAddress =
req.body.wallet;



await user.save();



res.redirect("/wallet");


});





router.post("/withdraw", auth, async(req,res)=>{


const user =
await User.findById(req.user.id);



const amount =
Number(req.body.amount);



if(amount > user.satoshis){

return res.send(
"Not enough balance"
);

}




const withdrawal =
new Withdrawal({

user:user._id,

amount,

wallet:user.walletAddress

});



await withdrawal.save();



user.satoshis -= amount;


await user.save();



res.redirect("/wallet");


});


router.post("/wallet", auth, async(req,res)=>{

const user =
await User.findById(req.user.id);

user.wallet.address = req.body.wallet;

user.wallet.type = req.body.type;

await user.save();

res.redirect("/wallet");

});


router.post("/withdraw", auth, async (req, res) => {

    const user = await User.findById(req.user.id);

    const amount = Number(req.body.amount);

    const MINIMUM = 500;
    const MAXIMUM = 100000;

    // Check minimum
    if (amount < MINIMUM) {
        return res.send("Minimum withdrawal is 500 sats.");
    }

    // Check maximum
    if (amount > MAXIMUM) {
        return res.send("Maximum withdrawal is 100000 sats.");
    }

    // Check user has enough balance
    if (amount > user.satoshis) {
        return res.send("Insufficient balance.");
    }

    // Check wallet exists
    if (!user.wallet.address) {
        return res.send("Please save your Bitcoin wallet first.");
    }

    const withdrawal = new Withdrawal({
        user: user._id,
        amount: amount,
        wallet: user.wallet.address,
        status: "Pending"
    });

    await withdrawal.save();

    // Deduct balance
    user.satoshis -= amount;
    await user.save();

    res.redirect("/wallet");

});


router.get("/history", auth, async(req,res)=>{

const withdrawals =
await Withdrawal.find({

user:req.user.id

});

res.render("history",{

withdrawals

});

});




module.exports=router;



const bcrypt = require("bcrypt");
const User = require("../models/User");

module.exports.registerUser = (req,res) => {

   res.render("register")
}

module.exports.loginUser = (req,res) => {

   res.render("login")
}

/*module.exports.addUser = (req,res) => {
   const body = req.body
   res.redirect("/login")
}


module.exports.loginUser = (req, res) => {
    res.render("login");
};

module.exports.handleLogin = (req, res) => {
    const { email, password } = req.body;
    res.redirect("/index");
};

module.exports.contactUser = (req,res) => {

   res.render("contact")
}
*/

module.exports.addUser = async (req, res) => {
    try {
      console.log("Register Body:", req.body);
        const { name, email, password } = req.body;

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.send("User already exists with this email.");
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            name,
            email,
            password: hashedPassword
        });

        await newUser.save();

        res.redirect("/login");
    } catch (err) {
    
        res.status(500).send("Internal Server Error");
    }
};

// Handle login
module.exports.handleLogin = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.send("Invalid email or password.");
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.send("Invalid email or password.");
        }

        // Login successful
        res.redirect("/index"); // Or set session/cookie here
    } catch (err) {
          console.log("Registration Error:", err);
        res.status(500).send("Internal Server Error");
    }
};

// Contact page
module.exports.contactUser = (req, res) => {
    res.render("contact");
};



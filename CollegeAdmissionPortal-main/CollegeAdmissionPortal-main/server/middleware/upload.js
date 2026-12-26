const multer = require("multer");

const path = require("path");

const storage = multer.diskStorage({

    destination: function (req, file, cb) {

        cb(null, "uploads/");

    },

    filename: function (req, file, cb) {

        const extension = path.extname(file.originalname);

        const fileName =
            "photo-" +
            Date.now() +
            extension;

        cb(null, fileName);

    }

});

const upload = multer({

    storage,

    limits: {

        fileSize: 2 * 1024 * 1024

    },

    fileFilter: function (req, file, cb) {

        const allowed = /jpg|jpeg|png/;

        const extension =
            allowed.test(
                path.extname(file.originalname).toLowerCase()
            );

        const mime =
            allowed.test(file.mimetype);

        if (extension && mime) {

            cb(null, true);

        }

        else {

            cb(new Error("Only JPG and PNG files are allowed."));

        }

    }

});

module.exports = upload;
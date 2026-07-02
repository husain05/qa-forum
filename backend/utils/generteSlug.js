const slugify = require('slugify');

exports.generateSlug = (title) => {
    return slugify(title, {
        lower: true,
        trim: true,
        strict: true
    });
};

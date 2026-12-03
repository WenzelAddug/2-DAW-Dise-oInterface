// Workflow con Gulp (como en el curso de OpenWebinars)

const { src, dest, series } = require("gulp");
const sass = require("gulp-sass")(require("sass"));
const del = require("del");
const sassdoc = require("sassdoc");

// borra el css y la documentación
function borrar() {
    return del(["css/*", "sassdoc"]);
}

// compila el sass
function build_css() {
    return src("scss/styles.scss")
        .pipe(sass({ silenceDeprecations: ["import"] }))
        .pipe(dest("css"));
}

// genera la documentación con SassDoc
function build_docs() {
    return src("scss/*.scss").pipe(sassdoc({ dest: "sassdoc" }));
}

exports.borrar = borrar;
exports.build_css = build_css;
exports.build_docs = build_docs;
exports.default = series(borrar, build_css, build_docs);

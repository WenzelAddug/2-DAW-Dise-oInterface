// Workflow con Gulp, como en el curso de OpenWebinars:
// borrar lo generado, compilar el Sass y generar la documentación.

const { src, dest, series, parallel, watch } = require("gulp");
const sass = require("gulp-sass")(require("sass"));
const del = require("del");
const sassdoc = require("sassdoc");

// Borra el CSS y la documentación antes de volver a generarlos
function borrar() {
    return del(["css/*", "sassdoc"]);
}

// Compila scss/styles.scss en css/styles.css
function build_css() {
    return src("scss/styles.scss", { sourcemaps: true })
        .pipe(sass({ style: "expanded" }).on("error", sass.logError))
        .pipe(dest("css", { sourcemaps: "." }));
}

// Genera la documentación con los comentarios /// de los parciales
function build_docs() {
    return src("scss/*.scss").pipe(sassdoc({
        dest: "sassdoc",
        package: { title: "Documentación del estudio de SASS" }
    }));
}

// Vuelve a compilar cada vez que se guarda un .scss
function vigilar() {
    watch("scss/*.scss", build_css);
}

exports.borrar = borrar;
exports.build_css = build_css;
exports.build_docs = build_docs;
exports.vigilar = vigilar;
exports.default = series(borrar, parallel(build_css, build_docs));

// Workflow con Gulp (como en el curso de OpenWebinars):
// primero borra lo generado y después, a la vez, genera el CSS normal, el comprimido y la documentación

const { src, dest, series, parallel, watch } = require("gulp");
const sass = require("gulp-sass")(require("sass"));
const rename = require("gulp-rename");
const del = require("del");
const sassdoc = require("sassdoc");

// opciones de Sass: quito el aviso de que @import está obsoleto
const opciones = { silenceDeprecations: ["import"] };

// borra el CSS y la documentación
function borrar() {
    return del(["css/*", "sassdoc"]);
}

// compila scss/estilos.scss a css/estilos.css (con su mapa .map)
function build_css() {
    return src("scss/estilos.scss", { sourcemaps: true })
        .pipe(sass(opciones).on("error", sass.logError))
        .pipe(dest("css", { sourcemaps: "." }));
}

// versión comprimida para producción: css/estilos.min.css
function build_min() {
    return src("scss/estilos.scss")
        .pipe(sass({ ...opciones, style: "compressed" }).on("error", sass.logError))
        .pipe(rename({ suffix: ".min" }))
        .pipe(dest("css"));
}

// genera la documentación con SassDoc en la carpeta sassdoc
function build_docs() {
    return src("scss/*.scss").pipe(sassdoc({ dest: "sassdoc" }));
}

// vuelve a compilar cada vez que guardo un .scss
function vigilar() {
    watch("scss/*.scss", parallel(build_css, build_min));
}

exports.borrar = borrar;
exports.build_css = build_css;
exports.build_min = build_min;
exports.build_docs = build_docs;
exports.vigilar = vigilar;
exports.default = series(borrar, parallel(build_css, build_min, build_docs));

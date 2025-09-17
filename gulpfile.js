const { src, dest, watch, series, task } = require('gulp');
const sass = require('gulp-sass')(require('sass'));
// const autoprefixer = require('gulp-autoprefixer');

function buildStyles () {
    return src('index.scss')
    .pipe(sass())
    // .pipe(autoprefixer())
    .pipe(dest('css'))
}

function watchTask () {
    watch(['index.scss'], buildStyles)
}

exports.default = series(buildStyles, watchTask)
